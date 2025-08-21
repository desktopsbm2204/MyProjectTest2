// Shop Page JavaScript

// Extended mock products data
const allProducts = [
    {
        id: 1,
        name: "Cozy Knit Sweater",
        price: 89.99,
        originalPrice: 120.00,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
        rating: 4.8,
        reviews: 124,
        badge: "Sale",
        category: "women",
        colors: ["red", "blue", "black"],
        sizes: ["xs", "s", "m", "l", "xl"],
        description: "Ultra-soft knit sweater perfect for cozy days"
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
        category: "accessories",
        colors: ["black", "white"],
        sizes: ["onesize"],
        description: "Elegant timepiece with clean design"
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
        category: "men",
        colors: ["white", "black", "blue"],
        sizes: ["s", "m", "l", "xl", "xxl"],
        description: "Sustainable and comfortable everyday essential"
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
        category: "home",
        colors: ["white"],
        sizes: ["onesize"],
        description: "Eco-friendly dining set for modern homes"
    },
    {
        id: 5,
        name: "Vintage Denim Jacket",
        price: 95.99,
        originalPrice: 125.00,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        rating: 4.5,
        reviews: 203,
        badge: "Vintage",
        category: "women",
        colors: ["blue"],
        sizes: ["xs", "s", "m", "l"],
        description: "Classic denim with modern fit"
    },
    {
        id: 6,
        name: "Leather Crossbody Bag",
        price: 129.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        rating: 4.9,
        reviews: 145,
        badge: "Premium",
        category: "accessories",
        colors: ["black", "brown"],
        sizes: ["onesize"],
        description: "Handcrafted leather bag with vintage charm"
    },
    {
        id: 7,
        name: "Casual Chino Pants",
        price: 69.99,
        originalPrice: 89.00,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
        rating: 4.4,
        reviews: 98,
        badge: "Sale",
        category: "men",
        colors: ["khaki", "navy", "black"],
        sizes: ["s", "m", "l", "xl"],
        description: "Versatile pants for any occasion"
    },
    {
        id: 8,
        name: "Ceramic Vase Collection",
        price: 54.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        rating: 4.7,
        reviews: 67,
        badge: "Handmade",
        category: "home",
        colors: ["white", "cream"],
        sizes: ["small", "medium", "large"],
        description: "Artisan-crafted ceramic vases"
    },
    {
        id: 9,
        name: "Wireless Earbuds",
        price: 199.99,
        originalPrice: 249.00,
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        rating: 4.8,
        reviews: 312,
        badge: "Tech",
        category: "accessories",
        colors: ["white", "black"],
        sizes: ["onesize"],
        description: "Premium sound quality with active noise cancellation"
    },
    {
        id: 10,
        name: "Floral Maxi Dress",
        price: 119.99,
        originalPrice: 150.00,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
        rating: 4.6,
        reviews: 189,
        badge: "Trending",
        category: "women",
        colors: ["floral"],
        sizes: ["xs", "s", "m", "l", "xl"],
        description: "Elegant floral dress perfect for summer"
    },
    {
        id: 11,
        name: "Sneakers",
        price: 139.99,
        originalPrice: null,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
        rating: 4.5,
        reviews: 267,
        badge: "Comfort",
        category: "men",
        colors: ["white", "black", "gray"],
        sizes: ["7", "8", "9", "10", "11", "12"],
        description: "All-day comfort meets street style"
    },
    {
        id: 12,
        name: "Throw Pillow Set",
        price: 49.99,
        originalPrice: 65.00,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        rating: 4.3,
        reviews: 94,
        badge: "Cozy",
        category: "home",
        colors: ["beige", "navy", "coral"],
        sizes: ["standard"],
        description: "Soft decorative pillows for your living space"
    }
];

// Current state
let currentProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 12;
let currentFilters = {
    categories: [],
    priceRange: [0, 500],
    colors: [],
    sizes: [],
    rating: null,
    sortBy: 'featured'
};
let currentView = 'grid';

// Initialize shop page
document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    initializeViewToggle();
    loadProducts();
    updateResultsCount();
    
    // Handle URL parameters
    handleUrlParameters();
});

