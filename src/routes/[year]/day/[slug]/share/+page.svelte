<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.title} · Day {data.day}</title>
</svelte:head>

<article>
	<h1>{data.title}</h1>
	<p>Please eat!</p>
	<p>
		{#if !data.hasIngredients}
			Allergens: ask Matthew
		{:else if data.allergens.length}
			Contains: {data.allergens.join(', ')}
		{:else}
			Contains no major allergens
		{/if}
	</p>
	<svg viewBox="-4 -4 {data.qrSize + 8} {data.qrSize + 8}" shape-rendering="crispEdges" role="img">
		<title>QR code linking to the recipe</title>
		<path d={data.qrPath} />
	</svg>
	<p>Scan for the recipe</p>
</article>

<style>
	article {
		width: 2.5in;
		margin: auto;
		border: 1px solid black;
		padding: 0.25in;
		text-align: center;
	}

	svg {
		width: 1.25in;
		height: 1.25in;
	}
</style>
