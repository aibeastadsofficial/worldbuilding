"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SERVICES, type ServiceSlug } from "@/data/worldbuilding";
import { ServiceMiniSample } from "./ServiceMiniSample";
import styles from "./ServicesSection.module.css";

export function ServicesSection() {
  const [openSlug, setOpenSlug] = useState<ServiceSlug | null>("software-development");

  return (
    <section className={styles.section} id="five-services" aria-labelledby="services-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="section-label">04 / Five services</span>
          <h2 id="services-heading" className={`heading-display ${styles.heading}`}>
            Everything needed from the first click to the daily clock-in.
          </h2>
        </div>

        <div className={styles.rows}>
          {SERVICES.map((service) => {
            const expanded = openSlug === service.slug;
            return (
              <div
                key={service.slug}
                className={`${styles.row} ${expanded ? styles.rowExpanded : ""}`}
              >
                <button
                  type="button"
                  className={styles.rowTrigger}
                  aria-expanded={expanded}
                  onClick={() => setOpenSlug(expanded ? null : service.slug)}
                >
                  <span className={styles.rowNumber}>{service.number}</span>
                  <span className={styles.rowTitleWrap}>
                    <span className={styles.rowTitle}>{service.name}</span>
                    <span className={styles.rowSummary}>{service.summary}</span>
                  </span>
                  <span
                    className={styles.rowBadge}
                    style={{ backgroundColor: service.accent, color: service.textOnAccent }}
                  >
                    {expanded ? "−" : "+"}
                  </span>
                </button>

                {expanded && (
                  <div className={styles.rowBody}>
                    <div className={styles.detailsCol}>
                      <p className={styles.problemText}>{service.problem}</p>
                      <ul className={styles.deliverables}>
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <div className={styles.rowActions}>
                        <Link href={`/services/${service.slug}`} className={styles.servicePageLink}>
                          Explore {service.name} →
                        </Link>
                        <Link
                          href={`/start?services=${service.slug}`}
                          className={styles.serviceBriefLink}
                        >
                          Add to brief ↗
                        </Link>
                      </div>
                    </div>

                    <div className={styles.sampleCol}>
                      <ServiceMiniSample slug={service.slug} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
