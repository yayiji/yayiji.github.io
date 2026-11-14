<script>
    import "../app.css";
    import map from "$lib/assets/map.svg";
    import favicon from "$lib/assets/favicon.svg";
    import { browser } from "$app/environment";

    let theme = $state("dark");

    // Load theme from localStorage on mount
    $effect.pre(() => {
        if (!browser) return;

        const stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") {
            theme = stored;
        }
    });

    // Persist theme to localStorage whenever it changes
    $effect(() => {
        if (!browser) return;
        localStorage.setItem("theme", theme);
    });

    // Update DOM class and setup keyboard listener
    $effect(() => {
        if (!browser) return;

        // Update body class
        document.body.classList.remove("theme-light", "theme-dark");
        document.body.classList.add(`theme-${theme}`);

        // Setup keyboard shortcut
        const handleKeyDown = (event) => {
            if (event.key !== "t" && event.key !== "T") return;

            const target = event.target;
            if (
                target instanceof HTMLElement &&
                (target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
            ) {
                return;
            }

            theme = theme === "light" ? "dark" : "light";
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    });

    function toggleTheme() {
        theme = theme === "light" ? "dark" : "light";
    }
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<main>
    <div class="map" aria-hidden="true">
        <div class="map-asset">
            <img src={map} alt="" />
            <span class="map-marker-ring"></span>
            <span
                class="map-marker"
                onclick={toggleTheme}
                onkeydown={(e) => e.key === "Enter" && toggleTheme()}
                role="button"
                tabindex="0"
            ></span>
        </div>
    </div>

    <div class="content">
        <p>
            Hi, I'm Yiji Ya (牙奕集), a indie developer living in Guangzhou,
            China.
        </p>

        <p>
            I was previously an Android developer from 2015 to 2021, but didn't
            enjoy it. From 2021 to 2024, I nearly stopped programming and did
            nothing until AI came into my life. Now, I am vide coding with
            Svelte 5, and I love it.
        </p>

        <p>
            Feel free to say <a href="mailto:hiyayiji@gmail.com">hello</a>, or
            follow my
            <a href="https://x.com/ya_yiji">thoughts</a> on X.
        </p>

        <br />

        <section class="projects" aria-labelledby="projects-heading">
            <p id="projects-heading">Projects</p>
            <ul>
                <!-- <li>
                    <a href="https://timelll.com">Timelll</a>, a lightweight
                    note taking app.
                </li> -->
                <li>
                    <a href="https://readlll.com">Readlll</a>, a reading app.
                </li>
                <li>
                    <a href="https://readbert.vercel.app">Readbert</a>, a
                    Dilbert reader.
                </li>
                <li>
                    <a href="https://ulinks.app">Ulinks</a>, a YouTube watch
                    later app.
                </li>
            </ul>
        </section>
    </div>
</main>

<style>
    main {
        width: 100%;
        padding-inline: 2rem;
        padding-top: clamp(2rem, 6vh, 4rem);
        padding-bottom: clamp(3rem, 10vh, 6rem);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        min-height: 100svh;
        gap: clamp(1.5rem, 4vh, 3rem);
    }

    .map {
        position: relative;
        pointer-events: none;
        --marker-color: #2da6ff;
    }

    :global(body.theme-light) .map {
        --marker-color: #0c4a6e;
    }

    .map-asset {
        position: relative;
        width: min(600px, 85vw);
        --marker-x: 81.7%;
        --marker-y: 46.1%;
    }

    .map-asset img {
        width: 100%;
        height: auto;
        display: block;
        opacity: 0.24;
    }

    :global(body.theme-dark) .map-asset img {
        filter: invert(1);
        opacity: 0.5;
    }

    :global(body.theme-light) .map-asset img {
        filter: none;
        opacity: 0.5;
    }

    .map-marker,
    .map-marker-ring {
        position: absolute;
        left: var(--marker-x);
        top: var(--marker-y);
        transform: translate(-50%, -50%);
        border-radius: 50%;
    }

    .map-marker {
        width: 26px;
        height: 26px;
        background: radial-gradient(
            circle,
            var(--marker-color) 0%,
            var(--marker-color) 5px,
            transparent 5px
        );
        color: var(--marker-color);
        box-shadow: 0 0 12px currentColor;
        pointer-events: auto;
        cursor: pointer;
    }

    .map-marker-ring {
        width: 26px;
        height: 26px;
        border: 2px solid var(--marker-color);
        opacity: 0.45;
    }

    .content {
        position: relative;
        max-width: 600px;
        width: min(600px, 100%);
    }

    p {
        margin: 0 0 1rem 0;
    }

    .projects {
        margin: 0 0 1rem 0;
    }

    .projects p {
        margin: 0 0 1rem 0;
        font-weight: 600;
    }

    .projects ul {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .projects li {
        position: relative;
        margin: 0 0 1rem 0;
        padding-left: 1.15em;
    }

    .projects li::before {
        content: "•";
        position: absolute;
        left: 0;
    }

    .projects li:last-child {
        margin-bottom: 0;
    }

    a {
        color: var(--link-color);
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    a:hover {
        opacity: 0.8;
    }
</style>
