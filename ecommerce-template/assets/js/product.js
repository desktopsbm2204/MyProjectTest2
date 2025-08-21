// Product Page JavaScript

// Mock product data (extended from shop.js)
const productDatabase = [
    {
        id: 1,
        name: "Cozy Knit Sweater",
        price: 89.99,
        originalPrice: 120.00,
        images: [
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600",
            "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600",
            "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600"
        ],
        rating: 4.8,
        reviews: 124,
        badge: "Sale",
        category: "women",
        colors: ["Coral", "Navy", "Cream"],
        colorCodes: ["#ff6b6b", "#2c5282", "#f7fafc"],
        sizes: ["XS", "S", "M", "L", "XL"],
        description: "Ultra-soft knit sweater perfect for cozy days. Made from premium organic cotton blend.",
        fullDescription: `
            <p>Experience ultimate comfort with our signature Cozy Knit Sweater. Crafted from a luxurious blend of organic cotton and bamboo fiber, this sweater offers unparalleled softness and breathability.</p>
            
            <h4>Key Features:</h4>
            <ul>
                <li>100% organic cotton and bamboo blend</li>
                <li>Relaxed fit with ribbed cuffs and hem</li>
                <li>Machine washable for easy care</li>
                <li>Ethically made in fair trade facilities</li>
                <li>Naturally antimicrobial and hypoallergenic</li>
            </ul>
            
            <h4>Styling Tips:</h4>
            <p>Perfect for layering over tank tops or wearing solo. Pair with jeans for casual elegance or dress it up with a skirt for a cozy-chic look.</p>
        `,
        specifications: {
            "Material": "70% Organic Cotton, 30% Bamboo Fiber",
            "Care Instructions": "Machine wash cold, tumble dry low",
            "Origin": "Ethically made in Portugal",
            "Sustainability": "GOTS certified organic cotton",
            "Fit": "Relaxed fit, true to size"
        },
        inStock: true,
        stockCount: 15
    },
    {
        id: 2,
        name: "Minimalist Watch",
        price: 149.99,
        originalPrice: null,
        images: [
            "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
            "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600"
        ],
        rating: 4.9,
        reviews: 89,
        badge: "New",
        category: "accessories",
        colors: ["Black", "Silver"],
        colorCodes: ["#2d3748", "#e2e8f0"],
        sizes: ["One Size"],
        description: "Elegant timepiece with clean design and premium materials.",
        fullDescription: `
            <p>Our Minimalist Watch embodies timeless elegance with its clean lines and premium construction. Featuring a Swiss quartz movement and sapphire crystal glass.</p>
            
            <h4>Features:</h4>
            <ul>
                <li>Swiss quartz movement for precise timekeeping</li>
                <li>Sapphire crystal glass (scratch-resistant)</li>
                <li>Genuine leather strap with quick-release pins</li>
                <li>Water-resistant up to 50 meters</li>
                <li>2-year international warranty</li>
            </ul>
        `,
        specifications: {
            "Movement": "Swiss Quartz",
            "Case Material": "Stainless Steel",
            "Glass": "Sapphire Crystal",
            "Water Resistance": "50 meters",
            "Strap": "Genuine Leather"
        },
        inStock: true,
        stockCount: 8
    }
    // Add more products as needed
];

// Mock reviews data
const reviewsDatabase = {
    1: [
        {
            id: 1,
            author: "Sarah Johnson",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
            rating: 5,
            date: "2 days ago",
            content: "Absolutely love this sweater! The quality is amazing and it's so soft and comfortable. Perfect for chilly evenings."
        },
        {
            id: 2,
            author: "Emma Davis",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
            rating: 5,
            date: "1 week ago",
            content: "Great quality and fits perfectly. The coral color is beautiful and the material feels premium."
        },
        {
            id: 3,
            author: "Jessica Wilson",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
            rating: 4,
            date: "2 weeks ago",
            content: "Really nice sweater, though I wish it came in more colors. The fit is true to size."
        }
    ]
};

// Global variables
let currentProduct = null;
let selectedColor = null;
let selectedSize = null;
let currentQuantity = 1;
let currentImageIndex = 0;

// Initialize product page
document.addEventListener('DOMContentLoaded', function() {
    const productId = getProductIdFromUrl();
    if (productId) {
        loadProduct(productId);
    } else {
        showProductNotFound();
    }
    
    initializeImageZoom();
    initializeTabs();
});

// Get product ID from URL
function getProductIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id'));
}

