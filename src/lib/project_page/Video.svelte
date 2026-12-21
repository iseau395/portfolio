<script lang="ts">
    import type { VideoFile } from "./media_file";
    import Media from "./Media.svelte";

    const { video, alt, caption, max_width }: {
        video: VideoFile,
        alt?: string,
        caption?: string,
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
    <video controls width={video.width} height={video.height} aria-label={alt ?? caption}>
        {#if video.mp4}
        <source src={video.mp4} type="video/mp4" />
        {/if}
        {#if video.webm}
        <source src={video.webm} type="video/webm" />
        {/if}
    </video>
</Media>