"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wordmark, WMark } from "./BrandMark";
import { SERVICES } from "@/data/worldbuilding";
import styles from "./SiteHeader.module.css";

interface SiteHeaderProps {
  tone?: "light" | "dark" | "hero";
  surfaceInk?: "white" | "ink";
  onMenuOpenChange?: (open: boolean) => void;
}

export function SiteHeader({
  tone = "light",
  surfaceInk = "ink",
  onMenuOpenChange,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const isLightText = tone === "dark" || (tone === "hero" && surfaceInk === "white");

  const openMenu = () => {
    setMenuOpen(true);
    onMenuOpenChange?.(true);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    onMenuOpenChange?.(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  // Close sheet on route change
  useEffect(() => {
    if (menuOpen) {
      setMenuOpen(false);
      onMenuOpenChange?.(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Trap focus and handle Escape when menu sheet is open
  useEffect(() => {
    if (!menuOpen) return;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen]);

  return (
    <>
      <header
        className={`${styles.header} ${tone === "hero" ? styles.heroHeader : styles.pageHeader} ${
          isLightText ? styles.onSky : styles.onLight
        }`}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.brandLink} aria-label="WORLDBUILDING Home">
            <Wordmark variant={isLightText ? "white" : "blue"} className={styles.wordmark} />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <Link
              href="/services"
              className={`${styles.navLink} ${pathname.startsWith("/services") ? styles.navActive : ""}`}
            >
              Services
            </Link>
            <Link
              href="/concepts"
              className={`${styles.navLink} ${pathname === "/concepts" ? styles.navActive : ""}`}
            >
              Concepts
            </Link>
            <Link
              href="/about"
              className={`${styles.navLink} ${pathname === "/about" ? styles.navActive : ""}`}
            >
              About
            </Link>
            <Link href="/start" className={styles.desktopCta}>
              Start a project
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>

          <div className={styles.mobileControls}>
            <Link href="/services" className={styles.servicesPill}>
              Services
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className={styles.menuButton}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="wb-nav-sheet"
              onClick={openMenu}
            >
              <span className={styles.menuLines} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className={styles.sheetBackdrop}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <div
            id="wb-nav-sheet"
            ref={dialogRef}
            className={styles.sheet}
            role="dialog"
            aria-modal="true"
            aria-label="WORLDBUILDING navigation"
          >
            <div className={styles.sheetTop}>
              <Link href="/" className={styles.sheetBrand} onClick={closeMenu}>
                <WMark size={38} />
                <span>WORLDBUILDING</span>
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                className={styles.closeButton}
                aria-label="Close navigation menu"
                onClick={closeMenu}
              >
                ✕
              </button>
            </div>

            <div className={styles.sheetBody}>
              <div className={styles.sheetGroup}>
                <p className={styles.sheetLabel}>Explore</p>
                <ul className={styles.sheetList}>
                  <li>
                    <Link href="/" className={styles.sheetLink} onClick={closeMenu}>
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className={styles.sheetLink} onClick={closeMenu}>
                      All Services
                    </Link>
                  </li>
                  <li>
                    <Link href="/concepts" className={styles.sheetLink} onClick={closeMenu}>
                      Concepts
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className={styles.sheetLink} onClick={closeMenu}>
                      About WORLDBUILDING
                    </Link>
                  </li>
                </ul>
              </div>

              <div className={styles.sheetGroup}>
                <p className={styles.sheetLabel}>Five Services</p>
                <ul className={styles.serviceList}>
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className={styles.serviceLink}
                        onClick={closeMenu}
                      >
                        <span className={styles.serviceNum}>{service.number}</span>
                        <span>{service.name}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.sheetBottom}>
              <Link href="/start" className={styles.sheetPrimaryCta} onClick={closeMenu}>
                Start a project <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/privacy" className={styles.privacyLink} onClick={closeMenu}>
                Privacy notice
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
