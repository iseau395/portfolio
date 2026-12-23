<script lang="ts">
    import { resolve } from "$app/paths";
    
    import Image from "#lib/project_page/Image.svelte";
    import * as m from "#lib/assets/baja-2627/index.js"
    import Link from "#lib/Link.svelte";

    let innerWidth = $state(0);
    let is_desktop = $derived(innerWidth > 700);
</script>

<svelte:window bind:innerWidth />

<h1>Baja SAE Rear Gearbox</h1>

<div>
    <Image
        image={m.rgb_render}
        max_width=480px
        alt="A render of the Rear Gearbox"
        high_priority
    />
</div>
<p>
    As Rear Gearbox Project Engineer on Bruin Racing Baja for the 2026-27 season, I am responsible for the rear gearbox and the rear U-joints. The rear
    gearbox takes in power from the transmission, and after a static reduction, distributes power to the rear wheels and the driveshaft up to the front.
</p>
<p class="no-indent">
    <b>Skills/tools from this project:</b>
</p>
<div class="space-between">
    <ul class="no-margin">
        <li>CAD in SolidWorks</li>
        <li>FEA in SolidWorks Simulation
            <ul>
                <li>3 housing load cases</li>
                <li>3 shafts, one with 2 load cases</li>
            </ul>
        </li>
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
            image={m.rgb_right}
            max_width=400px
            no_margin={true}
            alt="A screenshot of the SolidWorks assembly"
        />
    </div>
    {/if}
</div>

<h2>Results/Improvements</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        image={m.rgb_layout}
        alt="A screenshot of potential gearbox layouts"
        caption="A couple different potential gearbox layouts in a SolidWorks sketch I made. We ended up going with the pink one because it gave the most
                 space between our U-Joints and our transmission"
    />
    <Image
        image={m.rgb_weight_table}
        max_width=300px
        alt="A table showing the weights of different components"
        caption="Weight comparison between the previous car and the current one for all the parts I designed"
    />
</div>

<p class="no-indent">
    Overall there was a lot of stuff we improved from the previous car:
</p>
<ul>
    <li>Reduced wall thickness from 0.25" to 0.125", and verified structural integrity/rigidity with FEA</li>
    <li>Developed a new, more accurate system for sizing bearings
        <ul>
            <li>Guarantees the bearings don't wear quickly without greatly increasing weight</li>
            <li>Shrunk bearings and reduced shaft sizes, saving weight</li>
            <li>Replaced deep-groove ball bearings with cylindrical roller bearings for their higher load capacity at a similar weight/size</li>
        </ul>
    </li>
    <li>Shifted gearbox layout to prevent interference between <Link href={resolve("/baja/u-joints")}>U-joints</Link> and transmission</li>
    <li>Redesigned mating with transmission to securely bolt together, reducing deflection</li>
    <li>Adjusted gear reduction to be slightly higher based on new calculations</li>
    <li>Reduced the thickness of the gears to save weight</li>
</ul>
<p class="no-indent">
    <b>This resulted in a weight reduction of around ~25.4% across the whole assembly (including <Link href={resolve("/baja/u-joints")}>U-joints</Link>)</b>
</p>

<h2>Media</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        image={m.rgb_input_fea}
        max_width=600px
        alt="A screenshot FEA results"
        caption="FEA result of the input shaft max load case (units=KSI). Passes 1.5 FOS with 7.5% margin"
    />
</div>
<div>
    <Image
        image={m.rgb_input}
        alt="A screenshot of a cross-section in SolidWorks"
        caption="Cross section of the input shaft and surrounding assembly"
    />
    <Image
        image={m.rgb_integration}
        alt="A screenshot of the gearbox in the full car"
        caption="The rear gearbox in the full car assembly."
    />
</div>