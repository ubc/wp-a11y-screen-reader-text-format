/**
 * Registers the "Visually Hidden Text" rich-text format.
 *
 * Plain browser JavaScript: uses the `wp.*` globals WordPress already loads
 * (declared as script dependencies in PHP), so there is no build step.
 */
( function ( wp ) {
	'use strict';

	if ( ! wp || ! wp.richText || ! wp.blockEditor || ! wp.element ) {
		return;
	}

	var el = wp.element.createElement;
	var __ = wp.i18n.__;
	var registerFormatType = wp.richText.registerFormatType;
	var toggleFormat = wp.richText.toggleFormat;
	var RichTextToolbarButton = wp.blockEditor.RichTextToolbarButton;

	var FORMAT_NAME = 'wp-a11y/screen-reader-text';
	var TITLE = __( 'Visually Hidden Text', 'wp-a11y-screen-reader-text-format' );

	function ScreenReaderTextButton( props ) {
		return el( RichTextToolbarButton, {
			icon: 'visibility',
			title: TITLE,
			isActive: props.isActive,
			onClick: function () {
				props.onChange(
					toggleFormat( props.value, { type: FORMAT_NAME } )
				);
			},
		} );
	}

	registerFormatType( FORMAT_NAME, {
		title: TITLE,
		tagName: 'span',
		className: 'wp-a11y-visually-hidden',
		edit: ScreenReaderTextButton,
	} );
} )( window.wp );
