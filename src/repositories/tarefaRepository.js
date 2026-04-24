const { Tarefa, Projeto } = require('../models');

const listarTodos = async () => {
  return await Tarefa.findAll({
    include: [{ model: Projeto, as: 'projeto' }]
  });
};

const buscarPorId = async (id) => {
  return await Tarefa.findByPk(id, {
    include: [{ model: Projeto, as: 'projeto' }]
  });
};

const criar = async (dados) => {
  return await Tarefa.create(dados);
};

const atualizar = async (id, dados) => {
  const tarefa = await Tarefa.findByPk(id);
  if (!tarefa) return null;

  await tarefa.update(dados);
  return tarefa;
};

const remover = async (id) => {
  const tarefa = await Tarefa.findByPk(id);
  if (!tarefa) return null;

  await tarefa.destroy();
  return true;
};

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  remover
};