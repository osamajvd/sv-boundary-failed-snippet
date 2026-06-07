<script lang="ts">
	import { test } from "../test.remote";
</script>

<div>random route</div>

<svelte:boundary>
	{@const result = await test()}
	<div>{result}</div>

	{#snippet failed(error)}
		<div>error: {error.body.message}</div>
	{/snippet}
</svelte:boundary>
