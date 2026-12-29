import React from "react";
import Link from "next/link";
import { WMark } from "./BrandMark";
import { SERVICES, SITE_NAME_TAGLINE } from "./footerConstants";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.markLink} aria-label="WORLDBUILDING Home">
            <WMark size={44} />
            <span className={styles.word}>WORLDBUILDING</span>
          </Link>
          <p className={styles.tagline}>{SITE_NAME_TAGLINE}</p>
        </div>

        <div className={styles.linksGrid}>
          <div className={styles.col}>
            <p className={styles.colTitle}>Services</p>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Studio</p>
            <ul>
              <li>
                <Link href="/services">All services</Link>
              </li>
              <li>
                <Link href="/concepts">Concepts</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/start">Start a project</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
