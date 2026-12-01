import { Item } from './ingredients';
import type { Recipe } from './types';
import { Sources } from './types';

export const ChocolateChipCookies: Recipe = {
	title: 'Chocolate Chip Cookies',
	ingredients: [
		{
			type: 'mass',
			value: 'all purpose flour',
			item: Item.AllPurposeFlour,
			grams: 360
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
			grams: 5
		},
		{
			type: 'mass',
			value: 'softened butter',
			item: Item.Butter,
			grams: 228
		},
		{
			type: 'mass',
			value: 'semi-sweet chocolate chips',
			item: Item.SemisweetChocolateChips,
			grams: 340
		},
		{
			type: 'mass',
			value: 'granulated sugar',
			item: Item.Sugar,
			grams: 170
		},
		{
			type: 'mass',
			value: 'light brown sugar',
			item: Item.BrownSugar,
			grams: 160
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
			milliliters: 5
		}
	],
	instructions: [
		'Preheat oven to 375°F',
		'Combine flour, baking soda, and salt in a bowl',
		'Beat butter, granulated sugar, brown sugar, and vanilla extract in a mixer until creamy',
		'Add eggs one at a time, beating after each',
		'Gradually beat in flour mixture',
		'Stir in chocolate chips',
		'Place on ungreased baking sheets and bake until golden brown (approximately 9 minutes)'
	],
	estimatedCount: 52,
	source: { value: Sources.GrandmaCarol },
	isPublished: true
};
