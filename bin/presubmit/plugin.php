<?php
/**
 * What the pre-submission runtime check exercises in Phinomath. The only file
 * in bin/presubmit/ to edit for this plugin; runtime.php does the rest.
 *
 * Every key is optional. Callbacks run on a clean site with WP_DEBUG, as the
 * administrator, after activation. Callbacks that return text add it to the
 * results line as "key=value" pairs.
 *
 * The check runs as a script, not an admin page request, so is_admin() is
 * false while the plugin loads. Phinomath starts its admin parts only under
 * is_admin() (src/Plugin.php), so 'setup' starts them, or the Dashboard and
 * own-screen checks would see no admin hooks and pass without checking.
 *
 * Run by bin/presubmit/run.sh inside WordPress Playground; not part of the plugin.
 */

$phinomath_types = array_keys( WPGenius\Phinomath\Calculator\Registry::all() );

return array(
	// Option, transient, cron hook and table names start with "phinomath".
	'prefix'           => 'phinomath',

	// Start the admin parts (see above).
	'setup'            => static function () {
		new WPGenius\Phinomath\Admin\Admin();
		new WPGenius\Phinomath\Admin\Settings();
	},

	// Settings → Phinomath, where the admin CSS/JS must load (and only there).
	'own_screen'       => 'settings_page_' . WPGenius\Phinomath\Admin\Settings::PAGE,

	// Every calculator, as a block and as a shortcode.
	'render'           => array_merge(
		array_map(
			static function ( $type ) {
				return '<!-- wp:phinomath/calculator {"type":"' . $type . '","align":"wide"} /-->';
			},
			$phinomath_types
		),
		array_map(
			static function ( $type ) {
				return '[phinomath_calculator type="' . $type . '"]';
			},
			$phinomath_types
		)
	),

	// Each one rendered, and only the shown calculators' scripts queued.
	'check_render'     => static function ( $html ) use ( $phinomath_types ) {
		$scripts = array_filter(
			wp_scripts()->queue,
			static function ( $handle ) {
				return 0 === strpos( $handle, 'phinomath' );
			}
		);
		return 'calculators=' . substr_count( $html, 'class="phinomath-calculator ' ) . '/' . ( 2 * count( $phinomath_types ) )
			. ' scripts=' . implode( ',', $scripts );
	},

	// Settings → Phinomath.
	'settings_page'    => static function () {
		$GLOBALS['plugin_page'] = WPGenius\Phinomath\Admin\Settings::PAGE;
		$settings               = new WPGenius\Phinomath\Admin\Settings();
		$settings->register_settings();
		$settings->render_page();
	},

	// Before uninstall: tick "Delete data on uninstall".
	'before_uninstall' => static function () {
		$options                = (array) get_option( 'phinomath_settings', array() );
		$options['delete_data'] = 1;
		update_option( 'phinomath_settings', $options );
	},
);
