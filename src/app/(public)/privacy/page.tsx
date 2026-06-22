import React from "react";

export default function Privacy() {
  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto px-4 prose dark:prose-invert">
      <h1 className="text-3xl font-black mb-2">Privacy Policy</h1>
      <span className="text-xs text-muted-foreground block mb-8">Last Updated: June 17, 2026</span>
      
      <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
        <p>
          At SocialSync, we prioritize the protection of your digital content workspace. This policy details how we collect, process, and secure user information when using our scheduling applications.
        </p>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">1. Information We Collect</h2>
          <p>
            When registering, we collect name and email credentials. When connecting social accounts, we store official platform API tokens and profile handles. We do NOT collect nor store passwords for your third-party social media accounts.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">2. How We Use OAuth Access Tokens</h2>
          <p>
            The OAuth tokens granted are solely used to authenticate publication payloads to Facebook, Instagram, LinkedIn, TikTok, X, Pinterest, or YouTube on your explicit request. You can revoke these connection permissions in our Connected Accounts panel or direct from the social channel settings at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">3. Data Security & Storage</h2>
          <p>
            All network transactions are encrypted using SSL/TLS. Database stores are protected behind isolated security firewalls and API token configurations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-foreground">4. Contact Privacy</h2>
          <p>
            If you have questions regarding workspace data deletion requests, email our data safety officer at <a href="mailto:privacy@socialsync.io" className="text-primary hover:underline font-semibold">privacy@socialsync.io</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
