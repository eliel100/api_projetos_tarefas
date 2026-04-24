const app = require('./app');
const sequelize = require('./config/database');
const seedDatabase = require('./seeds/seed');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

sequelize.authenticate()
  .then(() => {
    console.log('Conexão com PostgreSQL realizada com sucesso');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Tabelas sincronizadas com sucesso');
    return seedDatabase();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erro ao iniciar aplicação:', error);
  });