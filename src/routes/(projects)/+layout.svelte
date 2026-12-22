<script lang="ts">
    import "./layout.css"

	let { children } = $props();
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