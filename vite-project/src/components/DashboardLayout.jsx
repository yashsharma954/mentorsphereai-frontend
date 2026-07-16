import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Compass,
  Users,
  MessageCircle,
  FileText,
  CalendarCheck,
  UserCircle,
  Search,
  LogOut,
  UserPlus,
  Bell,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { searchUsers } from "../api/auth";
import { sendConnectionRequest } from "../api/connections";
import { getNotifications, markAsRead, markAllAsRead } from "../api/notifications";

// Notification type ke hisaab se kis page pe le jaana hai
const notificationRoutes = {
  connection_request: "/connections",
  connection_accepted: "/connections",
  new_message: "/messages",
  booking_confirmed: "/bookings",
  booking_cancelled: "/bookings",
  resource_shared: "/resources",
};

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Discover", icon: Compass, path: "/discover" },
  { label: "Connections", icon: Users, path: "/connections" },
  { label: "Messages", icon: MessageCircle, path: "/messages" },
  { label: "Resources", icon: FileText, path: "/resources" },
  { label: "Bookings", icon: CalendarCheck, path: "/bookings", hideFor: ["recruiter"] },
  { label: "Profile", icon: UserCircle, path: "/profile" },
];

export default function DashboardLayout({ children, searchPlaceholder = "Search mentors by branch or skill…" }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [connectedIds, setConnectedIds] = useState([]); // jinko already request bhej di, button disable karne ke liye
  const [connectError, setConnectError] = useState("");
  const dropdownRef = useRef(null);

  const [notifications, setNotifications] = useState([]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const notifDropdownRef = useRef(null);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const initials = user?.fullName
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  async function loadNotifications() {
    try {
      const res = await getNotifications();
      setNotifications(res.data.data);
    } catch (err) {
      // Silent fail — notification load fail hone se poora dashboard nahi rukna chahiye
    }
  }

  // Mount pe fetch, fir har 15 second mein poll karo (Socket.IO aane tak yeh kaam chalayega)
  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 15000);
    return () => clearInterval(interval);
  }, []);

  // Dropdown ke bahar click karne pe band ho jaye
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifDropdownRef.current && !notifDropdownRef.current.contains(e.target)) {
        setShowNotifDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleNotificationClick(notification) {
    if (!notification.read) {
      try {
        await markAsRead(notification._id);
        setNotifications((prev) =>
          prev.map((n) => (n._id === notification._id ? { ...n, read: true } : n))
        );
      } catch (err) {
        // ignore
      }
    }
    setShowNotifDropdown(false);
    const path = notificationRoutes[notification.type];
    if (path) navigate(path);
  }

  async function handleMarkAllRead() {
    try {
      await markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      // ignore
    }
  }

  // Debounced search — har keystroke pe nahi, 400ms rukne ke baad hi API call
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await searchUsers({ name: query });
        const filtered = res.data.data.filter((u) => u._id !== user?._id);
        setResults(filtered);
        setShowDropdown(true);
      } catch (err) {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, user?._id]);

  async function handleConnect(targetUserId) {
    setConnectError("");
    try {
      await sendConnectionRequest({ receiverId: targetUserId });
      setConnectedIds((prev) => [...prev, targetUserId]);
    } catch (err) {
      if (err.response?.status === 409) {
        // Request already exists — yeh actual error nahi hai, "already sent" jaisa treat karo
        setConnectedIds((prev) => [...prev, targetUserId]);
      } else {
        // Yeh asli error hai — chhupana nahi, dikhana hai taaki debug ho sake
        console.error("Connection request failed:", err.response?.data || err.message);
        setConnectError(err.response?.data?.message || "Failed to send request. Check console.");
      }
    }
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--ms-bg)" }}>
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 shrink-0" style={{ backgroundColor: "var(--ms-sidebar)" }}>
        <div className="px-6 py-6 flex items-center gap-2">
          <GraduationCap size={22} style={{ color: "var(--ms-amber)" }} />
          <span className="font-display text-lg font-semibold text-white">MentorSphere</span>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {navItems
            .filter((item) => !item.hideFor?.includes(user?.role))
            .map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? "rgba(227,169,63,0.15)" : "transparent",
                  color: active ? "var(--ms-amber)" : "#AEB6C7",
                }}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-6 py-5 text-sm border-t w-full text-left"
          style={{ color: "#AEB6C7", borderColor: "rgba(255,255,255,0.08)" }}
        >
          <LogOut size={16} />
          Log out
        </button>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-8 py-4 border-b"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <div className="relative w-full max-w-sm" ref={dropdownRef}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ms-ink-soft)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => query.trim().length >= 2 && setShowDropdown(true)}
              onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
              placeholder={searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
              style={{ borderColor: "var(--ms-border)" }}
            />

            {showDropdown && (
              <div
                className="absolute top-full left-0 right-0 mt-2 rounded-md border shadow-lg overflow-hidden z-10"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                {connectError && (
                  <p className="px-4 py-2 text-xs" style={{ color: "var(--ms-danger)", backgroundColor: "var(--ms-danger)" + "11" }}>
                    {connectError}
                  </p>
                )}
                {searching ? (
                  <p className="px-4 py-3 text-sm" style={{ color: "var(--ms-ink-soft)" }}>Searching…</p>
                ) : results.length === 0 ? (
                  <p className="px-4 py-3 text-sm" style={{ color: "var(--ms-ink-soft)" }}>No users found</p>
                ) : (
                  results.map((person) => (
                    <div
                      key={person._id}
                      className="flex items-center justify-between px-4 py-2.5 border-b last:border-b-0"
                      style={{ borderColor: "var(--ms-border)" }}
                    >
                      <div
                        onClick={() => {
                          setShowDropdown(false);
                          navigate(`/users/${person._id}`);
                        }}
                        className="cursor-pointer"
                      >
                        <p className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>{person.fullName}</p>
                        <p className="text-xs capitalize" style={{ color: "var(--ms-ink-soft)" }}>
                          {person.role} {person.branch ? `· ${person.branch}` : person.company ? `· ${person.company}` : ""}
                        </p>
                      </div>
                      <button
                        onMouseDown={(e) => e.preventDefault()} // input ko blur hone se roko taaki click cancel na ho
                        onClick={() => handleConnect(person._id)}
                        disabled={connectedIds.includes(person._id)}
                        className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-md disabled:opacity-50"
                        style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
                      >
                        <UserPlus size={12} />
                        {connectedIds.includes(person._id) ? "Sent" : "Connect"}
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <div className="relative" ref={notifDropdownRef}>
              <button
                onClick={() => setShowNotifDropdown((prev) => !prev)}
                className="relative w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--ms-surface-alt)" }}
              >
                <Bell size={18} style={{ color: "var(--ms-ink-soft)" }} />
                {unreadCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-[10px] font-medium flex items-center justify-center"
                    style={{ backgroundColor: "var(--ms-danger)", color: "#fff" }}
                  >
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div
                  className="absolute top-full right-0 mt-2 w-80 rounded-md border shadow-lg overflow-hidden z-20"
                  style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
                >
                  <div
                    className="flex items-center justify-between px-4 py-2.5 border-b"
                    style={{ borderColor: "var(--ms-border)" }}
                  >
                    <span className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllRead}
                        className="text-xs font-medium"
                        style={{ color: "var(--ms-amber-dark)" }}
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <p className="px-4 py-6 text-sm text-center" style={{ color: "var(--ms-ink-soft)" }}>
                        No notifications yet
                      </p>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n._id}
                          onClick={() => handleNotificationClick(n)}
                          className="w-full text-left px-4 py-3 border-b last:border-b-0 flex gap-2"
                          style={{
                            borderColor: "var(--ms-border)",
                            backgroundColor: n.read ? "transparent" : "var(--ms-amber)" + "11",
                          }}
                        >
                          {!n.read && (
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                              style={{ backgroundColor: "var(--ms-amber-dark)" }}
                            />
                          )}
                          <div className={n.read ? "ml-3.5" : ""}>
                            <p className="text-sm" style={{ color: "var(--ms-ink)" }}>{n.message}</p>
                            <p className="text-xs mt-0.5" style={{ color: "var(--ms-ink-soft)" }}>
                              {new Date(n.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-medium text-sm shrink-0 overflow-hidden"
              style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
            >
              {user?.avatar ? (
                <img src={user.avatar} alt={user.fullName} className="w-full h-full object-cover" />
              ) : (
                initials || "?"
              )}
            </div>
          </div>
        </header>

        <main className="px-8 py-8 w-full">{children}</main>
      </div>
    </div>
  );
}