<script lang="ts">
    import Category from "#lib/main/Category.svelte";
    import Item from "#lib/main/Item.svelte";

    import thumbnail_rgb from "#lib/assets/baja-2627/rgb_thumbnail.webp"
    import thumbnail_u_joint from "#lib/assets/baja-2627/u_joint_thumbnail.webp"
</script>

<style>
    div {
        display: flex;
        justify-content: left;
        flex-wrap: wrap;
        gap: 16px;

        margin-top: 8px;
        margin-bottom: 5px;
        margin-left: 2px;
    }

    p {
        text-indent: 0;
    }
</style>


<Category title="In Progress" first>
    <p>
        Currently I'm mainly focusing on my big projects for Bruin Racing Baja, but I'm also thinking of making a new 3lb combat robot,
        this time a horrizontal spinner!
    </p>
    <div>
        <Item title="Rear Gearbox" alt="Rear gearbox thumbnail" image={thumbnail_rgb} link="baja/rear-gearbox"/>
        <Item title="U-Joints and Halfshafts" alt="U-joint thumbnail"  image={thumbnail_u_joint} link="baja/u-joints"/>
    </div>
</Category>