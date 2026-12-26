<script lang="ts">
    import "inter-ui/inter-latin.css";
    import "inter-ui/inter-variable-latin.css";

	import favicon from '#lib/assets/favicon.svg';
    import Header from '#lib/header/Header.svelte';
    import Sidebar from '#lib/Sidebar.svelte';
    import type { Snippet } from "svelte";
    import { afterNavigate } from "$app/navigation";

	const { children }: {
		children: Snippet
	} = $props();

	let main: HTMLElement | undefined = $state();

	afterNavigate(({ type }) => {
		if (main && type != "popstate")
		{
			main.scrollTop = 0;
		}
	})
</script>

<svelte:head>
	<title>Cole Jarvi - Portfolio</title>
	<meta property="og:title" content="Cole Jarvi - Portfolio">
  	<meta name="description" content="Mechanical Engineering Undergrad at UCLA">
	<meta property="og:description" content="Mechanical Engineering Undergrad at UCLA">
	<meta name="robots" content="nosnippet, max-image-preview:none, max-video-preview:0, notranslate, noimageindex">

	<link rel="icon" href={favicon} />
	<!-- <link rel="icon" href="data:,"> -->
</svelte:head>

<style>
	:root {
		--background-color: #292929;
		--accent-color: #6f6de4;
		--subtext-color: #CCCCCC;

		font-family: Inter, system-ui, sans-serif;
		font-feature-settings: 'liga' 1, 'calt' 1; /* fix for Chrome */

		font-size: 14px;
		
		background-color: var(--background-color);
		color: #f0f0f0;
	}
	@supports (font-variation-settings: normal) {
		:root { font-family: InterVariable, system-ui, sans-serif; }
	}

	div {
		display: flex;
		flex-direction: row;

		/* gap: 20px; */

		height: calc(100% - 80px);

		container-type: inline-size;
	}

	main {
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: rgba(179, 179, 179, 0.4) transparent;
		flex-grow: 1;

		/* width: 100%; */

        margin-top: 10px;
        /* margin-bottom: 10px; */
		/* margin-left: 20px; */

        padding-left: 20px;
        padding-right: 20px;
	}

	main::-webkit-scrollbar {
		width: 8px;
		height: 8px;
		background: transparent;
	}

	main::-webkit-scrollbar-track {
		background: transparent;
	}
</style>

<Header />

<div>
	<Sidebar />

	<main bind:this={main}>
	{@render children()}
	</main>
</div>