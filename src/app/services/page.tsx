import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SERVICES } from "@/data/worldbuilding";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore WORLDBUILDING's five services: Software Development, App Development, Website Development, SEO and Digital Marketing.",
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/services" } } : {}),
};

export default function ServicesIndexPage() {
  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/" className={styles.breadcrumb}>
            ← Back to home
          </Link>
          <h1 className={`heading-display ${styles.heroTitle}`}>
            Five connected services for one busy team.
          </h1>
          <p className={styles.lead}>
            Start with one service or connect all five—from Google Maps discovery and ad campaigns to websites, booking apps, lead follow-up and daily staff attendance.
          </p>

          <div className={styles.cardGrid}>
            {SERVICES.map((service) => (
              <article key={service.slug} className={styles.card}>
                <div className={styles.cardTop}>
                  <span
                    className={styles.numTag}
                    style={{ backgroundColor: service.accent, color: service.textOnAccent }}
                  >
                    {service.number} · {service.panelCode}
                  </span>
                  <h2 className={styles.cardTitle}>{service.name}</h2>
                  <p className={styles.cardCopy}>{service.summary}</p>
                  <ul className={styles.list}>
                    {service.deliverables.slice(0, 3).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.pillActions}>
                  <Link href={`/services/${service.slug}`} className={styles.primaryBtn}>
                    View service →
                  </Link>
                  <Link href={`/start?services=${service.slug}`} className={styles.secondaryBtn}>
                    Add to brief
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
