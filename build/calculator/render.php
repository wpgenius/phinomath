<?php
/**
 * Front end of the Phinomath Calculator block: the shared renderer inside the
 * block wrapper (alignment, margin, extra classes).
 *
 * @package WPGenius\Phinomath
 *
 * @var array<string, mixed> $attributes Block attributes: type, fields.
 */

defined( 'ABSPATH' ) || exit;

$phinomath_type = isset( $attributes['type'] ) ? sanitize_key( (string) $attributes['type'] ) : '';
$phinomath_html = '' === $phinomath_type ? '' : WPGenius\Phinomath\Calculator\Renderer::render(
	$phinomath_type,
	array( 'fields' => isset( $attributes['fields'] ) && is_array( $attributes['fields'] ) ? $attributes['fields'] : array() )
);

if ( '' !== $phinomath_html ) {
	echo wp_kses(
		'<div ' . get_block_wrapper_attributes() . '>' . $phinomath_html . '</div>',
		WPGenius\Phinomath\Calculator\Renderer::allowed_html()
	);
}
