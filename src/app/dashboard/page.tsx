"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Users, Share2, Calendar, FileText, CheckCircle, BarChart3,
  ArrowUpRight, ArrowDownRight, Plus, Sparkles, TrendingUp
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  Tooltip, CartesianGrid
} from "recharts";
import { motion } from "framer-motion";

const chartData = [
  { day: "Mon", reach: 2400, engagement: 400 },
  { day: "Tue", reach: 1398, engagement: 300 },
  { day: "Wed", reach: 9800, engagement: 2000 },
  { day: "Thu", reach: 3908, engagement: 1200 },
  { day: "Fri", reach: 4800, engagement: 1800 },
  { day: "Sat", reach: 3800, engagement: 1500 },
  { day: "Sun", reach: 4300, engagement: 1600 }
];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Overview() {
  const { posts, connectedAccounts } = useSocialSync();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const connectedCount = connectedAccounts.filter(a => a.connected).length;
  const scheduledCount = posts.filter(p => p.status === 'scheduled').length;
  const draftCount = posts.filter(p => p.status === 'draft').length;
  const publishedCount = posts.filter(p => p.status === 'published').length;
  const totalFollowers = connectedAccounts.reduce((acc, cur) => acc + cur.followers, 0);

  const recentActivity = posts
    .filter(p => p.status === 'published' || p.status === 'scheduled')
    .slice(0, 3);

  const statsCards = [
    { label: "Connected Accounts", value: connectedCount, icon: Share2, color: "from-violet-500 to-purple-500", change: "+2 this month" },
    { label: "Scheduled Posts", value: scheduledCount, icon: Calendar, color: "from-amber-500 to-orange-500", change: "Next 7 days" },
    { label: "Published Posts", value: publishedCount, icon: CheckCircle, color: "from-emerald-500 to-teal-500", change: "Lifetime total" },
    { label: "Total Followers", value: totalFollowers.toLocaleString(), icon: Users, color: "from-blue-500 to-indigo-500", change: "Across platforms" },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={container}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={item} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Workspace Overview</h1>
          <p className="text-sm text-muted-foreground">Review your social channels and scheduled queue.</p>
        </div>
        <Link
          href="/dashboard/create-post"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <Plus size={16} />
          <span>Create Post</span>
        </Link>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {statsCards.map((card) => (
          <div key={card.label} className="group relative bg-card border border-border/60 rounded-2xl p-5 hover:border-violet-500/20 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{card.label}</span>
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-md`}>
                <card.icon size={16} />
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl lg:text-3xl font-extrabold">{card.value}</h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <TrendingUp size={11} className="text-emerald-500" />
                {card.change}
              </p>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Charts & Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Area Chart */}
        <motion.div variants={item} className="lg:col-span-2 bg-card border border-border/60 rounded-2xl p-5 lg:p-6 transition-all duration-300 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-bold text-lg">Weekly Reach & Engagement</h3>
              <p className="text-xs text-muted-foreground">Post impressions and engagement over the last 7 days.</p>
            </div>
          </div>
          <div className="h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" strokeOpacity={0.5} />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderColor: "var(--border)",
                      borderRadius: "12px",
                      fontSize: "12px",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                    }}
                    cursor={{ stroke: "var(--muted-foreground)", strokeWidth: 1, strokeDasharray: "3 3" }}
                  />
                  <Area type="monotone" dataKey="reach" name="Total Reach" stroke="#7c3aed" fillOpacity={1} fill="url(#colorReach)" strokeWidth={2.5} />
                  <Area type="monotone" dataKey="engagement" name="Engagement" stroke="#10b981" fillOpacity={1} fill="url(#colorEngage)" strokeWidth={2.5} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full rounded-lg bg-muted/50 animate-pulse" />
            )}
          </div>
        </motion.div>

        {/* Right Panel */}
        <motion.div variants={item} className="space-y-5">

          {/* Social Channels */}
          <div className="bg-card border border-border/60 rounded-2xl p-5 transition-all duration-300 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5">
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Social Channels</h3>
            <div className="space-y-3">
              {connectedAccounts.slice(0, 4).map((acc) => (
                <div key={acc.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-border/60 flex-shrink-0">
                      <img src={acc.avatar} alt={acc.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-xs leading-none">{acc.name}</p>
                      <span className="text-[10px] text-muted-foreground">{acc.handle}</span>
                    </div>
                  </div>
                  <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                    acc.connected
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    {acc.connected ? "Active" : "Offline"}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/dashboard/accounts" className="text-xs font-semibold text-primary block text-center pt-4 mt-3 border-t border-border/50 hover:underline">
              Manage all channels
            </Link>
          </div>

          {/* Queue Highlights */}
          <div className="bg-card border border-border/60 rounded-2xl p-5 transition-all duration-300 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5">
            <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Queue Highlights</h3>
            <div className="space-y-3">
              {recentActivity.length > 0 ? (
                recentActivity.map((post) => (
                  <div key={post.id} className="text-xs space-y-1.5 pb-3 border-b border-border/40 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                        post.status === 'published'
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-amber-500/15 text-amber-500"
                      }`}>
                        {post.status}
                      </span>
                      <span className="text-[9px] text-muted-foreground">
                        {post.scheduledDate ? new Date(post.scheduledDate).toLocaleDateString() : 'Draft'}
                      </span>
                    </div>
                    <p className="text-muted-foreground line-clamp-2 leading-relaxed">{post.content}</p>
                  </div>
                ))
              ) : (
                <div className="py-6 text-center text-xs text-muted-foreground">No posts in queue</div>
              )}
            </div>
          </div>

        </motion.div>
      </div>
    </motion.div>
  );
}
