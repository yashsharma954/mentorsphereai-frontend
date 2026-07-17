import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GraduationCap, FileText, UserPlus, MessageCircle } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getUserById } from "../api/auth";
import { getMyConnections, getSentRequests, sendConnectionRequest } from "../api/connections";

export default function Userprofile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();

  const [Profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // "accepted" | "pending" | "none"
  const [Connectionstatus, setConnectionstatus] = useState("none");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [ProfileRes, connRes, sentRes] = await Promise.all([
          getUserById(userId),
          getMyConnections(),
          getSentRequests(),
        ]);
        setProfile(ProfileRes.data.data);

        const isAccepted = connRes.data.data.some(
          (c) => c.requester?._id === userId || c.receiver?._id === userId
        );
        const isPending = sentRes.data.data.some((c) => c.receiver?._id === userId);

        setConnectionstatus(isAccepted ? "accepted" : isPending ? "pending" : "none");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load Profile");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [userId]);

  async function handleConnect() {
    setSending(true);
    try {
      await sendConnectionRequest({ receiverId: userId });
      setConnectionstatus("pending");
    } catch (err) {
      if (err.response?.status === 409) setConnectionstatus("pending");
      else setError(err.response?.data?.message || "Failed to send request");
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      </DashboardLayout>
    );
  }

  if (error || !Profile) {
    return (
      <DashboardLayout>
        <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error || "User not found"}</p>
      </DashboardLayout>
    );
  }

  const isOwnProfile = currentUser?._id === userId;

  return (
    <DashboardLayout searchPlaceholder="Search…">
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left — avatar + basic info + action button */}
        <div
          className="p-6 rounded-lg border text-center h-fit"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto font-display text-2xl font-semibold overflow-hidden"
            style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
          >
            {Profile.avatar ? (
              <img src={Profile.avatar} alt={Profile.fullName} className="w-full h-full object-cover" />
            ) : (
              Profile.fullName?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
            )}
          </div>
          <p className="font-medium text-sm mt-3" style={{ color: "var(--ms-ink)" }}>{Profile.fullName}</p>
          <p className="text-xs flex items-center justify-center gap-1 mt-0.5 capitalize" style={{ color: "var(--ms-ink-soft)" }}>
            <GraduationCap size={12} /> {Profile.Role}
            {Profile.branch ? ` · ${Profile.branch}` : Profile.company ? ` · ${Profile.company}` : Profile.companyName ? ` · ${Profile.companyName}` : ""}
          </p>

          {!isOwnProfile && (
            <>
              {Connectionstatus === "accepted" && (
                <button
                  onClick={() => navigate("/Messages")}
                  className="mt-4 w-full flex items-center justify-center gap-2 text-sm py-2 rounded-md font-medium"
                  style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
                >
                  <MessageCircle size={16} /> Message
                </button>
              )}
              {Connectionstatus === "pending" && (
                <button
                  disabled
                  className="mt-4 w-full text-sm py-2 rounded-md font-medium opacity-50"
                  style={{ backgroundColor: "var(--ms-surface-alt)", color: "var(--ms-ink-soft)" }}
                >
                  Request Sent
                </button>
              )}
              {Connectionstatus === "none" && (
                <button
                  onClick={handleConnect}
                  disabled={sending}
                  className="mt-4 w-full flex items-center justify-center gap-2 text-sm py-2 rounded-md font-medium disabled:opacity-50"
                  style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
                >
                  <UserPlus size={16} /> {sending ? "Sending…" : "Connect"}
                </button>
              )}
            </>
          )}
        </div>

        {/* Right — bio, Role-specific info, skills, resume */}
        <div className="md:col-span-2 space-y-6">
          {Profile.bio && (
            <div
              className="p-6 rounded-lg border"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
            >
              <h2 className="font-display text-lg font-medium mb-2" style={{ color: "var(--ms-ink)" }}>About</h2>
              <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>{Profile.bio}</p>
            </div>
          )}

          <div
            className="p-6 rounded-lg border"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>Details</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {Profile.Role === "student" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Branch: </span>{Profile.branch || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Year: </span>{Profile.year || "—"}</p>
                </>
              )}
              {Profile.Role === "mentor" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Company: </span>{Profile.company || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Experience: </span>{Profile.experience || "—"}</p>
                </>
              )}
              {Profile.Role === "recruiter" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Company: </span>{Profile.companyName || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Designation: </span>{Profile.designation || "—"}</p>
                </>
              )}
            </div>
          </div>

          {Profile.skills?.length > 0 && (
            <div
              className="p-6 rounded-lg border"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
            >
              <h2 className="font-display text-lg font-medium mb-3" style={{ color: "var(--ms-ink)" }}>Skills</h2>
              <div className="flex flex-wrap gap-2">
                {Profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-medium px-3 py-1.5 rounded-full"
                    style={{ backgroundColor: "var(--ms-amber)" + "22", color: "var(--ms-amber-dark)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {Profile.resumeUrl && (
            <a
              href={Profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 p-4 rounded-lg border text-sm font-medium"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)", color: "var(--ms-amber-dark)" }}
            >
              <FileText size={16} /> View resume
            </a>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}