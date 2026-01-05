<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { browser } from '$app/environment';

	// let theme = 'dark';
	let theme = 'light';
	let { children } = $props();

	$effect(() => {
		if (!browser) return;
		document.body.classList.remove('theme-light', 'theme-dark');
		document.body.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
