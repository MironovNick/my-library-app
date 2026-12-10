
import { isFavorite } from '../utils/storage.js';

export const createBookCard = (book) => {
    const card = document.createElement('div');
    card.className = 'book-card';

    const coverId = book.cover_i;
    const coverUrl = coverId
        ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
        : null;

    const author = book.author_name ? book.author_name[0] : 'Unknown Author';
    const year = book.first_publish_year || 'N/A';
    const fav = isFavorite(book.key);

    card.innerHTML = `
    <div class="book-cover">
      ${coverUrl
        ? `<img src="${coverUrl}" alt="${book.title}" loading="lazy">`
        : `<div class="no-cover">Нет обложки</div>`}
      <button class="fav-btn ${fav ? 'active' : ''}" data-key="${book.key}">
        <img src="./assets/icons/heart.svg" alt="heart">
      </button>
    </div>
    <div class="book-info">
      <h3 class="book-title">${book.title}</h3>
      <p class="book-author">${author}</p>
      <p class="book-year">${year}</p>
    </div>
  `;

    return card;
};