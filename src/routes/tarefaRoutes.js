const express = require('express');
const router = express.Router();
const tarefaController = require('../controllers/tarefaController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', tarefaController.listarTodos);
router.get('/:id', tarefaController.buscarPorId);
router.post('/', authMiddleware, tarefaController.criar);
router.put('/:id', authMiddleware, tarefaController.atualizar);
router.delete('/:id', authMiddleware, tarefaController.remover);

module.exports = router;