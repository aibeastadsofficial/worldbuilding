import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ConceptsExplorer } from "@/components/ConceptsExplorer";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Concepts",
  description:
    "Explore seven interactive WORLDBUILDING concepts across salon booking, staff attendance, local SEO, retail catalogues and ad campaigns.",
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/concepts" } } : {}),
};

export default function ConceptsPage() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/" className={styles.breadcrumb}>
            ← Back to home
          </Link>
          <h1 className={`heading-display ${styles.heroTitle}`}>
            Seven working concepts. Every piece marked clearly.
          </h1>
          <p className={styles.lead}>
            Each concept demonstrates how websites, apps, CRM, local search and ads solve a real everyday bottleneck. Share any concept with its link.
          </p>

          <Suspense fallback={<p style={{ marginTop: 24 }}>Loading concepts…</p>}>
            <ConceptsExplorer />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
