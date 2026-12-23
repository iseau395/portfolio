<script lang="ts">
    import { resolve } from "$app/paths";

    let { href, text, external = false }: {
        href: string,
        text: string
        external: boolean,
    } = $props()
</script>

{#if external}
<a href={href} target="_blank" rel="external noopener noreferrer" >{text}</a>
{:else}
<a href={resolve(href)}>{text}</a>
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