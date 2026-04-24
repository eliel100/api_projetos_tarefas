const { Usuario } = require('../models');

const buscarPorUsername = async (username) => {
  return await Usuario.findOne({
    where: { username }
  });
};

const criar = async (dados) => {
  return await Usuario.create(dados);
};

const listarTodos = async () => {
  return await Usuario.findAll({
    attributes: ['id', 'username', 'createdAt', 'updatedAt']
  });
};

module.exports = {
  buscarPorUsername,
  criar,
  listarTodos
};