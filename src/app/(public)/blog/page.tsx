"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Calendar, Clock, ArrowRight, User } from "lucide-react";

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Strategy", "Social Algorithms", "AI Copywriting", "Product Updates"];

  const posts = [
    {
      title: "The 2026 Social Media Algorithm Blueprint",
      summary: "Understand what content formats Facebook, Instagram, and LinkedIn are prioritizing this year to 10x organic outreach.",
      category: "Social Algorithms",
      author: "Alex Rivera",
      date: "Jun 12, 2026",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&auto=format&fit=crop&q=80"
    },
    {
      title: "10 Ways to Auto-Optimize Social Publishing Times",
      summary: "Publishing blindly wastes hours of creation work. Learn how our smart queues maximize impressions per post.",
      category: "Strategy",
      author: "Marcus Vance",
      date: "May 28, 2026",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=80"
    },
    {
      title: "Writing Highly Engaging AI Captions That Convert",
      summary: "A breakdown of prompt formulas for tone-based caption generation. Professional vs. Witty tones compared.",
      category: "AI Copywriting",
      author: "Jessica Chen",
      date: "May 15, 2026",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=500&auto=format&fit=crop&q=80"
    },
    {
      title: "Introducing SocialSync Calendar V2: Drag & Drop",
      summary: "Review the development behind our new calendar redesign, support for weekly layouts, and platform color codes.",
      category: "Product Updates",
      author: "Jessica Chen",
      date: "Apr 20, 2026",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=500&auto=format&fit=crop&q=80"
    }
  ];

  const filteredPosts = selectedCategory === "All"
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
          Resources
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">The SocialSync Growth Blog</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Industry secrets, algorithmic guides, and marketing templates written by makers and specialists.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white border-transparent shadow-lg shadow-violet-500/25"
                  : "bg-card text-muted-foreground border-border/60 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {filteredPosts.map((post, idx) => (
          <motion.article
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.4 }}
            className="bg-card border border-border/60 rounded-2xl p-6 overflow-hidden hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="h-48 rounded-xl overflow-hidden relative mb-4">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-3 py-1 text-white bg-gradient-to-r from-violet-600 to-purple-600">
                  {post.category}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="font-bold text-lg leading-snug text-foreground hover:text-transparent hover:bg-gradient-to-r hover:from-violet-600 hover:to-purple-600 hover:bg-clip-text transition-all">
                  {post.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {post.summary}
                </p>
              </div>
            </div>

            <div className="pt-5 mt-4 border-t border-border/50 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-[10px] font-bold">
                  {post.author.charAt(0)}
                </div>
                <span className="font-semibold text-muted-foreground">{post.author}</span>
              </div>
              <button className="flex items-center text-xs font-bold gap-1 bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent hover:gap-1.5 transition-all">
                <span>Read Full Article</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
