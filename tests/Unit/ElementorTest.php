<?php
/**
 * Tests for src/Elementor/.
 *
 * @package WPGenius\Phinomath
 */

namespace WPGenius\Phinomath\Tests\Unit;

use Brain\Monkey\Filters;
use Brain\Monkey\Functions;
use WPGenius\Phinomath\Calculator\Registry;
use WPGenius\Phinomath\Elementor\Elementor;
use WPGenius\Phinomath\Elementor\Widget;
use WPGenius\Phinomath\Elementor\Widgets\Sip;
use WPGenius\Phinomath\Tests\TestCase;

require_once dirname( __DIR__ ) . '/elementor-stubs.php';

/**
 * Elementor widget tests.
 */
class ElementorTest extends TestCase {

	public function test_every_calculator_has_its_own_widget() {
		$manager = new \Elementor\Widgets_Manager();
		( new Elementor() )->register_widgets( $manager );

		$names = array_map(
			static function ( $widget ) {
				return $widget->get_name();
			},
			$manager->widgets
		);
		$types = array_keys( Registry::all() );
		$this->assertSame( $types, array_keys( Elementor::WIDGETS ), 'A calculator without a widget: add its class to Elementor::WIDGETS.' );
		$this->assertSame( preg_filter( '/^/', 'phinomath-', $types ), $names );
		foreach ( $manager->widgets as $widget ) {
			$this->assertNotSame( '', $widget->get_title() );
		}
	}

	public function test_a_calculator_removed_by_the_filter_has_no_widget() {
		Filters\expectApplied( 'phinomath_calculators' )->andReturnUsing(
			static function ( $definitions ) {
				unset( $definitions['sip'] );
				return $definitions;
			}
		);
		$manager = new \Elementor\Widgets_Manager();
		( new Elementor() )->register_widgets( $manager );

		$this->assertCount( count( Elementor::WIDGETS ) - 1, $manager->widgets );
	}

	public function test_only_numeric_settings_become_overrides() {
		$this->assertSame(
			array(
				'monthlyAmount' => array( 'default' => 10000.0 ),
				'years'         => array(
					'min' => 0.0,
					'max' => 25.0,
				),
			),
			Widget::field_overrides(
				array(
					'monthlyAmount' => array(),
					'years'         => array(),
				),
				array(
					'field_monthlyAmount_default' => 10000,
					'field_monthlyAmount_min'     => '',
					'field_monthlyAmount_step'    => '1"><script>',
					'field_years_min'             => 0,
					'field_years_max'             => '25',
					'field_other_min'             => 5,
				)
			)
		);
	}

	public function test_controls_cover_each_field_and_show_the_site_values() {
		Functions\when( 'get_option' )->justReturn( array( 'limits_sip' => array( 'years' => array( 'max' => 30 ) ) ) );
		$widget   = new Sip();
		$register = new \ReflectionMethod( $widget, 'register_controls' );
		$register->setAccessible( true );
		$register->invoke( $widget );

		foreach ( array_keys( Registry::get( 'sip' )['fields'] ) as $key ) {
			foreach ( Widget::PROPS as $prop ) {
				$this->assertArrayHasKey( "field_{$key}_{$prop}", $widget->controls );
			}
		}
		$this->assertSame( '30', $widget->controls['field_years_max']['placeholder'] );
		$this->assertSame( 'template', $widget->controls['colour_accent']['render_type'], 'The chart is redrawn in the new colour.' );
	}

	public function test_a_choice_is_one_list_without_limits() {
		Functions\when( 'get_option' )->justReturn( array() );
		$widget   = new \WPGenius\Phinomath\Elementor\Widgets\Fd();
		$register = new \ReflectionMethod( $widget, 'register_controls' );
		$register->setAccessible( true );
		$register->invoke( $widget );

		$this->assertSame( array( '', 0, 1, 3, 12 ), array_keys( $widget->controls['field_payout_default']['options'] ) );
		$this->assertArrayNotHasKey( 'field_payout_max', $widget->controls );
	}
}
