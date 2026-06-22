"use client";

import React, { useState, useEffect } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  BarChart3, TrendingUp, Download, Users, ThumbsUp,
  MessageSquare, Share2, Eye
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, LineChart, Line, PieChart, Pie, Cell
} from "recharts";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

const engagementData = [
  { platform: "Facebook", likes: 342, comments: 24, shares: 12 },
  { platform: "Instagram", likes: 580, comments: 45, shares: 20 },
  { platform: "LinkedIn", likes: 210, comments: 18, shares: 35 },
  { platform: "Twitter", likes: 125, comments: 8, shares: 40 },
];

const followerGrowthData = [
  { month: "Jan", followers: 8200 },
  { month: "Feb", followers: 9100 },
  { month: "Mar", followers: 10500 },
  { month: "Apr", followers: 11800 },
  { month: "May", followers: 14200 },
  { month: "Jun", followers: 16800 },
];

const reachData = [
  { name: "Facebook", value: 4500, color: "#1877f2" },
  { name: "Instagram", value: 3200, color: "#e1306c" },
  { name: "LinkedIn", value: 2100, color: "#0077b5" },
  { name: "Twitter", value: 1800, color: "#1da1f2" },
];

export default function Analytics() {
  const { posts, connectedAccounts } = useSocialSync();
  const [mounted, setMounted] = useState(false);
  const [timeRange, setTimeRange] = useState("7d");

  useEffect(() => {
    setMounted(true);
  }, []);

  const published = posts.filter(p => p.status === "published");
  const totalLikes = published.reduce((acc, p) => acc + (p.engagement?.likes || 0), 0);
  const totalComments = published.reduce((acc, p) => acc + (p.engagement?.comments || 0), 0);
  const totalShares = published.reduce((acc, p) => acc + (p.engagement?.shares || 0), 0);
  const totalReach = published.reduce((acc, p) => acc + (p.engagement?.reach || 0), 0);
  const totalImpressions = published.reduce((acc, p) => acc + (p.engagement?.impressions || 0), 0);

  const handleExport = () => {
    alert("Analytics report exported as CSV. (Simulated)");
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
            Analytics Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Compare engagement, reach, and follower growth across all connected platforms.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="inline-flex gap-1 bg-muted/50 p-1 rounded-xl border border-border">
            {["7d", "30d", "90d"].map(range => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                  timeRange === range ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
          >
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Reach", value: totalReach, icon: <Eye size={16} />, color: "text-indigo-500", bg: "bg-indigo-500/10" },
          { label: "Impressions", value: totalImpressions, icon: <BarChart3 size={16} />, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Likes", value: totalLikes, icon: <ThumbsUp size={16} />, color: "text-rose-500", bg: "bg-rose-500/10" },
          { label: "Comments", value: totalComments, icon: <MessageSquare size={16} />, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Shares", value: totalShares, icon: <Share2 size={16} />, color: "text-blue-500", bg: "bg-blue-500/10" },
        ].map((stat, i) => (
          <div key={i} className="bg-card border border-border/60 p-4 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</span>
              <div className={`w-7 h-7 rounded-lg ${stat.bg} ${stat.color} flex items-center justify-center`}>
                {stat.icon}
              </div>
            </div>
            <h3 className="text-xl font-black">{stat.value.toLocaleString()}</h3>
          </div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 shadow-sm">
          <h3 className="font-bold text-sm text-foreground mb-1">Platform Engagement Comparison</h3>
          <p className="text-xs text-muted-foreground mb-5">Likes, comments, and shares per connected channel.</p>
          <div className="h-64">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="platform" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "12px", fontSize: "12px" }} />
                  <Bar dataKey="likes" name="Likes" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="comments" name="Comments" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="shares" name="Shares" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full rounded bg-muted animate-pulse" />
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 shadow-sm">
          <h3 className="font-bold text-sm text-foreground mb-1">Follower Growth Trend</h3>
          <p className="text-xs text-muted-foreground mb-5">Aggregated follower count over the last 6 months.</p>
          <div className="h-64">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={followerGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "12px", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="followers" name="Followers" stroke="#7c3aed" strokeWidth={2.5} dot={{ r: 4, fill: "#7c3aed" }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full rounded bg-muted animate-pulse" />
            )}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 shadow-sm">
          <h3 className="font-bold text-sm text-foreground mb-1">Reach Distribution</h3>
          <p className="text-xs text-muted-foreground mb-5">Audience reach breakdown by platform.</p>
          <div className="h-64 flex items-center justify-center">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={reachData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                    {reachData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "var(--card)", borderColor: "var(--border)", borderRadius: "12px", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full rounded bg-muted animate-pulse" />
            )}
          </div>
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {reachData.map((entry, i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                <span className="text-muted-foreground">{entry.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 shadow-sm">
          <h3 className="font-bold text-sm text-foreground mb-1">Top Performing Posts</h3>
          <p className="text-xs text-muted-foreground mb-5">Ranked by performance score.</p>
          <div className="space-y-4">
            {published
              .sort((a, b) => (b.performanceScore || 0) - (a.performanceScore || 0))
              .slice(0, 4)
              .map((post, i) => (
                <div key={post.id} className="flex items-start gap-3 p-3 rounded-xl border border-border/60 bg-muted/20">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                    i === 0 ? "bg-amber-500 text-white" : "bg-muted text-muted-foreground"
                  }`}>
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-grow">
                    <p className="text-xs text-foreground font-medium line-clamp-2 leading-relaxed">{post.content}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-[10px] text-muted-foreground">
                      <span className="uppercase font-bold">{post.platforms.join(", ")}</span>
                      <span>·</span>
                      <span>{post.engagement?.likes || 0} likes</span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                    (post.performanceScore || 0) >= 80 ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {post.performanceScore || 0}
                  </span>
                </div>
              ))}
            {published.length === 0 && (
              <div className="py-8 text-center text-xs text-muted-foreground">No published posts to analyze yet.</div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
