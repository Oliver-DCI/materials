import { createContext, useContext, useState, type ReactNode } from "react";
import { api } from "../services/api";

/* =====================================================
   1. TYPES
===================================================== */

// ❗ Wichtig: KEIN "null" String im Role Type
type Role = "admin" | "user" | "viewer";

type User = {
  id: number;
  username: string;
  role: Role;
} | null;

type AuthContextType = {
  token: string | null;
  role: Role | null;
  user: User;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

/* =====================================================
   2. CONTEXT
===================================================== */

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/* =====================================================
   3. PROVIDER
===================================================== */

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  /* ---------- LocalStorage Lazy Init (Performance + Safety) ---------- */

  const [user, setUser] = useState<User>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [role, setRole] = useState<Role | null>(() => {
    return localStorage.getItem("role") as Role | null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("token");
  });

  /* =====================================================
     LOGIN
  ===================================================== */

  const login = async (email: string, password: string) => {
    try {
      const res = await api.post("auth/login", { email, password });

      const { user, token } = res.data;
      const role = user?.role;

      // ❗ Backend Response Validation
      if (!user || !role || !token) {
        console.error("Backend hat unvollständige Daten geschickt", res.data);
        return;
      }

      // ---------- React State ----------
      setUser(user);
      setRole(role);
      setToken(token);

      // ---------- Persist ----------
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", role);
      localStorage.setItem("token", token);
    } catch (error) {
      console.error("Fehler beim Einloggen", error);
      throw error;
    }
  };

  /* =====================================================
     LOGOUT
  ===================================================== */

  const logout = () => {
    // ---------- Reset State ----------
    setUser(null);
    setRole(null);
    setToken(null);

    // ❗ Remove by KEY not VALUE
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ token, role, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

/* =====================================================
   4. CUSTOM HOOK (Sehr wichtig)
===================================================== */

export const useAuth = () => {
  const context = useContext(AuthContext);

  // ❗ Guard Pattern
  if (!context) {
    throw new Error("useAuth muss innerhalb von AuthProvider verwendet werden");
  }

  return context;
};
