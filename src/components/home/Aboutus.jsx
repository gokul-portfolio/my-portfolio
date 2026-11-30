"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";
import useClickSound from "../../hooks/useClickSound";

const DEFAULT_ABOUT_DATA =
  homeContent.sections.find((section) => section.type === "aboutPreview")?.data || {};

const renderCleanHeadingLine = (line) => {
  if (!line.includes("&")) return line;
  const parts = line.split("&");
  return parts.map((part, idx) => (
    <React.Fragment key={`${line}-${idx}`}>
      {part}
      {idx < parts.length - 1 && <span className="head-amp">&amp;</span>}
    </React.Fragment>
  ));
};

const Aboutus = ({ data = DEFAULT_ABOUT_DATA }) => {
  const sectionRef = useRef(null);
  const playClick = useClickSound();
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [deckPaused, setDeckPaused] = useState(false);
  const [countProgress, setCountProgress] = useState(() =>
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
      ? 1
      : 0
  );

  const progressBars = useMemo(() => sortByOrder(data.progressBars), [data.progressBars]);
  const highlights = useMemo(() => sortByOrder(data.highlights), [data.highlights]);
  const deckImages = useMemo(() => {
    const ordered = sortByOrder(data.images);
    if (ordered.length > 0) return ordered;
    if (data.image) {
      return [{ order: 1, src: data.image, alt: data.imageAlt || "About Gokulnath" }];
    }
    return [];
  }, [data.images, data.image, data.imageAlt]);
  const headingLines = data.headingLines || [];

  useEffect(() => {
    if (!inView || deckPaused || deckImages.length <= 1) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const timer = window.setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % deckImages.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [inView, deckPaused, deckImages.length]);

  const handleNextSlide = () => {
    if (deckImages.length <= 1) return;
    playClick();
    setActiveImageIdx((prev) => (prev + 1) % deckImages.length);
  };

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    let rafId = 0;
    if (!inView) {
      rafId = window.requestAnimationFrame(() => setCountProgress(0));
      return () => window.cancelAnimationFrame(rafId);
    }

    const duration = 1150;
    const startDelay = 240;
    const startTime = performance.now() + startDelay;

    const step = (now) => {
      if (now < startTime) {
        rafId = window.requestAnimationFrame(step);
        return;
      }
      const raw = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      setCountProgress(eased);
      if (raw < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--about-p", "0");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.22 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateScrollParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const centerOffset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, centerOffset));
      el.style.setProperty("--about-p", clamped.toFixed(4));
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollParallax);
      }
    };

    updateScrollParallax();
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
      className={`inner-aboutus ${inView ? "inner-aboutus--visible" : ""}`}
    >
      <Container fluid>
        <Row className="align-items-center g-4">
          <Col lg={7} md={7} sm={12}>
            <div className="aboutus-left aboutus-left-parallax">
              <h4 className="sub-main about-reveal about-reveal--sub">
                {data.subTitle}
              </h4>

              <h2 className="main-head about-reveal about-reveal--title">
                {headingLines.map((line, index) => (
                  <React.Fragment key={line}>
                    {renderCleanHeadingLine(line)}
                    {index < headingLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>

              <p className="about-desc about-reveal about-reveal--desc">
                {data.description}
              </p>

              {highlights.length > 0 && (
                <div className="about-exp-grid about-reveal about-reveal--exp">
                  {highlights.map((item) => (
                    <div className="about-exp-card" key={item.company}>
                      <div className="about-exp-top">
                        <strong>{item.company}</strong>
                        <span>{item.period}</span>
                      </div>
                      <p className="about-exp-role">{item.role}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* PROGRESS BARS */}
              <div className="about-progress about-reveal about-reveal--progress">
                {progressBars.map((bar) => (
                  <div className="progress-item" key={bar.label}>
                    <div className="progress-head">
                      <span>{bar.label}</span>
                      <span className={`percent ${bar.color}`}>
                        {Math.round(bar.percent * countProgress)}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <span
                        className={`progress-fill ${bar.color}`}
                        style={{ "--progress-target": `${bar.percent}%` }}
                      ></span>
                    </div>
                  </div>
                ))}
              </div>

              {data.cta && (
                <div className="about-cta-wrap about-reveal about-reveal--cta">
                  <Button to={data.cta.to} icon={<HiArrowRight />}>
                    {data.cta.label}
                  </Button>
                </div>
              )}
            </div>
          </Col>

          <Col lg={5} md={5} sm={12}>
            <div className="aboutus-right aboutus-right-parallax about-reveal about-reveal--visual">
              <div
                className="about-tilt-stage"
                onMouseEnter={() => setDeckPaused(true)}
                onMouseLeave={() => setDeckPaused(false)}
              >
                {deckImages.map((item, idx) => (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    className={`about-tilt-slide ${
                      idx === activeImageIdx ? "is-active" : ""
                    }`}
                    onClick={handleNextSlide}
                    aria-label={item.alt || `About showcase image ${idx + 1}`}
                  >
                    <img
                      src={resolveImage(item.src)}
                      className="img-fluid"
                      alt={item.alt || data.imageAlt || "About Gokulnath"}
                    />
                  </button>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Aboutus;
