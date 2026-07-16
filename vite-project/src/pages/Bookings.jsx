import { useState, useEffect, useCallback } from "react";
import { CalendarCheck, Clock, Video, Plus, X } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  addAvailableSlot,
  removeAvailableSlot,
  getMentorSlots,
  bookSlot,
  cancelBooking,
  getMyBookings,
} from "../api/bookings";
import { getMyConnections } from "../api/connections";

function getOtherPerson(connection, myId) {
  return connection.requester?._id === myId ? connection.receiver : connection.requester;
}

export default function Bookings() {
  const { user, setUser } = useAuth();
  const isMentor = user?.role === "mentor";

  const [myBookings, setMyBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [error, setError] = useState("");

  // Mentor-only: apne slots add/remove karna
  const [newSlot, setNewSlot] = useState({ day: "Monday", time: "" });

  // Student-only: apne mentor-connections ke slots dekhna aur book karna
  const [mentorConnections, setMentorConnections] = useState([]);
  const [expandedMentorId, setExpandedMentorId] = useState(null);
  const [mentorSlots, setMentorSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const fetchMyBookings = useCallback(async () => {
    setLoadingBookings(true);
    try {
      const res = await getMyBookings();
      setMyBookings(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoadingBookings(false);
    }
  }, []);

  useEffect(() => {
    fetchMyBookings();
  }, [fetchMyBookings]);

  // Student ke liye: connections mein se sirf mentors nikalo
  useEffect(() => {
    if (isMentor) return;
    getMyConnections()
      .then((res) => {
        const mentors = res.data.data
          .map((c) => getOtherPerson(c, user?._id))
          .filter((p) => p?.role === "mentor");
        setMentorConnections(mentors);
      })
      .catch(() => {});
  }, [isMentor, user?._id]);

  async function handleAddSlot(e) {
    e.preventDefault();
    if (!newSlot.time) return;
    try {
      const res = await addAvailableSlot(newSlot);
      setUser((prev) => ({ ...prev, availableSlots: res.data.data }));
      setNewSlot({ day: "Monday", time: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add slot");
    }
  }

  async function handleRemoveSlot(slotId) {
    try {
      const res = await removeAvailableSlot(slotId);
      setUser((prev) => ({ ...prev, availableSlots: res.data.data }));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to remove slot");
    }
  }

  async function toggleMentorSlots(mentorId) {
    if (expandedMentorId === mentorId) {
      setExpandedMentorId(null);
      return;
    }
    setExpandedMentorId(mentorId);
    setLoadingSlots(true);
    try {
      const res = await getMentorSlots(mentorId);
      setMentorSlots(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load slots");
    } finally {
      setLoadingSlots(false);
    }
  }

  async function handleBookSlot(mentorId, day, time) {
    try {
      await bookSlot({ mentorId, day, time });
      setMentorSlots((prev) => prev.filter((s) => !(s.day === day && s.time === time)));
      fetchMyBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to book slot");
    }
  }

  async function handleCancelBooking(bookingId) {
    try {
      await cancelBooking(bookingId);
      setMyBookings((prev) => prev.filter((b) => b._id !== bookingId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to cancel booking");
    }
  }

  return (
    <DashboardLayout searchPlaceholder="Search mentors to book a session…">
      <h1 className="font-display text-3xl font-semibold" style={{ color: "var(--ms-ink)" }}>
        Bookings
      </h1>
      <p className="text-sm mt-1" style={{ color: "var(--ms-ink-soft)" }}>
        {isMentor ? "Manage your available slots and upcoming sessions." : "Your upcoming sessions and available mentor slots."}
      </p>

      {error && <p className="text-sm mt-4" style={{ color: "var(--ms-danger)" }}>{error}</p>}

      {/* Mentor: manage own slots */}
      {isMentor && (
        <>
          <h2 className="font-display text-lg font-medium mt-8 mb-3" style={{ color: "var(--ms-ink)" }}>
            Your available slots
          </h2>
          <form onSubmit={handleAddSlot} className="flex flex-wrap gap-2 mb-4">
            <select
              value={newSlot.day}
              onChange={(e) => setNewSlot({ ...newSlot, day: e.target.value })}
              className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
              style={{ borderColor: "var(--ms-border)" }}
            >
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <input
              placeholder="e.g. 5:00 PM - 5:30 PM"
              value={newSlot.time}
              onChange={(e) => setNewSlot({ ...newSlot, time: e.target.value })}
              className="px-3 py-2 rounded-md border text-sm outline-none focus:ring-2 flex-1 min-w-[180px]"
              style={{ borderColor: "var(--ms-border)" }}
            />
            <button
              type="submit"
              className="flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium"
              style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
            >
              <Plus size={16} /> Add
            </button>
          </form>

          <div className="flex flex-wrap gap-2 mb-8">
            {(user?.availableSlots || []).length === 0 ? (
              <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>No slots added yet.</p>
            ) : (
              user.availableSlots.map((slot) => (
                <span
                  key={slot._id}
                  className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-md border"
                  style={{
                    borderColor: "var(--ms-border)",
                    color: "var(--ms-ink)",
                    backgroundColor: slot.booked ? "var(--ms-surface-alt)" : "var(--ms-surface)",
                  }}
                >
                  {slot.day} · {slot.time} {slot.booked && "(booked)"}
                  {!slot.booked && (
                    <button onClick={() => handleRemoveSlot(slot._id)}>
                      <X size={12} style={{ color: "var(--ms-danger)" }} />
                    </button>
                  )}
                </span>
              ))
            )}
          </div>
        </>
      )}

      {/* Upcoming sessions — dono roles ke liye */}
      <h2 className="font-display text-lg font-medium mt-4 mb-3" style={{ color: "var(--ms-ink)" }}>
        Upcoming sessions
      </h2>
      {loadingBookings ? (
        <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
      ) : myBookings.filter((b) => b.status === "confirmed").length === 0 ? (
        <div
          className="p-8 rounded-lg border text-center"
          style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
        >
          <CalendarCheck size={24} className="mx-auto" style={{ color: "var(--ms-ink-soft)" }} />
          <p className="text-sm mt-2" style={{ color: "var(--ms-ink-soft)" }}>No sessions booked yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {myBookings.filter((b) => b.status === "confirmed").map((b) => {
            const otherPerson = isMentor ? b.student : b.mentor;
            return (
              <div
                key={b._id}
                className="p-4 rounded-lg border flex items-center justify-between"
                style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md flex items-center justify-center" style={{ backgroundColor: "var(--ms-sage)" + "22" }}>
                    <Video size={18} style={{ color: "var(--ms-sage)" }} />
                  </div>
                  <div>
                    <p className="font-medium text-sm" style={{ color: "var(--ms-ink)" }}>{otherPerson?.fullName}</p>
                    <p className="text-xs flex items-center gap-1" style={{ color: "var(--ms-ink-soft)" }}>
                      <Clock size={12} /> {b.day} · {b.time}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleCancelBooking(b._id)}
                  className="text-xs font-mono px-2 py-1 rounded"
                  style={{ backgroundColor: "var(--ms-danger)" + "11", color: "var(--ms-danger)" }}
                >
                  Cancel
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Student: mentor connections ke slots dekh ke book karna */}
      {!isMentor && (
        <>
          <h2 className="font-display text-lg font-medium mt-10 mb-3" style={{ color: "var(--ms-ink)" }}>
            Book a mentor
          </h2>
          {mentorConnections.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>
              Connect with a mentor first to see their available slots.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {mentorConnections.map((m) => (
                <div
                  key={m._id}
                  className="p-5 rounded-lg border"
                  style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)" }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm" style={{ color: "var(--ms-ink)" }}>{m.fullName}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--ms-ink-soft)" }}>{m.company || "Mentor"}</p>
                    </div>
                    <button
                      onClick={() => toggleMentorSlots(m._id)}
                      className="text-xs font-medium px-3 py-1.5 rounded-md border"
                      style={{ borderColor: "var(--ms-border)", color: "var(--ms-ink)" }}
                    >
                      {expandedMentorId === m._id ? "Hide slots" : "View slots"}
                    </button>
                  </div>

                  {expandedMentorId === m._id && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t" style={{ borderColor: "var(--ms-border)" }}>
                      {loadingSlots ? (
                        <p className="text-xs" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
                      ) : mentorSlots.length === 0 ? (
                        <p className="text-xs" style={{ color: "var(--ms-ink-soft)" }}>No open slots right now.</p>
                      ) : (
                        mentorSlots.map((slot) => (
                          <button
                            key={slot._id}
                            onClick={() => handleBookSlot(m._id, slot.day, slot.time)}
                            className="text-xs px-3 py-1.5 rounded-md border font-medium"
                            style={{ borderColor: "var(--ms-border)", color: "var(--ms-ink)" }}
                          >
                            {slot.day} · {slot.time}
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </DashboardLayout>
  );
}