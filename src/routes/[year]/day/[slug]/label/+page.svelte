<script lang="ts">
	import type { PageData } from './$types';
	import Label from '$lib/Label.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.label.title} · Day {data.label.day}</title>
</svelte:head>

<div>
	<Label label={data.label} />
</div>

<style>
	div {
		width: fit-content;
		margin: auto;
	}
</style>
