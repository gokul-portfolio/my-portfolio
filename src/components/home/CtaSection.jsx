"use client";

import React, { useEffect, useRef, useState } from "react";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";

const DEFAULT_CTA_DATA =
  homeContent.sections.find((section) => section.type === "cta")?.data || {};

const CtaSection = ({ data = DEFAULT_CTA_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );
  const imageSrc = resolveImage(data.image);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--cta-p", "0");
      el.style.setProperty("--cta-enter", "1");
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
      const enter = Math.max(0, Math.min(1, (viewportH - rect.top) / (viewportH * 0.58)));
      el.style.setProperty("--cta-p", clamped.toFixed(4));
      el.style.setProperty("--cta-enter", enter.toFixed(4));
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
      className={`cta-inner-1 ${inView ? "cta-inner-1--visible" : ""}`}
    >
      <div className="cta-overlay-1">
        <div className="cta-parallax-img cta-reveal cta-reveal--visual">
          <img src={imageSrc} alt="Team ready to build your website" />
        </div>
      </div>

      <div className="cta-overlay-content-1">
        <div className="cta-content-flow cta-parallax-card">
          <h2 className="main-head cta-reveal cta-reveal--title">
            {data.headingPrefix}{" "}
            <span className="cta-highlight">{data.headingHighlight}</span>
            {data.headingSuffix && (
              <span className="cta-question-mark" aria-hidden="true">
                {data.headingSuffix}
              </span>
            )}
          </h2>

          <p className="cta-reveal cta-reveal--desc">{data.description}</p>

          {data.cta && (
            <div className="cta-btn-wrap cta-reveal cta-reveal--btn">
              <Button
                href={data.cta.href}
                to={data.cta.to}
                icon={<HiArrowRight />}
              >
                {data.cta.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
