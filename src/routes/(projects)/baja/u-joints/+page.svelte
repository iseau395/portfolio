<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import * as m from "#lib/assets/baja-2627/index.js"
    import Link from "#lib/Link.svelte";

    let innerWidth = $state(0);
    // let is_desktop = $derived(innerWidth > 700);
</script>

<svelte:window bind:innerWidth />

<h1>Baja SAE U-Joints and Halfshafts (2026&ndash;27)</h1>

<div>
    <Image
        image={m.u_joint_render}
        max_width=500px
        alt="A render of the U-joint and halfshaft assembly"
        high_priority
    />
</div>

<div class="box">
<p class="hanging-indent">
    <b>Purpose:</b><br/>
    As the <Link href="baja/rear-gearbox">Rear Gearbox</Link> engineer, I'm responsible for the joints and shafts connecting the gearbox to the rear wheels. We previously used CV joints,
    but I led the switch to U-joints for their reduced mass, increased efficiency, and easier maintenance, among other benefits.
</p>

<ul style="margin-top: 0">
    <b>Actions:</b>
    <li>Researched U-Joint behavior to aid design and prove feasibility to team members</li>
    <li>Modeled the joint yokes and halfshafts in <b>SolidWorks</b>; checked strength using <b>SolidWorks FEA</b></li>
    <li>Iterated to reach torque capacity requirements while meeting the 35&deg; bind angle requirement</li>
    <li>Designed aluminum halfshafts with new geometry to replace the steel halfshafts</li>
    <li>Searched manufacturer catalogs for viable U-joint crosses to model the yokes around</li>
    <li>Designed the yokes to be quickly manufacturable in-house using a CNC mill and lathe</li>
</ul>

<ul style="margin-top: 0">
    <b>Results:</b>
    <li>Reduced joint weight by <b>6.5%</b></li>
    <li>Reduced halfshaft weight by <b>21.2%</b></li>
    <li>Joints are now machineable in-house instead of shipped from overseas</li>
    <li>Testing shows the new joints are more power efficient, which will increase the car's top speed</li>
    <li>The new joints will not need to be re-greased or cleaned nearly as much as the old ones</li>
    <li>Opens the door for further improvements next year based on this year's results</li>
</ul>
</div>

<h2>Joint Design</h2>
<div>
    <Image
        image={m.u_joint_anim}
        max_width=300px
        alt="An animation of a U-joint"
    />
    <Image
        image={m.u_joint_velocity}
        max_width=400px
        alt="A graph showing the non-constant velocity nature of U-joints"
    />
</div>
<p>
    We didn't use U-joints before because their output velocity is non-constant, unlike CV joints (CV stands for "constant velocity"). However, two
    U-joints in series with the same angle and offset phases will perfectly cancel out. This means that the wheel velocity
    could still be constant, negating the main downside of U-joints.
</p>
<p>
    The first thing I needed to model the joints was the dimensions of the "cross" (aka "spider") which connects the two "yokes." My team doesn't have
    the resources to manufacture the cross in-house, so I searched for an OEM cross which fit all of our size, weight, and torque requirements, and
    settled on one to design around. I deliberately picked one which is much stronger then necessary because 
</p>

<h2>Halfshafts</h2>
<div>
    <Image
        image={m.u_joint_section}
        max_width=700px
        caption="A cross-section of halfshaft and attached U-Joints in SolidWorks"
    />
</div>
<p>
    The old halfshafts were just a solid steel shaft that ran between the two CV joints. The shaft needs to be able to change length to compensate for the
    suspension moving, and it accomplished that with "plunge" in one of the CVs, so it would slide in and out of the spline on the joint.
</p>
<p>
    To reduce the weight of the halfshafts, I switched the material from steel to 7075 aluminum, which has a much lower weight while still being
    strong. I also increased the outer diameter by a lot and added a large bore, which resulted in a higher polar moment of inertia and thus less mass for
    the same torque capacity. To do the same plunge the old halfshafts did, one of the U-joint yokes could connect into this bore with a spline, allowing
    the shaft to change length.
</p>

<h2>FEA</h2>
<div>
    <Image
        image={m.u_joint_fea}
        max_width=700px
        caption="A screenshot of the U-Joint and halfshaft stress results from SolidWorks FEA. Ignoring spikes at boundary conditions, this passes a 1.5 FOS with 16.8% margin"
    />
</div>
<p>
    I tested the joints and halfshafts all in one large assembly using SolidWorks FEA. I chose this method instead of testing each part individually because
    U-Joints have a lot of weird behavior which is hard to replicate accurately in individual studies
</p>
<p>
    As an example, the torque output from the joint and the bending moment on the halfshaft oscillate with phase, and all four joint yokes are under slightly
    different conditions. Instead of needing to make multiple studies for every part in the assembly, I could just test them all together and ensure that I
    don't miss any integration details.
</p>
<p>
    For the loading conditions, I decided to analyze 80% of max torque with the joints at their "ride height" angle. The joints can reach higher angles, but they should
    never encounter significant torque at those angles because the car is probably in the air. I went with 80% torque because our powertrain is definitely not perfectly
    efficient, and both sides of the car are sharing load the majority of the time.
</p>