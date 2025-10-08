// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar') && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
}

// Form submission handling
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        
        // Simple validation
        const firstName = formData.get('firstName');
        const email = formData.get('email');
        
        if (!firstName || !email) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Show success message
        alert('Thank you for your booking request! We will contact you within 24 hours to confirm your safari.');
        
        // In a real implementation, you would send this data to your server
        console.log('Booking form submitted:', {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            destination: formData.get('destination'),
            travelers: formData.get('travelers'),
            budget: formData.get('budget'),
            message: formData.get('message')
        });
        
        // Reset form
        this.reset();
    });
}

// Contact form handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        
        if (!name || !email) {
            alert('Please fill in all required fields');
            return;
        }
        
        alert('Thank you for your message! We will get back to you within 24 hours.');
        
        console.log('Contact form submitted:', {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        });
        
        this.reset();
    });
}
