<script lang="ts">
	import { resolve } from "$app/paths";
	import favicon from "$lib/assets/favicon.svg";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a href={resolve("/")}>root route</a>
<a style="margin-left: 10px;" href={resolve("/random")}>random route</a>

<svelte:boundary>
	{@render children()}

	{#snippet failed()}
		<div>error caught in layout</div>
	{/snippet}
</svelte:boundary>
