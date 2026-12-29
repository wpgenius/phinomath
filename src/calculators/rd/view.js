/**
 * Recurring deposit calculator. Fields, results and labels are in
 * definition.php; the formula is the library's rd() with quarterly compounding;
 * everything else is the shared runtime.
 */
window.phinomath.register( 'rd', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) =>
			calc.rd( { ...values, compoundingPerYear: 4 } ),
		results: ( result ) => ( {
			invested: result.invested,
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
