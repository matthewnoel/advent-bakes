<script lang="ts">
	import type { PageData } from './$types';
	import Label from '$lib/Label.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.year} Labels</title>
</svelte:head>

<div>
	{#each data.labels as label (label.day)}
		<Label {label} />
	{/each}
</div>

<style>
	div {
		display: flex;
		flex-wrap: wrap;
	}
</style>
