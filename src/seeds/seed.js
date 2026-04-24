const { Projeto, Tarefa } = require('../models');

const seedDatabase = async () => {
  const quantidadeProjetos = await Projeto.count();

  if (quantidadeProjetos > 0) {
    console.log('Banco já possui dados. Seed não executada.');
    return;
  }

  const projeto1 = await Projeto.create({
    nome: 'Sistema Acadêmico',
    descricao: 'API para gerenciamento de alunos, disciplinas e notas',
    status: 'Em andamento'
  });

  const projeto2 = await Projeto.create({
    nome: 'Aplicativo de Trânsito',
    descricao: 'Sistema para controle de infrações e fiscalização',
    status: 'Planejado'
  });

  await Tarefa.bulkCreate([
    {
      titulo: 'Modelar banco de dados',
      descricao: 'Criar tabelas e relacionamentos do sistema acadêmico',
      status: 'Pendente',
      prioridade: 'Alta',
      projetoId: projeto1.id
    },
    {
      titulo: 'Implementar autenticação',
      descricao: 'Adicionar login com JWT',
      status: 'Pendente',
      prioridade: 'Alta',
      projetoId: projeto1.id
    },
    {
      titulo: 'Criar cadastro de infrações',
      descricao: 'Permitir registro e consulta de multas',
      status: 'Em andamento',
      prioridade: 'Média',
      projetoId: projeto2.id
    },
    {
      titulo: 'Gerar relatórios',
      descricao: 'Criar relatórios para acompanhamento das ocorrências',
      status: 'Pendente',
      prioridade: 'Baixa',
      projetoId: projeto2.id
    }
  ]);

  console.log('Dados iniciais inseridos com sucesso.');
};

module.exports = seedDatabase;