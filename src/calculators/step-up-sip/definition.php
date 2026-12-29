<?php
/**
 * Step-up SIP calculator: what a monthly investment grows to when it is
 * raised every year. The formula is the library's stepUpSip().
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 12,
	'title'       => __( 'Step-up SIP calculator', 'phinomath' ),
	'description' => __( 'What a monthly investment grows to when you raise it every year.', 'phinomath' ),
	'fields'      => array(
		'monthlyAmount' => array(
			'label'   => __( 'Monthly investment to start with', 'phinomath' ),
			'unit'    => 'money',
			'default' => 25000,
			'min'     => 500,
			'max'     => 1000000,
			'step'    => 500,
		),
		'stepUpRate'    => array(
			'label'   => __( 'Yearly increase in the investment', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 10,
			'min'     => 0,
			'max'     => 50,
			'step'    => 1,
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
		'invested'           => array(
			'label' => __( 'Amount invested', 'phinomath' ),
			'words' => true,
		),
		'returns'            => array(
			'label' => __( 'Estimated returns', 'phinomath' ),
			'words' => true,
		),
		'finalMonthlyAmount' => array(
			'label' => __( 'Monthly investment in the last year', 'phinomath' ),
		),
		'total'              => array(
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
