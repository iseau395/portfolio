<script lang="ts">
    import Link from "#lib/Link.svelte";
import { onMount } from "svelte";

    let email = $state("");

    // save email in js to stop scrapers and spam
    onMount(() => {
        email = "c"+"o"+"l"+"e"+"j"+"a"+"r"+"v"+"i"+"1"+"@"+"g"+"m"+"a"+"i"+"l"+"."+"com";
    })
</script>

<Link href={"mailto:" + email} external hover_underline>Email</Link>