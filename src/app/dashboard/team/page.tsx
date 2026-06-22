"use client";

import React, { useState } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import { Users, UserPlus, Trash2, Shield, X, Mail } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function TeamManagement() {
  const { teamMembers, inviteTeamMember, deleteTeamMember } = useSocialSync();
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"Admin" | "Editor" | "Viewer">("Editor");

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) return;
    inviteTeamMember(inviteName, inviteEmail, inviteRole);
    setInviteName("");
    setInviteEmail("");
    setInviteRole("Editor");
    setShowInviteModal(false);
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "Admin": return "bg-indigo-500/10 text-indigo-500";
      case "Editor": return "bg-emerald-500/10 text-emerald-500";
      case "Viewer": return "bg-amber-500/10 text-amber-500";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Team Management
          </h1>
          <p className="text-sm text-muted-foreground">Invite collaborators, assign roles, and manage workspace permissions.</p>
        </div>
        <button
          onClick={() => setShowInviteModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <UserPlus size={16} />
          <span>Invite Member</span>
        </button>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { role: "Admin", desc: "Full workspace access including billing, team management, and publishing.", permissions: ["Publish", "Schedule", "Manage Team", "Billing"] },
          { role: "Editor", desc: "Can create, edit, and publish posts. Cannot manage billing or team.", permissions: ["Publish", "Schedule"] },
          { role: "Viewer", desc: "Read-only access to drafts and published content. Cannot publish.", permissions: ["View Drafts", "View Analytics"] },
        ].map((r) => (
          <div key={r.role} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield size={16} className="text-violet-600" />
              <h4 className="font-bold text-sm">{r.role}</h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">{r.desc}</p>
            <div className="flex flex-wrap gap-1.5">
              {r.permissions.map((p, i) => (
                <span key={i} className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-muted text-muted-foreground">
                  {p}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 lg:px-6 py-4 border-b border-border bg-muted/20 flex items-center justify-between">
          <h3 className="font-bold text-sm uppercase tracking-wider">Active Members ({teamMembers.length})</h3>
        </div>

        <div className="divide-y divide-border/60">
          {teamMembers.map((member) => (
            <div key={member.id} className="px-5 lg:px-6 py-4 flex items-center justify-between hover:bg-muted/10 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600/10 to-purple-600/10 flex items-center justify-center text-violet-600 font-bold text-sm shrink-0">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">{member.name}</h4>
                  <p className="text-xs text-muted-foreground">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${getRoleBadge(member.role)}`}>
                  {member.role}
                </span>
                <span className={`text-[10px] font-semibold ${
                  member.status === "Active" ? "text-emerald-500" : "text-amber-500"
                }`}>
                  {member.status}
                </span>
                <button
                  onClick={() => deleteTeamMember(member.id)}
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                  title="Remove member"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowInviteModal(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border/60 w-full max-w-md rounded-2xl shadow-xl p-5 lg:p-6 relative z-10"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-lg">Invite Team Member</h3>
              <button onClick={() => setShowInviteModal(false)} className="p-1 rounded hover:bg-muted text-muted-foreground">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleInvite} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    required
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Send Invitation
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
