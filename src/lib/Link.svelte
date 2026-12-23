<script lang="ts">
    import { resolve } from "$app/paths";
    import type { Snippet } from "svelte";

    let { href, external = false, hover_underline = false, children }: {
        href: string,
        external?: boolean,
        hover_underline?: boolean,
        children: Snippet,
    } = $props()

    const style = $derived(!hover_underline ? "text-decoration: underline;" : "");
</script>

{#if external}
<a href={href} target="_blank" rel="external noopener noreferrer" {style}>{@render children()}</a>
{:else}
<a href={resolve(href)} {style}>{@render children()}</a>
{/if}

<style>
    a {
        text-decoration: none;

        color: var(--subtext-color);
        /* font-size: 12px; */
    }

    a:hover {
        text-decoration: underline;
    }
</style>