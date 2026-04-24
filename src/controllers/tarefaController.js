const tarefaService = require('../services/tarefaService');

const listarTodos = async (req, res, next) => {
  try {
    const tarefas = await tarefaService.listarTodos();
    res.status(200).json(tarefas);
  } catch (error) {
    next(error);
  }
};

const buscarPorId = async (req, res, next) => {
  try {
    const tarefa = await tarefaService.buscarPorId(req.params.id);
    res.status(200).json(tarefa);
  } catch (error) {
    next(error);
  }
};

const criar = async (req, res, next) => {
  try {
    const tarefa = await tarefaService.criar(req.body);
    res.status(201).json(tarefa);
  } catch (error) {
    next(error);
  }
};

const atualizar = async (req, res, next) => {
  try {
    const tarefa = await tarefaService.atualizar(req.params.id, req.body);
    res.status(200).json(tarefa);
  } catch (error) {
    next(error);
  }
};

const remover = async (req, res, next) => {
  try {
    await tarefaService.remover(req.params.id);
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