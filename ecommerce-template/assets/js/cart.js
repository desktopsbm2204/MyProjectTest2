// Cart Page JavaScript

// Global variables
let cartItems = [];
let subtotal = 0;
let tax = 0;
let shipping = 0;
let discount = 0;
let total = 0;

// Promo codes
const promoCodes = {
    'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
    'WELCOME15': { type: 'percentage', value: 15, description: '15% off for new customers' },
    'FREESHIP': { type: 'fixed', value: 0, description: 'Free shipping', freeShipping: true },
    'SAVE25': { type: 'fixed', value: 25, description: '$25 off orders over $100', minOrder: 100 }
};

let appliedPromoCode = null;

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartDisplay();
    loadRecentlyViewed();
    loadRelatedProducts();
});

// Load cart items from localStorage
function loadCartItems() {
    cartItems = JSON.parse(localStorage.getItem('cozycart')) || [];
    updateCartCount();
}

// Update cart display
function updateCartDisplay() {
    const cartLayout = document.getElementById('cartLayout');
    const emptyCart = document.getElementById('emptyCart');
    const cartCountText = document.getElementById('cartCountText');
    
    if (cartItems.length === 0) {
        cartLayout.style.display = 'none';
        emptyCart.style.display = 'block';
        cartCountText.textContent = '0 items';
        return;
    }
    
    cartLayout.style.display = 'grid';
    emptyCart.style.display = 'none';
    
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCountText.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
    
    renderCartItems();
    calculateTotals();
    updateSummary();
}

// Render cart items
function renderCartItems() {
    const container = document.getElementById('cartItemsList');
    
    const itemsHTML = cartItems.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="item-info">
                <div class="item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>
                        ${item.color ? `Color: ${item.color}` : ''}
                        ${item.color && item.size ? ' | ' : ''}
                        ${item.size ? `Size: ${item.size}` : ''}
                    </p>
                </div>
            </div>
            
            <div class="item-price">
                $${item.price.toFixed(2)}
            </div>
            
            <div class="quantity-controls">
                <button onclick="updateItemQuantity(${index}, -1)">-</button>
                <input type="number" value="${item.quantity}" min="1" max="10" 
                       onchange="setItemQuantity(${index}, this.value)">
                <button onclick="updateItemQuantity(${index}, 1)">+</button>
            </div>
            
            <div class="item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
            
            <button class="remove-item" onclick="removeItem(${index})" title="Remove item">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
    
    container.innerHTML = itemsHTML;
}

// Update item quantity
function updateItemQuantity(index, change) {
    const newQuantity = cartItems[index].quantity + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        cartItems[index].quantity = newQuantity;
        saveCartItems();
        updateCartDisplay();
        animateItemUpdate(index);
    }
}

// Set item quantity directly
function setItemQuantity(index, quantity) {
    const qty = parseInt(quantity);
    
    if (qty >= 1 && qty <= 10) {
        cartItems[index].quantity = qty;
        saveCartItems();
        updateCartDisplay();
        animateItemUpdate(index);
    } else {
        // Reset to previous value
        updateCartDisplay();
    }
}

// Remove item from cart
function removeItem(index) {
    if (confirm('Are you sure you want to remove this item?')) {
        cartItems.splice(index, 1);
        saveCartItems();
        updateCartDisplay();
        showNotification('Item removed from cart', 'info');
    }
}

// Calculate totals
function calculateTotals() {
    subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Calculate tax (8% for example)
    tax = subtotal * 0.08;
    
    // Calculate shipping
    shipping = subtotal >= 75 ? 0 : 9.99;
    
    // Apply discount if promo code is active
    discount = 0;
    if (appliedPromoCode) {
        const promo = promoCodes[appliedPromoCode];
        if (promo) {
            if (promo.minOrder && subtotal < promo.minOrder) {
                // Remove promo if minimum order not met
                appliedPromoCode = null;
                showNotification('Promo code removed - minimum order not met', 'warning');
            } else {
                if (promo.type === 'percentage') {
                    discount = subtotal * (promo.value / 100);
                } else if (promo.type === 'fixed') {
                    discount = promo.value;
                }
                
                if (promo.freeShipping) {
                    shipping = 0;
                }
            }
        }
    }
    
    total = subtotal + tax + shipping - discount;
    if (total < 0) total = 0;
}

