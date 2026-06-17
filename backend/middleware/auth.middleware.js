const jwt = require('jsonwebtoken');
const config = require('../config/env');

exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).send({ success: false, message: 'Acces non autorise' });
  }

  const token = authHeader.split(' ')[1];

  try {
    req.admin = jwt.verify(token, config.jwtSecret);
    return next();
  } catch (error) {
    return res.status(401).send({ success: false, message: 'Session invalide ou expiree' });
  }
};
