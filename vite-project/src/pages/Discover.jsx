// import { useState, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { GraduationCap, Search as SearchIcon } from "lucide-react";
// import DashboardLayout from "../components/DashboardLayout";
// import { useAuth } from "../context/AuthContext";
// import { searchUsers } from "../api/auth";
// import { sendConnectionRequest } from "../api/connections";

// const RoleOptions = [
//   { value: "", label: "All Roles" },
//   { value: "student", label: "Students" },
//   { value: "mentor", label: "Mentors" },
//   { value: "recruiter", label: "Recruiters" },
// ];

// export default function Discover() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   const [filters, setFilters] = useState({ Role: "", branch: "", skills: "", name: "" });
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [connectedIds, setConnectedIds] = useState([]);

//   const fetchUsers = useCallback(async () => {
//     setLoading(true);
//     setError("");
//     try {
//       const params = {};
//       if (filters.Role) params.Role = filters.Role;
//       if (filters.branch) params.branch = filters.branch;
//       if (filters.skills) params.skills = filters.skills;
//       if (filters.name) params.name = filters.name;

//       const res = await searchUsers(params);
//       setUsers(res.data.data.filter((u) => u._id !== user?._id));
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to load users");
//     } finally {
//       setLoading(false);
//     }
//   }, [filters, user?._id]);

//   useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   async function handleConnect(e, targetUserId) {
//     e.stopPropagation(); // card click (view Profile) trigger na ho
//     try {
//       await sendConnectionRequest({ receiverId: targetUserId });
//       setConnectedIds((prev) => [...prev, targetUserId]);
//     } catch (err) {
//       if (err.response?.status === 409) setConnectedIds((prev) => [...prev, targetUserId]);
//     }
//   }

//   return (
//     <DashboardLayout searchPlaceholder="Search mentors by branch or skill…">
//       <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
//         Discover
//       </h1>
//       <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
//         Browse students, mentors, and recruiters on the platform.
//       </p>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-2 mt-6">
//         <div className="relative flex-1 min-w-[200px]">
//           <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
//           <input
//             placeholder="Search by name…"
//             value={filters.name}
//             onChange={(e) => setFilters({ ...filters, name: e.target.value })}
//             className="w-full pl-9 pr-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//             style={{ borderColor: "var(--ms-border)" }}
//           />
//         </div>
//         <select
//           value={filters.Role}
//           onChange={(e) => setFilters({ ...filters, Role: e.target.value })}
//           className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
//           style={{ borderColor: "var(--ms-border)" }}
//         >
//           {RoleOptions.map((r) => (
//             <option key={r.value} value={r.value}>{r.label}</option>
//           ))}
//         </select>
//         <input
//           placeholder="Branch"
//           value={filters.branch}
//           onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
//           className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 w-32"
//           style={{ borderColor: "var(--ms-border)" }}
//         />
//         <input
//           placeholder="Skill (e.g. React)"
//           value={filters.skills}
//           onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
//           className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 w-40"
//           style={{ borderColor: "var(--ms-border)" }}
//         />
//       </div>

//       {error && <p className="text-sm mt-4" style={{ color: "var(--ms-danger)" }}>{error}</p>}

//       {loading ? (
//         <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
//       ) : users.length === 0 ? (
//         <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>No users match these filters.</p>
//       ) : (
//         <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
//           {users.map((u) => (
//             <div
//               key={u._id}
//               onClick={() => navigate(`/users/${u._id}`)}
//               className="p-5 rounded-lg border cursor-pointer hover:shadow-md transition-shadow"
//               style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
//             >
//               <div className="flex items-center gap-3">
//                 <div
//                   className="w-11 h-11 rounded-full flex items-center justify-center overflow-hidden shrink-0"
//                   style={{ backgroundColor: "var(--ms-amber)" + "22" }}
//                 >
//                   {u.avatar ? (
//                     <img src={u.avatar} alt={u.fullName} className="w-full h-full object-cover" />
//                   ) : (
//                     <GraduationCap size={18} style={{ color: "var(--ms-amber-dark)" }} />
//                   )}
//                 </div>
//                 <div className="min-w-0">
//                   <p className="text-sm font-medium truncate" style={{ color: "var(--ms-ink)" }}>{u.fullName}</p>
//                   <p className="text-xs capitalize truncate" style={{ color: "var(--ms-ink-soft)" }}>
//                     {u.Role} {u.branch ? `· ${u.branch}` : u.company ? `· ${u.company}` : u.companyName ? `· ${u.companyName}` : ""}
//                   </p>
//                 </div>
//               </div>
//               <button
//                 onClick={(e) => handleConnect(e, u._id)}
//                 disabled={connectedIds.includes(u._id)}
//                 className="w-full mt-3 text-xs font-medium py-1.5 rounded-md disabled:opacity-50"
//                 style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
//               >
//                 {connectedIds.includes(u._id) ? "Request Sent" : "Connect"}
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </DashboardLayout>
//   );
// }

import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Search as SearchIcon } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { searchUsers } from "../api/auth";
import { sendConnectionRequest, getMyConnections, getSentRequests } from "../api/connections";

