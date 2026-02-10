# ShopMart - Modern E-Commerce Website

A modern, responsive e-commerce website built with React + Vite, styled with TailwindCSS. This project replicates the design and functionality of a professional e-commerce platform.

## Features

- 🏠 **Home Page** - Hero section, featured categories, and products
- 🛍️ **Products Page** - Browse all products with filtering
- 📦 **Product Details** - Detailed product view with image gallery
- 🏷️ **Brands Page** - Browse products by brand
- 🛒 **Shopping Cart** - Add, remove, and manage cart items
- 📱 **Responsive Design** - Works perfectly on mobile and desktop
- ⚡ **Fast Performance** - Built with Vite for optimal performance
- 🎨 **Modern UI** - Beautiful design with TailwindCSS

## Tech Stack

- **React 18** - Modern React with functional components
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Context API** - State management for cart

## Project Structure

```
shop-mart/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Footer.jsx       # Footer component
│   │   ├── Hero.jsx         # Hero section
│   │   ├── ProductCard.jsx  # Product card component
│   │   ├── Loading.jsx      # Loading spinner
│   │   └── Error.jsx        # Error message component
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Home page
│   │   ├── Products.jsx     # Products listing page
│   │   ├── ProductDetails.jsx # Product detail page
│   │   ├── Brands.jsx       # Brands page
│   │   └── Cart.jsx         # Shopping cart page
│   ├── context/             # React Context
│   │   └── CartContext.jsx  # Cart state management
│   ├── services/            # API services
│   │   └── api.js           # API functions
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API endpoints:**
   
   Open `src/services/api.js` and replace the API endpoints with your actual API URLs:
   
   ```javascript
   const API_ENDPOINTS = {
     PRODUCTS: 'YOUR_PRODUCTS_API_URL',
     CATEGORIES: 'YOUR_CATEGORIES_API_URL',
     BRANDS: 'YOUR_BRANDS_API_URL',
   }
   ```

   **Example API structure:**
   - Products API should return: `{ data: { products: [...] } }` or `{ products: [...] }`
   - Categories API should return: `{ data: { categories: [...] } }` or `{ categories: [...] }`
   - Brands API should return: `{ data: { brands: [...] } }` or `{ brands: [...] }`

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

## API Integration

The project expects APIs to return data in one of these formats:

### Products API
```json
{
  "data": {
    "products": [
      {
        "_id": "product-id",
        "title": "Product Name",
        "price": 100,
        "priceAfterDiscount": 80,
        "imageCover": "image-url",
        "images": ["image1", "image2"],
        "brand": { "name": "Brand Name" },
        "category": { "name": "Category Name" }
      }
    ]
  }
}
```

### Categories API
```json
{
  "data": {
    "categories": [
      {
        "_id": "category-id",
        "name": "Category Name",
        "image": "image-url"
      }
    ]
  }
}
```

### Brands API
```json
{
  "data": {
    "brands": [
      {
        "_id": "brand-id",
        "name": "Brand Name",
        "image": "image-url"
      }
    ]
  }
}
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features Explained

### Cart Management
- Cart items are stored in localStorage
- Add/remove items
- Update quantities
- Calculate totals automatically

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly buttons and navigation

### Error Handling
- Loading states for all API calls
- Error messages for failed requests
- Graceful fallbacks for missing data

## Customization

### Colors
Edit `tailwind.config.js` to change the primary color scheme:

```javascript
colors: {
  primary: {
    // Your color values
  }
}
```

### Styling
All components use TailwindCSS utility classes. Modify components directly or extend Tailwind config.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please check:
1. API endpoints are correctly configured
2. API responses match expected format
3. CORS is enabled on your API server
4. Network connectivity is working

---

**Happy Coding! 🚀**
