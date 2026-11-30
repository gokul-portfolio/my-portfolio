"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_PILLS_DATA =
  homeContent.sections.find((section) => section.type === "pills")?.data || {};

// Deterministic non-overlapping horizontal columns and staggered durations
const LANE_LEFTS = [3, 14, 25, 36, 47, 58, 68, 78];
const LANE_DURATIONS = [14.5, 16.5, 13.8, 17.2, 15.0, 16.0, 14.2, 15.6];
const LANE_PHASE_RATIOS = [0.12, 0.54, 0.28, 0.72, 0.05, 0.44, 0.82, 0.36];
const THEMES = ["coral", "indigo", "emerald", "amber"];

const renderCleanHeadingText = (text = "") => {
  if (!text.includes("&")) return text;
  const parts = text.split("&");
  return parts.map((part, idx) => (
    <React.Fragment key={`${text}-${idx}`}>
      {part}
      {idx < parts.length - 1 && <span className="head-amp">&amp;</span>}
    </React.Fragment>
  ));
};

const Pills = ({ data = DEFAULT_PILLS_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const pillItems = useMemo(() => sortByOrder(data.items), [data.items]);
  const iconSrc = resolveImage(data.icon);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--pills-p", "0");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const offset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, offset));
      el.style.setProperty("--pills-p", clamped.toFixed(4));
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`pills-inner ${inView ? "pills-inner--visible" : ""}`}
    >
      <div className="falling-pills">
        {pillItems.map((item, index) => {
          const lane = index % LANE_LEFTS.length;
          const wave = Math.floor(index / LANE_LEFTS.length);
          const leftPercent = LANE_LEFTS[lane];
          const durationSeconds = LANE_DURATIONS[lane];
          const delaySeconds = Number(
            (-((LANE_PHASE_RATIOS[lane] + wave * 0.5) * durationSeconds)).toFixed(2)
          );
          const swayDirection = (lane + wave) % 2 === 0 ? 1 : -1;
          const theme = item.theme || THEMES[index % THEMES.length];

          return (
            <span
              key={item.text}
              className={`falling-pill falling-pill--air falling-pill--${theme}`}
              style={{
                left: `${leftPercent}%`,
                animationDelay: `${delaySeconds}s`,
                animationDuration: `${durationSeconds}s`,
                "--pill-sway": `${swayDirection * 14}px`,
                "--pill-tilt": `${swayDirection * 4}deg`,
                "--mobile-delay": `${((index % 5) * 0.45).toFixed(2)}s`,
              }}
            >
              <span className="falling-pill-dot" aria-hidden="true" />
              {item.text}
            </span>
          );
        })}
      </div>

      <div className="header-wrap-2">
        {iconSrc && (
          <div className="pills-emoji-wrap">
            <img src={iconSrc} className="img-fluid pills-emoji" alt="" />
          </div>
        )}
        {data.subTitle && <h4 className="sub-main-1 pills-sub">{data.subTitle}</h4>}
        <h2 className="main-head">{renderCleanHeadingText(data.heading)}</h2>
      </div>
    </section>
  );
};

export default Pills;
