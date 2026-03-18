import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

type ProtectedRouterProps = {
  children: React.ReactNode;
  allowedRoles?: ("admin" | "user" | "viewer")[];
};

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouterProps) => {
  const { token, role } = useAuth();

  // ## 1. Wenn kein Token da ist -> Ab zum Login!
  if (!token) return <Navigate to="/login" replace />;

  // ## 2. Wenn Rollen gefordert sind, die der User nicht hat -> Zurück (oder zur Home)
  if (allowedRoles && !allowedRoles.includes(role!)) {
    return <Navigate to="/" replace />;
  }

  // ## 3. Alles okay? Dann zeige die geschützte Seite.
  return <>{children}</>;
};

export default ProtectedRoute;
