const axios = require('axios');
const { env } = require('../config/env');
const { newsCache } = require('../utils/cache');

async function fetchHeadlines({ query, category, pageSize = 20 }) {
  const key = `${query || ''}:${category || ''}:${pageSize}`;
  const cached = newsCache.get(key);
  if (cached) return { ...cached, cached: true };

  const response = await axios.get('https://newsapi.org/v2/top-headlines', {
    params: {
      apiKey: env.newsApiKey,
      q: query || undefined,
      category: category || undefined,
      language: 'en',
      pageSize: Math.min(Number(pageSize) || 20, 50)
    },
    timeout: 6000
  });

  const payload = {
    totalResults: response.data.totalResults || 0,
    articles: (response.data.articles || []).map((item) => ({
      title: item.title,
      description: item.description,
      imageUrl: item.urlToImage,
      url: item.url,
      sourceName: item.source?.name,
      publishedAt: item.publishedAt
    }))
  };

  newsCache.set(key, payload);
  return { ...payload, cached: false };
}

module.exports = { fetchHeadlines };
