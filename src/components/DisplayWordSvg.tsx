import React from "react";
import { DISPLAY_WORDS } from "@/lib/displayLetters";

export type DisplayWordKey = keyof typeof DISPLAY_WORDS;

interface DisplayWordSvgProps {
  word: DisplayWordKey;
  replaceIndices?: number[];
  renderReplacement?: (slot: {
    index: number;
    x: number;
    width: number;
    height: number;
    centerX: number;
    centerY: number;
  }) => React.ReactNode;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
  letterClassName?: string;
  outlineMode?: boolean;
  fillProgress?: number; // 0..1 upward fill for FLOW
}

export function DisplayWordSvg({
  word,
  replaceIndices = [],
  renderReplacement,
  fill = "#FFFFFF",
  stroke,
  strokeWidth = 0,
  className,
  style,
  letterClassName,
  outlineMode = false,
  fillProgress = 1,
}: DisplayWordSvgProps) {
  const def = DISPLAY_WORDS[word];
  const clipId = `wb-fill-${word}-${React.useId().replace(/:/g, "")}`;
  const clampedFill = Math.max(0, Math.min(1, fillProgress));
  const fillTopY = 104 - clampedFill * 104;

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${def.width} / ${def.height}`,
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${def.width} ${def.height}`}
        width="100%"
        height="100%"
        overflow="visible"
        style={{ display: "block", width: "100%", height: "100%" }}
      >
        {outlineMode && (
          <defs>
            <clipPath id={clipId}>
              <rect x="-10" y={fillTopY} width={def.width + 20} height={106} />
            </clipPath>
          </defs>
        )}

        {def.letters.map((glyph, index) => {
          if (replaceIndices.includes(index)) {
            return null;
          }

          return (
            <g
              key={`${word}-${index}`}
              transform={`translate(${glyph.x} 0)`}
              className={letterClassName}
            >
              {outlineMode ? (
                <>
                  <path
                    d={glyph.d}
                    fill="none"
                    stroke={stroke || fill}
                    strokeWidth={strokeWidth || 2.4}
                    strokeLinejoin="round"
                  />
                  <path
                    d={glyph.d}
                    fill={fill}
                    fillRule="evenodd"
                    clipPath={`url(#${clipId})`}
                  />
                </>
              ) : (
                <path
                  d={glyph.d}
                  fill={fill}
                  fillRule="evenodd"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                />
              )}
            </g>
          );
        })}
      </svg>

      {renderReplacement &&
        def.letters.map((glyph, index) => {
          if (!replaceIndices.includes(index)) return null;
          const leftPct = (glyph.x / def.width) * 100;
          const widthPct = (glyph.width / def.width) * 100;
          return (
            <div
              key={`${word}-slot-${index}`}
              style={{
                position: "absolute",
                left: `${leftPct}%`,
                top: 0,
                width: `${widthPct}%`,
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
              }}
            >
              {renderReplacement({
                index,
                x: glyph.x,
                width: glyph.width,
                height: def.height,
                centerX: glyph.x + glyph.width / 2,
                centerY: def.height / 2,
              })}
            </div>
          );
        })}
    </div>
  );
}
