const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const projetoRoutes = require('./routes/projetoRoutes');
const tarefaRoutes = require('./routes/tarefaRoutes');
const authRoutes = require('./routes/authRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const swaggerDocument = YAML.load('./src/docs/swagger.yaml');

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API de Projetos e Tarefas funcionando' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/auth', authRoutes);
app.use('/usuarios', usuarioRoutes);
app.use('/projetos', projetoRoutes);
app.use('/tarefas', tarefaRoutes);

app.use(errorHandler);

module.exports = app;