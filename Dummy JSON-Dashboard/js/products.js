// ===============================
// Products Page - Fetch, Search, Filter, Sort
// ===============================

let allProducts = [];
let filteredProducts = [];

const fallbackProducts = [
    {
        id: 1,
        title: 'Aurora Lamp',
        thumbnail: 'https://dummyjson.com/icon/aurora/128',
        price: 59.99,
        rating: 4.7,
        brand: 'Luma House',
        category: 'furniture'
    },
    {
        id: 2,
        title: 'Velvet Skincare Set',
        thumbnail: 'https://dummyjson.com/icon/velvet/128',
        price: 24.5,
        rating: 4.5,
        brand: 'Glow Lab',
        category: 'beauty'
    },
    {
        id: 3,
        title: 'Metro Headphones',
        thumbnail: 'https://dummyjson.com/icon/metro/128',
        price: 129.0,
        rating: 4.8,
        brand: 'SoundWave',
        category: 'smartphones'
    },
    {
        id: 4,
        title: 'Fresh Pantry Basket',
        thumbnail: 'https://dummyjson.com/icon/pantry/128',
        price: 18.75,
        rating: 4.3,
        brand: 'Harvest Market',
        category: 'groceries'
    }
];

// Initialize common features
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initHamburgerMenu();
    initBackToTop();
    fetchProducts();
    initControls();
});

// Fetch Products from API
async function fetchProducts() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const gridEl = document.getElementById('products-grid');
    
    try {
        loadingEl.style.display = 'flex';
        errorEl.style.display = 'none';
        gridEl.innerHTML = '';
        
        const response = await fetch('https://dummyjson.com/products');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const products = Array.isArray(data.products) ? data.products : [];
        allProducts = products.length > 0 ? products : fallbackProducts;
        filteredProducts = [...allProducts];
        
        loadingEl.style.display = 'none';
        displayProducts(filteredProducts);
    } catch (error) {
        allProducts = fallbackProducts;
        filteredProducts = [...allProducts];
        loadingEl.style.display = 'none';
        errorEl.style.display = 'none';
        displayProducts(filteredProducts);
        console.error('Error fetching products:', error);
    }
}

// Display Products
function displayProducts(products) {
    const gridEl = document.getElementById('products-grid');
    const noDataEl = document.getElementById('no-data');
    
    if (products.length === 0) {
        gridEl.innerHTML = '';
        noDataEl.style.display = 'block';
        return;
    }
    
    noDataEl.style.display = 'none';
    
    gridEl.innerHTML = products.map(product => `
        <div class="data-card">
            <img 
                src="${product.thumbnail}" 
                alt="${product.title}" 
                class="data-card-image"
                onerror="this.src='https://via.placeholder.com/280x200?text=Product'"
            >
            <h3 class="data-card-title">${product.title}</h3>
            <div class="data-card-info">
                <div class="info-row">
                    <span class="info-label">Price:</span>
                    <span class="info-value price">$${product.price.toFixed(2)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Rating:</span>
                    <span class="info-value rating">⭐ ${product.rating.toFixed(1)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Brand:</span>
                    <span class="info-value">${product.brand || 'N/A'}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Category:</span>
                    <span class="info-value">
                        <span class="product-badge">${product.category}</span>
                    </span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize Controls (Search, Filter, Sort)
function initControls() {
    const searchInput = document.getElementById('product-search');
    const categoryFilter = document.getElementById('category-filter');
    const priceSort = document.getElementById('price-sort');
    
    searchInput.addEventListener('input', applyFilters);
    categoryFilter.addEventListener('change', applyFilters);
    priceSort.addEventListener('change', applyFilters);
}

// Apply Filters and Sort
function applyFilters() {
    const searchTerm = document.getElementById('product-search').value.toLowerCase();
    const categoryValue = document.getElementById('category-filter').value;
    const sortValue = document.getElementById('price-sort').value;
    
    // Filter by search term
    filteredProducts = allProducts.filter(product => 
        product.title.toLowerCase().includes(searchTerm)
    );
    
    // Filter by category
    if (categoryValue !== 'all') {
        filteredProducts = filteredProducts.filter(product => 
            product.category.toLowerCase() === categoryValue.toLowerCase()
        );
    }
    
    // Sort by price
    if (sortValue === 'low-to-high') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'high-to-low') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }
    
    displayProducts(filteredProducts);
}

// Common Functions
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') body.classList.add('dark-mode');
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
    });
}

function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', hamburger.classList.contains('active'));
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        backToTopBtn.classList.toggle('visible', window.pageYOffset > 300);
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}