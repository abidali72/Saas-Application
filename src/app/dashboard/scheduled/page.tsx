"use client";

import React, { useState } from "react";
import { useSocialSync, Post } from "@/context/SocialSyncContext";
import {
  Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight,
  Trash2
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function ScheduledPosts() {
  const { posts, deletePost, updatePost } = useSocialSync();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");

  const scheduledPosts = posts.filter(p => p.status === 'scheduled');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentMonth);

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const getPostsForDay = (day: number) => {
    return scheduledPosts.filter(post => {
      if (!post.scheduledDate) return false;
      const d = new Date(post.scheduledDate);
      return (
        d.getDate() === day &&
        d.getMonth() === currentMonth.getMonth() &&
        d.getFullYear() === currentMonth.getFullYear()
      );
    });
  };

  const handleReschedule = () => {
    if (!selectedPost || !rescheduleDate) return;
    updatePost(selectedPost.id, {
      scheduledDate: new Date(rescheduleDate).toISOString()
    });
    setSelectedPost(null);
    setRescheduleDate("");
  };

  const handleCancelPost = (id: string) => {
    deletePost(id);
    setSelectedPost(null);
  };

  const calendarCells = [];

  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="bg-muted/10 min-h-[90px] border border-border/40 p-2" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dayPosts = getPostsForDay(day);
    const isToday =
      day === new Date().getDate() &&
      currentMonth.getMonth() === new Date().getMonth() &&
      currentMonth.getFullYear() === new Date().getFullYear();

    calendarCells.push(
      <div
        key={`day-${day}`}
        className={`min-h-[95px] border border-border/80 p-2 flex flex-col justify-between transition-colors ${
          isToday ? "bg-violet-500/5 border-violet-500/50" : "bg-card hover:bg-muted/20"
        }`}
      >
        <span className={`text-xs font-bold font-mono self-start rounded-full w-5 h-5 flex items-center justify-center ${
          isToday ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white" : "text-muted-foreground"
        }`}>
          {day}
        </span>

        <div className="space-y-1 mt-1">
          {dayPosts.map((post) => (
            <button
              key={post.id}
              onClick={() => {
                setSelectedPost(post);
                setRescheduleDate(post.scheduledDate ? post.scheduledDate.substring(0, 16) : "");
              }}
              className="w-full text-left truncate px-1.5 py-0.5 rounded bg-gradient-to-r from-violet-600/10 to-purple-600/10 border border-violet-500/20 hover:from-violet-600/20 hover:to-purple-600/20 transition-all flex items-center justify-between text-[10px] text-violet-600 font-semibold"
            >
              <span className="truncate">{post.content}</span>
              <Clock size={8} />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const totalCells = calendarCells.length;
  const remaining = 35 - totalCells;
  const fillCount = remaining > 0 ? remaining : (42 - totalCells);
  for (let i = 0; i < fillCount; i++) {
    calendarCells.push(<div key={`empty-trail-${i}`} className="bg-muted/10 min-h-[90px] border border-border/40 p-2" />);
  }

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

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
            Content Calendar
          </h1>
          <p className="text-sm text-muted-foreground">Manage and reschedule queued posts visually.</p>
        </div>

        <div className="flex items-center gap-3 bg-card border border-border/60 p-1 rounded-xl shadow-sm self-start">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground">
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs font-bold uppercase tracking-wider px-2">
            {currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </span>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground">
            <ChevronRight size={16} />
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div variants={itemVariants} className="lg:col-span-8 bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-7 bg-muted/40 border-b border-border/80 text-center py-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {weekdays.map(d => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 border-collapse">
            {calendarCells}
          </div>
        </motion.div>

        <div className="lg:col-span-4 space-y-6">
          {selectedPost ? (
            <motion.div
              variants={itemVariants}
              className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Scheduled Post</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-violet-600/10 to-purple-600/10 text-violet-600">
                  Queued
                </span>
              </div>

              <p className="text-xs text-foreground bg-muted/30 p-3 rounded-lg border border-border/50 leading-relaxed whitespace-pre-wrap">
                {selectedPost.content}
              </p>

              <div className="space-y-1.5 text-xs text-muted-foreground">
                <p>Channels: <span className="text-foreground font-semibold uppercase">{selectedPost.platforms.join(", ")}</span></p>
                <p>Current Time: <span className="text-foreground font-semibold">{new Date(selectedPost.scheduledDate || '').toLocaleString()}</span></p>
              </div>

              <div className="border-t border-border pt-4 space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Reschedule Date</label>
                  <input
                    type="datetime-local"
                    value={rescheduleDate}
                    onChange={(e) => setRescheduleDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleReschedule}
                    className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => handleCancelPost(selectedPost.id)}
                    className="p-2 border border-border/60 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all duration-200"
                    title="Cancel Post"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 text-center py-12 text-muted-foreground space-y-2">
              <CalendarIcon size={32} className="mx-auto text-muted-foreground/30" />
              <h4 className="font-bold text-xs uppercase tracking-wider text-foreground">Detail View</h4>
              <p className="text-xs">Click on any calendar post block indicator to inspect details, reschedule, or cancel delivery.</p>
            </motion.div>
          )}

          <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4">
            <h3 className="font-bold text-xs text-foreground uppercase tracking-wider">Upcoming Queue</h3>

            <div className="space-y-3 max-h-60 overflow-y-auto">
              {scheduledPosts.length > 0 ? (
                scheduledPosts.map((post) => (
                  <div
                    key={post.id}
                    onClick={() => {
                      setSelectedPost(post);
                      setRescheduleDate(post.scheduledDate ? post.scheduledDate.substring(0, 16) : "");
                    }}
                    className="p-3 border border-border/60 rounded-xl bg-card hover:bg-muted/40 transition-all cursor-pointer text-xs space-y-1.5"
                  >
                    <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1 font-semibold text-violet-600"><Clock size={10} /> {new Date(post.scheduledDate || '').toLocaleDateString()}</span>
                      <span className="uppercase font-bold">{post.platforms.slice(0, 2).join("+")}</span>
                    </div>
                    <p className="text-foreground font-medium line-clamp-2 leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-muted-foreground">No upcoming posts queued.</div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
