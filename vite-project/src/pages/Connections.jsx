import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Users, Check, X, GraduationCap } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  respondToConnectionRequest,
  getMyConnections,
  getPendingRequests,
  getSentRequests,
} from "../api/connections";

const tabs = ["Active", "Pending Requests", "Sent Requests"];

// Backend "Active" connections mein requester/receiver dono populated aate hain —
// isse pata chalta hai ki dusra insaan (jo main nahi hoon) kaun hai
function getOtherPerson(connection, myId) {
  return connection.requester?._id === myId ? connection.receiver : connection.requester;
}

export default function Connections() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Active");
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [respondingId, setRespondingId] = useState(null); // accept/reject ke waqt button disable karne ke liye

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let res;
      if (activeTab === "Active") res = await getMyConnections();
      else if (activeTab === "Pending Requests") res = await getPendingRequests();
      else res = await getSentRequests();

      setList(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load connections");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handleRespond(connectionId, action) {
    setRespondingId(connectionId);
    try {
      await respondToConnectionRequest(connectionId, action);
      // Respond hone ke baad list se hata do (accept/reject dono cases mein yeh tab se gayab ho jaani chahiye)
      setList((prev) => prev.filter((c) => c._id !== connectionId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to respond to request");
    } finally {
      setRespondingId(null);
    }
  }

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
        Connections
      </h1>
      <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
        Manage your mentorship connections and requests.
      </p>

      {/* Tabs */}
      <div className="flex gap-2 mt-6 border-b" style={{ borderColor: "var(--ms-border)" }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-4 py-2.5 text-sm font-medium border-b-2 -mb-px"
            style={{
              borderColor: activeTab === tab ? "var(--ms-amber-dark)" : "transparent",
              color: activeTab === tab ? "var(--ms-ink)" : "var(--ms-ink-soft)",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-sm mt-4" style={{ color: "var(--ms-danger)" }}>{error}</p>
      )}

      {/* List */}
      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
        ) : list.length === 0 ? (
          <div
            className="p-10 rounded-lg border text-center"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <Users size={28} className="mx-auto" style={{ color: "var(--ms-ink-soft)" }} />
            <p className="font-display text-lg mt-3" style={{ color: "var(--ms-ink)" }}>
              Nothing here yet
            </p>
            <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
              {activeTab === "Active"
                ? "Once a mentor accepts your request, they'll show up here."
                : "New requests will appear in this tab."}
            </p>
          </div>
        ) : (
          list.map((connection) => {
            const isPending = activeTab === "Pending Requests";
            const isSent = activeTab === "Sent Requests";

            // Active tab mein "dusra insaan" nikalna hai; Pending/Sent mein backend
            // seedha requester/receiver populate karke bhejta hai
            const person = activeTab === "Active"
              ? getOtherPerson(connection, user?._id)
              : isPending
                ? connection.requester
                : connection.receiver;

            return (
              <div
                key={connection._id}
                className="p-4 rounded-lg border flex items-center justify-between"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden"
                    style={{ backgroundColor: "var(--ms-amber)" + "22" }}
                  >
                    {person?.avatar ? (
                      <img src={person.avatar} alt={person.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <GraduationCap size={18} style={{ color: "var(--ms-amber-dark)" }} />
                    )}
                  </div>
                  <div
                    onClick={() => person?._id && navigate(`/users/${person._id}`)}
                    className="cursor-pointer"
                  >
                    <p className="font-medium text-sm" style={{ color: "var(--ms-ink)" }}>
                      {person?.fullName || "Unknown user"}
                    </p>
                    <p className="text-xs capitalize" style={{ color: "var(--ms-ink-soft)" }}>
                      {person?.role} {person?.branch ? `· ${person.branch}` : person?.company ? `· ${person.company}` : ""}
                    </p>
                  </div>
                </div>

                {isPending && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleRespond(connection._id, "accept")}
                      disabled={respondingId === connection._id}
                      className="w-8 h-8 rounded-md flex items-center justify-center disabled:opacity-50"
                      style={{ backgroundColor: "var(--ms-sage)" + "22", color: "var(--ms-sage)" }}
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => handleRespond(connection._id, "reject")}
                      disabled={respondingId === connection._id}
                      className="w-8 h-8 rounded-md flex items-center justify-center disabled:opacity-50"
                      style={{ backgroundColor: "var(--ms-danger)" + "22", color: "var(--ms-danger)" }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                {isSent && (
                  <span
                    className="text-xs font-mono px-2 py-1 rounded"
                    style={{ backgroundColor: "var(--ms-surface-alt)", color: "var(--ms-ink-soft)" }}
                  >
                    Awaiting response
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </DashboardLayout>
  );
}