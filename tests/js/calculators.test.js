import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as calc from '../../src/vendor/financial-calculators/financial-calculators.esm.js';

/**
 * Load a calculator's view.js and return the spec it passes to mount().
 *
 * @param {string} type       Calculator type (folder name).
 * @param {Object} [settings] Instance settings passed to the calculator.
 * @return {Promise<Object>} The spec.
 */
async function specFor( type, settings = {} ) {
	let spec = null;
	window.phinomath = {
		register: ( registered, start ) => {
			expect( registered ).toBe( type );
			start( document.createElement( 'div' ), settings, {
				mount: ( element, instanceSettings, given ) => {
					spec = given;
				},
			} );
		},
	};
	vi.resetModules();
	await import( `../../src/calculators/${ type }/view.js` );
	return spec;
}

beforeEach( () => {
	delete window.phinomath;
} );

describe( 'SIP', () => {
	it( 'matches the reference values', async () => {
		const spec = await specFor( 'sip' );
		const result = spec.calculate(
			{ monthlyAmount: 25000, annualRate: 12, years: 10 },
			calc
		);
		const shown = spec.results( result );

		expect( Math.round( shown.total ) ).toBe( 5808477 );
		expect( shown.invested ).toBe( 3000000 );
		expect( Math.round( shown.returns ) ).toBe( 2808477 );
	} );

	it( 'charts invested and total value for every year', async () => {
		const spec = await specFor( 'sip' );
		const chart = spec.chart(
			calc.sip( { monthlyAmount: 1000, annualRate: 1, years: 5 } )
		);

		expect( chart.type ).toBe( 'line' );
		expect( chart.series ).toEqual( [ 'invested', 'total' ] );
		expect( chart.points ).toHaveLength( 6 );
		expect( chart.points[ 5 ].total ).toBeGreaterThan(
			chart.points[ 5 ].invested
		);
	} );
} );

describe( 'Lump sum', () => {
	it( 'matches the reference values (yearly compounding)', async () => {
		const spec = await specFor( 'lumpsum' );
		const shown = spec.results(
			spec.calculate( { amount: 25000, annualRate: 12, years: 10 }, calc )
		);

		expect( shown.invested ).toBe( 25000 );
		expect( Math.round( shown.total ) ).toBe( 77646 );
		expect( Math.round( shown.returns ) ).toBe( 52646 );
	} );

	it( 'charts every year, with distinct year labels for half years', async () => {
		const spec = await specFor( 'lumpsum' );
		const chart = spec.chart(
			spec.calculate( { amount: 1000, annualRate: 1, years: 10.5 }, calc )
		);
		const { yearLabel } = await import( '../../src/runtime/mount' );
		const labels = chart.points.map( ( point ) =>
			yearLabel( point, 2026 )
		);

		expect( chart.series ).toEqual( [ 'invested', 'total' ] );
		expect( new Set( labels ).size ).toBe( labels.length );
		expect( labels.at( -1 ) ).toBe( '2037' );
	} );
} );

describe( 'SWP', () => {
	const settings = {
		messages: { depleted: 'Runs out in year {year}, month {month}.' },
	};

	it( 'matches the original calculator when the money lasts', async () => {
		const spec = await specFor( 'swp', settings );
		const result = spec.calculate(
			{
				investment: 1000000,
				monthlyWithdrawal: 10000,
				annualRate: 10,
				years: 3,
			},
			calc
		);
		const shown = spec.results( result );

		expect( shown.investment ).toBe( 1000000 );
		expect( shown.totalWithdrawn ).toBe( 360000 );
		expect( shown.finalBalance ).toBeGreaterThan( 0 );
		expect( spec.message( result ) ).toBe( '' );
	} );

	it( 'stops at zero and says when the money runs out', async () => {
		const spec = await specFor( 'swp', settings );
		const result = spec.calculate(
			{
				investment: 100000,
				monthlyWithdrawal: 10000,
				annualRate: 1,
				years: 5,
			},
			calc
		);

		expect( result.finalBalance ).toBe( 0 );
		expect(
			Math.min( ...result.series.map( ( p ) => p.balance ) )
		).toBeGreaterThanOrEqual( 0 );
		expect( spec.message( result ) ).toMatch(
			/^Runs out in year 1, month \d+\.$/
		);
	} );

	it( 'draws plain lines for balance and withdrawals', async () => {
		const spec = await specFor( 'swp', settings );
		const chart = spec.chart(
			calc.swp( {
				investment: 1000000,
				monthlyWithdrawal: 10000,
				annualRate: 10,
				years: 10,
			} )
		);

		expect( chart.series ).toEqual( [ 'balance', 'withdrawn' ] );
		expect( chart.fill ).toBe( false );
	} );
} );

