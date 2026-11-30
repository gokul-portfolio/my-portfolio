"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import Counter from "../common/Counter";
import { useEnquiry } from "../../context/enquiryContext";
import servicesContent from "../../content/services.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const ServiceTop = () => {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);
  const { openEnquiryModal } = useEnquiry();

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const hero = servicesContent.hero;
  const counters = useMemo(() => sortByOrder(hero.counters), [hero.counters]);
  const marqueeItems = useMemo(() => sortByOrder(hero.marqueeItems), [hero.marqueeItems]);
  const imageSrc = resolveImage(hero.image);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--service-hero-p", "0");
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
      { threshold: 0.1 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const offset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, offset));
      el.style.setProperty("--service-hero-p", clamped.toFixed(4));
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

  const handleVisualMove = (event) => {
    const el = visualRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-y", `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty("--tilt-x", `${(-y * 12).toFixed(2)}deg`);
  };

  const handleVisualLeave = () => {
    const el = visualRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section
      ref={sectionRef}
      className={`service-parent ${inView ? "service-parent--visible" : ""}`}
    >
      <Container fluid>
        {/* Header */}
        <div className="header-wrap-3 text-center service-hero-reveal service-hero-reveal--head">
          <h4 className="bg-header">{hero.bgHeader}</h4>
          <h2 className="main-head">{hero.heading}</h2>
        </div>

        <div className="service-hero-grid">
          {/* Counters */}
          <div className="service-hero-counters service-hero-reveal service-hero-reveal--left">
            {counters.map((counter, index) => (
              <div
                key={counter.label}
                className={index === 0 ? "parent-overlay-box-3" : "parent-overlay-box-4"}
              >
                <h4 className="service-counter">
                  {inView ? (
                    <Counter end={counter.end} suffix={counter.suffix} duration={1400} />
                  ) : (
                    `0${counter.suffix}`
                  )}
                </h4>
                <p className="service-counter-para">{counter.label}</p>
              </div>
            ))}
          </div>

          {/* Center Image with 3D Pointer Tilt */}
          <div className="parent-wrap service-hero-reveal service-hero-reveal--center">
            <div
              ref={visualRef}
              className="parent-overlay-box-1 service-visual-tilt"
              onMouseMove={handleVisualMove}
              onMouseLeave={handleVisualLeave}
            >
              <div className="service-visual-glow" aria-hidden="true" />
              <img
                src={imageSrc}
                className="img-fluid"
                alt={hero.imageAlt || "Service Visual"}
              />
            </div>
          </div>

          {/* Right Content + CTAs */}
          <div className="parent-overlay-box-2 service-hero-reveal service-hero-reveal--right">
            <h4>{hero.strategyTitle}</h4>
            <p>{hero.strategyDescription}</p>

            {(hero.primaryCta || hero.secondaryCta) && (
              <div className="service-hero-actions">
                {hero.primaryCta && (
                  <Button
                    onClick={() => openEnquiryModal("services-hero")}
                    icon={<HiArrowRight />}
                  >
                    {hero.primaryCta.label}
                  </Button>
                )}
                {hero.secondaryCta && (
                  <Button
                    to={hero.secondaryCta.to}
                    className="about-secondary-btn"
                    icon={<HiArrowRight />}
                  >
                    {hero.secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Full-Bleed Seamless 2-Pass Skewed Marquee */}
      <div className="wraper">
        <div className="parent-marquee">
          <div className="marquee-track">
            {[0, 1].map((pass) => (
              <div
                className="service-marquee-pass"
                key={`svc-marquee-${pass}`}
                aria-hidden={pass === 1 || undefined}
              >
                {marqueeItems.map((item) => (
                  <React.Fragment key={`${pass}-${item.order}`}>
                    <span>{item.text}</span>
                    <span className="weapper-plux">+</span>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceTop;