// Handle URL parameters for filtering
function handleUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Handle category filter from URL
    const category = urlParams.get('category');
    if (category) {
        const categoryCheckbox = document.querySelector(`input[value="${category}"]`);
        if (categoryCheckbox) {
            categoryCheckbox.checked = true;
            if (category !== 'all') {
                currentFilters.categories = [category];
            }
        }
    }
    
    // Handle search query
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.value = searchQuery;
            filterBySearch(searchQuery);
        }
    }
    
    // Apply filters and reload products
    applyFilters();
}

// Initialize filters
function initializeFilters() {
    // Category filters
    const categoryInputs = document.querySelectorAll('input[type="checkbox"][value]');
    categoryInputs.forEach(input => {
        input.addEventListener('change', handleCategoryFilter);
    });
    
    // Price range filters
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    const minPriceDisplay = document.getElementById('minPrice');
    const maxPriceDisplay = document.getElementById('maxPrice');
    
    if (priceMin && priceMax) {
        priceMin.addEventListener('input', function() {
            currentFilters.priceRange[0] = parseInt(this.value);
            minPriceDisplay.textContent = this.value;
            applyFilters();
        });
        
        priceMax.addEventListener('input', function() {
            currentFilters.priceRange[1] = parseInt(this.value);
            maxPriceDisplay.textContent = this.value;
            applyFilters();
        });
    }
    
    // Color filters
    const colorInputs = document.querySelectorAll('.color-option input');
    colorInputs.forEach(input => {
        input.addEventListener('change', handleColorFilter);
    });
    
    // Size filters
    const sizeInputs = document.querySelectorAll('.size-option input');
    sizeInputs.forEach(input => {
        input.addEventListener('change', handleSizeFilter);
    });
    
    // Rating filters
    const ratingInputs = document.querySelectorAll('input[name="rating"]');
    ratingInputs.forEach(input => {
        input.addEventListener('change', handleRatingFilter);
    });
}

// Initialize view toggle
function initializeViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            updateProductsView();
        });
    });
}

// Handle category filter
function handleCategoryFilter(e) {
    const value = e.target.value;
    
    if (value === 'all') {
        if (e.target.checked) {
            currentFilters.categories = [];
            // Uncheck other categories
            document.querySelectorAll('input[type="checkbox"]:not([value="all"])').forEach(cb => {
                cb.checked = false;
            });
        }
    } else {
        // Uncheck "all" if specific category is selected
        const allCheckbox = document.querySelector('input[value="all"]');
        if (allCheckbox) allCheckbox.checked = false;
        
        if (e.target.checked) {
            if (!currentFilters.categories.includes(value)) {
                currentFilters.categories.push(value);
            }
        } else {
            currentFilters.categories = currentFilters.categories.filter(cat => cat !== value);
        }
    }
    
    applyFilters();
}

// Handle color filter
function handleColorFilter(e) {
    const value = e.target.value;
    
    if (e.target.checked) {
        if (!currentFilters.colors.includes(value)) {
            currentFilters.colors.push(value);
        }
    } else {
        currentFilters.colors = currentFilters.colors.filter(color => color !== value);
    }
    
    applyFilters();
}

// Handle size filter
function handleSizeFilter(e) {
    const value = e.target.value;
    
    if (e.target.checked) {
        if (!currentFilters.sizes.includes(value)) {
            currentFilters.sizes.push(value);
        }
    } else {
        currentFilters.sizes = currentFilters.sizes.filter(size => size !== value);
    }
    
    applyFilters();
}

// Handle rating filter
function handleRatingFilter(e) {
    currentFilters.rating = e.target.checked ? parseInt(e.target.value) : null;
    applyFilters();
}

// Apply all filters
function applyFilters() {
    currentProducts = allProducts.filter(product => {
        // Category filter
        if (currentFilters.categories.length > 0) {
            if (!currentFilters.categories.includes(product.category)) {
                return false;
            }
        }
        
        // Price filter
        if (product.price < currentFilters.priceRange[0] || 
            product.price > currentFilters.priceRange[1]) {
            return false;
        }
        
        // Color filter
        if (currentFilters.colors.length > 0) {
            const hasMatchingColor = currentFilters.colors.some(color => 
                product.colors.includes(color)
            );
            if (!hasMatchingColor) return false;
        }
        
        // Size filter
        if (currentFilters.sizes.length > 0) {
            const hasMatchingSize = currentFilters.sizes.some(size => 
                product.sizes.includes(size)
            );
            if (!hasMatchingSize) return false;
        }
        
        // Rating filter
        if (currentFilters.rating !== null) {
            if (product.rating < currentFilters.rating) {
                return false;
            }
        }
        
        return true;
    });
    
    // Apply sorting
    sortProducts(currentFilters.sortBy);
    
    currentPage = 1;
    loadProducts();
    updateResultsCount();
    updatePagination();
}

