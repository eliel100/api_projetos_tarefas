const bcrypt = require('bcrypt');
const usuarioRepository = require('../repositories/usuarioRepository');

const cadastrar = async (dados) => {
  const { username, password } = dados;

  if (!username || !password) {
    const erro = new Error('Username e password são obrigatórios');
    erro.status = 400;
    throw erro;
  }

  const usuarioExistente = await usuarioRepository.buscarPorUsername(username);

  if (usuarioExistente) {
    const erro = new Error('Username já cadastrado');
    erro.status = 400;
    throw erro;
  }

  const senhaCriptografada = await bcrypt.hash(password, 10);

  const novoUsuario = await usuarioRepository.criar({
    username,
    password: senhaCriptografada
  });

  return {
    id: novoUsuario.id,
    username: novoUsuario.username,
    createdAt: novoUsuario.createdAt,
    updatedAt: novoUsuario.updatedAt
  };
};

const listarTodos = async () => {
  return await usuarioRepository.listarTodos();
};

module.exports = {
  cadastrar,
  listarTodos
};