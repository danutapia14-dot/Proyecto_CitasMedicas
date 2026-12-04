const jwt = require('jsonwebtoken');
const db = require('../data/db');

const login = (req, res) => {
    const { username, password } = req.body;

    // Buscar si el usuario y la contraseña coinciden
    const usuario = db.usuarios.find(u => u.username === username && u.password === password);

    if (!usuario) {
        return res.status(401).json({ mensaje: "Credenciales inválidas" });
    }

    // Generar el JSON Web Token
    const token = jwt.sign(
        { id: usuario.id, rol: usuario.rol },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN } // <--- Ahora lee los 30 min desde el .env
    );

    res.json({
        mensaje: "Inicio de sesión exitoso",
        token: token,
        rol: usuario.rol
    });
};

module.exports = { login };