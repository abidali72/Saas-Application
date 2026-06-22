"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Which social platforms are currently supported?",
      a: "SocialSync supports direct posting and scheduling for Facebook Pages, Instagram Business accounts, LinkedIn company pages, X (formerly Twitter) profiles, TikTok creators, Pinterest boards, and YouTube channels."
    },
    {
      q: "Do I need to share my social account passwords?",
      a: "Absolutely not. We integrate using official OAuth 2.0 application programming interfaces (APIs). When you click connect, you are securely redirected to the social network's official authentication prompt to grant permissions. We never see nor store your passwords."
    },
    {
      q: "Can I manage multiple workspaces or brands?",
      a: "Yes! Our Pro Plan supports up to 3 workspaces, while our Business Plan supports unlimited workspaces. Each workspace has its own connected accounts list, calendar, media folders, and team collaboration settings."
    },
    {
      q: "What does the AI Post Assistant do?",
      a: "Our integrated AI helper generates post captions based on your key prompts, lets you select professional, witty, casual, or persuasive tones, and contextually extracts highly relevant trending hashtags to maximize impressions."
    },
    {
      q: "Is there a limit on scheduled posts?",
      a: "Free plans are limited to 10 scheduled posts at any given time. Our Pro and Business Plans feature unlimited scheduled queues, allowing you to queue campaigns months in advance."
    },
    {
      q: "Can I invite my clients to review drafts?",
      a: "Yes. In the team configurations panel, you can invite members with 'Viewer' roles. They can inspect drafts, write comments, and grant approval to post queues without having the permission to publish directly."
    }
  ];

  const filteredFaqs = faqs.filter(faq =>
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
          Support
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Find fast answers regarding connections, billing, AI credits, and account safety.
        </p>

        <div className="relative max-w-md mx-auto mt-8">
          <Search className="w-5 h-5 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border/60 bg-card text-foreground focus:ring-1 focus:ring-violet-500 focus:outline-none text-sm shadow-sm transition-all"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm md:text-base text-foreground hover:bg-muted/30 focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  {isOpen ? <ChevronUp size={18} className="text-muted-foreground shrink-0" /> : <ChevronDown size={18} className="text-muted-foreground shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center text-muted-foreground">
            <HelpCircle size={36} className="mx-auto text-muted-foreground/30 mb-2" />
            <span>No matching questions found. Try search keywords like 'Pro' or 'OAuth'.</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
