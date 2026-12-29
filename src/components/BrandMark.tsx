import React from "react";

interface WMarkProps {
  className?: string;
  size?: number;
  label?: string;
}

export function WMark({ className, size, label = "WORLDBUILDING" }: WMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 481 208"
      role="img"
      aria-label={label}
      className={className}
      style={size ? { width: size, height: "auto" } : undefined}
    >
      <path
        fill="currentColor"
        d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
      />
    </svg>
  );
}

interface WordmarkProps {
  variant?: "white" | "blue";
  className?: string;
}

export function Wordmark({ variant = "blue", className }: WordmarkProps) {
  const markColor = variant === "white" ? "#FFFFFF" : "#123FFF";
  const textColor = variant === "white" ? "#FFFFFF" : "#081943";

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.42em",
        color: textColor,
        fontFamily: "var(--wb-font-heading)",
        fontWeight: 700,
        letterSpacing: "-0.03em",
        lineHeight: 1,
        whiteSpace: "nowrap",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 481 208"
        aria-hidden="true"
        style={{ width: "1.9em", height: "auto", color: markColor, flexShrink: 0 }}
      >
        <path
          fill="currentColor"
          d="M0 0H138C115 33 72 92 73 122C74 155 104 167 127 135L221 0H321C299 29 248 108 234 130C247 161 279 169 302 134L388 0H481L413 111C372 176 339 208 292 208C257 208 231 180 216 156C195 185 176 206 140 206C74 206 36 136 0 0Z"
        />
      </svg>
      <span>WORLDBUILDING</span>
    </span>
  );
}
