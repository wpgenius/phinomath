/**
 * Fixed deposit calculator. Fields, results and labels are in definition.php;
 * the formula is the library's fd(); everything else is the shared runtime.
 */

/**
 * The library's name for each payout value (months between two payouts).
 */
const PAYOUTS = { 0: 'maturity', 1: 'monthly', 3: 'quarterly', 12: 'yearly' };

window.phinomath.register( 'fd', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) =>
			calc.fd( { ...values, payout: PAYOUTS[ values.payout ] } ),
		results: ( result ) => ( {
			invested: result.invested,
			// Nothing is paid out before maturity: no row for it.
			payoutAmount: result.payoutAmount || null,
			returns: result.returns,
			total: result.total,
		} ),
		chart: ( result ) => ( {
			type: 'line',
			points: result.series,
			series: [ 'invested', 'total' ],
		} ),
	} )
);
