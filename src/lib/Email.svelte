<script lang="ts">
    import { onMount } from "svelte";

    let email = $state("");

    // save email in js to stop scrapers and spam
    onMount(() => {
        email = "ma"+"il"+"to:" + "c"+"o"+"l"+"e"+"j"+"a"+"r"+"v"+"i"+"1"+"@"+"g"+"m"+"a"+"i"+"l"+"."+"c"+"o"+"m";
    })
</script>

<a href={email} target="_blank" >Email</a>

<style>
    a {
        color: #666;
        font-size: 12px;

        text-decoration: none;
    }

    a:hover {
        text-decoration: underline;
    }
</style>