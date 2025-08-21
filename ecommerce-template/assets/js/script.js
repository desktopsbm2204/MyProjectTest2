// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Mock Data
const mockProducts = [
    {
        id: 1,
        name: "Cozy Knit Sweater",
        price: 89.99,
        originalPrice: 120.00,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
        rating: 4.8,
        reviews: 124,
        badge: "Sale",
        category: "women"
    },
    {
        id: 2,
        name: "Minimalist Watch",
        price: 149.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400",
        rating: 4.9,
        reviews: 89,
        badge: "New",
        category: "accessories"
    },
    {
        id: 3,
        name: "Organic Cotton Tee",
        price: 34.99,
        originalPrice: 45.00,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        rating: 4.7,
        reviews: 156,
        badge: "Eco",
        category: "men"
    },
    {
        id: 4,
        name: "Bamboo Dinnerware Set",
        price: 79.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        rating: 4.6,
        reviews: 73,
        badge: "Sustainable",
        category: "home"
    }
];

const mockCategories = [
    { name: "Women's Fashion", slug: "women", count: 150 },
    { name: "Men's Fashion", slug: "men", count: 120 },
    { name: "Home & Living", slug: "home", count: 89 },
    { name: "Accessories", slug: "accessories", count: 95 }
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem('cozycart')) || [];

// DOM Elements
const cartCountElement = document.getElementById('cartCount');
const mobileToggle = document.getElementById('mobileToggle');
const nav = document.getElementById('nav');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    loadFeaturedProducts();
    initializeTestimonialSlider();
    showNewsletterPopup();
    initializeMobileMenu();
});

// Update Cart Count
function updateCartCount() {
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// Load Featured Products
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const productsHTML = mockProducts.map(product => `
        <div class="product-card" data-aos="fade-up" data-aos-delay="${product.id * 100}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge">${product.badge}</div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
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

// Generate Stars
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        starsHTML += '<i class="far fa-star"></i>';
    }
    
    return starsHTML;
}

// Add to Cart
function addToCart(productId) {
    const product = mockProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cozycart', JSON.stringify(cart));
    updateCartCount();
    showAddToCartFeedback();
}

// Show Add to Cart Feedback
function showAddToCartFeedback() {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = 'Product added to cart!';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Testimonial Slider
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialBtns = document.querySelectorAll('.testimonial-btn');

function initializeTestimonialSlider() {
    if (testimonialCards.length === 0) return;
    
    // Auto-rotate testimonials
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
}

function showTestimonial(index) {
    if (!testimonialCards[index]) return;
    
    // Hide all testimonials
    testimonialCards.forEach(card => card.classList.remove('active'));
    testimonialBtns.forEach(btn => btn.classList.remove('active'));
    
    // Show selected testimonial
    testimonialCards[index].classList.add('active');
    if (testimonialBtns[index]) {
        testimonialBtns[index].classList.add('active');
    }
    
    currentTestimonial = index;
}

// Newsletter
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Mock subscription
    showNotification('Thank you for subscribing! Welcome to CozyCart.', 'success');
    event.target.reset();
}

function subscribeNewsletterPopup(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    showNotification('Thank you! Check your email for your 15% discount code.', 'success');
    closeNewsletterPopup();
    event.target.reset();
}

// Newsletter Popup
function showNewsletterPopup() {
    // Check if user has opted out
    if (localStorage.getItem('dontShowNewsletterPopup')) return;
    
    setTimeout(() => {
        const popup = document.getElementById('newsletterPopup');
        if (popup) {
            popup.classList.add('show');
        }
    }, 3000);
}

function closeNewsletterPopup() {
    const popup = document.getElementById('newsletterPopup');
    const dontShowCheckbox = document.getElementById('dontShowAgain');
    
    if (popup) {
        popup.classList.remove('show');
    }
    
    if (dontShowCheckbox && dontShowCheckbox.checked) {
        localStorage.setItem('dontShowNewsletterPopup', 'true');
    }
}

// Search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
    }
}

// Handle search on Enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
});

// Mobile Menu
function initializeMobileMenu() {
    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
                nav.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 25px;
        font-weight: 600;
        z-index: 10000;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196F3'
    };
    
    notification.style.background = colors[type] || colors.info;
    notification.style.color = 'white';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Lazy loading for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// CSS Animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .nav.active {
        display: block;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        padding: 20px;
    }
    
    .nav.active .nav-list {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    
    .mobile-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);