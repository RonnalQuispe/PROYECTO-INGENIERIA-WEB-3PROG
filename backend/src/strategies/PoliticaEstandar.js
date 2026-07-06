// ============================================================
// src/strategies/PoliticaEstandar.js
// ============================================================
// Estrategia concreta: replica exactamente el comportamiento original
// de coreCartera.js -> analizarMorosidadVenta() (30 días de plazo,
// 10% de recargo). Se conserva como la política por defecto del
// sistema para no alterar el comportamiento observado en producción.
// ============================================================

const PoliticaMorosidad = require('./PoliticaMorosidad');

const round = n => Math.round(n * 100) / 100;

class PoliticaEstandar extends PoliticaMorosidad {
    constructor({ diasMora = 30, recargoPct = 0.10 } = {}) {
        super();
        this.diasMora = diasMora;
        this.recargoPct = recargoPct;
    }

    calcular(venta) {
        const saldoPendiente = Math.max(0, venta.total - (venta.totalPagado || 0));

        if (saldoPendiente <= 0) {
            return {
                diasSinPago: 0,
                esMoroso: false,
                recargoPct: 0,
                recargoMonto: 0,
                totalConRecargo: round(venta.total),
            };
        }

        const hoy = new Date();
        const fechaVenta = new Date(venta.fecha);
        const diasSinPago = Math.max(0, Math.floor((hoy - fechaVenta) / 86400000));
        const esMoroso = diasSinPago > this.diasMora;
        const recargoMonto = esMoroso ? round(saldoPendiente * this.recargoPct) : 0;
        const totalConRecargo = round(saldoPendiente + recargoMonto);

        return {
            diasSinPago,
            esMoroso,
            recargoPct: esMoroso ? this.recargoPct * 100 : 0,
            recargoMonto,
            saldoBase: round(saldoPendiente),
            totalConRecargo,
        };
    }
}

module.exports = PoliticaEstandar;
