const express = require('express');
const { saveArticleHandler, listLibraryHandler } = require('../controllers/library.controller');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/articles', requireAuth, saveArticleHandler);
router.get('/articles', requireAuth, listLibraryHandler);

module.exports = router;
