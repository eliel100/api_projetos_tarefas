const projetoRepository = require('../repositories/projetoRepository');

const listarTodos = async () => {
  return await projetoRepository.listarTodos();
};

const buscarPorId = async (id) => {
  const projeto = await projetoRepository.buscarPorId(id);
  if (!projeto) {
    const erro = new Error('Projeto não encontrado');
    erro.status = 404;
    throw erro;
  }
  return projeto;
};

const criar = async (dados) => {
  if (!dados.nome || !dados.descricao || !dados.status) {
    const erro = new Error('Dados inválidos para criar projeto');
    erro.status = 400;
    throw erro;
  }

  return await projetoRepository.criar(dados);
};

const atualizar = async (id, dados) => {
  const projeto = await projetoRepository.atualizar(id, dados);
  if (!projeto) {
    const erro = new Error('Projeto não encontrado');
    erro.status = 404;
    throw erro;
  }
  return projeto;
};

const remover = async (id) => {
  const removido = await projetoRepository.remover(id);
  if (!removido) {
    const erro = new Error('Projeto não encontrado');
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