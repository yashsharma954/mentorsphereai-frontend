import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, MessageCircle, CalendarCheck, FileText, GraduationCap } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getMyConnections, getPendingRequests } from "../api/connections";
import { getMyBookings } from "../api/bookings";
import { getPublicResources, getSharedResources } from "../api/resources";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const firstName = user?.fullName?.split(" ")[0];

  const [connections, setConnections] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [upcomingCount, setUpcomingCount] = useState(0);
  const [resourcesCount, setResourcesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [connRes, pendingRes, bookingsRes, publicRes, sharedRes] = await Promise.all([
          getMyConnections(),
          getPendingRequests(),
          getMyBookings(),
          getPublicResources(),
          getSharedResources(),
        ]);
        setConnections(connRes.data.data);
        setPendingCount(pendingRes.data.data.length);
        setUpcomingCount(bookingsRes.data.data.filter((b) => b.status === "confirmed").length);
        setResourcesCount(publicRes.data.data.length + sharedRes.data.data.length);
      } catch (err) {
        console.error("Failed to load dashboard stats:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const stats = [
    { icon: Users, color: "var(--ms-amber)", label: "Active connections", value: loading ? "…" : connections.length },
    { icon: MessageCircle, color: "var(--ms-sage)", label: "Pending requests", value: loading ? "…" : pendingCount },
    { icon: CalendarCheck, color: "var(--ms-amber)", label: "Upcoming sessions", value: loading ? "…" : upcomingCount },
    { icon: FileText, color: "var(--ms-sage)", label: "Resources", value: loading ? "…" : resourcesCount },
  ];

  function getOtherPerson(connection) {
    return connection.requester?._id === user?._id ? connection.receiver : connection.requester;
  }

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
        Welcome back{firstName ? `, ${firstName}` : ""}
      </h1>
      <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
        Here's what's happening with your mentorship activity.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="p-5 rounded-lg border"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
            >
              <div
                className="w-9 h-9 rounded-md flex items-center justify-center mb-3"
                style={{ backgroundColor: s.color + "22" }}
              >
                <Icon size={18} style={{ color: s.color }} />
              </div>
              <p className="font-display text-2xl font-semibold" style={{ color: "var(--ms-ink)" }}>{s.value}</p>
              <p className="text-xs mt-1" style={{ color: "var(--ms-ink-soft)" }}>{s.label}</p>
            </div>
          );
        })}
      </div>

      {loading ? (
        <div
          className="mt-6 p-10 rounded-lg border text-center"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
        </div>
      ) : connections.length === 0 ? (
        <div
          className="mt-6 p-10 rounded-lg border text-center"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <Users size={28} className="mx-auto" style={{ color: "var(--ms-ink-soft)" }} />
          <p className="font-display text-lg mt-3" style={{ color: "var(--ms-ink)" }}>
            No connections yet
          </p>
          <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
            Search for a mentor by branch or skills to send your first request.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {connections.slice(0, 5).map((connection) => {
            const person = getOtherPerson(connection);
            return (
              <div
                key={connection._id}
                onClick={() => person?._id && navigate(`/users/${person._id}`)}
                className="p-4 rounded-lg border flex items-center gap-3 cursor-pointer"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "var(--ms-amber)" + "22" }}
                >
                  <GraduationCap size={18} style={{ color: "var(--ms-amber-dark)" }} />
                </div>
                <div>
                  <p className="font-medium text-sm" style={{ color: "var(--ms-ink)" }}>{person?.fullName}</p>
                  <p className="text-xs capitalize" style={{ color: "var(--ms-ink-soft)" }}>{person?.role}</p>
                </div>
              </div>
            );
          })}
          <Link to="/connections" className="text-sm font-medium" style={{ color: "var(--ms-amber-dark)" }}>
            View all connections →
          </Link>
        </div>
      )}
    </DashboardLayout>
  );
}