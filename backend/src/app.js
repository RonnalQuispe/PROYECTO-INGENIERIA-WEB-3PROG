
const express    = require('express');
const path       = require('path');
const session    = require('express-session');
const MongoStore = require('connect-mongo');
const helmet     = require('helmet');
require('dotenv').config();

const REQUIRED_ENV = ['SESSION_SECRET', 'MONGODB_URI', 'JWT_SECRET'];
const missing = REQUIRED_ENV.filter(k => !process.env[k]);
if (missing.length > 0) {
    console.error(`❌ Variables de entorno faltantes: ${missing.join(', ')}`);
    console.error('   Defínelas en tu archivo .env o en el panel de Render.');
    process.exit(1);
}

const app = express();
app.set('trust proxy', 1);

app.use(helmet({
    contentSecurityPolicy: false, 
}));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, '../public')));


app.use(session({
    secret:            process.env.SESSION_SECRET,
    resave:            false,
    saveUninitialized: false,
    store:             MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: {
        maxAge:   1000 * 60 * 60 * 8, // 8 horas (sin cambio)
        httpOnly: true,                // Bloquea acceso desde JS del navegador
        sameSite: 'strict',            
        secure:   process.env.NODE_ENV === 'production' //  HTTPS solo en prod
    }
}));

// ── Rutas ───
app.use('/',         require('./routes/auth.routes'));
app.use('/ventas',   require('./routes/ventas.routes'));
app.use('/reportes', require('./routes/reportes.routes'));
app.use('/cartera',  require('./routes/cartera.routes'));
app.use('/api/v1',   require('./routes/api.routes'));

// [REFACTOR] app.js ahora SOLO configura y exporta la app de Express.
// La conexión a MongoDB y app.listen() se movieron a src/server.js para
// permitir importar la app en las pruebas (Jest + Supertest) sin abrir
// un puerto real ni depender del ciclo de vida del proceso.
module.exports = app;