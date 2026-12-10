
const KEY = 'library_favorites';

export const getFavorites = () => {
    return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveFavorites = (books) => {
    localStorage.setItem(KEY, JSON.stringify(books));
};

export const isFavorite = (id) => {
    return getFavorites().some(book => book.key === id);
};

export const toggleFavorite = (book) => {
    let favorites = getFavorites();
    const exists = favorites.find(b => b.key === book.key);

    if (exists) {
        favorites = favorites.filter(b => b.key !== book.key);
    } else {
        favorites.push(book);
    }

    saveFavorites(favorites);
    return favorites;
};