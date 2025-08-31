// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // CTA Button click handler
    const ctaButton = document.querySelector('.cta-button');
    
    ctaButton.addEventListener('click', function() {
        // You can customize this action
        alert('Welcome! This is where you would typically redirect to a signup page or show a modal.');
        
        // Example: scroll to contact section instead
        // document.querySelector('#contact').scrollIntoView({
        //     behavior: 'smooth'
        // });
    });
    
    // Simple scroll-to-top functionality (you can add a button for this later)
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Add some basic form validation if you add a contact form later
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    console.log('Landing page loaded successfully!');
});