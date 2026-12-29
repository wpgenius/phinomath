<?php
/**
 * Base of the Elementor widgets. A calculator's widget only names its type;
 * its title, controls and markup come from the calculator's definition and the
 * shared renderer, as for the block and the shortcode.
 *
 * @package WPGenius\Phinomath
 */

namespace WPGenius\Phinomath\Elementor;

use Elementor\Controls_Manager;
use Elementor\Group_Control_Typography;
use Elementor\Widget_Base;
use WPGenius\Phinomath\Assets;
use WPGenius\Phinomath\Calculator\Registry;
use WPGenius\Phinomath\Calculator\Renderer;

defined( 'ABSPATH' ) || exit;

/**
 * Calculator widget.
 */
abstract class Widget extends Widget_Base {

	/**
	 * Calculator type, e.g. 'sip'. Set by each widget.
	 */
	const TYPE = '';

	/**
	 * Field settings a widget can change.
	 */
	const PROPS = array( 'default', 'min', 'max', 'step' );

	/**
	 * Widget name, e.g. 'phinomath-sip'. Saved in pages: never change it.
	 *
	 * @return string
	 */
	public function get_name() {
		return 'phinomath-' . static::TYPE;
	}

	/**
	 * Name shown in the panel.
	 *
	 * @return string
	 */
	public function get_title() {
		$definition = Registry::get( static::TYPE );
		return null === $definition ? '' : $definition['title'];
	}

	/**
	 * Icon shown in the panel.
	 *
	 * @return string
	 */
	public function get_icon() {
		return 'eicon-number-field';
	}

	/**
	 * Panel categories.
	 *
	 * @return string[]
	 */
	public function get_categories() {
		return array( Elementor::CATEGORY );
	}

	/**
	 * Search words in the panel.
	 *
	 * @return string[]
	 */
	public function get_keywords() {
		return array( 'phinomath', 'calculator', 'finance', static::TYPE );
	}

	/**
	 * Scripts the widget needs.
	 *
	 * @return string[]
	 */
	public function get_script_depends() {
		return array( Assets::handle( static::TYPE ) );
	}

	/**
	 * Styles the widget needs. Not every calculator has its own.
	 *
	 * @return string[]
	 */
	public function get_style_depends() {
		$handle = Assets::handle( static::TYPE );
		return wp_style_is( $handle, 'registered' ) ? array( Assets::RUNTIME, $handle ) : array( Assets::RUNTIME );
	}

	/**
	 * Turn widget settings into field overrides for the renderer. Empty and
	 * non-numeric values are left out, so the calculator's own value applies.
	 *
	 * @param array<string, array<string, mixed>> $fields   Calculator fields.
	 * @param array<string, mixed>                $settings Widget settings.
	 * @return array<string, array<string, float>>
	 */
	public static function field_overrides( array $fields, array $settings ) {
		$overrides = array();
		foreach ( array_keys( $fields ) as $key ) {
			foreach ( self::PROPS as $prop ) {
				$name = self::control_name( $key, $prop );
				if ( isset( $settings[ $name ] ) && is_numeric( $settings[ $name ] ) ) {
					$overrides[ $key ][ $prop ] = (float) $settings[ $name ];
				}
			}
		}
		return $overrides;
	}

	/**
	 * Name of a field's control. Saved in pages: never change it.
	 *
	 * @param string $key  Field key.
	 * @param string $prop One of PROPS.
	 * @return string
	 */
	private static function control_name( $key, $prop ) {
		return 'field_' . $key . '_' . $prop;
	}

	/**
	 * Add the controls.
	 *
	 * @return void
	 */
	protected function register_controls() {
		$definition = Registry::get( static::TYPE );
		if ( null === $definition ) {
			return;
		}
		$this->field_controls( Renderer::site_fields( static::TYPE, $definition ) );
		$this->colour_controls();
		$this->typography_controls();
	}

