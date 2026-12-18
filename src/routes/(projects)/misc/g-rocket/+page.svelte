<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import Video from "#lib/project_page/Video.svelte";

    import cad_transparent from "#lib/assets/g-rocket/cad_transparent.png?enhanced"
    import cad_transparent_raw from "#lib/assets/g-rocket/cad_transparent.png"
    
    import assembled from "#lib/assets/g-rocket/assembled.jpeg?enhanced"
    import assembled_raw from "#lib/assets/g-rocket/assembled.jpeg"

    import launch_mp4 from "#lib/assets/g-rocket/launch.mp4"
    import launch_webm from "#lib/assets/g-rocket/launch.webm"
    import recovery_mp4 from "#lib/assets/g-rocket/recovery.mp4"
    import recovery_webm from "#lib/assets/g-rocket/recovery.webm"
    
    import tail from "#lib/assets/g-rocket/tail.jpeg?enhanced"
    import tail_raw from "#lib/assets/g-rocket/tail.jpeg"
    import tail_slicer from "#lib/assets/g-rocket/tail_slicer.webp?enhanced"
    import tail_slicer_raw from "#lib/assets/g-rocket/tail_slicer.webp"
</script>

<style>
    div {
        display: flex;
        gap: 20px;
    }
</style>

<h1>Solid G-Motor Model Rocket</h1>

<div>
    <Image
        src={cad_transparent}
        src_raw={cad_transparent_raw}
        width={1784}
        height={906}
        max_width=600px
        caption="A screenshot of the SolidWorks assembly, with some parts made transparent"
    />
</div>

<p>
    During spring quarter 2026, I designed, built, and launched a model rocket powered by a G-Motor. It successfully recovered after reaching an apogee of 3,729 feet,
    breaking the school record. I was the primary designer of the rocket body, working with SolidWorks and OpenRocket, and my two teamates did the avionics and helped
    with manufacturing.
</p>

<div>
    <Image
        src={assembled}
        src_raw={assembled_raw}
        width={3024}
        height={4032}
        caption="A test fit before applying epoxy. The nose was later painted gold."
    />
    <Video
        mp4={launch_mp4}
        webm={launch_webm}
        width={1080}
        height={1920}
        max_width=230px
        caption="The rocket launching"
    />
    <Video
        mp4={recovery_mp4}
        webm={recovery_webm}
        width={1080}
        height={1920}
        max_width=230px
        caption="The rocket making it's safe recovery"
    />
</div>

<p>
    I 3D printed the nose cone and tail, reducing drag by smoothing out the leading and trailing edges with optimized geometry. The 3D printed fins also
    meant I could use an approximate airfoil as the fin profile, reducing drag further. These features would not have been possible if it weren't for
    the parts being 3D printed.
</p>

<p>
    The custom avionics were integrated into the rocket by mounting the PCB and sensors vertically into the nose cone. I did this by designing a 3D printed
    bulkhead which bolted into the nose code and had mounting holes for the electonics
</p>

<div>
    <Image
        src={tail}
        src_raw={tail_raw}
        width={3024}
        height={4032}
        max_width=250px
        caption="The tail fresh off the printer. The end of the tail tapers in slightly, which is known as a &quot;boat tail.&quot; This reduces the
                 pressure wake behind the rocket and thus reduces drag."
    />
    <Image
        src={tail_slicer}
        src_raw={tail_slicer_raw}
        width={3024}
        height={4032}
        caption="The tail getting prepared for 3D Printing using Orca Slicer. The thickness of some features (like the boat tail walls) were reduced to
                 the minimum that Orca Slicer would print cleanly, reducing the overall weight."
    />
</div>