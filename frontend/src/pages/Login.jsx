import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, error, cargando, usuario } = useAuth();
  const [usuarioInput, setUsuarioInput] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  if (usuario) return <Navigate to="/ventas" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await login(usuarioInput, contrasena);
    if (ok) navigate("/ventas");
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Sistema Jalej</h1>
        <p className="subtitle">Ingresa tus credenciales para continuar</p>

        <label htmlFor="usuario">Usuario</label>
        <input
          id="usuario"
          type="text"
          value={usuarioInput}
          onChange={(e) => setUsuarioInput(e.target.value)}
          placeholder="admin"
          autoComplete="username"
          required
        />

        <label htmlFor="contrasena">Contraseña</label>
        <input
          id="contrasena"
          type="password"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />

        {error && <div className="alert-error">{error}</div>}

        <button type="submit" disabled={cargando} className="btn-primary">
          {cargando ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}
