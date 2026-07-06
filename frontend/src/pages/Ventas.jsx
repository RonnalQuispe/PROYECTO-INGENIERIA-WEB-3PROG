import { useEffect, useState, useCallback } from "react";
import api from "../api/client";
import Navbar from "../components/Navbar";

const ZONAS = ["Norte", "Centro", "Sur"];

const vacio = {
  zona: "Norte",
  esClienteNuevo: true,
  cliente: "",
  producto: "",
  precioUnitario: "",
  cantidad: 1,
};

export default function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(null);
  const [filtroZona, setFiltroZona] = useState("");
  const [form, setForm] = useState(vacio);
  const [erroresForm, setErroresForm] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [mostrarForm, setMostrarForm] = useState(false);

  const cargarVentas = useCallback(async () => {
    setCargando(true);
    setErrorCarga(null);
    try {
      const { data } = await api.get("/ventas", {
        params: filtroZona ? { zona: filtroZona } : {},
      });
      setVentas(data.data || data.ventas || []);
    } catch (e) {
      setErrorCarga(e.response?.data?.message || "No se pudieron cargar las ventas.");
    } finally {
      setCargando(false);
    }
  }, [filtroZona]);

  useEffect(() => {
    cargarVentas();
  }, [cargarVentas]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErroresForm([]);
    setGuardando(true);
    try {
      await api.post("/ventas", form);
      setForm(vacio);
      setMostrarForm(false);
      cargarVentas();
    } catch (err) {
      setErroresForm(err.response?.data?.errors || [err.response?.data?.message || "Error al guardar."]);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="page">
      <Navbar />
      <main className="container">
        <div className="page-header">
          <h1>Ventas</h1>
          <button className="btn-primary" onClick={() => setMostrarForm((v) => !v)}>
            {mostrarForm ? "Cancelar" : "+ Nueva venta"}
          </button>
        </div>

        {mostrarForm && (
          <form className="card form-venta" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div>
                <label>Zona</label>
                <select name="zona" value={form.zona} onChange={handleChange}>
                  {ZONAS.map((z) => (
                    <option key={z} value={z}>{z}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Cliente</label>
                <input name="cliente" value={form.cliente} onChange={handleChange} required />
              </div>
              <div>
                <label>Producto</label>
                <input name="producto" value={form.producto} onChange={handleChange} required />
              </div>
              <div>
                <label>Precio unitario</label>
                <input
                  type="number"
                  step="0.01"
                  name="precioUnitario"
                  value={form.precioUnitario}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label>Cantidad</label>
                <input
                  type="number"
                  min="1"
                  name="cantidad"
                  value={form.cantidad}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {erroresForm.length > 0 && (
              <ul className="alert-error">
                {erroresForm.map((er, i) => <li key={i}>{er}</li>)}
              </ul>
            )}

            <button type="submit" className="btn-primary" disabled={guardando}>
              {guardando ? "Guardando..." : "Guardar venta"}
            </button>
          </form>
        )}

        <div className="filtros">
          <label>Filtrar por zona:</label>
          <select value={filtroZona} onChange={(e) => setFiltroZona(e.target.value)}>
            <option value="">Todas</option>
            {ZONAS.map((z) => (
              <option key={z} value={z}>{z}</option>
            ))}
          </select>
        </div>

        {cargando && <p>Cargando ventas...</p>}
        {errorCarga && <div className="alert-error">{errorCarga}</div>}

        {!cargando && !errorCarga && (
          <table className="tabla">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Zona</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Pagado</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {ventas.length === 0 && (
                <tr><td colSpan={7} className="vacio">No hay ventas registradas.</td></tr>
              )}
              {ventas.map((v) => (
                <tr key={v._id}>
                  <td>{v.cliente}</td>
                  <td>{v.zona}</td>
                  <td>{v.producto}</td>
                  <td>{v.cantidad}</td>
                  <td>${v.total?.toFixed(2)}</td>
                  <td>${(v.totalPagado || 0).toFixed(2)}</td>
                  <td>
                    <span className={`badge badge-${v.estadoPago}`}>{v.estadoPago}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
