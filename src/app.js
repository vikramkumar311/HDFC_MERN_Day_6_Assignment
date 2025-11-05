import { fetchPopular, searchMovies, getImageUrl } from './api.js';
import { debounce } from './debounce.js';
import { loadFavorites, toggleFavorite, isFavorite } from './favorites.js';

// Application state
const state = {
    status: 'idle',
    items: [],
    errorMessage: '',
    favorites: [],
    mode: 'popular',
    lastQuery: ''
};

// DOM elements
const searchInput = document.getElementById('searchInput');
const resultsTitle = document.getElementById('resultsTitle');
const statusMessage = document.getElementById('statusMessage');
const movieGrid = document.getElementById('movieGrid');
const favoritesGrid = document.getElementById('favoritesGrid');
const favoritesEmpty = document.getElementById('favoritesEmpty');

/**
 * Initialize the application
 */
function init() {
    // Load favorites from localStorage
    state.favorites = loadFavorites();
    
    // Set up search input with debounce
    const debouncedSearch = debounce(handleSearch, 400);
    searchInput.addEventListener('input', debouncedSearch);
    
    // Load popular movies on startup
    showPopular();
    
    // Render favorites
    renderFavorites();
}

/**
 * Handle search input
 */
async function handleSearch() {
    const query = searchInput.value.trim();
    
    if (!query) {
        showPopular();
        return;
    }
    
    if (query === state.lastQuery && state.mode === 'search') {
        return; // Avoid duplicate searches
    }
    
    state.lastQuery = query;
    state.mode = 'search';
    resultsTitle.textContent = `Results for: "${query}"`;
    
    await performSearch(query);
}

/**
 * Show popular movies
 */
async function showPopular() {
    state.mode = 'popular';
    state.lastQuery = '';
    resultsTitle.textContent = 'Popular Movies';
    
    setStatus('loading');
    
    try {
        const movies = await fetchPopular(20);
        state.items = movies;
        setStatus('success');
        renderMovies();
    } catch (error) {
        console.error('Error fetching popular movies:', error);
        setStatus('error', `Failed to load popular movies: ${error.message}`);
    }
}

/**
 * Perform movie search
 * @param {string} query - Search query
 */
async function performSearch(query) {
    setStatus('loading');
    
    try {
        const movies = await searchMovies(query, 20);
        state.items = movies;
        
        if (movies.length === 0) {
            setStatus('empty', `No movies found for "${query}"`);
        } else {
            setStatus('success');
            renderMovies();
        }
    } catch (error) {
        console.error('Error searching movies:', error);
        setStatus('error', `Search failed: ${error.message}`);
    }
}

/**
 * Set application status
 * @param {string} status - Status type: 'idle', 'loading', 'success', 'empty', 'error'
 * @param {string} message - Optional message for error/empty states
 */
function setStatus(status, message = '') {
    state.status = status;
    state.errorMessage = message;
    
    // Clear previous status classes
    statusMessage.className = 'status-message';
    
    switch (status) {
        case 'loading':
            statusMessage.textContent = 'Loading movies...';
            statusMessage.classList.add('loading');
            statusMessage.style.display = 'block';
            movieGrid.innerHTML = '';
            break;
            
        case 'error':
            statusMessage.textContent = message;
            statusMessage.classList.add('error');
            statusMessage.style.display = 'block';
            movieGrid.innerHTML = '';
            break;
            
        case 'empty':
            statusMessage.textContent = message;
            statusMessage.classList.add('empty');
            statusMessage.style.display = 'block';
            movieGrid.innerHTML = '';
            break;
            
        case 'success':
        case 'idle':
        default:
            statusMessage.style.display = 'none';
            statusMessage.textContent = '';
            break;
    }
}

/**
 * Render movies in the grid
 */
function renderMovies() {
    if (state.status !== 'success' || state.items.length === 0) {
        return;
    }
    
    movieGrid.innerHTML = state.items.map(movie => createMovieCard(movie)).join('');
}

/**
 * Render favorites section
 */
function renderFavorites() {
    if (state.favorites.length === 0) {
        favoritesGrid.innerHTML = '';
        favoritesEmpty.style.display = 'block';
        return;
    }
    
    favoritesEmpty.style.display = 'none';
    favoritesGrid.innerHTML = state.favorites.map(movie => createMovieCard(movie, true)).join('');
}

/**
 * Create a movie card HTML
 * @param {Object} movie - Movie object
 * @param {boolean} isInFavorites - Whether this card is in the favorites section
 * @returns {string} HTML string for movie card
 */
function createMovieCard(movie, isInFavorites = false) {
    const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'Unknown';
    const imageUrl = getImageUrl(movie.poster_path);
    const isFav = isFavorite(movie.id);
    
    return `
        <div class="movie-card">
            ${imageUrl 
                ? `<img src="${imageUrl}" alt="${movie.title}" class="movie-poster" loading="lazy">`
                : `<div class="movie-poster placeholder">No Image Available</div>`
            }
            <div class="movie-info">
                <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
                <p class="movie-year">${year}</p>
                <button class="favorite-btn ${isFav ? 'remove' : 'add'}" 
                        onclick="handleFavoriteClick(${movie.id}, '${escapeHtml(movie.title)}', '${movie.release_date || ''}', '${movie.poster_path || ''}')">
                    ${isFav ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
            </div>
        </div>
    `;
}

/**
 * Handle favorite button click
 * @param {number} id - Movie ID
 * @param {string} title - Movie title
 * @param {string} releaseDate - Movie release date
 * @param {string} posterPath - Movie poster path
 */
window.handleFavoriteClick = function(id, title, releaseDate, posterPath) {
    const movie = {
        id,
        title,
        release_date: releaseDate,
        poster_path: posterPath
    };
    
    state.favorites = toggleFavorite(movie);
    
    // Re-render both sections to update button states
    renderMovies();
    renderFavorites();
};

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
