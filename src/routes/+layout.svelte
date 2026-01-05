<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { browser } from '$app/environment';

	let theme = $state('dark');
	let themeInitialized = $state(false);
	// theme = 'light';
	let { children } = $props();

	const toggleTheme = () => {
		theme = theme === 'light' ? 'dark' : 'light';
	};

	$effect(() => {
		if (!browser) return;
		document.body.classList.remove('theme-light', 'theme-dark');
		document.body.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');
	});

	$effect(() => {
		if (!browser || themeInitialized) return;
		const stored = localStorage.getItem('theme');
		if (stored === 'light' || stored === 'dark') {
			theme = stored;
		}
		themeInitialized = true;
	});

	$effect(() => {
		if (!browser || !themeInitialized) return;
		localStorage.setItem('theme', theme);
	});

	$effect(() => {
		if (!browser) return;
		const onKeyDown = (event) => {
			if (event.key !== 't' && event.key !== 'T') return;
			const target = event.target;
			if (
				target instanceof HTMLElement &&
				(target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
			) {
				return;
			}
			toggleTheme();
		};
		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
