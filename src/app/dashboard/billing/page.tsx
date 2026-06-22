"use client";

import React, { useState } from "react";
import { useSocialSync } from "@/context/SocialSyncContext";
import {
  CreditCard, Check, FileText, Receipt,
  Zap, Crown, Building
} from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
};

export default function Billing() {
  const { billing, upgradePlan, invoices } = useSocialSync();
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(billing.billingCycle);

  const plans = [
    {
      name: "Free" as const,
      monthlyPrice: 0,
      yearlyPrice: 0,
      icon: <Zap size={20} />,
      features: ["2 Accounts", "10 Posts/mo", "Basic Analytics"],
    },
    {
      name: "Pro" as const,
      monthlyPrice: 49,
      yearlyPrice: 39,
      icon: <Crown size={20} />,
      features: ["7 Accounts", "Unlimited Posts", "AI Assistant", "3 Team Members"],
    },
    {
      name: "Business" as const,
      monthlyPrice: 99,
      yearlyPrice: 79,
      icon: <Building size={20} />,
      features: ["Unlimited Accounts", "Unlimited Posts", "Bulk Upload", "Unlimited Team"],
    },
  ];

  const handleUpgrade = (planName: "Free" | "Pro" | "Business") => {
    upgradePlan(planName, billingCycle);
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
          Billing & Subscription
        </h1>
        <p className="text-sm text-muted-foreground">Manage your subscription plan, billing cycle, and review invoice history.</p>
      </motion.div>

      <motion.div variants={itemVariants} className="bg-gradient-to-r from-violet-600/10 via-purple-600/5 to-card border border-violet-500/20 rounded-2xl p-5 lg:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-600/15 to-purple-600/15 flex items-center justify-center text-violet-600">
            <Crown size={24} />
          </div>
          <div>
            <h3 className="font-black text-lg text-foreground">{billing.plan} Plan</h3>
            <p className="text-xs text-muted-foreground">
              {billing.price}/month · Billed {billing.billingCycle}
            </p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-500 self-start sm:self-center">
          Active Subscription
        </span>
      </motion.div>

      <motion.div variants={itemVariants} className="flex items-center justify-center">
        <div className="bg-muted/80 border border-border/60 p-1 rounded-full flex items-center">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
              billingCycle === "monthly" ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20" : "text-muted-foreground"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 inline-flex items-center gap-1.5 ${
              billingCycle === "yearly" ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20" : "text-muted-foreground"
            }`}
          >
            Yearly
            <span className="bg-emerald-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">-20%</span>
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
          const isActive = billing.plan === plan.name;
          return (
            <motion.div
              key={plan.name}
              variants={itemVariants}
              className={`bg-card border rounded-2xl p-5 lg:p-6 flex flex-col justify-between transition-all ${
                isActive ? "border-violet-500/50 shadow-lg shadow-violet-500/10 scale-[1.02]" : "border-border/60 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isActive ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white" : "bg-muted text-muted-foreground"
                  }`}>
                    {plan.icon}
                  </div>
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                </div>
                <div className="flex items-baseline mb-5">
                  <span className="text-3xl font-black">${price}</span>
                  <span className="text-xs text-muted-foreground ml-1">/mo</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center text-xs">
                      <Check size={14} className="text-emerald-500 mr-2 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => handleUpgrade(plan.name)}
                disabled={isActive}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? "bg-muted text-muted-foreground cursor-default"
                    : "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 hover:scale-[1.02] active:scale-[0.98]"
                }`}
              >
                {isActive ? "Current Plan" : `Switch to ${plan.name}`}
              </button>
            </motion.div>
          );
        })}
      </div>

      <motion.div variants={itemVariants} className="bg-card border border-border/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 lg:px-6 py-4 border-b border-border bg-muted/20 flex items-center gap-2">
          <Receipt size={16} className="text-violet-600" />
          <h3 className="font-bold text-sm uppercase tracking-wider">Invoice History</h3>
        </div>
        <div className="divide-y divide-border/60">
          {invoices.length > 0 ? (
            invoices.map((inv) => (
              <div key={inv.id} className="px-5 lg:px-6 py-4 flex items-center justify-between hover:bg-muted/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                    <FileText size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{inv.id}</p>
                    <p className="text-[10px] text-muted-foreground">{inv.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-foreground">{inv.amount}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                    inv.status === "Paid" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {inv.status}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 lg:px-6 py-8 text-center text-xs text-muted-foreground">No invoices yet.</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
