"use client";

import React, { useState, useEffect } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  User, Key, Check, Copy, Globe, Sliders,
  Shield, Mail, Building, Save, Moon, Sun, Bell, Code,
  Plus, Trash2, CheckCircle2, Eye, EyeOff
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

interface APIKey {
  id: string;
  name: string;
  key: string;
  created: string;
  status: "Active" | "Revoked";
}

export default function SettingsPage() {
  const { user, updateUser, theme, toggleTheme, addNotification } = useSocialSync();
  const [activeTab, setActiveTab] = useState<"profile" | "preferences" | "developer">("profile");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("SocialSync Agency");
  const [role, setRole] = useState("Workspace Owner");
  const [bio, setBio] = useState("Digital marketer and content creator. Managing brand campaigns.");

  const [timezone, setTimezone] = useState("UTC -5:00 (EST)");
  const [defaultPlatforms, setDefaultPlatforms] = useState<string[]>(["facebook", "instagram"]);
  const [emailDigest, setEmailDigest] = useState(true);
  const [pushFailedPosts, setPushFailedPosts] = useState(true);
  const [pushApprovals, setPushApprovals] = useState(false);

  const [apiKeys, setApiKeys] = useState<APIKey[]>([
    { id: "key-1", name: "Production Bot", key: "ss_live_68f23c...98fae2", created: "Jan 12, 2026", status: "Active" },
    { id: "key-2", name: "Dev Testing", key: "ss_test_12a88d...44bfcc", created: "May 28, 2026", status: "Active" }
  ]);
  const [newKeyName, setNewKeyName] = useState("");
  const [showNewKeyModal, setShowNewKeyModal] = useState(false);
  const [generatedKey, setGeneratedKey] = useState("");
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      addNotification("error", "Name and email are required fields.");
      return;
    }
    updateUser(name, email);
  };

  const handlePreferencesSave = (e: React.FormEvent) => {
    e.preventDefault();
    addNotification("success", "Workspace preferences updated successfully.");
  };

  const handleTogglePlatform = (platform: string) => {
    if (defaultPlatforms.includes(platform)) {
      setDefaultPlatforms(defaultPlatforms.filter(p => p !== platform));
    } else {
      setDefaultPlatforms([...defaultPlatforms, platform]);
    }
  };

  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const randomHex = Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join("");
    const finalKey = `ss_live_${randomHex}`;

    const newKey: APIKey = {
      id: `key-${Date.now()}`,
      name: newKeyName,
      key: finalKey,
      created: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      status: "Active"
    };

    setApiKeys([...apiKeys, newKey]);
    setGeneratedKey(finalKey);
    setNewKeyName("");
    setShowNewKeyModal(false);
    addNotification("success", `API key "${newKey.name}" generated.`);
  };

  const handleRevokeKey = (id: string, name: string) => {
    setApiKeys(apiKeys.map(k => k.id === id ? { ...k, status: "Revoked" as const } : k));
    addNotification("info", `API key "${name}" has been revoked.`);
  };

  const handleCopyKey = (keyText: string, keyId: string) => {
    navigator.clipboard.writeText(keyText);
    setCopiedKeyId(keyId);
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const toggleKeyVisibility = (id: string) => {
    setVisibleKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const tabs = [
    { id: "profile", label: "Account Profile", icon: <User size={16} /> },
    { id: "preferences", label: "Workspace Preferences", icon: <Sliders size={16} /> },
    { id: "developer", label: "Developer API Tokens", icon: <Code size={16} /> }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
          Workspace Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your account profile, workspace defaults, appearance settings, and API keys.
        </p>
      </motion.div>

      <motion.div variants={itemVariants} className="flex border-b border-border overflow-x-auto scrollbar-none gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-4 py-3 border-b-2 font-semibold text-xs tracking-wide uppercase transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? "border-violet-600 text-violet-600 font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted"
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </motion.div>

      <div className="min-h-[400px]">
        {activeTab === "profile" && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <div className="bg-card border border-border/60 p-5 lg:p-6 rounded-2xl flex flex-col items-center text-center space-y-4 h-fit">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-violet-600 to-purple-600 flex items-center justify-center font-black text-white text-3xl shadow-lg relative">
                {name ? name.charAt(0) : "U"}
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-black rounded-full" />
              </div>

              <div>
                <h3 className="font-bold text-lg">{name || "Demo User"}</h3>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-violet-500/10 border border-violet-500/20 text-violet-600 mt-1.5 inline-block">
                  {role}
                </span>
              </div>

              <div className="w-full pt-4 border-t border-border space-y-2.5 text-left text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span className="font-semibold">Company:</span>
                  <span className="text-foreground">{company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Email:</span>
                  <span className="text-foreground truncate max-w-[150px]">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Theme Preference:</span>
                  <span className="text-foreground capitalize">{theme} Mode</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-card border border-border/60 p-5 lg:p-6 rounded-2xl">
              <h2 className="font-bold text-base mb-4 flex items-center gap-2">
                <User size={18} className="text-violet-600" /> Profile Details
              </h2>

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Company</label>
                    <div className="relative">
                      <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground">Role / Designation</label>
                    <div className="relative">
                      <Shield className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground">Bio Description</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    <Save size={14} />
                    <span>Save Profile Settings</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {activeTab === "preferences" && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <div className="bg-card border border-border/60 p-5 lg:p-6 rounded-2xl space-y-4 h-fit">
              <h3 className="font-bold text-sm">Theme Appearance</h3>
              <p className="text-xs text-muted-foreground">
                Toggle the default workspace coloring layout between light and dark modes.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => theme === "dark" && toggleTheme()}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all duration-200 ${
                    theme === "light"
                      ? "border-violet-500 bg-violet-500/5 text-violet-600 shadow-sm"
                      : "border-border/60 text-muted-foreground hover:text-foreground bg-card"
                  }`}
                >
                  <Sun size={20} />
                  <span className="text-xs font-bold">Light Mode</span>
                </button>

                <button
                  type="button"
                  onClick={() => theme === "light" && toggleTheme()}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all duration-200 ${
                    theme === "dark"
                      ? "border-violet-500 bg-violet-500/5 text-violet-600 shadow-sm"
                      : "border-border/60 text-muted-foreground hover:text-foreground bg-card"
                  }`}
                >
                  <Moon size={20} />
                  <span className="text-xs font-bold">Dark Mode</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 bg-card border border-border/60 p-5 lg:p-6 rounded-2xl">
              <h2 className="font-bold text-base mb-4 flex items-center gap-2">
                <Sliders size={18} className="text-violet-600" /> Workspace Defaults
              </h2>

              <form onSubmit={handlePreferencesSave} className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                    <Globe size={14} /> Default Workspace Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                  >
                    <option value="UTC -8:00 (PST)">UTC -8:00 (Pacific Standard Time)</option>
                    <option value="UTC -5:00 (EST)">UTC -5:00 (Eastern Standard Time)</option>
                    <option value="UTC +0:00 (GMT)">UTC +0:00 (Greenwich Mean Time)</option>
                    <option value="UTC +1:00 (CET)">UTC +1:00 (Central European Time)</option>
                    <option value="UTC +5:30 (IST)">UTC +5:30 (Indian Standard Time)</option>
                    <option value="UTC +8:00 (SGT)">UTC +8:00 (Singapore Standard Time)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground">
                    Auto-select platforms in composer by default:
                  </label>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["facebook", "instagram", "linkedin", "tiktok"].map((plat) => {
                      const selected = defaultPlatforms.includes(plat);
                      return (
                        <button
                          key={plat}
                          type="button"
                          onClick={() => handleTogglePlatform(plat)}
                          className={`p-3 rounded-xl border text-xs font-bold capitalize flex items-center justify-between transition-all duration-200 ${
                            selected
                              ? "bg-violet-500/10 border-violet-500/40 text-violet-600"
                              : "border-border/60 bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <span>{plat}</span>
                          <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${
                            selected ? "bg-gradient-to-r from-violet-600 to-purple-600 border-transparent text-white" : "border-muted-foreground/40"
                          }`}>
                            {selected && <Check size={10} />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-border">
                  <h3 className="font-bold text-xs tracking-wider uppercase text-muted-foreground flex items-center gap-1.5">
                    <Bell size={14} /> Notification Email Alerts
                  </h3>

                  <div className="space-y-2.5">
                    <label className="flex items-center gap-3 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={emailDigest}
                        onChange={(e) => setEmailDigest(e.target.checked)}
                        className="rounded border-border text-violet-600 focus:ring-violet-500/20 h-4 w-4 bg-card"
                      />
                      <div>
                        <span className="font-semibold block text-xs">Weekly digest analytics summaries</span>
                        <span className="text-[11px] text-muted-foreground">Receive workspace reach & follower reports on Monday mornings.</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={pushFailedPosts}
                        onChange={(e) => setPushFailedPosts(e.target.checked)}
                        className="rounded border-border text-violet-600 focus:ring-violet-500/20 h-4 w-4 bg-card"
                      />
                      <div>
                        <span className="font-semibold block text-xs">Immediate post execution failure warnings</span>
                        <span className="text-[11px] text-muted-foreground">Receive instant alerts if a scheduled post fails to publish.</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={pushApprovals}
                        onChange={(e) => setPushApprovals(e.target.checked)}
                        className="rounded border-border text-violet-600 focus:ring-violet-500/20 h-4 w-4 bg-card"
                      />
                      <div>
                        <span className="font-semibold block text-xs">Collaborator approval triggers</span>
                        <span className="text-[11px] text-muted-foreground">Get notified when team editors submit drafts for review.</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                  >
                    <Save size={14} />
                    <span>Save Preference Settings</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {activeTab === "developer" && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            <div className="bg-card border border-border/60 p-5 lg:p-6 rounded-2xl space-y-4 h-fit">
              <h3 className="font-bold text-sm">Developer API Program</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Connect outside applications, custom websites, or cron triggers directly to the SocialSync API engine.
              </p>

              <div className="pt-3 border-t border-border space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>API Request Quota</span>
                  <span className="text-violet-600">1,452 / 10,000</span>
                </div>

                <div className="w-full bg-muted/60 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-600 to-purple-600 h-full rounded-full w-[14.5%]" />
                </div>

                <span className="text-[10px] text-muted-foreground block">
                  Resets in 12 days. Need more quota? Upgrade to Business.
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 bg-card border border-border/60 p-5 lg:p-6 rounded-2xl space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-base flex items-center gap-2">
                  <Key size={18} className="text-violet-600" /> Active API Keys
                </h2>

                <button
                  type="button"
                  onClick={() => setShowNewKeyModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-violet-500/10 hover:bg-violet-500/20 text-violet-600 border border-violet-500/20 transition-all duration-200 active:scale-[0.98]"
                >
                  <Plus size={14} />
                  <span>Generate Key</span>
                </button>
              </div>

              {showNewKeyModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-xl border border-violet-500/20 bg-violet-500/5 space-y-3"
                >
                  <h4 className="text-xs font-bold text-violet-600 uppercase tracking-wide">Generate New API Token</h4>
                  <form onSubmit={handleGenerateKey} className="flex gap-2 flex-wrap sm:flex-nowrap">
                    <input
                      type="text"
                      required
                      value={newKeyName}
                      onChange={(e) => setNewKeyName(e.target.value)}
                      placeholder="e.g. Zapier Workspace Integration"
                      className="flex-grow px-3.5 py-2.5 text-sm rounded-xl border border-border/60 bg-muted/20 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all"
                    />
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                      >
                        Generate
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNewKeyModal(false)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {generatedKey && (
                <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 size={16} /> Key Generated Successfully!
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    Copy this API key now. It won't be shown again for security reasons.
                  </p>

                  <div className="flex items-center gap-2 bg-card border border-border/60 p-2.5 rounded-lg">
                    <code className="text-xs text-foreground font-mono truncate flex-grow">
                      {generatedKey}
                    </code>
                    <button
                      onClick={() => handleCopyKey(generatedKey, "new_generated")}
                      className="p-1.5 rounded-lg border border-border/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-all shrink-0"
                    >
                      {copiedKeyId === "new_generated" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground font-semibold">
                      <th className="py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">Token Name</th>
                      <th className="py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">Key Value</th>
                      <th className="py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">Created</th>
                      <th className="py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider text-center">Status</th>
                      <th className="py-2.5 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {apiKeys.map((item) => (
                      <tr key={item.id} className="hover:bg-muted/10">
                        <td className="py-3 text-sm font-bold text-foreground">{item.name}</td>
                        <td className="py-3 text-sm font-mono">
                          <div className="flex items-center gap-1.5">
                            <span>
                              {visibleKeys[item.id] ? item.key : "ss_••••••••••••••••••••"}
                            </span>
                            <button
                              type="button"
                              onClick={() => toggleKeyVisibility(item.id)}
                              className="text-muted-foreground hover:text-foreground p-0.5"
                            >
                              {visibleKeys[item.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                            </button>
                          </div>
                        </td>
                        <td className="py-3 text-sm text-muted-foreground">{item.created}</td>
                        <td className="py-3 text-sm text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                            item.status === "Active"
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                              : "bg-muted border-border text-muted-foreground"
                          }`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 text-sm text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleCopyKey(item.key, item.id)}
                              disabled={item.status === "Revoked"}
                              title="Copy API Token"
                              className="p-1.5 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:pointer-events-none hover:bg-muted transition-all"
                            >
                              {copiedKeyId === item.id ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                            </button>
                            <button
                              onClick={() => handleRevokeKey(item.id, item.name)}
                              disabled={item.status === "Revoked"}
                              title="Revoke Token"
                              className="p-1.5 rounded-lg border border-border/60 text-rose-500 hover:bg-rose-500/10 disabled:opacity-50 disabled:pointer-events-none transition-all"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
