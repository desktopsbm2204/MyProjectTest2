# CozyCart E-commerce Template

A complete, production-ready e-commerce website template built with pure HTML5, CSS3, and JavaScript. Features a modern, warm, and cozy design with full shopping functionality.

## 🌟 Features

### Design
- **Modern, warm aesthetic** with light pastel colors and cozy design
- **Fully responsive** design that works perfectly on all devices
- **Smooth animations** using AOS (Animate On Scroll) library
- **Premium typography** using Poppins font family
- **SEO-friendly** structure with proper meta tags and semantic HTML

### E-commerce Functionality
- **Product catalog** with advanced filtering and sorting
- **Shopping cart** with localStorage persistence
- **Multi-step checkout** process (shipping, payment, review)
- **User authentication** with login/register and account dashboard
- **Product variants** (colors, sizes) with dynamic pricing
- **Wishlist** functionality
- **Promo code system** with validation
- **Product reviews** and ratings
- **Order management** and tracking
- **Address management**
- **Newsletter subscription**

### Pages Included
1. **Homepage** (`index.html`) - Hero section, featured products, categories, testimonials
2. **Shop** (`shop.html`) - Product catalog with filters, sorting, pagination
3. **Product Details** (`product.html`) - Image gallery, variants, reviews, related products
4. **Shopping Cart** (`cart.html`) - Item management, promo codes, order summary
5. **Checkout** (`checkout.html`) - 3-step checkout process
6. **Account** (`account.html`) - Login/register, user dashboard, order history
7. **About** (`about.html`) - Company story, team, timeline, values
8. **Contact** (`contact.html`) - Contact form, FAQ, map integration

## 📁 File Structure

```
ecommerce-template/
├── index.html              # Homepage
├── shop.html               # Product catalog
├── product.html            # Product details
├── cart.html               # Shopping cart
├── checkout.html           # Checkout process
├── account.html            # User account/dashboard
├── about.html              # About page
├── contact.html            # Contact page
├── assets/
│   ├── css/
│   │   ├── style.css       # Main stylesheet
│   │   ├── shop.css        # Shop page styles
│   │   ├── product.css     # Product page styles
│   │   ├── cart.css        # Cart page styles
│   │   ├── checkout.css    # Checkout page styles
│   │   ├── account.css     # Account page styles
│   │   ├── about.css       # About page styles
│   │   └── contact.css     # Contact page styles
│   ├── js/
│   │   ├── script.js       # Core functionality
│   │   ├── shop.js         # Shop page functionality
│   │   ├── product.js      # Product page functionality
│   │   ├── cart.js         # Cart functionality
│   │   ├── checkout.js     # Checkout functionality
│   │   ├── account.js      # Account functionality
│   │   └── contact.js      # Contact functionality
│   └── img/               # Images directory (create as needed)
└── README.md              # This file
```

## 🚀 Getting Started

### Option 1: Simple File Opening
1. Download or clone the template
2. Open `index.html` in any modern web browser
3. Navigate through the site using the menu

### Option 2: Local Web Server (Recommended)
1. Download or clone the template
2. Serve the files using a local web server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with live-server)
   npx live-server
   
   # Using PHP
   php -S localhost:8000
   ```
3. Open your browser and navigate to `http://localhost:8000`

## 🛠 Customization

### Colors
The main color scheme can be customized by modifying the CSS variables and color values in `assets/css/style.css`:

- **Primary Color**: `#ff9a8b` (coral/peach)
- **Secondary Color**: `#a8e6cf` (mint green)
- **Accent Colors**: Various pastels throughout

### Content
- **Images**: Replace placeholder images with your own products
- **Text**: Update all text content to match your brand
- **Logo**: Replace the CozyCart logo with your own
- **Contact Info**: Update contact information throughout

### Products
Products are currently loaded from mock data in the JavaScript files. To integrate with a real backend:

1. Replace mock data in `assets/js/shop.js` and `assets/js/product.js`
2. Update API endpoints to fetch real product data
3. Implement real authentication in `assets/js/account.js`
4. Connect forms to actual backend services

## 🔧 Dependencies

### External Libraries (CDN)
- **AOS (Animate On Scroll)**: `https://unpkg.com/aos@2.3.1/dist/aos.css`
- **Google Fonts**: Poppins font family
- **Font Awesome**: Icons for UI elements

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- IE11+ (with some limitations)

## 📱 Responsive Design

The template is built with a mobile-first approach and includes:
- **Desktop**: Full layout with all features
- **Tablet**: Adapted layout with responsive grid
- **Mobile**: Optimized for touch interaction with collapsible menus

## 🛡 Security Features

- Input validation on all forms
- XSS protection through proper escaping
- CSRF-ready form structure
- Secure localStorage usage
- Clean URL structure

## 🔍 SEO Features

- Semantic HTML5 structure
- Proper heading hierarchy
- Meta tags for all pages
- Alt text for images
- Clean, descriptive URLs
- Schema.org markup ready

## 🚀 Performance Features

- Optimized CSS and JavaScript
- Lazy loading for images
- Efficient DOM manipulation
- Minimal external dependencies
- Compressed and minified assets ready

## 📝 License

This template is provided as-is for educational and commercial use. You are free to:
- Use it for personal or commercial projects
- Modify and customize as needed
- Distribute modified versions

## 🤝 Support

For questions or issues:
1. Check the code comments for implementation details
2. Review the console for any JavaScript errors
3. Ensure all files are properly linked and accessible

## 🎨 Design Credits

- **Color Palette**: Warm, cozy pastels inspired by modern design trends
- **Typography**: Poppins font family for clean, modern appearance
- **Icons**: Font Awesome for consistent iconography
- **Images**: Unsplash for high-quality placeholder images

---

**CozyCart Template** - Created for modern e-commerce needs with attention to user experience, performance, and maintainability.