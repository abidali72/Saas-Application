"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageSquare, MapPin, Send, HelpCircle, CheckCircle } from "lucide-react";
import { useSocialSync } from "@/context/SocialSyncContext";

export default function Contact() {
  const { addNotification } = useSocialSync();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    addNotification("success", `Contact form received from ${formData.name} (${formData.email}). We'll get back to you shortly!`);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
          Get in Touch
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">We'd love to hear from you</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Have a question about features, pricing, or custom Enterprise billing? Send us a message and our support team will reply within 2 hours.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-extrabold mb-6">Contact Channels</h2>

          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <h4 className="font-bold text-sm">Email Support</h4>
              <p className="text-xs text-muted-foreground mt-0.5">Replies in 2 hours</p>
              <a href="mailto:support@socialsync.io" className="text-sm font-semibold text-transparent bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text block mt-1 hover:underline">
                support@socialsync.io
              </a>
            </div>
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shrink-0">
              <MessageSquare size={18} />
            </div>
            <div>
              <h4 className="font-bold text-sm">Interactive Live Chat</h4>
              <p className="text-xs text-muted-foreground mt-0.5">Available for Pro & Business plans</p>
              <span className="text-sm font-semibold text-foreground block mt-1">
                Active in dashboard
              </span>
            </div>
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 flex items-start space-x-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shrink-0">
              <MapPin size={18} />
            </div>
            <div>
              <h4 className="font-bold text-sm">HQ Office</h4>
              <p className="text-xs text-muted-foreground mt-0.5">SocialSync Inc.</p>
              <span className="text-sm text-muted-foreground block mt-1 font-medium">
                100 Pine Street, Suite 1200,<br />San Francisco, CA 94111
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 p-6 md:p-8 relative"
        >
          <h2 className="text-2xl font-extrabold mb-6">Send Message</h2>

          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white mx-auto shadow-lg">
                <CheckCircle size={36} />
              </div>
              <h3 className="font-bold text-xl">Message Sent Successfully!</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Thank you for contacting us. A support representative will review your message and email you a response shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background focus:ring-1 focus:ring-violet-500 focus:outline-none text-sm transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background focus:ring-1 focus:ring-violet-500 focus:outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Inquiry about Pro Plan billing"
                  className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background focus:ring-1 focus:ring-violet-500 focus:outline-none text-sm transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail your request..."
                  className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background focus:ring-1 focus:ring-violet-500 focus:outline-none text-sm resize-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Send Message</span>
                <Send size={14} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
