<script lang="ts">
    import { goto } from "$app/navigation";
    import { resolve } from "$app/paths";
    import { default as search_data, type PageSearchData } from "./search_data";

    let value = $state("");

    function get_results(search_value: string)
    {
        const search_terms = search_value
            .toLowerCase()
            .split(/(?: )|(?:\p{P})/gu)
            .filter(v => v)

        if (search_terms.length < 1) return [];

        const all_hits = new Array<[number, PageSearchData]>();
        for (const page of search_data)
        {
            
            const title_hits = search_terms
                .map(term => page.title.toLowerCase().includes(term))
                .map(v => Number(v))
                .reduce((a, b) => a+b);

            const keyword_hits = search_terms
                .map(term => page.keywords.map(v => v.includes(term)).includes(true))
                .map(v => Number(v))
                .reduce((a, b) => a+b);

            const hits = title_hits + keyword_hits;

           all_hits.push([hits, page]);
        }

        return all_hits
            .filter(([a, _]) => a != 0)
            .sort(([a, _a], [b, _b]) => b - a)
            .map(([_, p], i) => [i, p] as const)
            .slice(0, 5);
    }

    const results = $derived(get_results(value));
    
    let container: HTMLSpanElement;
    let focused = $state(false);

    function focus_out(ev: FocusEvent)
    {
        if (!container?.contains(ev.relatedTarget as Node))
        {
            focused = false;
        }
    }

    async function submit(ev: SubmitEvent)
    {
        ev.preventDefault();

        const first_result_path = resolve(results[0][1].path);
        await goto(first_result_path);
        value = "";
    }
</script>

<style> 
    span {
        display: block;
        position: relative;

        height: 32px;
        width: 50%;

        border: 1px;
        border-style: solid;
        border-color: rgb(100, 100, 100);
    }

    form {
        width: 100%;
        height: 100%;
    }

    input {
        height: 100%;
        width: 100%;
        padding: 10px;

        box-sizing: border-box;
        border-style: none;

		background-color: #303030;
        color: white;
    }
    
    @container (width < 650px) {
        span {
            display: none;
        }
    }

    ul {
        position: absolute;
        z-index: 100;

        padding: 0;
        margin: 0;
        margin-top: 1px;
        width: 100%;

        background-color: #303030;
    }

    li {
        display: block;

        width: 100%;
        height: fit-content;

        list-style-type: none;

        border-style: solid;
        border-width: 1px;
        border-top-width: 0;
        border-color: #404040;
    }

    a {
        display: block;

        box-sizing: border-box;
        width: 100%;
        padding: 10px;

        color: var(--subtext-color);
        text-decoration: none;
    }
    
    a:hover {
        color: white;
        text-decoration: underline;

        background-color: #505050;
    }
</style>

<span
    bind:this={container}
    onfocusin={() => focused = true}
    onfocusout={focus_out}
>
    <form onsubmit={submit}>
        <input type="text" placeholder="Search" autocomplete="off" bind:value={value} />
    </form>
    {#if results.length > 0 && focused}
    <ul>
        {#each results as [i, result] (i)}
        <li>
            <a href={resolve(result.path)} onclick={() => value = ""}>{result.title}</a>
        </li>
        {/each}
    </ul>
    {/if}
</span>