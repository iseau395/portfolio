<script lang="ts">
    const { href, text, external = false } = $props<{ href: string, text: string, external?: boolean }>()
</script>

{#if external}
<a {href} target="_blank" rel="noopener noreferrer" >{text}</a>
{:else}
<a {href}>{text}</a>
{/if}

<style>
    a {
        text-decoration: none;

        color: #666;
        /* font-size: 12px; */
    }

    a:hover {
        text-decoration: underline;
    }
</style>