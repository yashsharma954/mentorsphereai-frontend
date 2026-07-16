import { useState, useEffect, useCallback } from "react";
import { FileText, Download, Upload, Lock, Share2 } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  uploadResource,
  getPublicResources,
  shareResourceWithUser,
  getSharedResources,
  downloadResource,
} from "../api/resources";
import { getMyConnections } from "../api/connections";

const tabs = ["Public Library", "Shared with Me"];

function getOtherPerson(connection, myId) {
  return connection.requester?._id === myId ? connection.receiver : connection.requester;
}

export default function Resources() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Public Library");
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    description: "",
    subject: "",
    branch: "",
    visibility: "public",
    file: null,
    targetUserId: "",
  });
  const [uploading, setUploading] = useState(false);

  const [connections, setConnections] = useState([]);
  const [sharingResourceId, setSharingResourceId] = useState(null);

  const fetchResources = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = activeTab === "Public Library"
        ? await getPublicResources()
        : await getSharedResources();
      setResources(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load resources");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchResources();
  }, [fetchResources]);

  // Share dropdown ke liye connections list chahiye — sirf ek baar fetch karo
  useEffect(() => {
    getMyConnections()
      .then((res) => setConnections(res.data.data))
      .catch(() => {});
  }, []);

  async function handleUpload(e) {
    e.preventDefault();
    if (!uploadForm.title || !uploadForm.file) {
      setError("Title and file are required");
      return;
    }
    if (uploadForm.visibility === "connection-only" && !uploadForm.targetUserId) {
      setError("Please choose which connection to share this with");
      return;
    }

    setUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("title", uploadForm.title);
      formData.append("description", uploadForm.description);
      formData.append("subject", uploadForm.subject);
      formData.append("branch", uploadForm.branch);
      formData.append("visibility", uploadForm.visibility);
      formData.append("file", uploadForm.file);

      const uploadRes = await uploadResource(formData);
      const newResourceId = uploadRes.data.data._id;

      // Agar connection-only hai, upload ke turant baad usi connection ko share bhi kar do
      if (uploadForm.visibility === "connection-only") {
        await shareResourceWithUser(newResourceId, uploadForm.targetUserId);
      }

      setUploadForm({ title: "", description: "", subject: "", branch: "", visibility: "public", file: null, targetUserId: "" });
      setShowUploadForm(false);
      fetchResources();
    } catch (err) {
      setError(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleDownload(resourceId) {
    try {
      const res = await downloadResource(resourceId);
      window.open(res.data.data.fileUrl, "_blank");
    } catch (err) {
      setError(err.response?.data?.message || "Download failed");
    }
  }

  async function handleShare(resourceId, targetUserId) {
    try {
      await shareResourceWithUser(resourceId, targetUserId);
      setSharingResourceId(null);
      fetchResources();
    } catch (err) {
      setError(err.response?.data?.message || "Share failed");
    }
  }

  return (
    <DashboardLayout searchPlaceholder="Search notes, subjects, tags…">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
            Resources
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
            Notes and study material shared by mentors and peers.
          </p>
        </div>
        {user?.role !== "recruiter" && (
          <button
            onClick={() => setShowUploadForm((prev) => !prev)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium shrink-0"
            style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
          >
            <Upload size={16} />
            Upload
          </button>
        )}
      </div>

      {/* Upload form panel */}
      {showUploadForm && (
        <form
          onSubmit={handleUpload}
          className="mt-4 p-5 rounded-lg border grid sm:grid-cols-2 gap-3"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <input
            placeholder="Title *"
            value={uploadForm.title}
            onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
            className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 sm:col-span-2"
            style={{ borderColor: "var(--ms-border)" }}
          />
          <input
            placeholder="Subject (e.g. DSA)"
            value={uploadForm.subject}
            onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
            className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
            style={{ borderColor: "var(--ms-border)" }}
          />
          <input
            placeholder="Branch (e.g. CSE)"
            value={uploadForm.branch}
            onChange={(e) => setUploadForm({ ...uploadForm, branch: e.target.value })}
            className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
            style={{ borderColor: "var(--ms-border)" }}
          />
          <textarea
            placeholder="Description (optional)"
            value={uploadForm.description}
            onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
            className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 sm:col-span-2"
            style={{ borderColor: "var(--ms-border)" }}
            rows={2}
          />
          <input
            type="file"
            onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files[0] })}
            className="text-sm sm:col-span-2"
          />
          <select
            value={uploadForm.visibility}
            onChange={(e) => setUploadForm({ ...uploadForm, visibility: e.target.value, targetUserId: "" })}
            className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 sm:col-span-2"
            style={{ borderColor: "var(--ms-border)" }}
          >
            <option value="public">Public — anyone can see</option>
            <option value="connection-only">Connection-only — share with one person</option>
          </select>

          {uploadForm.visibility === "connection-only" && (
            <select
              value={uploadForm.targetUserId}
              onChange={(e) => setUploadForm({ ...uploadForm, targetUserId: e.target.value })}
              className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 sm:col-span-2"
              style={{ borderColor: "var(--ms-border)" }}
            >
              <option value="">Select a connection…</option>
              {connections.map((c) => {
                const person = getOtherPerson(c, user?._id);
                return (
                  <option key={c._id} value={person._id}>
                    {person.fullName} ({person.role})
                  </option>
                );
              })}
            </select>
          )}

          <div className="sm:col-span-2 flex gap-2">
            <button
              type="submit"
              disabled={uploading}
              className="px-4 py-2 rounded-md text-sm font-medium disabled:opacity-50"
              style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
            >
              {uploading ? "Uploading…" : "Upload resource"}
            </button>
            <button
              type="button"
              onClick={() => setShowUploadForm(false)}
              className="px-4 py-2 rounded-md text-sm font-medium border"
              style={{ borderColor: "var(--ms-border)", color: "var(--ms-ink-soft)" }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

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

      {error && <p className="text-sm mt-4" style={{ color: "var(--ms-danger)" }}>{error}</p>}

      {loading ? (
        <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      ) : resources.length === 0 ? (
        <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>No resources here yet.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {resources.map((r) => {
            const isOwner = r.uploadedBy?._id === user?._id;
            return (
              <div
                key={r._id}
                className="p-5 rounded-lg border"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div
                  className="w-10 h-10 rounded-md flex items-center justify-center mb-3"
                  style={{ backgroundColor: "var(--ms-amber)" + "22" }}
                >
                  <FileText size={18} style={{ color: "var(--ms-amber-dark)" }} />
                </div>
                <p className="font-medium text-sm" style={{ color: "var(--ms-ink)" }}>{r.title}</p>
                <p className="text-xs mt-1" style={{ color: "var(--ms-ink-soft)" }}>
                  {[r.branch, r.subject].filter(Boolean).join(" · ") || "General"}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--ms-ink-soft)" }}>
                  by {r.uploadedBy?.fullName}
                </p>

                <div className="flex items-center justify-between mt-4">
                  {r.visibility === "connection-only" ? (
                    <span className="text-xs flex items-center gap-1" style={{ color: "var(--ms-ink-soft)" }}>
                      <Lock size={12} /> Connections only
                    </span>
                  ) : (
                    <span className="text-xs" style={{ color: "var(--ms-sage)" }}>Public</span>
                  )}
                  <div className="flex gap-2">
                    {isOwner && (
                      <button
                        onClick={() => setSharingResourceId(sharingResourceId === r._id ? null : r._id)}
                        style={{ color: "var(--ms-ink-soft)" }}
                        title="Share with a connection"
                      >
                        <Share2 size={16} />
                      </button>
                    )}
                    <button onClick={() => handleDownload(r._id)} style={{ color: "var(--ms-ink-soft)" }}>
                      <Download size={16} />
                    </button>
                  </div>
                </div>

                {sharingResourceId === r._id && (
                  <div className="mt-3 pt-3 border-t" style={{ borderColor: "var(--ms-border)" }}>
                    <p className="text-xs mb-2" style={{ color: "var(--ms-ink-soft)" }}>Share with:</p>
                    <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                      {connections.length === 0 ? (
                        <p className="text-xs" style={{ color: "var(--ms-ink-soft)" }}>No connections yet</p>
                      ) : (
                        connections.map((c) => {
                          const person = getOtherPerson(c, user?._id);
                          return (
                            <button
                              key={c._id}
                              onClick={() => handleShare(r._id, person._id)}
                              className="text-xs text-left px-2 py-1.5 rounded"
                              style={{ backgroundColor: "var(--ms-surface-alt)", color: "var(--ms-ink)" }}
                            >
                              {person.fullName}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}