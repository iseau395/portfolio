<script lang="ts">
    import type { VideoFile } from "./media_file";
    import Media from "./Media.svelte";

    const videos = import.meta.glob<string>(
        '#lib/assets/**/*.{mp4,webm}',
        {
            eager: true,
            import: 'default'
        }
    );

    const { video, alt, caption, max_width }: {
        video: VideoFile,
        alt?: string,
        caption?: string,
        max_width?: string
    } = $props()

    const mp4 = $derived(videos[`/src/lib/assets/${video.path}.mp4`]);
    const webp = $derived(videos[`/src/lib/assets/${video.path}.webm`]);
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
        {#if webp}
        <source src={webp} type="video/webm" />
        {/if}
        {#if mp4}
        <source src={mp4} type="video/mp4" />
        {/if}
    </video>
</Media>