<script lang="ts">
    import type { Snippet } from "svelte";
    import "./layout.css"

	const { children }: {
        children: Snippet
    } = $props();
</script>

<style>
    div {
        display: flex;
        justify-content: center;

    }

    span {
        display: block;
        
        width: 800px;
        max-width: calc(100vw - 40px);

        padding: 20px;
    }
</style>

<div>
    <span class="project-page">
	{@render children()}
    </span>
</div>