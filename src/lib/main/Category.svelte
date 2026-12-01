<script lang="ts">
    import type { Snippet } from "svelte";

	let { children, title }: { children: Snippet<[]>, title: string } = $props();
</script>

<style>
    h1 {
        color: #6c69d7;
        margin: 10px;
        margin-left: 0px;

        font-size: 18px;
    }
</style>

<h1>{title}</h1>
{@render children()}