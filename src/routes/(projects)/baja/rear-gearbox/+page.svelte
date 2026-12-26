<script lang="ts">
    import { resolve } from "$app/paths";
    
    import Image from "#lib/project_page/Image.svelte";
    import * as m from "#lib/assets/baja-2627/index.js"
    import Link from "#lib/Link.svelte";

    let innerWidth = $state(0);
    let is_desktop = $derived(innerWidth > 700);

    const skf_link = "https://www.skf.com/us/products/rolling-bearings/principles-of-rolling-bearing-selection/bearing-selection-process/bearing-size/size-selection-based-on-rating-life/skf-rating-life";
</script>

<svelte:window bind:innerWidth />

<h1>Baja SAE Rear Gearbox (2026&ndash;27)</h1>

<div>
    <Image
        image={m.rgb_render}
        max_width=480px
        alt="A render of the Rear Gearbox"
        high_priority
    />
</div>
<div class="box">
<p class="hanging-indent">
    <b>Purpose:</b><br/>
    As Rear Gearbox Project Engineer on Bruin Racing Baja, I'm responsible for the rear gearbox and the rear <Link href="baja/u-joints">U-Joints/halfshafts</Link>.
    The rear gearbox takes in power from the transmission, and after a static reduction, distributes power to the rear wheels and the driveshaft up to the front.
</p>

<ul style="margin-top: 0">
    <b>Actions:</b>
    <li>Created a new gear layout which makes room for <Link href="baja/u-joints">U-Joints</Link> while avoiding any interferences</li>
    <li>Re-modeled the gearbox from scratch in SolidWorks to be parametric and easy to edit</li>
    <li>Reduced weight by decreasing the housing wall thickness from 0.25" to 0.125", and added ribs to prevent
        deflection from the thinner walls</li>
    <li>Performed FEA on the housing to ensure it won't fail during the 3 different max load cases</li>
    <li>Developed a new, more accurate system for sizing bearings based on a calculator I made</li>
    <li>Made a shaft bending and torsion calculator to optimize shaft dimensions for minimal weight</li>
    <li>CAM with Autodesk Fusion to CNC mill the housing</li>
    <li>Manual machining with lathes, mills, and more</li>
    <li>Managed new team members along with training up next year's engineers</li>
</ul>

<div>
    <ul style="margin-top: 0">
        <b>Results:</b>
        <li><b>Overall weight reduction of 25.4% across the whole assembly (including <Link href={resolve("/baja/u-joints")}>U-joints</Link>)</b></li>
        <li>Reduced gearbox housing weight by <b>24.5%</b></li>
        <li>Reduced gear/shaft weight by <b>21.4%</b></li>
        <li>Correctly sized bearings to reach the car's lifetime goal while only increasing weight by 0.2lb</li>
        <li>Made maintenance easier with a new gearbox layout that makes room for U-Joints</li>
        <li>Redesigned mating with the transmission to securely bolt together, reducing deflection</li>
        <li>Organized my new rear gearbox CAD to be easy to read and modify, catching errors early and decreasing development time</li>
    </ul>

    {#if is_desktop}
    <!-- <div class="vertical"> -->
    <Image
        image={m.rgb_weight_table}
        max_width=290px
        alt="A table showing the weights of different components"
        caption="Weight comparison between the previous and current car for all the parts I designed"
    />
    <!-- </div> -->
    {/if}
</div>
</div>

<h2>Bearings and Shafts</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        image={m.rgb_input}
        max_width=300px
        alt="A screenshot of a cross-section in SolidWorks"
        caption="Cross section of the input shaft and surrounding assembly"
    />
    <Image
        image={m.rgb_output}
        max_width=300px
        alt="A screenshot of a cross-section in SolidWorks"
        caption="Cross section of the output shaft and surrounding assembly"
    />
</div>
<p>
    One of the first things I noticed when I started sizing the bearings for the gearbox was that the old bearings seemed way too small. The car had been
    slowing down as it was driven more, which made me think that the bearings could be the problem. I asked the old designers how they selected the bearings and
    the process didn't seem nearly rigorous enough, so I remade it all from scratch.
</p>
<p>
    I made a calculator which takes in all gearbox shaft dimensions and balances forces/moments to calculate bearing loads. I then made a
    new calculator which finds dynamic/static loads and rating life (using <Link href={skf_link} external>SKF's method</Link>) for all drivetrain bearings,
    making it easy to check countless combinations of bearings to minimize mass and size while still meeting load requirements
</p>
<p>
    In the end I found new bearings which passed the new, more rigorous, selection criteria. Some of the ball bearings were replaced with cylindrical roller
    bearings for their much higher strength/weight ratio, without any downsides which we cared about. The remaining bearings simply got sized up, which
    should now guarantee the car will reach it's lifetime goal while running as good as new.
</p>

<h2>FEA</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        image={m.rgb_input_fea}
        max_width=300px
        alt="A screenshot FEA results"
        caption="FEA result of the input shaft max load case (units=KSI). Passes 1.5 FOS with 7.5% margin"
    />
    <Image
        image={m.rgb_housing_fea}
        max_width=300px
        alt="A screenshot FEA results"
        caption="FEA result of a housing max load case (units=MPa). Passes 1.5 FOS with 68.2% margin"
    />
</div>
<p>
    I ran FEA on the housing and all 3 shafts for 3 different max load cases. These three load cases were as follows: max torque out the rear, max
    torque to the front, and max braking force. All other load cases are some lower-magnitude combination of those three. I chose not to test max throttle
    while braking because that only happens due to driver error, and our drivers are skilled enough to not do that.
</p>
<p>
    The FEA results were all double-checked with hand-calcs, yielding similar results. This makes me confident that my FEA studies are a good representation
    of the true stresses undergone by the parts.
</p>

<h2>Integration</h2>
<div class={is_desktop ? "" : "vertical"}>
    <Image
        image={m.rgb_layout}
        alt="A screenshot of potential gearbox layouts"
        caption="A couple different potential gearbox layouts in a SolidWorks sketch I made. We ended up going with the pink one because it gave the most
                 space between our U-Joints and our transmission"
    />
    <Image
        image={m.rgb_integration}
        max_width=300px
        alt="A screenshot of the gearbox in the full car"
        caption="The rear gearbox in the full car assembly."
    />
</div>
<p>
    The previous car had a lot of integration problems involving the rear gearbox. The CVs were too close to the transmission and chassis, occasionally
    rubbing and just being hard to maintain. The transmission and gearbox were not designed to bolt together, which made the transmission less efficient
    from deflection. The gearbox tabs were also not welded in straight, making the entire rear powertrain at a slight angle
</p>
<p>
    To fix all of these, I set a goal of making the gearbox as easy to work with as possible. I made a parametric drawing of possible gearbox layouts
    and surrounding components so that I could work with my teammates to find what worked best for everyone. I prioritized organization when I got to
    modeling the gearbox in CAD, so that any time I needed to go back into my old work and fix something, everything would update cleanly. All of
    my preparation helped me successfully avoid the "integration hell" that some say is inevitable.
</p>