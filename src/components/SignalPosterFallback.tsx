"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ARTBOARD_HEIGHT,
  ARTBOARD_WIDTH,
  signalAt,
  signalPose,
} from "@/lib/timing";
import type { GoalId } from "@/data/worldbuilding";

interface SignalPosterFallbackProps {
  sequenceTime: number;
  manualMode: boolean;
  manualTurn: number;
  activeGoal: GoalId | null;
  reducedMotion: boolean;
  stageSize: { width: number; height: number };
  /** True when WebGL failed and turntable frames should drive rotation */
  useTurntable: boolean;
  onDragTurn: (deltaTurn: number) => void;
}

/**
 * Fallback & instant poster for the 3D flowering signal.
 * If turntable/000.webp..099.webp exist, uses a small sliding window (+/-3 frames)
 * driven by signalAt().frame; otherwise renders a crisp 3D-shaded vector turntable
 * that rotates smoothly in 3D projection (showing side badge, rear plate and cable!).
 */
export function SignalPosterFallback({
  sequenceTime,
  manualMode,
  manualTurn,
  activeGoal,
  reducedMotion,
  stageSize,
  useTurntable,
  onDragTurn,
}: SignalPosterFallbackProps) {
  const dragRef = useRef<{ active: boolean; lastX: number }>({
    active: false,
    lastX: 0,
  });
  const [hasWebpFrames, setHasWebpFrames] = useState<boolean | null>(null);

  const pose = reducedMotion
    ? signalPose(0)
    : manualMode
      ? signalPose(manualTurn)
      : signalAt(sequenceTime);

  // Check once if pre-rendered turntable/000.webp exists
  useEffect(() => {
    if (!useTurntable) return;
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (!cancelled) setHasWebpFrames(true);
    };
    probe.onerror = () => {
      if (!cancelled) setHasWebpFrames(false);
    };
    probe.src = "/turntable/000.webp";
    return () => {
      cancelled = true;
    };
  }, [useTurntable]);

  // Sliding window decode (+/- 2 frames around current frame) when WebP sequence exists
  useEffect(() => {
    if (!useTurntable || !hasWebpFrames) return;
    const indices = [-2, -1, 0, 1, 2].map(
      (offset) => (pose.frame + offset + 100) % 100
    );
    indices.forEach((idx) => {
      const img = new Image();
      img.src = `/turntable/${String(idx).padStart(3, "0")}.webp`;
      img.decode?.().catch(() => {});
    });
  }, [useTurntable, hasWebpFrames, pose.frame]);

  const scaleX = stageSize.width / ARTBOARD_WIDTH;
  const scaleY = stageSize.height / ARTBOARD_HEIGHT;
  const artScale = Math.min(scaleX, scaleY * 1.05);
  const offsetX = (stageSize.width - ARTBOARD_WIDTH * artScale) / 2;
  const offsetY = (stageSize.height - ARTBOARD_HEIGHT * artScale) / 2;

  const clampedW = Math.min(pose.width * artScale, stageSize.width * 0.62, 460);
  const clampedH = clampedW * 1.23;
  const centerX =
    stageSize.width >= 1024
      ? stageSize.width * 0.5 + (pose.x - 195) * (stageSize.width / 520)
      : offsetX + pose.x * artScale;
  const centerY = offsetY + pose.y * artScale;

  const angle = (pose.frame / 100) * Math.PI * 2;
  const cosA = Math.cos(angle);
  const sinA = Math.sin(angle);
  const showBack = cosA < 0;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: `${clampedW}px`,
        height: `${clampedH}px`,
        transform: `translate3d(${centerX - clampedW / 2}px, ${centerY - clampedH / 2}px, 0) rotate(${pose.tilt}deg)`,
        touchAction: "pan-y",
        cursor: manualMode ? "grab" : "default",
        zIndex: 11,
      }}
      onPointerDown={(e) => {
        if (!manualMode) return;
        dragRef.current = { active: true, lastX: e.clientX };
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active) return;
        const dx = e.clientX - dragRef.current.lastX;
        dragRef.current.lastX = e.clientX;
        onDragTurn(dx * 0.011);
      }}
      onPointerUp={() => {
        dragRef.current.active = false;
      }}
    >
      {useTurntable && hasWebpFrames ? (
        <img
          src={`/turntable/${String(pose.frame).padStart(3, "0")}.webp`}
          alt="WORLDBUILDING chrome flowering signal"
          width={320}
          height={394}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      ) : (
        <svg
          viewBox="0 0 320 394"
          width="100%"
          height="100%"
          role="img"
          aria-label="WORLDBUILDING flowering chrome signal"
        >
          <defs>
            <linearGradient id="fb-chrome" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#DCE6FA" />
              <stop offset="56%" stopColor="#839AD0" />
              <stop offset="80%" stopColor="#F5F8FF" />
              <stop offset="100%" stopColor="#4F68A1" />
            </linearGradient>
            <radialGradient id="fb-coral" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFD2C8" />
              <stop offset="48%" stopColor="#FF5539" />
              <stop offset="100%" stopColor="#9C210E" />
            </radialGradient>
            <radialGradient id="fb-yellow" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF7C0" />
              <stop offset="50%" stopColor="#FFDD50" />
              <stop offset="100%" stopColor="#BA8F00" />
            </radialGradient>
            <radialGradient id="fb-lime" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#F4FFB8" />
              <stop offset="50%" stopColor="#D8FF41" />
              <stop offset="100%" stopColor="#6D9400" />
            </radialGradient>
          </defs>

          {/* Cable behind/to the side based on rotation */}
          <path
            d={`M ${160 - sinA * 20} 315 C ${160 - sinA * 65} 348, ${185 - sinA * 85} 365, ${
              225 - sinA * 70
            } 375`}
            fill="none"
            stroke="#112457"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Chassis body */}
          <g transform={`translate(${160} 230)`}>
            <rect
              x={-52 * Math.max(0.45, Math.abs(cosA) * 0.85 + Math.abs(sinA) * 0.55)}
              y="-65"
              width={104 * Math.max(0.45, Math.abs(cosA) * 0.85 + Math.abs(sinA) * 0.55)}
              height="148"
              rx="22"
              fill={showBack ? "#102357" : "url(#fb-chrome)"}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Side badge when angled */}
            {Math.abs(sinA) > 0.25 && (
              <g transform={`translate(${sinA > 0 ? 34 : -34} -8)`}>
                <circle r="18" fill="#081943" stroke="#FFFFFF" strokeWidth="1.5" />
                <path
                  transform="translate(-11 -5) scale(0.046)"
                  fill="#FFFFFF"
                  d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
                />
              </g>
            )}
            {/* Rear cooling fins when back faces camera */}
            {showBack && (
              <g fill="#D9E5FC">
                <rect x="-24" y="-42" width="48" height="6" rx="3" />
                <rect x="-24" y="-28" width="48" height="6" rx="3" />
                <rect x="-24" y="-14" width="48" height="6" rx="3" />
                <rect x="-22" y="16" width="44" height="24" rx="6" opacity="0.9" />
              </g>
            )}
            {/* Base foot */}
            <ellipse cx="0" cy="92" rx="46" ry="12" fill="url(#fb-chrome)" />
          </g>

          {/* Three flowering stems & blooms */}
          <g transform={`translate(${160 + sinA * 22} 112)`}>
            <line x1="-10" y1="60" x2={-44 * cosA} y2="-16" stroke="url(#fb-chrome)" strokeWidth="9" strokeLinecap="round" />
            <line x1="8" y1="60" x2={42 * cosA} y2="-36" stroke="url(#fb-chrome)" strokeWidth="8" strokeLinecap="round" />
            <line x1="0" y1="60" x2={8 * cosA} y2="20" stroke="url(#fb-chrome)" strokeWidth="8" strokeLinecap="round" />

            {/* Coral bloom */}
            <g transform={`translate(${-44 * cosA} -16) scale(${activeGoal === "get-found" ? 1.12 : 1})`}>
              <circle r="36" fill="url(#fb-chrome)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle r="25" fill="url(#fb-coral)" />
            </g>
            {/* Yellow bloom */}
            <g transform={`translate(${42 * cosA} -36) scale(${activeGoal === "win-enquiries" ? 1.12 : 1})`}>
              <circle r="31" fill="url(#fb-chrome)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle r="22" fill="url(#fb-yellow)" />
            </g>
            {/* Lime bloom */}
            <g transform={`translate(${8 * cosA} 20) scale(${activeGoal === "run-team" ? 1.12 : 1})`}>
              <circle r="28" fill="url(#fb-chrome)" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle r="20" fill="url(#fb-lime)" />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
