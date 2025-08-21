// Contact Page JavaScript

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    initializeFAQs();
    initializeContactForm();
    
    // Initialize AOS
    AOS.init();
});

// Initialize FAQ functionality
function initializeFAQs() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            toggleFAQ(this);
        });
    });
}

// Toggle FAQ item
function toggleFAQ(questionElement) {
    const faqItem = questionElement.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = questionElement.querySelector('i');
    
    // Close other open FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            const otherAnswer = item.querySelector('.faq-answer');
            const otherQuestion = item.querySelector('.faq-question');
            const otherIcon = otherQuestion.querySelector('i');
            
            otherAnswer.classList.remove('active');
            otherQuestion.classList.remove('active');
            otherIcon.style.transform = 'rotate(0deg)';
        }
    });
    
    // Toggle current FAQ
    const isActive = answer.classList.contains('active');
    
    if (isActive) {
        answer.classList.remove('active');
        questionElement.classList.remove('active');
        icon.style.transform = 'rotate(0deg)';
    } else {
        answer.classList.add('active');
        questionElement.classList.add('active');
        icon.style.transform = 'rotate(45deg)';
    }
}

// Initialize contact form
function initializeContactForm() {
    const form = document.querySelector('.contact-form');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    // Add real-time validation
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Message length validation
    if (field.name === 'message' && value && value.length < 10) {
        isValid = false;
        errorMessage = 'Message must be at least 10 characters long';
    }
    
    // Update field appearance
    updateFieldValidation(field, isValid, errorMessage);
    
    return isValid;
}

// Update field validation appearance
function updateFieldValidation(field, isValid, errorMessage) {
    // Remove existing error elements
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Remove error class
    field.classList.remove('error');
    
    if (!isValid) {
        // Add error class
        field.classList.add('error');
        field.style.borderColor = '#ff6b6b';
        
        // Add error message
        if (errorMessage) {
            const errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.textContent = errorMessage;
            errorElement.style.cssText = `
                color: #ff6b6b;
                font-size: 12px;
                margin-top: 5px;
            `;
            field.parentElement.appendChild(errorElement);
        }
    } else {
        field.style.borderColor = '#f0f0f0';
    }
}

// Submit contact form
function submitContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isFormValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isFormValid = false;
        }
    });
    
    if (!isFormValid) {
        showNotification('Please fix the errors above and try again', 'error');
        return;
    }
    
    // Get form data
    const contactData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        orderNumber: formData.get('orderNumber'),
        message: formData.get('message'),
        newsletter: formData.get('newsletter') === 'on',
        timestamp: new Date().toISOString()
    };
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // In a real application, you would send this data to your server
        console.log('Contact form submitted:', contactData);
        
        // Show success message
        showContactSuccess(contactData);
        
        // Reset form
        form.reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Clear any validation errors
        form.querySelectorAll('.field-error').forEach(error => error.remove());
        form.querySelectorAll('input, select, textarea').forEach(field => {
            field.classList.remove('error');
            field.style.borderColor = '#f0f0f0';
        });
        
    }, 2000);
}

// Show contact success message
function showContactSuccess(contactData) {
    const successMessage = `
        <div class="contact-success">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for contacting us, ${contactData.firstName}. We'll get back to you within 24 hours.</p>
            <div class="reference-info">
                <p><strong>Reference ID:</strong> REF-${Date.now().toString().slice(-6)}</p>
                <p><strong>Subject:</strong> ${getSubjectText(contactData.subject)}</p>
            </div>
        </div>
    `;
    
    // Create and show modal
    showModal('Message Sent', successMessage);
    
    // Subscribe to newsletter if opted in
    if (contactData.newsletter) {
        setTimeout(() => {
            showNotification('You have been subscribed to our newsletter!', 'success');
        }, 3000);
    }
}

// Get subject text from value
function getSubjectText(subjectValue) {
    const subjects = {
        'general': 'General Inquiry',
        'order': 'Order Support',
        'product': 'Product Question',
        'shipping': 'Shipping & Returns',
        'partnership': 'Partnership Inquiry',
        'feedback': 'Feedback'
    };
    
    return subjects[subjectValue] || 'General Inquiry';
}

// Show modal dialog
function showModal(title, content) {
    // Remove existing modal
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create modal
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    modalOverlay.innerHTML = `
        <div class="modal-content" style="
            background: white;
            border-radius: 20px;
            padding: 40px;
            max-width: 500px;
            width: 90%;
            text-align: center;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        ">
            <h2 style="margin-bottom: 20px; color: #2c2c2c;">${title}</h2>
            ${content}
            <button onclick="closeModal()" style="
                background: #ff9a8b;
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
                margin-top: 25px;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#f4a59c'" onmouseout="this.style.background='#ff9a8b'">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modalOverlay);
    
    // Animate in
    setTimeout(() => {
        modalOverlay.style.opacity = '1';
        modalOverlay.querySelector('.modal-content').style.transform = 'scale(1)';
    }, 10);
    
    // Close on backdrop click
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// Close modal
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.style.opacity = '0';
        modal.querySelector('.modal-content').style.transform = 'scale(0.9)';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Global function to make it accessible from HTML onclick
window.closeModal = closeModal;

// Add contact success styles
const contactCSS = `
.contact-success {
    text-align: center;
}

.success-icon {
    font-size: 4rem;
    color: #4CAF50;
    margin-bottom: 20px;
}

.contact-success h3 {
    color: #2c2c2c;
    margin-bottom: 15px;
    font-size: 1.5rem;
}

.contact-success p {
    color: #666;
    margin-bottom: 20px;
    line-height: 1.6;
}

.reference-info {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 10px;
    margin-top: 20px;
}

.reference-info p {
    margin-bottom: 8px;
    font-size: 14px;
}

.reference-info strong {
    color: #2c2c2c;
}

.field-error {
    animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
}

input.error,
select.error,
textarea.error {
    border-color: #ff6b6b !important;
    background-color: #fff8f8;
}

.modal-overlay {
    backdrop-filter: blur(5px);
}
`;

// Inject styles
const styleElement = document.createElement('style');
styleElement.textContent = contactCSS;
document.head.appendChild(styleElement);

// Auto-expand textarea
document.addEventListener('DOMContentLoaded', function() {
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        messageTextarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.max(120, this.scrollHeight) + 'px';
        });
    }
});

// Format phone number input
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length <= 10) {
                if (value.length > 6) {
                    value = value.substring(0, 3) + '-' + value.substring(3, 6) + '-' + value.substring(6);
                } else if (value.length > 3) {
                    value = value.substring(0, 3) + '-' + value.substring(3);
                }
            } else {
                value = '+1-' + value.substring(1, 4) + '-' + value.substring(4, 7) + '-' + value.substring(7, 11);
            }
            
            e.target.value = value;
        });
    }
});

// Add live chat simulation
function openLiveChat() {
    showNotification('Live chat would open here in a real application', 'info');
}

// Add to global scope for HTML access
window.openLiveChat = openLiveChat;