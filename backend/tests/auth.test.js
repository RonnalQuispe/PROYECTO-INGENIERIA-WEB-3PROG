// ============================================================
// tests/auth.test.js
// ============================================================
// PRUEBA FUNCIONAL 1 (ver documento del proyecto, sección 6.1):
// Verifica que POST /api/v1/auth/login rechace credenciales
// inválidas devolviendo 401 y un mensaje genérico, tanto cuando el
// usuario no existe como cuando la contraseña es incorrecta (esto
// último evita la enumeración de usuarios por timing attack).
// ============================================================

const { iniciarEntornoDePrueba, detenerEntornoDePrueba } = require('./setup');

let app, mongoose, Usuario, request;

beforeAll(async () => {
    await iniciarEntornoDePrueba();

    request  = require('supertest');
    mongoose = require('mongoose');
    app      = require('../src/app');
    Usuario  = require('../src/models/usuario.model');

    await mongoose.connect(process.env.MONGODB_URI);
    await Usuario.create({ usuario: 'admin', contrasena: '1234' });
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await detenerEntornoDePrueba();
});

describe('POST /api/v1/auth/login', () => {
    test('rechaza una contraseña incorrecta para un usuario existente', async () => {
        const res = await request(app)
            .post('/api/v1/auth/login')
            .send({ usuario: 'admin', contrasena: 'clave_incorrecta' });

        expect(res.status).toBe(401);
        expect(res.body.success).toBe(false);
        expect(res.body.message).toMatch(/incorrectos/i);
        expect(res.body.token).toBeUndefined();
    });

    test('rechaza un usuario que no existe con el mismo mensaje genérico', async () => {
        const res = await request(app)
            .post('/api/v1/auth/login')
            .send({ usuario: 'usuario_inexistente', contrasena: 'cualquiera' });

        expect(res.status).toBe(401);
        expect(res.body.success).toBe(false);
        expect(res.body.message).toMatch(/incorrectos/i);
    });

    test('autentica correctamente con credenciales válidas y retorna un token JWT', async () => {
        const res = await request(app)
            .post('/api/v1/auth/login')
            .send({ usuario: 'admin', contrasena: '1234' });

        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(typeof res.body.token).toBe('string');
        expect(res.body.usuario.usuario).toBe('admin');
    });
});
