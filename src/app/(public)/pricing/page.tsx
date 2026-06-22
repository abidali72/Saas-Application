"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, X, Sparkles, HelpCircle } from "lucide-react";
import { useSocialSync } from "@/context/SocialSyncContext";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const { upgradePlan } = useSocialSync();

  const plans = [
    {
      name: "Free",
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: "Essential scheduling options for beginners and hobbyists.",
      features: [
        { label: "2 Social Accounts", included: true },
        { label: "10 Scheduled Posts / month", included: true },
        { label: "Basic Analytics (7 days history)", included: true },
        { label: "Single User Workspace", included: true },
        { label: "AI Post Assistant", included: false },
        { label: "Platform Comparison Metrics", included: false },
        { label: "Bulk Post Uploader", included: false },
        { label: "Custom Invoice Branding", included: false },
        { label: "Priority Team Chat Support", included: false }
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Pro",
      monthlyPrice: 49,
      yearlyPrice: 39,
      description: "Complete campaign calendar, analytics comparison, and AI helpers.",
      features: [
        { label: "7 Social Accounts", included: true },
        { label: "Unlimited Scheduled Posts", included: true },
        { label: "30-Day Analytics History", included: true },
        { label: "Team Members (Up to 3)", included: true },
        { label: "AI Post Assistant", included: true },
        { label: "Platform Comparison Metrics", included: true },
        { label: "Bulk Post Uploader", included: false },
        { label: "Custom Invoice Branding", included: false },
        { label: "Priority Team Chat Support", included: false }
      ],
      cta: "Try Pro Free",
      popular: true
    },
    {
      name: "Business",
      monthlyPrice: 99,
      yearlyPrice: 79,
      description: "Enterprise scale multi-workspace, PDF reporting, and bulk management.",
      features: [
        { label: "Unlimited Social Accounts", included: true },
        { label: "Unlimited Scheduled Posts", included: true },
        { label: "Unlimited Analytics History", included: true },
        { label: "Unlimited Team Workspaces", included: true },
        { label: "AI Post Assistant", included: true },
        { label: "Platform Comparison Metrics", included: true },
        { label: "Bulk Post Uploader", included: true },
        { label: "Custom Invoice Branding", included: true },
        { label: "Priority Team Chat Support", included: true }
      ],
      cta: "Try Business Free",
      popular: false
    }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-semibold px-4 py-1.5 inline-block mb-4">
          Pricing
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Predictable plans for growing teams</h1>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Deploy content instantly, review cross-channel metrics, and collaborate without artificial walls. Try any plan free for 14 days.
        </p>

        <div className="flex items-center justify-center mt-10">
          <div className="bg-muted/80 border border-border p-1 rounded-full flex items-center space-x-1 relative">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Yearly billing</span>
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                -20%
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
        {plans.map((plan, index) => {
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`bg-card border border-border/60 rounded-2xl p-6 p-8 flex flex-col justify-between relative transition-all duration-300 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 ${
                plan.popular
                  ? "border-violet-500/40 shadow-xl scale-[1.03] md:-translate-y-2 z-10"
                  : "shadow-sm"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="font-bold text-2xl mb-1">{plan.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">{plan.description}</p>

                <div className="flex items-baseline mb-8">
                  <span className="text-5xl font-extrabold">${price}</span>
                  <span className="text-sm text-muted-foreground ml-1">/ month</span>
                </div>

                <div className="border-t border-border/80 pt-6 mb-8">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">What's included:</h4>
                  <ul className="space-y-3">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start text-sm">
                        {f.included ? (
                          <Check className="w-4 h-4 text-emerald-500 mr-2.5 mt-0.5 shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground/40 mr-2.5 mt-0.5 shrink-0" />
                        )}
                        <span className={f.included ? "text-foreground" : "text-muted-foreground/50"}>
                          {f.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/register?plan=${plan.name.toLowerCase()}&billing=${billingCycle}`}
                className={`w-full text-center py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                  plan.popular
                    ? "inline-flex items-center gap-2 justify-center rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98]"
                    : "bg-secondary text-secondary-foreground hover:bg-accent border border-border"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto border-t border-border pt-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-10">Frequently Asked Pricing Questions</h2>
        <div className="space-y-6">
          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 space-y-2">
            <h4 className="font-bold text-base">Can I change plans at any time?</h4>
            <p className="text-sm text-muted-foreground">Yes! You can upgrade or downgrade between monthly and yearly billing cycle subscriptions right inside your dashboard billing configurations panel.</p>
          </div>
          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 space-y-2">
            <h4 className="font-bold text-base">Is there a refund policy?</h4>
            <p className="text-sm text-muted-foreground">We offer a 100% money-back guarantee for your first 14 days of paid subscription usage. If you are not satisfied, write to support and we will issue a full refund immediately.</p>
          </div>
          <div className="bg-card border border-border/60 rounded-2xl p-6 hover:border-violet-500/20 hover:shadow-lg hover:shadow-violet-500/5 transition-all duration-300 space-y-2">
            <h4 className="font-bold text-base">Do you support agency billing models?</h4>
            <p className="text-sm text-muted-foreground">Our Business Plan supports unlimited workspaces, allowing you to configure separate environments for separate client campaigns and send consolidated billing statements.</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
