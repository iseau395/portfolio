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
        border-color: #C0C0C0;
    }

    a:hover img {
        background-color: #d9d9ff;
    }

    p {
        margin: 5px;
        color: #606060;

        height: 2em;

        text-align: center
    }

    a:hover p {
        color: black;
    }
</style>


<a href={resolve(link as any)}>
    <img src={image} alt={title} />
    <p>{title}</p>
</a>