// Load product data
function loadProduct(productId) {
    currentProduct = productDatabase.find(p => p.id === productId);
    
    if (!currentProduct) {
        showProductNotFound();
        return;
    }
    
    // Update page title
    document.title = `${currentProduct.name} - CozyCart`;
    
    // Populate product data
    populateProductInfo();
    populateProductGallery();
    populateProductOptions();
    populateBreadcrumb();
    populateProductTabs();
    loadRelatedProducts();
    
    // Initialize AOS
    AOS.init();
}

// Populate product information
function populateProductInfo() {
    document.getElementById('productBadge').textContent = currentProduct.badge;
    document.getElementById('productTitle').textContent = currentProduct.name;
    document.getElementById('productStars').innerHTML = generateStars(currentProduct.rating);
    document.getElementById('ratingText').textContent = currentProduct.rating;
    document.getElementById('reviewsLink').textContent = `(${currentProduct.reviews} reviews)`;
    document.getElementById('currentPrice').textContent = `$${currentProduct.price}`;
    
    const originalPriceEl = document.getElementById('originalPrice');
    const discountEl = document.getElementById('discount');
    
    if (currentProduct.originalPrice) {
        originalPriceEl.textContent = `$${currentProduct.originalPrice}`;
        originalPriceEl.style.display = 'inline';
        
        const discountPercent = Math.round(((currentProduct.originalPrice - currentProduct.price) / currentProduct.originalPrice) * 100);
        discountEl.textContent = `-${discountPercent}%`;
        discountEl.style.display = 'inline';
    } else {
        originalPriceEl.style.display = 'none';
        discountEl.style.display = 'none';
    }
    
    document.getElementById('productDescription').textContent = currentProduct.description;
}

// Populate product gallery
function populateProductGallery() {
    const mainImage = document.getElementById('mainImage');
    const thumbnailsContainer = document.getElementById('thumbnailImages');
    
    // Set main image
    mainImage.src = currentProduct.images[0];
    mainImage.alt = currentProduct.name;
    
    // Create thumbnails
    const thumbnailsHTML = currentProduct.images.map((image, index) => `
        <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeMainImage(${index})">
            <img src="${image}" alt="${currentProduct.name} ${index + 1}">
        </div>
    `).join('');
    
    thumbnailsContainer.innerHTML = thumbnailsHTML;
}

// Populate product options
function populateProductOptions() {
    // Color options
    const colorContainer = document.querySelector('#colorOptions .color-selection');
    const colorOptionsHTML = currentProduct.colors.map((color, index) => `
        <div class="color-option" 
             data-color="${color}" 
             onclick="selectColor('${color}')"
             style="--color: ${currentProduct.colorCodes[index]}"
             title="${color}">
        </div>
    `).join('');
    colorContainer.innerHTML = colorOptionsHTML;
    
    // Size options
    const sizeContainer = document.querySelector('#sizeOptions .size-selection');
    const sizeOptionsHTML = currentProduct.sizes.map(size => `
        <div class="size-option" data-size="${size}" onclick="selectSize('${size}')">
            ${size}
        </div>
    `).join('');
    sizeContainer.innerHTML = sizeOptionsHTML;
    
    // Set default selections
    if (currentProduct.colors.length > 0) {
        selectColor(currentProduct.colors[0]);
    }
    if (currentProduct.sizes.length > 0) {
        selectSize(currentProduct.sizes[0]);
    }
}

// Populate breadcrumb
function populateBreadcrumb() {
    const breadcrumb = document.getElementById('breadcrumbNav');
    const categoryName = currentProduct.category.charAt(0).toUpperCase() + currentProduct.category.slice(1);
    
    breadcrumb.innerHTML = `
        <a href="index.html">Home</a>
        <span class="separator">›</span>
        <a href="shop.html">Shop</a>
        <span class="separator">›</span>
        <a href="shop.html?category=${currentProduct.category}">${categoryName}</a>
        <span class="separator">›</span>
        <span class="current">${currentProduct.name}</span>
    `;
}

// Change main image
function changeMainImage(index) {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    mainImage.src = currentProduct.images[index];
    currentImageIndex = index;
    
    // Update active thumbnail
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbnails[index].classList.add('active');
}

// Select color
function selectColor(color) {
    selectedColor = color;
    
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.querySelector(`[data-color="${color}"]`).classList.add('selected');
}

// Select size
function selectSize(size) {
    selectedSize = size;
    
    document.querySelectorAll('.size-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    document.querySelector(`[data-size="${size}"]`).classList.add('selected');
}

// Update quantity
function updateQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    const newQuantity = parseInt(quantityInput.value) + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        quantityInput.value = newQuantity;
        currentQuantity = newQuantity;
    }
}

