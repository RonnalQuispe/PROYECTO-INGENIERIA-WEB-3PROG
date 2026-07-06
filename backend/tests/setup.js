// ============================================================
// tests/setup.js
// ============================================================
// Configura variables de entorno y una base de datos de pruebas
// ANTES de requerir la app, para que connect-mongo (session store)
// y mongoose puedan conectarse sin depender de una base de datos
// de producción.
//
// Por defecto usa mongodb-memory-server (descarga un binario de
// MongoDB la primera vez que se ejecuta, por lo que requiere acceso
// a internet). Si el entorno de ejecución no tiene salida a internet
// (por ejemplo, un sandbox de CI restringido), se puede definir la
// variable MONGODB_URI_TEST apuntando a una instancia real de
// MongoDB (local o en un contenedor) y las pruebas la usarán en
// lugar de descargar el binario embebido.
// ============================================================

let mongod;

async function iniciarEntornoDePrueba() {
    process.env.SESSION_SECRET = 'test_secret_session';
    process.env.JWT_SECRET     = 'test_secret_jwt';
    process.env.NODE_ENV       = 'test';

    if (process.env.MONGODB_URI_TEST) {
        process.env.MONGODB_URI = process.env.MONGODB_URI_TEST;
        return;
    }

    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongod = await MongoMemoryServer.create();
    process.env.MONGODB_URI = mongod.getUri('ingenieriaweb_test');
}

async function detenerEntornoDePrueba() {
    if (mongod) await mongod.stop();
}

module.exports = { iniciarEntornoDePrueba, detenerEntornoDePrueba };
