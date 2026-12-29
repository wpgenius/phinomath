<?php
/**
 * Retirement calculator: the savings needed at retirement and the monthly
 * investment that builds them. Expenses rise with inflation once a year, also
 * after retiring. The formula is the library's retirement().
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

return array(
	'order'       => 45,
	'title'       => __( 'Retirement calculator', 'phinomath' ),
	'description' => __( 'The savings you need to retire, and the monthly investment to get there.', 'phinomath' ),
	'fields'      => array(
		'currentAge'      => array(
			'label'   => __( 'Your age today', 'phinomath' ),
			'unit'    => 'years',
			'default' => 30,
			'min'     => 18,
			'max'     => 80,
			'step'    => 1,
		),
		'retirementAge'   => array(
			'label'   => __( 'Age when you retire', 'phinomath' ),
			'unit'    => 'years',
			'default' => 60,
			'min'     => 30,
			'max'     => 85,
			'step'    => 1,
		),
		'lifeExpectancy'  => array(
			'label'   => __( 'Plan until age', 'phinomath' ),
			'unit'    => 'years',
			'default' => 85,
			'min'     => 50,
			'max'     => 110,
			'step'    => 1,
		),
		'monthlyExpenses' => array(
			'label'   => __( 'Monthly expenses today', 'phinomath' ),
			'unit'    => 'money',
			'default' => 50000,
			'min'     => 1000,
			'max'     => 1000000,
			'step'    => 1000,
		),
		'currentSavings'  => array(
			'label'   => __( 'Savings already put aside', 'phinomath' ),
			'unit'    => 'money',
			'default' => 500000,
			'min'     => 0,
			'max'     => 100000000,
			'step'    => 10000,
		),
		'inflationRate'   => array(
			'label'   => __( 'Inflation (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 6,
			'min'     => 0,
			'max'     => 15,
			'step'    => 0.1,
		),
		'annualRate'      => array(
			'label'   => __( 'Return rate before retirement (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 12,
			'min'     => 1,
			'max'     => 30,
			'step'    => 0.1,
		),
		'retirementRate'  => array(
			'label'   => __( 'Return rate after retirement (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 7,
			'min'     => 0,
			'max'     => 20,
			'step'    => 0.1,
		),
	),
	'results'     => array(
		'expensesAtRetirement' => array(
			'label' => __( 'Monthly expenses when you retire', 'phinomath' ),
		),
		'corpus'               => array(
			'label' => __( 'Savings needed when you retire', 'phinomath' ),
			'words' => true,
		),
		'savingsFutureValue'   => array(
			'label' => __( 'Your savings will grow to', 'phinomath' ),
		),
		'monthlyInvestment'    => array(
			'label'     => __( 'Invest every month', 'phinomath' ),
			'words'     => true,
			'highlight' => true,
		),
	),
	'chart'       => array(
		'label'  => __( 'Your savings by year, before and after you retire', 'phinomath' ),
		'series' => array(
			'balance' => __( 'Savings', 'phinomath' ),
		),
	),
	'messages'    => array(
		'covered' => __( 'Your savings already cover your retirement. No monthly investment is needed.', 'phinomath' ),
		'ages'    => __( 'Check the ages: you must retire after your age today, and plan until an age after that.', 'phinomath' ),
	),
);
