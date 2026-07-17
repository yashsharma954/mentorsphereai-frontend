import { Navigate } from "react-router-dom";
import { useauth } from "../context/authcontext";

export default function protectedroute({ children }) {
  const { user, loading } = useauth();

  if (loading) {
    // auth check chal raha hai — flash of login page rokne ke liye simple loading state
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--ms-bg)" }}>
        <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}