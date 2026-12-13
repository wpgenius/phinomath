/**
 * Phinomath shared runtime.
 *
 * Loaded once per page (handle `phinomath-runtime`) before any calculator
 * script. It bundles Chart.js (so Phinomath never clashes with another plugin's
 * copy) and the financial-calculators library (formulas, number formatting,
 * amounts in words: src/vendor/financial-calculators), and keeps a registry of
 * calculator types.
 *
 * A calculator script (handle `phinomath-<type>`) registers itself:
 *
 *     window.phinomath.register( 'sip', ( element, settings, runtime ) =>
 *         runtime.mount( element, settings, {
 *             calculate: ( values, calc ) => calc.sip( values ),
 *             results: ( result ) => ( { total: result.total } ),
 *         } )
 *     );
 *
 * `runtime.calc` is the financial-calculators library, e.g.
 * `runtime.calc.formatCurrency( 5808477 )` → "₹58,08,477".
 *
 * Every element `.phinomath-calculator[data-phinomath-type="sip"]` on the page is
 * then started once, with the settings from its own `data-phinomath-settings`
 * attribute (JSON). Nothing is shared between instances, so several
 * calculators work on one page.
 *
 * Content added later (popups, tabs, page builders) is started with
 * `window.phinomath.init( container )`; `window.phinomath.destroy( container )`
 * stops the calculators in it (charts included) before it is removed or
 * re-rendered. Instances whose markup has left the page are destroyed on the
 * next init() anyway (e.g. the block editor's preview refreshes).
 *
 * `window.phinomath` is the only global Phinomath defines.
 */
import {
	ArcElement,
	CategoryScale,
	Chart,
	DoughnutController,
	Filler,
	Legend,
	LinearScale,
	LineController,
	LineElement,
	PointElement,
	Tooltip,
} from 'chart.js';
import * as calc from '../vendor/financial-calculators/financial-calculators.esm.js';
import { mount as mountCalculator } from './mount';
import './style.css';

Chart.register(
	ArcElement,
	CategoryScale,
	DoughnutController,
	Filler,
	Legend,
	LinearScale,
	LineController,
	LineElement,
	PointElement,
	Tooltip
);

const SELECTOR = '.phinomath-calculator[data-phinomath-type]';
const types = new Map();
const instances = new Map(); // Element → what start() returned ({ destroy }).

/**
 * Stop one instance and forget it.
 *
 * @param {HTMLElement} element Calculator element.
 * @return {void}
 */
function stop( element ) {
	const instance = instances.get( element );
	instances.delete( element );
	delete element.dataset.phinomathReady;
	try {
		instance?.destroy?.();
	} catch ( error ) {
		// eslint-disable-next-line no-console
		console.error( 'Phinomath: could not stop a calculator.', error );
	}
}

/**
 * Read an instance's settings from its data attribute.
 *
 * @param {HTMLElement} element Calculator element.
 * @return {Object} Settings, or an empty object if missing or invalid.
 */
function readSettings( element ) {
	try {
		const settings = JSON.parse(
			element.dataset.phinomathSettings || '{}'
		);
		return settings && typeof settings === 'object' ? settings : {};
	} catch {
		return {};
	}
}

/**
 * Start every calculator in a container that isn't started yet.
 *
 * @param {Document|Element} [root=document] Where to look.
 * @return {void}
 */
function init( root = document ) {
	// Instances whose markup was removed or replaced: free their charts.
	instances.forEach( ( instance, element ) => {
		if ( ! element.isConnected ) {
			stop( element );
		}
	} );

	root.querySelectorAll( SELECTOR ).forEach( ( element ) => {
		if ( element.dataset.phinomathReady ) {
			return;
		}
		const start = types.get( element.dataset.phinomathType );
		if ( ! start ) {
			return; // Its script hasn't loaded yet; register() starts it.
		}
		element.dataset.phinomathReady = '1';
		// One broken calculator must not keep the others from starting.
		try {
			instances.set(
				element,
				start( element, readSettings( element ), runtime )
			);
		} catch ( error ) {
			// eslint-disable-next-line no-console
			console.error( 'Phinomath: a calculator could not start.', error );
		}
	} );
}

/**
 * Stop the calculators in a container (charts included), e.g. before a page
 * builder re-renders it. They can be started again with init().
 *
 * @param {Document|Element} [root=document] Where to look.
 * @return {void}
 */
function destroy( root = document ) {
	instances.forEach( ( instance, element ) => {
		if ( root === element || root.contains( element ) ) {
			stop( element );
		}
	} );
}

/**
 * Register a calculator type and start its instances already on the page.
 *
 * @param {string}                                                            type  Calculator type, e.g. 'sip'.
 * @param {(element: HTMLElement, settings: Object, runtime: Object) => void} start Called once per instance.
 * @return {void}
 */
function register( type, start ) {
	types.set( type, start );
	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', () => init() );
	} else {
		init();
	}
}

/**
 * Give a calculator the shared behaviour (inputs, results, chart, table).
 *
 * @param {HTMLElement} element  Calculator element.
 * @param {Object}      settings Instance settings.
 * @param {Object}      spec     How to calculate and what to show (see mount.js).
 * @return {Object} { update, values, destroy }
 */
function mount( element, settings, spec ) {
	return mountCalculator( element, settings, runtime, spec );
}

const runtime = Object.freeze( {
	Chart,
	calc,
	destroy,
	init,
	mount,
	register,
} );

window.phinomath = runtime;
