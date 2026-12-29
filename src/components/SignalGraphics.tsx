import React from "react";

/**
 * Chrome flower signal for LIVE (replaces 'I' at index 1).
 * Designed with sunlit chrome gradients, 3 petals/blooms in coral, yellow, lime,
 * subtle W motif, orbital hairlines, triangular flecks and tiny glint.
 */
export function ChromeFlowerGlyph({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "170%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: "rotate(-6deg) translateY(-6%)",
      }}
    >
      <svg
        viewBox="0 0 180 260"
        width="100%"
        height="100%"
        overflow="visible"
        aria-hidden="true"
        style={{ width: "100%", height: "100%" }}
      >
        <defs>
          <linearGradient id="wb-chrome-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#DCE8FF" />
            <stop offset="52%" stopColor="#8CA4D6" />
            <stop offset="74%" stopColor="#F5F8FF" />
            <stop offset="100%" stopColor="#5D74A8" />
          </linearGradient>
          <linearGradient id="wb-chrome-stem" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8BA3D4" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#667EB3" />
          </linearGradient>
          <radialGradient id="wb-coral-lens" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFD2C8" />
            <stop offset="45%" stopColor="#FF5539" />
            <stop offset="100%" stopColor="#A6220E" />
          </radialGradient>
          <radialGradient id="wb-yellow-lens" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#FFF7C2" />
            <stop offset="50%" stopColor="#FFDD50" />
            <stop offset="100%" stopColor="#C49A00" />
          </radialGradient>
          <radialGradient id="wb-lime-lens" cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#F6FFBD" />
            <stop offset="50%" stopColor="#D8FF41" />
            <stop offset="100%" stopColor="#729900" />
          </radialGradient>
        </defs>

        {/* Fine orbital hairlines */}
        <ellipse
          cx="90"
          cy="126"
          rx="84"
          ry="44"
          transform="rotate(-24 90 126)"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <ellipse
          cx="90"
          cy="126"
          rx="68"
          ry="104"
          transform="rotate(14 90 126)"
          fill="none"
          stroke="rgba(255,255,255,0.32)"
          strokeWidth="1"
        />

        {/* Bright triangular flecks */}
        <polygon points="18,64 26,56 29,68" fill="#D8FF41" />
        <polygon points="154,72 164,66 160,78" fill="#FFFFFF" />
        <polygon points="146,192 156,188 152,199" fill="#FFDD50" />

        {/* Tiny star glint */}
        <path
          d="M142 36 L145 46 L155 49 L145 52 L142 62 L139 52 L129 49 L139 46 Z"
          fill="#FFFFFF"
        />

        {/* Sculptural chrome stem & chassis */}
        <path
          d="M78 192 C78 164 82 130 82 88 C82 78 98 78 98 88 C98 130 102 164 102 192 Z"
          fill="url(#wb-chrome-stem)"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <rect
          x="64"
          y="186"
          width="52"
          height="36"
          rx="16"
          fill="url(#wb-chrome-body)"
          stroke="#FFFFFF"
          strokeOpacity="0.8"
          strokeWidth="1.5"
        />
        {/* Subtle W side badge */}
        <path
          transform="translate(76 198) scale(0.058)"
          fill="#081943"
          opacity="0.72"
          d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
        />

        {/* Three flowering chrome petals + colour lenses */}
        {/* Coral top bloom */}
        <g transform="translate(64 62)">
          <circle r="34" fill="url(#wb-chrome-body)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle r="24" fill="url(#wb-coral-lens)" />
          <path
            transform="translate(-14 -6) scale(0.058)"
            fill="#FFFFFF"
            opacity="0.45"
            d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
          />
          <ellipse cx="-8" cy="-10" rx="7" ry="4" transform="rotate(-30 -8 -10)" fill="#FFFFFF" opacity="0.65" />
        </g>

        {/* Yellow right bloom */}
        <g transform="translate(120 96)">
          <circle r="30" fill="url(#wb-chrome-body)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle r="21" fill="url(#wb-yellow-lens)" />
          <ellipse cx="-7" cy="-8" rx="6" ry="3.5" transform="rotate(-30 -7 -8)" fill="#FFFFFF" opacity="0.7" />
        </g>

        {/* Lime lower bloom */}
        <g transform="translate(76 134)">
          <circle r="27" fill="url(#wb-chrome-body)" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle r="19" fill="url(#wb-lime-lens)" />
          <ellipse cx="-6" cy="-7" rx="5.5" ry="3" transform="rotate(-30 -6 -7)" fill="#FFFFFF" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}

interface OpticalLensProps {
  tone: "yellow" | "green" | "coral";
  rotationDeg?: number;
  translateX?: number;
  scale?: number;
  className?: string;
}

/**
 * Optical circular letterform lens (replaces O in FLOW, SPOT, BOOK)
 * with subtle W motif inside the glass dome.
 */
export function OpticalLens({
  tone,
  rotationDeg = 0,
  translateX = 0,
  scale = 1,
  className,
}: OpticalLensProps) {
  const palette =
    tone === "yellow"
      ? { outer: "#FFF5B8", mid: "#FFDD50", edge: "#C99600", wColor: "#081943" }
      : tone === "coral"
        ? { outer: "#FFD0C7", mid: "#FF5539", edge: "#9D210E", wColor: "#FFFFFF" }
        : { outer: "#F2FFA8", mid: "#D8FF41", edge: "#6D9400", wColor: "#081943" };

  return (
    <div
      className={className}
      style={{
        width: "102%",
        aspectRatio: "1 / 1",
        transform: `translateX(${translateX}px) scale(${scale}) rotate(${rotationDeg}deg)`,
        willChange: "transform",
      }}
    >
      <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
        <defs>
          <radialGradient id={`lens-${tone}`} cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor={palette.outer} />
            <stop offset="52%" stopColor={palette.mid} />
            <stop offset="100%" stopColor={palette.edge} />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="#081943" />
        <circle cx="60" cy="60" r="48" fill={`url(#lens-${tone})`} />
        <circle
          cx="60"
          cy="60"
          r="39"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="10 6"
        />
        <path
          transform="translate(33 49) scale(0.112)"
          fill={palette.wColor}
          opacity="0.32"
          d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
        />
        <ellipse
          cx="43"
          cy="39"
          rx="14"
          ry="7"
          transform="rotate(-28 43 39)"
          fill="#FFFFFF"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}

export function PanelGlyph({ kind }: { kind: "WEB" | "APP" | "OPS" | "ADS" }) {
  if (kind === "WEB") {
    return (
      <svg viewBox="0 0 64 48" width="44" height="34" aria-hidden="true">
        <rect x="2" y="2" width="60" height="44" rx="8" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <line x1="2" y1="15" x2="62" y2="15" stroke="currentColor" strokeWidth="3" />
        <circle cx="11" cy="8.5" r="2.2" fill="currentColor" />
        <circle cx="19" cy="8.5" r="2.2" fill="currentColor" />
        <rect x="11" y="23" width="42" height="14" rx="4" fill="currentColor" opacity="0.2" />
      </svg>
    );
  }
  if (kind === "APP") {
    return (
      <svg viewBox="0 0 44 64" width="32" height="44" aria-hidden="true">
        <rect x="4" y="2" width="36" height="60" rx="9" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <line x1="16" y1="9" x2="28" y2="9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="11" y="18" width="22" height="24" rx="5" fill="currentColor" opacity="0.22" />
        <circle cx="22" cy="52" r="2.8" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "OPS") {
    return (
      <svg viewBox="0 0 56 48" width="40" height="34" aria-hidden="true">
        <line x1="6" y1="11" x2="50" y2="11" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="20" cy="11" r="5" fill="currentColor" />
        <line x1="6" y1="25" x2="50" y2="25" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="38" cy="25" r="5" fill="currentColor" />
        <line x1="6" y1="39" x2="50" y2="39" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="16" cy="39" r="5" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 56 48" width="40" height="34" aria-hidden="true">
      <line x1="10" y1="38" x2="44" y2="10" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="20,10 44,10 44,34" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