// Update summary display
function updateSummary() {
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    const discountLine = document.getElementById('discountLine');
    const discountAmount = document.getElementById('discount');
    
    if (discount > 0) {
        discountLine.style.display = 'flex';
        discountAmount.textContent = `-$${discount.toFixed(2)}`;
    } else {
        discountLine.style.display = 'none';
    }
}

// Apply promo code
function applyPromoCode() {
    const promoInput = document.getElementById('promoInput');
    const code = promoInput.value.trim().toUpperCase();
    
    if (!code) {
        showNotification('Please enter a promo code', 'warning');
        return;
    }
    
    if (appliedPromoCode === code) {
        showNotification('This promo code is already applied', 'info');
        return;
    }
    
    const promo = promoCodes[code];
    if (!promo) {
        showNotification('Invalid promo code', 'error');
        return;
    }
    
    // Check minimum order requirement
    if (promo.minOrder && subtotal < promo.minOrder) {
        showNotification(`Minimum order of $${promo.minOrder} required for this code`, 'warning');
        return;
    }
    
    appliedPromoCode = code;
    promoInput.value = '';
    
    calculateTotals();
    updateSummary();
    
    showNotification(`Promo code applied: ${promo.description}`, 'success');
}

// Save cart items to localStorage
function saveCartItems() {
    localStorage.setItem('cozycart', JSON.stringify(cartItems));
    updateCartCount();
}

// Proceed to checkout
function proceedToCheckout() {
    if (cartItems.length === 0) {
        showNotification('Your cart is empty', 'warning');
        return;
    }
    
    // Store checkout data
    const checkoutData = {
        items: cartItems,
        subtotal: subtotal,
        tax: tax,
        shipping: shipping,
        discount: discount,
        total: total,
        promoCode: appliedPromoCode
    };
    
    localStorage.setItem('checkoutData', JSON.stringify(checkoutData));
    
    // Redirect to checkout
    window.location.href = 'checkout.html';
}

// Animate item update
function animateItemUpdate(index) {
    const cartItem = document.querySelector(`[data-index="${index}"]`);
    if (cartItem) {
        cartItem.classList.add('updated');
        setTimeout(() => {
            cartItem.classList.remove('updated');
        }, 1000);
    }
}

// Load recently viewed products
function loadRecentlyViewed() {
    const container = document.getElementById('recentlyViewed');
    const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    
    if (recentlyViewed.length === 0) {
        container.closest('.recently-viewed').style.display = 'none';
        return;
    }
    
    // Mock product data for recently viewed
    const mockProducts = [
        {
            id: 5,
            name: "Vintage Denim Jacket",
            price: 95.99,
            originalPrice: 125.00,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
            rating: 4.5,
            reviews: 203,
            badge: "Vintage"
        },
        {
            id: 6,
            name: "Leather Crossbody Bag",
            price: 129.99,
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
            rating: 4.9,
            reviews: 145,
            badge: "Premium"
        }
    ];
    
    const productsHTML = mockProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badge">${product.badge}</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">
                    <a href="product.html?id=${product.id}">${product.name}</a>
                </h3>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = productsHTML;
}

// Load related products
function loadRelatedProducts() {
    const container = document.getElementById('relatedProducts');
    
    // Mock related products
    const relatedProducts = [
        {
            id: 7,
            name: "Casual Chino Pants",
            price: 69.99,
            originalPrice: 89.00,
            image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
            rating: 4.4,
            reviews: 98,
            badge: "Sale"
        },
        {
            id: 8,
            name: "Ceramic Vase Collection",
            price: 54.99,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
            rating: 4.7,
            reviews: 67,
            badge: "Handmade"
        },
        {
            id: 9,
            name: "Wireless Earbuds",
            price: 199.99,
            originalPrice: 249.00,
            image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
            rating: 4.8,
            reviews: 312,
            badge: "Tech"
        },
        {
            id: 10,
            name: "Floral Maxi Dress",
            price: 119.99,
            originalPrice: 150.00,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
            rating: 4.6,
            reviews: 189,
            badge: "Trending"
        }
    ];
    
    const productsHTML = relatedProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-badge">${product.badge}</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">
                    <a href="product.html?id=${product.id}">${product.name}</a>
                </h3>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = productsHTML;
}

// Handle promo code input on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const promoInput = document.getElementById('promoInput');
    if (promoInput) {
        promoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }
});

// Clear cart (for testing)
function clearCart() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        cartItems = [];
        appliedPromoCode = null;
        saveCartItems();
        updateCartDisplay();
        showNotification('Cart cleared', 'info');
    }
}