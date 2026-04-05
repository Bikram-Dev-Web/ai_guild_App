const { register, login } = require('../services/auth.service');
const { signToken } = require('../utils/jwt');

function toPublicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name
  };
}

async function registerHandler(req, res, next) {
  try {
    const { email, password, name } = req.body;
    const user = await register({ email, password, name });
    const token = signToken({ userId: user.id, email: user.email });
    res.status(201).json({ token, user: toPublicUser(user) });
  } catch (error) {
    next(error);
  }
}

async function loginHandler(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await login({ email, password });
    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: toPublicUser(user) });
  } catch (error) {
    next(error);
  }
}

async function meHandler(req, res) {
  res.json({ user: req.user });
}

module.exports = { registerHandler, loginHandler, meHandler };
