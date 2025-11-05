# Movie App

A simple web application for browsing and managing favorite movies using The Movie Database (TMDb) API.

## Features

- **Show Popular Movies**: Display up to 20 popular movies on page load
- **Search Movies**: Search for movies by title with debounced input (400ms delay)
- **Favorites Management**: Add/remove movies from favorites with localStorage persistence
- **Responsive Design**: Works on desktop and mobile devices
- **UI States**: Clear loading, error, empty, and success states

## Project Structure

```
/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
└── src/
    ├── app.js          # Main application logic, state management, and UI rendering
    ├── api.js          # TMDb API calls using fetch
    ├── debounce.js     # Reusable debounce utility function
    └── favorites.js    # localStorage helpers for favorites management
```

## Setup Instructions

### 1. Get TMDb API Key

1. Visit [The Movie Database (TMDb)](https://www.themoviedb.org/)
2. Create a free account
3. Go to your account settings
4. Navigate to the API section
5. Request an API key (choose "Developer" option)
6. Copy your API key

### 2. Configure the Application

1. Open `src/api.js`
2. Replace `YOUR_API_KEY_HERE` with your actual TMDb API key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```

### 3. Run the Application

Since this is a client-side application using ES6 modules, you need to serve it through a web server (not file:// protocol).

#### Option 1: Using Python (if installed)
```bash
# Navigate to the project directory
cd /path/to/your/project

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Option 2: Using Node.js (if installed)
```bash
# Install a simple HTTP server
npm install -g http-server

# Navigate to the project directory and start server
cd /path/to/your/project
http-server -p 8000
```

#### Option 3: Using VS Code Live Server Extension
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

#### Option 4: Using any other local server
Any local web server will work as long as it serves the files properly.

### 4. Access the Application

Open your browser and navigate to:
- `http://localhost:8000` (or whatever port your server is using)

## Usage

1. **View Popular Movies**: The app loads 20 popular movies automatically
2. **Search Movies**: Type in the search box to find movies (searches after 400ms of inactivity)
3. **Add to Favorites**: Click "Add to Favorites" on any movie card
4. **Remove from Favorites**: Click "Remove from Favorites" to remove from your list
5. **Persistent Favorites**: Your favorites are saved in browser localStorage and persist between sessions

## API Endpoints Used

- **Popular Movies**: `GET /movie/popular?api_key=...&page=1`
- **Search Movies**: `GET /search/movie?api_key=...&query=<q>&page=1`
- **Images**: `https://image.tmdb.org/t/p/w342<poster_path>`

## Technical Features

- **Debounced Search**: Prevents excessive API calls while typing
- **Error Handling**: Proper error states for network issues or API errors
- **Responsive Design**: Grid layout that adapts to screen size
- **Module Architecture**: Clean separation of concerns across multiple files
- **XSS Protection**: HTML escaping for user-generated content
- **Loading States**: Visual feedback for all async operations

## Browser Compatibility

- Modern browsers that support ES6 modules
- Chrome 61+
- Firefox 60+
- Safari 10.1+
- Edge 16+

## Rate Limits

TMDb API has rate limits. The app handles errors gracefully but be mindful of:
- 1,000 requests per day for new accounts
- 40 requests per 10 seconds

## Troubleshooting

### Common Issues

1. **"Failed to load popular movies"**: Check your API key in `src/api.js`
2. **CORS errors**: Make sure you're serving the app through a web server, not opening the HTML file directly
3. **Module loading errors**: Ensure you're using a modern browser that supports ES6 modules
4. **Network errors**: Check your internet connection and TMDb API status

### Testing the App

- **Wrong API Key**: Should show error message without crashing
- **Offline Mode**: Use DevTools to simulate offline - should show error state
- **Empty Search**: Search for nonsense terms - should show empty state
- **Favorites Persistence**: Add favorites, refresh page - favorites should remain
- **Debounced Search**: Type quickly - should only make one request per debounce window

## License

This project is for educational purposes. TMDb API usage is subject to their terms of service.
