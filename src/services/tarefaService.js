const tarefaRepository = require('../repositories/tarefaRepository');
const projetoRepository = require('../repositories/projetoRepository');

const listarTodos = async () => {
  return await tarefaRepository.listarTodos();
};

const buscarPorId = async (id) => {
  const tarefa = await tarefaRepository.buscarPorId(id);
  if (!tarefa) {
    const erro = new Error('Tarefa não encontrada');
    erro.status = 404;
    throw erro;
  }
  return tarefa;
};

const criar = async (dados) => {
  if (!dados.titulo || !dados.descricao || !dados.status || !dados.prioridade || !dados.projetoId) {
    const erro = new Error('Dados inválidos para criar tarefa');
    erro.status = 400;
    throw erro;
  }

  const projeto = await projetoRepository.buscarPorId(dados.projetoId);
  if (!projeto) {
    const erro = new Error('Projeto informado não existe');
    erro.status = 404;
    throw erro;
  }

  return await tarefaRepository.criar(dados);
};

const atualizar = async (id, dados) => {
  const tarefa = await tarefaRepository.atualizar(id, dados);
  if (!tarefa) {
    const erro = new Error('Tarefa não encontrada');
    erro.status = 404;
    throw erro;
  }
  return tarefa;
};

const remover = async (id) => {
  const removido = await tarefaRepository.remover(id);
  if (!removido) {
    const erro = new Error('Tarefa não encontrada');
    erro.status = 404;
    throw erro;
  }
  return true;
};

module.exports = {
  listarTodos,
  buscarPorId,
  criar,
  atualizar,
  remover
};