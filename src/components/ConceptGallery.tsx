"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CONCEPTS, SERVICES, type ConceptItem } from "@/data/worldbuilding";
import { ConceptCoverArt } from "./ConceptCoverArt";
import styles from "./ConceptGallery.module.css";

export function ConceptGallery() {
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [staticView, setStaticView] = useState(false);
  const [selected, setSelected] = useState<ConceptItem | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const dragRef = useRef<{ active: boolean; lastX: number }>({ active: false, lastX: 0 });
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setPaused(true);
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) setPaused(true);
    };
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  // Quiet 18-second cycle advancing corridor phase [0..CONCEPTS.length)
  useEffect(() => {
    if (paused || staticView || reducedMotion || selected) return;
    let last = performance.now();
    let raf = 0;
    const speed = CONCEPTS.length / 18; // 1 full loop every 18s

    const step = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      setPhase((p) => (p + dt * speed) % CONCEPTS.length);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [paused, staticView, reducedMotion, selected]);

  useEffect(() => {
    if (!selected) return;
    modalCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  const stepBy = (delta: number) => {
    setPhase((p) => (p + delta + CONCEPTS.length) % CONCEPTS.length);
  };

  return (
    <section className={styles.section} id="concept-gallery" aria-labelledby="gallery-heading">
      <div className="container">
        <div className={styles.headerBlock}>
          <span className="section-label">03 / Concept gallery</span>
          <h2 id="gallery-heading" className={`heading-display ${styles.heading}`}>
            See how the pieces
            <br />
            fit together.
          </h2>
        </div>

        {/* Accessible gallery controls */}
        <div className={styles.controlsRow}>
          <div className={styles.stepBtns}>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepBy(-1)}
              aria-label="Previous concept"
            >
              ← Prev
            </button>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
            >
              {paused ? "Play corridor" : "Pause corridor"}
            </button>
            <button
              type="button"
              className={styles.ctrlBtn}
              onClick={() => stepBy(1)}
              aria-label="Next concept"
            >
              Next →
            </button>
          </div>

          <button
            type="button"
            className={styles.ctrlBtn}
            onClick={() => setStaticView((v) => !v)}
            aria-pressed={staticView}
          >
            {staticView ? "3D corridor view" : "Static list"}
          </button>
        </div>

        {/* Moving 3D vanishing-point corridor of two rails */}
        {!staticView ? (
          <div
            className={styles.corridorViewport}
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest("button")) return;
              dragRef.current = { active: true, lastX: e.clientX };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current.active) return;
              const dx = e.clientX - dragRef.current.lastX;
              dragRef.current.lastX = e.clientX;
              setPhase((p) => (p - dx * 0.012 + CONCEPTS.length * 10) % CONCEPTS.length);
            }}
            onPointerUp={() => {
              dragRef.current.active = false;
            }}
          >
            <div className={styles.vanishingGlow} aria-hidden="true" />
            <div className={styles.corridorStage}>
              {CONCEPTS.map((concept, idx) => {
                const count = CONCEPTS.length;
                // Normalize offset into [0, count) from center vanishing point toward edges
                const raw = ((idx - phase) % count + count) % count;
                // Split into left rail and right rail symmetrically
                const isRight = idx % 2 === 0;
                const progress = raw / count; // 0 = nearest edge, 1 = deep center
                const depth = 1 - progress; // 0 = far vanishing sliver, 1 = near cropped cover

                const translateZ = -580 + depth * 640; // deep back to foreground
                const lateral = (isRight ? 1 : -1) * (58 + depth * 290);
                const rotateY = (isRight ? -1 : 1) * (64 - depth * 18);
                const scale = 0.34 + depth * 0.78;
                const opacity = Math.min(1, 0.25 + depth * 0.9);

                return (
                  <button
                    key={concept.id}
                    type="button"
                    onClick={() => setSelected(concept)}
                    className={styles.corridorCard}
                    style={{
                      transform: `translate3d(${lateral}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: Math.round(depth * 40),
                      backgroundColor: concept.accent,
                      color: concept.textOnAccent,
                    }}
                    aria-label={`${concept.name}: ${concept.subtitle} (Concept)`}
                  >
                    <div className={styles.coverTop}>
                      <span className={styles.conceptBadge}>Concept</span>
                      <span className={styles.coverName}>{concept.name}</span>
                    </div>
                    <ConceptCoverArt kind={concept.previewKind} />
                    <p className={styles.coverSub}>{concept.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className={styles.staticGrid}>
            {CONCEPTS.map((concept) => (
              <button
                key={concept.id}
                type="button"
                onClick={() => setSelected(concept)}
                className={styles.staticCard}
                style={{ backgroundColor: concept.accent, color: concept.textOnAccent }}
              >
                <span className={styles.conceptBadge}>Concept</span>
                <strong className={styles.staticTitle}>{concept.name}</strong>
                <span className={styles.staticSub}>{concept.subtitle}</span>
              </button>
            ))}
          </div>
        )}

        {/* Centred short muted description + two stacked pill buttons */}
        <div className={styles.bottomStack}>
          <p className={styles.mutedDesc}>
            Seven working concepts across booking, staff attendance, local search, retail and campaigns—built as one connected system.
          </p>
          <div className={styles.pillStack}>
            <Link href="/concepts" className={styles.secondaryPill}>
              Explore concepts
            </Link>
            <Link href="/start" className={styles.primaryPill}>
              Start a project <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Concept Detail Modal */}
      {selected && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} concept details`}
          >
            <div className={styles.modalHeader}>
              <div>
                <span className={styles.modalTag}>{selected.category}</span>
                <h3 className={`heading-display ${styles.modalTitle}`}>
                  {selected.name} — {selected.subtitle}
                </h3>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                className={styles.modalClose}
                onClick={() => setSelected(null)}
                aria-label="Close concept detail"
              >
                ✕
              </button>
            </div>

            <div
              className={styles.modalPreview}
              style={{ backgroundColor: selected.accent, color: selected.textOnAccent }}
            >
              <ConceptCoverArt kind={selected.previewKind} interactive />
            </div>

            <div className={styles.modalBody}>
              <p>
                <strong>Business problem:</strong> {selected.problem}
              </p>
              <p>{selected.description}</p>
              <div className={styles.modalServices}>
                {selected.services.map((slug) => {
                  const svc = SERVICES.find((s) => s.slug === slug);
                  return svc ? (
                    <Link key={slug} href={`/services/${slug}`} className={styles.svcLinkChip}>
                      {svc.name}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>

            <div className={styles.modalActions}>
              <Link
                href={`/concepts?c=${selected.id}`}
                className={styles.secondaryPill}
                onClick={() => setSelected(null)}
              >
                Open shareable concept
              </Link>
              <Link
                href={`/start?services=${selected.services.join(",")}&business=${encodeURIComponent(
                  selected.subtitle
                )}`}
                className={styles.primaryPill}
                onClick={() => setSelected(null)}
              >
                Use this setup <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
