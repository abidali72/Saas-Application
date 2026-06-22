"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  Sparkles, Calendar, Send, FileText, Image as ImageIcon,
  Facebook, Instagram, Linkedin, Twitter, Youtube
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } }
};

export default function CreatePost() {
  const { connectedAccounts, createPost, generateAICaption, generateAIHashtags } = useSocialSync();
  const router = useRouter();

  const [content, setContent] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["facebook", "instagram"]);
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaFile, setMediaFile] = useState<string | null>(null);

  const [aiPrompt, setAiPrompt] = useState("");
  const [aiTone, setAiTone] = useState("Professional");
  const [generatingCaption, setGeneratingCaption] = useState(false);
  const [generatingHashtags, setGeneratingHashtags] = useState(false);

  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");

  const [activePreviewTab, setActivePreviewTab] = useState("facebook");

  const handleTogglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleMediaUploadSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFile(file.name);
      setMediaUrl("https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80");
    }
  };

  const handleGenerateCaption = async () => {
    if (!aiPrompt) return;
    setGeneratingCaption(true);
    try {
      const response = await generateAICaption(aiPrompt, aiTone);
      setContent(response);
    } finally {
      setGeneratingCaption(false);
    }
  };

  const handleGenerateHashtags = async () => {
    setGeneratingHashtags(true);
    try {
      const hashtags = await generateAIHashtags(content);
      setContent(prev => `${prev}\n\n${hashtags.join(" ")}`);
    } finally {
      setGeneratingHashtags(false);
    }
  };

  const handleSave = (status: 'draft' | 'scheduled' | 'published') => {
    if (!content) return;
    if (selectedPlatforms.length === 0) {
      alert("Please select at least one social platform.");
      return;
    }
    if (status === 'scheduled' && !scheduledDate) {
      alert("Please specify a publication date.");
      return;
    }

    createPost(
      content,
      mediaUrl ? [mediaUrl] : [],
      selectedPlatforms,
      status,
      status === 'scheduled' ? new Date(scheduledDate).toISOString() : undefined
    );

    if (status === 'published') {
      router.push("/dashboard/published");
    } else if (status === 'scheduled') {
      router.push("/dashboard/scheduled");
    } else {
      router.push("/dashboard/drafts");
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
          Campaign Publisher
        </h1>
        <p className="text-sm text-muted-foreground">Draft your updates, configure media, utilize AI tools, and queue posts across social channels.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">

          <div className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-3.5">
            <div>
              <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Target Channels</h3>
              <p className="text-xs text-muted-foreground">Toggle platforms to deliver this update to. Connect channels in Accounts panel.</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {connectedAccounts.map((acc) => {
                const selected = selectedPlatforms.includes(acc.platform);
                return (
                  <button
                    key={acc.id}
                    onClick={() => handleTogglePlatform(acc.platform)}
                    disabled={!acc.connected}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                      !acc.connected
                        ? "opacity-45 cursor-not-allowed border-border/60"
                        : selected
                        ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white border-transparent shadow-lg shadow-violet-500/20"
                        : "bg-background text-foreground border-border/60 hover:bg-muted/50"
                    }`}
                  >
                    {acc.platform === 'facebook' && <Facebook size={14} />}
                    {acc.platform === 'instagram' && <Instagram size={14} />}
                    {acc.platform === 'linkedin' && <Linkedin size={14} />}
                    {acc.platform === 'twitter' && <Twitter size={14} />}
                    {acc.platform === 'youtube' && <Youtube size={14} />}
                    <span>{acc.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Content Composer</h3>

            <div className="rounded-xl border border-border/60 bg-muted/20 p-4 space-y-3">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                className="w-full bg-transparent border-0 p-0 text-sm focus:outline-none resize-none text-foreground placeholder:text-muted-foreground/40"
                placeholder="Compose your post content..."
              />

              <div className="flex justify-between items-center pt-3 border-t border-border/60 text-xs">
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/60 hover:bg-accent/80 cursor-pointer transition-all duration-200">
                    <ImageIcon size={14} className="text-violet-500" />
                    <span className="font-semibold">{mediaFile ? "Change Image" : "Attach Image"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleMediaUploadSimulate}
                      className="hidden"
                    />
                  </label>
                  {mediaFile && (
                    <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">
                      {mediaFile}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 text-muted-foreground font-mono">
                  <span>{content.length} chars</span>
                </div>
              </div>
            </div>

            {content && (
              <button
                onClick={handleGenerateHashtags}
                disabled={generatingHashtags}
                className="inline-flex items-center gap-1.5 text-xs text-violet-600 font-bold hover:underline disabled:opacity-50"
              >
                <Sparkles size={12} />
                <span>{generatingHashtags ? "Generating..." : "Suggest AI Hashtags"}</span>
              </button>
            )}
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4">
            <div className="flex items-center gap-2 text-violet-600">
              <Sparkles size={16} />
              <h3 className="font-bold text-sm uppercase tracking-wider">AI Caption Generator</h3>
            </div>

            <div className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Prompt Description</label>
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g., Marketing launch banner, discount code, tip on social algorithms"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Select Tone</label>
                  <select
                    value={aiTone}
                    onChange={(e) => setAiTone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                  >
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Witty/Funny</option>
                    <option>Persuasive</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={handleGenerateCaption}
                    disabled={generatingCaption || !aiPrompt}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-sm font-medium bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200 disabled:opacity-50"
                  >
                    <span>{generatingCaption ? "Thinking..." : "Generate Caption"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/60 rounded-2xl p-5 lg:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-amber-500" />
                <h3 className="font-bold text-sm uppercase tracking-wider">Schedule Publishing</h3>
              </div>
              <input
                type="checkbox"
                checked={isScheduling}
                onChange={(e) => setIsScheduling(e.target.checked)}
                className="w-4 h-4 text-violet-600 rounded focus:ring-violet-500/20"
              />
            </div>

            {isScheduling && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Publishing Date & Time</label>
                <input
                  type="datetime-local"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => handleSave('draft')}
              className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-xl text-sm font-medium bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
            >
              <FileText size={16} />
              <span>Save as Draft</span>
            </button>

            {isScheduling ? (
              <button
                onClick={() => handleSave('scheduled')}
                className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Calendar size={16} />
                <span>Schedule Campaign</span>
              </button>
            ) : (
              <button
                onClick={() => handleSave('published')}
                className="inline-flex items-center justify-center gap-2 flex-1 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Send size={16} />
                <span>Publish Now</span>
              </button>
            )}
          </div>

        </motion.div>

        <motion.div variants={itemVariants} className="lg:col-span-5 bg-card border border-border/60 rounded-2xl p-5 lg:p-6 sticky top-20">
          <div className="border-b border-border/80 pb-3 mb-4 flex items-center justify-between">
            <h3 className="font-bold text-sm text-foreground uppercase tracking-wider">Multi-Platform Preview</h3>
          </div>

          <div className="inline-flex gap-1 bg-muted/50 p-1 rounded-xl border border-border mb-5 w-full">
            {["facebook", "instagram", "linkedin"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActivePreviewTab(tab)}
                className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase transition-all duration-200 ${
                  activePreviewTab === tab
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="border border-border/80 rounded-2xl bg-muted/30 p-4 min-h-[340px] flex items-center justify-center shadow-inner">
            {activePreviewTab === "facebook" && (
              <div className="w-full bg-card border border-border rounded-xl p-4 text-left shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-r from-violet-600 to-purple-600/20 flex items-center justify-center font-bold text-violet-600 text-xs">
                    SS
                  </div>
                  <div>
                    <h4 className="font-bold text-xs">SocialSync Page</h4>
                    <span className="text-[9px] text-muted-foreground block">Sponsored · Just now · 🌐</span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-foreground whitespace-pre-wrap mb-4">
                  {content || "Draft your post details to preview on Facebook..."}
                </p>
                {mediaUrl ? (
                  <div className="aspect-video w-full rounded overflow-hidden border border-border">
                    <img src={mediaUrl} alt="Media attachment" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-video w-full rounded bg-muted/50 border border-border/40 flex items-center justify-center text-[10px] text-muted-foreground">
                    No attachment added
                  </div>
                )}
              </div>
            )}

            {activePreviewTab === "instagram" && (
              <div className="w-full max-w-xs bg-card border border-border rounded-xl text-left overflow-hidden shadow-sm">
                <div className="flex items-center p-3 border-b border-border/40">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-r from-violet-600 to-purple-600/20 flex items-center justify-center font-bold text-violet-600 text-[10px]">
                    SS
                  </div>
                  <span className="font-bold text-[11px] ml-2">socialsync.io</span>
                </div>
                {mediaUrl ? (
                  <div className="aspect-square w-full bg-muted border-b border-border/40">
                    <img src={mediaUrl} alt="Media attachment" className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="aspect-square w-full bg-muted/50 flex items-center justify-center text-[10px] text-muted-foreground border-b border-border/40">
                    No image uploaded
                  </div>
                )}
                <div className="p-3 space-y-2">
                  <div className="flex gap-3 text-xs">
                    <span>❤️</span>
                    <span>💬</span>
                  </div>
                  <p className="text-[11px] text-foreground leading-relaxed">
                    <span className="font-bold mr-1.5">socialsync.io</span>
                    <span className="whitespace-pre-wrap">{content || "Composer description..."}</span>
                  </p>
                </div>
              </div>
            )}

            {activePreviewTab === "linkedin" && (
              <div className="w-full bg-card border border-border rounded-xl p-4 text-left shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded bg-gradient-to-r from-violet-600 to-purple-600/10 flex items-center justify-center font-bold text-violet-600 text-xs">
                    SS
                  </div>
                  <div>
                    <h4 className="font-bold text-xs">SocialSync HQ</h4>
                    <p className="text-[9px] text-muted-foreground">Empowering SaaS workflows worldwide</p>
                    <span className="text-[9px] text-muted-foreground block">Just now · 🌐</span>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-foreground whitespace-pre-wrap mb-4">
                  {content || "Compose content details to preview on LinkedIn..."}
                </p>
                {mediaUrl ? (
                  <div className="border border-border/60 rounded overflow-hidden">
                    <img src={mediaUrl} alt="Media attachment" className="w-full h-40 object-cover" />
                  </div>
                ) : (
                  <div className="border border-border/40 rounded bg-muted/30 p-2.5 text-center text-[10px] text-muted-foreground">
                    Content preview banner
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
