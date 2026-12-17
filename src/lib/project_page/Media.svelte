<script lang="ts">
    import type { Snippet } from "svelte";

    const { children, caption, max_width = "100%" }: {
        children: Snippet<[]>,
        caption?: string,
        max_width?: string
    } = $props()
</script>

<style>
    figure {
        display: inline-grid;
        grid-template-columns: auto;
        gap: 7px;
        margin: 0 auto;

        width: fit-content;
        height: fit-content;
    }

    figcaption {
        contain: inline-size;
        max-width: 100%;

        color: var(--subtext-color);
    }
</style>

<figure style="max-width: {max_width}">
    {@render children()}
    {#if caption}
    <figcaption>{caption}</figcaption>
    {/if}
</figure>