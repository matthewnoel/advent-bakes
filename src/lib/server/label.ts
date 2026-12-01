import { resolve } from '$app/paths';
import { encode } from 'uqr';
import type { Recipe } from '$lib/recipes/types';
import { getAllergens } from '$lib/utils';

export type LabelData = ReturnType<typeof getLabel>;

export const getLabel = (recipe: Recipe, year: string, day: string, url: URL) => {
	const recipeUrl = new URL(resolve('/[year]/day/[slug]', { year, slug: day }), url).href;
	const qr = encode(recipeUrl, { border: 0 });
	return {
		day,
		title: recipe.title,
		hasIngredients: recipe.ingredients.length > 0,
		allergens: getAllergens(recipe),
		qrSize: qr.size,
		qrPath: qr.data
			.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : '')))
			.join('')
	};
};
