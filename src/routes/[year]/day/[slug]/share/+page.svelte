<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.title} · Day {data.day}</title>
</svelte:head>

<article>
	<h1>{data.title}</h1>
	<p class="day">Day {data.day}</p>
	<p class="prompt">Take one! 🍪</p>

	<svg viewBox="0 0 {data.qrSize} {data.qrSize}" shape-rendering="crispEdges" role="img">
		<title>QR code linking to the recipe</title>
		<path d={data.qrPath} />
	</svg>
	<p class="caption">Scan for the recipe</p>

	<p class="allergens">
		{#if !data.hasIngredients}
			Allergens: ask Matthew
		{:else if data.allergens.length}
			Contains: {data.allergens.join(', ')}
		{:else}
			Contains no major allergens
		{/if}
	</p>
	<p class="fine-print">Baked in a home kitchen that also handles nuts.</p>
</article>

<style>
	article {
		border: 1px solid black;
		padding: 1.5rem;
		text-align: center;
		break-inside: avoid;
	}

	h1 {
		margin: 0;
	}

	p {
		margin: 0.25rem 0;
	}

	.day,
	.caption,
	.fine-print {
		font-size: 0.875rem;
	}

	.prompt {
		font-size: 1.5rem;
		margin: 1rem 0;
	}

	svg {
		width: 2in;
		height: 2in;
	}

	.allergens {
		margin-top: 1rem;
		font-weight: bold;
	}
</style>
