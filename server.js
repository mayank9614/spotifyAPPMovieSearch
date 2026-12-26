require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.static('public'));

// Spotify API credentials, read from the environment (or a local .env file)
const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.warn('SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET are not set. Search will not work until they are.');
}

app.get('/search', async (req, res) => {
  try {
    const movieName = req.query.movie;
    
    if (!movieName) {
      return res.status(400).json({ error: 'Movie name is required' });
    }

    if (!CLIENT_ID || !CLIENT_SECRET) {
      return res.status(500).json({ error: 'Spotify credentials are not configured on the server' });
    }

    // Get access token
    const auth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
    const tokenResponse = await axios.post('https://accounts.spotify.com/api/token', 
      'grant_type=client_credentials', 
      {
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );
    
    const accessToken = tokenResponse.data.access_token;
    
    // Search for playlists with the movie name
    const searchResponse = await axios.get(`https://api.spotify.com/v1/search?q=${movieName}&type=playlist`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    });
    
    res.json(searchResponse.data);
  } catch (error) {
    // Log only the status and message: the full axios error includes the Authorization header
    console.error('Error:', error.response?.status || '', error.message);
    res.status(500).json({ error: 'Failed to fetch data from Spotify' });
  }
});

// Serve the main HTML file for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
