import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { AllMenus, MenuYears } from '$lib/menus';
import { getLabel } from '$lib/server/label';

export const entries: EntryGenerator = () => MenuYears.map((year) => ({ year: String(year) }));

export const load: PageServerLoad = ({ params, url }) => {
	const menu = AllMenus[Number(params.year)];
	if (!menu) {
		error(404, 'Year not found');
	}
	return {
		year: params.year,
		labels: Object.entries(menu)
			.filter(([, recipe]) => recipe.isPublished)
			.map(([day, recipe]) => getLabel(recipe, params.year, day, url))
	};
};
