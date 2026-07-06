// ============================================================
// src/strategies/PoliticaClientePreferencial.js
// ============================================================
// Estrategia concreta NUEVA que demuestra el cumplimiento de OCP:
// se agrega esta clase para clientes preferenciales (60 días de
// plazo, 5% de recargo) SIN modificar PoliticaEstandar ni
// CarteraService/coreCartera.js.
// ============================================================

const PoliticaEstandar = require('./PoliticaEstandar');

class PoliticaClientePreferencial extends PoliticaEstandar {
    constructor() {
        super({ diasMora: 60, recargoPct: 0.05 });
    }
}

module.exports = PoliticaClientePreferencial;
