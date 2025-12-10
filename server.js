// server.js
const express = require('express');
const { getJson } = require('serpapi');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Replace with your actual SerpApi key
const SERPAPI_KEY = '70ab83db10ecffc7a5d55d551301e5c059c6425b43387b4273b6c1633a16e7bf';

app.use(cors());
app.use(express.json());

// Endpoint to fetch app details by package id
app.get('/api/app', async (req, res) => {
  const { pkg } = req.query;
  if (!pkg) {
    return res.status(400).json({ error: 'Missing pkg parameter' });
  }

  try {
    const params = {
      engine: 'google_play_product',
      api_key: SERPAPI_KEY,
      store: 'apps',
      product_id: pkg,
      gl: 'us',     // optional country
      hl: 'en',     // optional language
    };
    getJson(params, (json) => {
      res.json(json);
    });
  } catch (err) {
    console.error('Error calling SerpApi:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
