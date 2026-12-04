const db = require('../data/db');

const registrarMedico = (req, res) => {
    const { nombre, username, password } = req.body;

    // Verificar si el usuario ya existe
    const existe = db.usuarios.find(u => u.username === username);
    if (existe) {
        return res.status(400).json({ mensaje: "El nombre de usuario ya está en uso" });
    }

    // Crear el nuevo médico
    const nuevoMedico = {
        id: db.usuarios.length + 1,
        nombre,
        username,
        password,
        rol: "medico"
    };

    // Guardar en la base de datos simulada
    db.usuarios.push(nuevoMedico);

    res.status(201).json({
        mensaje: "Médico registrado exitosamente",
        medico: { 
            id: nuevoMedico.id, 
            nombre: nuevoMedico.nombre, 
            username: nuevoMedico.username 
        }
    });
}; // <--- Esta es la llave que faltaba para cerrar registrarMedico

// [READ] Obtener TODAS las citas del sistema
const obtenerTodasLasCitas = (req, res) => {
    res.json({
        mensaje: "Lista general de citas",
        total: db.citas.length,
        citas: db.citas
    });
};

// [UPDATE] Actualizar los datos de una cita
const actualizarCita = (req, res) => {
    const citaId = parseInt(req.params.id);
    const { sintomas, estado, medicoId } = req.body; 

    const cita = db.citas.find(c => c.id === citaId);

    if (!cita) {
        return res.status(404).json({ mensaje: "Cita no encontrada" });
    }

    // Actualizar solo los campos que se envíen
    if (sintomas) cita.sintomas = sintomas;
    if (estado) cita.estado = estado;
    if (medicoId) cita.medicoId = parseInt(medicoId);

    res.json({
        mensaje: "Cita actualizada correctamente",
        cita
    });
};

// [DELETE] Eliminar una cita por completo del sistema
const eliminarCita = (req, res) => {
    const citaId = parseInt(req.params.id);
    const citaIndex = db.citas.findIndex(c => c.id === citaId);

    if (citaIndex === -1) {
        return res.status(404).json({ mensaje: "Cita no encontrada" });
    }

    // Eliminarla del arreglo
    const citaEliminada = db.citas.splice(citaIndex, 1);

    res.json({
        mensaje: "Cita eliminada permanentemente",
        cita: citaEliminada[0]
    });
};

// Exportar todas las funciones
module.exports = { 
    registrarMedico, 
    obtenerTodasLasCitas, 
    actualizarCita, 
    eliminarCita 
};