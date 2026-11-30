"use client";

import React, { useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import Typewriter from "../common/Typewriter";
import { useEnquiry } from "../../context/enquiryContext";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import useClickSound from "../../hooks/useClickSound";

const DEFAULT_BANNER_DATA =
  homeContent.sections.find((section) => section.type === "banner")?.data || {};

const OrbitRingSvg = ({ variant }) => {
  const isBack = variant === "back";
  const gradId = `orbitGrad-${variant}`;
  const runnerGradId = `orbitRunnerGrad-${variant}`;
  const glowId = `orbitGlow-${variant}`;
  const arcPath = isBack
    ? "M 55 200 A 245 92 0 0 1 545 200"
    : "M 545 200 A 245 92 0 0 1 55 200";

  return (
    <svg
      className={`banner-orbit banner-orbit--${variant}`}
      viewBox="0 0 600 400"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="55"
          y1="260"
          x2="545"
          y2="140"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ff2e63" />
          <stop offset="35%" stopColor="#ff3838" />
          <stop offset="68%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#00a8ff" />
        </linearGradient>
        <linearGradient
          id={runnerGradId}
          x1="55"
          y1="200"
          x2="545"
          y2="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ff5f87" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#38d4ff" />
        </linearGradient>
        <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="rotate(-22 300 200)">
        <path
          className="banner-orbit-glow"
          d={arcPath}
          stroke={`url(#${gradId})`}
          strokeWidth="9"
          strokeLinecap="round"
          pathLength="100"
          filter={`url(#${glowId})`}
        />
        <path
          className="banner-orbit-core"
          d={arcPath}
          stroke={`url(#${gradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          pathLength="100"
        />

        {/* Continuous 360deg revolving energy streaks passing behind & in front */}
        <g className="banner-orbit-runners">
          <path
            className="banner-orbit-runner banner-orbit-runner--primary"
            d={arcPath}
            stroke={`url(#${runnerGradId})`}
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            filter={`url(#${glowId})`}
          />
          <path
            className="banner-orbit-runner banner-orbit-runner--spark"
            d={arcPath}
            stroke="#ffffff"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength="100"
            filter={`url(#${glowId})`}
          />
          <path
            className="banner-orbit-runner banner-orbit-runner--secondary"
            d={arcPath}
            stroke={`url(#${gradId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            pathLength="100"
            filter={`url(#${glowId})`}
          />
        </g>
      </g>
    </svg>
  );
};

const GlassCube = ({ className }) => (
  <div className={`orbit-cube ${className}`}>
    <div className="orbit-cube-inner">
      <span className="cube-face cube-face--front" />
      <span className="cube-face cube-face--back" />
      <span className="cube-face cube-face--right" />
      <span className="cube-face cube-face--left" />
      <span className="cube-face cube-face--top" />
      <span className="cube-face cube-face--bottom" />
    </div>
  </div>
);

const HomeBanner = ({ data = DEFAULT_BANNER_DATA, ready = true }) => {
  const bannerRef = useRef(null);
  const playClick = useClickSound();
  const portraitSrc = resolveImage(data.portraitImage);
  const arrowSrc = resolveImage(data.arrowImage);

  const handleArrowClick = () => {
    playClick();
    const aboutSection = document.querySelector(".inner-aboutus");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--scroll-p", "0");
      return;
    }

    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const travel = Math.max(el.offsetHeight * 0.9, 520);
      const progress = Math.min(Math.max(window.scrollY / travel, 0), 1);
      el.style.setProperty("--scroll-p", progress.toFixed(4));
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
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      ref={bannerRef}
      className={`home-banner ${ready ? "home-banner--ready" : ""}`}
    >
      <div className="banner-overlay"></div>

      <Container fluid>
        <div className="banner-hero-grid">
          {/* LEFT: Headline + Arrow */}
          <div className="banner-content-left">
            <div className="banner-scroll-left">
              <span className="banner-subtitle banner-anim banner-anim--sub">
                {ready ? (
                  <Typewriter
                    text={data.subtitle}
                    speed={110}
                    delay={5500}
                    loop={true}
                  />
                ) : (
                  data.subtitle
                )}
              </span>

              <h1 className="banner-title banner-anim banner-anim--title">
                {data.title}
              </h1>

              <h1 className="banner-title-outline banner-anim banner-anim--role">
                {data.role}
              </h1>

              {arrowSrc && (
                <button
                  type="button"
                  className="banner-overlay-1 banner-anim banner-anim--arrow"
                  onClick={handleArrowClick}
                  aria-label="Scroll to About Me section"
                >
                  <img src={arrowSrc} className="img-fluid" alt="" />
                </button>
              )}
            </div>
          </div>

          {/* CENTER: Portrait + 3D Neon Orbit + 3D Glass Cubes */}
          <div className="home-banner-overlay">
            <div className="banner-scroll-center">
              <div className="orbit-cubes" aria-hidden="true">
                <GlassCube className="cube-1" />
                <GlassCube className="cube-2" />
                <GlassCube className="cube-3" />
              </div>

              <OrbitRingSvg variant="back" />
              <img
                src={portraitSrc}
                className="img-fluid banner-portrait-img"
                alt={data.portraitAlt || data.title}
              />
              <OrbitRingSvg variant="front" />
            </div>
          </div>

          {/* RIGHT: Bio + CTA */}
          <div className="banner-content-right">
            <div className="banner-scroll-right">
              <p className="banner-anim banner-anim--bio">{data.summary}</p>

              {data.cta && (
                <div className="banner-anim banner-anim--cta">
                  <Button to={data.cta.to} icon={<HiArrowRight />}>
                    {data.cta.label}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeBanner;
