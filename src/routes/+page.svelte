<script lang="ts">
	import Calendar from '$lib/Calendar.svelte';
	import { CurrentMenuYear } from '$lib/menus';
</script>

<svelte:head>
	<title>Advent Bakes</title>
	<meta name="description" content="Advent baking calendar." />
</svelte:head>

<Calendar year={CurrentMenuYear} />
