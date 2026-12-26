<script lang="ts">
    import Category from "#lib/main/Category.svelte";
    import Item from "#lib/main/Item.svelte";
    
    import thumbnail_rgb from "#lib/assets/baja-2627/rgb_thumbnail.webp"
    import thumbnail_u_joint from "#lib/assets/baja-2627/u_joint_thumbnail.webp"
    import thumbnail_one_way from "#lib/assets/baja-2526/one_way_thumbnail.webp"
    import thumbnail_brake_rotor from "#lib/assets/baja-2526/brake_rotor_thumbnail.webp"

    import thumbnail_g_rocket from "#lib/assets/g-rocket/thumbnail.webp"
    import thumbnail_combat_robot from "#lib/assets/combat-robot/thumbnail.webp"
</script>

<style>
    span {
		display: block;
		position: sticky;
		top: 0;

        border-width: 0;
        border-bottom: 2px;
        border-style: solid;
        border-color: var(--accent-color);
		background-color: var(--background-color);

        /* font-weight: bold; */
    }

    div {
        display: flex;
        justify-content: left;
        flex-wrap: wrap;
        gap: 16px;

        margin-top: 8px;
        margin-bottom: 5px;
        margin-left: 2px;
    }
</style>


<span>All Projects</span>

<Category title="Bruin Racing Baja SAE" first>
    <b>2026&ndash;27 &mdash; Rear Gearbox Project Engineer</b>
    <div>
        <Item title="Rear Gearbox" alt="Rear gearbox thumbnail" image={thumbnail_rgb} link="baja/rear-gearbox"/>
        <Item title="U-Joints and Halfshafts" alt="U-joint thumbnail"  image={thumbnail_u_joint} link="baja/u-joints"/>
    </div>
    <b>2025&ndash;26 &mdash; General Member</b>
    <div>
        <Item title="One-Way Bearing Test" alt="One-way bearing thumbnail"  image={thumbnail_one_way} link="baja/one-ways"/>
        <Item title="Optimized Brake Rotor" alt="Brake rotor thumbnail"  image={thumbnail_brake_rotor} link="baja/brake-rotor"/>
    </div>
</Category>
<Category title="Miscellaneous Projects">
    <!-- <b>2025&ndash;26</b> -->
    <div>
        <Item title="G-Motor Model Rocket" alt="Rocket thumbnail"  image={thumbnail_g_rocket} link="misc/g-rocket"/>
        <Item title="3lb Combat Robot" alt="Combat robot thumbnail"  image={thumbnail_combat_robot} link="misc/3lb-combat-robot"/>
    </div>
    <!-- <b>Before 2025</b>
    <div>
        <Item title="Custom-Built PC" alt="PC thumbnail"  image={image_1} link="misc/custom-pc"/>
    </div> -->
</Category>
<!-- <Category title="VRC Competitive Robotics (High School)">
    <div>
        <Item title="24-25 Season" alt="Vex 24-25 thumbnail"  image={image_1} link="v5rc/24-25-season"/>
        <Item title="23-24 Season" alt="Vex 23-24 thumbnail"  image={image_1} link="v5rc/23-24-season"/>
        <Item title="22-23 Season" alt="Vex 22-23 thumbnail"  image={image_1} link="v5rc/22-23-season"/>
        <Item title="21-22 Season" alt="Vex 21-22 thumbnail"  image={image_1} link="v5rc/21-22-season"/>
    </div>
</Category> -->