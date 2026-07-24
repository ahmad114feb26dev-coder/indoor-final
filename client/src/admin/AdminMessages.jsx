import React, { useEffect, useState } from "react";
import { adminApi } from "../services/adminApi";
import { Mail, CheckCircle2, Trash2, Clock, Phone, User } from "lucide-react";
import { toast } from "react-toastify";

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getMessages();
      if (res.success) setMessages(res.data);
    } catch (err) {
      toast.error("Failed to load contact messages");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleRead = async (id) => {
    try {
      const res = await adminApi.toggleMessageRead(id);
      if (res.success) {
        toast.info("Message read status updated");
        fetchMessages();
      }
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;
    try {
      const res = await adminApi.deleteMessage(id);
      if (res.success) {
        toast.success(res.message);
        fetchMessages();
      }
    } catch (err) {
      toast.error("Failed to delete message");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ INBOX MANAGEMENT ]</span>
        <h1 className="font-display text-4xl uppercase tracking-wider text-white">
          CONTACT <span className="text-neonGreen">MESSAGES</span>
        </h1>
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="p-12 text-center text-neonGreen font-display text-xl animate-pulse">
          Loading Inquiries...
        </div>
      ) : messages.length === 0 ? (
        <div className="p-12 text-center bg-arenaDarkGrey rounded-xl border border-arenaMediumGrey text-gray-400">
          No contact inquiries submitted yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`p-6 rounded-2xl border flex flex-col md:flex-row justify-between items-start gap-4 transition-all ${
                msg.isRead
                  ? "bg-arenaDarkGrey/60 border-arenaMediumGrey opacity-75"
                  : "bg-arenaDarkGrey border-neonGreen shadow-glow"
              }`}
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <span className="font-display text-xl uppercase text-white">{msg.name}</span>
                  <span className="text-xs font-mono text-neonGreen font-bold px-2 py-0.5 bg-arenaBlack rounded-full">
                    {msg.subject}
                  </span>
                  {!msg.isRead && (
                    <span className="text-[10px] bg-neonGreen text-arenaBlack font-bold px-2 py-0.5 rounded-full uppercase">
                      New Inquiry
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-400 font-mono">
                  <span className="flex items-center gap-1"><Mail size={12} /> {msg.email}</span>
                  {msg.phone && <span className="flex items-center gap-1"><Phone size={12} /> {msg.phone}</span>}
                  <span className="flex items-center gap-1"><Clock size={12} /> {new Date(msg.createdAt).toLocaleString()}</span>
                </div>

                <p className="text-sm text-gray-200 pt-2 border-t border-arenaMediumGrey leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleRead(msg._id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                    msg.isRead
                      ? "bg-arenaBlack text-gray-400 border border-gray-700"
                      : "bg-neonGreen text-arenaBlack hover:shadow-glow"
                  }`}
                >
                  {msg.isRead ? "Mark Unread" : "Mark Read"}
                </button>
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="p-2 bg-red-950/40 text-red-400 border border-red-800/60 rounded-lg hover:bg-red-600 hover:text-white transition-all"
                  title="Delete Message"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminMessages;
