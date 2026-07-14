document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const siteNav = document.querySelector('.site-nav');
    const navLinks = document.querySelectorAll('.site-nav a');

    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = siteNav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                siteNav.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                siteNav.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const sections = document.querySelectorAll('section[id]');

    const highlightNav = () => {
        const scrollY = window.scrollY + 100;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach((link) => {
                    link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);
    highlightNav();

    const categoryCards = document.querySelectorAll('.category-card');
    const modals = document.querySelectorAll('.portfolio-modal');
    let activeModal = null;

    const openModal = (slug) => {
        const modal = document.getElementById(`category-${slug}`);
        if (!modal) return;

        activeModal = modal;
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        modal.querySelector('.portfolio-modal-close')?.focus();
    };

    const closeModal = () => {
        if (!activeModal) return;

        activeModal.hidden = true;
        activeModal = null;
        document.body.style.overflow = '';
    };

    categoryCards.forEach((card) => {
        card.addEventListener('click', () => {
            openModal(card.dataset.category);
        });
    });

    modals.forEach((modal) => {
        modal.querySelectorAll('[data-close-modal]').forEach((el) => {
            el.addEventListener('click', closeModal);
        });
    });

    const lightbox = document.getElementById('image-lightbox');
    const lightboxImg = lightbox?.querySelector('.image-lightbox-img');
    let lightboxOpen = false;

    const openLightbox = (src, alt) => {
        if (!lightbox || !lightboxImg) return;

        lightboxImg.src = src;
        lightboxImg.alt = alt;

        lightbox.hidden = false;
        lightboxOpen = true;
        lightbox.querySelector('.image-lightbox-close')?.focus();
    };

    const closeLightbox = () => {
        if (!lightbox || !lightboxOpen) return;

        lightbox.hidden = true;
        lightboxOpen = false;
        if (lightboxImg) {
            lightboxImg.src = '';
            lightboxImg.alt = '';
        }
    };

    document.querySelectorAll('.project-image-trigger').forEach((trigger) => {
        trigger.addEventListener('click', (event) => {
            event.stopPropagation();
            openLightbox(
                trigger.dataset.lightboxSrc,
                trigger.querySelector('img')?.alt ?? ''
            );
        });
    });

    lightbox?.querySelectorAll('[data-close-lightbox]').forEach((el) => {
        el.addEventListener('click', closeLightbox);
    });

    const pricingGate = document.getElementById('pricing-gate');
    const pricingBookshelf = document.getElementById('pricing-bookshelf');
    const pricingEnterBtn = document.getElementById('pricing-enter-btn');
    const pricingBackBtn = document.getElementById('pricing-back-btn');
    const pricingBookModal = document.getElementById('pricing-book-modal');
    const pricingBookTitle = document.getElementById('pricing-book-title');
    const pricingBookBody = document.getElementById('pricing-book-body');
    let pricingBookModalOpen = false;
    let lastFocusedBook = null;

    const bookTitles = {
        photocopy: 'Photocopy (Long / Short / A4)',
        bookbinding: 'Bookbinding',
        laminations: 'Laminations',
        apparel: 'Apparel Printing (Sublimation / DTF)',
        mug: 'Mug Printing',
        'id-package': 'Company/School ID with Sling',
        notebook: 'Personalized Notebook',
        plate: 'Personalized Plate No.',
        'rush-id': 'Rush ID',
    };

    const openPricingBookshelf = () => {
        if (!pricingGate || !pricingBookshelf) return;

        pricingGate.hidden = true;
        pricingBookshelf.hidden = false;
        pricingBookshelf.querySelector('.book')?.focus();
    };

    const closePricingBookModal = () => {
        if (!pricingBookModal || !pricingBookModalOpen) return;

        pricingBookModal.hidden = true;
        pricingBookModalOpen = false;
        document.body.style.overflow = '';
        lastFocusedBook?.focus();
    };

    const closePricingBookshelf = () => {
        closePricingBookModal();
        if (!pricingGate || !pricingBookshelf) return;

        pricingBookshelf.hidden = true;
        pricingGate.hidden = false;
        pricingEnterBtn?.focus();
    };

    const openPricingBookModal = (bookId, bookButton) => {
        const template = document.getElementById(`book-${bookId}`);
        if (!pricingBookModal || !template || !pricingBookTitle || !pricingBookBody) return;

        lastFocusedBook = bookButton ?? null;
        pricingBookTitle.textContent = bookTitles[bookId] ?? 'Price List';
        pricingBookBody.innerHTML = '';
        pricingBookBody.appendChild(template.content.cloneNode(true));

        pricingBookModal.hidden = false;
        pricingBookModalOpen = true;
        document.body.style.overflow = 'hidden';
        pricingBookModal.querySelector('.pricing-book-modal-close')?.focus();
    };

    pricingEnterBtn?.addEventListener('click', openPricingBookshelf);
    pricingBackBtn?.addEventListener('click', closePricingBookshelf);

    document.querySelectorAll('.book[data-book]').forEach((book) => {
        book.addEventListener('click', () => {
            openPricingBookModal(book.dataset.book, book);
        });
    });

    pricingBookModal?.querySelectorAll('[data-close-pricing-book]').forEach((el) => {
        el.addEventListener('click', closePricingBookModal);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;

        if (lightboxOpen) {
            closeLightbox();
            return;
        }

        if (pricingBookModalOpen) {
            closePricingBookModal();
            return;
        }

        closeModal();
    });
});
