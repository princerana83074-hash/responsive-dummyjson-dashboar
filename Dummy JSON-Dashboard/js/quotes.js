// ===============================
// Quotes Page - Fetch, Search, Sort
// ===============================

let allQuotes = [];
let filteredQuotes = [];

// Initialize common features
document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initHamburgerMenu();
    initBackToTop();
    fetchQuotes();
    initControls();
});

// Fetch Quotes from API
async function fetchQuotes() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const gridEl = document.getElementById('quotes-grid');
    
    try {
        loadingEl.style.display = 'flex';
        errorEl.style.display = 'none';
        gridEl.innerHTML = '';
        
        const response = await fetch('https://dummyjson.com/quotes');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        allQuotes = data.quotes;
        filteredQuotes = [...allQuotes];
        
        loadingEl.style.display = 'none';
        displayQuotes(filteredQuotes);
    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = `Error loading quotes: ${error.message}. Please try again later.`;
        console.error('Error fetching quotes:', error);
    }
}

// Display Quotes
function displayQuotes(quotes) {
    const gridEl = document.getElementById('quotes-grid');
    const noDataEl = document.getElementById('no-data');
    
    if (quotes.length === 0) {
        gridEl.innerHTML = '';
        noDataEl.style.display = 'block';
        return;
    }
    
    noDataEl.style.display = 'none';
    
    gridEl.innerHTML = quotes.map(quote => `
        <div class="data-card quote-card">
            <p class="quote-text">${quote.quote}</p>
            <p class="quote-author">${quote.author}</p>
        </div>
    `).join('');
}

// Initialize Controls (Search, Sort)
function initControls() {
    const searchInput = document.getElementById('quote-search');
    const authorSort = document.getElementById('author-sort');
    
    searchInput.addEventListener('input', applyFilters);
    authorSort.addEventListener('change', applyFilters);
}

// Apply Filters and Sort
function applyFilters() {
    const searchTerm = document.getElementById('quote-search').value.toLowerCase();
    const sortValue = document.getElementById('author-sort').value;
    
    // Filter by author name
    filteredQuotes = allQuotes.filter(quote => 
        quote.author.toLowerCase().includes(searchTerm)
    );
    
    // Sort by author name
    if (sortValue === 'asc') {
        filteredQuotes.sort((a, b) => a.author.localeCompare(b.author));
    } else if (sortValue === 'desc') {
        filteredQuotes.sort((a, b) => b.author.localeCompare(a.author));
    }
    
    displayQuotes(filteredQuotes);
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