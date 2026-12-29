<?php
/**
 * Public Provident Fund (PPF) calculator: one deposit at the start of every
 * year, for 15 years or longer in extensions of 5 years. The formula is the
 * library's ppf().
 *
 * The interest rate and the highest yearly deposit are set by the government
 * of India; the values here are starting points a site can change.
 *
 * @package WPGenius\Phinomath
 */

defined( 'ABSPATH' ) || exit;

$phinomath_terms = array();
foreach ( range( 15, 50, 5 ) as $phinomath_years ) {
	/* translators: %d: number of years, 15 or more. */
	$phinomath_terms[ $phinomath_years ] = sprintf( __( '%d years', 'phinomath' ), $phinomath_years );
}

return array(
	'order'       => 80,
	'title'       => __( 'PPF calculator', 'phinomath' ),
	'description' => __( 'What yearly deposits in a Public Provident Fund grow to.', 'phinomath' ),
	'fields'      => array(
		'yearlyAmount' => array(
			'label'   => __( 'Yearly deposit', 'phinomath' ),
			'unit'    => 'money',
			'default' => 150000,
			'min'     => 500,
			'max'     => 150000,
			'step'    => 500,
		),
		'annualRate'   => array(
			'label'   => __( 'Interest rate (per year)', 'phinomath' ),
			'unit'    => 'percent',
			'default' => 7.1,
			'min'     => 1,
			'max'     => 15,
			'step'    => 0.1,
		),
		'years'        => array(
			'label'   => __( 'Time period', 'phinomath' ),
			'default' => 15,
			'options' => $phinomath_terms,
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
	'table'       => array(
		'label'   => __( 'Yearly deposits, interest and balance', 'phinomath' ),
		'columns' => array(
			'deposit'  => __( 'Deposit', 'phinomath' ),
			'interest' => __( 'Interest', 'phinomath' ),
			'balance'  => __( 'Balance', 'phinomath' ),
		),
	),
);
