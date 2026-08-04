// ===============================
// Carts Page - Fetch, Search, Sort
// ===============================

let allCarts = [];
let filteredCarts = [];

// Initialize common features
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initHamburgerMenu();
    initBackToTop();
    fetchCarts();
    initControls();
});

// Fetch Carts from API
async function fetchCarts() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const gridEl = document.getElementById('carts-grid');
    
    try {
        loadingEl.style.display = 'flex';
        errorEl.style.display = 'none';
        gridEl.innerHTML = '';
        
        const response = await fetch('https://dummyjson.com/carts');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        allCarts = data.carts;
        filteredCarts = [...allCarts];
        
        loadingEl.style.display = 'none';
        displayCarts(filteredCarts);
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = `Error loading carts: ${error.message}. Please try again later.`;
        console.error('Error fetching carts:', error);
    }
}

// Display Carts
function displayCarts(carts) {
    const gridEl = document.getElementById('carts-grid');
    const noDataEl = document.getElementById('no-data');
    
    if (carts.length === 0) {
        gridEl.innerHTML = '';
        noDataEl.style.display = 'block';
        return;
    }
    
    noDataEl.style.display = 'none';
    
    gridEl.innerHTML = carts.map(cart => `
        <div class="data-card">
            <h3 class="data-card-title">Cart #${cart.id}</h3>
            <div class="data-card-info">
                <div class="info-row">
                    <span class="info-label">User ID:</span>
                    <span class="info-value">${cart.userId}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Total Products:</span>
                    <span class="info-value">${cart.totalProducts}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Total Quantity:</span>
                    <span class="info-value">${cart.totalQuantity}</span>
                </div>
            </div>
            <div class="cart-summary">
                <div class="info-row">
                    <span class="info-label">Total Price:</span>
                    <span class="info-value">$${cart.total.toFixed(2)}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Discounted Total:</span>
                    <span class="info-value price">$${cart.discountedTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize Controls (Search, Sort)
function initControls() {
    const searchInput = document.getElementById('cart-search');
    const priceSort = document.getElementById('price-sort');
    
    searchInput.addEventListener('input', applyFilters);
    priceSort.addEventListener('change', applyFilters);
}

// Apply Filters and Sort
function applyFilters() {
    const searchTerm = document.getElementById('cart-search').value.toLowerCase();
    const sortValue = document.getElementById('price-sort').value;
    
    // Filter by user ID
    filteredCarts = allCarts.filter(cart => 
        cart.userId.toString().includes(searchTerm)
    );
    
    // Sort by total price
    if (sortValue === 'low-to-high') {
        filteredCarts.sort((a, b) => a.total - b.total);
    } else if (sortValue === 'high-to-low') {
        filteredCarts.sort((a, b) => b.total - a.total);
    }
    
    displayCarts(filteredCarts);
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