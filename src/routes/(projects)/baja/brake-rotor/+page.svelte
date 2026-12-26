<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";

    import * as m from "#lib/assets/baja-2526/index.js";
</script>

<h1>Baja SAE Brake Rotor (2025)</h1>

<div>
    <Image
        image={m.brake_rotor}
        max_width=480px
        alt="Screenshot of the brake rotor"
        high_priority
    />
</div>

<p>
    One of my first projects on the team was designing a brake rotor for our car with a factor of safety of 1 so it could be destructively tested.
    We never ended up doing the destructive test for various reasons, but I still learned a lot about FEA and simulation in the process.
</p>

<p>
    I started by running a topology optimization study with SolidWorks to estimate the approximate geometry necessary. I then modeled a rotor which
    resembled the result and added some more weight-cutting features of my own, like the circular cutouts around the rim. After trying a lot of
    variations of cutouts and testing them with SolidWorks FEA, I settled on the design shown here.
</p>

<div>
    <Image
        image={m.brake_rotor_top_study}
        alt="Topology optimization result"
        caption="The result of one of many topology optimization studies I ran. I used this as a basis for the rest of the design."
    />
    <Image
        image={m.brake_rotor_fea}
        alt="FEA result"
        caption="The final stress distribution outputted by SolidWorks Simulation."
    />
</div>