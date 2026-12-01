import type { Item } from './ingredients';

export enum Sources {
	GrandmaCarol = 'Grandma Carol',
	CookieAdventBook = 'ISBN 978-1-4521-5566-1'
}

// US "Big 9" major food allergens
export enum Allergen {
	Milk = 'Milk',
	Eggs = 'Eggs',
	Wheat = 'Wheat',
	Soy = 'Soy',
	Peanuts = 'Peanuts',
	TreeNuts = 'Tree Nuts',
	Sesame = 'Sesame',
	Fish = 'Fish',
	Shellfish = 'Shellfish'
}

type RecipeSource = {
	value: Sources;
	isModified?: boolean;
};

export type Recipe = {
	title: string;
	ingredients: Ingredient[];
	instructions: string[];
	estimatedCount: number;
	source?: RecipeSource;
	isPublished?: boolean;
};

export type Mass = {
	type: 'mass';
	value: string;
	item: Item;
	grams: number;
};

export type Volume = {
	type: 'volume';
	value: string;
	item: Item;
	milliliters: number;
};

export type Countable = {
	type: 'countable';
	value: string;
	item: Item;
	quantity: number;
};

export type Ingredient = Mass | Volume | Countable; // TODO: should ingredients have an optional recommendation string? E.g. fine salt when it needs to be sifted
