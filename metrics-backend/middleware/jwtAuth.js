const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/jwtConfig');

const authenticateJWT = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (token) {
    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.status(403).send({ error: 'Forbidden' });
      }
      req.user = user;
      next();
    });
  } else {
    res.status(401).send({ error: 'Unauthorized' });
  }
};

module.exports = { authenticateJWT };
