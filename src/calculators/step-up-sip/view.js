/**
 * Step-up SIP calculator. Fields, results and labels are in definition.php;
 * the formula is the library's stepUpSip() with a yearly percentage; everything
 * else is the shared runtime.
 */
window.phinomath.register( 'step-up-sip', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) => calc.stepUpSip( values ),
		results: ( result ) => ( {
			invested: result.invested,
			returns: result.returns,
			finalMonthlyAmount: result.finalMonthlyAmount,
			total: result.total,
		} ),
		chart: ( result ) => ( {
			type: 'line',
			points: result.series,
			series: [ 'invested', 'total' ],
		} ),
	} )
);
