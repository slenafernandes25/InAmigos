/* ========================================
   INAMIGOS FOUNDATION - JAVASCRIPT
   ======================================== */

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');

// ========================================
// SLIDESHOW FUNCTIONALITY
// ========================================

let slideIndex = 1;
let slideTimer;

const showSlide = (n) => {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    slides[slideIndex - 1].style.display = 'block';
    dots[slideIndex - 1].classList.add('active');
};

const nextSlide = () => {
    slideIndex++;
    showSlide(slideIndex);
};

const currentSlide = (n) => {
    clearInterval(slideTimer);
    slideIndex = n;
    showSlide(slideIndex);
    startAutoSlide();
};

const startAutoSlide = () => {
    slideTimer = setInterval(nextSlide, 5000); // Change slide every 5 seconds
};

// Initialize slideshow on page load
document.addEventListener('DOMContentLoaded', () => {
    showSlide(slideIndex);
    startAutoSlide();
});

// Pause slideshow on hover
const slideshowContainer = document.querySelector('.slideshow-container');
if (slideshowContainer) {
    slideshowContainer.addEventListener('mouseenter', () => {
        clearInterval(slideTimer);
    });

    slideshowContainer.addEventListener('mouseleave', () => {
        startAutoSlide();
    });
}

// ========================================
// HAMBURGER MENU TOGGLE
// ========================================

function toggleHamburger() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

hamburger.addEventListener('click', toggleHamburger);

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// ========================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ========================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        if (targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// BACK TO TOP BUTTON
// ========================================

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========================================
// COUNTER ANIMATION FOR STATISTICS
// ========================================

const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    
    const options = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const speed = target / 200; // Adjust speed here
                let current = 0;

                const updateCount = () => {
                    current += speed;
                    if (current < target) {
                        entry.target.textContent = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCount);
                    } else {
                        entry.target.textContent = target + '+';
                    }
                };

                updateCount();
                observer.unobserve(entry.target);
            }
        });
    }, options);

    counters.forEach(counter => observer.observe(counter));
};

document.addEventListener('DOMContentLoaded', animateCounters);

// ========================================
// FORM VALIDATION AND SUBMISSION
// ========================================

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phone === '' || phoneRegex.test(phone);
};

const clearFormErrors = () => {
    document.querySelectorAll('.form-error').forEach(error => {
        error.textContent = '';
    });
};

const displayFormError = (fieldId, message) => {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
    }
};

const validateContactForm = () => {
    clearFormErrors();
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    // Validate Name
    if (name === '') {
        displayFormError('name', 'Name is required');
        isValid = false;
    } else if (name.length < 3) {
        displayFormError('name', 'Name must be at least 3 characters');
        isValid = false;
    }

    // Validate Email
    if (email === '') {
        displayFormError('email', 'Email is required');
        isValid = false;
    } else if (!validateEmail(email)) {
        displayFormError('email', 'Please enter a valid email');
        isValid = false;
    }

    // Validate Phone
    if (!validatePhone(phone)) {
        displayFormError('phone', 'Please enter a valid 10-digit phone number');
        isValid = false;
    }

    // Validate Subject
    if (subject === '') {
        displayFormError('subject', 'Please select a subject');
        isValid = false;
    }

    // Validate Message
    if (message === '') {
        displayFormError('message', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        displayFormError('message', 'Message must be at least 10 characters');
        isValid = false;
    }

    return isValid;
};

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateContactForm()) {
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();

        // Simulate form submission
        console.log('Form submitted:', {
            name,
            email,
            phone,
            subject,
            message
        });

        // Show success message
        const successElement = document.getElementById('formSuccess');
        successElement.textContent = '✓ Thank you! We\'ll get back to you soon.';

        // Reset form
        contactForm.reset();

        // Clear success message after 5 seconds
        setTimeout(() => {
            successElement.textContent = '';
        }, 5000);

        // Scroll to form
        contactForm.scrollIntoView({ behavior: 'smooth' });
    }
});

// ========================================
// NEWSLETTER SUBSCRIPTION
// ========================================

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    const successElement = document.getElementById('newsletterSuccess');

    if (validateEmail(email)) {
        console.log('Newsletter subscription:', { email });
        
        successElement.textContent = '✓ Thank you for subscribing!';
        emailInput.value = '';

        setTimeout(() => {
            successElement.textContent = '';
        }, 5000);
    } else {
        successElement.textContent = 'Please enter a valid email address';
        setTimeout(() => {
            successElement.textContent = '';
        }, 3000);
    }
});

// ========================================
// LEARN MORE BUTTON FUNCTIONALITY
// ========================================

const learnMoreButtons = document.querySelectorAll('.btn-learn-more');

learnMoreButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const projectCard = button.closest('.project-card');
        const projectTitle = projectCard.querySelector('.card-content h3').textContent;
        
        // You can add more functionality here
        console.log('Learn more about:', projectTitle);
        
        // Show alert or modal with more info
        alert(`Learn more about ${projectTitle}. Visit our website for detailed information!`);
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

const observeElements = () => {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observe all project cards, impact cards, and benefit cards
    document.querySelectorAll('.project-card, .impact-card, .benefit-card, .info-card').forEach(element => {
        observer.observe(element);
    });
};

document.addEventListener('DOMContentLoaded', observeElements);

// ========================================
// GALLERY LIGHTBOX (Optional Enhancement)
// ========================================

const setupGallery = () => {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const src = img.src;
            const alt = img.alt;

            console.log('Gallery item clicked:', alt);
            // You can implement a lightbox modal here
        });
    });
};

document.addEventListener('DOMContentLoaded', setupGallery);

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================

const highlightNavLink = () => {
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
};

document.addEventListener('DOMContentLoaded', highlightNavLink);

// ========================================
// DYNAMIC YEAR IN FOOTER (Optional)
// ========================================

const updateFooterYear = () => {
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p:first-child');
    if (footerText && currentYear !== 2026) {
        footerText.textContent = `© ${currentYear} InAmigos Foundation | Uniting Minds For Change`;
    }
};

document.addEventListener('DOMContentLoaded', updateFooterYear);

// ========================================
// PERFORMANCE: LAZY LOAD IMAGES (Optional)
// ========================================

const lazyLoadImages = () => {
    const images = document.querySelectorAll('img');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
};

document.addEventListener('DOMContentLoaded', lazyLoadImages);

// ========================================
// MOBILE RESPONSIVE FEATURES
// ========================================

const setupResponsiveFeatures = () => {
    // Close nav menu when window is resized above mobile size
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
};

document.addEventListener('DOMContentLoaded', setupResponsiveFeatures);

// ========================================
// KEYBOARD NAVIGATION
// ========================================

document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }

    // Scroll to top with Ctrl/Cmd + Home
    if ((e.ctrlKey || e.metaKey) && e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ========================================
// CONSOLE WELCOME MESSAGE
// ========================================

console.log('%c🌟 Welcome to InAmigos Foundation 🌟', 'font-size: 20px; color: #0a6d92; font-weight: bold;');
console.log('%cUniting Minds For Change', 'font-size: 14px; color: #f39c12; font-style: italic;');
console.log('%cVisit: https://inamigosfoundation.org.in/', 'font-size: 12px; color: #666;');

// ========================================
// PREFETCH EXTERNAL RESOURCES (Performance)
// ========================================

const prefetchResources = () => {
    const link = document.createElement('link');
    link.rel = 'dns-prefetch';
    link.href = 'https://cdnjs.cloudflare.com';
    document.head.appendChild(link);
};

document.addEventListener('DOMContentLoaded', prefetchResources);
