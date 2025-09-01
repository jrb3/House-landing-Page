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
    
    // CTA Button click handlers
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent.includes('See the Transformation')) {
                // Scroll to transformation section
                document.querySelector('#transformation').scrollIntoView({
                    behavior: 'smooth'
                });
            } else if (this.textContent.includes('Schedule a Consultation')) {
                // Show contact info or prompt to call
                alert('Ready to transform your property? Call The Downsize Lady at (555) 123-4567 or email info@downsizeladady.com to schedule your consultation!');
            } else {
                // Default action - scroll to transformation
                document.querySelector('#transformation').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Gallery image interactions
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach((image, index) => {
        image.addEventListener('click', function() {
            // Create modal overlay
            const modal = createImageModal(this.src, `Transformation Option ${index + 1}`);
            document.body.appendChild(modal);
            
            // Prevent scrolling when modal is open
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Before/After image hover effects
    const beforeAfterImages = document.querySelectorAll('.image-wrapper img');
    
    beforeAfterImages.forEach(img => {
        img.addEventListener('click', function() {
            const isAfter = this.closest('.after');
            const title = isAfter ? '11299 Kindling Drive - After Transformation' : '11299 Kindling Drive - Original';
            const modal = createImageModal(this.src, title);
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Create image modal function
    function createImageModal(imageSrc, title) {
        const modal = document.createElement('div');
        modal.className = 'image-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <span class="modal-close">&times;</span>
                    <h3 class="modal-title">${title}</h3>
                    <img src="${imageSrc}" alt="${title}" class="modal-image">
                </div>
            </div>
        `;
        
        // Add click handler to close modal
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close')) {
                document.body.removeChild(modal);
                document.body.style.overflow = 'auto';
            }
        });
        
        // Add escape key handler
        document.addEventListener('keydown', function escapeHandler(e) {
            if (e.key === 'Escape') {
                if (document.body.contains(modal)) {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                }
                document.removeEventListener('keydown', escapeHandler);
            }
        });
        
        return modal;
    }
    
    // Add modal styles dynamically
    const modalStyles = document.createElement('style');
    modalStyles.textContent = `
        .image-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-content {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            background: white;
            border-radius: 10px;
            padding: 20px;
            text-align: center;
        }
        
        .modal-close {
            position: absolute;
            top: 10px;
            right: 15px;
            font-size: 30px;
            font-weight: bold;
            color: #999;
            cursor: pointer;
            line-height: 1;
        }
        
        .modal-close:hover {
            color: #333;
        }
        
        .modal-title {
            margin-bottom: 15px;
            color: #2c5282;
            font-size: 1.5rem;
        }
        
        .modal-image {
            max-width: 100%;
            max-height: 70vh;
            object-fit: contain;
            border-radius: 8px;
        }
        
        @media (max-width: 768px) {
            .modal-content {
                margin: 20px;
                padding: 15px;
            }
            
            .modal-title {
                font-size: 1.2rem;
            }
        }
    `;
    document.head.appendChild(modalStyles);
    
    // Add scroll animations
    const observeElements = document.querySelectorAll('.transformation, .potential, .contact');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    observeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Email validation function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    console.log('11299 Kindling Drive landing page loaded successfully!');
});