<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import Header from '$lib/header/Header.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

	<link rel="preconnect" href="https://rsms.me/">
	<link rel="stylesheet" href="https://rsms.me/inter/inter.css">

	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">
	<link href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet">
</svelte:head>

<style>
	:root {
		font-family: Inter, sans-serif;
		font-feature-settings: 'liga' 1, 'calt' 1; /* fix for Chrome */
	}
	@supports (font-variation-settings: normal) {
		:root { font-family: InterVariable, sans-serif; }
	}
</style>

<Header />

<main>
{@render children()}
</main>