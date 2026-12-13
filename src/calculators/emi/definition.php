<?php
/**
 * EMI calculator: the monthly instalment of a loan, with interest reducing
 * every month, and a yearly repayment schedule.
 *
 * Written from scratch. Field keys are the inputs of the library's emi()
 * function.
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 50,
	'title'       => __( 'EMI calculator', 'phinomath' ),
	'description' => __( 'The monthly instalment (EMI) of a loan, and how much of it is interest.', 'phinomath' ),
	'fields'      => array(
		'principal'  => array(
			'label'   => __( 'Loan amount', 'phinomath' ),
			'unit'    => 'money',
			'default' => 1000000,
			'min'     => 10000,
			'max'     => 100000000,
			'step'    => 10000,
		),
		'annualRate' => array(
			'label'   => __( 'Interest rate (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 9,
			'min'     => 1,
			'max'     => 30,
			'step'    => 0.05,
		),
		'years'      => array(
			'label'   => __( 'Loan tenure', 'phinomath' ),
			'unit'    => 'years',
			'default' => 20,
			'min'     => 1,
			'max'     => 30,
			'step'    => 1,
		),
	),
	'results'     => array(
		'emi'           => array(
			'label'     => __( 'Monthly EMI', 'phinomath' ),
			'words'     => true,
			'highlight' => true,
		),
		'principal'     => array(
			'label' => __( 'Principal amount', 'phinomath' ),
		),
		'totalInterest' => array(
			'label' => __( 'Total interest', 'phinomath' ),
			'words' => true,
		),
		'totalPayment'  => array(
			'label' => __( 'Total amount payable', 'phinomath' ),
			'words' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Principal and interest in the total amount payable', 'phinomath' ),
		'series' => array(
			'principal'     => __( 'Principal', 'phinomath' ),
			'totalInterest' => __( 'Interest', 'phinomath' ),
		),
	),
	'table'       => array(
		'label'   => __( 'Yearly repayment schedule', 'phinomath' ),
		'columns' => array(
			'principalPaid' => __( 'Principal paid', 'phinomath' ),
			'interestPaid'  => __( 'Interest paid', 'phinomath' ),
			'balance'       => __( 'Balance', 'phinomath' ),
		),
	),
);
