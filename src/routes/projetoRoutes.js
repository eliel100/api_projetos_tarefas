const express = require('express');
const router = express.Router();
const projetoController = require('../controllers/projetoController');
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/', projetoController.listarTodos);
router.get('/:id', projetoController.buscarPorId);
router.post('/', authMiddleware, projetoController.criar);
router.put('/:id', authMiddleware, projetoController.atualizar);
router.delete('/:id', authMiddleware, projetoController.remover);

module.exports = router;