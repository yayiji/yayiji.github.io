import { browser } from '$app/environment';

export function createTheme() {
	let theme = $state('dark');

	// Load theme from localStorage on mount (runs before other effects)
	$effect.pre(() => {
		if (!browser) return;

		const stored = localStorage.getItem('theme');
		if (stored === 'light' || stored === 'dark') {
			theme = stored;
		}
	});

	// Persist theme to localStorage whenever it changes
	$effect(() => {
		if (!browser) return;
		localStorage.setItem('theme', theme);
	});

	// Update DOM class and setup keyboard listener
	$effect(() => {
		if (!browser) return;

		// Update body class
		document.body.classList.remove('theme-light', 'theme-dark');
		document.body.classList.add(`theme-${theme}`);

		// Setup keyboard shortcut
		const handleKeyDown = (event) => {
			if (event.key !== 't' && event.key !== 'T') return;

			const target = event.target;
			if (
				target instanceof HTMLElement &&
				(target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
			) {
				return;
			}

			theme = theme === 'light' ? 'dark' : 'light';
		};

		window.addEventListener('keydown', handleKeyDown);
		return () => window.removeEventListener('keydown', handleKeyDown);
	});

	return {
		get theme() {
			return theme;
		},
		set theme(value) {
			theme = value;
		}
	};
}
