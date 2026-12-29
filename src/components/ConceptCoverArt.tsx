"use client";

import React, { useState } from "react";
import type { ConceptItem } from "@/data/worldbuilding";

export function ConceptCoverArt({
  kind,
  interactive = false,
}: {
  kind: ConceptItem["previewKind"];
  interactive?: boolean;
}) {
  const [toggle, setToggle] = useState(false);

  const boxStyle: React.CSSProperties = {
    borderRadius: "14px",
    padding: "12px",
    background: "rgba(255, 255, 255, 0.86)",
    color: "#081943",
    border: "1px solid rgba(8, 25, 67, 0.12)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    fontSize: "0.78rem",
  };

  if (kind === "iris") {
    return (
      <div style={boxStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>IRIS Salon</span>
          <span>4:30 PM</span>
        </div>
        <div style={{ display: "flex", gap: "6px" }}>
          <span style={{ padding: "3px 8px", borderRadius: 999, background: "#081943", color: "#fff" }}>
            Haircut
          </span>
          <span style={{ padding: "3px 8px", borderRadius: 999, background: "#eef3ff" }}>
            Stylist Meera
          </span>
        </div>
        {interactive && (
          <button
            type="button"
            onClick={() => setToggle((t) => !t)}
            style={{
              minHeight: 34,
              borderRadius: 999,
              border: 0,
              background: toggle ? "#D8FF41" : "#123FFF",
              color: toggle ? "#081943" : "#FFFFFF",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {toggle ? "Slot confirmed for 4:30 PM ✓" : "Test confirm slot"}
          </button>
        )}
      </div>
    );
  }

  if (kind === "hours") {
    return (
      <div style={boxStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>Shift Roster</span>
          <span>09:52 AM</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Meera N.</span>
          <span style={{ fontWeight: 700, color: "#123FFF" }}>{toggle ? "On break" : "Clocked in"}</span>
        </div>
        {interactive && (
          <button
            type="button"
            onClick={() => setToggle((t) => !t)}
            style={{
              minHeight: 34,
              borderRadius: 999,
              border: "1px solid #081943",
              background: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {toggle ? "Resume shift" : "Toggle break status"}
          </button>
        )}
      </div>
    );
  }

  if (kind === "field") {
    return (
      <div style={boxStyle}>
        <div style={{ fontWeight: 700 }}>Google Business Profile</div>
        <div>Open until 8:00 PM · Verified service area</div>
        <div style={{ display: "flex", gap: "6px" }}>
          <span style={{ padding: "2px 8px", borderRadius: 999, background: "#D8FF41", fontWeight: 700 }}>
            Directions
          </span>
          <span style={{ padding: "2px 8px", borderRadius: 999, background: "#eef3ff", fontWeight: 700 }}>
            Book online
          </span>
        </div>
      </div>
    );
  }

  if (kind === "tilt") {
    return (
      <div style={boxStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>TILT Store</span>
          <span>Catalogue</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
          <div style={{ padding: "8px", borderRadius: 8, background: "#f4f8ff", fontWeight: 700 }}>
            Care Kit
          </div>
          <div style={{ padding: "8px", borderRadius: 8, background: "#f4f8ff", fontWeight: 700 }}>
            Gift Box
          </div>
        </div>
      </div>
    );
  }

  if (kind === "wave") {
    return (
      <div style={boxStyle}>
        <div style={{ fontWeight: 700 }}>Enquiry Queue</div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>New website form</span>
          <span style={{ fontWeight: 700, color: "#123FFF" }}>Assigned → Asha</span>
        </div>
        <div style={{ height: 6, borderRadius: 999, background: "#e5ecff", overflow: "hidden" }}>
          <div style={{ width: "72%", height: "100%", background: "#123FFF" }} />
        </div>
      </div>
    );
  }

  if (kind === "zing") {
    return (
      <div style={boxStyle}>
        <div style={{ fontWeight: 700 }}>Campaign · 5 km local</div>
        <div>Ad creative A → Direct slot page</div>
        <div style={{ fontFamily: "var(--wb-font-mono)", fontSize: "0.7rem" }}>
          UTM linked to CRM queue
        </div>
      </div>
    );
  }

  return (
    <div style={boxStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
        <span>ARC App</span>
        <span>Mobile</span>
      </div>
      <div>2 taps to rebook · Shift alerts enabled</div>
    </div>
  );
}
