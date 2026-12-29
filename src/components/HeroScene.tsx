"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { SiteHeader } from "./SiteHeader";
import { DisplayWordSvg } from "./DisplayWordSvg";
import { ChromeFlowerGlyph, OpticalLens, PanelGlyph } from "./SignalGraphics";
import { SignalPosterFallback } from "./SignalPosterFallback";
import { GOALS, type GoalId } from "@/data/worldbuilding";
import { SIGNAL_DURATION, signalAt, type SignalPoseState } from "@/lib/timing";
import styles from "./HeroScene.module.css";

const SignalStage3D = dynamic(
  () => import("./SignalStage3D").then((mod) => mod.SignalStage3D),
  { ssr: false }
);

const TOTAL_DURATION = 16.9;

const SEGMENTS = [
  { id: "live", label: "Websites", start: 0, end: 2.0 },
  { id: "flow", label: "Software", start: 2.0, end: 4.0 },
  { id: "panels", label: "Services", start: 4.0, end: 5.8 },
  { id: "spot-book", label: "SEO & Apps", start: 5.8, end: 10.2 },
  { id: "signal-3d", label: "3D Signal", start: 10.2, end: 16.9 },
] as const;

const CHAPTER_JUMPS = [0, 2.0, 4.0, 5.8, 7.95, 10.2, 16.9];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t: number) {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

export function HeroScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [elapsed, setElapsed] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [manualMode, setManualMode] = useState(false);
  const [manualTurn, setManualTurn] = useState(0);
  const inertiaRef = useRef(0);

  const [activeGoal, setActiveGoal] = useState<GoalId | null>(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 390, height: 760 });
  const [currentBeat, setCurrentBeat] = useState<SignalPoseState["beat"]>("three-quarter");

  const swipeRef = useRef<{ active: boolean; startX: number; startY: number }>({
    active: false,
    startX: 0,
    startY: 0,
  });

  // Check reduced motion, saveData, and restore-from-detail state on mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    const isReduced = mq.matches || Boolean(navConn?.saveData);
    setReducedMotion(isReduced);

    if (isReduced) {
      setElapsed(TOTAL_DURATION);
      setManualMode(true);
      setShouldLoad3D(true);
    }

    const onMqChange = (e: MediaQueryListEvent) => {
      const next = e.matches || Boolean(navConn?.saveData);
      setReducedMotion(next);
      if (next) {
        setElapsed(TOTAL_DURATION);
        setManualMode(true);
      }
    };
    mq.addEventListener?.("change", onMqChange);

    // Restore position if returning from a detail page
    try {
      const shouldRestore = sessionStorage.getItem("wb_return_restore");
      const savedRaw = sessionStorage.getItem("wb_hero_state");
      if (shouldRestore === "1" && savedRaw) {
        const saved = JSON.parse(savedRaw) as {
          elapsed?: number;
          goal?: GoalId | null;
          manualMode?: boolean;
          scrollY?: number;
        };
        if (typeof saved.elapsed === "number") {
          setElapsed(clamp(saved.elapsed, 0, TOTAL_DURATION));
        }
        if (saved.goal) setActiveGoal(saved.goal);
        if (saved.manualMode) setManualMode(true);
        if (typeof saved.scrollY === "number" && saved.scrollY > 0) {
          requestAnimationFrame(() => window.scrollTo(0, saved.scrollY!));
        }
        sessionStorage.removeItem("wb_return_restore");
      }
    } catch {
      // Ignore storage errors
    }

    // Lazy-load 3D module cleanly right after first paint
    const loadTimer = window.setTimeout(() => {
      setShouldLoad3D(true);
    }, 650);

    return () => {
      mq.removeEventListener?.("change", onMqChange);
      window.clearTimeout(loadTimer);
    };
  }, []);

  // Track stage size for responsive artboard mapping
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Visibility and offscreen intersection observers
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    const el = sectionRef.current;
    let io: IntersectionObserver | null = null;
    if (el && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          setOffscreen(entry ? !entry.isIntersecting : false);
        },
        { threshold: 0.15 }
      );
      io.observe(el);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
    };
  }, []);

  const isTimelinePaused =
    userPaused || menuOpen || tabHidden || offscreen || focusPaused || reducedMotion;

  // Main GSAP ticker driving the 0.00 -> 16.90s sequence and post-sequence drag inertia
  useEffect(() => {
    const tick = (_time: number, deltaMs: number) => {
      const dt = Math.min(deltaMs, 64) / 1000;

      if (manualMode) {
        if (Math.abs(inertiaRef.current) > 0.0005 && !reducedMotion) {
          setManualTurn((prev) => prev + inertiaRef.current);
          inertiaRef.current *= 0.92;
        }
        return;
      }

      if (isTimelinePaused) return;

      setElapsed((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_DURATION) {
          setManualMode(true);
          setManualTurn(0);
          return TOTAL_DURATION;
        }
        return next;
      });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [isTimelinePaused, manualMode, reducedMotion]);

  // Save state before navigating to service or brief pages
  const persistState = useCallback(() => {
    try {
      sessionStorage.setItem("wb_return_restore", "1");
      sessionStorage.setItem(
        "wb_hero_state",
        JSON.stringify({
          elapsed,
          goal: activeGoal,
          manualMode,
          scrollY: window.scrollY,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [elapsed, activeGoal, manualMode]);

  const jumpToTime = useCallback((targetTime: number) => {
    const clamped = clamp(targetTime, 0, TOTAL_DURATION);
    setElapsed(clamped);
    if (clamped >= TOTAL_DURATION) {
      setManualMode(true);
      setManualTurn(0);
    } else {
      setManualMode(false);
    }
    setFocusPaused(false);
  }, []);

  const handleSkipToExplore = useCallback(() => {
    setShouldLoad3D(true);
    setManualMode(true);
    setManualTurn(0);
    setElapsed(TOTAL_DURATION);
    setUserPaused(false);
    setFocusPaused(false);
  }, []);

  const handleReplay = useCallback(() => {
    inertiaRef.current = 0;
    setManualTurn(0);
    setManualMode(false);
    setUserPaused(false);
    setFocusPaused(false);
    setElapsed(0);
  }, []);

  const handleDragTurn = useCallback((deltaTurn: number) => {
    setManualMode(true);
    setElapsed(TOTAL_DURATION);
    inertiaRef.current = deltaTurn * 0.45;
    setManualTurn((prev) => prev + deltaTurn);
  }, []);

  const stepChapter = useCallback(
    (dir: -1 | 1) => {
      if (manualMode) {
        if (dir === -1) {
          jumpToTime(10.2);
        }
        return;
      }
      if (dir === 1) {
        const next = CHAPTER_JUMPS.find((t) => t > elapsed + 0.15) ?? TOTAL_DURATION;
        jumpToTime(next);
      } else {
        const prevList = CHAPTER_JUMPS.filter((t) => t < elapsed - 0.35);
        jumpToTime(prevList[prevList.length - 1] ?? 0);
      }
    },
    [elapsed, jumpToTime, manualMode]
  );

  // Determine active chapter & surface contrast
  const sceneKey = useMemo(() => {
    if (elapsed < 2.0) return "live" as const;
    if (elapsed < 4.0) return "flow" as const;
    if (elapsed < 5.8) return "panels" as const;
    if (elapsed < 7.95) return "spot" as const;
    if (elapsed < 10.2) return "book" as const;
    return "signal" as const;
  }, [elapsed]);

  const isLightSurface = sceneKey === "flow" || sceneKey === "spot" || sceneKey === "book";
  const headerInk: "white" | "ink" = isLightSurface ? "ink" : "white";

  // Derived animation states for 0.00 - 10.20
  const flowProgress = clamp((elapsed - 2.0) / 2.0, 0, 1);
  const flowStripeSweep = easeOutCubic(clamp((elapsed - 2.0) / 0.39, 0, 1));
  const flowWordFill = easeOutCubic(clamp((elapsed - 2.28) / 0.72, 0, 1));
  const flowLensSpin = (elapsed - 2.0) * 145;

  const panelsElapsed = elapsed - 4.0;
  const spotProgress = clamp((elapsed - 5.8) / 2.15, 0, 1);
  const spotSquareOpen = easeOutCubic(clamp((elapsed - 5.8) / 0.42, 0, 1));
  const spotRingsGrow = clamp((elapsed - 5.95) / 1.8, 0, 1);

  const bookElapsed = elapsed - 7.95;
  const bookWipe = easeOutCubic(clamp(bookElapsed / 0.36, 0, 1));
  const bookLeftLensIn = easeOutCubic(clamp(bookElapsed / 0.45, 0, 1));
  const bookRightLensIn = easeOutCubic(clamp((bookElapsed - 0.09) / 0.45, 0, 1));
  const bookIrisOut = easeOutCubic(clamp((elapsed - 9.62) / 0.58, 0, 1));

  // Active 3D signal sub-beat copy
  const signalBeat: SignalPoseState["beat"] = manualMode
    ? "front-hold"
    : elapsed >= 10.2
      ? signalAt(elapsed - 10.2).beat
      : currentBeat;

  // Caption & service label per scene
  const caption = useMemo(() => {
    switch (sceneKey) {
      case "live":
        return {
          serviceLabel: "Website Development",
          headline: "Your business, online.",
          body: "A website that turns visits into enquiries.",
        };
      case "flow":
        return {
          serviceLabel: "Software Development",
          headline: "Help your team keep up.",
          body: "Connect leads, tasks and attendance.",
        };
      case "panels":
        return {
          serviceLabel: "Five connected services",
          headline: "One team for the whole job.",
          body: "From the first click to the daily clock-in.",
        };
      case "spot":
        return {
          serviceLabel: "SEO & Digital Marketing",
          headline: "Get found nearby.",
          body: "Show up on Search, Maps and social feeds.",
        };
      case "book":
        return {
          serviceLabel: "App Development",
          headline: "Make booking easy.",
          body: "Let customers pick a time in your app.",
        };
      case "signal": {
        if (signalBeat === "three-quarter") {
          return {
            serviceLabel: "360° Signal · Local Discovery",
            headline: "GET FOUND.",
            body: "Local search and digital campaigns.",
            align: "left" as const,
          };
        }
        if (signalBeat === "coral-push") {
          return {
            serviceLabel: "360° Signal · Lead Capture",
            headline: "TURN CLICKS INTO CALLS.",
            body: "Websites and apps for new enquiries.",
            align: "right" as const,
          };
        }
        if (signalBeat === "rear-cable") {
          return {
            serviceLabel: "360° Signal · Team Operations",
            headline: "RUN YOUR TEAM.",
            body: "CRM, workflows and staff attendance.",
            align: "left" as const,
          };
        }
        const goalObj = GOALS.find((g) => g.id === activeGoal);
        return {
          serviceLabel: goalObj ? `${goalObj.signalName} selected` : "WORLDBUILDING Signal",
          headline: "FIVE SERVICES.",
          body: goalObj
            ? goalObj.summary
            : "Software, apps, websites, SEO and ads built together.",
          align: "center" as const,
        };
      }
    }
  }, [sceneKey, signalBeat, activeGoal]);

  const startHref = activeGoal ? `/start?goal=${activeGoal}` : "/start";

  const selectedGoalObj = GOALS.find((g) => g.id === activeGoal);

  return (
    <section
      ref={sectionRef}
      className={`${styles.hero} ${isLightSurface ? styles.surfaceLight : styles.surfaceSky} ${
        sceneKey === "panels" ? styles.scenePanels : ""
      }`}
      aria-label="WORLDBUILDING interactive introduction"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          stepChapter(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepChapter(-1);
        } else if (e.key === " " && e.target === sectionRef.current) {
          e.preventDefault();
          setUserPaused((p) => !p);
        }
      }}
      onFocusCapture={(e) => {
        // Pause auto-advance when keyboard user focuses controls inside the stage
        if (e.target !== sectionRef.current && !manualMode) {
          setFocusPaused(true);
        }
      }}
      onBlurCapture={(e) => {
        if (!sectionRef.current?.contains(e.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("a, button")) return;
        swipeRef.current = { active: true, startX: e.clientX, startY: e.clientY };
      }}
      onPointerUp={(e) => {
        if (!swipeRef.current.active) return;
        const dx = e.clientX - swipeRef.current.startX;
        const dy = e.clientY - swipeRef.current.startY;
        swipeRef.current.active = false;
        if (!manualMode && Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepChapter(dx < 0 ? 1 : -1);
        }
      }}
    >
      {/* Semantic H1 for screen readers & SEO explaining all five services */}
      <h1 className="sr-only">
        WORLDBUILDING — Software Development, App Development, Website Development, SEO and Digital Marketing for business owners. From the first click to the daily clock-in.
      </h1>

      <SiteHeader tone="hero" surfaceInk={headerInk} onMenuOpenChange={setMenuOpen} />

      {/* Animated Visual Stage (art wiped cleanly without moving chrome) */}
      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        {/* Base Open Blue Sky Backdrop */}
        <div className={styles.skyBackdrop}>
          <div className={styles.skySunGlow} />
          <div className={styles.skyCloudBand} />
        </div>

        {/* SCENE 1 (0.00 - 2.00): LIVE / Website Development */}
        {sceneKey === "live" && (
          <div className={styles.sceneLayer}>
            <div className={styles.liveWordWrap}>
              <DisplayWordSvg
                word="LIVE"
                fill="#FFFFFF"
                replaceIndices={[1]}
                renderReplacement={() => <ChromeFlowerGlyph />}
              />
            </div>
          </div>
        )}

        {/* SCENE 2 (2.00 - 4.00): FLOW / Software Development */}
        {sceneKey === "flow" && (
          <div className={styles.sceneLayer} style={{ background: "#BDABFF" }}>
            <div
              className={styles.diagonalLimeStripe}
              style={{
                transform: `translate3d(${(flowStripeSweep - 1) * 110}%, ${
                  (1 - flowStripeSweep) * 35
                }%, 0) rotate(-18deg)`,
              }}
            />
            {/* Concentric rings expanding from O centre */}
            <div className={styles.flowRingsWrap}>
              {[0, 1, 2].map((ring) => {
                const p = (flowProgress * 1.4 + ring * 0.33) % 1;
                return (
                  <span
                    key={ring}
                    className={styles.flowRing}
                    style={{
                      transform: `scale(${0.4 + p * 1.9})`,
                      opacity: (1 - p) * 0.55,
                    }}
                  />
                );
              })}
            </div>
            <div className={styles.centerWordWrap}>
              <DisplayWordSvg
                word="FLOW"
                fill="#081943"
                stroke="#081943"
                strokeWidth={2.5}
                outlineMode
                fillProgress={flowWordFill}
                replaceIndices={[2]}
                renderReplacement={() => (
                  <OpticalLens tone="yellow" rotationDeg={flowLensSpin} />
                )}
              />
            </div>
          </div>
        )}

        {/* SCENE 3 (4.00 - 5.80): FOUR PANELS */}
        {sceneKey === "panels" && (
          <div className={styles.panelsGrid}>
            {[
              {
                word: "WEB" as const,
                bg: "#D8FF41",
                fg: "#081943",
                href: "/services/website-development",
                delay: 0,
              },
              {
                word: "APP" as const,
                bg: "#BDABFF",
                fg: "#081943",
                href: "/services/app-development",
                delay: 0.075,
              },
              {
                word: "OPS" as const,
                bg: "#FFDD50",
                fg: "#081943",
                href: "/services/software-development",
                delay: 0.15,
              },
              {
                word: "ADS" as const,
                bg: "#123FFF",
                fg: "#FFFFFF",
                href: "/services/digital-marketing",
                delay: 0.225,
              },
            ].map((panel) => {
              const rise = easeOutCubic(clamp((panelsElapsed - panel.delay) / 0.394, 0, 1));
              return (
                <Link
                  key={panel.word}
                  href={panel.href}
                  onClick={persistState}
                  className={styles.panelCol}
                  style={{
                    backgroundColor: panel.bg,
                    color: panel.fg,
                    transform: `translate3d(0, ${(1 - rise) * 100}%, 0)`,
                  }}
                >
                  <div className={styles.panelIcon}>
                    <PanelGlyph kind={panel.word} />
                  </div>
                  <div className={styles.panelLabelWrap}>
                    <DisplayWordSvg word={panel.word} fill={panel.fg} />
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* SCENE 4 (5.80 - 7.95): SPOT / SEO & Digital Marketing */}
        {sceneKey === "spot" && (
          <div className={styles.sceneLayer} style={{ background: "#123FFF" }}>
            <div
              className={styles.spotIceSquare}
              style={{
                transform: `scale(${0.08 + spotSquareOpen * 0.92})`,
                borderRadius: `${(1 - spotSquareOpen) * 28}px`,
              }}
            />
            <div className={styles.centerWordWrap}>
              {/* Concentric circular rings */}
              <div className={styles.spotCircularRings}>
                {[0, 1, 2].map((r) => {
                  const p = (spotRingsGrow + r * 0.3) % 1;
                  return (
                    <span
                      key={r}
                      className={styles.spotRing}
                      style={{
                        transform: `scale(${0.35 + p * 1.4})`,
                        opacity: (1 - p) * 0.45,
                      }}
                    />
                  );
                })}
              </div>
              <DisplayWordSvg
                word="SPOT"
                fill="#081943"
                replaceIndices={[2]}
                renderReplacement={() => (
                  <OpticalLens tone="green" rotationDeg={spotProgress * 90} />
                )}
              />
              {/* Compressed elliptical ripple floor beneath word */}
              <div className={styles.rippleFloor}>
                {[0, 1, 2, 3].map((r) => {
                  const p = (spotRingsGrow + r * 0.25) % 1;
                  return (
                    <span
                      key={r}
                      className={styles.rippleEllipse}
                      style={{
                        transform: `scaleX(${0.35 + p * 0.95}) scaleY(${0.16 + p * 0.2})`,
                        opacity: (1 - p) * 0.52,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SCENE 5 (7.95 - 10.20): BOOK / App Development */}
        {sceneKey === "book" && (
          <div className={styles.sceneLayer} style={{ background: "#F4F8FF" }}>
            <div
              className={styles.bookButterWipe}
              style={{
                transform: `translate3d(${(1 - bookWipe) * -100}%, 0, 0)`,
              }}
            />
            <div
              className={styles.bookDiagonalLine}
              style={{
                opacity: bookWipe,
              }}
            />
            <div className={styles.centerWordWrap}>
              <DisplayWordSvg
                word="BOOK"
                fill="#081943"
                replaceIndices={[1, 2]}
                renderReplacement={({ index }) => {
                  if (index === 1) {
                    return (
                      <OpticalLens
                        tone="coral"
                        translateX={(1 - bookLeftLensIn) * -90}
                        rotationDeg={bookElapsed * 75}
                      />
                    );
                  }
                  return (
                    <OpticalLens
                      tone="green"
                      translateX={(1 - bookRightLensIn) * 90}
                      rotationDeg={-bookElapsed * 75}
                      scale={1 + bookIrisOut * 11}
                    />
                  );
                }}
              />
            </div>
            {/* Iris transition back into open blue sky */}
            {bookIrisOut > 0.02 && (
              <div
                className={styles.skyIris}
                style={{
                  transform: `scale(${0.05 + bookIrisOut * 2.2})`,
                }}
              />
            )}
          </div>
        )}

        {/* SCENE 6 (10.20 - 16.90 + Manual Explore): REAL 360° CAMERA MOVE */}
        {sceneKey === "signal" && (
          <div className={styles.sceneLayer}>
            <SignalPosterFallback
              sequenceTime={elapsed - 10.2}
              manualMode={manualMode}
              manualTurn={manualTurn}
              activeGoal={activeGoal}
              reducedMotion={reducedMotion}
              stageSize={stageSize}
              useTurntable={webglFailed}
              onDragTurn={handleDragTurn}
            />
            {shouldLoad3D && !webglFailed && (
              <SignalStage3D
                sequenceTime={elapsed - 10.2}
                manualMode={manualMode}
                manualTurn={manualTurn}
                activeGoal={activeGoal}
                reducedMotion={reducedMotion}
                stageSize={stageSize}
                onWebGLFailure={() => setWebglFailed(true)}
                onDragTurn={handleDragTurn}
                onBeatChange={setCurrentBeat}
              />
            )}
          </div>
        )}
      </div>

      {/* Interactive Panel Links for Keyboard / AT during Scene 3 */}
      {sceneKey === "panels" && (
        <div className={styles.panelTouchOverlay}>
          <Link
            href="/services/website-development"
            onClick={persistState}
            aria-label="Website Development (WEB)"
          />
          <Link
            href="/services/app-development"
            onClick={persistState}
            aria-label="App Development (APP)"
          />
          <Link
            href="/services/software-development"
            onClick={persistState}
            aria-label="Software Development (OPS)"
          />
          <Link
            href="/services/digital-marketing"
            onClick={persistState}
            aria-label="Digital Marketing (ADS)"
          />
        </div>
      )}

      {/* Foreground Copy & Chrome Controls (kept steady while stage changes) */}
      <div className={styles.hud}>
        {/* ~18% Service Label + Quick Skip */}
        <div className={styles.topHudRow}>
          <p className={styles.serviceLabel}>{caption.serviceLabel}</p>
          {!manualMode ? (
            <button
              type="button"
              className={styles.skipBtn}
              aria-label="Skip to 3D signal"
              onClick={handleSkipToExplore}
            >
              Skip →
            </button>
          ) : (
            <button
              type="button"
              className={styles.skipBtn}
              onClick={handleReplay}
            >
              ↻ Replay
            </button>
          )}
        </div>

        {/* Dynamic Middle Zone for 3D Beat Copy (alternates left/right/center) */}
        <div
          className={`${styles.middleHud} ${
            sceneKey === "signal" && caption.align === "left"
              ? styles.alignLeft
              : sceneKey === "signal" && caption.align === "right"
                ? styles.alignRight
                : styles.alignCenter
          }`}
        >
          {sceneKey === "signal" && manualMode && (
            <div className={styles.frontHoldTop}>
              <p className={styles.holdOver}>ONE TEAM.</p>
            </div>
          )}
        </div>

        {/* ~69% Supporting Copy + Three Signal Controls + Bottom Progress & CTA */}
        <div className={styles.bottomHud}>
          <div
            className={`${styles.captionBlock} ${
              sceneKey === "panels" ? styles.captionOnPanels : ""
            } ${
              sceneKey === "signal" && caption.align === "right"
                ? styles.captionAlignRight
                : sceneKey === "signal" && caption.align === "left"
                  ? styles.captionAlignLeft
                  : sceneKey === "signal" && caption.align === "center"
                    ? styles.captionAlignCenter
                    : ""
            }`}
          >
            <h2 className={`headline-tight ${styles.headline}`}>{caption.headline}</h2>
            <p className={styles.subcopy}>{caption.body}</p>
          </div>

          {/* Three independent labelled controls for the three lights in final/3D view */}
          {sceneKey === "signal" && (manualMode || elapsed >= 15.1) && (
            <div className={styles.signalControlsWrap} role="group" aria-label="Choose a business goal on the 3D signal">
              {GOALS.map((goal) => {
                const selected = activeGoal === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveGoal(selected ? null : goal.id)}
                    className={`${styles.signalChip} ${selected ? styles.signalChipActive : ""}`}
                  >
                    <span
                      className={styles.signalDot}
                      style={{ backgroundColor: goal.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{goal.label}</span>
                  </button>
                );
              })}
              {selectedGoalObj && (
                <p className={styles.goalNote}>
                  Goal set: <strong>{selectedGoalObj.label}</strong> · Drag signal horizontally to inspect
                </p>
              )}
              {!selectedGoalObj && !reducedMotion && (
                <p className={styles.goalNote}>
                  Drag the chrome signal horizontally or tap a light to set your brief
                </p>
              )}
            </div>
          )}

          {/* Reduced-motion direct service links */}
          {reducedMotion && (
            <div className={styles.reducedLinks}>
              <Link href="/services/website-development" onClick={persistState}>
                Websites
              </Link>
              <Link href="/services/software-development" onClick={persistState}>
                Software
              </Link>
              <Link href="/services/app-development" onClick={persistState}>
                Apps
              </Link>
              <Link href="/services/seo" onClick={persistState}>
                SEO
              </Link>
              <Link href="/services/digital-marketing" onClick={persistState}>
                Marketing
              </Link>
            </div>
          )}

          {/* Five-segment progress bar */}
          <div className={styles.progressBar} role="group" aria-label="Hero story chapters">
            {SEGMENTS.map((seg) => {
              const segSpan = seg.end - seg.start;
              const fill = clamp((elapsed - seg.start) / segSpan, 0, 1);
              return (
                <button
                  key={seg.id}
                  type="button"
                  className={styles.progressSegment}
                  aria-label={`Jump to ${seg.label}`}
                  onClick={() => jumpToTime(seg.start)}
                >
                  <span
                    className={styles.progressFill}
                    style={{ transform: `scaleX(${fill})` }}
                  />
                </button>
              );
            })}
          </div>

          {/* Primary CTA (56px min-height) + Distinct Pause/Play Button */}
          <div className={styles.actionRow}>
            <Link
              href={startHref}
              onClick={persistState}
              className={`${styles.primaryCta} ${
                isLightSurface ? styles.ctaOnLight : styles.ctaOnSky
              }`}
            >
              <span>Start a project</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                ↗
              </span>
            </Link>

            <button
              type="button"
              className={`${styles.pauseBtn} ${
                isLightSurface ? styles.pauseOnLight : styles.pauseOnSky
              }`}
              aria-label={userPaused || manualMode ? "Play sequence" : "Pause sequence"}
              aria-pressed={userPaused}
              onClick={() => {
                if (manualMode) {
                  handleReplay();
                } else {
                  setUserPaused((p) => !p);
                }
              }}
            >
              {manualMode ? "↻" : userPaused ? "▶" : "❚❚"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
