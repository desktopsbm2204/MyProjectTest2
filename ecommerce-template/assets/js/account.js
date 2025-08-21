// Account Page JavaScript

// Global variables
let isLoggedIn = false;
let currentUser = null;
let currentSection = 'overview';

// Mock user data
const mockUser = {
    id: 1,
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    birthDate: '1990-05-15',
    joinDate: '2023-01-15'
};

// Mock orders data
const mockOrders = [
    {
        id: 'COZ-001',
        date: '2024-01-15',
        status: 'delivered',
        total: 127.99,
        items: 3,
        trackingNumber: 'TRK123456789'
    },
    {
        id: 'COZ-002',
        date: '2024-01-10',
        status: 'shipped',
        total: 89.50,
        items: 2,
        trackingNumber: 'TRK987654321'
    },
    {
        id: 'COZ-003',
        date: '2024-01-05',
        status: 'processing',
        total: 156.75,
        items: 4,
        trackingNumber: null
    }
];

// Mock addresses data
const mockAddresses = [
    {
        id: 1,
        type: 'Home',
        name: 'Sarah Johnson',
        street: '123 Cozy Street',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94102',
        isDefault: true
    },
    {
        id: 2,
        type: 'Work',
        name: 'Sarah Johnson',
        street: '456 Business Ave',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        isDefault: false
    }
];

// Initialize account page
document.addEventListener('DOMContentLoaded', function() {
    checkAuthStatus();
    initializeAuthForms();
    
    // Initialize AOS
    AOS.init();
});

// Check authentication status
function checkAuthStatus() {
    // Check for saved login state
    const savedUser = localStorage.getItem('cozyCartUser');
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
        showDashboard();
    } else {
        showAuthForms();
    }
}

// Show authentication forms
function showAuthForms() {
    document.getElementById('authForms').style.display = 'block';
    document.getElementById('accountDashboard').style.display = 'none';
}

// Show dashboard
function showDashboard() {
    document.getElementById('authForms').style.display = 'none';
    document.getElementById('accountDashboard').style.display = 'block';
    
    // Update user name
    document.getElementById('userName').textContent = currentUser.firstName;
    
    // Load dashboard content
    loadDashboardContent();
}

// Initialize authentication forms
function initializeAuthForms() {
    // Setup tab switching
    window.showAuthTab = function(tabName) {
        // Update tab buttons
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        
        // Show selected tab
        event.target.classList.add('active');
        document.getElementById(tabName + 'Form').classList.add('active');
    };
}

// Handle login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'warning');
        return;
    }
    
    // Mock authentication
    if (email === 'sarah.johnson@email.com' && password === 'password') {
        currentUser = mockUser;
        isLoggedIn = true;
        
        // Save to localStorage
        localStorage.setItem('cozyCartUser', JSON.stringify(currentUser));
        
        showNotification('Login successful! Welcome back.', 'success');
        showDashboard();
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

// Handle registration
function handleRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
        showNotification('Please fill in all required fields', 'warning');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    // Mock registration
    currentUser = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: '',
        birthDate: '',
        joinDate: new Date().toISOString().split('T')[0]
    };
    
    isLoggedIn = true;
    
    // Save to localStorage
    localStorage.setItem('cozyCartUser', JSON.stringify(currentUser));
    
    showNotification('Account created successfully! Welcome to CozyCart.', 'success');
    showDashboard();
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        isLoggedIn = false;
        
        // Remove from localStorage
        localStorage.removeItem('cozyCartUser');
        
        showNotification('You have been logged out', 'info');
        showAuthForms();
    }
}

// Load dashboard content
function loadDashboardContent() {
    loadRecentOrders();
    loadOrdersSection();
    loadAddressesSection();
    loadWishlistSection();
    populateProfileForm();
}

