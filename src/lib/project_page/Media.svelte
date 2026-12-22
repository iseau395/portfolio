<script lang="ts">
    import type { Snippet } from "svelte";

    const { children, caption, max_width = "100%", no_margin = false }: {
        children: Snippet<[]>,
        caption?: string,
        max_width?: string,
        no_margin?: boolean,
    } = $props()
</script>

<style>
    figure {
        display: inline-grid;
        grid-template-columns: auto;
        gap: 7px;
        /* margin: 0 auto; */
        margin: 0;

        width: fit-content;
        height: fit-content;
    }

    figcaption {
        contain: inline-size;
        max-width: 100%;

        color: var(--subtext-color);
        line-height: normal;
        font-size: 1rem;
    }
</style>

<figure style="max-width: {max_width}; {no_margin ? "margin: 0;" : ""}">
    {@render children()}
    {#if caption}
    <figcaption>{caption}</figcaption>
    {/if}
</figure>