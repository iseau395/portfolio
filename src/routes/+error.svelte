<script lang="ts">
	import { page } from '$app/state';
</script>

<h1>{page.status}: {page.error?.message}</h1>
<p>Error occured!</p>
<a href="/">Go back home</a>