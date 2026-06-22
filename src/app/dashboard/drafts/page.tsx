"use client";

import React, { useState } from "react";
import { useSocialSync, Post } from "@/context/SocialSyncContext";
import { FileText, Send, Trash2, Edit2 } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function Drafts() {
  const { posts, deletePost, updatePost } = useSocialSync();
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editContent, setEditContent] = useState("");

  const drafts = posts.filter(p => p.status === 'draft');

  const handleEditOpen = (post: Post) => {
    setEditingPost(post);
    setEditContent(post.content);
  };

  const handleSaveEdit = () => {
    if (!editingPost || !editContent) return;
    updatePost(editingPost.id, { content: editContent });
    setEditingPost(null);
  };

  const handlePublishDirect = (post: Post) => {
    updatePost(post.id, {
      status: 'published',
      scheduledDate: new Date().toISOString(),
      engagement: {
        likes: Math.floor(Math.random() * 50) + 10,
        comments: Math.floor(Math.random() * 10),
        shares: Math.floor(Math.random() * 5),
        reach: Math.floor(Math.random() * 500) + 100,
        impressions: Math.floor(Math.random() * 1000) + 200
      },
      performanceScore: Math.floor(Math.random() * 20) + 70
    });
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
          Saved Drafts
        </h1>
        <p className="text-sm text-muted-foreground">Manage unpublished drafts or push them to live channels instantly.</p>
      </motion.div>

      {drafts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {drafts.map((post) => (
            <motion.div key={post.id} variants={itemVariants} className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                  <span>Draft Post</span>
                  <span>Platforms: {post.platforms.join(", ")}</span>
                </div>
                <p className="text-xs text-foreground leading-relaxed whitespace-pre-wrap">
                  {post.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEditOpen(post)}
                    className="p-2 border border-border/60 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent/80 transition-all duration-200"
                    title="Edit Draft"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="p-2 border border-border/60 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all duration-200"
                    title="Delete Draft"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <button
                  onClick={() => handlePublishDirect(post)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  <Send size={12} />
                  <span>Publish Now</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div variants={itemVariants} className="py-20 bg-card border border-border/60 rounded-2xl text-center text-muted-foreground space-y-2">
          <FileText size={48} className="mx-auto text-muted-foreground/30" />
          <h3 className="font-bold text-base text-foreground">No saved drafts</h3>
          <p className="text-sm max-w-xs mx-auto">Create a campaign post and select 'Save as Draft' to accumulate templates here.</p>
        </motion.div>
      )}

      {editingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setEditingPost(null)} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border/60 w-full max-w-lg rounded-2xl shadow-xl p-5 lg:p-6 relative z-10"
          >
            <h3 className="font-bold text-base mb-4 uppercase tracking-wider">Edit Draft Content</h3>

            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={6}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all resize-none mb-4"
            />

            <div className="flex justify-end gap-3 text-xs">
              <button
                onClick={() => setEditingPost(null)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </motion.div>
  );
}
