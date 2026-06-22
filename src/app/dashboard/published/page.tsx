"use client";

import React from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import { CheckSquare } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function PublishedPosts() {
  const { posts } = useSocialSync();

  const published = posts.filter(p => p.status === 'published');

  const getPlatformColors = (platform: string) => {
    switch (platform) {
      case "facebook": return "text-[#1877f2]";
      case "instagram": return "text-[#e1306c]";
      case "linkedin": return "text-[#0077b5]";
      case "twitter": return "text-[#1da1f2]";
      default: return "text-violet-600";
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
          Published History
        </h1>
        <p className="text-sm text-muted-foreground">Monitor the historical performance and analytics scores of live updates.</p>
      </motion.div>

      {published.length > 0 ? (
        <div className="space-y-6">
          {published.map((post) => {
            const hasEngagement = !!post.engagement;
            return (
              <motion.div key={post.id} variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/50 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-muted-foreground">Published Date:</span>
                    <span className="text-foreground font-semibold">
                      {post.scheduledDate ? new Date(post.scheduledDate).toLocaleString() : new Date().toLocaleString()}
                    </span>
                  </div>
                  <div className="flex gap-1.5 uppercase font-bold tracking-wider">
                    {post.platforms.map((plat) => (
                      <span key={plat} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold bg-muted ${getPlatformColors(plat)}`}>
                        {plat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 space-y-3">
                    <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {post.content}
                    </p>
                    {post.media.length > 0 && (
                      <div className="aspect-video max-w-sm rounded-xl overflow-hidden border border-border/60 bg-muted/20">
                        <img src={post.media[0]} alt="Attached media" className="w-full h-full object-cover" />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-4 bg-muted/30 border border-border/60 rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Performance Score</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        (post.performanceScore || 0) >= 80
                          ? "bg-emerald-500/10 text-emerald-500"
                          : "bg-amber-500/10 text-amber-500"
                      }`}>
                        {post.performanceScore || "N/A"}/100
                      </span>
                    </div>

                    {hasEngagement && post.engagement ? (
                      <div className="grid grid-cols-2 gap-3 text-xs pt-1.5 border-t border-border/35">
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-muted-foreground block">Impressions</span>
                          <span className="font-bold">{post.engagement.impressions.toLocaleString()}</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-muted-foreground block">Reach</span>
                          <span className="font-bold">{post.engagement.reach.toLocaleString()}</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-muted-foreground block">Likes</span>
                          <span className="font-bold">{post.engagement.likes.toLocaleString()}</span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-muted-foreground block">Comments</span>
                          <span className="font-bold">{post.engagement.comments.toLocaleString()}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="py-4 text-center text-xs text-muted-foreground italic">
                        Gathering insights...
                      </div>
                    )}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div variants={itemVariants} className="py-20 bg-card border border-border/60 rounded-2xl text-center text-muted-foreground space-y-2">
          <CheckSquare size={48} className="mx-auto text-muted-foreground/30" />
          <h3 className="font-bold text-base text-foreground">No published posts</h3>
          <p className="text-sm max-w-xs mx-auto">Publish updates directly from the composer to review lifetime performance statistics here.</p>
        </motion.div>
      )}
    </motion.div>
  );
}
