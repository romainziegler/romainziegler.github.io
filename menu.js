// Navigation mobile : un bouton natif, sans bibliothèque externe.
document.querySelectorAll('.site-header').forEach(header => {
    const button = header.querySelector('.menu-toggle');
    const nav = header.querySelector('.navigation');
    if (!button || !nav) return;

    const mobile = window.matchMedia('(max-width: 900px)');
    function setOpen(open) {
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    }
    button.addEventListener('click', () => {
        setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', event => {
        if (mobile.matches && event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobile.matches && button.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            button.focus();
        }
    });
    document.addEventListener('click', event => {
        if (mobile.matches && !header.contains(event.target)) setOpen(false);
    });
    mobile.addEventListener('change', () => setOpen(false));
    button.hidden = false;
});

