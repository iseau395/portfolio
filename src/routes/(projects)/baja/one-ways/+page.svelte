<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";

    import one_way_stand from "#lib/assets/baja-2526/one_way_stand.jpg?enhanced"
    import one_way_stand_full from "#lib/assets/baja-2526/one_way_stand.jpg"

    import one_way_assem from "#lib/assets/baja-2526/one_way_assem.png?enhanced"
    import one_way_assem_full from "#lib/assets/baja-2526/one_way_assem.png"
    import one_way_section from "#lib/assets/baja-2526/one_way_section.png?enhanced"
    import one_way_section_full from "#lib/assets/baja-2526/one_way_section.png"
    import one_way_support_fea from "#lib/assets/baja-2526/one_way_support_fea.png?enhanced"
    import one_way_support_fea_full from "#lib/assets/baja-2526/one_way_support_fea.png"
    
    import one_way_cnc from "#lib/assets/baja-2526/one_way_cnc.png?enhanced"
    import one_way_cnc_full from "#lib/assets/baja-2526/one_way_cnc.png"
    import one_way_cam from "#lib/assets/baja-2526/one_way_cam.png?enhanced"
    import one_way_cam_full from "#lib/assets/baja-2526/one_way_cam.png"
</script>

<style>
    div {
        display: flex;
        gap: 20px;
    }
</style>

<h1>One Way Bearing Destructive Test</h1>
<div>
    <Image
        src={one_way_stand}
        src_raw={one_way_stand_full}
        width={4032}
        height={3024}
        max_width=600px
        caption="A photo of the assembled test stand"
    />
</div>

<h2>Purpose and Results</h2>
<p>
    For my Baja SAE team I designed and manufactured a one-way bearing (aka sprag clutch) destructive test stand. We primarally use one-way bearings in place
    of a front differential on the car, but they also function as a "mechanical fuse" because they break before the rest of the car does. This protects any
    harder to replace components from damage, but it also means that their failure torque is important
</p>
<p>
    While manufacturers do publish the max torque the bearings can take, the torque doesn't add linearly when you use multiple bearings in parallel like we do.
    To find the torque that two bearings could handle in parallel, we made this test stand.
</p>
<p>
    Unfortunately, the stand got finished right at the end of the year, and we didn't want to destroy two bearings and risk not having enough at our last
    competition. Parts of the stand then got lost over the summer before I got a chance to run it, and so the test never got ran. However, I still got a
    lot of experience both in SolidWorks and the machine shop from this project.
</p>

<h2>Design and Manufacturing</h2>
<div>
    <Image
        src={one_way_assem}
        src_raw={one_way_assem_full}
        width={1600}
        height={986}
        max_width=500px
        caption="The full SolidWorks assembly. The position of the jack is adjustable depending on how much torque needs to be applied"
    />
</div>
<br />
<div>
    <Image
        src={one_way_section}
        src_raw={one_way_section_full}
        width={1214}
        height={1252}
        caption="Cross section of the bearing assembly and support"
    />
    <Image
        src={one_way_support_fea}
        src_raw={one_way_support_fea_full}
        width={1352}
        height={1138}
        caption="FEA result for the support based on the estimated torque necessary to break the bearings"
    />
</div>
<p>
    The stand consisted of a frame which held the bearings and hydraulic jack in place, and a large lever arm to apply the torque. The support towers and the
    bearing enclosure were CNC milled out of steel, with all the square tubing and sheet metal machined on manual mills.
</p>
<p>
    All three CNC parts had to get milled out of the same piece of left-over stock due to resource constraints, making the CAM for them somewhat difficult.
    The two supports were placed next to each other near the bottom, with the bearing enclosure suspended above.
</p>
<div>
    <Image
        src={one_way_cnc}
        src_raw={one_way_cnc_full}
        width={3000}
        height={2250}
        max_width=400px
        caption="One of the parts getting milled in the CNC"
    />
    <Image
        src={one_way_cam}
        src_raw={one_way_cam_full}
        width={911}
        height={657}
        caption="One of the toolpaths in Fusion CAM"
    />
</div>