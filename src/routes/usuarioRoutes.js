const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

router.post('/', usuarioController.cadastrar);
router.get('/', usuarioController.listarTodos);

module.exports = router;