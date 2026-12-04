const db = require('../data/db');

const agendarCita = (req, res) => {
    // 1. Extraer todos los datos solicitados en los requisitos
    const { nss, curp, nombre, telefono, sintomas, medicoId } = req.body;

    // 2. Validar que el médico seleccionado exista en el sistema
    const medico = db.usuarios.find(u => u.id === parseInt(medicoId) && u.rol === 'medico');
    if (!medico) {
        return res.status(404).json({ mensaje: "El médico seleccionado no existe" });
    }

    // 3. Lógica para asignar bloques de 1 hora
    // Filtramos las citas activas que ya tiene ese médico hoy
    const citasDelMedico = db.citas.filter(c => c.medicoId === parseInt(medicoId) && c.estado === 'activa');
    
    // Asumimos que la jornada empieza a las 9:00 AM
    const horaInicio = 9; 
    const siguienteHora = horaInicio + citasDelMedico.length;

    // Límite de jornada laboral a las 6:00 PM (18 hrs)
    if (siguienteHora >= 18) { 
        return res.status(400).json({ mensaje: "El médico ya no tiene disponibilidad por hoy" });
    }

    const horaAsignada = `${siguienteHora}:00`;

    // 4. Crear el registro de la cita
    const nuevaCita = {
        id: db.citas.length + 1,
        nss,
        curp,
        nombre,
        telefono,
        sintomas,
        medicoId: parseInt(medicoId),
        horaAsignada,
        estado: 'activa' // El médico cambiará este estado al terminar
    };

    db.citas.push(nuevaCita);

    // 5. El requisito pide devolver la hora asignada en formato JSON
    res.status(201).json({ 
        mensaje: "Cita agendada exitosamente",
        horaAsignada: nuevaCita.horaAsignada 
    });
};

module.exports = { agendarCita };