	/**
	 * Content tab: a section per field with its starting value and limits.
	 *
	 * @param array<string, array<string, mixed>> $fields Calculator fields.
	 * @return void
	 */
	private function field_controls( array $fields ) {
		$labels = array(
			'default' => __( 'Starting value', 'phinomath' ),
			'min'     => __( 'Lowest value', 'phinomath' ),
			'max'     => __( 'Highest value', 'phinomath' ),
			'step'    => __( 'Step', 'phinomath' ),
		);
		foreach ( $fields as $key => $field ) {
			$this->start_controls_section(
				'section_' . $key,
				array(
					'label' => esc_html( $field['label'] ),
					'tab'   => Controls_Manager::TAB_CONTENT,
				)
			);
			if ( ! empty( $field['options'] ) ) {
				$this->choice_control( $key, $field );
				$this->end_controls_section();
				continue;
			}
			foreach ( $labels as $prop => $label ) {
				$args = array(
					'label'       => esc_html( $label ),
					// Not NUMBER: its box is too narrow for amounts like 100000000.
					'type'        => Controls_Manager::TEXT,
					'input_type'  => 'number',
					'ai'          => array( 'active' => false ),
					'placeholder' => (string) $field[ $prop ],
				);
				if ( 'default' === $prop ) {
					$args['description'] = esc_html__( 'Leave a box empty to use the calculator’s own value.', 'phinomath' );
				}
				$this->add_control( self::control_name( $key, $prop ), $args );
			}
			$this->end_controls_section();
		}
	}

	/**
	 * The starting value of a field with a list of choices.
	 *
	 * @param string               $key   Field key.
	 * @param array<string, mixed> $field Field with 'options'.
	 * @return void
	 */
	private function choice_control( $key, array $field ) {
		$options = array( '' => esc_html__( 'The calculator’s own value', 'phinomath' ) );
		foreach ( $field['options'] as $option ) {
			$options[ (string) ( 0 + $option['value'] ) ] = esc_html( $option['label'] );
		}
		$this->add_control(
			self::control_name( $key, 'default' ),
			array(
				'label'   => esc_html__( 'Starting value', 'phinomath' ),
				'type'    => Controls_Manager::SELECT,
				'options' => $options,
				'default' => '',
			)
		);
	}

	/**
	 * Style tab: colours, set through the calculator's CSS custom properties.
	 *
	 * The main and second colour from Settings → Phinomath are inline styles,
	 * so a widget's own colour needs !important to win over them.
	 *
	 * @return void
	 */
	private function colour_controls() {
		$this->start_controls_section(
			'section_style_colours',
			array(
				'label' => esc_html__( 'Colours', 'phinomath' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		foreach ( array(
			'accent'   => __( 'Main colour', 'phinomath' ),
			'accent-2' => __( 'Second colour', 'phinomath' ),
			'text'     => __( 'Text', 'phinomath' ),
			'muted'    => __( 'Secondary text', 'phinomath' ),
			'surface'  => __( 'Background', 'phinomath' ),
			'border'   => __( 'Border', 'phinomath' ),
		) as $property => $label ) {
			$args = array(
				'label'     => esc_html( $label ),
				'type'      => Controls_Manager::COLOR,
				'selectors' => array(
					'{{WRAPPER}} .phinomath-calculator' => '--phinomath-' . $property . ': {{VALUE}} !important;',
				),
			);
			if ( 0 === strpos( $property, 'accent' ) ) {
				// The chart reads these when it is drawn, so draw it again.
				$args['alpha']       = false;
				$args['render_type'] = 'template';
			}
			$this->add_control( 'colour_' . str_replace( '-', '_', $property ), $args );
		}
		$this->end_controls_section();
	}

	/**
	 * Style tab: typography.
	 *
	 * @return void
	 */
	private function typography_controls() {
		$this->start_controls_section(
			'section_style_typography',
			array(
				'label' => esc_html__( 'Typography', 'phinomath' ),
				'tab'   => Controls_Manager::TAB_STYLE,
			)
		);
		foreach ( array(
			'typography_labels'  => array( __( 'Input labels', 'phinomath' ), '.phinomath-field__label' ),
			'typography_results' => array( __( 'Result labels', 'phinomath' ), '.phinomath-result__label' ),
			'typography_values'  => array( __( 'Result values', 'phinomath' ), '.phinomath-result .phinomath-result__value' ),
		) as $name => $control ) {
			$this->add_group_control(
				Group_Control_Typography::get_type(),
				array(
					'name'     => $name,
					'label'    => esc_html( $control[0] ),
					'selector' => '{{WRAPPER}} ' . $control[1],
				)
			);
		}
		$this->end_controls_section();
	}

	/**
	 * Print the calculator.
	 *
	 * @return void
	 */
	protected function render() {
		$definition = Registry::get( static::TYPE );
		if ( null === $definition ) {
			return;
		}
		$overrides = self::field_overrides( $definition['fields'], (array) $this->get_settings_for_display() );
		echo wp_kses( Renderer::render( static::TYPE, array( 'fields' => $overrides ) ), Renderer::allowed_html() );
	}
}
