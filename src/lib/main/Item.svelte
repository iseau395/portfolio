<script lang="ts">
    import type { Picture } from "@sveltejs/enhanced-img";
    import { resolve } from "$app/paths";

    let { title, image, link }: { title: string, image: Picture, link: string } = $props();
</script>

<style>
    a {
        width: calc(50% - 10px);
        max-width: 125px;

        padding-top: 5px;
        padding-right: 10px;

        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        
        text-decoration: none;
    }

    div {
        width: 100%;
        height: auto;
        aspect-ratio: 1 / 1;

        border: 1px;
        border-style: solid;
        border-color: #808080;

        display: flex;
        justify-content: center;

        overflow: hidden;
    }
    
    enhanced\:img {
        position: relative;

        margin: 0;

        display: block;
        margin: 0 auto;
        flex-shrink: 0;

        width: auto;
        height: 100%;

        z-index: -1;
    }

    a:hover > div {
        background-color: #42429480;
    }

    span {
        margin: 5px;
        color: var(--subtext-color);

        height: 2em;

        text-align: center
    }

    a:hover > span {
        color: white;
    }
</style>


<a href={resolve(link as any)}>
    <div>
        <enhanced:img src={image} alt={title} />
    </div>
    <span>{title}</span>
</a>