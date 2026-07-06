// ============================================================
// src/strategies/PoliticaMorosidad.js
// ============================================================
// PATRÓN STRATEGY — contrato común para las distintas políticas de
// mora. Cualquier clase que lo implemente debe exponer calcular(venta).
//
// Aplica el Principio de Abierto/Cerrado (OCP): para incorporar una
// nueva política de mora se crea una nueva clase que implementa este
// contrato, SIN modificar el código de CarteraService ni de las
// políticas existentes.
// ============================================================

class PoliticaMorosidad {
    // eslint-disable-next-line no-unused-vars
    calcular(venta) {
        throw new Error('PoliticaMorosidad.calcular() debe ser implementado por la subclase.');
    }
}

module.exports = PoliticaMorosidad;
