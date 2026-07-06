// ============================================================
// src/factories/cliente.factory.js
// ============================================================
// Patrón FACTORY METHOD: centraliza las distintas formas de obtener
// un Cliente válido (por ID, por nombre exacto o creándolo si no
// existe), devolviendo siempre el mismo tipo de objeto resultado.
//
// Antes, ventas.controller.js repetía esta lógica de "resolver o
// crear cliente" en varios métodos (guardar, guardarAPI, actualizar),
// mezclada con la persistencia de la venta. Ahora es un único punto
// de creación, reutilizable y testeable de forma aislada.
// ============================================================

const mongoose = require('mongoose');
const Cliente  = require('../models/cliente.model');

class ClienteFactory {
    /**
     * Verifica que un cliente exista y esté activo.
     */
    async verificar(clienteId) {
        if (!clienteId || !mongoose.Types.ObjectId.isValid(clienteId))
            return { ok: false, error: 'clienteId inválido o ausente. Selecciona un cliente de la lista.' };

        const cliente = await Cliente
            .findById(clienteId)
            .select('nombre zona telefono activo')
            .lean();

        if (!cliente) return { ok: false, error: 'El cliente seleccionado no existe.' };
        if (!cliente.activo) return { ok: false, error: 'El cliente seleccionado está inactivo.' };

        return { ok: true, cliente };
    }

    /**
     * Factory Method principal: dado un id (opcional) y/o un nombre,
     * devuelve un cliente existente o crea uno nuevo automáticamente.
     * Es el único lugar del sistema donde se decide "cómo" se obtiene
     * un Cliente a partir de datos de un formulario o del API.
     */
    async resolverOCrear(clienteId, nombreCliente, zona = '') {
        // Caso 1: llega un ID válido -> verificar que existe
        if (clienteId && mongoose.Types.ObjectId.isValid(clienteId)) {
            const cliente = await Cliente
                .findById(clienteId)
                .select('_id nombre activo')
                .lean();

            if (cliente && cliente.activo) {
                return { ok: true, clienteRef: cliente._id, nombreCliente: cliente.nombre, creado: false };
            }
        }

        // Caso 2: buscar por nombre exacto
        if (!nombreCliente || nombreCliente.trim().length < 2) {
            return { ok: false, error: 'El nombre del cliente debe tener al menos 2 caracteres.' };
        }
        const nombre = nombreCliente.trim();

        const existente = await Cliente
            .findOne({ nombre })
            .select('_id nombre activo')
            .lean();

        if (existente && existente.activo) {
            return { ok: true, clienteRef: existente._id, nombreCliente: existente.nombre, creado: false };
        }

        // Caso 3: no existe -> crear cliente nuevo (esto es el "Factory Method")
        const nuevo = await Cliente.create({ nombre, zona: zona || '', telefono: '' });
        return { ok: true, clienteRef: nuevo._id, nombreCliente: nuevo.nombre, creado: true };
    }
}

module.exports = new ClienteFactory();
module.exports.ClienteFactory = ClienteFactory;
