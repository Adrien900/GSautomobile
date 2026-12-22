const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightboxImage');
const lightboxClose = document.querySelector('.lightboxClose');
const imageButtons = document.querySelectorAll('.imageButton');

let lastFocusedButton = null;

const closeLightbox = () => {
    if (!lightbox.classList.contains('is-open')) {
        return;
    }

    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightboxOpen');
    lastFocusedButton.focus({ preventScroll: true });
};

imageButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const image = button.querySelector('img');
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lightboxOpen');
        lastFocusedButton = button;
        lightboxClose.focus();
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    // Le bouton de fermeture est le seul élément actif : le focus y reste.
    if (event.key === 'Tab' && lightbox.classList.contains('is-open')) {
        event.preventDefault();
        lightboxClose.focus();
    }

    if (event.key === 'Escape') {
        closeLightbox();
    }
});
