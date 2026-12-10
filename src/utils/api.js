
const BASE_URL = 'https://openlibrary.org/search.json';

export const searchBooks = async (query) => {
    if (!query.trim()) return [];

    try {
        const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}&limit=20`);
        if (!response.ok) throw new Error('Network error');
        const data = await response.json();
        return data.docs || [];
    } catch (error) {
        console.error(error);
        throw error;
    }
};