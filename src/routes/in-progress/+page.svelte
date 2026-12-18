<script lang="ts">
    import Category from "#lib/main/Category.svelte";
    import Item from "#lib/main/Item.svelte";

    import image_1 from "#lib/assets/favicon.svg";
</script>

<style>
    div {
        display: flex;
        flex-wrap: wrap;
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
        <Item title="Rear Gearbox" alt="Rear gearbox thumbnail" image={image_1} link="baja/rear-gearbox"/>
        <Item title="U-Joints and Halfshafts" alt="U-joint thumbnail"  image={image_1} link="baja/u-joints"/>
    </div>
</Category>