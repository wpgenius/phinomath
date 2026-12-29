<?php
/**
 * CAGR calculator: the yearly growth rate between two values. The formula is
 * the library's cagr().
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 90,
	'title'       => __( 'CAGR calculator', 'phinomath' ),
	'description' => __( 'The yearly growth rate (CAGR) of an investment, from its start and end value.', 'phinomath' ),
	'fields'      => array(
		'startValue' => array(
			'label'   => __( 'Value at the start', 'phinomath' ),
			'unit'    => 'money',
			'default' => 100000,
			'min'     => 1000,
			'max'     => 100000000,
			'step'    => 1000,
		),
		'endValue'   => array(
			'label'   => __( 'Value at the end', 'phinomath' ),
			'unit'    => 'money',
			'default' => 200000,
			'min'     => 0,
			'max'     => 100000000,
			'step'    => 1000,
		),
		'years'      => array(
			'label'   => __( 'Time period', 'phinomath' ),
			'unit'    => 'years',
			'default' => 5,
			'min'     => 1,
			'max'     => 40,
			'step'    => 0.5,
		),
	),
	'results'     => array(
		'gain'        => array(
			'label' => __( 'Gain or loss', 'phinomath' ),
		),
		'totalReturn' => array(
			'label'  => __( 'Total return', 'phinomath' ),
			'format' => 'percent',
		),
		'cagr'        => array(
			'label'     => __( 'Yearly growth rate (CAGR)', 'phinomath' ),
			'format'    => 'percent',
			'highlight' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Value of the investment by year, at a steady growth rate', 'phinomath' ),
		'series' => array(
			'value' => __( 'Value', 'phinomath' ),
		),
	),
);
