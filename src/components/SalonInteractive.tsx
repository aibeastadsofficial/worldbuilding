"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SALON_LAYERS, type ServiceSlug } from "@/data/worldbuilding";
import styles from "./SalonInteractive.module.css";

type LayerId = "site" | "booking" | "team" | "seo" | "ads";

export function SalonInteractive() {
  const [activeLayers, setActiveLayers] = useState<LayerId[]>(["site"]);
  const [history, setHistory] = useState<LayerId[][]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState("4:30 PM");
  const [clockedIn, setClockedIn] = useState(true);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showBubble = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const applyLayers = (next: LayerId[], message?: string) => {
    // Deduplicate while preserving canonical order
    const unique = Array.from(new Set(next));
    setHistory((prev) => [...prev.slice(-12), activeLayers]);
    setActiveLayers(unique);
    if (message) showBubble(message);
  };

  const toggleLayer = (id: LayerId) => {
    const layer = SALON_LAYERS.find((l) => l.id === id);
    if (!layer) return;

    const isSelected = activeLayers.includes(id);

    if (isSelected) {
      if (id === "site") {
        const dependents = SALON_LAYERS.filter(
          (l) => l.dependsOn === "site" && activeLayers.includes(l.id)
        );
        if (dependents.length > 0) {
          showBubble(
            `Site stays on while ${dependents.map((d) => d.label).join(", ")} ${
              dependents.length === 1 ? "is" : "are"
            } stacked on top.`
          );
          return;
        }
      }
      const next = activeLayers.filter((item) => item !== id);
      applyLayers(next, `${layer.label} removed`);
    } else {
      const next = [...activeLayers];
      if (layer.dependsOn && !next.includes(layer.dependsOn)) {
        next.push(layer.dependsOn);
      }
      next.push(id);
      applyLayers(next, layer.toast);
    }
  };

  const handleAddNext = () => {
    const nextLayer = SALON_LAYERS.find((l) => !activeLayers.includes(l.id));
    if (!nextLayer) {
      showBubble("All five layers are active");
      return;
    }
    toggleLayer(nextLayer.id);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setActiveLayers(prev);
    showBubble("Undid last change");
  };

  const handleReset = () => {
    if (activeLayers.length === 1 && activeLayers[0] === "site") return;
    applyLayers(["site"], "Reset to Site");
  };

  const selectedServices = useMemo(() => {
    const slugs = new Set<ServiceSlug>();
    for (const id of activeLayers) {
      const found = SALON_LAYERS.find((l) => l.id === id);
      if (found) slugs.add(found.serviceSlug);
    }
    return Array.from(slugs);
  }, [activeLayers]);

  const briefHref = `/start?services=${selectedServices.join(",")}&business=${encodeURIComponent(
    "Salon / Beauty Studio"
  )}`;

  const hasSite = activeLayers.includes("site");
  const hasBooking = activeLayers.includes("booking");
  const hasTeam = activeLayers.includes("team");
  const hasSeo = activeLayers.includes("seo");
  const hasAds = activeLayers.includes("ads");

  return (
    <section className={styles.section} id="inside-a-salon" aria-labelledby="salon-heading">
      <div className="container">
        <div className={styles.topRow}>
          <div className={styles.titleBlock}>
            <span className="section-label">02 / Interactive concept</span>
            <h2 id="salon-heading" className={`heading-display ${styles.heading}`}>
              Inside a salon: stack the tools as your business grows.
            </h2>
            <p className={styles.lead}>
              Start with a clean website for IRIS Salon, then tap any circle to add booking, staff shifts, local search or ads. Tap again to remove a layer.
            </p>
          </div>
          <p className={styles.fictionalNote}>
            Sample records shown (IRIS Salon) are fictional.
          </p>
        </div>

        <div className={styles.workspace}>
          {/* Left: Large live composition */}
          <div className={styles.stageCard}>
            {toast && (
              <div className={styles.toastBubble} role="status" aria-live="polite">
                <span className={styles.toastDot} aria-hidden="true" />
                {toast}
              </div>
            )}

            <div className={styles.composition}>
              {!hasSite && (
                <div className={styles.emptySiteCard}>
                  <p>Site layer removed.</p>
                  <button type="button" onClick={() => toggleLayer("site")} className={styles.readdBtn}>
                    + Restore IRIS website
                  </button>
                </div>
              )}

              {/* Layer 1: IRIS Salon Website */}
              {hasSite && (
                <article className={`${styles.layerCard} ${styles.siteCard}`}>
                  <div className={styles.browserTop}>
                    <span className={styles.browserUrl}>irissalon.example</span>
                    <span className={styles.layerTag}>Site</span>
                  </div>
                  <div className={styles.siteBody}>
                    <div>
                      <p className={styles.salonEyebrow}>IRIS SALON · INDIRANAGAR</p>
                      <h3 className={styles.salonTitle}>Cut, colour and calm styling.</h3>
                      <p className={styles.salonMeta}>Open Tue–Sun · 10:00 AM – 8:00 PM</p>
                    </div>
                    <div className={styles.servicePills}>
                      <span>Haircut & Finish</span>
                      <span>Root Touch-up</span>
                      <span>Scalp Ritual</span>
                    </div>
                  </div>
                </article>
              )}

              {/* Stacked Layers */}
              <div className={styles.stackedGrid}>
                {hasBooking && (
                  <article className={`${styles.layerCard} ${styles.bookingCard}`}>
                    <div className={styles.layerHead}>
                      <span className={styles.layerTitle}>Online booking</span>
                      <button
                        type="button"
                        className={styles.removeChip}
                        onClick={() => toggleLayer("booking")}
                        aria-label="Remove Booking layer"
                      >
                        Remove ×
                      </button>
                    </div>
                    <p className={styles.layerSub}>Pick a slot · Stylist Meera</p>
                    <div className={styles.slotRow}>
                      {["3:30 PM", "4:30 PM", "6:00 PM"].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`${styles.slotBtn} ${
                            selectedSlot === slot ? styles.slotBtnActive : ""
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </article>
                )}

                {hasTeam && (
                  <article className={`${styles.layerCard} ${styles.teamCard}`}>
                    <div className={styles.layerHead}>
                      <span className={styles.layerTitle}>Staff shift & clock-in</span>
                      <button
                        type="button"
                        className={styles.removeChip}
                        onClick={() => toggleLayer("team")}
                        aria-label="Remove Team layer"
                      >
                        Remove ×
                      </button>
                    </div>
                    <div className={styles.teamRow}>
                      <div>
                        <strong>Meera Nair</strong>
                        <span>Senior Stylist · Chair 2</span>
                      </div>
                      <button
                        type="button"
                        className={`${styles.clockBtn} ${clockedIn ? styles.clockedIn : ""}`}
                        onClick={() => setClockedIn((c) => !c)}
                      >
                        {clockedIn ? "Clocked in 09:52" : "Clock in"}
                      </button>
                    </div>
                  </article>
                )}

                {hasSeo && (
                  <article className={`${styles.layerCard} ${styles.seoCard}`}>
                    <div className={styles.layerHead}>
                      <span className={styles.layerTitle}>Local Maps listing</span>
                      <button
                        type="button"
                        className={styles.removeChip}
                        onClick={() => toggleLayer("seo")}
                        aria-label="Remove SEO layer"
                      >
                        Remove ×
                      </button>
                    </div>
                    <p className={styles.mapsName}>IRIS Salon · Hair & Beauty</p>
                    <p className={styles.mapsMeta}>Verified hours · Direct Book link connected</p>
                  </article>
                )}

                {hasAds && (
                  <article className={`${styles.layerCard} ${styles.adsCard}`}>
                    <div className={styles.layerHead}>
                      <span className={styles.layerTitle}>Local ad preview</span>
                      <button
                        type="button"
                        className={styles.removeChip}
                        onClick={() => toggleLayer("ads")}
                        aria-label="Remove Ads layer"
                      >
                        Remove ×
                      </button>
                    </div>
                    <p className={styles.adsCopy}>
                      <strong>Sponsored · 4 km radius:</strong> Weekday cut & blow-dry slots open today.
                    </p>
                  </article>
                )}
              </div>
            </div>

            {/* Live summary & bottom actions */}
            <div className={styles.summaryBar}>
              <div className={styles.summaryText}>
                <span className={styles.summaryCount}>
                  {activeLayers.length} of 5 layers active
                </span>
                <p className={styles.summaryDesc}>
                  {activeLayers
                    .map((id) => SALON_LAYERS.find((l) => l.id === id)?.shortSummary)
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <div className={styles.utilityBtns}>
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  className={styles.utilBtn}
                >
                  Undo
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={activeLayers.length === 1 && activeLayers[0] === "site"}
                  className={styles.utilBtn}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Right: Vertical row of 44px+ circular choices + large '+' + bottom action */}
          <div className={styles.controlRail}>
            <div className={styles.circleColumn} role="group" aria-label="Salon system layers">
              {SALON_LAYERS.map((layer) => {
                const active = activeLayers.includes(layer.id);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleLayer(layer.id)}
                    className={`${styles.circleBtn} ${active ? styles.circleBtnActive : ""}`}
                    style={
                      active
                        ? {
                            backgroundColor: layer.accent,
                            color: layer.id === "site" || layer.id === "ads" ? "#FFFFFF" : "#081943",
                            borderColor: layer.accent,
                          }
                        : undefined
                    }
                  >
                    <span className={styles.circleState} aria-hidden="true">
                      {active ? "✓" : "+"}
                    </span>
                    <span className={styles.circleLabel}>{layer.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={handleAddNext}
                className={styles.plusAction}
                aria-label="Add next layer"
                title="Add next layer"
              >
                +
              </button>
            </div>

            <Link href={briefHref} className={styles.useBriefBtn}>
              <span>Use this brief</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
