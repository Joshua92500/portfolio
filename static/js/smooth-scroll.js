document.addEventListener("DOMContentLoaded", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerOffset = 95;

    const panelInner = document.querySelector(".reveal-panel-inner");
    const panel = document.querySelector(".reveal-panel");
    const navLinks = document.querySelectorAll("#navCollapse .nav-link");
    const contactLink = document.querySelector('#navCollapse .nav-link[href="#contact"]');

    let lenis = null;
    if (typeof Lenis !== "undefined" && !prefersReducedMotion) {
        lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        const raf = (time) => {
            lenis.raf(time);
            requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
    }

    const scrollToTarget = (target, options) => {
        if (lenis) {
            lenis.scrollTo(target, options);
        } else if (typeof target === "number") {
            window.scrollTo({ top: target, behavior: "smooth" });
        } else {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");
            if (!href || href === "#") return;

            event.preventDefault();

            if (href === "#contact") {
                const bottom = document.documentElement.scrollHeight;
                scrollToTarget(bottom, { duration: 1.4 });
                return;
            }

            const target = document.querySelector(href);
            if (target) scrollToTarget(target, { offset: -headerOffset });
        });
    });

    const updateReveal = (scroll, limit) => {
        if (limit <= 0) return;
        const zone = window.innerHeight;
        const start = Math.max(0, limit - zone);
        const raw = limit > start ? (scroll - start) / (limit - start) : 0;
        const progress = Math.min(1, Math.max(0, raw));

        if (panelInner && !prefersReducedMotion) {
            panelInner.style.opacity = progress;
            panelInner.style.transform = `translateY(${(1 - progress) * 40}px)`;
        }

        if (panel) {
            panel.classList.toggle("is-revealed", progress >= 0.999);
        }

        if (contactLink) {
            if (progress > 0.5) {
                navLinks.forEach((l) => l.classList.remove("active"));
                contactLink.classList.add("active");
            } else if (progress === 0) {
                contactLink.classList.remove("active");
            }
        }
    };

    if (lenis) {
        lenis.on("scroll", ({ scroll, limit }) => updateReveal(scroll, limit));
    } else {
        const onScroll = () => {
            const limit = document.documentElement.scrollHeight - window.innerHeight;
            updateReveal(window.scrollY, limit);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
    }

    const limit = document.documentElement.scrollHeight - window.innerHeight;
    updateReveal(window.scrollY || 0, limit);
});
