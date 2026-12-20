<script lang="ts">
    import type { Picture } from "@sveltejs/enhanced-img";
    import Media from "./Media.svelte";

    const { src, src_raw, alt, caption, max_width, width, height, no_margin = false }: {
        src: Picture,
        src_raw?: string,
        alt?: string,
        caption?: string,
        max_width?: string,
        width?: number,
        height?: number,
        no_margin?: boolean
    } = $props()

    const zoomable = $derived(src_raw != undefined);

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
        src={src}
        alt={alt ?? caption}
        onclick={() => { if (zoomable) zoomed = !zoomed }}
        class={zoomable ? "zoomable" : ""}
    />
</Media>

{#if src_raw && zoomed}
<button onclick={() => zoomed = !zoomed} aria-label="Zoom Out">
    <img src={src_raw} alt={alt ?? caption} width={width} height={height} />
</button>
{/if}