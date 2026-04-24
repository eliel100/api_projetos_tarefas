const projetoService = require('../services/projetoService');

const listarTodos = async (req, res, next) => {
  try {
    const projetos = await projetoService.listarTodos();
    res.status(200).json(projetos);
  } catch (error) {
    next(error);
  }
};

const buscarPorId = async (req, res, next) => {
  try {
    const projeto = await projetoService.buscarPorId(req.params.id);
    res.status(200).json(projeto);
  } catch (error) {
    next(error);
  }
};

const criar = async (req, res, next) => {
  try {
    const projeto = await projetoService.criar(req.body);
    res.status(201).json(projeto);
  } catch (error) {
    next(error);
  }
};

const atualizar = async (req, res, next) => {
  try {
    const projeto = await projetoService.atualizar(req.params.id, req.body);
    res.status(200).json(projeto);
  } catch (error) {
    next(error);
  }
};

const remover = async (req, res, next) => {
  try {
    await projetoService.remover(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  remover
};