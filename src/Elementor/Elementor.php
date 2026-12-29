<?php
/**
 * Elementor integration: one widget per calculator, in their own category.
 *
 * Only hooks are added here. They fire when Elementor is active, so without
 * Elementor none of the widget classes (which extend Elementor's) is loaded.
 *
 * To add a calculator's widget, create its class in src/Elementor/Widgets/
 * and add it to WIDGETS. Elementor creates widgets by class name, so each
 * calculator needs its own class.
 *
 * @package WPGenius\Phinomath
 */

namespace WPGenius\Phinomath\Elementor;

use WPGenius\Phinomath\Assets;
use WPGenius\Phinomath\Calculator\Registry;

defined( 'ABSPATH' ) || exit;

/**
 * Elementor loader.
 */
class Elementor {

	/**
	 * Category of the widgets in Elementor's panel.
	 */
	const CATEGORY = 'phinomath';

	/**
	 * Calculator type => widget class.
	 */
	const WIDGETS = array(
		'sip'         => Widgets\Sip::class,
		'step-up-sip' => Widgets\StepUpSip::class,
		'lumpsum'     => Widgets\Lumpsum::class,
		'swp'         => Widgets\Swp::class,
		'goal'        => Widgets\Goal::class,
		'retirement'  => Widgets\Retirement::class,
		'emi'         => Widgets\Emi::class,
		'fd'          => Widgets\Fd::class,
		'rd'          => Widgets\Rd::class,
		'ppf'         => Widgets\Ppf::class,
		'cagr'        => Widgets\Cagr::class,
	);

	/**
	 * Add the Elementor hooks.
	 */
	public function __construct() {
		add_action( 'elementor/elements/categories_registered', array( $this, 'register_category' ) );
		add_action( 'elementor/widgets/register', array( $this, 'register_widgets' ) );
		add_action( 'elementor/preview/enqueue_scripts', array( $this, 'preview_assets' ) );
		add_action( 'elementor/frontend/after_enqueue_scripts', array( $this, 'frontend_script' ) );
	}

	/**
	 * Add the Phinomath category to the panel.
	 *
	 * @param \Elementor\Elements_Manager $elements_manager Elementor's elements manager.
	 * @return void
	 */
	public function register_category( $elements_manager ) {
		$elements_manager->add_category(
			self::CATEGORY,
			array(
				'title' => __( 'Phinomath', 'phinomath' ),
				'icon'  => 'eicon-number-field',
			)
		);
	}

	/**
	 * Register a widget for each available calculator.
	 *
	 * @param \Elementor\Widgets_Manager $widgets_manager Elementor's widgets manager.
	 * @return void
	 */
	public function register_widgets( $widgets_manager ) {
		foreach ( self::WIDGETS as $type => $class_name ) {
			if ( null !== Registry::get( $type ) ) {
				$widgets_manager->register( new $class_name() );
			}
		}
	}

	/**
	 * Load every calculator in the editor preview: a widget dropped on the page
	 * is added without a page load, so its script must already be there.
	 *
	 * @return void
	 */
	public function preview_assets() {
		foreach ( array_keys( Registry::all() ) as $type ) {
			Assets::enqueue( $type );
		}
	}

	/**
	 * Start calculators in content Elementor adds after the page has loaded
	 * (popups, editor changes, AJAX).
	 *
	 * @return void
	 */
	public function frontend_script() {
		if ( wp_script_is( Assets::ELEMENTOR, 'registered' ) ) {
			wp_enqueue_script( Assets::ELEMENTOR );
		}
	}
}
