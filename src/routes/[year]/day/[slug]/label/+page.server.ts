import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';
import { AllMenus } from '$lib/menus';
import { getLabel } from '$lib/server/label';

export const entries: EntryGenerator = () =>
	Object.entries(AllMenus).flatMap(([year, menu]) =>
		Object.entries(menu)
			.filter(([, recipe]) => recipe.isPublished)
			.map(([slug]) => ({ year, slug }))
	);

export const load: PageServerLoad = ({ params, url }) => {
	const recipe = AllMenus[Number(params.year)]?.[params.slug];
	if (!recipe) {
		error(404, 'Not found');
	}
	return { label: getLabel(recipe, params.year, params.slug, url) };
};
