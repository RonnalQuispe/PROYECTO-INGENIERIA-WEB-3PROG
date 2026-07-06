// ============================================================
// src/validators/venta.validator.js
// ============================================================
// Responsabilidad ÚNICA (SRP): validar los datos de entrada de una
// venta/pedido, sin conocer nada de persistencia, de resolución de
// cliente ni de construcción de la respuesta HTTP.
//
// Antes, esta lógica vivía mezclada dentro de
// ventas.controller.js -> guardarAPI(), junto con la resolución de
// cliente, el cálculo de totales y el acceso a Mongo.
// ============================================================

const ZONAS_VALIDAS = ['Norte', 'Centro', 'Sur'];

class VentaValidator {
    /**
     * Valida los campos de una venta "simple" (sin arreglo de items).
     * @returns {string[]} lista de errores (vacía si es válida)
     */
    validar({ zona, cliente, producto, precioUnitario, cantidad }) {
        const errores = [];
        const precio = Number(precioUnitario);
        const cantidadNum = parseInt(cantidad, 10);

        if (!zona || !ZONAS_VALIDAS.includes(zona)) errores.push('Zona inválida.');
        if (!cliente || cliente.trim().length < 2) errores.push('Nombre de cliente requerido.');
        if (!producto || producto.trim().length < 2) errores.push('Producto requerido.');
        if (isNaN(precio) || precio <= 0) errores.push('Precio debe ser mayor a 0.');
        if (isNaN(cantidadNum) || cantidadNum < 1) errores.push('Cantidad mínima es 1.');

        return errores;
    }

    /**
     * Valida un arreglo de items (venta con múltiples productos).
     * @returns {string[]} lista de errores (vacía si es válida)
     */
    validarItems(items) {
        const errores = [];
        if (!Array.isArray(items) || items.length === 0) {
            errores.push('Debe incluir al menos un producto.');
            return errores;
        }
        items.forEach((it, i) => {
            const precio = Number(it.precio);
            const cantidad = parseInt(it.cantidad, 10);
            if (!it.nombre || String(it.nombre).trim().length < 1)
                errores.push(`Producto ${i + 1}: nombre requerido.`);
            if (isNaN(precio) || precio <= 0) errores.push(`Producto ${i + 1}: precio debe ser mayor a 0.`);
            if (isNaN(cantidad) || cantidad < 1) errores.push(`Producto ${i + 1}: cantidad mínima es 1.`);
        });
        return errores;
    }

    validarZona(zona) {
        return !!zona && ZONAS_VALIDAS.includes(zona);
    }
}

module.exports = new VentaValidator();
module.exports.ZONAS_VALIDAS = ZONAS_VALIDAS;
module.exports.VentaValidator = VentaValidator;
