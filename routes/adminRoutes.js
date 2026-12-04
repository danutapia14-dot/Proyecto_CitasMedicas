const express = require('express');
// Importamos todas las funciones del controlador
const { 
    registrarMedico, 
    obtenerTodasLasCitas, 
    actualizarCita, 
    eliminarCita 
} = require('../controllers/adminController');
const { verificarToken } = require('../middlewares/auth');

const router = express.Router();

// Ruta POST para agregar médicos
router.post('/medicos', verificarToken(['administrador']), registrarMedico);

// --- NUEVAS RUTAS CRUD DE CITAS ---
// Solo el administrador puede acceder a ellas
router.get('/citas', verificarToken(['administrador']), obtenerTodasLasCitas);
router.put('/citas/:id', verificarToken(['administrador']), actualizarCita);
router.delete('/citas/:id', verificarToken(['administrador']), eliminarCita);

module.exports = router;