(() => {
    const motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let cleanup = () => {};

    function initialize() {
        cleanup();

        const controller = new AbortController();
        const { signal } = controller;

        let blinkTimer;
        let openTimer;

        const surfaces = document.querySelectorAll(
            ".winbook-hero, .spotlight"
        );

        surfaces.forEach((surface) => {
            surface.addEventListener("pointermove", (event) => {
                if (motion.matches) return;

                const bounds = surface.getBoundingClientRect();

                surface.style.setProperty(
                    "--mx",
                    `${event.clientX - bounds.left}px`
                );

                surface.style.setProperty(
                    "--my",
                    `${event.clientY - bounds.top}px`
                );
            }, { signal });

            surface.addEventListener("pointerleave", () => {
                surface.style.setProperty("--mx", "50%");
                surface.style.setProperty("--my", "50%");
            }, { signal });
        });

        const eyes = document.querySelector(".hero-eyes");

        function scheduleBlink() {
            if (!eyes || motion.matches || signal.aborted) return;

            const delay = 4000 + Math.random() * 5000;

            blinkTimer = setTimeout(() => {
                if (!document.hidden && !motion.matches) {
                    eyes.classList.add("is-blinking");

                    openTimer = setTimeout(() => {
                        eyes.classList.remove("is-blinking");
                    }, 140);
                }

                scheduleBlink();
            }, delay);
        }

        scheduleBlink();

        cleanup = () => {
            controller.abort();
            clearTimeout(blinkTimer);
            clearTimeout(openTimer);
            eyes?.classList.remove("is-blinking");
        };

        motion.addEventListener("change", initialize, {
            signal
        });
    }

    if (typeof document$ !== "undefined") {
        document$.subscribe(initialize);
    } else if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );
    } else {
        initialize();
    }
})();
