const { saveArticleForUser, listUserLibrary } = require('../services/library.service');

async function saveArticleHandler(req, res, next) {
  try {
    const { article } = req.body;
    const result = await saveArticleForUser({ userId: req.user.id, article });
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

async function listLibraryHandler(req, res, next) {
  try {
    const items = await listUserLibrary(req.user.id);
    res.json({ items });
  } catch (error) {
    next(error);
  }
}

module.exports = { saveArticleHandler, listLibraryHandler };
