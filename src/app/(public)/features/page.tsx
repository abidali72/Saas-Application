"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles, Calendar, BarChart3, Users, Clock, Globe, Zap, ArrowRight,
  Facebook, Instagram, Linkedin, Twitter, PlayCircle
} from "lucide-react";

export default function Features() {
  const deepFeatures = [
    {
      badge: "Publishing",
      title: "One-Click Multi-Platform Composer",
      description: "Write once and configure custom edits per social channel. Customize image aspect ratios, hashtags, emojis, and preview exactly what the post looks like on Facebook, Instagram, LinkedIn, and more, before hitting publish.",
      bullets: ["Tailored captions per platform", "In-editor emoji and hashtag assistant", "Dynamic video thumbnail selectors", "Bulk CSV/Excel scheduler support"],
      icon: <Sparkles className="w-6 h-6 text-indigo-500" />,
      alignLeft: true,
      image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80"
    },
    {
      badge: "Scheduling",
      title: "Visual Drag-and-Drop Content Calendar",
      description: "Get a bird's-eye view of your entire social media strategy. View scheduled posts by week or month. Simply drag and drop posts to reschedule, and use smart suggestions to optimize release times.",
      bullets: ["Weekly and monthly views", "Simple drag-and-drop rescheduling", "Category color coding", "Auto-optimized publishing queues"],
      icon: <Calendar className="w-6 h-6 text-purple-500" />,
      alignLeft: false,
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&auto=format&fit=crop&q=80"
    },
    {
      badge: "Analytics",
      title: "Cross-Channel Performance Comparison",
      description: "Stop jumping between platforms to see how your campaigns performed. Review aggregated reach, follower growth, likes, and impressions side-by-side. Spot trends and export client reports instantly.",
      bullets: ["Aggregated metrics dashboards", "Platform comparison charts", "Best performing post indicators", "Export to PDF or CSV"],
      icon: <BarChart3 className="w-6 h-6 text-emerald-500" />,
      alignLeft: true,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80"
    },
    {
      badge: "Collaboration",
      title: "Secure Team Workspaces & Roles",
      description: "Work seamlessly with copywriters, designers, and clients. Establish multi-tier approval workflows, restrict billing access, set specific page permissions, and inspect team audit trails.",
      bullets: ["Invite members via email link", "Viewer, Editor, and Admin presets", "Post approval queues", "Teammate activity audit history"],
      icon: <Users className="w-6 h-6 text-blue-500" />,
      alignLeft: false,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="py-24 space-y-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto text-center px-4"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5">
          Platform Capabilities
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mt-4 mb-4">
          Streamline your entire social workspace in one place
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          From writing and AI generation to scheduling, team collaboration, and client performance reports, SocialSync replaces five different tools.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {deepFeatures.map((feat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              feat.alignLeft ? "" : "lg:flex-row-reverse"
            }`}
            style={{ direction: feat.alignLeft ? 'ltr' : 'rtl' }}
          >
            <div className="space-y-6" style={{ direction: 'ltr' }}>
              <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block">
                {feat.badge}
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight">{feat.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{feat.description}</p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {feat.bullets.map((b, i) => (
                  <li key={i} className="flex items-center text-sm">
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 mr-2.5 shrink-0" />
                    <span className="text-foreground">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative group" style={{ direction: 'ltr' }}>
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/10 to-purple-600/10 rounded-2xl blur-xl group-hover:scale-105 transition-all -z-10" />
              <div className="bg-card border border-border/60 rounded-2xl overflow-hidden shadow-lg hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300">
                <img
                  src={feat.image}
                  alt={feat.title}
                  className="w-full h-80 object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-4 text-center py-12"
      >
        <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-r from-violet-600/10 to-purple-600/10 rounded-full blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Start publishing smarter today</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Claim your 14-day free trial on our Pro Plan and connect up to 7 accounts instantly. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Start Free Trial
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-secondary text-secondary-foreground border border-border hover:bg-accent/80 transition-all duration-200"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
