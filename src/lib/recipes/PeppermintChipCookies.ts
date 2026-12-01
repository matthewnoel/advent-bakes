import { Item } from './ingredients';
import type { Recipe } from './types';
import { Sources } from './types';

export const PeppermintChipCookies: Recipe = {
	title: 'Peppermint Chip Cookies',
	ingredients: [
		{
			type: 'mass',
			value: 'all purpose flour',
			item: Item.AllPurposeFlour,
			grams: 425
		},
		{
			type: 'mass',
			value: 'baking soda',
			item: Item.BakingSoda,
			grams: 5
		},
		{
			type: 'mass',
			value: 'salt',
			item: Item.Salt,
			grams: 3
		},
		{
			type: 'mass',
			value: 'butter',
			item: Item.Butter,
			grams: 227
		},
		{
			type: 'mass',
			value: 'granulated sugar',
			item: Item.Sugar,
			grams: 200
		},
		{
			type: 'mass',
			value: 'light brown sugar',
			item: Item.BrownSugar,
			grams: 220
		},
		{
			type: 'countable',
			value: 'eggs',
			item: Item.Egg,
			quantity: 2
		},
		{
			type: 'volume',
			value: 'vanilla extract',
			item: Item.VanillaExtract,
			milliliters: 10
		},
		{
			type: 'mass',
			value: 'Ghirardelli peppermint chocolate chunks',
			item: Item.PeppermintChocolateChunks,
			grams: 138
		},
		{
			type: 'mass',
			value: 'semi-sweet chocolate chips',
			item: Item.SemisweetChocolateChips,
			grams: 138
		}
	],
	instructions: [
		'Preheat oven to 375°F',
		'Whisk flour, baking soda, and salt in a bowl and set aside',
		'Cream butter, granulated sugar, and brown sugar in a mixer',
		'Beat in eggs and vanilla extract',
		'Gradually beat in flour mixture',
		'Stir in peppermint chunks and chocolate chips',
		'If the dough is too wet, chill for approximately 15 minutes',
		'Bake until golden brown (approximately 8 minutes)'
	],
	estimatedCount: 60,
	source: { value: Sources.CookieAdventBook, isModified: true },
	isPublished: true
};
