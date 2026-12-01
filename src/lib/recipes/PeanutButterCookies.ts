import { Item } from './ingredients';
import { Sources, type Recipe } from './types';

export const PeanutButterCookies: Recipe = {
	title: 'Peanut Butter Cookies',
	ingredients: [
		{
			type: 'mass',
			value: 'Crisco (shortening)',
			item: Item.Shortening,
			grams: 190
		},
		{
			type: 'mass',
			value: 'sugar',
			item: Item.Sugar,
			grams: 230
		},
		{
			type: 'mass',
			value: 'brown sugar',
			item: Item.BrownSugar,
			grams: 180
		},
		{
			type: 'volume',
			value: 'vanilla extract',
			item: Item.VanillaExtract,
			milliliters: 5
		},
		{
			type: 'countable',
			value: 'eggs',
			item: Item.Egg,
			quantity: 1
		},
		{
			type: 'mass',
			value: 'peanut butter',
			item: Item.PeanutButter,
			grams: 370
		},
		{
			type: 'mass',
			value: 'all-purpose flour',
			item: Item.AllPurposeFlour,
			grams: 430
		},
		{
			type: 'volume',
			value: 'baking soda',
			item: Item.BakingSoda,
			milliliters: 10
		},
		{
			type: 'mass',
			value: 'salt',
			item: Item.Salt,
			grams: 1
		}
	],
	instructions: [
		'Preheat oven to 375° F.',
		'In a mixer cream the shortening, sugars, and vanilla.',
		'Next beat in the eggs.',
		'Stir in the peanut butter followed by the dry ingredients.',
		'Form into balls and place on an ungreased baking sheet. Then press the balls with a fork twice to make a crisscross pattern.',
		'Bake for approximately 10 minutes'
	],
	estimatedCount: 64,
	source: {
		value: Sources.GrandmaCarol
	},
	isPublished: true
};
