// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        
        // Update active nav button
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => btn.classList.remove('active'));
        
        const activeButton = document.getElementById(`btn-${sectionId}`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
    }
}

// Trigger action alerts for card buttons
function triggerAction(message) {
    // Create a custom notification instead of plain alert
    showNotification(message);
}

// Custom notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 1.2rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Modal functionality
const clubModal = document.getElementById('clubModal');

function openClubModal() {
    clubModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeClubModal() {
    clubModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
    clearModalInput();
}

function submitClub() {
    const emailInput = document.querySelector('.modal-input');
    const email = emailInput.value.trim();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showNotification('Please enter your email address');
        return;
    }
    
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address');
        return;
    }
    
    // Success message
    showNotification(`Welcome to the Story Club, ${email}! Check your inbox.`);
    closeClubModal();
}

function clearModalInput() {
    const emailInput = document.querySelector('.modal-input');
    if (emailInput) {
        emailInput.value = '';
    }
}

// Close modal when clicking outside the modal content
window.onclick = function(event) {
    if (event.target == clubModal) {
        closeClubModal();
    }
}

// Allow Enter key to submit form
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.querySelector('.modal-input');
    if (emailInput) {
        emailInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                submitClub();
            }
        });
    }
});

// Scroll spy for active nav button
window.addEventListener('scroll', function() {
    const sections = ['home', 'books', 'games', 'new-releases', 'about'];
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        const navBtn = document.getElementById(`btn-${sectionId}`);
        
        if (section && navBtn) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                document.querySelectorAll('.nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                navBtn.classList.add('active');
            }
        }
    });
});

// Add some interactivity to cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
});

// Smooth page load animation
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Set initial scroll position
    scrollToSection('home');
});
