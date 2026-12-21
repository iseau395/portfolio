<script lang="ts">
    import type { ImageFile } from "./media_file";
    import Media from "./Media.svelte";

    const { image, alt, caption, max_width, no_margin = false, unzoomable = false }: {
        image: ImageFile,
        alt?: string,
        caption?: string,
        max_width?: string,
        no_margin?: boolean,
        unzoomable?: boolean
    } = $props()

    let zoomed = $state(false);
</script>

<!-- svelte-ignore css_unused_selector -->
<style>
    enhanced\:img {
        /* width: auto; */
        height: auto;

        max-width: 100%;
        max-height: 600px;

        border-radius: 5px;

        background-color: black;
    }

    enhanced\:img.zoomable {
        cursor: zoom-in;
    }

    button {
        position: absolute;
        top: 0px;
        left: 0px;

        width: 100%;
        height: 100%;

        display: flex;
        align-items: center;
        justify-content: center;

        z-index: 100;

        background-color: rgba(0, 0, 0, 0.5);
        border-style: none;

        cursor: zoom-out;
    }

    button img {
        cursor: zoom-out;
        transition: transform 0.3s ease;

        height: auto;
        width: auto;
        max-height: 90vh;
        max-width: 90vw;

        aspect-ratio: auto;
        z-index: 101;

        background-color: #07001f;
    }
</style>

<Media caption={caption} max_width={max_width} no_margin={no_margin}>
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <enhanced:img
        src={image.enhanced ?? image.file}
        alt={alt ?? caption}
        onclick={() => { if (!unzoomable) zoomed = !zoomed }}
        class={!unzoomable ? "zoomable" : ""}
    />
</Media>

{#if zoomed}
<button onclick={() => zoomed = !zoomed} aria-label="Zoom Out">
    <img src={image.file} alt={alt ?? caption} width={image.width} height={image.height} />
</button>
{/if}