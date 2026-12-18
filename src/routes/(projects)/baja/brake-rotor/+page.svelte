<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import Video from "#lib/project_page/Video.svelte";

    import brake_rotor from "#lib/assets/baja/brake_rotor.png?enhanced"
    import brake_rotor_full from "#lib/assets/baja/brake_rotor.png"

    import brake_rotor_fea from "#lib/assets/baja/brake_rotor_fea.png?enhanced"
    import brake_rotor_fea_full from "#lib/assets/baja/brake_rotor_fea.png"

    import brake_rotor_top_study from "#lib/assets/baja/brake_rotor_top_study.png?enhanced"
    import brake_rotor_top_study_full from "#lib/assets/baja/brake_rotor_top_study.png"
</script>

<style>
    div {
        display: flex;
        gap: 20px;
    }
</style>

<h1>Baja SAE Brake Rotor</h1>

<div>
    <Image
        src={brake_rotor}
        src_raw={brake_rotor_full}
        width={1290}
        height={1186}
        max_width=480px
    />
</div>

<p>
    One of my first projects on the team was designing a brake rotor for our car with a factor of safety of 1 so it could be destructively tested.
    We never ended up doing the destructive test for various reasons, but I still learned a lot about FEA and simulation in the process.
</p>

<p>
    I started by running a topology optimization study with SolidWorks to estimate the approximate geometry necessary. I then modeled a rotor which
    resembled the result and added some more weight-cuttting features of my own, like the circular cutouts around the rim. After trying a lot of
    variations of cutouts and testing them with SolidWorks FEA, I settled on the design shown here.
</p>

<div>
    <Image
        src={brake_rotor_top_study}
        src_raw={brake_rotor_top_study_full}
        width={1230}
        height={1192}
        caption="The result of one of many topology optimization studies I ran. I used this as a basis for the rest of the design."
    />
    <Image
        src={brake_rotor_fea}
        src_raw={brake_rotor_fea_full}
        width={1340}
        height={1320}
        caption="The final stress distribution outputed by SolidWorks Simulation."
    />
</div>