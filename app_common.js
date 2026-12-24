const toggle = document.querySelector('.nav-toggler');
const menu = document.querySelector('.nav-links');
menu.id = 'main-menu';
toggle.setAttribute('aria-controls', menu.id);
function setOpen(open) {
    menu.classList.toggle('nav-links--open', open);
    toggle.setAttribute('aria-expanded', String(open));
}
setOpen(false);
toggle.onclick = () => setOpen(toggle.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('nav-links--open')) {
        setOpen(false);
        toggle.focus();
    }
});
document.addEventListener('click', e => {
    if (!e.target.closest('.nav')) setOpen(false);
});

if (/^https?:$/.test(location.protocol) && location.pathname.endsWith('.html')) {
    history.replaceState(null, '', location.pathname.slice(0, -5) + location.search + location.hash);
}
