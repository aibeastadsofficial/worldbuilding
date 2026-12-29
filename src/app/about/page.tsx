import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why WORLDBUILDING brings customer acquisition and everyday business operations together under one team.",
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/about" } } : {}),
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/" className={styles.breadcrumb}>
            ← Back to home
          </Link>
          <h1 className={`heading-display ${styles.heroTitle}`}>
            Customer acquisition and daily operations belong in one system.
          </h1>
          <p className={styles.lead}>
            WORLDBUILDING works with business owners who are tired of coordinating one vendor for ads, another for the website and spreadsheets for staff shifts.
          </p>

          <div className={styles.prose}>
            <h2>Why one team matters</h2>
            <p>
              When marketing, booking and operations are built separately, the gaps fall straight onto the owner&apos;s phone. Ads send clicks to slow pages, enquiries sit unanswered in personal chats, and nobody knows which staff member is free or clocked in.
            </p>
            <p>
              WORLDBUILDING handles Software Development, App Development, Website Development, SEO and Digital Marketing together so the journey works cleanly from the first click to the daily clock-in.
            </p>

            <h2>How we keep scope clear</h2>
            <p>
              You can hire us for a single piece—such as a Google Business Profile cleanup, a website rebuild or an internal staff attendance tool—or connect several pieces over time. Every engagement starts with a plain-English scope and confirmed fee before work begins.
            </p>

            <div className={styles.pillActions}>
              <Link href="/start" className={styles.primaryBtn}>
                Start a project ↗
              </Link>
              <Link href="/services" className={styles.secondaryBtn}>
                Explore five services
              </Link>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
