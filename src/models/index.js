const Projeto = require('./Projeto');
const Tarefa = require('./Tarefa');
const Usuario = require('./Usuario');

Projeto.hasMany(Tarefa, {
  foreignKey: 'projetoId',
  as: 'tarefas',
  onDelete: 'CASCADE',
  onUpdate: 'CASCADE'
});

Tarefa.belongsTo(Projeto, {
  foreignKey: 'projetoId',
  as: 'projeto'
});

module.exports = {
  Projeto,
  Tarefa,
  Usuario
};