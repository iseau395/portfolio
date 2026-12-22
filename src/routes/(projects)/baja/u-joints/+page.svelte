<script lang="ts">
    import Image from "#lib/project_page/Image.svelte";
    import * as m from "#lib/assets/baja-2627/index.js"

    let innerWidth = $state(0);
    let is_desktop = $derived(innerWidth > 700);
</script>

<svelte:window bind:innerWidth />

<h1>Baja SAE U-Joints</h1>

<div>
    <Image
        image={m.u_joint_render}
        max_width=480px
        high_priority
    />
</div>

<div class="box">
<p class="no-indent">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, facilis ad. Pariatur alias perferendis, officiis, dicta esse ab natus perspiciatis veniam, ducimus commodi eaque aperiam eum explicabo nobis debitis officia?
</p>
<ul>
    <li>a</li>
    <li>a</li>
    <li>a</li>
    <li>a</li>
    <li>a</li>
</ul>
</div>

<div class="vertical">
    <Image
        image={m.u_joint_section}
        max_width=700px
    />
    <div>
        <Image
            image={m.u_joint_fea}
            max_width=480px
        />
        <Image
            image={m.u_joint_anim}
            max_width=400px
            unzoomable
        />
    </div>
</div>