// Show dashboard section
function showDashboardSection(sectionName) {
    currentSection = sectionName;
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    event.target.classList.add('active');
    document.getElementById(sectionName + 'Section').classList.add('active');
    
    // Load section-specific data if needed
    if (sectionName === 'orders') {
        loadOrdersSection();
    } else if (sectionName === 'addresses') {
        loadAddressesSection();
    } else if (sectionName === 'wishlist') {
        loadWishlistSection();
    }
}

// Load recent orders
function loadRecentOrders() {
    const container = document.getElementById('recentOrdersList');
    
    const recentOrders = mockOrders.slice(0, 3);
    
    const ordersHTML = recentOrders.map(order => `
        <div class="order-item">
            <div class="order-info">
                <h4>Order ${order.id}</h4>
                <p>${formatDate(order.date)} • ${order.items} items • $${order.total}</p>
            </div>
            <div class="order-status ${order.status}">${capitalizeFirst(order.status)}</div>
        </div>
    `).join('');
    
    container.innerHTML = ordersHTML;
}

// Load orders section
function loadOrdersSection() {
    const container = document.getElementById('ordersList');
    
    const ordersHTML = mockOrders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div class="order-number">
                    <h4>Order ${order.id}</h4>
                    <span class="order-date">${formatDate(order.date)}</span>
                </div>
                <div class="order-status ${order.status}">${capitalizeFirst(order.status)}</div>
            </div>
            
            <div class="order-details">
                <div class="order-summary">
                    <p><strong>Items:</strong> ${order.items}</p>
                    <p><strong>Total:</strong> $${order.total}</p>
                    ${order.trackingNumber ? `<p><strong>Tracking:</strong> ${order.trackingNumber}</p>` : ''}
                </div>
                
                <div class="order-actions">
                    <button class="btn btn-outline" onclick="viewOrderDetails('${order.id}')">
                        View Details
                    </button>
                    ${order.status === 'delivered' ? `
                        <button class="btn btn-secondary" onclick="reorderItems('${order.id}')">
                            Reorder
                        </button>
                    ` : ''}
                    ${order.trackingNumber ? `
                        <button class="btn btn-primary" onclick="trackOrder('${order.trackingNumber}')">
                            Track Package
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = ordersHTML;
}

// Load addresses section
function loadAddressesSection() {
    const container = document.getElementById('addressesList');
    
    const addressesHTML = mockAddresses.map(address => `
        <div class="address-card ${address.isDefault ? 'default' : ''}">
            <div class="address-header">
                <span class="address-type">${address.type}</span>
                ${address.isDefault ? '<span class="default-badge">Default</span>' : ''}
            </div>
            
            <div class="address-details">
                <p><strong>${address.name}</strong></p>
                <p>${address.street}</p>
                <p>${address.city}, ${address.state} ${address.zipCode}</p>
            </div>
            
            <div class="address-actions">
                <button class="edit-btn" onclick="editAddress(${address.id})">Edit</button>
                <button class="delete-btn" onclick="deleteAddress(${address.id})">Delete</button>
                ${!address.isDefault ? `<button class="btn btn-outline" onclick="setDefaultAddress(${address.id})">Set Default</button>` : ''}
            </div>
        </div>
    `).join('');
    
    container.innerHTML = addressesHTML;
}

// Load wishlist section
function loadWishlistSection() {
    const container = document.getElementById('wishlistItems');
    
    // Mock wishlist items
    const wishlistItems = [
        {
            id: 1,
            name: 'Cozy Knit Sweater',
            price: 89.99,
            image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300',
            inStock: true
        },
        {
            id: 2,
            name: 'Minimalist Watch',
            price: 149.99,
            image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300',
            inStock: true
        }
    ];
    
    if (wishlistItems.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <i class="fas fa-heart" style="font-size: 4rem; color: #ddd; margin-bottom: 20px;"></i>
                <h3>Your wishlist is empty</h3>
                <p>Save items you love for later</p>
                <a href="shop.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        return;
    }
    
    const wishlistHTML = wishlistItems.map(item => `
        <div class="product-card">
            <div class="product-image">
                <img src="${item.image}" alt="${item.name}">
                <button class="remove-wishlist" onclick="removeFromWishlist(${item.id})" title="Remove from wishlist">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="product-info">
                <h4><a href="product.html?id=${item.id}">${item.name}</a></h4>
                <div class="product-price">$${item.price}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${item.id})" ${!item.inStock ? 'disabled' : ''}>
                        ${item.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = wishlistHTML;
}

// Populate profile form
function populateProfileForm() {
    if (!currentUser) return;
    
    document.getElementById('profileFirstName').value = currentUser.firstName || '';
    document.getElementById('profileLastName').value = currentUser.lastName || '';
    document.getElementById('profileEmail').value = currentUser.email || '';
    document.getElementById('profilePhone').value = currentUser.phone || '';
    document.getElementById('birthDate').value = currentUser.birthDate || '';
}

// Update profile
function updateProfile(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    
    // Update current user data
    currentUser.firstName = formData.get('firstName') || document.getElementById('profileFirstName').value;
    currentUser.lastName = formData.get('lastName') || document.getElementById('profileLastName').value;
    currentUser.email = formData.get('email') || document.getElementById('profileEmail').value;
    currentUser.phone = formData.get('phone') || document.getElementById('profilePhone').value;
    currentUser.birthDate = document.getElementById('birthDate').value;
    
    // Save to localStorage
    localStorage.setItem('cozyCartUser', JSON.stringify(currentUser));
    
    // Update display name
    document.getElementById('userName').textContent = currentUser.firstName;
    
    showNotification('Profile updated successfully', 'success');
}

// Order actions
function viewOrderDetails(orderId) {
    showNotification(`Viewing details for order ${orderId}`, 'info');
    // In a real app, this would redirect to order details page
}

function reorderItems(orderId) {
    showNotification(`Items from order ${orderId} added to cart`, 'success');
    // In a real app, this would add all items from the order to cart
}

function trackOrder(trackingNumber) {
    showNotification(`Tracking package ${trackingNumber}`, 'info');
    // In a real app, this would redirect to tracking page
}

// Address actions
function editAddress(addressId) {
    showNotification(`Edit address ${addressId}`, 'info');
    // In a real app, this would open an edit form
}

function deleteAddress(addressId) {
    if (confirm('Are you sure you want to delete this address?')) {
        showNotification('Address deleted successfully', 'success');
        // In a real app, this would remove the address and refresh the list
    }
}

function setDefaultAddress(addressId) {
    showNotification('Default address updated', 'success');
    // In a real app, this would update the default address and refresh the list
}

function showAddAddressForm() {
    showNotification('Add new address form would open here', 'info');
    // In a real app, this would show a form to add a new address
}

// Wishlist actions
function removeFromWishlist(itemId) {
    if (confirm('Remove this item from your wishlist?')) {
        showNotification('Item removed from wishlist', 'success');
        loadWishlistSection();
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Add CSS for order cards
const additionalCSS = `
.order-card {
    background: #f8f9fa;
    border-radius: 15px;
    padding: 25px;
    margin-bottom: 20px;
    border: 1px solid #f0f0f0;
}

.order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
}

.order-number h4 {
    font-weight: 600;
    color: #2c2c2c;
    margin-bottom: 5px;
}

.order-date {
    color: #666;
    font-size: 14px;
}

.order-details {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
}

.order-summary p {
    margin-bottom: 5px;
    color: #666;
}

.order-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
}

.order-actions .btn {
    padding: 8px 16px;
    font-size: 14px;
}

.empty-wishlist {
    text-align: center;
    padding: 60px 20px;
    color: #666;
}

.remove-wishlist {
    position: absolute;
    top: 10px;
    right: 10px;
    background: rgba(255, 255, 255, 0.9);
    border: none;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.product-card:hover .remove-wishlist {
    opacity: 1;
}

@media (max-width: 768px) {
    .order-details {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
    }
    
    .order-actions {
        width: 100%;
    }
    
    .order-actions .btn {
        flex: 1;
        text-align: center;
    }
}
`;

// Inject additional CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);