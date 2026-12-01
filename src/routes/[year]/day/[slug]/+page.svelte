<script lang="ts">
	import type { PageData } from './$types';
	import type { Ingredient } from '$lib/recipes/types';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	let { data }: { data: PageData } = $props();

	function formatIngredient(ingredient: Ingredient): string {
		switch (ingredient.type) {
			case 'countable':
				return `${ingredient.quantity} ${ingredient.value}`;
			case 'mass':
				return `${ingredient.grams} grams of ${ingredient.value}`;
			case 'volume':
				return `${ingredient.milliliters} milliliters of ${ingredient.value}`;
			default:
				return 'Unknown ingredient type';
		}
	}
</script>

<svelte:head>
	<title>Day {data.day}</title>
	<meta name="description" content={`Recipe for day "${data.day}" of advent baking.`} />
</svelte:head>

<h1>{data.title}</h1>
<h2>Day {data.day}</h2>

{#if data.isPublished}
	<div id="header">
		<p>Estimated cookie count: {data.estimatedCount}</p>

		{#if data.allergens.length}
			<p>Contains: {data.allergens.join(', ')}</p>
		{/if}

		{#if data?.source}
			{#if data.source.isModified}
				<p>Modified from: {data.source.value}</p>
			{:else}
				<p>Source: {data.source.value}</p>
			{/if}
		{/if}
	</div>

	<div>
		<h3>Ingredients</h3>
		<ul>
			{#each data.ingredients as ingredient (ingredient)}
				<li>{formatIngredient(ingredient)}</li>
			{/each}
		</ul>
	</div>

	<br />

	<div>
		<h3>Instructions</h3>
		<ol>
			{#each data.instructions as instruction (instruction)}
				<li>{instruction}</li>
			{/each}
		</ol>
	</div>
	<p>
		<a href={resolve('/[year]/day/[slug]/share', { year: page.params.year!, slug: data.day })}
			>Print share card</a
		>
	</p>
{:else}
	<p>Recipe not published -- check back later, peek at the code, or just ask Matthew</p>
{/if}

<style>
	h1,
	h2,
	h3 {
		text-align: center;
	}

	#header {
		border: none;
		padding-bottom: 1rem;
	}

	#header > p {
		margin: 0;
		padding: 0;
	}

	div {
		border: 1px solid black;
	}
</style>
