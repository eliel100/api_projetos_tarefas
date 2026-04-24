const jwt = require('jsonwebtoken');
require('dotenv').config();

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      status: 'error',
      message: 'Token não fornecido'
    });
  }

  const partes = authHeader.split(' ');

  if (partes.length !== 2) {
    return res.status(401).json({
      status: 'error',
      message: 'Token mal formatado'
    });
  }

  const [scheme, token] = partes;

  if (scheme !== 'Bearer') {
    return res.status(401).json({
      status: 'error',
      message: 'Token mal formatado'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: 'Token inválido ou expirado'
    });
  }
};

module.exports = authMiddleware;