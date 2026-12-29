import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as calc from '../../src/vendor/financial-calculators/financial-calculators.esm.js';
import { createFormat, mount, yearLabel } from '../../src/runtime/mount';

/**
 * Markup like Renderer::render() produces for a two-field calculator.
 *
 * @param {string} id Instance ID.
 * @return {HTMLElement} Calculator element.
 */
function markup( id ) {
	const settings = {
		fields: {
			monthlyAmount: {
				min: 500,
				max: 1000000,
				step: 500,
				default: 25000,
			},
			annualRate: { min: 1, max: 30, step: 0.5, default: 12 },
			years: { min: 1, max: 40, step: 1, default: 10 },
		},
		format: {
			system: 'indian',
			symbol: '₹',
			position: 'before',
			words: true,
		},
		series: { invested: 'Amount invested', total: 'Total value' },
		i18n: { year: 'Year', error: 'Please check the values entered.' },
	};
	const field = ( key, value, min, max, step, money ) => `
		<div class="phinomath-field${ money ? ' phinomath-field--money' : '' }" data-field="${ key }">
			<input class="phinomath-field__number" type="number" min="${ min }" max="${ max }" step="${ step }" value="${ value }" data-default="${ value }">
			<input class="phinomath-field__range" type="range" min="${ min }" max="${ max }" step="${ step }" value="${ value }">
			<div class="phinomath-field__limits"><span data-limit="min"></span><span data-limit="max"></span></div>
		</div>`;
	const element = document.createElement( 'div' );
	element.className = 'phinomath-calculator';
	element.id = id;
	element.dataset.phinomathSettings = JSON.stringify( settings );
	element.innerHTML = `
		${ field( 'monthlyAmount', 25000, 500, 1000000, 500, true ) }
		${ field( 'annualRate', 12, 1, 30, 0.5, false ) }
		${ field( 'years', 10, 1, 40, 1, false ) }
		<dl class="phinomath-results">
			<div class="phinomath-result" data-result="invested" data-format="money"><dt class="phinomath-result__label">Invested</dt><dd class="phinomath-result__value"></dd></div>
			<div class="phinomath-result" data-result="total" data-format="money" data-highlight><dt class="phinomath-result__label">Total value</dt><dd class="phinomath-result__value"></dd><dd class="phinomath-result__words"></dd></div>
		</dl>
		<p class="phinomath-message" hidden></p>
		<figure class="phinomath-chart"><canvas></canvas><details class="phinomath-table"><table><thead></thead><tbody></tbody></table></details></figure>
		<p data-phinomath-status></p>`;
	document.body.appendChild( element );
	return element;
}

const charts = [];
class FakeChart {
	constructor( canvas, config ) {
		this.canvas = canvas;
		this.config = config;
		this.data = config.data;
		this.updates = 0;
		charts.push( this );
	}
	update() {
		this.updates++;
	}
	destroy() {}
}

const spec = {
	calculate: ( values, lib ) => lib.sip( values ),
	results: ( result ) => ( {
		invested: result.invested,
		total: result.total,
	} ),
	chart: ( result ) => ( {
		type: 'line',
		points: result.series,
		series: [ 'invested', 'total' ],
	} ),
};

const start = ( element ) =>
	mount(
		element,
		JSON.parse( element.dataset.phinomathSettings ),
		{ calc, Chart: FakeChart },
		spec
	);

const text = ( element, key ) =>
	element.querySelector( `[data-result="${ key }"] .phinomath-result__value` )
		.textContent;

beforeEach( () => {
	document.body.innerHTML = '';
	charts.length = 0;
	vi.useFakeTimers();
} );

