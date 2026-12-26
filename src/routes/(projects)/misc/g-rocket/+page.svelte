<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import Video from "#lib/project_page/Video.svelte";

    import * as m from "#lib/assets/g-rocket/index.js"
</script>

<h1>Solid G-Motor Model Rocket (2026)</h1>

<div>
    <Image
        image={m.cad_transparent}
        max_width=600px
        caption="A screenshot of the SolidWorks assembly, with some parts made transparent"
        high_priority
    />
</div>

<p>
    During spring quarter 2026, I designed, built, and launched a model rocket powered by a G-Motor. It successfully recovered after reaching an apogee of 3,729 feet,
    breaking the school record. I was the primary designer of the rocket body, working with SolidWorks and OpenRocket, and my two teammates did the avionics and helped
    with manufacturing.
</p>

<div>
    <Image
        image={m.assembled}
        alt="A photo of the rocket"
        caption="A test fit before applying epoxy. The nose was later painted gold."
    />
    <Video
        video={m.launch}
        max_width=230px
        caption="The rocket launching"
    />
    <Video
        video={m.recovery}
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
    bulkhead which bolted into the nose code and had mounting holes for the electronics
</p>

<div>
    <Image
        image={m.tail}
        max_width=250px
        alt="A photo of the 3D-printed tail"
        caption="The tail fresh off the printer. The end of the tail tapers in slightly, which is known as a &quot;boat tail.&quot; This reduces the
                 pressure wake behind the rocket and thus reduces drag."
    />
    <Image
        image={m.tail_slicer}
        alt="A screenshot the tail in OrcaSlicer"
        caption="The tail getting prepared for 3D Printing using Orca Slicer. The thickness of some features (like the boat tail walls) were reduced to
                 the minimum that Orca Slicer would print cleanly, reducing the overall weight."
    />
</div>