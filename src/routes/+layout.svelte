<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { createTheme } from '$lib/theme.svelte.js';

	const { theme } = createTheme();
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