// Add product to cart
function addProductToCart() {
    if (!selectedColor || !selectedSize) {
        showNotification('Please select color and size', 'warning');
        return;
    }
    
    const cartItem = {
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        image: currentProduct.images[0],
        color: selectedColor,
        size: selectedSize,
        quantity: currentQuantity
    };
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem('cozycart')) || [];
    
    // Check if item already exists
    const existingItemIndex = cart.findIndex(item => 
        item.id === cartItem.id && 
        item.color === cartItem.color && 
        item.size === cartItem.size
    );
    
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += currentQuantity;
    } else {
        cart.push(cartItem);
    }
    
    // Save to localStorage
    localStorage.setItem('cozycart', JSON.stringify(cart));
    
    // Update cart count
    updateCartCount();
    
    // Show success message
    showNotification('Product added to cart!', 'success');
}

// Toggle wishlist
function toggleWishlist() {
    const wishlistBtn = document.querySelector('.wishlist-btn');
    const icon = wishlistBtn.querySelector('i');
    
    if (icon.classList.contains('fas')) {
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('Removed from wishlist', 'info');
    } else {
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('Added to wishlist!', 'success');
    }
}

// Initialize image zoom
function initializeImageZoom() {
    const mainImage = document.getElementById('mainImage');
    const imageZoom = document.getElementById('imageZoom');
    
    mainImage.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        imageZoom.style.backgroundImage = `url(${this.src})`;
        imageZoom.style.backgroundPosition = `${x}% ${y}%`;
    });
}

// Initialize tabs
function initializeTabs() {
    // Set up tab switching
    window.showTab = function(tabName) {
        // Hide all tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        
        // Remove active class from all buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Show selected tab
        document.getElementById(tabName).classList.add('active');
        event.target.classList.add('active');
        
        // Load tab-specific content
        if (tabName === 'reviews') {
            loadReviews();
        }
    };
}

// Populate product tabs
function populateProductTabs() {
    // Description tab
    document.getElementById('fullDescription').innerHTML = currentProduct.fullDescription;
    
    // Specifications tab
    if (currentProduct.specifications) {
        const specsTable = document.querySelector('.specs-table');
        const specsHTML = Object.entries(currentProduct.specifications).map(([key, value]) => `
            <tr>
                <td>${key}</td>
                <td>${value}</td>
            </tr>
        `).join('');
        specsTable.innerHTML = specsHTML;
    }
    
    // Update overall rating in reviews tab
    document.getElementById('overallRating').textContent = currentProduct.rating;
    document.getElementById('overallStars').innerHTML = generateStars(currentProduct.rating);
    document.getElementById('totalReviews').textContent = `Based on ${currentProduct.reviews} reviews`;
}

// Load reviews
function loadReviews() {
    const reviewsList = document.getElementById('reviewsList');
    const reviews = reviewsDatabase[currentProduct.id] || [];
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p>No reviews yet. Be the first to review this product!</p>';
        return;
    }
    
    const reviewsHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="review-author">
                    <img src="${review.avatar}" alt="${review.author}" class="review-avatar">
                    <div class="author-info">
                        <h4>${review.author}</h4>
                        <span>${review.date}</span>
                    </div>
                </div>
                <div class="review-rating">
                    <div class="stars">${generateStars(review.rating)}</div>
                </div>
            </div>
            <div class="review-content">
                <p>${review.content}</p>
            </div>
        </div>
    `).join('');
    
    reviewsList.innerHTML = reviewsHTML;
}

// Load related products
function loadRelatedProducts() {
    const container = document.getElementById('relatedProducts');
    
    // Get related products (same category, different ID)
    const relatedProducts = productDatabase
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);
    
    const productsHTML = relatedProducts.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.images[0]}" alt="${product.name}">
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

// Show product not found
function showProductNotFound() {
    document.body.innerHTML = `
        <div class="container" style="text-align: center; padding: 100px 20px;">
            <h1>Product Not Found</h1>
            <p>The product you're looking for doesn't exist.</p>
            <a href="shop.html" class="btn btn-primary">Back to Shop</a>
        </div>
    `;
}

// Handle quantity input changes
document.addEventListener('DOMContentLoaded', function() {
    const quantityInput = document.getElementById('quantity');
    if (quantityInput) {
        quantityInput.addEventListener('change', function() {
            const value = parseInt(this.value);
            if (value >= 1 && value <= 10) {
                currentQuantity = value;
            } else {
                this.value = currentQuantity;
            }
        });
    }
});