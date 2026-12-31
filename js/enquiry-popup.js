// Shows the enquiry card once per visit, 2.5 s after the page has loaded. It never takes focus or blocks the page.
(() => {
    const popup = document.getElementById('enquiry-popup');
    const key = 'dammam_enquiry_seen';
    if (!popup) return;
    const seen = () => { try { return sessionStorage.getItem(key) !== null; } catch { return false; } };
    if (seen()) return;

    const close = () => { popup.hidden = true; };
    const show = () => {
        if (seen()) return;
        try { sessionStorage.setItem(key, '1'); } catch { /* storage blocked: it may show again */ }
        // Stay above the bottom navigation bar that phones and tablets have
        const bar = document.querySelector('.mobile-bottom-nav');
        const lift = () => popup.style.setProperty('--enquiry-lift', `${bar ? bar.offsetHeight : 0}px`);
        lift();
        window.addEventListener('resize', lift);
        popup.classList.add('is-entering');
        popup.hidden = false;
    };
    const start = () => window.setTimeout(show, 2500);
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });

    // Any button or link in the card closes it; the link itself still opens
    popup.addEventListener('click', (event) => {
        if (event.target.closest('a, button')) window.setTimeout(close);
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !popup.hidden) close();
    });
})();
