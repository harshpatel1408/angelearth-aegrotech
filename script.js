document.addEventListener('DOMContentLoaded', function() {

    const header = document.querySelector('.header-main');
    
    // --- 1. Sticky Header ---
    // ======== MODIFIED: Simplified to only add/remove 'scrolled' class ========
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon to 'X'
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close mobile menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                // Reset icon
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // --- 3. Dynamic Fade-in Animations on Scroll ---
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-up, .fade-in-left, .fade-in-right, .zoom-in'
    );

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // --- 4. NEW: Google Sheet Contact Form Handling ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop the default form submission

            // IMPORTANT: Replace this with your Google Apps Script URL
            const scriptURL = 'https://script.google.com/macros/s/AKfycbx0sTzVadd-pzhhmlEqMBC2hcvOJx-cfY45-bL7q2mtp4_uSs_mXTW_4D7rfDFyRxoIdA/exec';
            
            const formData = new FormData(contactForm);
            const submitButton = contactForm.querySelector('button[type="submit"]');

            // Show loading state
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            fetch(scriptURL, { method: 'POST', body: formData })
                .then(response => {
                    if (response.ok) {
                        return response.json(); // Assuming your script returns JSON
                    } else {
                        throw new Error('Network response was not ok.');
                    }
                })
                .then(data => {
                    // Handle success
                    formStatus.textContent = 'Message sent successfully! We will get back to you soon.';
                    formStatus.classList.add('success');
                    contactForm.reset(); // Clear the form
                })
                .catch(error => {
                    // Handle error
                    console.error('Error!', error.message);
                    formStatus.textContent = 'Oops! Something went wrong. Please try again later.';
                    formStatus.classList.add('error');
                })
                .finally(() => {
                    // Reset button
                    submitButton.disabled = false;
                    submitButton.textContent = 'Send Message';
                });
        });
    }

});