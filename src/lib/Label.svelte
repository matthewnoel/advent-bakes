<script lang="ts">
	import type { LabelData } from '$lib/server/label';

	let { label }: { label: LabelData } = $props();
</script>

<article>
	<h1>{label.title}</h1>
	<p>Please eat!</p>
	<p>
		{#if !label.hasIngredients}
			Allergens: ask Matthew
		{:else if label.allergens.length}
			Contains: {label.allergens.join(', ')}
		{:else}
			Contains no major allergens
		{/if}
	</p>
	<svg
		viewBox="-4 -4 {label.qrSize + 8} {label.qrSize + 8}"
		shape-rendering="crispEdges"
		role="img"
	>
		<title>QR code linking to the recipe</title>
		<path d={label.qrPath} />
	</svg>
	<p>Scan for the recipe</p>
</article>

<style>
	article {
		box-sizing: border-box;
		width: 2.4in;
		border: 1px solid black;
		padding: 0.25in;
		text-align: center;
		break-inside: avoid;
	}

	svg {
		width: 1.25in;
		height: 1.25in;
	}
</style>
