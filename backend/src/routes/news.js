const express = require('express');
const axios = require('axios');
const router = express.Router();

// NewsAPI Proxy Endpoint
// GET /api/news?category=technology
router.get('/', async (req, res) => {
  try {
    const { category, q, pageSize = 9 } = req.query;
    const apiKey = process.env.NEWS_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'NewsAPI key is not configured on the server.' });
    }

    let url = 'https://newsapi.org/v2/top-headlines?language=en';
    
    if (category) {
      url += `&category=${category}`;
    } else if (q) {
      url += `&q=${encodeURIComponent(q)}`;
    } else {
      url += '&category=technology';
    }

    url += `&pageSize=${pageSize}&apiKey=${apiKey}`;

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'HamedPortfolio/1.0'
      }
    });

    res.json(response.data);
  } catch (error) {
    console.error('NewsAPI Error:', error.response?.data || error.message);
    res.status(error.response?.status || 500).json({
      error: 'Failed to fetch news articles',
      details: error.response?.data?.message || error.message
    });
  }
});

module.exports = router;
