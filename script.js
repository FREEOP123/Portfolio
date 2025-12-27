// ===============================================
// Portfolio Website JavaScript
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initFormValidation();
    initParallaxEffects();
});

// ===============================================
// Mobile Menu
// ===============================================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuBtn.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ===============================================
// Smooth Scroll
// ===============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });
}

// ===============================================
// Scroll Animations
// ===============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll(
        '.about-container, .portfolio-row, .expertise-card, .testimonial-card, .why-me, .contact-form'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Animated titles observer
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                titleObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    const animatedTitles = document.querySelectorAll('.animated-title');
    animatedTitles.forEach(title => {
        titleObserver.observe(title);
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(to bottom, var(--bg-primary), transparent)';
            header.style.backdropFilter = 'none';
        }

        lastScroll = currentScroll;
    });
}

// ===============================================
// Form Validation
// ===============================================
function initFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const message = document.getElementById('message');

        let isValid = true;

        // Simple validation
        if (!fullname.value.trim()) {
            showError(fullname, 'Please enter your name');
            isValid = false;
        } else {
            removeError(fullname);
        }

        if (!email.value.trim() || !isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email');
            isValid = false;
        } else {
            removeError(email);
        }

        if (!message.value.trim()) {
            showError(message, 'Please enter a message');
            isValid = false;
        } else {
            removeError(message);
        }

        if (isValid) {
            // Success animation
            const btn = form.querySelector('.submit-btn');
            btn.textContent = 'MESSAGE SENT!';
            btn.style.background = '#4CAF50';

            setTimeout(() => {
                form.reset();
                btn.textContent = 'SEND MESSAGE';
                btn.style.background = '';
            }, 3000);
        }
    });
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');

    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'error-message';
        errorEl.style.cssText = 'color: #ff6b6b; font-size: 0.8rem; margin-top: 5px;';
        formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;

    input.style.borderColor = '#ff6b6b';
}

function removeError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');

    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) {
        errorEl.remove();
    }

    input.style.borderColor = '';
}

// ===============================================
// Parallax Effects
// ===============================================
function initParallaxEffects() {
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image-container');

    if (!hero || !heroImage) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;

        if (scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });

    // Mouse move effect on hero
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        const xPos = (clientX / innerWidth - 0.5) * 20;
        const yPos = (clientY / innerHeight - 0.5) * 20;

        heroImage.style.transform = `translate(${xPos}px, ${yPos}px)`;
    });

    hero.addEventListener('mouseleave', () => {
        heroImage.style.transform = 'translate(0, 0)';
    });
}

// ===============================================
// Cursor Effect (Optional Enhancement)
// ===============================================
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border: 2px solid var(--accent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease, opacity 0.3s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    // Scale up on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
        });
    });
}
