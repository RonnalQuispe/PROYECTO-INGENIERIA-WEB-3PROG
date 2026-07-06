import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const { pathname } = useLocation();

  const link = (to, label) => (
    <Link to={to} className={`nav-link ${pathname === to ? "active" : ""}`}>
      {label}
    </Link>
  );

  return (
    <header className="navbar">
      <div className="navbar-brand">Sistema Jalej</div>
      <nav className="navbar-links">
        {link("/ventas", "Ventas")}
        {link("/cartera", "Cartera")}
      </nav>
      <div className="navbar-user">
        <span>{usuario?.usuario}</span>
        <button onClick={logout} className="btn-link">
          Salir
        </button>
      </div>
    </header>
  );
}