describe( 'depletedMessage', () => {
	it( 'turns a month number into year and month', async () => {
		await specFor( 'swp' );
		const { depletedMessage } =
			await import( '../../src/calculators/swp/view.js' );

		expect( depletedMessage( 1, 'y{year} m{month}' ) ).toBe( 'y1 m1' );
		expect( depletedMessage( 12, 'y{year} m{month}' ) ).toBe( 'y1 m12' );
		expect( depletedMessage( 13, 'y{year} m{month}' ) ).toBe( 'y2 m1' );
		expect( depletedMessage( null, 'x' ) ).toBe( '' );
	} );
} );

describe( 'Goal', () => {
	const settings = { messages: { covered: 'Covered.' } };

	it( 'matches the original calculator', async () => {
		const spec = await specFor( 'goal', settings );
		const result = spec.calculate(
			{
				presentCost: 1000000,
				currentSavings: 0,
				inflationRate: 6,
				annualRate: 9,
				years: 3,
			},
			calc
		);
		const shown = spec.results( result );

		// Ara: ₹10,00,000 at 6% inflation for 3 years costs ₹11,91,016.
		expect( Math.round( shown.futureCost ) ).toBe( 1191016 );
		expect( shown.monthlyInvestment ).toBeGreaterThan( 0 );
		expect( shown.targetYear ).toBe( new Date().getFullYear() + 3 );
		expect( spec.message( result ) ).toBe( '' );
	} );

	it( 'accepts no savings at all', async () => {
		const spec = await specFor( 'goal', settings );
		const result = spec.calculate(
			{
				presentCost: 500000,
				currentSavings: 0,
				inflationRate: 0,
				annualRate: 10,
				years: 5,
			},
			calc
		);

		expect( result.savingsFutureValue ).toBe( 0 );
		expect( result.monthlyInvestment ).toBeGreaterThan( 0 );
	} );

	it( 'never asks for a negative amount when savings cover the goal', async () => {
		const spec = await specFor( 'goal', settings );
		const result = spec.calculate(
			{
				presentCost: 100000,
				currentSavings: 500000,
				inflationRate: 6,
				annualRate: 10,
				years: 5,
			},
			calc
		);

		expect( spec.results( result ).monthlyInvestment ).toBe( 0 );
		expect( spec.message( result ) ).toBe( 'Covered.' );
	} );

	it( 'charts the goal cost against what you will have', async () => {
		const spec = await specFor( 'goal', settings );
		const chart = spec.chart(
			calc.goal( {
				presentCost: 1000000,
				currentSavings: 100000,
				inflationRate: 6,
				annualRate: 10,
				years: 5,
			} )
		);

		expect( chart.series ).toEqual( [ 'goalCost', 'total' ] );
		expect( chart.fill ).toBe( false );
		const last = chart.points.at( -1 );
		expect( Math.round( last.total ) ).toBe( Math.round( last.goalCost ) );
	} );
} );

describe( 'EMI', () => {
	it( 'matches the reference values', async () => {
		const spec = await specFor( 'emi' );
		const shown = spec.results(
			spec.calculate(
				{ principal: 100000, annualRate: 7, years: 1 },
				calc
			)
		);

		expect( Math.round( shown.emi ) ).toBe( 8653 );
		expect( shown.principal ).toBe( 100000 );
		expect( Math.round( shown.totalInterest ) ).toBe( 3832 );
		expect( Math.round( shown.totalPayment ) ).toBe( 103832 );
	} );

	it( 'draws a half doughnut of principal and interest', async () => {
		const spec = await specFor( 'emi' );
		const result = calc.emi( {
			principal: 1000000,
			annualRate: 9,
			years: 20,
		} );
		const chart = spec.chart( result );

		expect( chart.type ).toBe( 'doughnut' );
		expect( chart.circumference ).toBe( 180 );
		expect( chart.rotation ).toBe( -90 );
		expect( chart.values ).toEqual( [
			result.principal,
			result.totalInterest,
		] );
	} );

	it( 'shows a yearly repayment schedule that ends at zero', async () => {
		const spec = await specFor( 'emi' );
		const table = spec.table(
			calc.emi( { principal: 1000000, annualRate: 9, years: 20 } )
		);

		expect( table.series ).toEqual( [
			'principalPaid',
			'interestPaid',
			'balance',
		] );
		expect( table.points ).toHaveLength( 20 );
		expect( table.points[ 0 ].month ).toBe( 0 );
		expect( table.points[ 1 ].month ).toBe( 12 );
		expect( Math.round( table.points.at( -1 ).balance ) ).toBe( 0 );
	} );
} );

/*
 * The expected amounts below were worked out month by month in a separate
 * script, not with the library.
 */
describe( 'Step-up SIP', () => {
	it( 'raises the investment every year', async () => {
		const spec = await specFor( 'step-up-sip' );
		const shown = spec.results(
			spec.calculate(
				{
					monthlyAmount: 25000,
					stepUpRate: 10,
					annualRate: 12,
					years: 10,
				},
				calc
			)
		);

		expect( Math.round( shown.invested ) ).toBe( 4781227 );
		expect( Math.round( shown.total ) ).toBe( 8435816 );
		expect( Math.round( shown.finalMonthlyAmount ) ).toBe( 58949 );
	} );
} );

