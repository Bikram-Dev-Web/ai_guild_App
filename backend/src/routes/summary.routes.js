const express = require('express');
const { summarizeHandler } = require('../controllers/summary.controller');
const { requireAuth } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', requireAuth, summarizeHandler);

module.exports = router;
