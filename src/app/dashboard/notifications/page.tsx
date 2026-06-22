"use client";

import React, { useState } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Bell, Check, AlertTriangle, Info, XCircle,
  CheckSquare, Sparkles, Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function NotificationsPage() {
  const {
    notifications,
    markNotificationAsRead,
    clearNotifications,
    addNotification
  } = useSocialSync();

  const [activeFilter, setActiveFilter] = useState<"all" | "unread" | "read">("all");
  const [activeType, setActiveType] = useState<"all" | "info" | "success" | "warning" | "error">("all");

  const unreadCount = notifications.filter(n => !n.read).length;
  const readCount = notifications.filter(n => n.read).length;

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === "unread" && n.read) return false;
    if (activeFilter === "read" && !n.read) return false;
    if (activeType !== "all" && n.type !== activeType) return false;
    return true;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <Check className="text-emerald-500" size={18} />;
      case "warning":
        return <AlertTriangle className="text-amber-500" size={18} />;
      case "error":
        return <XCircle className="text-rose-500" size={18} />;
      case "info":
      default:
        return <Info className="text-blue-500" size={18} />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "success":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20";
      case "warning":
        return "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20";
      case "error":
        return "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20";
      case "info":
      default:
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
    }
  };

  const handleGenerateTestNotification = () => {
    const types: ("success" | "info" | "warning" | "error")[] = ["success", "info", "warning", "error"];
    const messages = [
      "New follower milestones achieved on Instagram Business account!",
      "Analytics report for June 2026 is now ready to download.",
      "Connection to TikTok account expired. Please reconnect.",
      "Failed to publish post to LinkedIn due to network timeout.",
      "Alice Smith accepted the invitation to join your workspace.",
      "Billing update: Invoice INV-003 has been successfully processed."
    ];

    const randomType = types[Math.floor(Math.random() * types.length)];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    addNotification(randomType, randomMessage);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Workspace Notifications
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Stay up to date with publishing reports, workspace changes, and analytics insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleGenerateTestNotification}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-violet-500/20 bg-violet-500/5 hover:bg-violet-500/10 text-violet-600 transition-all duration-200 active:scale-[0.98]"
          >
            <Sparkles size={14} />
            <span>Generate Test Alert</span>
          </button>

          {unreadCount > 0 && (
            <button
              onClick={clearNotifications}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <CheckSquare size={14} />
              <span>Mark All Read</span>
            </button>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border/60 p-4 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-xl text-violet-600">
            <Bell size={20} />
          </div>
          <div>
            <span className="text-xs text-muted-foreground font-semibold block">Total Alerts</span>
            <span className="text-2xl font-bold">{notifications.length}</span>
          </div>
        </div>

        <div className="bg-card border border-border/60 p-4 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500">
            <AlertTriangle size={20} />
          </div>
          <div>
            <span className="text-xs text-muted-foreground font-semibold block">Unread Alerts</span>
            <span className="text-2xl font-bold text-amber-500">{unreadCount}</span>
          </div>
        </div>

        <div className="bg-card border border-border/60 p-4 rounded-2xl flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
            <Check size={20} />
          </div>
          <div>
            <span className="text-xs text-muted-foreground font-semibold block">Read Alerts</span>
            <span className="text-2xl font-bold text-emerald-500">{readCount}</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-muted/10">
          <div className="inline-flex gap-1 bg-muted/50 p-1 rounded-xl border border-border w-fit">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeFilter === "all"
                  ? "bg-card text-foreground shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Notifications
            </button>
            <button
              onClick={() => setActiveFilter("unread")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 relative ${
                activeFilter === "unread"
                  ? "bg-card text-foreground shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Unread</span>
              {unreadCount > 0 && (
                <span className="ml-1 px-1.5 py-0.25 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[9px] font-black rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveFilter("read")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                activeFilter === "read"
                  ? "bg-card text-foreground shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Read
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground flex items-center font-medium">
              Type:
            </span>
            <select
              value={activeType}
              onChange={(e) => setActiveType(e.target.value as any)}
              className="text-xs font-semibold px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            >
              <option value="all">All Types</option>
              <option value="success">Success</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-border">
          <AnimatePresence initial={false}>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  className={`p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                    notif.read
                      ? "bg-card/30 hover:bg-card/50"
                      : "bg-violet-500/5 hover:bg-violet-500/10"
                  }`}
                >
                  <div className={`p-2.5 rounded-xl border shrink-0 mt-0.5 ${getBadgeColor(notif.type)}`}>
                    {getIcon(notif.type)}
                  </div>

                  <div className="flex-grow min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className={`text-xs font-black tracking-wide uppercase ${
                        notif.type === 'success' ? 'text-emerald-500' :
                        notif.type === 'warning' ? 'text-amber-500' :
                        notif.type === 'error' ? 'text-rose-500' : 'text-blue-500'
                      }`}>
                        {notif.type}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-semibold">
                        {notif.time}
                      </span>
                    </div>

                    <p className={`text-sm mt-1 leading-relaxed ${notif.read ? "text-muted-foreground" : "text-foreground font-semibold"}`}>
                      {notif.message}
                    </p>
                  </div>

                  {!notif.read && (
                    <button
                      onClick={() => markNotificationAsRead(notif.id)}
                      title="Mark as read"
                      className="p-1.5 rounded-lg border border-border/60 bg-card text-muted-foreground hover:text-foreground hover:border-violet-500/30 transition-all shrink-0 active:scale-[0.9]"
                    >
                      <Check size={14} />
                    </button>
                  )}
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-16 px-4 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-muted/40 flex items-center justify-center text-muted-foreground">
                  <Inbox size={28} />
                </div>
                <div>
                  <h3 className="font-bold text-base text-foreground">All caught up!</h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-xs mx-auto">
                    There are no notifications matching your current filter. Keep syncing!
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
