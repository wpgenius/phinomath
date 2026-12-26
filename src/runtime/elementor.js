/**
 * Starts calculators in content Elementor adds after the page has loaded.
 *
 * Elementor runs `frontend/element_ready/widget` for every widget it shows: on
 * page load, when a popup opens, after a change in the editor and in content
 * loaded with AJAX. init() skips calculators that are already running, so
 * nothing starts twice, and frees the ones whose markup was replaced.
 *
 * Pages without a calculator don't load the runtime, so it may be missing.
 */
let hooked = false;

/**
 * Add the hook once Elementor's hooks exist.
 *
 * @return {void}
 */
function hook() {
	const hooks = window.elementorFrontend?.hooks;
	if ( hooked || ! hooks?.addAction ) {
		return;
	}
	hooked = true;
	hooks.addAction( 'frontend/element_ready/widget', ( $scope ) => {
		// Elementor passes a jQuery object; [ 0 ] is its element.
		const element = $scope?.[ 0 ];
		if ( element ) {
			window.phinomath?.init( element );
		}
	} );
}

window.addEventListener( 'elementor/frontend/init', hook );
hook(); // Elementor started first.
