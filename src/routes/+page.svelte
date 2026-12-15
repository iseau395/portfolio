<script lang="ts">
    import Category from "#lib/main/Category.svelte";
    import Item from "#lib/main/Item.svelte";

    import image_1 from "#lib/assets/favicon.svg"

</script>

<style>
    span {
		display: block;
		position: sticky;
		top: 0;

        border-width: 0;
        border-bottom: 2px;
        border-style: solid;
        border-color: #5956af;
		background-color: #292929;

        /* font-weight: bold; */
    }

    div {
        display: flex;
        flex-wrap: wrap;
        margin-bottom: 5px;
        margin-left: 2px;
    }
</style>


<span>All Projects</span>

<Category title="Bruin Racing Baja SAE">
    <strong>2026&ndash;2027 &mdash; Rear Gearbox Project Engineer</strong>
    <div>
        <Item title="Rear Gearbox" image={image_1} link="baja/rear-gearbox"/>
        <Item title="U-Joints and Halfshafts" image={image_1} link="baja/u-joints"/>
    </div>
    <strong>2025&ndash;2026 &mdash; General Member</strong>
    <div>
        <Item title="One-Way Bearing Test" image={image_1} link="baja/one-ways"/>
        <Item title="Optimized Brake Rotor" image={image_1} link="baja/brake-rotor"/>
    </div>
</Category>
<Category title="Miscellaneous Projects">
    <!-- <strong>Baja</strong> -->
    <div>
        <Item title="G-Motor Model Rocket" image={image_1} link="misc/g-rocket"/>
        <Item title="3lb Combat Robot" image={image_1} link="misc/3lb-combat-robot"/>
        <Item title="Custom-Built PC" image={image_1} link="misc/custom-pc"/>
    </div>
</Category>
<Category title="VRC Competitive Robotics">
    <!-- <strong>Baja</strong> -->
    <div>
        <Item title="24-25 Season" image={image_1} link="v5rc/24-25-season"/>
        <Item title="23-24 Season" image={image_1} link="v5rc/23-24-season"/>
        <Item title="22-23 Season" image={image_1} link="v5rc/22-23-season"/>
        <Item title="21-22 Season" image={image_1} link="v5rc/21-22-season"/>
    </div>
</Category>