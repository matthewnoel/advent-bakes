import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { AllMenus } from '$lib/menus';

export const load: PageLoad = ({ params }) => {
	const year = Number(params.year);
	if (!AllMenus[year]) {
		error(404, 'Year not found');
	}
	return { year };
};
