const FAVORITES_KEY = 'movieapp_favorites';

/**
 * Load favorites from localStorage
 * @returns {Array} Array of favorite movie objects
 */
export function loadFavorites() {
    try {
        const stored = localStorage.getItem(FAVORITES_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Error loading favorites:', error);
        return [];
    }
}

/**
 * Save favorites to localStorage
 * @param {Array} favoritesList - Array of favorite movie objects
 */
export function saveFavorites(favoritesList) {
    try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoritesList));
    } catch (error) {
        console.error('Error saving favorites:', error);
    }
}

/**
 * Toggle a movie in the favorites list
 * @param {Object} movie - Movie object to toggle
 * @returns {Array} Updated favorites array
 */
export function toggleFavorite(movie) {
    const favorites = loadFavorites();
    const existingIndex = favorites.findIndex(fav => fav.id === movie.id);
    
    let updatedFavorites;
    
    if (existingIndex >= 0) {
        // Remove from favorites
        updatedFavorites = favorites.filter(fav => fav.id !== movie.id);
    } else {
        // Add to favorites (de-duplicate by id)
        updatedFavorites = [...favorites, movie];
    }
    
    saveFavorites(updatedFavorites);
    return updatedFavorites;
}

/**
 * Check if a movie is in favorites
 * @param {number} movieId - Movie ID to check
 * @returns {boolean} True if movie is in favorites
 */
export function isFavorite(movieId) {
    const favorites = loadFavorites();
    return favorites.some(fav => fav.id === movieId);
}
