const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const timeout = require('connect-timeout');
const { xss } = require('express-xss-sanitizer');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const pacienteRoutes = require('./routes/pacienteRoutes');
const medicoRoutes = require('./routes/medicoRoutes');

dotenv.config();
const app = express();

// TIMEOUT 5 segundos
app.use(timeout('5s'));
app.use((req, res, next) => {
    if (!req.timedout) next();
});

// CORS: Aceptar solo tráfico desde localhost ---
const opcionesCors = {
    origin: (origin, callback) => {
        // Permitir peticiones sin origen (como Thunder Client/Postman) o desde localhost
        if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1')) {
            callback(null, true);
        } else {
            callback(new Error('No permitido por las políticas CORS'));
        }
    }
};
app.use(cors(opcionesCors));

// RATE LIMITING: Máx 10 peticiones/5 minutos
const limitador = rateLimit({
    windowMs: 5 * 60 * 1000, // 5 minutos
    max: 10,
    message: { mensaje: "Demasiadas peticiones. Intenta de nuevo en 5 minutos." }
});
// limitador a todas las rutas
app.use(limitador);

// Middleware para procesar JSON
app.use(express.json());

// prevenir inyecciones XSS
// Limpia los datos de req.body, req.query y req.params
app.use(xss()); 

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: 'Servidor de Citas Médicas Seguro funcionando' });
});

app.get('/api/demora', (req, res) => {
    // Obligamos al servidor a esperar 7 segundos antes de responder
    setTimeout(() => {
        if (!req.timedout) res.json({ mensaje: "Esto no debería verse" });
    }, 7000); 
});

// Usar rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/pacientes', pacienteRoutes);
app.use('/api/medicos', medicoRoutes);

if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
}

module.exports = app;