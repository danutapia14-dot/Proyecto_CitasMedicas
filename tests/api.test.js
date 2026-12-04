const request = require('supertest');
const app = require('../server');

describe('Pruebas Unitarias - API de Citas Médicas', () => {
    let adminToken = '';
    let medicoIdCreado = null;

    test('1. GET / debe responder que el servidor está activo', async () => {
        const res = await request(app).get('/');
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('mensaje');
    });

    test('2. POST /api/auth/login debe autenticar al admin y devolver JWT', async () => {
        const res = await request(app)
            .post('/api/auth/login')
            .send({ username: 'admin', password: 'password123' });

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('token');
        adminToken = res.body.token;
    });

    test('3. POST /api/admin/medicos debe registrar un médico con token válido', async () => {
        const res = await request(app)
            .post('/api/admin/medicos')
            .set('Authorization', `Bearer ${adminToken}`)
            .send({
                nombre: 'Dra. Prueba',
                username: 'draprueba',
                password: 'password123'
            });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('medico');
        medicoIdCreado = res.body.medico.id;
    });

    test('4. POST /api/pacientes/agendar debe agendar una cita y asignar horario', async () => {
        const res = await request(app)
            .post('/api/pacientes/agendar')
            .send({
                nss: '123456789',
                curp: 'ABCD123456EFGHIJ78',
                nombre: 'Paciente Prueba',
                telefono: '4431234567',
                sintomas: 'Dolor de cabeza',
                medicoId: medicoIdCreado
            });

        expect(res.statusCode).toBe(201);
        expect(res.body).toHaveProperty('horaAsignada');
    });

    test('5. GET /api/admin/citas debe bloquear el acceso sin token', async () => {
        const res = await request(app).get('/api/admin/citas');
        expect([401, 403]).toContain(res.statusCode);
    });

    test('6. GET /api/admin/citas debe devolver la lista de citas al admin', async () => {
        const res = await request(app)
            .get('/api/admin/citas')
            .set('Authorization', `Bearer ${adminToken}`);

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body.citas)).toBe(true);
    });
});