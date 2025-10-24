document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Responsive Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked (useful on mobile)
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // --- 2. Scroll-Triggered Animations ---
    const hiddenElements = document.querySelectorAll('.hidden-scroll');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // When the element enters the viewport
                entry.target.classList.add('visible-scroll');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        // Options for the observer
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the item is visible
    });

    // Start observing all elements with the 'hidden-scroll' class
    hiddenElements.forEach(el => {
        observer.observe(el);
    });

    // --- 3. Email Form Submission Handling ---
    const emailForm = document.getElementById('email-form');
    const formMessage = document.getElementById('form-message');
    const emailInput = document.getElementById('email-input');

    emailForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // In a real application, you would send this data to a server here (fetch/XHR).
        
        const email = emailInput.value;
        
        // Basic Client-Side Validation/Action
        if (email && email.includes('@') && email.includes('.')) {
            // Simulate successful submission
            formMessage.textContent = `Thank you for subscribing, ${email}!`;
            formMessage.style.color = 'green';
            formMessage.classList.remove('hidden-message');
            formMessage.style.opacity = 1;
            emailInput.value = ''; // Clear input

            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.opacity = 0;
            }, 5000);

        } else {
            // Handle error
            formMessage.textContent = 'Please enter a valid email address.';
            formMessage.style.color = 'red';
            formMessage.classList.remove('hidden-message');
            formMessage.style.opacity = 1;
        }
    });

});