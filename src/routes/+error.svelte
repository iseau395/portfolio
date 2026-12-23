<script lang="ts">
    import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<style>
	div {
		display: block;
		width: fit-content;
		background-color: red;

		padding: 20px;
		padding-top: 5px;

		color: white;
	}

	p {
    	text-indent: 0;
	}

	a {
		color: rgb(225, 225, 225);
	}

	a:hover {
		color: white;
	}
</style>

<div>
	<h1>Error: {page.status}</h1>
	<p>Error Message: {page.error?.message}</p>
	<a href={resolve("/")}>Go back home</a>
</div>