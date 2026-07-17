import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    // auth check chal raha hai — flash of Login page rokne ke liye simple loading state
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--ms-bg)" }}>
        <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/Login" replace />;
  }

  return children;
}