describe( 'mount', () => {
	it( 'calculates on load, with words, chart and table', () => {
		const element = markup( 'a' );
		start( element );

		expect( text( element, 'total' ) ).toBe( '₹58,08,477' );
		expect( text( element, 'invested' ) ).toBe( '₹30,00,000' );
		expect(
			element.querySelector( '.phinomath-result__words' ).textContent
		).toBe(
			'Fifty Eight Lakh Eight Thousand Four Hundred and Seventy Seven'
		);
		expect( charts ).toHaveLength( 1 );
		expect( charts[ 0 ].data.datasets.map( ( d ) => d.label ) ).toEqual( [
			'Amount invested',
			'Total value',
		] );
		expect( element.querySelectorAll( 'tbody tr' ) ).toHaveLength( 11 );
		expect(
			element.querySelector( '[data-limit="max"]' ).textContent
		).toBe( '₹10,00,000' );
	} );

	it( 'announces the highlighted result after a pause', () => {
		const element = markup( 'a' );
		start( element );
		vi.advanceTimersByTime( 700 );

		expect(
			element.querySelector( '[data-phinomath-status]' ).textContent
		).toBe( 'Total value: ₹58,08,477.' );
	} );

	it( 'keeps the number box and the slider in sync', () => {
		const element = markup( 'a' );
		start( element );
		const number = element.querySelector(
			'[data-field="years"] .phinomath-field__number'
		);
		const range = element.querySelector(
			'[data-field="years"] .phinomath-field__range'
		);

		range.value = '20';
		range.dispatchEvent( new Event( 'input' ) );
		expect( number.value ).toBe( '20' );

		number.value = '15';
		number.dispatchEvent( new Event( 'input' ) );
		expect( range.value ).toBe( '15' );
	} );

	it( 'clamps on change and falls back to the default when emptied', () => {
		const element = markup( 'a' );
		const instance = start( element );
		const number = element.querySelector(
			'[data-field="annualRate"] .phinomath-field__number'
		);

		number.value = '99';
		number.dispatchEvent( new Event( 'change' ) );
		expect( number.value ).toBe( '30' );

		number.value = '';
		number.dispatchEvent( new Event( 'change' ) );
		expect( number.value ).toBe( '12' );
		expect( instance.values().annualRate ).toBe( 12 );
	} );

	it( 'uses a rate of exactly 1%', () => {
		const element = markup( 'a' );
		const instance = start( element );
		const number = element.querySelector(
			'[data-field="annualRate"] .phinomath-field__number'
		);

		number.value = '1';
		number.dispatchEvent( new Event( 'change' ) );
		instance.update();

		expect( text( element, 'total' ) ).not.toBe( '₹58,08,477' );
		expect( instance.values().annualRate ).toBe( 1 );
	} );

	it( 'keeps two calculators on one page independent', () => {
		const first = markup( 'a' );
		const second = markup( 'b' );
		start( first );
		const other = start( second );

		const years = second.querySelector(
			'[data-field="years"] .phinomath-field__number'
		);
		years.value = '20';
		years.dispatchEvent( new Event( 'change' ) );
		other.update();

		expect( text( first, 'total' ) ).toBe( '₹58,08,477' );
		expect( text( second, 'total' ) ).not.toBe( '₹58,08,477' );
		expect( charts ).toHaveLength( 2 );
	} );

	it( 'shows a message instead of failing when the calculation throws', () => {
		const element = markup( 'a' );
		mount(
			element,
			{},
			{ calc, Chart: FakeChart },
			{
				calculate: () => {
					throw new RangeError( 'bad' );
				},
			}
		);

		const message = element.querySelector( '.phinomath-message' );
		expect( message.hidden ).toBe( false );
		expect( message.textContent ).toBe(
			'Please check the values entered.'
		);
	} );
} );

