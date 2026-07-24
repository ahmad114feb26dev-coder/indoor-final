import React, { useState } from "react";
import { contactApi } from "../services/contactApi";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await contactApi.submitMessage(formData);
      if (res.success) {
        toast.success(res.message);
        setSubmitted(true);
        setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-arenaBlack text-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs text-neonGreen font-mono uppercase tracking-widest">[ GET IN TOUCH ]</span>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-wider text-white">
            CONTACT THE <span className="text-neonGreen">CREASE ARENA</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            Have questions about booking practice venues, corporate tournament rates, or coaching membership? Reach out to our Lahore support desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info Side */}
          <div className="bg-arenaDarkGrey p-8 rounded-2xl border border-arenaMediumGrey space-y-8">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white border-b border-neonGreen/40 pb-3">
              ARENA LOCATION & DESK
            </h2>

            <div className="space-y-6 text-sm text-gray-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase">Arena Address</h4>
                  <p className="text-gray-400">Plot 42, Block C2, Phase 5 DHA, Lahore, Punjab, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase">Phone / WhatsApp</h4>
                  <p className="text-gray-400">+92 300 1234567 / +92 321 9876543</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase">Email Support</h4>
                  <p className="text-gray-400">info@thecreasearena.pk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-arenaBlack border border-neonGreen flex items-center justify-center text-neonGreen shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-white uppercase">Operating Hours</h4>
                  <p className="text-gray-400">Monday – Sunday: 08:00 AM – 12:00 AM (PKT)</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-48 rounded-xl bg-arenaBlack border border-arenaMediumGrey flex items-center justify-center text-center p-4">
              <div className="space-y-1">
                <MapPin className="text-neonGreen mx-auto" size={32} />
                <span className="font-display text-lg text-white block">DHA PHASE 5 LAHORE</span>
                <span className="text-xs text-gray-500 font-mono">Interactive Google Map Placeholder</span>
              </div>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="bg-arenaDarkGrey p-8 rounded-2xl border border-arenaMediumGrey space-y-6">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white border-b border-neonGreen/40 pb-3">
              SEND US A MESSAGE
            </h2>

            {submitted ? (
              <div className="p-8 text-center bg-arenaBlack rounded-xl border border-neonGreen space-y-3">
                <CheckCircle2 size={48} className="text-neonGreen mx-auto" />
                <h3 className="font-display text-2xl uppercase text-white">MESSAGE SENT!</h3>
                <p className="text-sm text-gray-300">
                  Thank you for contacting The Crease Arena. Our desk team in Lahore will respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-neonGreen text-arenaBlack font-bold text-xs rounded-md uppercase"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ali Raza"
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ali@example.com"
                      className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number (PK)</label>
                    <input
                      type="text"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+92 300 1234567"
                      className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Cricket Nets Slot">Cricket Nets Slot</option>
                    <option value="Badminton Booking">Badminton Booking</option>
                    <option value="Corporate League">Corporate League / Event</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your inquiry or question here..."
                    className="w-full bg-arenaBlack border border-arenaMediumGrey rounded-lg px-4 py-2.5 text-sm text-white focus:border-neonGreen focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-neonGreen text-arenaBlack font-display text-lg tracking-wider uppercase rounded-xl hover:shadow-glow transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} /> {submitting ? "Sending..." : "Submit Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
