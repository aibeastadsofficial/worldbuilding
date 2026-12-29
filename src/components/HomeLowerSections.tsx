"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GENERAL_FAQS, WORK_STAGES } from "@/data/worldbuilding";
import styles from "./HomeLowerSections.module.css";

export function HowWeWorkSection() {
  return (
    <section className={styles.workSection} id="how-we-work" aria-labelledby="work-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="section-label">06 / How we work</span>
          <h2 id="work-heading" className={`heading-display ${styles.heading}`}>
            Clear deliverables at every stage.
          </h2>
        </div>

        <div className={styles.stageGrid}>
          {WORK_STAGES.map((stage) => (
            <article key={stage.number} className={styles.stageCard}>
              <div className={styles.stageTop}>
                <span className={styles.stageNum}>{stage.number}</span>
                <span className={styles.deliverablePill}>{stage.deliverable}</span>
              </div>
              <h3 className={styles.stageTitle}>{stage.stage}</h3>
              <p className={styles.stageDesc}>{stage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={styles.faqSection} id="questions" aria-labelledby="faq-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="section-label">07 / Questions</span>
          <h2 id="faq-heading" className={`heading-display ${styles.heading}`}>
            Practical answers before we start.
          </h2>
          <p className={styles.faqSub}>
            Scope and fees are always confirmed in writing before work begins.
          </p>
        </div>

        <div className={styles.faqList}>
          {GENERAL_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className={styles.faqItem}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={styles.faqTrigger}
                >
                  <span>{faq.question}</span>
                  <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <p className={styles.faqAnswer}>{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ClosingCtaSection() {
  return (
    <section className={styles.closingSection} id="start-a-project" aria-labelledby="closing-heading">
      <div className="container">
        <div className={styles.closingBox}>
          <span className="section-label" style={{ color: "var(--wb-lime)" }}>
            08 / Start a project
          </span>
          <h2 id="closing-heading" className={`heading-display ${styles.closingHeading}`}>
            What would make your business easier to run?
          </h2>
          <p className={styles.closingCopy}>
            Build a plain-English project brief in two minutes—pick your goal, choose the services you need and save or copy it anytime.
          </p>
          <div className={styles.closingActions}>
            <Link href="/start" className={styles.closingPrimary}>
              <span>Build your brief</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/services" className={styles.closingSecondary}>
              Compare all five services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
