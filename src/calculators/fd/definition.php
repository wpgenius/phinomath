<?php
/**
 * Fixed deposit (FD) calculator: interest that is kept in the deposit or paid
 * out. The formula is the library's fd().
 *
 * The payout values are the months between two payouts; 0 is at maturity. They
 * are saved in pages (shortcodes, blocks): never change their meaning.
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 60,
	'title'       => __( 'Fixed deposit (FD) calculator', 'phinomath' ),
	'description' => __( 'The interest and maturity value of a fixed deposit.', 'phinomath' ),
	'fields'      => array(
		'amount'             => array(
			'label'   => __( 'Deposit amount', 'phinomath' ),
			'unit'    => 'money',
			'default' => 100000,
			'min'     => 1000,
			'max'     => 100000000,
			'step'    => 1000,
		),
		'annualRate'         => array(
			'label'   => __( 'Interest rate (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 7,
			'min'     => 1,
			'max'     => 15,
			'step'    => 0.05,
		),
		'years'              => array(
			'label'   => __( 'Time period', 'phinomath' ),
			'unit'    => 'years',
			'default' => 5,
			'min'     => 1,
			'max'     => 20,
			'step'    => 0.5,
		),
		'compoundingPerYear' => array(
			'label'   => __( 'Interest is added', 'phinomath' ),
			'default' => 4,
			'options' => array(
				12 => __( 'Every month', 'phinomath' ),
				4  => __( 'Every quarter', 'phinomath' ),
				2  => __( 'Every half year', 'phinomath' ),
				1  => __( 'Every year', 'phinomath' ),
			),
		),
		'payout'             => array(
			'label'   => __( 'Interest is paid out', 'phinomath' ),
			'default' => 0,
			'options' => array(
				0  => __( 'At maturity', 'phinomath' ),
				1  => __( 'Every month', 'phinomath' ),
				3  => __( 'Every quarter', 'phinomath' ),
				12 => __( 'Every year', 'phinomath' ),
			),
		),
	),
	'results'     => array(
		'invested'     => array(
			'label' => __( 'Deposit amount', 'phinomath' ),
			'words' => true,
		),
		'payoutAmount' => array(
			'label' => __( 'Interest in each payout', 'phinomath' ),
		),
		'returns'      => array(
			'label' => __( 'Total interest', 'phinomath' ),
			'words' => true,
		),
		'total'        => array(
			'label'     => __( 'Deposit and interest', 'phinomath' ),
			'words'     => true,
			'highlight' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Deposit and total value by year', 'phinomath' ),
		'series' => array(
			'invested' => __( 'Deposit amount', 'phinomath' ),
			'total'    => __( 'Deposit and interest', 'phinomath' ),
		),
	),
);
