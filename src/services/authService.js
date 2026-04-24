const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const usuarioRepository = require('../repositories/usuarioRepository');
require('dotenv').config();

const login = async (username, password) => {
  if (!username || !password) {
    const erro = new Error('Username e password são obrigatórios');
    erro.status = 400;
    throw erro;
  }

  const usuario = await usuarioRepository.buscarPorUsername(username);

  if (!usuario) {
    const erro = new Error('Usuário ou senha inválidos');
    erro.status = 401;
    throw erro;
  }

  const senhaValida = await bcrypt.compare(password, usuario.password);

  if (!senhaValida) {
    const erro = new Error('Usuário ou senha inválidos');
    erro.status = 401;
    throw erro;
  }

  const token = jwt.sign(
    {
      id: usuario.id,
      username: usuario.username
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