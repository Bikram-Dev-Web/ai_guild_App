const { fetchHeadlines } = require('../services/news.service');

async function getHeadlinesHandler(req, res, next) {
  try {
    const { query, category, pageSize } = req.query;
    const data = await fetchHeadlines({ query, category, pageSize });
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { getHeadlinesHandler };
