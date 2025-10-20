// script.js (Optional)

// Functionality to toggle a mobile menu (requires the menu-toggle button in HTML)
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});

// script.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.contact-form');

    form.addEventListener('submit', (e) => {
        // Simple client-side check
        const nameInput = document.getElementById('name').value.trim();
        const emailInput = document.getElementById('email').value.trim();
        
        if (nameInput === "" || emailInput === "") {
            alert('Please fill in all required fields.');
            e.preventDefault(); // Stop form submission
            return;
        }

        // ---
        // For actual submission:
        // 1. e.preventDefault();
        // 2. Use the Fetch API to send data to your backend endpoint (e.g., submit_form.php).
        // 3. Display a success or error message to the user.
        // ---

        // Example to prevent default submission and simulate success (REMOVE FOR PRODUCTION):
        // e.preventDefault();
        // console.log('Form data:', new FormData(form));
        // alert('Thank you for your message! I will get back to you soon.');
    });
});