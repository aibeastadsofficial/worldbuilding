import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BriefBuilder } from "@/components/BriefBuilder";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Prepare your WORLDBUILDING project brief—select a goal, pick services, add your business type and export or copy your brief.",
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/start" } } : {}),
};

export default function StartPage() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/" className={styles.breadcrumb}>
            ← Back to home
          </Link>
          <h1 className={`heading-display ${styles.heroTitle}`}>
            Prepare your project brief.
          </h1>
          <p className={styles.lead}>
            Pick what you want to fix first. Review, edit, copy or download your brief—no account or unnecessary personal details required.
          </p>

          <Suspense fallback={<p style={{ marginTop: 24 }}>Loading brief builder…</p>}>
            <BriefBuilder />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
