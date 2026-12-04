const express = require('express');
const { consultarCitas, liberarCita } = require('../controllers/medicoController');
const { verificarToken } = require('../middlewares/auth');

const router = express.Router();

// Rutas protegidas exclusivas para el rol 'medico'
router.get('/citas', verificarToken(['medico']), consultarCitas);
router.put('/citas/:id/liberar', verificarToken(['medico']), liberarCita);

module.exports = router;