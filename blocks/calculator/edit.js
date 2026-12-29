/**
 * Editor for the Phinomath Calculator block: a calculator picker, per-field
 * starting values and limits in the sidebar, and a live preview rendered by
 * the server (the same markup as the front end).
 */
import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import {
	PanelBody,
	Placeholder,
	SelectControl,
	TextControl,
} from '@wordpress/components';
import { useEffect, useRef } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';
import ServerSideRender from '@wordpress/server-side-render';
import { fieldsFor, setFieldValue } from './fields';

/**
 * Calculator definitions from PHP (src/Blocks/Blocks.php).
 *
 * @return {Object} Type → { title, description, fields }.
 */
const calculators = () => window.phinomathBlock?.calculators || {};

/**
 * Start the calculators inside the preview each time the server sends new
 * markup. The preview lives in the editor canvas, which may be an iframe with
 * its own window, so the runtime is looked up there.
 *
 * @param {Object} ref  React ref of the preview wrapper.
 * @param {string} type Calculator type (the preview mounts when it is set).
 */
function useStartPreview( ref, type ) {
	useEffect( () => {
		const node = ref.current;
		if ( ! node ) {
			return undefined;
		}
		const start = () =>
			node.ownerDocument?.defaultView?.phinomath?.init?.( node );
		const observer = new node.ownerDocument.defaultView.MutationObserver(
			start
		);
		observer.observe( node, { childList: true, subtree: true } );
		start();
		return () => observer.disconnect();
	}, [ ref, type ] );
}

export default function Edit( { attributes, setAttributes } ) {
	const { type, fields } = attributes;
	const blockProps = useBlockProps();
	const preview = useRef();
	useStartPreview( preview, type );

	const all = calculators();
	const definition = all[ type ];
	const options = [
		{
			label: __( 'Choose a calculator', 'phinomath' ),
			value: '',
		},
		...Object.entries( all ).map( ( [ value, calc ] ) => ( {
			label: calc.title,
			value,
		} ) ),
	];

	const chooseType = ( value ) =>
		setAttributes( {
			type: value,
			fields: fieldsFor( fields, all[ value ] ),
		} );

	const picker = (
		<SelectControl
			label={ __( 'Calculator', 'phinomath' ) }
			value={ type }
			options={ options }
			onChange={ chooseType }
			__nextHasNoMarginBottom
			__next40pxDefaultSize
		/>
	);

	const numberInput = ( key, prop, label, field ) => (
		<TextControl
			key={ prop }
			type="number"
			label={ label }
			value={ fields?.[ key ]?.[ prop ] ?? '' }
			placeholder={ String( field[ prop ] ) }
			onChange={ ( raw ) =>
				setAttributes( {
					fields: setFieldValue( fields, key, prop, raw ),
				} )
			}
			__nextHasNoMarginBottom
			__next40pxDefaultSize
		/>
	);

	const choiceInput = ( key, field ) => (
		<SelectControl
			label={ __( 'Starting value', 'phinomath' ) }
			value={ String( fields?.[ key ]?.default ?? '' ) }
			options={ [
				{
					label: __( 'The calculator’s own value', 'phinomath' ),
					value: '',
				},
				...field.options.map( ( option ) => ( {
					label: option.label,
					value: String( option.value ),
				} ) ),
			] }
			onChange={ ( raw ) =>
				setAttributes( {
					fields: setFieldValue( fields, key, 'default', raw ),
				} )
			}
			__nextHasNoMarginBottom
			__next40pxDefaultSize
		/>
	);

	const numberInputs = ( key, field ) => (
		<>
			<p className="description">
				{ __(
					'Leave a box empty to use the calculator’s own value.',
					'phinomath'
				) }
			</p>
			{ numberInput(
				key,
				'default',
				__( 'Starting value', 'phinomath' ),
				field
			) }
			{ numberInput(
				key,
				'min',
				__( 'Lowest value', 'phinomath' ),
				field
			) }
			{ numberInput(
				key,
				'max',
				__( 'Highest value', 'phinomath' ),
				field
			) }
			{ numberInput( key, 'step', __( 'Step', 'phinomath' ), field ) }
		</>
	);

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Calculator', 'phinomath' ) }>
					{ picker }
					{ definition?.description && (
						<p className="description">
							{ definition.description }
						</p>
					) }
				</PanelBody>
				{ definition &&
					Object.entries( definition.fields ).map(
						( [ key, field ] ) => (
							<PanelBody
								key={ key }
								title={ field.label }
								initialOpen={ false }
							>
								{ field.options
									? choiceInput( key, field )
									: numberInputs( key, field ) }
							</PanelBody>
						)
					) }
			</InspectorControls>
			<div { ...blockProps }>
				{ definition ? (
					<div ref={ preview }>
						<ServerSideRender
							block="phinomath/calculator"
							attributes={ { type, fields } }
							skipBlockSupportAttributes
						/>
					</div>
				) : (
					<Placeholder
						icon="calculator"
						label={ __( 'Phinomath Calculator', 'phinomath' ) }
						instructions={
							type
								? sprintf(
										/* translators: %s: calculator type. */
										__(
											'The "%s" calculator is not available. Choose another one.',
											'phinomath'
										),
										type
									)
								: __(
										'Choose which calculator to show.',
										'phinomath'
									)
						}
					>
						{ picker }
					</Placeholder>
				) }
			</div>
		</>
	);
}
