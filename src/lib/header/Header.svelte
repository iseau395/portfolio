<script lang="ts">
    import logo_svg from "#lib/assets/hero_logo.svg";
    import Link from "#lib/Link.svelte";
    import { resolve } from "$app/paths";
    import Cart from "./CartLink.svelte";
    import Email from "./Email.svelte";
    import Search from "./Search.svelte";
</script>

<style>
    header {
        height: 80px;
        width: 100%;

        padding: 7px;
        gap: 7px;

        border: 0;
        border-bottom: 2px;
        border-style: solid;
        border-color: var(--accent-color);

        display: flex;
        flex-direction: column;

        box-sizing: border-box;
    }

    .header-layer-one {
        display: flex;
        align-items: center;
        justify-content: right;
        gap: 20px;

        height: 23px;
        /* padding-bottom: 7px; */
        padding-left: 20px;
        padding-right: 20px;
    }

    .header-layer-two {
        display: flex;
        justify-content: space-between;
        align-items: center;

        height: 34px;

        padding-right: 20px;

        container-type: inline-size;
    }

    a {
        /* position: absolute;
        top: 0;
        left: 0; */
        height: 100%;
    }

    img {
        height: 100%;
    }
</style>

<header>
    <!-- layer one -->
    <div class="header-layer-one">
        <Email />
        <span style="font-size: 8px; color: #666, user-select: none; -webkit-user-select: none;">|</span>
        <Link href="https://www.linkedin.com/in/cole-jarvi/" external hover_underline>LinkedIn</Link>
    </div>

    <!-- layer two -->
    <div class="header-layer-two">
        <!-- Hero Logo -->
        <a href={resolve("")}>
            <img src={logo_svg} alt="COLE JARVI" />
        </a>

        <Search />

        <Cart />
    </div>
</header>