"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  GOALS,
  SERVICES,
  type GoalId,
  type ServiceSlug,
} from "@/data/worldbuilding";
import {
  SITE_CONFIG,
  buildWhatsAppHref,
  hasWhatsAppConfigured,
} from "@/config/contact";
import styles from "./BriefBuilder.module.css";

export function BriefBuilder() {
  const searchParams = useSearchParams();

  const [goal, setGoal] = useState<GoalId>("win-enquiries");
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>([
    "website-development",
  ]);
  const [businessType, setBusinessType] = useState("");
  const [note, setNote] = useState("");
  const [editedBrief, setEditedBrief] = useState("");
  const [isManuallyEdited, setIsManuallyEdited] = useState(false);

  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [showManualCopy, setShowManualCopy] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const briefTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const whatsappEnabled = hasWhatsAppConfigured();
  const endpointEnabled = Boolean(SITE_CONFIG.briefEndpoint);

  // Sync non-sensitive prefill from query params once on load
  useEffect(() => {
    const goalParam = searchParams.get("goal") as GoalId | null;
    const matchedGoal = GOALS.find((g) => g.id === goalParam);
    if (matchedGoal) {
      setGoal(matchedGoal.id);
      setSelectedServices(matchedGoal.serviceSlugs);
    }

    const svcParam = searchParams.get("services");
    if (svcParam) {
      const valid = svcParam
        .split(",")
        .map((s) => s.trim())
        .filter((s): s is ServiceSlug => SERVICES.some((item) => item.slug === s));
      if (valid.length > 0) {
        setSelectedServices(Array.from(new Set(valid)));
      }
    }

    const bizParam = searchParams.get("business");
    if (bizParam) {
      setBusinessType(bizParam.slice(0, 80));
    }
  }, [searchParams]);

  const generatedBrief = useMemo(() => {
    const goalLabel = GOALS.find((g) => g.id === goal)?.label ?? goal;
    const svcNames = selectedServices
      .map((slug) => SERVICES.find((s) => s.slug === slug)?.name)
      .filter(Boolean);

    return [
      "WORLDBUILDING — PROJECT BRIEF",
      `Primary goal: ${goalLabel}`,
      `Services: ${svcNames.length > 0 ? svcNames.join(", ") : "Not selected yet"}`,
      `Business type: ${businessType.trim() || "Not specified yet"}`,
      `Notes: ${note.trim() || "No extra notes added."}`,
    ].join("\n");
  }, [goal, selectedServices, businessType, note]);

  const activeBrief = isManuallyEdited ? editedBrief : generatedBrief;

  const toggleService = (slug: ServiceSlug) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const handleCopy = async () => {
    setCopyStatus(null);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(activeBrief);
        setCopyStatus("Brief copied to clipboard.");
        setShowManualCopy(false);
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      setShowManualCopy(true);
      setCopyStatus("Automatic copy unavailable—select the brief below and copy manually.");
      requestAnimationFrame(() => {
        briefTextareaRef.current?.focus();
        briefTextareaRef.current?.select();
      });
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([activeBrief + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "worldbuilding-brief.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const whatsappHref = whatsappEnabled ? buildWhatsAppHref(activeBrief) : null;

  const handleServerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!endpointEnabled) return;
    setSubmitStatus("sending");
    setSubmitMessage(null);
    try {
      const res = await fetch(SITE_CONFIG.briefEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          goal,
          services: selectedServices,
          businessType,
          note,
          briefText: activeBrief,
        }),
      });
      if (!res.ok) {
        throw new Error(`Request returned ${res.status}`);
      }
      setSubmitStatus("sent");
      setSubmitMessage("Brief received by server.");
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Could not send right now. Use Copy brief or Download TXT below.");
    }
  };

  return (
    <div className={styles.layout}>
      <div className={styles.formCol}>
        {/* 1. Goal */}
        <fieldset className={styles.group}>
          <legend className={styles.legend}>1. Main priority right now</legend>
          <div className={styles.goalGrid}>
            {GOALS.map((g) => {
              const active = goal === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGoal(g.id)}
                  className={`${styles.goalBtn} ${active ? styles.goalBtnActive : ""}`}
                >
                  <span
                    className={styles.dot}
                    style={{ backgroundColor: g.accentHex }}
                    aria-hidden="true"
                  />
                  <span>
                    <strong>{g.label}</strong>
                    <small>{g.summary}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 2. Services */}
        <fieldset className={styles.group}>
          <legend className={styles.legend}>2. Services to include</legend>
          <div className={styles.serviceGrid}>
            {SERVICES.map((svc) => {
              const checked = selectedServices.includes(svc.slug);
              return (
                <button
                  key={svc.slug}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleService(svc.slug)}
                  className={`${styles.serviceChip} ${checked ? styles.serviceChipActive : ""}`}
                >
                  <span>{checked ? "✓" : "+"}</span>
                  <span>{svc.name}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* 3. Business type & short note */}
        <div className={styles.group}>
          <label htmlFor="wb-business-type" className={styles.legend}>
            3. Business type
          </label>
          <input
            id="wb-business-type"
            type="text"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            placeholder="e.g. Hair salon, dental clinic, hardware shop, restaurant"
            className={styles.input}
          />
        </div>

        <div className={styles.group}>
          <label htmlFor="wb-short-note" className={styles.legend}>
            4. Short note (no personal phone/email needed here)
          </label>
          <textarea
            id="wb-short-note"
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What takes too much manual effort right now?"
            className={styles.textarea}
          />
        </div>
      </div>

      {/* Review & Export Brief */}
      <aside className={styles.reviewCol} aria-label="Brief summary and export">
        <div className={styles.reviewHeader}>
          <span className="section-label">Review & edit brief</span>
          {isManuallyEdited && (
            <button
              type="button"
              className={styles.resetEditBtn}
              onClick={() => setIsManuallyEdited(false)}
            >
              Sync with selections
            </button>
          )}
        </div>

        <textarea
          ref={briefTextareaRef}
          aria-label="Editable project brief"
          rows={9}
          value={activeBrief}
          onChange={(e) => {
            setIsManuallyEdited(true);
            setEditedBrief(e.target.value);
          }}
          className={styles.briefPreview}
        />

        {showManualCopy && (
          <p className={styles.manualHint}>
            Press Ctrl+C (Windows) or Cmd+C (Mac) while the text above is selected.
          </p>
        )}

        {copyStatus && (
          <p className={styles.statusMsg} role="status">
            {copyStatus}
          </p>
        )}

        <div className={styles.exportRow}>
          <button type="button" onClick={handleCopy} className={styles.primaryAction}>
            Copy brief
          </button>
          <button type="button" onClick={handleDownloadTxt} className={styles.secondaryAction}>
            Download TXT
          </button>
        </div>

        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappAction}
          >
            Open in WhatsApp ↗
          </a>
        )}

        {endpointEnabled && (
          <form onSubmit={handleServerSubmit} className={styles.serverForm}>
            <button
              type="submit"
              disabled={submitStatus === "sending"}
              className={styles.primaryAction}
            >
              {submitStatus === "sending" ? "Sending brief…" : "Send brief"}
            </button>
            {submitMessage && (
              <p className={styles.statusMsg} role="status">
                {submitMessage}
              </p>
            )}
          </form>
        )}

        {!whatsappHref && !endpointEnabled && (
          <p className={styles.channelNote}>
            Direct WhatsApp or server submission is disabled until owner contact settings are configured. Copy or download your brief anytime above.
          </p>
        )}
      </aside>
    </div>
  );
}
