"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CONCEPTS, SERVICES, getConceptById } from "@/data/worldbuilding";
import { ConceptCoverArt } from "./ConceptCoverArt";
import styles from "@/app/subpages.module.css";

export function ConceptsExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramId = searchParams.get("c");
  const [activeId, setActiveId] = useState<string>(
    getConceptById(paramId)?.id ?? CONCEPTS[0].id
  );

  useEffect(() => {
    const matched = getConceptById(paramId);
    if (matched) setActiveId(matched.id);
  }, [paramId]);

  const active = getConceptById(activeId) ?? CONCEPTS[0];

  const selectConcept = (id: string) => {
    setActiveId(id);
    router.replace(`/concepts?c=${id}`, { scroll: false });
  };

  return (
    <div style={{ marginTop: "28px" }}>
      <div
        role="tablist"
        aria-label="Choose a concept"
        style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}
      >
        {CONCEPTS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => selectConcept(item.id)}
              style={{
                minHeight: "44px",
                padding: "0 16px",
                borderRadius: "999px",
                border: "1.5px solid #081943",
                background: isSelected ? "#081943" : "#FFFFFF",
                color: isSelected ? "#FFFFFF" : "#081943",
                fontWeight: 700,
                fontSize: "0.88rem",
                cursor: "pointer",
              }}
            >
              {item.name} · Concept
            </button>
          );
        })}
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <div className={styles.cardTop}>
            <span
              className={styles.numTag}
              style={{ backgroundColor: active.accent, color: active.textOnAccent }}
            >
              {active.category}
            </span>
            <h2 className={styles.cardTitle}>
              {active.name} — {active.subtitle}
            </h2>
            <p className={styles.cardCopy}>
              <strong>Problem:</strong> {active.problem}
            </p>
            <p className={styles.cardCopy}>{active.description}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "4px" }}>
              {active.services.map((slug) => {
                const svc = SERVICES.find((s) => s.slug === slug);
                return svc ? (
                  <Link
                    key={slug}
                    href={`/services/${slug}`}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "999px",
                      background: "#F4F8FF",
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    {svc.name}
                  </Link>
                ) : null;
              })}
            </div>
          </div>

          <div className={styles.pillActions}>
            <Link
              href={`/start?services=${active.services.join(",")}&business=${encodeURIComponent(
                active.subtitle
              )}`}
              className={styles.primaryBtn}
            >
              Use this concept in brief ↗
            </Link>
          </div>
        </div>

        <div
          className={styles.card}
          style={{ backgroundColor: active.accent, color: active.textOnAccent }}
        >
          <span className="section-label">Interactive sample (Concept)</span>
          <ConceptCoverArt kind={active.previewKind} interactive />
        </div>
      </div>
    </div>
  );
}
