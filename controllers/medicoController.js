const db = require('../data/db');

// Endpoint para consultar las citas del día
const consultarCitas = (req, res) => {
    // El id del médico viene del token validado por nuestro middleware
    const medicoId = req.usuario.id;
    
    // Filtrar las citas de este médico que sigan "activas"
    const citasDelDia = db.citas.filter(c => c.medicoId === medicoId && c.estado === 'activa');
    
    res.json({
        mensaje: "Citas del día obtenidas",
        total: citasDelDia.length,
        citas: citasDelDia
    });
};

// Endpoint para liberar la cita al terminar
const liberarCita = (req, res) => {
    const medicoId = req.usuario.id;
    const citaId = parseInt(req.params.id); // El ID de la cita viene en la URL

    // Buscar la cita que coincida con el ID y que pertenezca a este médico
    const citaIndex = db.citas.findIndex(c => c.id === citaId && c.medicoId === medicoId);

    if (citaIndex === -1) {
        return res.status(404).json({ mensaje: "Cita no encontrada o no tienes permiso para modificarla" });
    }

    // Cambiamos el estado a 'completada' para retirarla de la cola del día
    db.citas[citaIndex].estado = 'completada';

    res.json({ 
        mensaje: "Cita liberada y retirada de la cola exitosamente",
        cita: db.citas[citaIndex]
    });
};

module.exports = { consultarCitas, liberarCita };