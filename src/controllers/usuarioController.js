const usuarioService = require('../services/usuarioService');

const cadastrar = async (req, res, next) => {
  try {
    const usuario = await usuarioService.cadastrar(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
};

const listarTodos = async (req, res, next) => {
  try {
    const usuarios = await usuarioService.listarTodos();
    res.status(200).json(usuarios);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  cadastrar,
  listarTodos
};