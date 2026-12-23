<script lang="ts">
    import { resolve } from "$app/paths";
</script>

<style>
    nav {
        display: flex;
        flex-direction: column;
        overflow-y: auto;

        width: 270px;
        /* height: 100%; */
        border: 0;
        border-right: 1px;
        border-style: solid;
        border-color: rgb(110, 110, 110);

        margin-top: 10px;
        margin-bottom: 10px;

        padding-left: 15px;
        padding-right: 15px;
    }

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

    ul {
		/* flex-grow: 1; */

        display: flex;
        flex-direction: column;
        /* gap: 7px; */

        list-style-type: none;

        padding: 0;
        margin-top: 5px;
    }

    li:hover {
        background-color: var(--background-color);
    }
    
    a {
        display: block;
        width: 100%;
        padding-top: 3.5px;
        padding-bottom: 3.5px;

        text-decoration: none;

        color: var(--subtext-color);
        /* font-size: 12px; */
    }

    a:hover {
        text-decoration: underline;
    }

    @container (width < 960px) {
        nav {
            display: none;
        }
    }
</style>

<nav>
    <span>Choose a Project</span>
    <ul>
        <li><a href={resolve("baja/rear-gearbox")}>Baja Rear Gearbox</a></li>
        <li><a href={resolve("baja/u-joints")}>Baja U-Joints and Halfshafts</a></li>
        <li><a href={resolve("baja/one-ways")}>Baja One-Way Bearing Test</a></li>
        <li><a href={resolve("baja/brake-rotor")}>Baja Brake Rotor</a></li>
        <li><a href={resolve("misc/g-rocket")}>G-Motor Model Rocket</a></li>
        <li><a href={resolve("misc/3lb-combat-robot")}>3lb Combat Robot</a></li>
        <!-- <li><a href={resolve("misc/custom-pc")}>Custom-Built PC</a></li> -->
        <!-- <li><a href={resolve("v5rc/24-25-season")}>VRC 24-25 Season</a></li>
        <li><a href={resolve("v5rc/23-24-season")}>VRC 23-24 Season</a></li>
        <li><a href={resolve("v5rc/22-23-season")}>VRC 22-23 Season</a></li>
        <li><a href={resolve("v5rc/21-22-season")}>VRC 21-22 Season</a></li> -->
    </ul>
</nav>