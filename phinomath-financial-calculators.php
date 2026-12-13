<?php
/**
 * Plugin Name:       Phinomath – Financial Calculators
 * Plugin URI:        https://github.com/wpgenius/phinomath-financial-calculators
 * Description:       SIP, lump sum, SWP, goal and EMI calculators with live results and charts. Add them with a block or a shortcode.
 * Version:           1.1.8
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Team WPGenius
 * Author URI:        https://wpgenius.in
 * License:           GPL-3.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain:       phinomath-financial-calculators
 * Domain Path:       /languages
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

// The release workflow keeps PHINOMATH_VERSION in sync with the Version header.
define( 'PHINOMATH_VERSION', '1.1.8' );
define( 'PHINOMATH_FILE', __FILE__ );
define( 'PHINOMATH_DIR_PATH', plugin_dir_path( __FILE__ ) );
define( 'PHINOMATH_DIR_URL', plugin_dir_url( __FILE__ ) );

// Loads WPGenius\Phinomath\* classes from src/. No Composer needed at runtime.
require_once PHINOMATH_DIR_PATH . 'src/autoload.php';

register_activation_hook( __FILE__, array( 'WPGenius\Phinomath\Installer', 'activate' ) );
register_deactivation_hook( __FILE__, array( 'WPGenius\Phinomath\Installer', 'deactivate' ) );
// Cleanup when the plugin is deleted lives in uninstall.php.

add_action( 'plugins_loaded', array( 'WPGenius\Phinomath\Plugin', 'boot' ) );
