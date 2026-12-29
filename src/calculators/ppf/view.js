/**
 * PPF calculator. Fields, results and labels are in definition.php; the formula
 * is the library's ppf(); everything else is the shared runtime. The table is
 * the yearly deposits, interest and balance.
 */

/**
 * Schedule rows for the table, in the calendar year the balance is reached (as
 * in the chart).
 *
 * @param {Array<Object>} schedule The library's yearly schedule.
 * @return {Array<Object>} Rows with `month` for the year label.
 */
export function scheduleRows( schedule ) {
	return ( schedule || [] ).map( ( row ) => ( {
		...row,
		month: row.year * 12,
	} ) );
}

window.phinomath.register( 'ppf', ( element, settings, runtime ) =>
	runtime.mount( element, settings, {
		calculate: ( values, calc ) => calc.ppf( values ),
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
		table: ( result ) => ( {
			points: scheduleRows( result.schedule ),
			series: [ 'deposit', 'interest', 'balance' ],
		} ),
	} )
);
