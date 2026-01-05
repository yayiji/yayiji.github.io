<script>
    import map from '$lib/assets/map.svg';
</script>

<main>
    <div class="map" aria-hidden="true">
        <div class="map-asset">
            <img src={map} alt="" />
            <span class="map-marker-ring"></span>
            <span class="map-marker"></span>
        </div>
    </div>

    <div class="content">
        <p>
            Hi, I'm Yiji Ya. I was previously an Android developer from 2015 to
            2021, but I failed to enjoy that environment. From 2021 to 2023, I
            nearly stopped programming and did nothing until AI came into my life.
            Now, I am vide coding with Svelte 5, and I love it.
        </p>

        <p>
            I'm open to opportunities. Feel free to reach out at <a
                href="mailto:hiyayiji@gmail.com">hiyayiji@gmail.com</a
            >. Check out my <a href="https://github.com/yayiji">code</a>, or follow
            my
            <a href="https://x.com/ya_yiji">thoughts</a>.
        </p>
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
        opacity: 0.3;
    }

    :global(body.theme-light) .map-asset img {
        filter: none;
        opacity: 0.2;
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
        width: 10px;
        height: 10px;
        background: var(--marker-color);
        color: var(--marker-color);
        box-shadow: 0 0 12px currentColor;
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
        margin: 0 0 1.5rem 0;
        /* line-height: 1.5; */
        font-size: 1rem;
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
