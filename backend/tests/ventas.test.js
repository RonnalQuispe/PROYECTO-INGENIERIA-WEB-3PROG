// ============================================================
// tests/ventas.test.js
// ============================================================
// PRUEBA FUNCIONAL 2 (ver documento del proyecto, sección 6.2):
// Verifica que POST /api/v1/ventas rechace una venta con precio <= 0
// (regla de negocio de VentaValidator) y que acepte una venta válida,
// resolviendo/creando el cliente automáticamente (ClienteFactory) y
// calculando el total (VentaService).
// ============================================================

const { iniciarEntornoDePrueba, detenerEntornoDePrueba } = require('./setup');

let app, mongoose, Usuario, Venta, request, token;

beforeAll(async () => {
    await iniciarEntornoDePrueba();

    request  = require('supertest');
    mongoose = require('mongoose');
    app      = require('../src/app');
    Usuario  = require('../src/models/usuario.model');
    Venta    = require('../src/models/venta.model');

    await mongoose.connect(process.env.MONGODB_URI);
    await Usuario.create({ usuario: 'admin', contrasena: '1234' });

    const login = await request(app)
        .post('/api/v1/auth/login')
        .send({ usuario: 'admin', contrasena: '1234' });

    token = login.body.token;
});

afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    await detenerEntornoDePrueba();
});

describe('POST /api/v1/ventas', () => {
    test('rechaza una venta con precioUnitario <= 0', async () => {
        const res = await request(app)
            .post('/api/v1/ventas')
            .set('Authorization', `Bearer ${token}`)
            .send({
                zona: 'Norte',
                esClienteNuevo: true,
                cliente: 'Cliente de Prueba',
                producto: 'Almuerzo ejecutivo',
                precioUnitario: 0,
                cantidad: 2,
            });

        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
        expect(res.body.errors).toEqual(
            expect.arrayContaining([expect.stringMatching(/precio debe ser mayor a 0/i)])
        );
    });

    test('crea una venta válida, resuelve el cliente y calcula el total', async () => {
        const res = await request(app)
            .post('/api/v1/ventas')
            .set('Authorization', `Bearer ${token}`)
            .send({
                zona: 'Centro',
                esClienteNuevo: true,
                cliente: 'María Fernanda López',
                producto: 'Menú del día',
                precioUnitario: 3.5,
                cantidad: 4,
            });

        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.data.total).toBeCloseTo(14.0, 2);
        expect(res.body.data.cliente).toBe('María Fernanda López');

        const enBD = await Venta.findById(res.body.data._id).lean();
        expect(enBD).not.toBeNull();
        expect(enBD.estadoPago).toBe('pendiente');
    });

    test('rechaza el acceso sin token JWT', async () => {
        const res = await request(app).post('/api/v1/ventas').send({});
        expect(res.status).toBe(401);
    });
});
