<?php
/**
 * Recurring deposit (RD) calculator: a fixed amount every month, with interest
 * compounded every quarter as banks in India do. The formula is the library's
 * rd().
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 70,
	'title'       => __( 'Recurring deposit (RD) calculator', 'phinomath' ),
	'description' => __( 'What a fixed monthly deposit grows to, with interest compounded every quarter.', 'phinomath' ),
	'fields'      => array(
		'monthlyAmount' => array(
			'label'   => __( 'Monthly deposit', 'phinomath' ),
			'unit'    => 'money',
			'default' => 5000,
			'min'     => 100,
			'max'     => 1000000,
			'step'    => 100,
		),
		'annualRate'    => array(
			'label'   => __( 'Interest rate (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 7,
			'min'     => 1,
			'max'     => 15,
			'step'    => 0.05,
		),
		'years'         => array(
			'label'   => __( 'Time period', 'phinomath' ),
			'unit'    => 'years',
			'default' => 5,
			'min'     => 1,
			'max'     => 10,
			'step'    => 0.5,
		),
	),
	'results'     => array(
		'invested' => array(
			'label' => __( 'Total deposits', 'phinomath' ),
			'words' => true,
		),
		'returns'  => array(
			'label' => __( 'Total interest', 'phinomath' ),
			'words' => true,
		),
		'total'    => array(
			'label'     => __( 'Maturity value', 'phinomath' ),
			'words'     => true,
			'highlight' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Total deposits and maturity value by year', 'phinomath' ),
		'series' => array(
			'invested' => __( 'Total deposits', 'phinomath' ),
			'total'    => __( 'Maturity value', 'phinomath' ),
		),
	),
);
