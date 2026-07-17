import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GraduationCap, FileText, UserPlus, MessageCircle } from "lucide-react";
import dashboardlayout from "../components/dashboardlayout";
import { useauth } from "../context/authcontext";
import { getUserById } from "../api/auth";
import { getMyconnections, getSentRequests, sendConnectionRequest } from "../api/connections";

export default function userprofile() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useauth();

  const [profile, setprofile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // "accepted" | "pending" | "none"
  const [connectionstatus, setconnectionstatus] = useState("none");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const [profileRes, connRes, sentRes] = await Promise.all([
          getUserById(userId),
          getMyconnections(),
          getSentRequests(),
        ]);
        setprofile(profileRes.data.data);

        const isAccepted = connRes.data.data.some(
          (c) => c.requester?._id === userId || c.receiver?._id === userId
        );
        const isPending = sentRes.data.data.some((c) => c.receiver?._id === userId);

        setconnectionstatus(isAccepted ? "accepted" : isPending ? "pending" : "none");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load profile");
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
      setconnectionstatus("pending");
    } catch (err) {
      if (err.response?.status === 409) setconnectionstatus("pending");
      else setError(err.response?.data?.message || "Failed to send request");
    } finally {
      setSending(false);
    }
  }

  if (loading) {
    return (
      <dashboardlayout>
        <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      </dashboardlayout>
    );
  }

  if (error || !profile) {
    return (
      <dashboardlayout>
        <p className="text-sm" style={{ color: "var(--ms-danger)" }}>{error || "User not found"}</p>
      </dashboardlayout>
    );
  }

  const isOwnprofile = currentUser?._id === userId;

  return (
    <dashboardlayout searchPlaceholder="Search…">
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
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.fullName} className="w-full h-full object-cover" />
            ) : (
              profile.fullName?.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
            )}
          </div>
          <p className="font-medium text-sm mt-3" style={{ color: "var(--ms-ink)" }}>{profile.fullName}</p>
          <p className="text-xs flex items-center justify-center gap-1 mt-0.5 capitalize" style={{ color: "var(--ms-ink-soft)" }}>
            <GraduationCap size={12} /> {profile.Role}
            {profile.branch ? ` · ${profile.branch}` : profile.company ? ` · ${profile.company}` : profile.companyName ? ` · ${profile.companyName}` : ""}
          </p>

          {!isOwnprofile && (
            <>
              {connectionstatus === "accepted" && (
                <button
                  onClick={() => navigate("/messages")}
                  className="mt-4 w-full flex items-center justify-center gap-2 text-sm py-2 rounded-md font-medium"
                  style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
                >
                  <MessageCircle size={16} /> Message
                </button>
              )}
              {connectionstatus === "pending" && (
                <button
                  disabled
                  className="mt-4 w-full text-sm py-2 rounded-md font-medium opacity-50"
                  style={{ backgroundColor: "var(--ms-surface-alt)", color: "var(--ms-ink-soft)" }}
                >
                  Request Sent
                </button>
              )}
              {connectionstatus === "none" && (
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
          {profile.bio && (
            <div
              className="p-6 rounded-lg border"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
            >
              <h2 className="font-display text-lg font-medium mb-2" style={{ color: "var(--ms-ink)" }}>About</h2>
              <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>{profile.bio}</p>
            </div>
          )}

          <div
            className="p-6 rounded-lg border"
            style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
          >
            <h2 className="font-display text-lg font-medium mb-4" style={{ color: "var(--ms-ink)" }}>Details</h2>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {profile.Role === "student" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Branch: </span>{profile.branch || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Year: </span>{profile.year || "—"}</p>
                </>
              )}
              {profile.Role === "mentor" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Company: </span>{profile.company || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Experience: </span>{profile.experience || "—"}</p>
                </>
              )}
              {profile.Role === "recruiter" && (
                <>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Company: </span>{profile.companyName || "—"}</p>
                  <p><span style={{ color: "var(--ms-ink-soft)" }}>Designation: </span>{profile.designation || "—"}</p>
                </>
              )}
            </div>
          </div>

          {profile.skills?.length > 0 && (
            <div
              className="p-6 rounded-lg border"
              style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
            >
              <h2 className="font-display text-lg font-medium mb-3" style={{ color: "var(--ms-ink)" }}>Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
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

          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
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
    </dashboardlayout>
  );
}