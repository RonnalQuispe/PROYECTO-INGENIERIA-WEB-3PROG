// ============================================================
// src/services/venta.service.js
// ============================================================
// Responsabilidad ÚNICA (SRP): calcular totales y persistir una
// Venta en MongoDB, dado un cliente ya resuelto y datos ya validados.
// No valida entradas (eso es VentaValidator) ni resuelve clientes
// (eso es ClienteFactory). Sólo orquesta la creación/actualización.
// ============================================================

const Venta = require('../models/venta.model');

class VentaService {
    /**
     * Crea una venta a partir de un arreglo de items.
     */
    async crearConItems({ zona, entidad, piso, cliente, items, tipoTransaccion, estadoEntrega, clientTempId, dispositivo }) {
        const itemsNorm = items.map(it => ({
            nombre:   String(it.nombre).trim(),
            cantidad: parseInt(it.cantidad, 10),
            precio:   Number(it.precio),
            subtotal: Number(it.precio) * parseInt(it.cantidad, 10),
        }));
        const totalGeneral = itemsNorm.reduce((s, it) => s + it.subtotal, 0);
        const primerItem   = itemsNorm[0];

        return Venta.create({
            zona,
            ubicacion:       { entidad: entidad?.trim() || '', piso: piso?.trim() || '' },
            clienteRef:      cliente._id,
            cliente:         cliente.nombre,
            producto:        primerItem.nombre,
            precioUnitario:  primerItem.precio,
            cantidad:        primerItem.cantidad,
            total:           totalGeneral,
            items:           itemsNorm,
            tipoTransaccion: tipoTransaccion || 'venta',
            estadoEntrega:   estadoEntrega   || 'Inmediata',
            estadoPago:      'pendiente',
            totalPagado:     0,
            cobros:          [],
            clientTempId:    clientTempId || null,
            creadoPorDispositivo: dispositivo || null,
        });
    }

    /**
     * Crea una venta "simple" (un solo producto, sin arreglo de items).
     */
    async crearSimple({ zona, entidad, piso, cliente, producto, precioUnitario, cantidad, tipoTransaccion, estadoEntrega, clientTempId, dispositivo }) {
        const precio      = Number(precioUnitario);
        const cantidadNum = parseInt(cantidad, 10);

        return Venta.create({
            zona,
            ubicacion:       { entidad: entidad?.trim() || '', piso: piso?.trim() || '' },
            clienteRef:      cliente._id,
            cliente:         cliente.nombre,
            producto:        producto.trim(),
            precioUnitario:  precio,
            cantidad:        cantidadNum,
            total:           precio * cantidadNum,
            tipoTransaccion: tipoTransaccion || 'venta',
            estadoEntrega:   estadoEntrega   || 'Inmediata',
            estadoPago:      'pendiente',
            totalPagado:     0,
            cobros:          [],
            clientTempId:    clientTempId || null,
            creadoPorDispositivo: dispositivo || null,
        });
    }

    async buscarPorClientTempId(clientTempId) {
        if (!clientTempId) return null;
        return Venta.findOne({ clientTempId }).select('_id').lean();
    }
}

module.exports = new VentaService();
module.exports.VentaService = VentaService;
