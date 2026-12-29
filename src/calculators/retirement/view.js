/**
 * Retirement calculator. Fields, results, labels and messages are in
 * definition.php; the formula is the library's retirement(); everything else
 * is the shared runtime.
 */

/**
 * Whether the ages are in the order the formula needs. The sliders can put
 * them in any order.
 *
 * @param {Object} values Field values.
 * @return {boolean} True when today < retirement < end of the plan.
 */
export function agesInOrder( values ) {
	return (
		values.currentAge < values.retirementAge &&
		values.retirementAge < values.lifeExpectancy
	);
}

window.phinomath.register( 'retirement', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) => calc.retirement( values ),
		error: ( values ) =>
			agesInOrder( values ) ? '' : settings?.messages?.ages || '',
		results: ( result ) => ( {
			expensesAtRetirement: result.expensesAtRetirement,
			corpus: result.corpus,
			savingsFutureValue: result.savingsFutureValue,
			monthlyInvestment: result.monthlyInvestment,
		} ),
		message: ( result ) =>
			result.shortfall <= 0 ? settings?.messages?.covered || '' : '',
		chart: ( result ) => ( {
			type: 'line',
			points: result.series,
			series: [ 'balance' ],
		} ),
	} )
);
