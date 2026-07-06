import { useEffect, useState } from "react";
import api from "../api/client";
import Navbar from "../components/Navbar";

export default function Cartera() {
  const [clientes, setClientes] = useState([]);
  const [kpis, setKpis] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const { data } = await api.get("/cartera");
        const payload = data.data || data;
        setClientes(payload.clientes || []);
        setKpis(payload.kpis || null);
      } catch (e) {
        setError(e.response?.data?.message || "No se pudo cargar la cartera.");
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  return (
    <div className="page">
      <Navbar />
      <main className="container">
        <h1>Cartera de clientes</h1>

        {cargando && <p>Cargando cartera...</p>}
        {error && <div className="alert-error">{error}</div>}

        {kpis && (
          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">Total facturado</span>
              <span className="kpi-value">${(kpis.totalCartera ?? kpis.totalFacturado ?? 0).toFixed(2)}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Total cobrado</span>
              <span className="kpi-value">${(kpis.totalCobrado ?? 0).toFixed(2)}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Saldo pendiente</span>
              <span className="kpi-value kpi-danger">${(kpis.totalPendiente ?? 0).toFixed(2)}</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Clientes en deuda</span>
              <span className="kpi-value">{kpis.clientesEnDeuda ?? 0}</span>
            </div>
          </div>
        )}

        {!cargando && !error && (
          <table className="tabla">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Zona</th>
                <th>Facturado</th>
                <th>Pagado</th>
                <th>Saldo pendiente</th>
                <th>Nivel</th>
              </tr>
            </thead>
            <tbody>
              {clientes.length === 0 && (
                <tr><td colSpan={6} className="vacio">Sin datos de cartera.</td></tr>
              )}
              {clientes.map((c) => (
                <tr key={c.cliente || c.nombre}>
                  <td>{c.nombre || c.cliente}</td>
                  <td>{c.zona}</td>
                  <td>${(c.totalFacturado || 0).toFixed(2)}</td>
                  <td>${(c.totalPagado || 0).toFixed(2)}</td>
                  <td>${(c.saldoPendiente || 0).toFixed(2)}</td>
                  <td>
                    <span className={`badge badge-nivel-${c.nivel || "ok"}`}>
                      {c.nivelLabel || c.nivelRiesgo || "Al día"}
                    </span>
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
