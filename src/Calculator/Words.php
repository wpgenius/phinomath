<?php
/**
 * Translated number words and short units for the calculator scripts.
 *
 * The financial-calculators library writes amounts in words ("Twenty Five
 * Lakh") and short chart labels ("2.5L") in English. These give it the site
 * language instead. Each method returns null while nothing is translated, so
 * English pages don't carry the extra settings.
 *
 * @package WPGenius\Phinomath
 */

namespace WPGenius\Phinomath\Calculator;

defined( 'ABSPATH' ) || exit;

/**
 * Number words for amountInWords() and units for short numbers.
 */
class Words {

	/**
	 * The library's English words, in its `words` option shape.
	 */
	const ENGLISH = array(
		'ones'          => array( '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen' ),
		'tens'          => array( '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety' ),
		'hundred'       => 'Hundred',
		'and'           => 'and',
		'zero'          => 'Zero',
		'minus'         => 'Minus',
		'indian'        => array(
			'thousand' => 'Thousand',
			'lakh'     => 'Lakh',
			'crore'    => 'Crore',
		),
		'international' => array( '', 'Thousand', 'Million', 'Billion', 'Trillion', 'Quadrillion', 'Quintillion', 'Sextillion', 'Septillion', 'Octillion', 'Nonillion', 'Decillion' ),
	);

	/**
	 * The library's English short units, keyed by unit.
	 */
	const ENGLISH_UNITS = array(
		'K'  => 'K',
		'L'  => 'L',
		'Cr' => 'Cr',
		'M'  => 'M',
		'B'  => 'B',
		'T'  => 'T',
	);

	/**
	 * Number words in the site language, for amountInWords( value, { words } ).
	 *
	 * @return array<string, mixed>|null Null when they are still English.
	 */
	public static function number_words() {
		$words = array(
			'ones'          => array(
				'',
				_x( 'One', 'number in words', 'phinomath' ),
				_x( 'Two', 'number in words', 'phinomath' ),
				_x( 'Three', 'number in words', 'phinomath' ),
				_x( 'Four', 'number in words', 'phinomath' ),
				_x( 'Five', 'number in words', 'phinomath' ),
				_x( 'Six', 'number in words', 'phinomath' ),
				_x( 'Seven', 'number in words', 'phinomath' ),
				_x( 'Eight', 'number in words', 'phinomath' ),
				_x( 'Nine', 'number in words', 'phinomath' ),
				_x( 'Ten', 'number in words', 'phinomath' ),
				_x( 'Eleven', 'number in words', 'phinomath' ),
				_x( 'Twelve', 'number in words', 'phinomath' ),
				_x( 'Thirteen', 'number in words', 'phinomath' ),
				_x( 'Fourteen', 'number in words', 'phinomath' ),
				_x( 'Fifteen', 'number in words', 'phinomath' ),
				_x( 'Sixteen', 'number in words', 'phinomath' ),
				_x( 'Seventeen', 'number in words', 'phinomath' ),
				_x( 'Eighteen', 'number in words', 'phinomath' ),
				_x( 'Nineteen', 'number in words', 'phinomath' ),
			),
			'tens'          => array(
				'',
				'',
				_x( 'Twenty', 'number in words', 'phinomath' ),
				_x( 'Thirty', 'number in words', 'phinomath' ),
				_x( 'Forty', 'number in words', 'phinomath' ),
				_x( 'Fifty', 'number in words', 'phinomath' ),
				_x( 'Sixty', 'number in words', 'phinomath' ),
				_x( 'Seventy', 'number in words', 'phinomath' ),
				_x( 'Eighty', 'number in words', 'phinomath' ),
				_x( 'Ninety', 'number in words', 'phinomath' ),
			),
			'hundred'       => _x( 'Hundred', 'number in words', 'phinomath' ),
			/* translators: Joins hundreds and the rest, as in "One Hundred and Five". Translate as a single space if your language has no such word. */
			'and'           => _x( 'and', 'number in words', 'phinomath' ),
			'zero'          => _x( 'Zero', 'number in words', 'phinomath' ),
			'minus'         => _x( 'Minus', 'number in words', 'phinomath' ),
			'indian'        => array(
				'thousand' => _x( 'Thousand', 'number in words', 'phinomath' ),
				'lakh'     => _x( 'Lakh', 'number in words, 1,00,000', 'phinomath' ),
				'crore'    => _x( 'Crore', 'number in words, 1,00,00,000', 'phinomath' ),
			),
			'international' => array(
				'',
				_x( 'Thousand', 'number in words', 'phinomath' ),
				_x( 'Million', 'number in words', 'phinomath' ),
				_x( 'Billion', 'number in words', 'phinomath' ),
				_x( 'Trillion', 'number in words', 'phinomath' ),
				_x( 'Quadrillion', 'number in words', 'phinomath' ),
				_x( 'Quintillion', 'number in words', 'phinomath' ),
				_x( 'Sextillion', 'number in words', 'phinomath' ),
				_x( 'Septillion', 'number in words', 'phinomath' ),
				_x( 'Octillion', 'number in words', 'phinomath' ),
				_x( 'Nonillion', 'number in words', 'phinomath' ),
				_x( 'Decillion', 'number in words', 'phinomath' ),
			),
		);

		// A word translated as a space means "no word here".
		array_walk_recursive(
			$words,
			static function ( &$word ) {
				$word = trim( $word );
			}
		);

		return self::ENGLISH === $words ? null : $words;
	}

	/**
	 * Short units after a number on the chart axis ("2.5L", "1.2M").
	 *
	 * @return array<string, string>|null Null when they are still English.
	 */
	public static function units() {
		$units = array(
			'K'  => _x( 'K', 'short for thousand, after a number', 'phinomath' ),
			'L'  => _x( 'L', 'short for lakh, after a number', 'phinomath' ),
			'Cr' => _x( 'Cr', 'short for crore, after a number', 'phinomath' ),
			'M'  => _x( 'M', 'short for million, after a number', 'phinomath' ),
			'B'  => _x( 'B', 'short for billion, after a number', 'phinomath' ),
			'T'  => _x( 'T', 'short for trillion, after a number', 'phinomath' ),
		);

		return self::ENGLISH_UNITS === $units ? null : $units;
	}
}
