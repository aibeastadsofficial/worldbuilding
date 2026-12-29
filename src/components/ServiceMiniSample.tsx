"use client";

import React, { useState } from "react";
import type { ServiceSlug } from "@/data/worldbuilding";

export function ServiceMiniSample({ slug }: { slug: ServiceSlug }) {
  const [crmFilter, setCrmFilter] = useState<"all" | "new" | "clocked">("all");
  const [appSlot, setAppSlot] = useState("11:30 AM");
  const [appBooked, setAppBooked] = useState(false);
  const [webNote, setWebNote] = useState("Haircut & styling");
  const [webSent, setWebSent] = useState(false);
  const [seoTab, setSeoTab] = useState<"hours" | "services">("hours");
  const [adVariant, setAdVariant] = useState<"search" | "meta">("search");

  const cardStyle: React.CSSProperties = {
    borderRadius: "16px",
    padding: "16px",
    background: "#F4F8FF",
    border: "1px solid rgba(8, 25, 67, 0.12)",
    color: "#081943",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  };

  const pillBtn = (active: boolean): React.CSSProperties => ({
    minHeight: "34px",
    padding: "0 12px",
    borderRadius: "999px",
    border: "1px solid rgba(8, 25, 67, 0.22)",
    background: active ? "#081943" : "#FFFFFF",
    color: active ? "#FFFFFF" : "#081943",
    fontSize: "0.78rem",
    fontWeight: 700,
    cursor: "pointer",
  });

  if (slug === "software-development") {
    const rows = [
      { id: 1, name: "Rhea K. · Bridal consult", group: "new", status: "Callback at 2:00 PM" },
      { id: 2, name: "Meera N. · Senior Stylist", group: "clocked", status: "Clocked in · 09:52" },
      { id: 3, name: "Arjun S. · Website form", group: "new", status: "Assigned to Asha" },
    ].filter((r) => crmFilter === "all" || r.group === crmFilter);

    return (
      <div style={cardStyle}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: "0.9rem" }}>Sample CRM & Attendance View</strong>
          <div style={{ display: "flex", gap: "6px" }}>
            <button type="button" style={pillBtn(crmFilter === "all")} onClick={() => setCrmFilter("all")}>
              All
            </button>
            <button type="button" style={pillBtn(crmFilter === "new")} onClick={() => setCrmFilter("new")}>
              Leads
            </button>
            <button type="button" style={pillBtn(crmFilter === "clocked")} onClick={() => setCrmFilter("clocked")}>
              Attendance
            </button>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {rows.map((row) => (
            <div
              key={row.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "8px",
                padding: "10px 12px",
                borderRadius: "10px",
                background: "#FFFFFF",
                fontSize: "0.84rem",
              }}
            >
              <span>{row.name}</span>
              <strong style={{ color: "#123FFF" }}>{row.status}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "app-development") {
    return (
      <div style={cardStyle}>
        <strong style={{ fontSize: "0.9rem" }}>Sample Customer Booking App</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {["11:30 AM", "2:15 PM", "5:00 PM"].map((slot) => (
            <button
              key={slot}
              type="button"
              style={pillBtn(appSlot === slot)}
              onClick={() => {
                setAppSlot(slot);
                setAppBooked(false);
              }}
            >
              {slot}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAppBooked(true)}
          style={{
            minHeight: "42px",
            borderRadius: "999px",
            border: 0,
            background: appBooked ? "#D8FF41" : "#123FFF",
            color: appBooked ? "#081943" : "#FFFFFF",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {appBooked ? `Demo slot held for ${appSlot} ✓` : `Hold ${appSlot} slot`}
        </button>
      </div>
    );
  }

  if (slug === "website-development") {
    return (
      <div style={cardStyle}>
        <strong style={{ fontSize: "0.9rem" }}>Sample Enquiry Form & Service Picker</strong>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {["Haircut & styling", "Bridal trial", "Skin care"].map((opt) => (
            <button
              key={opt}
              type="button"
              style={pillBtn(webNote === opt)}
              onClick={() => {
                setWebNote(opt);
                setWebSent(false);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setWebSent(true)}
          style={{
            minHeight: "42px",
            borderRadius: "999px",
            border: 0,
            background: "#081943",
            color: "#FFFFFF",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {webSent ? `Sample preview: "${webNote}" routed to brief ✓` : `Preview "${webNote}" enquiry`}
        </button>
      </div>
    );
  }

  if (slug === "seo") {
    return (
      <div style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
          <strong style={{ fontSize: "0.9rem" }}>Sample Google Business Profile Preview</strong>
          <div style={{ display: "flex", gap: "6px" }}>
            <button type="button" style={pillBtn(seoTab === "hours")} onClick={() => setSeoTab("hours")}>
              Hours
            </button>
            <button type="button" style={pillBtn(seoTab === "services")} onClick={() => setSeoTab("services")}>
              Services
            </button>
          </div>
        </div>
        <div style={{ padding: "12px", borderRadius: "12px", background: "#FFFFFF", fontSize: "0.84rem" }}>
          {seoTab === "hours" ? (
            <>
              <div style={{ fontWeight: 700 }}>IRIS Salon · Indiranagar</div>
              <div>Open Tue–Sun · 10:00 AM – 8:00 PM · Website & Book links verified</div>
            </>
          ) : (
            <>
              <div style={{ fontWeight: 700 }}>Primary category: Hair Salon</div>
              <div>Structured services: Haircut, Colour, Treatment · Neighbourhood landing page linked</div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
        <strong style={{ fontSize: "0.9rem" }}>Sample Campaign Attribution Preview</strong>
        <div style={{ display: "flex", gap: "6px" }}>
          <button type="button" style={pillBtn(adVariant === "search")} onClick={() => setAdVariant("search")}>
            Google Ads
          </button>
          <button type="button" style={pillBtn(adVariant === "meta")} onClick={() => setAdVariant("meta")}>
            Meta Ads
          </button>
        </div>
      </div>
      <div style={{ padding: "12px", borderRadius: "12px", background: "#FFFFFF", fontSize: "0.84rem" }}>
        {adVariant === "search" ? (
          <>
            <div style={{ fontWeight: 700 }}>Search intent: &quot;salon appointment near me&quot;</div>
            <div>Links directly to fast booking page with clean UTM campaign tag.</div>
          </>
        ) : (
          <>
            <div style={{ fontWeight: 700 }}>Local reach: 5 km radius reel & story creative</div>
            <div>Two creative hooks tested against weekday slot bookings.</div>
          </>
        )}
      </div>
    </div>
  );
}
