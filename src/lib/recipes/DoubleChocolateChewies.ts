import { Item } from './ingredients';
import { Sources, type Recipe } from './types';

export const DoubleChocolateChewies: Recipe = {
	title: 'Double Chocolate Chewies',
	ingredients: [
		{
			type: 'mass',
			value: 'powdered sugar',
			item: Item.PowderedSugar,
			grams: 240
		},
		{
			type: 'mass',
			value: 'unsweetened cocoa powder',
			item: Item.CocoaPowder,
			grams: 60
		},
		{
			type: 'mass',
			value: 'salt',
			item: Item.Salt,
			grams: 1
		},
		{
			type: 'countable',
			value: 'egg whites',
			item: Item.Egg,
			quantity: 4
		},
		{
			type: 'volume',
			value: 'vanilla extract',
			item: Item.VanillaExtract,
			milliliters: 6
		},
		{
			type: 'mass',
			value: 'semisweet chocolate chips',
			item: Item.SemisweetChocolateChips,
			grams: 180
		}
	],
	instructions: [
		'Preheat oven to 350°F',
		'Sift together the powdered sugar, cocoa powder, and salt',
		'Beat egg whites one at a time into the sugar mixture on high. Beat for about 4 minutes until there is a brownie-like dough. If the dough does not stiffen while mixing, cover and freeze for 20 minutes.',
		'Beat in the vanilla',
		'Stir in the chocolate chips',
		'Line your baking sheets with parchment paper and portion the dough on them',
		'Bake for 10-12 minutes until the tops are barely firm to the touch and have not begun to darken'
	],
	estimatedCount: 50,
	source: { value: Sources.CookieAdventBook, isModified: true },
	isPublished: true
};