describe( 'robustness', () => {
	it( 'shows a message, not a half-updated widget, when showing the result fails', () => {
		const element = markup( 'a' );
		expect( () =>
			mount(
				element,
				JSON.parse( element.dataset.phinomathSettings ),
				{ calc, Chart: FakeChart },
				{
					...spec,
					// e.g. a library result that is not a finite number.
					results: () => ( { invested: NaN, total: Infinity } ),
				}
			)
		).not.toThrow();

		const message = element.querySelector( '.phinomath-message' );
		expect( message.hidden ).toBe( false );
		expect( message.textContent ).toBe(
			'Please check the values entered.'
		);
		expect( text( element, 'total' ) ).toBe( '–' );
	} );

	it( 'clears the previous results when a later calculation fails', () => {
		const element = markup( 'a' );
		let fail = false;
		const instance = mount(
			element,
			JSON.parse( element.dataset.phinomathSettings ),
			{ calc, Chart: FakeChart },
			{
				...spec,
				calculate: ( values, lib ) => {
					if ( fail ) {
						throw new RangeError( 'years must be at most 1000' );
					}
					return lib.sip( values );
				},
			}
		);
		expect( text( element, 'total' ) ).toBe( '₹58,08,477' );

		fail = true;
		instance.update();

		expect( text( element, 'total' ) ).toBe( '–' );
		expect(
			element.querySelector(
				'[data-result="total"] .phinomath-result__words'
			).textContent
		).toBe( '' );
		expect( element.querySelector( 'tbody' ).children ).toHaveLength( 0 );
	} );

	it( 'renames duplicate IDs so labels and the chart table stay linked', () => {
		const first = markup( 'phinomath-1' );
		const second = markup( 'phinomath-1' );
		for ( const element of [ first, second ] ) {
			element.querySelector( '.phinomath-field__number' ).id =
				'phinomath-1-monthlyAmount';
			element.insertAdjacentHTML(
				'afterbegin',
				'<label for="phinomath-1-monthlyAmount">Monthly</label>'
			);
			element
				.querySelector( 'canvas' )
				.setAttribute( 'aria-describedby', 'phinomath-1-table' );
			element.querySelector( 'table' ).id = 'phinomath-1-table';
		}
		start( first );
		start( second );

		expect( first.id ).toBe( 'phinomath-1' );
		expect( second.id ).not.toBe( 'phinomath-1' );
		const label = second.querySelector( 'label' );
		expect( second.querySelector( `#${ label.htmlFor }` ) ).toBe(
			second.querySelector( '.phinomath-field__number' )
		);
		const described = second
			.querySelector( 'canvas' )
			.getAttribute( 'aria-describedby' );
		expect( second.querySelector( `#${ described }` ) ).toBe(
			second.querySelector( 'table' )
		);
		expect( document.querySelectorAll( '[id]' ).length ).toBe(
			new Set(
				[ ...document.querySelectorAll( '[id]' ) ].map( ( e ) => e.id )
			).size
		);
	} );
} );

describe( 'formatting', () => {
	it( 'follows the instance format', () => {
		const international = createFormat( calc, {
			format: { system: 'international', symbol: '$' },
		} );
		expect( international.money( 1234567 ) ).toBe( '$1,234,567' );
		expect( international.compact( 1500000 ) ).toBe( '1.5M' );

		const after = createFormat( calc, {
			format: { symbol: '€', position: 'after' },
		} );
		expect( after.money( 1500 ) ).toBe( '1,500 €' );
	} );

	it( 'rounds chart axis labels up to the next unit (library 1.1.1)', () => {
		expect( createFormat( calc, {} ).compact( 999999 ) ).toBe( '10L' );
		expect( createFormat( calc, {} ).compact( 9999999 ) ).toBe( '1Cr' );
		expect(
			createFormat( calc, {
				format: { system: 'international' },
			} ).compact( 999999 )
		).toBe( '1M' );
	} );

	it( 'uses translated number words and short units', () => {
		const format = createFormat( calc, {
			i18n: {
				words: {
					ones: [ '', 'Ek', ...Array( 18 ).fill( 'x' ) ],
					indian: { lakh: 'Laakh' },
				},
				units: { L: ' lakh', Cr: ' cr' },
			},
		} );
		expect( format.words( 100000 ) ).toBe( 'Ek Laakh' );
		expect( format.compact( 250000 ) ).toBe( '2.5 lakh' );
		expect( format.compact( 12000000 ) ).toBe( '1.2 cr' );
		expect( format.compact( 5000 ) ).toBe( '5K' );
	} );

	it( 'falls back to English words when the translations are malformed', () => {
		const format = createFormat( calc, {
			i18n: { words: { ones: [ 'too', 'short' ] } },
		} );
		expect( format.words( 100000 ) ).toBe( 'One Lakh' );
	} );

	it( 'labels points with the calendar year they fall in', () => {
		expect( yearLabel( { month: 0 }, 2026 ) ).toBe( '2026' );
		expect( yearLabel( { month: 12 }, 2026 ) ).toBe( '2027' );
		expect( yearLabel( { month: 126 }, 2026 ) ).toBe( '2037' );
	} );
} );

