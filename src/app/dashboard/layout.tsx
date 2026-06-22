"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Sparkles, LayoutDashboard, PenTool, Calendar, FileText, CheckSquare,
  Image, Link2, BarChart3, Users, CreditCard, Bell, Settings, LogOut,
  Sun, Moon, Menu, X, ChevronRight, User, Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    user, login, theme, toggleTheme, notifications,
    markNotificationAsRead, clearNotifications, logout
  } = useSocialSync();

  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    if (!user) {
      login("demo@socialsync.io", "Demo User");
    }
  }, [user]);

  const navLinks = [
    { label: "Overview", href: "/dashboard", icon: <LayoutDashboard size={16} /> },
    { label: "Create Post", href: "/dashboard/create-post", icon: <PenTool size={16} /> },
    { label: "Scheduled", href: "/dashboard/scheduled", icon: <Calendar size={16} /> },
    { label: "Drafts", href: "/dashboard/drafts", icon: <FileText size={16} /> },
    { label: "Published", href: "/dashboard/published", icon: <CheckSquare size={16} /> },
    { label: "Media", href: "/dashboard/media", icon: <Image size={16} /> },
    { label: "Accounts", href: "/dashboard/accounts", icon: <Link2 size={16} /> },
    { label: "Analytics", href: "/dashboard/analytics", icon: <BarChart3 size={16} /> },
    { label: "Team", href: "/dashboard/team", icon: <Users size={16} /> },
    { label: "Billing", href: "/dashboard/billing", icon: <CreditCard size={16} /> },
    { label: "Settings", href: "/dashboard/settings", icon: <Settings size={16} /> },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getBreadcrumb = () => {
    const segment = pathname.split("/").pop();
    if (segment === "dashboard" || !segment) return "Overview";
    return segment.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-border/60">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/15 group-hover:shadow-violet-500/25 transition-all duration-300">
            <Sparkles size={16} />
          </div>
          <span className="font-extrabold text-lg gradient-text">SocialSync</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-grow p-3 space-y-0.5 overflow-y-auto">
        {navLinks.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-500/15"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              {link.icon}
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border/60 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all duration-200"
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 border-r border-border/60 bg-sidebar shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="lg:hidden fixed inset-0 z-50 flex"
          >
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative flex flex-col w-60 max-w-[80vw] bg-sidebar border-r border-border/60 shadow-2xl"
            >
              <div className="h-16 flex items-center justify-between px-5 border-b border-border/60">
                <Link href="/dashboard" className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg">
                    <Sparkles size={16} />
                  </div>
                  <span className="font-extrabold text-lg gradient-text">SocialSync</span>
                </Link>
                <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-all">
                  <X size={18} />
                </button>
              </div>
              {sidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 border-b border-border/60 bg-background/80 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all"
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-medium">Workspace</span>
              <ChevronRight size={13} />
              <span className="text-foreground font-semibold">{getBreadcrumb()}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search (desktop) */}
            <div className="hidden md:flex relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="w-48 lg:w-56 pl-8 pr-3 py-2 text-xs rounded-lg border border-border/60 bg-muted/30 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
              />
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                className="p-2 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all relative"
                aria-label="Notifications"
              >
                <Bell size={15} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-violet-600 text-white text-[8px] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 bg-card border border-border/60 rounded-2xl shadow-2xl z-50 p-4"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-3">
                      <h4 className="font-bold text-sm">Notifications</h4>
                      <button onClick={clearNotifications} className="text-xs text-primary font-semibold hover:underline">Mark all read</button>
                    </div>
                    <div className="max-h-64 overflow-y-auto space-y-2">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => markNotificationAsRead(n.id)}
                            className={`p-2.5 rounded-xl text-xs cursor-pointer transition-all ${
                              n.read
                                ? "bg-transparent text-muted-foreground"
                                : "bg-violet-500/5 text-foreground font-medium"
                            }`}
                          >
                            <p className="leading-relaxed">{n.message}</p>
                            <span className="text-[10px] text-muted-foreground block mt-1">{n.time}</span>
                          </div>
                        ))
                      ) : (
                        <div className="py-8 text-center text-xs text-muted-foreground">All caught up!</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600 flex items-center justify-center font-bold text-white text-xs shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                aria-label="Profile"
              >
                {user ? user.name.charAt(0) : "U"}
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-card border border-border/60 rounded-2xl shadow-2xl z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-border/60 bg-muted/20">
                      <p className="font-bold text-sm text-foreground">{user?.name || "Demo User"}</p>
                      <p className="text-xs text-muted-foreground">{user?.email || "demo@socialsync.io"}</p>
                    </div>
                    <div className="p-2 space-y-0.5">
                      <Link href="/dashboard/settings" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">
                        <User size={14} />
                        <span>My Profile</span>
                      </Link>
                      <Link href="/dashboard/billing" onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all">
                        <CreditCard size={14} />
                        <span>Billing Details</span>
                      </Link>
                    </div>
                    <div className="p-2 border-t border-border/60">
                      <button onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-3 py-2 text-xs font-medium rounded-lg text-rose-500 hover:bg-rose-500/10 transition-all text-left">
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-grow p-4 lg:p-6 overflow-y-auto max-w-7xl w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
