const authService = require('../services/authService');

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;
    const resultado = await authService.login(username, password);
    res.status(200).json(resultado);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  login
};