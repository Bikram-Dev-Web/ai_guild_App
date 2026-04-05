function errorHandler(err, req, res, next) {
  const message = err.message || 'Internal server error';
  const status = message.toLowerCase().includes('invalid') ? 400 : 500;
  res.status(status).json({ message });
}

module.exports = { errorHandler };
