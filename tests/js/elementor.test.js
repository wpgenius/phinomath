import { beforeEach, describe, expect, it, vi } from 'vitest';

/**
 * A stand-in for window.elementorFrontend that records its actions.
 *
 * @return {Object} { hooks, ready( element ) }.
 */
function fakeElementor() {
	const actions = [];
	return {
		hooks: {
			addAction: ( name, callback ) => actions.push( { name, callback } ),
		},
		actions,
		ready: ( element ) =>
			actions
				.filter(
					( { name } ) => name === 'frontend/element_ready/widget'
				)
				.forEach( ( { callback } ) => callback( [ element ] ) ),
	};
}

/**
 * A widget with a calculator, as Elementor adds it to the page.
 *
 * @param {string} id Calculator ID.
 * @return {HTMLElement} Widget element.
 */
function widget( id ) {
	const element = document.createElement( 'div' );
	element.innerHTML = `<div class="phinomath-calculator" id="${ id }" data-phinomath-type="sip" data-phinomath-settings="{}"></div>`;
	document.body.appendChild( element );
	return element;
}

const load = () => import( '../../src/runtime/elementor.js' );

beforeEach( () => {
	vi.resetModules();
	document.body.innerHTML = '';
	delete window.phinomath;
	delete window.elementorFrontend;
} );

describe( 'Elementor content', () => {
	it( 'starts a widget added later once, and frees it when it is replaced', async () => {
		await import( '../../src/runtime/index.js' );
		const destroy = vi.fn();
		const start = vi.fn( () => ( { destroy } ) );
		window.phinomath.register( 'sip', start );
		window.elementorFrontend = fakeElementor();
		await load();

		const popup = widget( 'phinomath-1' );
		window.elementorFrontend.ready( popup );
		window.elementorFrontend.ready( popup );
		expect( start ).toHaveBeenCalledTimes( 1 );

		// The editor replaces the markup after a change.
		popup.innerHTML = popup.innerHTML.replace(
			/ data-phinomath-ready="1"/,
			''
		);
		window.elementorFrontend.ready( popup );
		expect( destroy ).toHaveBeenCalledTimes( 1 );
		expect( start ).toHaveBeenCalledTimes( 2 );
	} );

	it( 'waits for Elementor and hooks in only once', async () => {
		await load();
		window.elementorFrontend = fakeElementor();
		window.dispatchEvent( new window.Event( 'elementor/frontend/init' ) );
		window.dispatchEvent( new window.Event( 'elementor/frontend/init' ) );
		expect( window.elementorFrontend.actions ).toHaveLength( 1 );
	} );

	it( 'does nothing on pages without a calculator', async () => {
		window.elementorFrontend = fakeElementor();
		await load();
		expect( () =>
			window.elementorFrontend.ready( document.body )
		).not.toThrow();
	} );
} );
