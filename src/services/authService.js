const jwt = require('jsonwebtoken');
require('dotenv').config();

const login = async (username, password) => {
  const usuarioFixo = {
    id: 1,
    username: 'admin',
    password: '123456'
  };

  if (username !== usuarioFixo.username || password !== usuarioFixo.password) {
    const erro = new Error('Usuário ou senha inválidos');
    erro.status = 401;
    throw erro;
  }

  const token = jwt.sign(
    {
      id: usuarioFixo.id,
      username: usuarioFixo.username
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1h'
    }
  );

  return {
    message: 'Login realizado com sucesso',
    token
  };
};

module.exports = {
  login
};