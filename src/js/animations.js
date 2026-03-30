/**
 * AGRI VAB — Animations Module
 * Intersection Observer based scroll animations
 */

/**
 * Initialize scroll-reveal animations
 */
export function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after revealing
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animation elements
    const selectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children';
    document.querySelectorAll(selectors).forEach(el => {
        observer.observe(el);
    });
}

/**
 * Animate a counter from 0 to target
 */
export function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/**
 * Initialize counter animations with intersection observer
 */
export function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-counter'), 10);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

/**
 * Smooth parallax effect for hero background
 */
export function initParallax() {
    const heroDecors = document.querySelectorAll('.hero-decor');
    if (heroDecors.length === 0) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        heroDecors.forEach((decor, i) => {
            const speed = 0.3 + (i * 0.1);
            decor.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }, { passive: true });
}
