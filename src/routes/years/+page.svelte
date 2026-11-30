<script lang="ts">
	import { resolve } from '$app/paths';
	import { MenuYears } from '$lib/menus';
</script>

<svelte:head>
	<title>All Years</title>
	<meta name="description" content="Every advent baking calendar." />
</svelte:head>

<h1>All Years</h1>

<ul>
	{#each MenuYears as year (year)}
		<li><a href={resolve(`/${year}`)}>{year}</a></li>
	{/each}
</ul>

<style>
	h1 {
		text-align: center;
	}
	ul {
		list-style-position: inside;
		padding: 0;
		text-align: center;
	}
</style>
