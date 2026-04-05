const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const { env } = require('./config/env');
const authRoutes = require('./routes/auth.routes');
const newsRoutes = require('./routes/news.routes');
const summaryRoutes = require('./routes/summary.routes');
const libraryRoutes = require('./routes/library.routes');
const { errorHandler } = require('./middleware/error.middleware');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: '1mb' }));
app.use(rateLimit({ windowMs: 60_000, max: 100 }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/summaries', summaryRoutes);
app.use('/api/library', libraryRoutes);

app.use(errorHandler);

module.exports = { app };
