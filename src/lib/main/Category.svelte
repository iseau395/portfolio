<script lang="ts">
    import type { Snippet } from "svelte";

	let { children, title, first = false }: { children: Snippet<[]>, title: string, first?: boolean } = $props();
</script>

<style>
    h1 {
        color: #6c69d7;
        margin: 10px;
        margin-left: 0px;
        margin-right: 0px;
        padding-top: 5px;

        font-size: 18px;

        border: 0;
        border-top: 2px;
        border-style: solid;
    }
</style>

<h1 style={first ? "border-style: none" : ""}>{title}</h1>
{@render children()}