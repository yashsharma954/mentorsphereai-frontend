import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: "var(--ms-bg)" }}
    >
      <p className="font-mono text-sm" style={{ color: "var(--ms-amber-dark)" }}>404</p>
      <h1 className="font-display text-3xl font-semibold mt-2" style={{ color: "var(--ms-ink)" }}>
        This path doesn't connect anywhere
      </h1>
      <p className="text-sm mt-2" style={{ color: "var(--ms-ink-soft)" }}>
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-6 px-5 py-2.5 rounded-md font-medium"
        style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
      >
        Back to home
      </Link>
    </div>
  );
}