<script lang="ts">
    let value = $state("");
</script>

<style>
    div {
        
        /* box-sizing: border-box; */
        height: 32px;
        width: 50%;

        border: 1px;
        border-style: solid;
        border-color: rgb(100, 100, 100);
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
        div {
            display: none;
        }
    }
</style>

<div>
    <input type="text" placeholder="Search" bind:value={value} />
</div>