describe( 'separate table', () => {
	it( 'uses spec.table and its column labels when given', () => {
		const element = markup( 'a' );
		const settings = JSON.parse( element.dataset.phinomathSettings );
		settings.table = { balance: 'Balance left' };
		mount(
			element,
			settings,
			{ calc, Chart: FakeChart },
			{
				...spec,
				table: () => ( {
					points: [
						{ month: 0, balance: 900 },
						{ month: 12, balance: 0 },
					],
					series: [ 'balance' ],
				} ),
			}
		);

		const headers = [ ...element.querySelectorAll( 'thead th' ) ].map(
			( th ) => th.textContent
		);
		expect( headers ).toEqual( [ 'Year', 'Balance left' ] );
		expect( element.querySelectorAll( 'tbody tr' ) ).toHaveLength( 2 );
	} );

	it( 'passes half-doughnut options to the chart', () => {
		const element = markup( 'a' );
		mount(
			element,
			JSON.parse( element.dataset.phinomathSettings ),
			{ calc, Chart: FakeChart },
			{
				...spec,
				chart: () => ( {
					type: 'doughnut',
					series: [ 'invested', 'total' ],
					values: [ 1, 2 ],
					circumference: 180,
					rotation: -90,
				} ),
			}
		);

		const chart = charts.at( -1 );
		expect( chart.config.type ).toBe( 'doughnut' );
		expect( chart.config.options.circumference ).toBe( 180 );
		expect( chart.config.options.rotation ).toBe( -90 );
		expect( chart.data.datasets[ 0 ].data ).toEqual( [ 1, 2 ] );
	} );
} );

describe( 'choices, percentages and hidden results', () => {
	const fdMarkup = () => {
		const element = document.createElement( 'div' );
		element.className = 'phinomath-calculator';
		element.id = 'choice';
		element.innerHTML = `
			<div class="phinomath-field phinomath-field--choice" data-field="payout">
				<select class="phinomath-field__select" data-default="0"><option value="0" selected>At maturity</option><option value="3">Quarterly</option></select>
			</div>
			<div class="phinomath-result" data-result="each" data-format="money"><dt class="phinomath-result__label">Each</dt><dd class="phinomath-result__value"></dd></div>
			<div class="phinomath-result" data-result="rate" data-format="percent"><dt class="phinomath-result__label">Rate</dt><dd class="phinomath-result__value"></dd></div>
			<p class="phinomath-message" hidden></p>`;
		document.body.appendChild( element );
		return element;
	};
	const settings = {
		fields: { payout: { min: 0, max: 3, step: 1, default: 0 } },
	};

	it( 'calculates again when a choice changes, and hides a null result', () => {
		const element = fdMarkup();
		mount(
			element,
			settings,
			{ calc, Chart: FakeChart },
			{
				calculate: ( values ) => values,
				results: ( { payout } ) => ( {
					each: payout ? payout * 100 : null,
					rate: -12.9449,
				} ),
			}
		);
		const each = element.querySelector( '[data-result="each"]' );
		expect( each.hidden ).toBe( true );
		expect( text( element, 'rate' ) ).toBe( '-12.94%' );

		const select = element.querySelector( 'select' );
		select.value = '3';
		select.dispatchEvent( new Event( 'input' ) );
		select.dispatchEvent( new Event( 'change' ) );
		vi.advanceTimersByTime( 50 );
		expect( each.hidden ).toBe( false );
		expect( text( element, 'each' ) ).toBe( '₹300' );
	} );

	it( 'shows the calculator’s own error', () => {
		const element = fdMarkup();
		mount(
			element,
			settings,
			{ calc, Chart: FakeChart },
			{
				calculate: () => {
					throw new RangeError( 'no' );
				},
				error: () => 'Check the ages.',
			}
		);
		expect(
			element.querySelector( '.phinomath-message' ).textContent
		).toBe( 'Check the ages.' );
	} );
} );
