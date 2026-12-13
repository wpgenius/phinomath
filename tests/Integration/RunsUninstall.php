<?php
/**
 * Runs uninstall.php from integration tests.
 *
 * @package WPGenius\Phinomath
 */

namespace WPGenius\Phinomath\Tests\Integration;

/**
 * The file declares functions, so it can be loaded only once per test run:
 * the first call loads it (which uninstalls), later calls call its function.
 */
trait RunsUninstall {

	/**
	 * Run the uninstall routine as WordPress would.
	 */
	private function uninstall() {
		if ( function_exists( 'phinomath_uninstall' ) ) {
			phinomath_uninstall();
			return;
		}
		if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
			define( 'WP_UNINSTALL_PLUGIN', 'phinomath-financial-calculators/phinomath-financial-calculators.php' );
		}
		require dirname( __DIR__, 2 ) . '/uninstall.php';
	}
}
