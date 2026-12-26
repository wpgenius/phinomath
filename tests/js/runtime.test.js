import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * Load a fresh copy of the runtime (window.phinomath).
 *
 * @return {Promise<Object>} window.phinomath.
 */
async function loadRuntime() {
	vi.resetModules();
	delete window.phinomath;
	await import( '../../src/runtime/index.js' );
	return window.phinomath;
}

/**
 * A calculator element as the server renders it (no fields needed here).
 *
 * @param {string} type Calculator type.
 * @param {string} id   Element ID.
 * @return {HTMLElement} Element, added to the page.
 */
function calculator( type, id ) {
	const element = document.createElement( 'div' );
	element.className = 'phinomath-calculator';
	element.id = id;
	element.dataset.phinomathType = type;
	element.dataset.phinomathSettings = '{}';
	document.body.appendChild( element );
	return element;
}

beforeEach( () => {
	document.body.innerHTML = '';
} );

describe( 'init', () => {
	it( 'starts the other calculators when one fails to start', async () => {
		const runtime = await loadRuntime();
		calculator( 'broken', 'phinomath-1' );
		const good = calculator( 'good', 'phinomath-2' );
		const error = vi
			.spyOn( console, 'error' )
			.mockImplementation( () => {} );

		runtime.register( 'broken', () => {
			throw new Error( 'boom' );
		} );
		const started = [];
		runtime.register( 'good', ( element ) => started.push( element ) );

		expect( started ).toEqual( [ good ] );
		expect( error ).toHaveBeenCalled();
		error.mockRestore();
	} );

	it( 'destroys instances whose markup was removed (editor preview refreshes)', async () => {
		const runtime = await loadRuntime();
		const destroy = vi.fn();
		const first = calculator( 'sip', 'phinomath-1' );
		runtime.register( 'sip', () => ( { destroy } ) );

		first.remove();
		calculator( 'sip', 'phinomath-1' );
		runtime.init();

		expect( destroy ).toHaveBeenCalledTimes( 1 );
	} );

	it( 'destroys the instances in a container on request', async () => {
		const runtime = await loadRuntime();
		const destroy = vi.fn();
		const element = calculator( 'sip', 'phinomath-1' );
		runtime.register( 'sip', () => ( { destroy } ) );

		runtime.destroy( document.body );

		expect( destroy ).toHaveBeenCalledTimes( 1 );
		expect( element.dataset.phinomathReady ).toBeUndefined();
		// It can be started again afterwards.
		runtime.init();
		expect( element.dataset.phinomathReady ).toBe( '1' );
	} );
} );

describe( 'IDs in page builders', () => {
	it( 'renames a calculator added above a running one with the same ID', async () => {
		const runtime = await loadRuntime();
		// Browsers return the first match in page order; happy-dom doesn't.
		const lookup = vi
			.spyOn( document, 'getElementById' )
			.mockImplementation( ( id ) =>
				document.querySelector( `[id="${ id }"]` )
			);
		const markup =
			'<label for="phinomath-1-years">Years</label>' +
			'<div class="phinomath-field" data-field="years"><input id="phinomath-1-years" class="phinomath-field__number" value="5"></div>';
		runtime.register( 'sip', ( element, settings ) =>
			runtime.mount( element, settings, { calculate: () => ( {} ) } )
		);

		const running = calculator( 'sip', 'phinomath-1' );
		running.innerHTML = markup;
		runtime.init();

		const added = calculator( 'sip', 'phinomath-1' );
		added.innerHTML = markup;
		document.body.prepend( added );
		runtime.init();

		expect( running.id ).toBe( 'phinomath-1' );
		expect( added.id ).not.toBe( 'phinomath-1' );
		expect( added.querySelector( 'label' ).getAttribute( 'for' ) ).toBe(
			added.querySelector( 'input' ).id
		);
		expect( added.querySelector( 'input' ).id ).not.toBe(
			running.querySelector( 'input' ).id
		);
		lookup.mockRestore();
	} );
} );
