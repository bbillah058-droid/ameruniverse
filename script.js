/**
 * AMERUNIVERSE — Minimalist Cosmic Interactions
 * Zero dependencies, fast loading, accessible.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Dynamic Copyright Year
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Header Scroll State
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 3. Accessible Mobile Navigation
    const menuToggle = document.getElementById('menu-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    const closeMenu = () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (menuToggle && primaryNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            primaryNav.classList.toggle('open');
            document.body.style.overflow = !isOpen ? 'hidden' : '';
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
                closeMenu();
                menuToggle.focus();
            }
        });
    }

    // 4. Subtle Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('visible'));
    }

    // 5. Minimalist Deep-Space Starfield Canvas
    const canvas = document.getElementById('cosmos-canvas');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (canvas && !prefersReducedMotion) {
        const ctx = canvas.getContext('2d');
        let stars = [];
        let width, height;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            const starCount = Math.min(Math.floor((width * height) / 14000), 90);
            stars = Array.from({ length: starCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.15 + 0.25,
                alpha: Math.random() * 0.55 + 0.15,
                speed: Math.random() * 0.08 + 0.02,
                twinkleDir: Math.random() > 0.5 ? 1 : -1
            }));
        };

        const render = () => {
            ctx.clearRect(0, 0, width, height);
            for (const star of stars) {
                star.y -= star.speed;
                if (star.y < 0) {
                    star.y = height;
                    star.x = Math.random() * width;
                }

                star.alpha += 0.003 * star.twinkleDir;
                if (star.alpha > 0.7 || star.alpha < 0.12) {
                    star.twinkleDir *= -1;
                }

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(220, 230, 255, ${star.alpha})`;
                ctx.fill();
            }
            requestAnimationFrame(render);
        };

        window.addEventListener('resize', resize, { passive: true });
        resize();
        render();
    }
});
