<script lang="ts">
	import type { PageData } from './$types';
	import Calendar from '$lib/Calendar.svelte';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Advent Bakes {data.year}</title>
	<meta name="description" content={`Advent baking calendar for ${data.year}.`} />
</svelte:head>

<Calendar year={data.year} />