const roleOptions = [
  { value: "", label: "All roles" },
  { value: "student", label: "Students" },
  { value: "mentor", label: "Mentors" },
  { value: "recruiter", label: "Recruiters" },
];

export default function Discover() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({ role: "", branch: "", skills: "", name: "" });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Backend se already-connected aur pending-sent IDs — Set() fast lookup ke liye
  const [acceptedIds, setAcceptedIds] = useState(new Set());
  const [pendingIds, setPendingIds] = useState(new Set());
  const [justSentIds, setJustSentIds] = useState(new Set()); // isi session mein abhi-abhi bheja

  function getOtherPerson(connection) {
    return connection.requester?._id === user?._id ? connection.receiver : connection.requester;
  }

  // Connection status ek baar fetch kar lo — page load pe
  const loadConnectionStatus = useCallback(async () => {
    try {
      const [connRes, sentRes] = await Promise.all([getMyConnections(), getSentRequests()]);
      setAcceptedIds(new Set(connRes.data.data.map((c) => getOtherPerson(c)?._id)));
      setPendingIds(new Set(sentRes.data.data.map((c) => c.receiver?._id)));
    } catch (err) {
      // silent fail — status na milne se poora page nahi rukna chahiye
    }
  }, [user?._id]);

  useEffect(() => {
    loadConnectionStatus();
  }, [loadConnectionStatus]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      if (filters.role) params.role = filters.role;
      if (filters.branch) params.branch = filters.branch;
      if (filters.skills) params.skills = filters.skills;
      if (filters.name) params.name = filters.name;

      const res = await searchUsers(params);
      setUsers(res.data.data.filter((u) => u._id !== user?._id));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [filters, user?._id]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  async function handleConnect(e, targetUserId) {
    e.stopPropagation(); // card click (view profile) trigger na ho
    try {
      await sendConnectionRequest({ receiverId: targetUserId });
      setJustSentIds((prev) => new Set(prev).add(targetUserId));
    } catch (err) {
      if (err.response?.status === 409) {
        setJustSentIds((prev) => new Set(prev).add(targetUserId));
      }
    }
  }

  return (
    <DashboardLayout searchPlaceholder="Search mentors by branch or skill…">
      <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
        Discover
      </h1>
      <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
        Browse students, mentors, and recruiters on the platform.
      </p>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mt-6">
        <div className="relative flex-1 min-w-[200px]">
          <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
          <input
            placeholder="Search by name…"
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
            className="w-full pl-9 pr-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
            style={{ borderColor: "var(--ms-border)" }}
          />
        </div>
        <select
          value={filters.role}
          onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
          style={{ borderColor: "var(--ms-border)" }}
        >
          {roleOptions.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
        <input
          placeholder="Branch"
          value={filters.branch}
          onChange={(e) => setFilters({ ...filters, branch: e.target.value })}
          className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 w-32"
          style={{ borderColor: "var(--ms-border)" }}
        />
        <input
          placeholder="Skill (e.g. React)"
          value={filters.skills}
          onChange={(e) => setFilters({ ...filters, skills: e.target.value })}
          className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 w-40"
          style={{ borderColor: "var(--ms-border)" }}
        />
      </div>

      {error && <p className="text-sm mt-4" style={{ color: "var(--ms-danger)" }}>{error}</p>}

      {loading ? (
        <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      ) : users.length === 0 ? (
        <p className="text-sm mt-6" style={{ color: "var(--ms-ink-soft)" }}>No users match these filters.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
          {users.map((u) => {
            const isAccepted = acceptedIds.has(u._id);
            const isPending = pendingIds.has(u._id) || justSentIds.has(u._id);

            return (
              <div
                key={u._id}
                onClick={() => navigate(`/users/${u._id}`)}
                className="p-5 rounded-lg border cursor-pointer hover:shadow-md transition-shadow"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center overflow-hidden shrink-0"
                    style={{ backgroundColor: "var(--ms-amber)" + "22" }}
                  >
                    {u.avatar ? (
                      <img src={u.avatar} alt={u.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <GraduationCap size={18} style={{ color: "var(--ms-amber-dark)" }} />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "var(--ms-ink)" }}>{u.fullName}</p>
                    <p className="text-xs capitalize truncate" style={{ color: "var(--ms-ink-soft)" }}>
                      {u.role} {u.branch ? `· ${u.branch}` : u.company ? `· ${u.company}` : u.companyName ? `· ${u.companyName}` : ""}
                    </p>
                  </div>
                </div>

                {isAccepted ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/messages");
                    }}
                    className="w-full mt-3 text-xs font-medium py-1.5 rounded-md"
                    style={{ backgroundColor: "var(--ms-sage)" + "22", color: "var(--ms-sage)" }}
                  >
                    Connected · Message
                  </button>
                ) : isPending ? (
                  <button
                    disabled
                    className="w-full mt-3 text-xs font-medium py-1.5 rounded-md opacity-50"
                    style={{ backgroundColor: "var(--ms-surface-alt)", color: "var(--ms-ink-soft)" }}
                  >
                    Request Sent
                  </button>
                ) : (
                  <button
                    onClick={(e) => handleConnect(e, u._id)}
                    className="w-full mt-3 text-xs font-medium py-1.5 rounded-md"
                    style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
                  >
                    Connect
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}