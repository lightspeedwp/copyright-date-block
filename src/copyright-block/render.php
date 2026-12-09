<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 * @package copyright-date-block
 */

// Get the current year.
$copyright_date_current_year = gmdate( 'Y' );

$copyright_date_block_attributes = isset( $attributes ) && is_array( $attributes ) ? $attributes : array();

$copyright_date_fallback_year      = isset( $copyright_date_block_attributes['fallbackCurrentYear'] ) && is_string( $copyright_date_block_attributes['fallbackCurrentYear'] )
	? $copyright_date_block_attributes['fallbackCurrentYear']
	: '';
$copyright_date_starting_year      = isset( $copyright_date_block_attributes['startingYear'] ) && is_string( $copyright_date_block_attributes['startingYear'] )
	? $copyright_date_block_attributes['startingYear']
	: '';
$copyright_date_show_starting_year = isset( $copyright_date_block_attributes['showStartingYear'] ) && true === $copyright_date_block_attributes['showStartingYear'];

// The current year is the same as the fallback, so use the block content saved in the database (by the save.js function).
$copyright_date_block_content = isset( $content ) && is_string( $content ) ? $content : '';

// The current year is different from the fallback, so render the updated block content.
if ( $copyright_date_fallback_year !== $copyright_date_current_year ) {
	if ( '' !== $copyright_date_starting_year && $copyright_date_show_starting_year ) {
		$copyright_date_display_date = $copyright_date_starting_year . '–' . $copyright_date_current_year;
	} else {
		$copyright_date_display_date = $copyright_date_current_year;
	}

	$copyright_date_block_content = '<p ' . get_block_wrapper_attributes() . '>© ' . esc_html( $copyright_date_display_date ) . '</p>';
}

echo wp_kses_post( $copyright_date_block_content );
