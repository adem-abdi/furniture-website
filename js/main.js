// Main JavaScript file

document.addEventListener('DOMContentLoaded', () => {
    console.log('Furniture Website Loaded');

    // --- Header Scroll Effect (Added) ---
    const header = document.querySelector('.header');

    const heroBg = document.querySelector('.hero-bg');

    if (heroBg) {
        // Initial Ken Burns Zoom
        heroBg.style.transition = 'transform 10s ease-out';
        heroBg.style.transform = 'scale(1.1)';

        // Let it zoom slightly on load
        setTimeout(() => {
            heroBg.style.transform = 'scale(1.0) translateY(0)';
        }, 100);
    }

    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Subtle Parallax Effect (Overrides Ken Burns transition after first scroll)
            if (heroBg) {
                heroBg.style.transition = 'none';
                let scrollVal = window.scrollY;
                heroBg.style.transform = `translateY(${scrollVal * 0.3}px) scale(1.1)`;
            }
        });
    }

    // --- Mobile Navigation ---
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Change icon
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // --- Product Gallery (Product Page) ---
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.main-image'); // This is the container
    const mainImgTag = mainImage ? mainImage.querySelector('img') : null;

    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function () {
                // Remove active from all
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add active to click
                this.classList.add('active');

                // Get image URL from background-image of thumbnail
                // style.backgroundImage returns 'url("path/to/image.png")'
                const bgImage = this.style.backgroundImage;

                if (bgImage && mainImgTag) {
                    // Extract URL
                    const url = bgImage.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');
                    mainImgTag.src = url;
                }
            });
        });
    }

    // --- Quantity Selector ---
    const qtyInput = document.querySelector('.qty-input');
    const qtyBtns = document.querySelectorAll('.qty-btn');

    if (qtyInput && qtyBtns.length === 2) {
        const [minusBtn, plusBtn] = qtyBtns;

        minusBtn.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val > 1) {
                qtyInput.value = val - 1;
            }
        });

        plusBtn.addEventListener('click', () => {
            let val = parseInt(qtyInput.value);
            if (val < 10) { // Max limit
                qtyInput.value = val + 1;
            }
        });
    }

    // --- Color Selection ---
    const colorSwatches = document.querySelectorAll('.color-swatch');
    if (colorSwatches.length > 0) {
        colorSwatches.forEach(swatch => {
            swatch.addEventListener('click', function () {
                colorSwatches.forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
            });
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve once animated if you only want it to happen once
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly from bottom
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Room Selection Animation ---
    const categoryCards = document.querySelectorAll('.category-card');
    const categoryGrid = document.querySelector('.category-grid');

    if (categoryCards.length > 0 && categoryGrid) {
        categoryCards.forEach(card => {
            const link = card.querySelector('.category-link');
            if (link) {
                link.addEventListener('click', (e) => {
                    const href = link.getAttribute('href');
                    if (href && href !== '#') {
                        e.preventDefault(); // Stop immediate navigation

                        // Start animation
                        categoryGrid.classList.add('animating');
                        card.classList.add('expanding');

                        // Hide other content for focus
                        document.body.style.overflow = 'hidden';

                        // Navigate after animation
                        setTimeout(() => {
                            window.location.href = href;
                        }, 800);
                    }
                });
            }
        });
    }
});
