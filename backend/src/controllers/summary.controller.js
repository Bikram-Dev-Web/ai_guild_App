const { summarizeArticle } = require('../services/summary.service');

async function summarizeHandler(req, res, next) {
  try {
    const { article, model } = req.body;
    const data = await summarizeArticle({
      article,
      model,
      userId: req.user?.id
    });
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { summarizeHandler };
