import React from "react";

export default function Terms() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto px-4 prose dark:prose-invert">
      <h1 className="text-3xl font-black mb-2">Terms of Service</h1>
      <span className="text-xs text-muted-foreground block mb-8">Last Updated: June 17, 2026</span>
      
      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <p>
          By creating a SocialSync workspace, you agree to these Terms of Service. Please review our platform usage guidelines.
        </p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. Account Workspace Rules</h2>
          <p>
            You are responsible for maintaining the safety of your SocialSync login sessions and all post queues generated inside your workspace. Any automated publishing that violates third-party developer policies (e.g., spamming, harassment) will result in immediate termination of your workspace.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. AI Post Generation Credits</h2>
          <p>
            Our AI Post Assistant leverages custom API resources. We reserve the right to limit excessively high volumes of AI caption generation requests that threaten overall server bandwidth.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">3. Service Availability</h2>
          <p>
            We strive for 99.9% uptime. However, SocialSync depends directly on official API endpoints provided by Facebook, Instagram, LinkedIn, TikTok, X, Pinterest, and YouTube. We are not liable for scheduling delays caused by network outages or API breaking modifications on third-party channels.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">4. Termination & Billing</h2>
          <p>
            You can delete your account or cancel your paid Pro/Business subscription plan at any time. Active subscriptions remain functional until the end of the current billing cycle.
          </p>
        </section>
      </div>
    </div>
  );
}
