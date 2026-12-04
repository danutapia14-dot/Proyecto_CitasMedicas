const express = require('express');
const { agendarCita } = require('../controllers/pacienteController');

const router = express.Router();

// Ruta POST para solicitar cita (Pública)
router.post('/agendar', agendarCita);

module.exports = router;