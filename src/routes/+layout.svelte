<script lang="ts">
	let { children } = $props();
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { pwaInfo } from 'virtual:pwa-info';

	onMount(async () => {
		if (pwaInfo) {
			const { registerSW } = await import('virtual:pwa-register');
			registerSW({ immediate: true });
		}
	});
</script>

<svelte:head>
	{#if pwaInfo}
		<link
			rel="manifest"
			href={pwaInfo.webManifest.href}
			crossorigin={pwaInfo.webManifest.useCredentials ? 'use-credentials' : undefined}
		/>
	{/if}
</svelte:head>

<main>
	{@render children()}
	<nav>
		{#if page.route.id === '/[year]/day/[slug]/label'}
			<a href={resolve('/[year]/labels', { year: page.params.year! })}>All Labels</a>
			<a
				href={resolve('/[year]/day/[slug]', {
					year: page.params.year!,
					slug: page.params.slug!
				})}>Recipe</a
			>
		{:else}
			{#if page.route.id !== '/'}
				<a href={resolve('/')}>Home</a>
			{:else}
				<a href={resolve('/years')}>Previous Years</a>
			{/if}
			{#if page.route.id === '/[year]/day/[slug]' && page.data.isPublished}
				<a
					href={resolve('/[year]/day/[slug]/label', {
						year: page.params.year!,
						slug: page.params.slug!
					})}>Label</a
				>
			{:else if page.route.id === '/[year]/labels'}
				<a href={resolve('/[year]', { year: page.params.year! })}>Calendar</a>
			{:else}
				<a href="https://github.com/matthewnoel/advent-bakes">Source Code</a>
			{/if}
		{/if}
	</nav>
</main>

<style>
	main {
		margin: auto;
		max-width: 500px;
	}
	nav {
		margin-top: 1rem;
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	@media print {
		main {
			max-width: none;
		}
		nav {
			display: none;
		}
	}
</style>
