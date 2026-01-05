# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal website built with SvelteKit 2 and Svelte 5. The site features a single-page layout with theme switching capabilities (light/dark mode).

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Sync SvelteKit types
npm run prepare
```

## Architecture

### SvelteKit Setup
- **Framework**: SvelteKit 2.x with Svelte 5.x (using Svelte 5's new runes API)
- **Adapter**: `@sveltejs/adapter-auto` - automatically selects appropriate adapter based on deployment environment
- **Build Tool**: Vite 7.x

### Directory Structure
- `src/routes/` - SvelteKit file-based routing
  - `+layout.svelte` - Root layout with theme management
  - `+page.svelte` - Homepage content
- `src/lib/` - Shared library code and assets
  - `assets/` - SVG assets (favicon, map illustration)
- `src/app.html` - HTML shell template
- `src/app.css` - Global styles and CSS custom properties
- `static/` - Static assets served at root

### Theme System
The application implements a custom theme toggle system:
- Theme state managed in `src/routes/+layout.svelte` using Svelte 5's `$state` rune
- Theme persisted to localStorage and applied via CSS classes on `<body>` element
- Two themes: `theme-light` and `theme-dark`
- CSS custom properties in `src/app.css` define theme-specific colors:
  - `--bg-color`: Background color
  - `--text-color`: Text color
  - `--link-color`: Link color
- Theme toggle triggered by pressing 't' or 'T' key (handled in `+layout.svelte:37-50`)
- Theme initialization happens client-side using `$effect` runes with browser checks

### Svelte 5 Patterns Used
This codebase uses Svelte 5's runes API:
- `$state()` - Reactive state (see theme management)
- `$props()` - Component props (see `+layout.svelte:9`)
- `$effect()` - Side effects with automatic cleanup (see theme persistence and keyboard handler)
- `{@render children()}` - Render prop pattern for layout slots

### Styling Approach
- CSS is component-scoped by default (Svelte's `<style>` blocks)
- Global styles defined in `src/app.css`
- Uses CSS custom properties for theming
- Font stack includes Inter Variable, Lato, and system fonts
- Responsive design with `clamp()` for fluid sizing

## Key Implementation Details

### Theme Toggle Keyboard Handler
The keyboard handler in `+layout.svelte` avoids triggering theme toggle when user is typing in input fields by checking if the target element is editable or an input field.

### Browser-Only Code
Code that accesses browser APIs (localStorage, window, document) is guarded with `if (!browser)` checks using SvelteKit's `$app/environment` module to prevent SSR errors.

### Effect Execution Order
Theme-related `$effect` blocks run in sequence:
1. Apply theme class to body
2. Initialize from localStorage (only once)
3. Persist to localStorage on changes (after initialization)
