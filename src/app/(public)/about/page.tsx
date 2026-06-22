"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Heart, Target, Sparkles, Milestone } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: <Target className="w-5 h-5 text-indigo-500" />,
      title: "Simplicity First",
      desc: "We build intuitive solutions. If a feature makes social management more complex, we redesign it from scratch."
    },
    {
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      title: "Customer Centric",
      desc: "Our roadmap is heavily guided by our user suggestions and feedback. We serve content creators of all scales."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-amber-500" />,
      title: "Constant Innovation",
      desc: "We integrate modern AI caption helpers, auto-time optimization, and rich data tables to keep you ahead."
    }
  ];

  const team = [
    {
      name: "Alex Rivera",
      role: "CEO & Co-Founder",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      bio: "Ex-Buffer marketing growth lead. Passionate about empowering digital content workflows."
    },
    {
      name: "Marcus Vance",
      role: "CTO & Co-Founder",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      bio: "Systems architect. Dedicated to sub-second API speeds and cloud deployment safety."
    },
    {
      name: "Jessica Chen",
      role: "Head of Product Design",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
      bio: "Believer in clean interfaces, micro-interactions, and accessible web systems."
    }
  ];

  const timeline = [
    { year: "2024", title: "Project Inception", desc: "First design drafts for a unified cross-platform publisher dashboard." },
    { year: "2025", title: "SocialSync Beta", desc: "Launched private beta, onboarding over 500 early creator brands." },
    { year: "2026", title: "V1 Launch", desc: "Official launch with AI suggestions, drag-drop calendars, and Recharts analytics." }
  ];

  return (
    <div className="py-24 space-y-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
          Our Story
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Empowering creators to sync their digital presence</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          SocialSync was founded in 2024 by a small team of marketers and developers tired of having ten separate browser tabs open just to schedule a single campaign. We set out to build the fastest, cleanest SaaS workspace in the social ecosystem.
        </p>
      </motion.div>

      <div className="section-gradient py-24 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
              Values
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold">Core Principles We Live By</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mb-4 text-white">
                  {v.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 p-8 md:p-12"
      >
        <div className="text-center mb-12">
          <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
            Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold">Our Journey</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {timeline.map((item, i) => (
            <div key={i} className="space-y-3 relative z-10 text-center md:text-left">
              <span className="inline-block rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5">
                {item.year}
              </span>
              <h4 className="font-bold text-lg">{item.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto"
        >
          <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
            Team
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">Meet the Dream Team</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">The makers, thinkers, and builders behind the SocialSync platform.</p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-card border border-border/60 rounded-2xl p-6 overflow-hidden hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
            >
              <img src={m.avatar} alt={m.name} className="w-full h-56 object-cover rounded-xl mb-4" />
              <h4 className="font-bold text-lg">{m.name}</h4>
              <span className="text-xs font-semibold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent block mb-3">{m.role}</span>
              <p className="text-xs text-muted-foreground leading-relaxed">{m.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
