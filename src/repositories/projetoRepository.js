const { Projeto, Tarefa } = require('../models');

const listarTodos = async () => {
  return await Projeto.findAll({
    include: [{ model: Tarefa, as: 'tarefas' }]
  });
};

const buscarPorId = async (id) => {
  return await Projeto.findByPk(id, {
    include: [{ model: Tarefa, as: 'tarefas' }]
  });
};

const criar = async (dados) => {
  return await Projeto.create(dados);
};

const atualizar = async (id, dados) => {
  const projeto = await Projeto.findByPk(id);
  if (!projeto) return null;

  await projeto.update(dados);
  return projeto;
};

const remover = async (id) => {
  const projeto = await Projeto.findByPk(id);
  if (!projeto) return null;

  await projeto.destroy();
  return true;
};

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  remover
};