const express = require('express');
const { getHeadlinesHandler } = require('../controllers/news.controller');

const router = express.Router();

router.get('/', getHeadlinesHandler);

module.exports = router;
