<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import Video from "#lib/project_page/Video.svelte";

    import * as m from "#lib/assets/combat-robot/index.js"
</script>

<h1>3lb Combat Robot (2025&ndash;26)</h1>
<div>
    <Image
        image={m.fully_assembled}
        alt="A photo of the assembled robot"
        caption="A picture of the fully assembled robot, right before our first match"
        high_priority
    />
    <Image
        image={m.solidworks_assem}
        caption="A screenshot of the full SolidWorks assembly"
        high_priority
    />
</div>
<p>
    During the 2025-26 school year, I built a 3 pound combat robot to compete in the "Mechanical Mayhem" competition run by UCLA's ASME chapter.
    Me and my teammate decided to make a 4 wheel drive vertical "drisk" spinner because of it's high maneuverability and large area of attack.
</p>
<p>
    I used SolidWorks to do most of the CAD modeling and design work, and me and my teammate worked together to manufacture all the parts. Most
    of the robot's parts were 3D printed out of TPU, but we used a lathe to turn the weapon core and some standoffs out of aluminum, and a CNC
    Router to make the UHMW frame rails. A few other parts, like the forks and weapon discs, were ordered from SendCutSend.
</p>

<h2>Chassis</h2>
<div>
    <Image
        image={m.solidworks_transparent}
        max_width=500px
        alt="A screenshot of the SolidWorks assembly"
        caption="The SolidWorks model with some of the chassis made transparent to see inside. It looks like there's a lot of empty space,
                 but it was almost completely full of electronics by the end of assembly"
    />
</div>
<p>
    The whole robot was designed such that the primary structural parts of the robot were the two frame rails and the standoffs in between them, with
    all of the rest of the robot connecting directly to the rails. This meant that a large portion of the weight budget could be spent on just making
    sure the frame rails were as strong as possible, saving weight on the rest of the chassis.
</p>

<h2>Weapon</h2>
<div>
    <Image
        image={m.solidworks_weapon_section}
        alt="A photo of a SolidWorks cross-section"
        caption="A cross-section of the weapon assembly. Black is 3D Printed, the core is aluminum, and the rest is steel."
    />
    <Video
        video={m.first_spin_up}
        max_width=225px
        caption="The first time we spun up the weapon."
    />
</div>
<p>
    The weapon consists of two AR500 steel discs connected together by an aluminum hub. The shaft is a long 1/4&quot; shoulder
    screw functioning of a dead-shaft, with two needle-roller bearing supporting the weapon. Using two discs instead of one greatly increases the chance of
    getting a hit when driving into an opponent, and placing the belt in the middle helps protect it from damage.
</p>

<h2>Results</h2>
<div>
    <Video
        video={m.match_video}
        max_width=600px
        alt="A match video"
        caption="A video of one of our matches. After a couple taps we get a huge hit on our opponent, completely destroying their robot and winning the match."
    />
</div>
<p>
    Overall I am pretty happy with the robot. It was both maneuverable and powerful, and we won three different matches by an under 20 second knockout. Our placement
    wasn't as high as we had hoped after bad soldering sold a couple matches, but for the matches it worked the robot was great. It's time to work on version two!
</p>