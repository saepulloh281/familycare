import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) {
    return <div className="app"><p className="muted center" style={{ marginTop: 40 }}>Memuat...</p></div>;
  }
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}