describe( 'Fixed deposit', () => {
	const values = {
		amount: 100000,
		annualRate: 7,
		years: 5,
		compoundingPerYear: 4,
	};

	it( 'keeps the interest until maturity', async () => {
		const spec = await specFor( 'fd' );
		const shown = spec.results(
			spec.calculate( { ...values, payout: 0 }, calc )
		);

		expect( Math.round( shown.total ) ).toBe( 141478 );
		expect( shown.payoutAmount ).toBeNull();
	} );

	it( 'pays the interest out', async () => {
		const spec = await specFor( 'fd' );
		const shown = ( payout ) =>
			spec.results( spec.calculate( { ...values, payout }, calc ) );

		expect( Math.round( shown( 1 ).payoutAmount ) ).toBe( 580 );
		expect( Math.round( shown( 3 ).payoutAmount ) ).toBe( 1750 );
		expect( Math.round( shown( 3 ).total ) ).toBe( 135000 );
		expect( Math.round( shown( 12 ).payoutAmount ) ).toBe( 7186 );
	} );
} );

describe( 'Recurring deposit', () => {
	it( 'compounds every quarter', async () => {
		const spec = await specFor( 'rd' );
		const shown = spec.results(
			spec.calculate(
				{ monthlyAmount: 5000, annualRate: 7, years: 5 },
				calc
			)
		);

		expect( shown.invested ).toBe( 300000 );
		expect( Math.round( shown.total ) ).toBe( 359664 );
	} );
} );

describe( 'PPF', () => {
	it( 'matches the reference values, in the chart and the table', async () => {
		const spec = await specFor( 'ppf' );
		const result = spec.calculate(
			{ yearlyAmount: 150000, annualRate: 7.1, years: 15 },
			calc
		);
		const rows = spec.table( result ).points;
		const points = spec.chart( result ).points;

		expect( Math.round( spec.results( result ).total ) ).toBe( 4068209 );
		expect( rows ).toHaveLength( 15 );
		// The same balance stands beside the same year in both.
		expect( rows[ 0 ].month ).toBe( points[ 1 ].month );
		expect( rows[ 0 ].balance ).toBe( points[ 1 ].total );
	} );
} );

describe( 'CAGR', () => {
	it( 'gives the yearly rate of a gain and of a loss', async () => {
		const spec = await specFor( 'cagr' );
		const shown = ( endValue ) =>
			spec.results(
				spec.calculate(
					{ startValue: 100000, endValue, years: 5 },
					calc
				)
			);

		expect( shown( 200000 ).cagr ).toBeCloseTo( 14.8698, 4 );
		expect( shown( 200000 ).totalReturn ).toBe( 100 );
		expect( shown( 50000 ).cagr ).toBeCloseTo( -12.9449, 4 );
		expect( shown( 0 ).cagr ).toBe( -100 );
	} );
} );

describe( 'Retirement', () => {
	const settings = { messages: { covered: 'Covered.', ages: 'Ages.' } };
	const values = {
		currentAge: 30,
		retirementAge: 60,
		lifeExpectancy: 85,
		monthlyExpenses: 50000,
		currentSavings: 500000,
		inflationRate: 6,
		annualRate: 12,
		retirementRate: 7,
	};

	it( 'finds the savings that last and the investment that builds them', async () => {
		const spec = await specFor( 'retirement', settings );
		const result = spec.calculate( values, calc );
		const shown = spec.results( result );

		expect( Math.round( shown.expensesAtRetirement ) ).toBe( 287175 );
		expect( Math.round( shown.corpus ) ).toBe( 72926275 );
		expect( Math.round( shown.savingsFutureValue ) ).toBe( 14979961 );
		expect( Math.round( shown.monthlyInvestment ) ).toBe( 16416 );
		expect( spec.message( result ) ).toBe( '' );
		const points = spec.chart( result ).points;
		expect( points ).toHaveLength( 56 );
		expect( Math.round( points.at( -1 ).balance ) ).toBe( 0 );
	} );

	it( 'says when the savings already cover it', async () => {
		const spec = await specFor( 'retirement', settings );
		const result = spec.calculate(
			{ ...values, currentSavings: 50000000 },
			calc
		);

		expect( spec.results( result ).monthlyInvestment ).toBe( 0 );
		expect( spec.message( result ) ).toBe( 'Covered.' );
	} );

	it( 'explains ages in the wrong order', async () => {
		const spec = await specFor( 'retirement', settings );
		const wrong = { ...values, retirementAge: 30 };

		expect( () => spec.calculate( wrong, calc ) ).toThrow( RangeError );
		expect( spec.error( wrong ) ).toBe( 'Ages.' );
		expect( spec.error( values ) ).toBe( '' );
	} );
} );
