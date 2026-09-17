<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
    import Header from '$lib/Header.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />

	<link rel="preconnect" href="https://rsms.me/">
	<link rel="stylesheet" href="https://rsms.me/inter/inter.css">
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