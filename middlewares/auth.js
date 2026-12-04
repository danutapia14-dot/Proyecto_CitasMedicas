const jwt = require('jsonwebtoken');

const verificarToken = (rolesPermitidos = []) => {
    return (req, res, next) => {
        // Obtener el token de los headers (formato: "Bearer <token>")
        const authHeader = req.headers['authorization'];
        
        if (!authHeader) {
            return res.status(403).json({ mensaje: "No se proporcionó un token de seguridad" });
        }

        const token = authHeader.split(' ')[1];

        if (!token) {
            return res.status(403).json({ mensaje: "Formato de token inválido" });
        }

        try {
            // Verificar el token con nuestro secreto
            const decodificado = jwt.verify(token, process.env.JWT_SECRET);
            
            // Guardar los datos del usuario en la request
            req.usuario = decodificado;

            // Verificar si el rol está permitido
            if (rolesPermitidos.length > 0 && !rolesPermitidos.includes(req.usuario.rol)) {
                return res.status(401).json({ mensaje: "No tienes permisos para realizar esta acción" });
            }

            // Todo bien, pasa al controlador
            next();
        } catch (error) {
            return res.status(401).json({ mensaje: "Token inválido o sesión expirada" });
        }
    };
};

module.exports = { verificarToken };