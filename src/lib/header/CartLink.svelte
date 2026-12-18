<script>
    import { resolve } from "$app/paths";

</script>
<div>
    <a href={resolve("in-progress")}>
        IN PROGRESS
    </a>
    <span>
        2
    </span>
</div>

<style>
    div {
        display: flex;
        align-items: center;
    }

    a {
        font-size: 16px;
        color: var(--accent-color);

        letter-spacing: -0.5px;
        
        /* font-family: "Jost", sans-serif;
        font-optical-sizing: auto; */
        font-weight: bold;
        /* font-style: normal; */

        text-decoration: none;
    }

    a:hover {
        text-decoration: underline;
    }

    span {
        width: 16px;
        height: 16px;
        border-radius: 8px;

        position: relative;
        top: -10px;
        left: -6px;
        
        background-color: rgb(68, 139, 76);
		font-family: Inter, sans-serif;
        font-weight: normal;
        font-size: 12px;
        color: #DDDDFF;

        display: flex;
        align-items: center;
        justify-content: center;
    }
</style>