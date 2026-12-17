<script lang="ts">
    import { resolve } from "$app/paths";

    const { href, text, external = false }: { href: string, text: string, external?: boolean } = $props()
</script>

{#if external}
<a {href} target="_blank" rel="noopener noreferrer" >{text}</a>
{:else}
<a href={resolve(href as any)}>{text}</a>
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