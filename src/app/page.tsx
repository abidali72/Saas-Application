"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  ArrowRight, Sparkles, Calendar, BarChart3, Users, Zap, Shield,
  Share2, Play, CheckCircle, Facebook, Instagram, Linkedin, Twitter,
  ChevronRight, Star, Globe, Clock, Layers, Palette, MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Home() {
  const { user } = useSocialSync();
  const [sandboxText, setSandboxText] = useState("Just setting up my SocialSync dashboard! Building a multi-platform audience has never been easier.");
  const [activePreview, setActivePreview] = useState<'facebook' | 'instagram' | 'linkedin'>('facebook');

  const features = [
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Smart Calendar",
      desc: "Visually plan and drag-and-drop posts into your content timeline with intelligent scheduling.",
      gradient: "from-violet-500 to-purple-500",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "AI Caption Generator",
      desc: "Generate captivating captions and relevant hashtags in seconds with our AI engine.",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: "Cross-Platform Analytics",
      desc: "Compare likes, impressions, and follower growth with beautiful interactive charts.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Team Collaboration",
      desc: "Invite teammates, assign roles, and track publishing activity across your workspace.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Optimal Timing",
      desc: "AI analyzes your audience activity to publish when engagement peaks on each platform.",
      gradient: "from-rose-500 to-pink-500",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Secure OAuth 2.0",
      desc: "Direct platform integration keeps your accounts secure without sharing credentials.",
      gradient: "from-cyan-500 to-blue-500",
    },
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      desc: "Perfect for getting started",
      features: ["2 Connected Accounts", "10 Scheduled Posts/mo", "Basic Analytics", "Single Workspace"],
      cta: "Start Free",
      popular: false,
    },
    {
      name: "Pro",
      price: "$49",
      desc: "Ideal for content creators",
      features: ["7 Connected Accounts", "Unlimited Scheduling", "AI Assistant", "Platform Comparisons", "Team (3 members)"],
      cta: "Start 14-Day Trial",
      popular: true,
    },
    {
      name: "Business",
      price: "$99",
      desc: "Built for teams & agencies",
      features: ["All Platforms", "Unlimited Posts", "Bulk Uploader", "PDF Reports", "Unlimited Team", "Priority Support"],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const stats = [
    { value: "10K+", label: "Active Users" },
    { value: "50K+", label: "Posts Scheduled" },
    { value: "99.9%", label: "Uptime" },
    { value: "8+", label: "Platforms" },
  ];

  const testimonials = [
    { quote: "SocialSync transformed our social media workflow. We're saving 15+ hours per week.", name: "Sarah Chen", role: "Marketing Director", company: "TechFlow Inc." },
    { quote: "The AI caption generator alone is worth the subscription. Game changer for our team.", name: "Marcus Johnson", role: "Content Strategist", company: "GrowthLab" },
    { quote: "Finally, a tool that handles all our platforms in one place. The analytics are incredible.", name: "Emily Rodriguez", role: "Social Media Manager", company: "BrandVibe" },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-24 pb-16 md:pb-24">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 -left-40 w-[500px] h-[500px] bg-violet-500/15 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-0 -right-40 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-float-slow" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/5 rounded-full blur-[150px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-600 dark:text-violet-400 text-xs font-semibold mb-6">
              <Sparkles size={12} />
              <span>AI-Powered Multi-Platform Scheduler</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Synchronize Your{" "}
              <span className="gradient-text">Social Universe</span>
              <br />
              <span className="text-foreground">10x Your Engagement</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Compose once. Preview everywhere. Schedule intelligently across Facebook, Instagram, LinkedIn, TikTok, X, Pinterest, and YouTube — all from one stunning dashboard.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link
                href={user ? "/dashboard" : "/register"}
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>{user ? "Go to Dashboard" : "Start For Free"}</span>
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/features"
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-bold bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
              >
                <Play size={16} className="fill-current" />
                <span>See How It Works</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Interactive Sandbox */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            className="max-w-6xl mx-auto relative"
          >
            <div className="gradient-border rounded-2xl bg-card/80 backdrop-blur-xl p-6 md:p-8 shadow-2xl">
              <div className="absolute -top-3.5 left-6 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-lg">
                <span className="flex items-center gap-1.5">
                  <Sparkles size={11} /> Live Sandbox
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mt-2">
                <div className="space-y-5">
                  <div>
                    <h3 className="font-bold text-lg mb-1">Compose Post</h3>
                    <p className="text-xs text-muted-foreground">Type below to see a live preview across platforms.</p>
                  </div>
                  <div className="rounded-xl border border-border bg-muted/30 p-4">
                    <textarea
                      value={sandboxText}
                      onChange={(e) => setSandboxText(e.target.value)}
                      rows={4}
                      className="w-full bg-transparent border-0 p-0 text-sm focus:outline-none resize-none placeholder:text-muted-foreground/50"
                      placeholder="Type your post content here..."
                    />
                    <div className="flex justify-between items-center pt-3 border-t border-border mt-2">
                      <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-muted-foreground">
                        {sandboxText.length} chars
                      </span>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Sparkles size={10} className="text-violet-500" /> AI Enhanced
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Preview Platform</span>
                    <div className="flex gap-1.5 bg-muted/50 p-1 rounded-xl border border-border">
                      {[
                        { id: 'facebook' as const, icon: Facebook, color: "text-[#1877f2]" },
                        { id: 'instagram' as const, icon: Instagram, color: "text-[#e1306c]" },
                        { id: 'linkedin' as const, icon: Linkedin, color: "text-[#0077b5]" },
                      ].map(({ id, icon: Icon, color }) => (
                        <button
                          key={id}
                          onClick={() => setActivePreview(id)}
                          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                            activePreview === id
                              ? "bg-card text-foreground shadow-sm border border-border"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                          }`}
                        >
                          <Icon size={14} className={color} />
                          <span className="capitalize">{id}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card overflow-hidden shadow-inner min-h-[320px]">
                  <div className="px-4 py-2.5 border-b border-border bg-muted/20 flex items-center justify-between text-[10px] text-muted-foreground">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="font-mono font-semibold text-[10px] uppercase tracking-wider">{activePreview} Preview</span>
                    <Share2 size={11} />
                  </div>
                  <div className="p-5 flex items-center justify-center min-h-[260px] bg-muted/10">
                    {activePreview === 'facebook' && (
                      <div className="w-full max-w-sm bg-card rounded-xl border border-border/80 shadow-sm p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md">SS</div>
                          <div>
                            <p className="font-semibold text-sm">SocialSync Page</p>
                            <span className="text-[10px] text-muted-foreground">Sponsored · Just now</span>
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-3">{sandboxText || "Start typing to preview..."}</p>
                        <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center text-xs text-muted-foreground border border-border/50">
                          [Media Preview]
                        </div>
                      </div>
                    )}
                    {activePreview === 'instagram' && (
                      <div className="w-full max-w-xs bg-card rounded-xl border border-border/80 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between p-3 border-b border-border/50">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1.5px]">
                              <div className="w-full h-full rounded-full bg-card flex items-center justify-center text-[9px] font-bold">SS</div>
                            </div>
                            <span className="font-semibold text-xs">socialsync.io</span>
                          </div>
                          <span className="font-bold text-xs pb-1">···</span>
                        </div>
                        <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center text-xs text-muted-foreground">[Media]</div>
                        <div className="p-3 space-y-2">
                          <div className="flex gap-3 text-sm">❤️ 💬 ✈️</div>
                          <p className="text-xs leading-relaxed"><span className="font-semibold mr-1.5">socialsync.io</span>{sandboxText}</p>
                        </div>
                      </div>
                    )}
                    {activePreview === 'linkedin' && (
                      <div className="w-full max-w-sm bg-card rounded-xl border border-border/80 shadow-sm p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold text-xs shadow-md">SS</div>
                          <div>
                            <div className="flex items-center gap-1">
                              <p className="font-semibold text-sm">SocialSync HQ</p>
                              <span className="text-[10px] text-muted-foreground">· 1st</span>
                            </div>
                            <p className="text-[10px] text-muted-foreground">Empowering SaaS workflows</p>
                            <span className="text-[10px] text-muted-foreground">Just now</span>
                          </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-3">{sandboxText}</p>
                        <div className="border border-border/60 rounded-lg bg-muted/20 p-3 flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-xs">SocialSync Hub</p>
                            <p className="text-[10px] text-muted-foreground">socialsync.io</p>
                          </div>
                          <span className="text-xs font-semibold text-violet-600">Learn more →</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-border/50 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-extrabold gradient-text">{stat.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold mb-4">Powerful Features</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Everything to automate social growth</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Scale your content engine, optimize publishing, and track performance across every platform.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group relative bg-card border border-border/60 hover:border-violet-500/30 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/5 hover:-translate-y-0.5"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center text-white shadow-lg mb-4 group-hover:scale-105 transition-transform duration-300`}>
                  {feat.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold mb-4">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Loved by teams worldwide</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Hear from the creators and marketers who transformed their workflow.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-card border border-border/60 rounded-2xl p-6 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-[11px] text-muted-foreground">{t.role} · {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold mb-4">Pricing</span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Flexible, transparent pricing</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Choose the plan that fits your scale. Upgrade or cancel anytime.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`relative rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-b from-violet-600/5 to-purple-600/5 border-2 border-violet-500/40 shadow-2xl shadow-violet-500/10 scale-[1.02]"
                    : "bg-card border border-border/60 hover:border-violet-500/20 shadow-sm hover:shadow-lg"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="font-bold text-xl mb-1">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground mb-5">{plan.desc}</p>
                  <div className="flex items-baseline mb-6">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    {plan.price !== "$0" && <span className="text-xs text-muted-foreground ml-1.5">/month</span>}
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/register"
                  className={`w-full text-center py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                    plan.popular
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.01]"
                      : "bg-secondary text-secondary-foreground hover:bg-accent border border-border"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-violet-600/10 via-purple-600/5 to-transparent" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Ready to streamline your social media workflow?</h2>
            <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
              Join thousands of marketers and creators automating their cross-platform social presence today.
            </p>
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full text-base font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Start Your 14-Day Trial</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
