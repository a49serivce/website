const gallery = document.querySelector('.slideshow-container');
const slides = [...gallery.querySelectorAll('.slide')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timer;
let inView = false;
const slideDelay = 4500;
const arrows = gallery.querySelectorAll('.slideshow-arrow');
const playback = gallery.querySelector('.playback');
let paused = reducedMotion.matches;
let hoveringArrow = false;

function setPaused(value) {
    paused = value;
    const label = paused ? playback.dataset.play : playback.dataset.pause;
    playback.setAttribute('aria-label', label);
    playback.title = label;
    playback.classList.toggle('paused', paused);
    schedule();
}

playback.onclick = () => setPaused(!paused);

function schedule() {
    clearTimeout(timer);
    if (inView && !paused && !hoveringArrow && !document.hidden && !gallery.querySelector('.slideshow-arrow:focus-visible')) {
        timer = setTimeout(() => show(current + 1), slideDelay);
    }
}

function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === current);
        slide.setAttribute('aria-hidden', String(i !== current));
    });
    schedule();
}

gallery.querySelector('.prev').onclick = () => show(current - 1);
gallery.querySelector('.next').onclick = () => show(current + 1);
// Only advance when the photo section is visible.
const visibility = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.35;
    schedule();
}, { threshold: 0.35 });
visibility.observe(gallery);
// The photo covers most of the screen. Pause only over its controls.
arrows.forEach(arrow => {
    arrow.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse') return;
        hoveringArrow = true;
        schedule();
    });
    arrow.addEventListener('pointerleave', event => {
        if (event.pointerType !== 'mouse') return;
        hoveringArrow = false;
        schedule();
    });
});
gallery.onfocusin = schedule;
gallery.onfocusout = () => setTimeout(schedule, 0);
document.addEventListener('visibilitychange', schedule);
reducedMotion.addEventListener('change', event => {
    if (event.matches) setPaused(true);
});
setPaused(paused);
show(0);
