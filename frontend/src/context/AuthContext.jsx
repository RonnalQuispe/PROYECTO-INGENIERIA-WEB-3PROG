import { createContext, useContext, useState, useCallback } from "react";
import api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const raw = localStorage.getItem("jalej_usuario");
    return raw ? JSON.parse(raw) : null;
  });
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const login = useCallback(async (usuarioLogin, contrasena) => {
    setCargando(true);
    setError(null);
    try {
      const { data } = await api.post("/auth/login", {
        usuario: usuarioLogin,
        contrasena,
      });
      localStorage.setItem("jalej_token", data.token);
      localStorage.setItem("jalej_usuario", JSON.stringify(data.usuario));
      setUsuario(data.usuario);
      return true;
    } catch (e) {
      setError(e.response?.data?.message || "Error al iniciar sesión.");
      return false;
    } finally {
      setCargando(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("jalej_token");
    localStorage.removeItem("jalej_usuario");
    setUsuario(null);
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, login, logout, error, cargando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
