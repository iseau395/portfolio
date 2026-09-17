<script lang="ts">
    import logo_svg from "$lib/assets/hero_logo.svg";
    import Email from "./Email.svelte";
</script>

<style>
    header {
        height: 80px;
        width: 100%;

        padding: 5px;

        border: 0;
        border-bottom: 2px;
        border-style: solid;
        border-color: blue;

        display: flex;
        flex-direction: column;

        box-sizing: border-box
    }

    .headerlayerone {
        display: flex;
        align-items: center;
        justify-content: right;
        gap: 20px;

        height: 70%;
        padding-bottom: 5px;
        padding-left: 20px;
        padding-right: 20px;
    }

    .headerlayertwo {
        display: block;
        height: 100%;

        position: relative;
    }

    a {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
    }

    img {
        height: 100%;
    }
</style>

<header>
    <!-- layer one -->
    <div class="headerlayerone">
        <Email />
        <Email />
        <Email />
    </div>

    <!-- layer two -->
    <div class="headerlayertwo">
        <a href="/"><img src={logo_svg} alt="COLE JARVI"></a>
    </div>
</header>