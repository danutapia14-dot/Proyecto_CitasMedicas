// Arreglos en memoria para simular las tablas
const db = {
    usuarios: [
        {
            id: 1,
            nombre: "Admin Principal",
            username: "admin",
            password: "password123",
            rol: "administrador"
        },
        // Agregamos un médico por defecto para que sobreviva a los reinicios
        {
            id: 2,
            nombre: "Dr. de Prueba",
            username: "medico1",
            password: "password123",
            rol: "medico"
        }
    ],
    citas: []
};

module.exports = db;