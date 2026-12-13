<?php
/**
 * Unit test bootstrap: loads the plugin's classes without WordPress.
 * WordPress functions are mocked per test with Brain Monkey.
 *
 * @package WPGenius\Phinomath
 */

require_once dirname( __DIR__ ) . '/vendor/autoload.php';

define( 'ABSPATH', __DIR__ . '/' );
define( 'PHINOMATH_VERSION', '0.0.0-test' );
define( 'PHINOMATH_FILE', dirname( __DIR__ ) . '/phinomath-financial-calculators.php' );
define( 'PHINOMATH_DIR_PATH', dirname( __DIR__ ) . '/' );
define( 'PHINOMATH_DIR_URL', 'https://example.test/wp-content/plugins/phinomath-financial-calculators/' );

require_once dirname( __DIR__ ) . '/src/autoload.php';
