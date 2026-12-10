
import './assets/styles/style.css';
import { searchBooks } from './utils/api.js';
import { debounce } from './utils/debounce.js';
import { createBookCard } from './components/bookCard.js';
import { getFavorites, toggleFavorite } from './utils/storage.js';

// DOM Elements
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const booksGrid = document.getElementById('books-grid');
const favoritesList = document.getElementById('favorites-list');
const loader = document.getElementById('loader');
const errorMsg = document.getElementById('error-message');
const themeToggle = document.getElementById('theme-toggle');

// Light/dark theme toggle
// Theme init
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    themeToggle.checked = savedTheme === 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
};

// Toggle handler
themeToggle.addEventListener('change', () => {
    const isDark = themeToggle.checked;
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
});

// Rendering
const renderBooks = (books) => {
    booksGrid.innerHTML = '';

    const fragment = document.createDocumentFragment();
    books.forEach(book => {
        fragment.appendChild(createBookCard(book));
    });
    booksGrid.appendChild(fragment);
};

const renderFavorites = () => {
    const favorites = getFavorites();
    favoritesList.innerHTML = '';

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<p class="empty-fav">No favorites yet</p>';
        return;
    }

    favorites.forEach(book => {
        const item = document.createElement('div');
        item.className = 'fav-item';
        item.innerHTML = `
      <div class="fav-info">
        <h4>${book.title}</h4>
        <p>${book.author_name ? book.author_name[0] : 'Unknown'}</p>
      </div>
      <button class="remove-fav" data-key="${book.key}">
         <img src="./assets/icons/heart.svg" alt="heart">
      </button>
    `;
        favoritesList.appendChild(item);
    });
};

// Event Handlers
const performSearch = async (query) => {
    if (!query.trim()) {
        errorMsg.textContent = 'Enter your query';
        errorMsg.classList.remove('hidden');
        booksGrid.innerHTML = '';
        return;
    }

    loader.classList.remove('hidden');
    errorMsg.classList.add('hidden'); // Hide error before a new search

    try {
        const books = await searchBooks(query);

        // Check whether the books were found here, not in the render
        if (books.length === 0) {
            errorMsg.textContent = 'Nothing found';
            errorMsg.classList.remove('hidden');
            booksGrid.innerHTML = ''; // Cleaning
        } else {
            renderBooks(books); // Rendering books, if they exist
        }

    } catch (err) {
        errorMsg.textContent = 'Network error. Please try again later';
        errorMsg.classList.remove('hidden');
    } finally {
        loader.classList.add('hidden');
    }
};

// Click handling
document.addEventListener('click', (e) => {
    // Add/remove from favorites
    if (e.target.closest('.fav-btn') || e.target.closest('.remove-fav')) {
        const btn = e.target.closest('button');
        const key = btn.dataset.key;

        // Find book in the current render (simplified)
        // In a real-world application, it is better to store state
        const bookData = e.target.closest('.book-card')
            ? { key, title: e.target.closest('.book-card').querySelector('.book-title').innerText, author_name: [e.target.closest('.book-card').querySelector('.book-author').innerText] }
            : getFavorites().find(b => b.key === key);

        if (bookData) {
            toggleFavorite(bookData);
            renderFavorites();
            // Updating button's visual
            if (btn.classList.contains('fav-btn')) {
                btn.classList.toggle('active');
            }
        }
    }
});

// Search via button
searchBtn.addEventListener('click', () => performSearch(searchInput.value));

// "On-the-fly" search (debounce)
searchInput.addEventListener('input', debounce((e) => {
    if (e.target.value.length > 2) {
        performSearch(e.target.value);
    }
}, 500));

// Init
initTheme();
renderFavorites();