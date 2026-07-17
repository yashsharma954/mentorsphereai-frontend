import { useState, useEffect, useCallback } from "react";
import { Send, MessageCircle } from "lucide-react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  sendMessage as sendMessageApi,
  getConversation,
  getAllConversations,
  markMessagesAsRead,
} from "../api/messages";
import { getMyConnections } from "../api/connections";

function getOtherPerson(connection, myId) {
  return connection.requester?._id === myId ? connection.receiver : connection.requester;
}

export default function Messages() {
  const { user } = useAuth();
  const [contacts, setContacts] = useState([]); // Connections + conversations merged
  const [activeId, setActiveId] = useState(null);
  const [Messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [error, setError] = useState("");

  // Connections (jinse baat kar sakte ho) + Conversations (jinse baat ho chuki hai) ko merge karo
  const loadContacts = useCallback(async () => {
    setLoadingContacts(true);
    try {
      const [connRes, convoRes] = await Promise.all([
        getMyConnections(),
        getAllConversations(),
      ]);

      const conversationMap = new Map(convoRes.data.data.map((c) => [c._id, c]));

      const merged = connRes.data.data.map((connection) => {
        const person = getOtherPerson(connection, user?._id);
        const existingConvo = conversationMap.get(person?._id);
        return {
          id: person?._id,
          name: person?.fullName,
          Role: person?.Role,
          avatar: person?.avatar,
          lastMessage: existingConvo?.lastMessage || "Say hello 👋",
          lastMessageAt: existingConvo?.lastMessageAt,
          unreadCount: existingConvo?.unreadCount || 0,
        };
      });

      // Sabse recent conversation upar, jinhone abhi tak baat nahi ki woh neeche
      merged.sort((a, b) => new Date(b.lastMessageAt || 0) - new Date(a.lastMessageAt || 0));

      setContacts(merged);
      if (merged.length > 0 && !activeId) {
        setActiveId(merged[0].id);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load conversations");
    } finally {
      setLoadingContacts(false);
    }
  }, [user?._id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  // Active conversation change hote hi uske Messages fetch karo aur read mark karo
  useEffect(() => {
    if (!activeId) return;

    async function loadMessages() {
      setLoadingMessages(true);
      try {
        const res = await getConversation(activeId);
        setMessages(res.data.data);
        await markMessagesAsRead(activeId);
        setContacts((prev) =>
          prev.map((c) => (c.id === activeId ? { ...c, unreadCount: 0 } : c))
        );
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load Messages");
      } finally {
        setLoadingMessages(false);
      }
    }
    loadMessages();
  }, [activeId]);

  async function handleSend(e) {
    e.preventDefault();
    if (!draft.trim() || !activeId) return;

    const content = draft;
    setDraft("");
    try {
      const res = await sendMessageApi({ receiverId: activeId, content });
      setMessages((prev) => [...prev, res.data.data]);
      // Contact list ka "last message" bhi turant update kar do
      setContacts((prev) =>
        prev.map((c) =>
          c.id === activeId ? { ...c, lastMessage: content, lastMessageAt: new Date() } : c
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send message");
      setDraft(content); // fail hone pe wapas input mein daal do
    }
  }

  const activeContact = contacts.find((c) => c.id === activeId);

  return (
    <DashboardLayout searchPlaceholder="Search conversations…">
      <h1 className="font-display text-3xl font-semibold mb-6" style={{ color: "var(--ms-ink)" }}>
        Messages
      </h1>

      {error && (
        <p className="text-sm mb-3" style={{ color: "var(--ms-danger)" }}>{error}</p>
      )}

      <div
        className="rounded-lg border grid grid-cols-1 md:grid-cols-3 overflow-hidden"
        style={{ backgroundColor: "var(--ms-surface)", borderColor: "var(--ms-border)", height: "60vh" }}
      >
        {/* Conversation list */}
        <div className="border-r overflow-y-auto" style={{ borderColor: "var(--ms-border)" }}>
          {loadingContacts ? (
            <p className="px-4 py-3 text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
          ) : contacts.length === 0 ? (
            <p className="px-4 py-3 text-sm" style={{ color: "var(--ms-ink-soft)" }}>
              No Connections yet — connect with someone to start chatting.
            </p>
          ) : (
            contacts.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className="w-full text-left px-4 py-3 border-b flex flex-col gap-0.5"
                style={{
                  borderColor: "var(--ms-border)",
                  backgroundColor: activeId === c.id ? "var(--ms-surface-alt)" : "transparent",
                }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>{c.name}</span>
                  {c.unreadCount > 0 && (
                    <span
                      className="text-xs px-1.5 rounded-full font-medium"
                      style={{ backgroundColor: "var(--ms-amber)", color: "var(--ms-ink)" }}
                    >
                      {c.unreadCount}
                    </span>
                  )}
                </div>
                <span className="text-xs truncate" style={{ color: "var(--ms-ink-soft)" }}>{c.lastMessage}</span>
              </button>
            ))
          )}
        </div>

        {/* Chat window */}
        <div className="md:col-span-2 flex flex-col">
          {!activeContact ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Select a conversation</p>
            </div>
          ) : (
            <>
              <div className="px-4 py-3 border-b" style={{ borderColor: "var(--ms-border)" }}>
                <span className="text-sm font-medium" style={{ color: "var(--ms-ink)" }}>
                  {activeContact.name}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {loadingMessages ? (
                  <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>Loading…</p>
                ) : Messages.length === 0 ? (
                  <p className="text-sm" style={{ color: "var(--ms-ink-soft)" }}>
                    No Messages yet. Say hello!
                  </p>
                ) : (
                  Messages.map((m) => {
                    const isMe = m.sender === user?._id;
                    return (
                      <div key={m._id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                        <div
                          className="max-w-xs px-3 py-2 rounded-lg text-sm"
                          style={{
                            backgroundColor: isMe ? "var(--ms-ink)" : "var(--ms-surface-alt)",
                            color: isMe ? "#fff" : "var(--ms-ink)",
                          }}
                        >
                          {m.content}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={handleSend} className="p-3 border-t flex gap-2" style={{ borderColor: "var(--ms-border)" }}>
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message…"
                  className="flex-1 px-3 py-2 rounded-md border text-sm outline-none focus:ring-2"
                  style={{ borderColor: "var(--ms-border)" }}
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-md flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "var(--ms-ink)", color: "#fff" }}
                >
                  <Send size={16} />
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <p className="text-xs mt-3 flex items-center gap-1.5" style={{ color: "var(--ms-ink-soft)" }}>
        <MessageCircle size={12} />
        Messages refresh on send/select — connect Socket.IO next for live real-time updates.
      </p>
    </DashboardLayout>
  );
}