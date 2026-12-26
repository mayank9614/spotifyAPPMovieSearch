# Spotify Movie Playlist Search

A modern application to search for movie playlists on Spotify with a sleek, Spotify-inspired UI.

## Features

- Modern Spotify-inspired user interface
- Search for playlists related to movie names
- Responsive design that works on desktop and mobile devices
- Recent searches history
- Error handling with user-friendly messages

- Loading animations and visual feedback

## Technical Details

This application is built with:
- Node.js and Express for the backend
- Vanilla JavaScript, HTML, and CSS for the frontend
- Spotify Web API for playlist data

## Deployment Instructions

### Option 1: Deploy to Azure Static Web Apps

1. Download the `spotify-movie-search.zip` file
2. Extract the contents
3. In the Azure Portal, navigate to your Static Web App
4. Go to the "Deployment" section
5. Upload the extracted files or connect to your GitHub repository
6. Configure the build settings if necessary
7. Deploy the application

### Option 2: Run Locally

1. Download and extract the `spotify-movie-search.zip` file
2. Navigate to the extracted directory
3. Install dependencies:
   ```
   npm install
   ```
4. Copy `.env.example` to `.env` and fill in your Spotify credentials (see [API Configuration](#api-configuration))
5. Start the server:
   ```
   npm start
   ```
6. Open your browser and navigate to `http://localhost:3000`

## API Configuration

The server reads its Spotify Web API credentials from two environment variables:

| Variable | Value |
|---|---|
| `SPOTIFY_CLIENT_ID` | Client ID of your Spotify app |
| `SPOTIFY_CLIENT_SECRET` | Client secret of your Spotify app |

To get them:
1. Create a Spotify Developer account at [developer.spotify.com](https://developer.spotify.com)
2. Create a new application to get your Client ID and Client Secret
3. For local use, put them in `.env`, which is git-ignored. On Azure App Service, add them under **Settings > Environment variables**

Never commit real credentials.

## Troubleshooting

If you encounter connection issues with the Spotify API:
1. Check your internet connection
2. Verify that the Spotify API is operational
3. Ensure your API credentials are correct
4. Check for any CORS issues if running locally

## License

This project is open source and available for personal and commercial use.
