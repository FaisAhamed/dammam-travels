// Menu closing, navbar shrink, back-to-top, footer reveal and footer accordion.
(() => {
    const header = document.getElementById('site-header');
    const top = document.querySelector('.dtt-top');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let waiting = false;

    // Close the collapsed menu once a link is chosen (the Visa Services toggle only opens its list)
    const menu = document.getElementById('mainNav');
    menu?.addEventListener('click', (event) => {
        const link = event.target.closest('a');
        if (link && !link.matches('[data-bs-toggle]') && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
    const onScroll = () => {
        waiting = false;
        const y = window.scrollY;
        // Two thresholds, so the change in navbar height cannot make it flicker
        if (header) header.classList.toggle('is-scrolled', header.classList.contains('is-scrolled') ? y > 8 : y > 48);
        if (top) { top.classList.toggle('is-visible', y > 400); top.tabIndex = y > 400 ? 0 : -1; }
    };
    window.addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    top?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }));

    // From tablet width up the footer columns are always open, so their headings are not controls
    const wide = window.matchMedia('(min-width: 768px)');
    const headings = document.querySelectorAll('.dtt-footer .accordion-button');
    const syncHeadings = () => headings.forEach((button) => {
        const open = document.querySelector(button.dataset.bsTarget).classList.contains('show');
        button.tabIndex = wide.matches ? -1 : 0;
        button.setAttribute('aria-expanded', String(wide.matches || open));
    });
    wide.addEventListener('change', syncHeadings);
    syncHeadings();

    const footer = document.querySelector('.dtt-footer');
    if (!footer || !('IntersectionObserver' in window) || still.matches) return;
    footer.classList.add('dtt-animate');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
    }), { threshold: 0.05 });
    observer.observe(footer);
    footer.querySelectorAll('.dtt-reveal').forEach((column) => observer.observe(column));
})();
