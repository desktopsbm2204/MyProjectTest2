// Checkout Page JavaScript

// Global variables
let currentStep = 1;
let checkoutData = {};
let selectedPaymentMethod = 'card';

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutData();
    updateOrderSummary();
    initializeFormValidation();
    setupCardFormatting();
    
    // Initialize AOS
    AOS.init();
});

// Load checkout data from localStorage
function loadCheckoutData() {
    const savedData = localStorage.getItem('checkoutData');
    if (savedData) {
        checkoutData = JSON.parse(savedData);
        populateOrderSummary();
    } else {
        // Redirect to cart if no data
        window.location.href = 'cart.html';
    }
}

// Populate order summary
function populateOrderSummary() {
    if (!checkoutData.items) return;
    
    // Populate sidebar order items
    const orderItemsContainer = document.getElementById('orderItems');
    const itemsHTML = checkoutData.items.map(item => `
        <div class="order-item">
            <div class="item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="item-details">
                <h5>${item.name}</h5>
                <p>${item.color ? `Color: ${item.color}` : ''} ${item.size ? `| Size: ${item.size}` : ''}</p>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');
    
    orderItemsContainer.innerHTML = itemsHTML;
    
    // Update totals
    updateOrderTotals();
}

// Update order totals
function updateOrderTotals() {
    document.getElementById('orderSubtotal').textContent = `$${checkoutData.subtotal.toFixed(2)}`;
    document.getElementById('orderShipping').textContent = `$${checkoutData.shipping.toFixed(2)}`;
    document.getElementById('orderTax').textContent = `$${checkoutData.tax.toFixed(2)}`;
    document.getElementById('orderTotal').textContent = `$${checkoutData.total.toFixed(2)}`;
}

// Update order summary in review step
function updateOrderSummary() {
    if (currentStep === 3) {
        document.getElementById('reviewSubtotal').textContent = `$${checkoutData.subtotal.toFixed(2)}`;
        document.getElementById('reviewShipping').textContent = `$${checkoutData.shipping.toFixed(2)}`;
        document.getElementById('reviewTax').textContent = `$${checkoutData.tax.toFixed(2)}`;
        document.getElementById('reviewTotal').textContent = `$${checkoutData.total.toFixed(2)}`;
        
        // Populate review items
        const reviewItemsContainer = document.getElementById('reviewItems');
        if (checkoutData.items && reviewItemsContainer) {
            const itemsHTML = checkoutData.items.map(item => `
                <div class="review-item">
                    <img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                    <div>
                        <h5>${item.name}</h5>
                        <p>Qty: ${item.quantity} × $${item.price.toFixed(2)} = $${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                </div>
            `).join('');
            reviewItemsContainer.innerHTML = itemsHTML;
        }
    }
}

// Navigate to next step
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < 3) {
            currentStep++;
            updateStepDisplay();
            updateFormNavigation();
            updateOrderSummary();
        }
    }
}

// Navigate to previous step
function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
        updateFormNavigation();
    }
}

// Update step display
function updateStepDisplay() {
    // Update step indicator
    document.querySelectorAll('.step').forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
    
    // Update form steps
    document.querySelectorAll('.form-step').forEach((step, index) => {
        if (index + 1 === currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Update form navigation buttons
function updateFormNavigation() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Previous button
    if (currentStep === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'inline-flex';
    }
    
    // Next/Submit button
    if (currentStep === 3) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

// Validate current step
function validateCurrentStep() {
    const currentFormStep = document.getElementById(`step${currentStep}`);
    const requiredInputs = currentFormStep.querySelectorAll('input[required], select[required]');
    
    let isValid = true;
    
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ff6b6b';
            isValid = false;
        } else {
            input.style.borderColor = '#f0f0f0';
        }
    });
    
    // Additional validation for step 2 (payment)
    if (currentStep === 2 && selectedPaymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
        const expiryDate = document.getElementById('expiryDate').value;
        const cvv = document.getElementById('cvv').value;
        
        if (cardNumber.length < 16) {
            document.getElementById('cardNumber').style.borderColor = '#ff6b6b';
            isValid = false;
        }
        
        if (!expiryDate.match(/^\d{2}\/\d{2}$/)) {
            document.getElementById('expiryDate').style.borderColor = '#ff6b6b';
            isValid = false;
        }
        
        if (cvv.length < 3) {
            document.getElementById('cvv').style.borderColor = '#ff6b6b';
            isValid = false;
        }
    }
    
    if (!isValid) {
        showNotification('Please fill in all required fields correctly', 'error');
    }
    
    return isValid;
}

// Select payment method
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Update tab appearance
    document.querySelectorAll('.payment-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Show/hide payment content
    document.querySelectorAll('.payment-content').forEach(content => {
        content.classList.remove('active');
    });
    
    const selectedContent = document.getElementById(`${method}Payment`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }
}

// Toggle billing address form
function toggleBillingAddress() {
    const checkbox = document.getElementById('sameAsShipping');
    const billingForm = document.getElementById('billingAddressForm');
    
    if (checkbox.checked) {
        billingForm.style.display = 'none';
    } else {
        billingForm.style.display = 'block';
    }
}

// Setup card number formatting
function setupCardFormatting() {
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryDateInput = document.getElementById('expiryDate');
    const cvvInput = document.getElementById('cvv');
    
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            
            if (value.length <= 16) {
                e.target.value = formattedValue;
            }
        });
    }
    
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    }
}

// Initialize form validation
function initializeFormValidation() {
    const form = document.getElementById('checkoutForm');
    const inputs = form.querySelectorAll('input, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(255, 107, 107)') {
                validateField(this);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    if (field.hasAttribute('required') && !value) {
        isValid = false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        isValid = emailRegex.test(value);
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        isValid = phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''));
    }
    
    // Update field appearance
    field.style.borderColor = isValid ? '#f0f0f0' : '#ff6b6b';
    
    return isValid;
}

// Process checkout
function processCheckout(event) {
    event.preventDefault();
    
    if (!validateCurrentStep()) {
        return;
    }
    
    // Check terms agreement
    const agreeTerms = document.getElementById('agreeTerms');
    if (!agreeTerms.checked) {
        showNotification('Please agree to the terms and conditions', 'warning');
        return;
    }
    
    // Simulate payment processing
    showNotification('Processing your order...', 'info');
    
    // Disable submit button
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    setTimeout(() => {
        // Clear cart
        localStorage.removeItem('cozycart');
        localStorage.removeItem('checkoutData');
        
        // Generate order number
        const orderNumber = 'COZ-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        
        // Store order for confirmation page
        const orderData = {
            orderNumber: orderNumber,
            total: checkoutData.total,
            items: checkoutData.items,
            date: new Date().toISOString()
        };
        
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        
        // Redirect to success page (or show success message)
        showOrderSuccess(orderNumber);
        
    }, 2000);
}

// Show order success
function showOrderSuccess(orderNumber) {
    // Create success overlay
    const successOverlay = document.createElement('div');
    successOverlay.style.cssText = `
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
    `;
    
    successOverlay.innerHTML = `
        <div style="
            background: white;
            border-radius: 20px;
            padding: 50px;
            text-align: center;
            max-width: 500px;
            width: 90%;
        ">
            <div style="
                width: 80px;
                height: 80px;
                background: #4CAF50;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 25px;
                color: white;
                font-size: 2rem;
            ">
                <i class="fas fa-check"></i>
            </div>
            <h2 style="color: #2c2c2c; margin-bottom: 15px;">Order Placed Successfully!</h2>
            <p style="color: #666; margin-bottom: 20px;">Your order number is: <strong>${orderNumber}</strong></p>
            <p style="color: #666; margin-bottom: 30px;">You will receive a confirmation email shortly.</p>
            <button onclick="window.location.href='index.html'" style="
                background: #ff9a8b;
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
                margin-right: 15px;
            ">Continue Shopping</button>
            <button onclick="window.location.href='account.html'" style="
                background: #667eea;
                color: white;
                border: none;
                padding: 15px 30px;
                border-radius: 25px;
                font-weight: 600;
                cursor: pointer;
            ">View Orders</button>
        </div>
    `;
    
    document.body.appendChild(successOverlay);
}

// Update shipping cost based on selection
document.addEventListener('DOMContentLoaded', function() {
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    
    shippingOptions.forEach(option => {
        option.addEventListener('change', function() {
            let shippingCost = 0;
            
            switch(this.value) {
                case 'standard':
                    shippingCost = checkoutData.subtotal >= 75 ? 0 : 0;
                    break;
                case 'express':
                    shippingCost = 9.99;
                    break;
                case 'overnight':
                    shippingCost = 24.99;
                    break;
            }
            
            checkoutData.shipping = shippingCost;
            checkoutData.total = checkoutData.subtotal + checkoutData.tax + checkoutData.shipping - (checkoutData.discount || 0);
            
            updateOrderTotals();
        });
    });
});