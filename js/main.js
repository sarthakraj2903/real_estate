/**
 * Anna Shea Real Estate - Main JavaScript
 * Handles navigation, smooth scrolling, and interactive features
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav__link');
    const contactForm = document.getElementById('contact-form');
    const propertySearch = document.getElementById('property-search');
    const backToTopBtn = document.getElementById('back-to-top');

    // Create overlay element for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'nav__overlay';
    document.body.appendChild(overlay);

    // ===================================
    // Mobile Navigation
    // ===================================
    
    /**
     * Toggle mobile navigation menu
     */
    function openMenu() {
        navMenu.classList.add('show');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navMenu.classList.remove('show');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    // Event listeners for mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', openMenu);
    }

    if (navClose) {
        navClose.addEventListener('click', closeMenu);
    }

    overlay.addEventListener('click', closeMenu);

    // Close menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('show')) {
            closeMenu();
        }
    });

    // ===================================
    // Header Scroll Effect
    // ===================================
    
    let lastScrollY = window.scrollY;
    
    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        // Add shadow when scrolled
        if (currentScrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Show/hide back to top button
        if (backToTopBtn) {
            if (currentScrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
        
        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // ===================================
    // Back to Top Button
    // ===================================
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===================================
    // Active Navigation Link
    // ===================================
    
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink, { passive: true });

    // ===================================
    // Smooth Scroll for Anchor Links
    // ===================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===================================
    // Contact Form Handling with Validation
    // ===================================
    
    // Validation patterns
    const validationPatterns = {
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
        name: /^[a-zA-Z\s'-]{2,50}$/
    };
    
    // Validation messages
    const validationMessages = {
        name: 'Please enter a valid name (2-50 characters, letters only)',
        email: 'Please enter a valid email address',
        phone: 'Please enter a valid phone number',
        service: 'Please select a service',
        message: 'Please enter a message (at least 10 characters)'
    };
    
    /**
     * Validate a single form field
     */
    function validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        const formGroup = field.closest('.form__group');
        const isRequired = field.hasAttribute('required');
        
        // Remove existing error messages
        const existingError = formGroup.querySelector('.form__error');
        if (existingError) {
            existingError.remove();
        }
        
        // Reset classes
        formGroup.classList.remove('error', 'success');
        
        // Skip validation if field is empty and not required
        if (!fieldValue && !isRequired) {
            return true;
        }
        
        // Check if required field is empty
        if (!fieldValue && isRequired) {
            showFieldError(formGroup, `This field is required`);
            return false;
        }
        
        // Validate based on field type
        let isValid = true;
        let errorMessage = '';
        
        switch (fieldName) {
            case 'name':
                if (!validationPatterns.name.test(fieldValue)) {
                    isValid = false;
                    errorMessage = validationMessages.name;
                }
                break;
                
            case 'email':
                if (!validationPatterns.email.test(fieldValue)) {
                    isValid = false;
                    errorMessage = validationMessages.email;
                }
                break;
                
            case 'phone':
                if (fieldValue && !validationPatterns.phone.test(fieldValue)) {
                    isValid = false;
                    errorMessage = validationMessages.phone;
                }
                break;
                
            case 'service':
                if (!fieldValue) {
                    isValid = false;
                    errorMessage = validationMessages.service;
                }
                break;
                
            case 'message':
                if (fieldValue.length < 10) {
                    isValid = false;
                    errorMessage = validationMessages.message;
                }
                break;
        }
        
        if (!isValid) {
            showFieldError(formGroup, errorMessage);
            return false;
        }
        
        formGroup.classList.add('success');
        return true;
    }
    
    /**
     * Show error message for a field
     */
    function showFieldError(formGroup, message) {
        formGroup.classList.add('error');
        const errorSpan = document.createElement('span');
        errorSpan.className = 'form__error';
        errorSpan.textContent = message;
        formGroup.appendChild(errorSpan);
    }
    
    /**
     * Validate entire form
     */
    function validateForm(form) {
        const fields = form.querySelectorAll('.form__input, .form__select, .form__textarea');
        let isValid = true;
        
        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    if (contactForm) {
        // Add real-time validation on blur
        const formFields = contactForm.querySelectorAll('.form__input, .form__select, .form__textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                const formGroup = field.closest('.form__group');
                if (formGroup.classList.contains('error')) {
                    validateField(field);
                }
            });
        });
        
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Validate form
            if (!validateForm(contactForm)) {
                showNotification('Please fix the errors in the form.', 'error');
                // Focus first error field
                const firstError = contactForm.querySelector('.form__group.error input, .form__group.error select, .form__group.error textarea');
                if (firstError) {
                    firstError.focus();
                }
                return;
            }
            
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());
            
            // Get the submit button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate form submission (replace with actual API call)
            try {
                await simulateFormSubmission(data);
                
                // Show success message
                showNotification('Thank you! Your message has been sent. We\'ll get back to you soon.', 'success');
                
                // Reset form and clear validation states
                contactForm.reset();
                formFields.forEach(field => {
                    const formGroup = field.closest('.form__group');
                    formGroup.classList.remove('success', 'error');
                    const errorMsg = formGroup.querySelector('.form__error');
                    if (errorMsg) errorMsg.remove();
                });
            } catch (error) {
                showNotification('Oops! Something went wrong. Please try again.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // ===================================
    // Property Search Form Handling
    // ===================================
    
    if (propertySearch) {
        propertySearch.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const searchInput = propertySearch.querySelector('.search-form__input');
            const searchQuery = searchInput.value.trim();
            
            if (searchQuery) {
                // For demo purposes, show notification and scroll to listings
                showNotification(`Searching for properties in "${searchQuery}"...`, 'success');
                
                // Scroll to listings section
                const listingsSection = document.getElementById('listings');
                if (listingsSection) {
                    const headerOffset = header.offsetHeight;
                    const elementPosition = listingsSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.scrollY - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
                
                // In a real implementation, you would:
                // 1. Send search query to your backend/API
                // 2. Filter listings based on the query
                // 3. Update the listings section with results
                console.log('Property search query:', searchQuery);
            } else {
                showNotification('Please enter an address, city, or zip code to search.', 'error');
            }
        });
    }

    /**
     * Simulate form submission (for demo purposes)
     */
    function simulateFormSubmission(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 1500);
        });
    }

    /**
     * Show notification message
     */
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <span class="notification__message">${message}</span>
            <button class="notification__close" aria-label="Close notification">×</button>
        `;

        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            maxWidth: '400px',
            padding: '16px 20px',
            backgroundColor: type === 'success' ? '#48bb78' : '#e53e3e',
            color: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            zIndex: '9999',
            animation: 'slideInUp 0.3s ease'
        });

        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                @keyframes slideInUp {
                    from { transform: translateY(100px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        // Add to DOM
        document.body.appendChild(notification);

        // Close button handler
        const closeBtn = notification.querySelector('.notification__close');
        closeBtn.style.cssText = 'background: none; border: none; color: white; font-size: 24px; cursor: pointer; padding: 0; line-height: 1;';
        closeBtn.addEventListener('click', () => notification.remove());

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // ===================================
    // Favorite Button Functionality
    // ===================================
    
    const favoriteButtons = document.querySelectorAll('.listing-card__favorite');
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const svg = this.querySelector('svg');
            const isFavorited = this.classList.toggle('favorited');
            
            if (isFavorited) {
                svg.style.fill = '#e53e3e';
                svg.style.stroke = '#e53e3e';
                showNotification('Added to favorites!', 'success');
            } else {
                svg.style.fill = 'none';
                svg.style.stroke = 'currentColor';
            }
        });
    });

    // ===================================
    // Listings Carousel
    // ===================================
    
    const listingsCarousel = document.getElementById('listings-carousel');
    const listingsGrid = listingsCarousel?.querySelector('.listings__grid');
    const prevBtn = document.getElementById('listings-prev');
    const nextBtn = document.getElementById('listings-next');
    const dotsContainer = document.getElementById('listings-dots');
    
    if (listingsCarousel && listingsGrid) {
        const cards = listingsGrid.querySelectorAll('.listing-card');
        let currentPage = 0;
        let cardsPerPage = getCardsPerPage();
        let totalPages = Math.ceil(cards.length / cardsPerPage);
        
        // Get cards per page based on screen width
        function getCardsPerPage() {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        }
        
        // Create dots
        function createDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            
            for (let i = 0; i < totalPages; i++) {
                const dot = document.createElement('button');
                dot.className = `listings__dot${i === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', `Go to page ${i + 1}`);
                dot.addEventListener('click', () => goToPage(i));
                dotsContainer.appendChild(dot);
            }
        }
        
        // Update dots
        function updateDots() {
            if (!dotsContainer) return;
            const dots = dotsContainer.querySelectorAll('.listings__dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentPage);
            });
        }
        
        // Show/hide cards based on current page
        function updateCarousel() {
            cards.forEach((card, index) => {
                const startIndex = currentPage * cardsPerPage;
                const endIndex = startIndex + cardsPerPage;
                
                if (index >= startIndex && index < endIndex) {
                    card.style.display = '';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.display = 'none';
                }
            });
            
            updateDots();
            
            // Update button states
            if (prevBtn) prevBtn.disabled = currentPage === 0;
            if (nextBtn) nextBtn.disabled = currentPage === totalPages - 1;
        }
        
        // Navigate to specific page
        function goToPage(page) {
            currentPage = Math.max(0, Math.min(page, totalPages - 1));
            updateCarousel();
        }
        
        // Event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentPage > 0) {
                    currentPage--;
                    updateCarousel();
                }
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentPage < totalPages - 1) {
                    currentPage++;
                    updateCarousel();
                }
            });
        }
        
        // Handle resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                const newCardsPerPage = getCardsPerPage();
                if (newCardsPerPage !== cardsPerPage) {
                    cardsPerPage = newCardsPerPage;
                    totalPages = Math.ceil(cards.length / cardsPerPage);
                    currentPage = Math.min(currentPage, totalPages - 1);
                    createDots();
                    updateCarousel();
                }
            }, 250);
        });
        
        // Initialize
        createDots();
        updateCarousel();
    }

    // ===================================
    // Testimonials Carousel
    // ===================================
    
    const testimonialsCarousel = document.getElementById('testimonials-carousel');
    const testimonialsPrevBtn = document.getElementById('testimonials-prev');
    const testimonialsNextBtn = document.getElementById('testimonials-next');
    const testimonialsDotsContainer = document.getElementById('testimonials-dots');
    
    if (testimonialsCarousel) {
        const testimonialCards = testimonialsCarousel.querySelectorAll('.testimonial-card');
        let currentTestimonial = 0;
        const totalTestimonials = testimonialCards.length;
        let autoplayInterval;
        
        // Create dots
        function createTestimonialDots() {
            if (!testimonialsDotsContainer) return;
            testimonialsDotsContainer.innerHTML = '';
            
            for (let i = 0; i < totalTestimonials; i++) {
                const dot = document.createElement('button');
                dot.className = `testimonials__dot${i === 0 ? ' active' : ''}`;
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                dot.addEventListener('click', () => {
                    goToTestimonial(i);
                    resetAutoplay();
                });
                testimonialsDotsContainer.appendChild(dot);
            }
        }
        
        // Update dots
        function updateTestimonialDots() {
            if (!testimonialsDotsContainer) return;
            const dots = testimonialsDotsContainer.querySelectorAll('.testimonials__dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentTestimonial);
            });
        }
        
        // Show testimonial
        function showTestimonial(index) {
            testimonialCards.forEach((card, i) => {
                card.classList.toggle('active', i === index);
            });
            updateTestimonialDots();
        }
        
        // Navigate to specific testimonial
        function goToTestimonial(index) {
            currentTestimonial = ((index % totalTestimonials) + totalTestimonials) % totalTestimonials;
            showTestimonial(currentTestimonial);
        }
        
        // Next testimonial
        function nextTestimonial() {
            goToTestimonial(currentTestimonial + 1);
        }
        
        // Previous testimonial
        function prevTestimonial() {
            goToTestimonial(currentTestimonial - 1);
        }
        
        // Autoplay
        function startAutoplay() {
            autoplayInterval = setInterval(nextTestimonial, 5000);
        }
        
        function resetAutoplay() {
            clearInterval(autoplayInterval);
            startAutoplay();
        }
        
        // Event listeners
        if (testimonialsPrevBtn) {
            testimonialsPrevBtn.addEventListener('click', () => {
                prevTestimonial();
                resetAutoplay();
            });
        }
        
        if (testimonialsNextBtn) {
            testimonialsNextBtn.addEventListener('click', () => {
                nextTestimonial();
                resetAutoplay();
            });
        }
        
        // Pause autoplay on hover
        testimonialsCarousel.addEventListener('mouseenter', () => {
            clearInterval(autoplayInterval);
        });
        
        testimonialsCarousel.addEventListener('mouseleave', () => {
            startAutoplay();
        });
        
        // Keyboard navigation
        testimonialsCarousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevTestimonial();
                resetAutoplay();
            } else if (e.key === 'ArrowRight') {
                nextTestimonial();
                resetAutoplay();
            }
        });
        
        // Touch support
        let touchStartX = 0;
        let touchEndX = 0;
        
        testimonialsCarousel.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        testimonialsCarousel.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextTestimonial();
                } else {
                    prevTestimonial();
                }
                resetAutoplay();
            }
        }, { passive: true });
        
        // Initialize
        createTestimonialDots();
        showTestimonial(0);
        startAutoplay();
    }

    // ===================================
    // Intersection Observer for Animations
    // ===================================
    
    const animateElements = document.querySelectorAll('.service-card, .listing-card, .testimonial-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // ===================================
    // Lazy Loading Enhancement
    // ===================================
    
    // Add loading="lazy" to all images that don't have it
    document.querySelectorAll('img:not([loading])').forEach(img => {
        img.setAttribute('loading', 'lazy');
    });

    // ===================================
    // Initialize
    // ===================================
    
    // Run initial scroll check
    handleScroll();
    highlightNavLink();
    
    console.log('Anna Shea Real Estate website initialized');
});

// ===================================
// Service Worker Registration (Optional)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to register service worker for PWA support
        // navigator.serviceWorker.register('/sw.js');
    });
}
