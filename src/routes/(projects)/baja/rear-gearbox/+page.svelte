<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";

    import * as media from "#lib/assets/baja-2627/index.js"
    import Link from "#lib/Link.svelte";

    let innerWidth = $state(0);
    let is_desktop = $derived(innerWidth > 700);
</script>

<svelte:window bind:innerWidth />

<h1>Baja SAE Rear Gearbox</h1>

<div>
    <Image
        src={media.rgb_render.enhanced}
        src_raw={media.rgb_render.path}
        width={media.rgb_render.width}
        height={media.rgb_render.height}
        max_width=480px
    />
</div>
<p>
    As Rear Gearbox Project Engineer on Bruin Racing Baja for the 2026-27 season, I am responsible for the rear gearbox and the rear U-joints. The rear
    gearbox takes in power from the transmission, and after a static reduction, distributes power to the rear wheels and the driveshaft up to the front.
</p>
<p class="no-indent">
    <strong>Skills/tools from this project:</strong>
</p>
<div class="space-between">
    <ul>
        <li>CAD in SolidWorks</li>
        <li>FEA in SolidWorks Simulation</li>
        <li>Built spreadsheets and calculators
            <ul>
                <li>Bearing static/dynamic loads</li>
                <li>Shaft bending and torsion</li>
                <li>OEM Part selection</li>
            </ul>
        </li>
        <li>DFM</li>
        <li>CAM with Autodesk Fusion</li>
        <li>CNC machining on both lathes and mills</li>
        <li>Manual machining lathes, mills, and more</li>
        <li>Managing new team members</li>
    </ul>
    {#if innerWidth > 1000}
    <div class="vertical">
        <Image
            src={media.rgb_right.enhanced}
            src_raw={media.rgb_right.path}
            width={media.rgb_right.width}
            height={media.rgb_right.height}
            max_width=400px
            no_margin={true}
        />
    </div>
    {/if}
</div>

<h2>Results/Improvements</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        src={media.rgb_layout.enhanced}
        src_raw={media.rgb_layout.path}
        width={media.rgb_layout.width}
        height={media.rgb_layout.height}
        caption="A couple different potential gearbox layouts in a SolidWorks sketch I made. We ended up going with the pink one because it gave the most
                 space between our U-Joints and our transmission"
    />
    <Image
        src={media.rgb_weight_table.enhanced}
        src_raw={media.rgb_weight_table.path}
        width={media.rgb_weight_table.width}
        height={media.rgb_weight_table.height}
        max_width=300px
        caption="Weight comparison between the previous car and the current one for all the parts I designed"
    />
</div>

<p class="no-indent">
    Overall there was a lot of stuff we improved from the previous car:
</p>
<ul>
    <li>Reduced wall thickness from 0.25" to 0.125", and verified structural integrity/ridgidity with FEA</li>
    <li>Developed a new, more accurate system for sizing bearings
        <ul>
            <li>Guarentees the bearings don't wear quickly without greatly increasing weight</li>
            <li>Shrunk bearings and reduced shaft sizes, saving weight</li>
            <li>Replaced deep-groove ball bearings with cylindrical roller bearings for their higher load capacity at a similar weight/size</li>
        </ul>
    </li>
    <li>Shifted gearbox layout to prevent interference between <a href="/baja/u-joints">U-joints</a> and transmission</li>
    <li>Redesigned mating with transmission to securely bolt together, reducing deflection</li>
    <li>Adjusted gear reduction to be slightly higher based on new calculations</li>
    <li>Reduced the thickness of the gears to save weight</li>
</ul>
<p class="no-indent">
    <strong>This resulted in a weight reduction of around ~25.4% across the whole assembly</strong> (including <a href="/baja/u-joints">U-joints</a>)
</p>

<h2>Media</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        src={media.rgb_input_fea.enhanced}
        src_raw={media.rgb_input_fea.path}
        width={media.rgb_input_fea.width}
        height={media.rgb_input_fea.height}
        max_width=600px
        caption="FEA result of the input shaft max load case (units=KSI). Passes 1.5 FOS with 7.5% margin"
    />
</div>
<br />
<div>
    <Image
        src={media.rgb_input.enhanced}
        src_raw={media.rgb_input.path}
        width={media.rgb_input.width}
        height={media.rgb_input.height}
        caption="Cross section of the input shaft and surrounding assembly"
    />
    <Image
        src={media.rgb_integration.enhanced}
        src_raw={media.rgb_integration.path}
        width={media.rgb_integration.width}
        height={media.rgb_integration.height}
        caption="The rear gearbox in the full car assembly."
    />
</div>