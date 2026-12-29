import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ServiceMiniSample } from "@/components/ServiceMiniSample";
import { SERVICES, getServiceBySlug } from "@/data/worldbuilding";
import { SITE_CONFIG } from "@/config/contact";
import styles from "@/app/subpages.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.name,
    description: `${service.name} by WORLDBUILDING — ${service.summary}`,
    ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: `/services/${service.slug}` } } : {}),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <SiteHeader tone="light" />
      <main className={styles.main}>
        <div className="container">
          <Link href="/services" className={styles.breadcrumb}>
            ← All services / {service.number}
          </Link>

          <h1 className={`heading-display ${styles.heroTitle}`}>{service.headline}</h1>
          <p className={styles.lead}>
            <strong>{service.name}:</strong> {service.summary}
          </p>

          <div
            className={styles.accentBanner}
            style={{ backgroundColor: service.accent, color: service.textOnAccent }}
          >
            <span className="section-label">The problem we fix</span>
            <p style={{ margin: "10px 0 0", fontSize: "1.05rem", maxWidth: "68ch", fontWeight: 700 }}>
              {service.problem}
            </p>
          </div>

          <div className={styles.grid2}>
            <div className={styles.card}>
              <div className={styles.cardTop}>
                <span className="section-label">What you receive</span>
                <h2 className={styles.cardTitle}>Deliverables</h2>
                <ul className={styles.list}>
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.pillActions}>
                <Link href={`/start?services=${service.slug}`} className={styles.primaryBtn}>
                  Start brief with {service.shortName} ↗
                </Link>
                <Link href="/concepts" className={styles.secondaryBtn}>
                  See concepts
                </Link>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardTop}>
                <span className="section-label">Working sample</span>
                <h2 className={styles.cardTitle}>{service.sampleTitle}</h2>
                <p className={styles.cardCopy}>{service.sampleDescription}</p>
              </div>
              <ServiceMiniSample slug={service.slug} />
            </div>
          </div>

          <section style={{ marginTop: "44px" }} aria-labelledby="service-faq-heading">
            <span className="section-label">Questions on {service.name}</span>
            <h2 id="service-faq-heading" className="heading-display" style={{ fontSize: "1.8rem", marginTop: "8px" }}>
              Before you decide
            </h2>
            <div className={styles.faqList}>
              {service.faqs.map((faq) => (
                <article key={faq.question} className={styles.faqCard}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
