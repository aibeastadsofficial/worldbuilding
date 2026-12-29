import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How WORLDBUILDING handles project briefs and browser data.",
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/privacy" } } : {}),
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/" className={styles.breadcrumb}>
            ← Back to home
          </Link>
          <h1 className={`heading-display ${styles.heroTitle}`}>Privacy notice</h1>
          <p className={styles.lead}>
            WORLDBUILDING keeps brief preparation in your browser until you explicitly copy, download or choose to send it.
          </p>

          <div className={styles.prose}>
            <h2>Brief builder & local state</h2>
            <p>
              Selections made in the hero, salon interactive demo or brief builder stay in memory or temporary session storage strictly to preserve your place across pages. Sensitive personal contact fields are not placed into URLs, analytics or persistent storage.
            </p>

            <h2>No unconfigured data collection</h2>
            <p>
              When no direct server intake channel is enabled, the brief builder lets you review, copy or download a plain-text brief directly on your device. If a WhatsApp number is configured by the business owner, opening WhatsApp only starts after your explicit tap.
            </p>

            <h2>Questions</h2>
            <p>
              You can return to the brief builder anytime to adjust your notes or start over cleanly.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
