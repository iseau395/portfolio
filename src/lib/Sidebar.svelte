<script>
    import Link from "./Link.svelte";

</script>
<style>
    nav {
        display: flex;
        flex-direction: column;
        overflow-y: scroll;

        width: 170px;
        /* height: 100%; */
        border: 0;
        border-right: 1px;
        border-style: solid;
        border-color: rgb(100, 100, 100);

        margin-top: 10px;
        margin-bottom: 10px;

        padding-left: 15px;
        padding-right: 15px;
    }

    span {
        border-width: 0;
        border-bottom: 1px;
        border-style: solid;
        border-color: #6c69d7;

        font-weight: bold;
    }

    ul {
		/* flex-grow: 1; */

        display: flex;
        flex-direction: column;
        gap: 7px;

        list-style-type: none;

        padding: 0;
        margin-top: 5px;
    }
</style>

<nav>
    <span>Choose a Catagory</span>
    <ul>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
        <li><Link href="/" text="AAA" /></li>
    </ul>
</nav>