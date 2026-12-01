import { error } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import { encode } from 'uqr';
import type { PageServerLoad } from './$types';
import { AllMenus } from '$lib/menus';
import { getAllergens } from '$lib/utils';

// Runs at build time only (the route is prerendered), so uqr never ships to the client.
export const load: PageServerLoad = ({ params, url }) => {
	const recipe = AllMenus[Number(params.year)]?.[params.slug];
	if (!recipe) {
		error(404, 'Not found');
	}
	// resolve() may return a relative path during prerender, so resolve it against this page's URL
	const recipeUrl = new URL(resolve('/[year]/day/[slug]', params), url).href;
	const qr = encode(recipeUrl, { border: 0 });
	return {
		day: params.slug,
		title: recipe.title,
		hasIngredients: recipe.ingredients.length > 0,
		allergens: getAllergens(recipe),
		qrSize: qr.size,
		qrPath: qr.data
			.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : '')))
			.join('')
	};
};
