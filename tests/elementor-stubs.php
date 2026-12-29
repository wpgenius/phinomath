<?php
/**
 * The parts of Elementor's API the widgets use, for the unit tests and
 * PHPStan (Elementor itself isn't installed for either).
 *
 * @package WPGenius\Phinomath
 */

// phpcs:disable Generic.Files.OneObjectStructurePerFile, Generic.Commenting.DocComment, Squiz.Commenting, Generic.CodeAnalysis.UnusedFunctionParameter

namespace Elementor;

/**
 * Control and tab names.
 */
class Controls_Manager {
	const TAB_CONTENT = 'content';
	const TAB_STYLE   = 'style';
	const TEXT        = 'text';
	const SELECT      = 'select';
	const COLOR       = 'color';
}

/**
 * Typography controls.
 */
class Group_Control_Typography {

	/** @return string */
	public static function get_type() {
		return 'typography';
	}
}

/**
 * Widget base: records the controls it is given.
 */
abstract class Widget_Base {

	/** @var array<string, array<string, mixed>> */
	public $controls = array();

	/** @var array<string, mixed> */
	public $settings = array();

	/**
	 * @param string               $id   Section ID.
	 * @param array<string, mixed> $args Arguments.
	 * @return void
	 */
	public function start_controls_section( $id, array $args = array() ) {}

	/** @return void */
	public function end_controls_section() {}

	/**
	 * @param string               $id   Control ID.
	 * @param array<string, mixed> $args Arguments.
	 * @return void
	 */
	public function add_control( $id, array $args ) {
		$this->controls[ $id ] = $args;
	}

	/**
	 * @param string               $type Group type.
	 * @param array<string, mixed> $args Arguments.
	 * @return void
	 */
	public function add_group_control( $type, array $args = array() ) {
		$this->controls[ $args['name'] ] = $args;
	}

	/** @return array<string, mixed> */
	public function get_settings_for_display() {
		return $this->settings;
	}
}

/**
 * Widgets manager.
 */
class Widgets_Manager {

	/** @var Widget_Base[] */
	public $widgets = array();

	/**
	 * @param Widget_Base $widget Widget.
	 * @return void
	 */
	public function register( $widget ) {
		$this->widgets[] = $widget;
	}
}

/**
 * Elements manager.
 */
class Elements_Manager {

	/**
	 * @param string               $name Category.
	 * @param array<string, mixed> $args Arguments.
	 * @return void
	 */
	public function add_category( $name, array $args ) {}
}
