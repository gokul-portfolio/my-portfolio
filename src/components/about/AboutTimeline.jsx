"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import aboutContent from "../../content/about.json";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_TIMELINE_DATA =
  aboutContent.sections.find((section) => section.type === "aboutTimeline")?.data || {};

const AboutTimeline = ({ data = DEFAULT_TIMELINE_DATA }) => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const milestones = useMemo(
    () => sortByOrder(data.milestones),
    [data.milestones]
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !trackEl) return undefined;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      trackEl.style.setProperty("--timeline-fill", "1");
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(sectionEl);

    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const rect = trackEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const start = viewportH * 0.78;
      const total = Math.max(rect.height, 1);
      const raw = (start - rect.top) / total;
      const progress = Math.max(0, Math.min(1, raw));
      trackEl.style.setProperty("--timeline-fill", progress.toFixed(4));
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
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

  if (milestones.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={`about-timeline-sec ${inView ? "about-timeline-sec--visible" : ""}`}
    >
      <Container fluid>
        <div className="about-timeline-header text-center">
          <h4 className="bg-header">{data.bgHeader}</h4>
          {data.subTitle && <p className="about-timeline-sub">{data.subTitle}</p>}
          <h2 className="main-head">{data.heading}</h2>
        </div>

        <div ref={trackRef} className="about-timeline-track">
          <div className="about-timeline-rail" aria-hidden="true">
            <span className="about-timeline-rail-fill" />
          </div>

          <div className="about-timeline-list">
            {milestones.map((item, idx) => {
              const sideClass =
                idx % 2 === 0
                  ? "about-timeline-card--left"
                  : "about-timeline-card--right";
              const stepNum = String(idx + 1).padStart(2, "0");

              return (
                <article
                  className={`about-timeline-card ${sideClass}`}
                  style={{ "--item-idx": idx }}
                  key={`${item.title}-${item.order}`}
                >
                  <span className="about-timeline-dot" aria-hidden="true">
                    <span className="about-timeline-dot-core" />
                  </span>
                  <span className="about-timeline-connector" aria-hidden="true" />

                  <div className="about-timeline-card-inner">
                    <div className="about-timeline-top-bar" aria-hidden="true" />

                    <div className="about-timeline-meta">
                      <span className="about-timeline-period">
                        <span className="about-timeline-step">{stepNum}</span>
                        {item.period}
                      </span>
                      {item.badge && (
                        <span className="about-timeline-badge">{item.badge}</span>
                      )}
                    </div>

                    <h3>{item.title}</h3>
                    <h4>{item.org}</h4>
                    <p>{item.summary}</p>

                    {item.tags?.length > 0 && (
                      <div className="about-timeline-tags">
                        {item.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutTimeline;
