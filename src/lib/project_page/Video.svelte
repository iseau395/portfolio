<script lang="ts">
    import Media from "./Media.svelte";

    const { mp4, webm, alt, caption, width, height, max_width }: {
        mp4: string,
        webm?: string,
        alt?: string,
        caption?: string,
        width?: number,
        height?: number,
        max_width?: string
    } = $props()
</script>

<style>
    video {
        /* width: auto; */
        height: auto;

        max-width: 100%;
        max-height: 600px;

        background-color: black;
    }
</style>

<Media caption={caption} max_width={max_width}>
    <video controls width={width} height={height} aria-label={alt ?? caption}>
        <source src={mp4} type="video/mp4" />
        {#if webm}
        <source src={webm} type="video/webm" />
        {/if}
    </video>
</Media>