"use client";

import React from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Link2, Facebook, Instagram, Linkedin, Twitter, Youtube,
  XCircle, Users, ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

const platformMeta: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
  facebook: { icon: <Facebook size={20} />, color: "text-[#1877f2]", bg: "bg-[#1877f2]/10" },
  instagram: { icon: <Instagram size={20} />, color: "text-[#e1306c]", bg: "bg-[#e1306c]/10" },
  linkedin: { icon: <Linkedin size={20} />, color: "text-[#0077b5]", bg: "bg-[#0077b5]/10" },
  twitter: { icon: <Twitter size={20} />, color: "text-[#1da1f2]", bg: "bg-[#1da1f2]/10" },
  tiktok: { icon: <span className="font-black text-sm">TT</span>, color: "text-foreground", bg: "bg-muted" },
  pinterest: { icon: <span className="font-black text-sm">Pi</span>, color: "text-[#bd081c]", bg: "bg-[#bd081c]/10" },
  youtube: { icon: <Youtube size={20} />, color: "text-[#ff0000]", bg: "bg-[#ff0000]/10" },
};

export default function ConnectedAccounts() {
  const { connectedAccounts, toggleAccountConnection } = useSocialSync();

  const connectedCount = connectedAccounts.filter(a => a.connected).length;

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
            Connected Accounts
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your social platform integrations. {connectedCount} of {connectedAccounts.length} channels are active.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600/10 to-purple-600/10 text-violet-600 px-4 py-2 rounded-xl text-xs font-bold w-fit border border-violet-500/20">
          <Link2 size={14} />
          <span>{connectedCount} Active Connections</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {connectedAccounts.map((account) => {
          const meta = platformMeta[account.platform] || platformMeta.tiktok;
          return (
            <motion.div
              key={account.id}
              variants={itemVariants}
              className={`bg-card border rounded-2xl p-5 lg:p-6 shadow-sm transition-all relative overflow-hidden flex flex-col justify-between min-h-[220px] ${
                account.connected
                  ? "border-violet-500/30 shadow-violet-500/5"
                  : "border-border/60 hover:border-muted-foreground/30"
              }`}
            >
              {account.connected && (
                <div className="absolute top-4 right-4">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${meta.bg} ${meta.color} flex items-center justify-center shrink-0`}>
                    {meta.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base text-foreground truncate">{account.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{account.handle}</p>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-0.5 inline-block">
                      {account.platform}
                    </span>
                  </div>
                </div>

                {account.connected && (
                  <div className="flex items-center gap-4 mb-5 text-xs text-muted-foreground font-semibold">
                    <div className="flex items-center gap-1.5">
                      <Users size={12} />
                      <span className="text-foreground font-bold">{account.followers.toLocaleString()}</span>
                      <span>followers</span>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => toggleAccountConnection(account.id)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  account.connected
                    ? "bg-rose-500/10 text-rose-500 border border-rose-500/20 hover:bg-rose-500/20"
                    : "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                {account.connected ? (
                  <>
                    <XCircle size={14} />
                    <span>Disconnect</span>
                  </>
                ) : (
                  <>
                    <Link2 size={14} />
                    <span>Connect via OAuth</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div variants={itemVariants} className="bg-muted/30 border border-border/60 rounded-2xl p-5 lg:p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-600/10 to-purple-600/10 flex items-center justify-center text-violet-600 shrink-0">
          <ExternalLink size={18} />
        </div>
        <div>
          <h4 className="font-bold text-sm text-foreground mb-1">Secure OAuth 2.0 Integration</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            When you click Connect, you are redirected to the platform's official authentication page. SocialSync never stores
            your social media passwords. You can revoke access at any time from this panel or directly from your social account settings.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
