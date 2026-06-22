"use client";

import React, { useState } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Image as ImageIcon, Upload, Search, FolderOpen, Trash2,
  Grid, List, Film, Plus, X
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function MediaLibrary() {
  const { mediaLibrary, uploadMedia, deleteMedia } = useSocialSync();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFolder, setActiveFolder] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadName, setUploadName] = useState("");
  const [uploadFolder, setUploadFolder] = useState("Marketing");
  const [previewItem, setPreviewItem] = useState<string | null>(null);

  const folders = ["All", ...Array.from(new Set(mediaLibrary.map(m => m.folder)))];

  const filtered = mediaLibrary.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = activeFolder === "All" || m.folder === activeFolder;
    return matchesSearch && matchesFolder;
  });

  const handleUpload = () => {
    if (!uploadName) return;
    const mockUrls = [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80"
    ];
    uploadMedia(
      uploadName,
      "image",
      mockUrls[Math.floor(Math.random() * mockUrls.length)],
      uploadFolder
    );
    setUploadName("");
    setShowUploadModal(false);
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
            Media Library
          </h1>
          <p className="text-sm text-muted-foreground">Upload, organize, and manage media assets for your campaigns.</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <Upload size={16} />
          <span>Upload Media</span>
        </button>
      </motion.div>

      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card border border-border/60 rounded-2xl p-5 lg:p-6">
        <div className="flex flex-wrap items-center gap-2">
          {folders.map((folder) => (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                activeFolder === folder
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white border-transparent shadow-lg shadow-violet-500/20"
                  : "bg-background text-muted-foreground border-border/60 hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <FolderOpen size={12} />
              <span>{folder}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-grow sm:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
            />
          </div>
          <div className="flex border border-border/60 rounded-xl overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 transition-all duration-200 ${viewMode === "grid" ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white" : "text-muted-foreground hover:bg-muted"}`}
            >
              <Grid size={14} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 transition-all duration-200 ${viewMode === "list" ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white" : "text-muted-foreground hover:bg-muted"}`}
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {filtered.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className="group bg-card border border-border/60 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all relative"
              >
                <div
                  className="aspect-square bg-muted cursor-pointer"
                  onClick={() => setPreviewItem(item.url)}
                >
                  <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  {item.type === "video" && (
                    <div className="absolute top-2 left-2 bg-black/60 text-white px-1.5 py-0.5 rounded text-[9px] font-bold flex items-center gap-1">
                      <Film size={10} /> Video
                    </div>
                  )}
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{item.name}</p>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span>{item.folder}</span>
                      <span>·</span>
                      <span>{item.size}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteMedia(item.id)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left">
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Preview</th>
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Folder</th>
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Size</th>
                  <th className="px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 hover:bg-muted/20 transition-all">
                    <td className="px-4 py-3">
                      <img src={item.url} alt={item.name} className="w-10 h-10 rounded object-cover border border-border" />
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-foreground">{item.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{item.folder}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{item.size}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => deleteMedia(item.id)} className="p-1.5 rounded text-rose-500 hover:bg-rose-500/10 transition-all">
                        <Trash2 size={12} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )
      ) : (
        <motion.div variants={itemVariants} className="py-20 bg-card border border-border/60 rounded-2xl text-center text-muted-foreground space-y-2">
          <ImageIcon size={48} className="mx-auto text-muted-foreground/30" />
          <h3 className="font-bold text-base text-foreground">No media files found</h3>
          <p className="text-sm">Upload images or videos to organize your content assets.</p>
        </motion.div>
      )}

      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setShowUploadModal(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border/60 w-full max-w-md rounded-2xl shadow-xl p-5 lg:p-6 relative z-10 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg">Upload Media</h3>
              <button onClick={() => setShowUploadModal(false)} className="p-1 rounded hover:bg-muted text-muted-foreground"><X size={18} /></button>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">File Name</label>
                <input
                  type="text"
                  value={uploadName}
                  onChange={(e) => setUploadName(e.target.value)}
                  placeholder="campaign_banner.jpg"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Folder</label>
                <select
                  value={uploadFolder}
                  onChange={(e) => setUploadFolder(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                >
                  <option>Marketing</option>
                  <option>Team</option>
                  <option>Infographics</option>
                  <option>Videos</option>
                </select>
              </div>
              <div className="border-2 border-dashed border-border/60 rounded-xl p-8 text-center text-muted-foreground">
                <Upload size={24} className="mx-auto mb-2 text-muted-foreground/50" />
                <p className="text-xs">Drag & drop files or click to browse</p>
                <p className="text-[10px] mt-1">Supports JPG, PNG, GIF, MP4 (max 50MB)</p>
              </div>
            </div>
            <button
              onClick={handleUpload}
              disabled={!uploadName}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"
            >
              Upload File
            </button>
          </motion.div>
        </div>
      )}

      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setPreviewItem(null)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 max-w-3xl w-full"
          >
            <button onClick={() => setPreviewItem(null)} className="absolute -top-10 right-0 text-white hover:text-white/80">
              <X size={24} />
            </button>
            <img src={previewItem} alt="Preview" className="w-full rounded-2xl shadow-2xl border border-white/10" />
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