// Filter by search query
function filterBySearch(query) {
    const searchTerm = query.toLowerCase();
    currentProducts = allProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    currentPage = 1;
    loadProducts();
    updateResultsCount();
    updatePagination();
}

// Sort products
function sortProducts(sortBy) {
    if (!sortBy) sortBy = currentFilters.sortBy;
    currentFilters.sortBy = sortBy;
    
    switch (sortBy) {
        case 'price-low':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            currentProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'rating':
            currentProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            currentProducts.sort((a, b) => b.id - a.id);
            break;
        default: // featured
            // Keep original order or implement featured logic
            break;
    }
}

// Load and display products
function loadProducts() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        container.innerHTML = `
            <div class="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    const productsHTML = productsToShow.map(product => `
        <div class="product-card" data-aos="fade-up">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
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
    
    // Reinitialize AOS for new elements
    AOS.refresh();
}

// Update products view (grid/list)
function updateProductsView() {
    const container = document.getElementById('productsGrid');
    if (!container) return;
    
    if (currentView === 'list') {
        container.classList.add('list-view');
    } else {
        container.classList.remove('list-view');
    }
}

// Update results count
function updateResultsCount() {
    const resultsElement = document.getElementById('resultsCount');
    if (!resultsElement) return;
    
    const startIndex = (currentPage - 1) * productsPerPage + 1;
    const endIndex = Math.min(currentPage * productsPerPage, currentProducts.length);
    const total = currentProducts.length;
    
    if (total === 0) {
        resultsElement.textContent = 'No products found';
    } else {
        resultsElement.textContent = `Showing ${startIndex}-${endIndex} of ${total} products`;
    }
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.querySelector('.page-btn.prev');
    const nextBtn = document.querySelector('.page-btn.next');
    
    if (!pageNumbers) return;
    
    // Update page numbers
    let numbersHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        numbersHTML += `
            <button class="page-btn ${i === currentPage ? 'active' : ''}" 
                    onclick="goToPage(${i})">${i}</button>
        `;
    }
    pageNumbers.innerHTML = numbersHTML;
    
    // Update prev/next buttons
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
    }
}

// Pagination functions
function goToPage(page) {
    const totalPages = Math.ceil(currentProducts.length / productsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        loadProducts();
        updateResultsCount();
        updatePagination();
        
        // Scroll to top of products
        const shopMain = document.querySelector('.shop-main');
        if (shopMain) {
            shopMain.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

function changePage(direction) {
    if (direction === 'prev' && currentPage > 1) {
        goToPage(currentPage - 1);
    } else if (direction === 'next') {
        const totalPages = Math.ceil(currentProducts.length / productsPerPage);
        if (currentPage < totalPages) {
            goToPage(currentPage + 1);
        }
    }
}

// Clear all filters
function clearAllFilters() {
    // Reset filter state
    currentFilters = {
        categories: [],
        priceRange: [0, 500],
        colors: [],
        sizes: [],
        rating: null,
        sortBy: 'featured'
    };
    
    // Reset UI elements
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.checked = cb.value === 'all';
    });
    
    document.querySelectorAll('input[type="radio"]').forEach(rb => {
        rb.checked = false;
    });
    
    const priceMin = document.getElementById('priceMin');
    const priceMax = document.getElementById('priceMax');
    if (priceMin) priceMin.value = 0;
    if (priceMax) priceMax.value = 500;
    
    document.getElementById('minPrice').textContent = '0';
    document.getElementById('maxPrice').textContent = '500';
    
    document.getElementById('sortSelect').value = 'featured';
    
    // Apply filters
    applyFilters();
}

// Export for use in main script
window.shopFunctions = {
    sortProducts: function() {
        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortProducts(sortSelect.value);
            loadProducts();
        }
    },
    
    performSearch: function() {
        const searchInput = document.getElementById('searchInput');
        const query = searchInput.value.trim();
        
        if (query) {
            filterBySearch(query);
        } else {
            // If search is empty, show all products
            currentProducts = [...allProducts];
            applyFilters();
        }
    }
};

// Override global functions for shop page
window.sortProducts = window.shopFunctions.sortProducts;
window.performSearch = window.shopFunctions.performSearch;