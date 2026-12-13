<?php
/**
 * SIP calculator: what a fixed monthly investment grows to.
 *
 * Field keys are the inputs of the library's sip() function.
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 10,
	'title'       => __( 'SIP calculator', 'phinomath' ),
	'description' => __( 'What a fixed monthly investment (SIP) grows to.', 'phinomath' ),
	'fields'      => array(
		'monthlyAmount' => array(
			'label'   => __( 'Monthly investment', 'phinomath' ),
			'unit'    => 'money',
			'default' => 25000,
			'min'     => 500,
			'max'     => 1000000,
			'step'    => 500,
		),
		'annualRate'    => array(
			'label'   => __( 'Expected return rate (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 12,
			'min'     => 1,
			'max'     => 30,
			'step'    => 0.1,
		),
		'years'         => array(
			'label'   => __( 'Time period', 'phinomath' ),
			'unit'    => 'years',
			'default' => 10,
			'min'     => 1,
			'max'     => 40,
			'step'    => 1,
		),
	),
	'results'     => array(
		'invested' => array(
			'label' => __( 'Amount invested', 'phinomath' ),
			'words' => true,
		),
		'returns'  => array(
			'label' => __( 'Estimated returns', 'phinomath' ),
			'words' => true,
		),
		'total'    => array(
			'label'     => __( 'Total value', 'phinomath' ),
			'words'     => true,
			'highlight' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Amount invested and total value by year', 'phinomath' ),
		'series' => array(
			'invested' => __( 'Amount invested', 'phinomath' ),
			'total'    => __( 'Total value', 'phinomath' ),
		),
	),
);
