// TMDb API configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your actual TMDb API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w342';

/**
 * Fetch popular movies from TMDb API
 * @param {number} limit - Maximum number of movies to return (default: 20)
 * @returns {Promise<Array>} Array of movie objects
 */
export async function fetchPopular(limit = 20) {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        return data.results.slice(0, limit);
    } catch (error) {
        if (error.message.includes('JSON')) {
            throw new Error('Failed to parse response');
        }
        throw error;
    }
}

/**
 * Search movies by title using TMDb API
 * @param {string} query - Search query
 * @param {number} limit - Maximum number of movies to return (default: 20)
 * @returns {Promise<Array>} Array of movie objects
 */
export async function searchMovies(query, limit = 20) {
    if (!query.trim()) {
        return [];
    }
    
    try {
        const encodedQuery = encodeURIComponent(query.trim());
        const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodedQuery}&page=1`);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        const data = await response.json();
        return data.results.slice(0, limit);
    } catch (error) {
        if (error.message.includes('JSON')) {
            throw new Error('Failed to parse response');
        }
        throw error;
    }
}

/**
 * Get full image URL for movie poster
 * @param {string} posterPath - Poster path from API response
 * @returns {string} Full image URL or null if no poster
 */
export function getImageUrl(posterPath) {
    return posterPath ? `${IMAGE_BASE_URL}${posterPath}` : null;
}
