"use client";

import React, { useState } from "react";
import { ENQUIRY_STEPS } from "@/data/worldbuilding";
import styles from "./EnquiryStory.module.css";

export function EnquiryStory() {
  const [activeStep, setActiveStep] = useState(0);
  const [chosenService, setChosenService] = useState("Haircut & Finish");
  const [chosenSlot, setChosenSlot] = useState("4:30 PM");
  const [confirmed, setConfirmed] = useState(true);
  const [meeraClockedIn, setMeeraClockedIn] = useState(true);

  const step = ENQUIRY_STEPS[activeStep];

  return (
    <section className={styles.section} id="follow-one-enquiry" aria-labelledby="enquiry-heading">
      <div className="container">
        <div className={styles.head}>
          <span className="section-label">05 / Follow one enquiry</span>
          <h2 id="enquiry-heading" className={`heading-display ${styles.heading}`}>
            From a Maps search to the stylist&apos;s clock-in screen.
          </h2>
          <p className={styles.lead}>
            Tap each stage to see how a local salon enquiry travels without getting lost in personal chats or registers. (Fictional sample flow.)
          </p>
        </div>

        <div className={styles.grid}>
          {/* 5 tappable steps */}
          <div className={styles.stepsList} role="tablist" aria-label="Enquiry journey steps">
            {ENQUIRY_STEPS.map((item, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveStep(idx)}
                  className={`${styles.stepBtn} ${active ? styles.stepBtnActive : ""}`}
                >
                  <span className={styles.stepNum}>{item.step}</span>
                  <span className={styles.stepContent}>
                    <strong>{item.title}</strong>
                    <span>{item.serviceTag}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live functional screen for the active stage */}
          <div className={styles.screenPanel} role="tabpanel" aria-label={step.title}>
            <div className={styles.screenHeader}>
              <span className={styles.screenBadge}>
                Step {step.step} · {step.label}
              </span>
              <span className={styles.screenService}>{step.serviceTag}</span>
            </div>

            <p className={styles.screenDesc}>{step.detail}</p>

            <div className={styles.deviceCard}>
              {activeStep === 0 && (
                <div className={styles.mockStack}>
                  <div className={styles.mockHeader}>Google Maps · Local Search</div>
                  <div className={styles.mockCard}>
                    <strong>IRIS Salon · Indiranagar</strong>
                    <p>Open until 8:00 PM · Haircuts, Colour, Styling</p>
                    <div className={styles.mockActions}>
                      <button
                        type="button"
                        className={styles.mockPrimaryBtn}
                        onClick={() => setActiveStep(1)}
                      >
                        Open service menu →
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeStep === 1 && (
                <div className={styles.mockStack}>
                  <div className={styles.mockHeader}>irissalon.example/services</div>
                  <p className={styles.mockPrompt}>Choose a service:</p>
                  <div className={styles.pillChoices}>
                    {["Haircut & Finish", "Root Touch-up", "Scalp Ritual"].map((svc) => (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => setChosenService(svc)}
                        className={`${styles.choicePill} ${
                          chosenService === svc ? styles.choicePillActive : ""
                        }`}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={styles.mockPrimaryBtn}
                    onClick={() => setActiveStep(2)}
                  >
                    Choose time for {chosenService} →
                  </button>
                </div>
              )}

              {activeStep === 2 && (
                <div className={styles.mockStack}>
                  <div className={styles.mockHeader}>Select open chair · Stylist Meera</div>
                  <div className={styles.pillChoices}>
                    {["3:30 PM", "4:30 PM", "5:45 PM"].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setChosenSlot(slot);
                          setConfirmed(true);
                        }}
                        className={`${styles.choicePill} ${
                          chosenSlot === slot ? styles.choicePillActive : ""
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={styles.mockPrimaryBtn}
                    onClick={() => setActiveStep(3)}
                  >
                    Confirm {chosenSlot} slot →
                  </button>
                </div>
              )}

              {activeStep === 3 && (
                <div className={styles.mockStack}>
                  <div className={styles.mockHeader}>Booking confirmation</div>
                  <div className={styles.confirmBox}>
                    <strong>{confirmed ? "Appointment confirmed ✓" : "Appointment paused"}</strong>
                    <p>
                      {chosenService} · Today at {chosenSlot} with Meera Nair
                    </p>
                  </div>
                  <div className={styles.mockRow}>
                    <button
                      type="button"
                      className={styles.choicePill}
                      onClick={() => setConfirmed((c) => !c)}
                    >
                      {confirmed ? "Test reschedule" : "Re-confirm"}
                    </button>
                    <button
                      type="button"
                      className={styles.mockPrimaryBtn}
                      onClick={() => setActiveStep(4)}
                    >
                      View stylist schedule →
                    </button>
                  </div>
                </div>
              )}

              {activeStep === 4 && (
                <div className={styles.mockStack}>
                  <div className={styles.mockHeader}>Staff schedule & daily clock-in</div>
                  <div className={styles.clockCard}>
                    <div>
                      <strong>Meera Nair · Senior Stylist</strong>
                      <p>Shift: 10:00 AM – 7:00 PM · Chair 2</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMeeraClockedIn((v) => !v)}
                      className={`${styles.clockToggle} ${
                        meeraClockedIn ? styles.clockToggleOn : ""
                      }`}
                    >
                      {meeraClockedIn ? "Clocked in 09:52 ✓" : "Tap to clock in"}
                    </button>
                  </div>
                  <div className={styles.assignedRow}>
                    <span>{chosenSlot}</span>
                    <strong>{chosenService}</strong>
                    <span>{confirmed ? "Ready" : "Pending"}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
