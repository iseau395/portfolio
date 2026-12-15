<script lang="ts">
    import { resolve } from "$app/paths";

    let { title, image, link }: { title: string, image: string, link: string } = $props();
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
    
    img {
        width: 100%;
        /* height: 125px; */
        aspect-ratio: 1 / 1;

        border: 1px;
        border-style: solid;
        border-color: #808080;

        z-index: -1;
    }

    a:hover img {
        background-color: #343462;
    }

    p {
        margin: 5px;
        color: #B0B0B0;

        height: 2em;

        text-align: center
    }

    a:hover p {
        color: white;
    }
</style>


<a href={resolve(link as any)}>
    <img src={image} alt={title} />
    <p>{title}</p>
</a>