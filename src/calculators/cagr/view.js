/**
 * CAGR calculator. Fields, results and labels are in definition.php; the
 * formula is the library's cagr(); everything else is the shared runtime.
 */
window.phinomath.register( 'cagr', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) => calc.cagr( values ),
		results: ( result ) => ( {
			gain: result.gain,
			totalReturn: result.totalReturn,
			cagr: result.cagr,
		} ),
		chart: ( result ) => ( {
			type: 'line',
			points: result.series,
			series: [ 'value' ],
		} ),
	} )
);
