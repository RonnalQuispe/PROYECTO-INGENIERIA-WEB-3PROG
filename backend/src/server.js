// ============================================================
// src/server.js
// ============================================================
// Punto de arranque real del proceso: conecta a MongoDB y levanta
// el servidor HTTP. Separado de app.js para que las pruebas puedan
// importar la app de Express sin abrir un puerto ni depender de una
// conexión a MongoDB real (ver /tests, que usa mongodb-memory-server).
// ============================================================

const app = require('./app');
const connectDB = require('./database/db');

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
});
