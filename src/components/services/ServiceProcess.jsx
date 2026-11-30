"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import { useEnquiry } from "../../context/enquiryContext";
import servicesContent from "../../content/services.json";
import { sortByOrder } from "../../utils/contentHelpers";

const ServiceProcess = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const { openEnquiryModal } = useEnquiry();

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const processData = servicesContent.process || {};
  const steps = useMemo(() => sortByOrder(processData.steps), [processData.steps]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const gridEl = gridRef.current;
    if (!sectionEl || !gridEl) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      gridEl.style.setProperty("--process-fill", "1");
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
      const rect = gridEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const raw = (viewportH * 0.85 - rect.top) / Math.max(rect.height * 0.9, 1);
      const progress = Math.max(0, Math.min(1, raw));
      gridEl.style.setProperty("--process-fill", progress.toFixed(4));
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

  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  if (steps.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={`service-process-sec ${inView ? "service-process-sec--visible" : ""}`}
    >
      <Container fluid>
        <div className="service-process-header text-center">
          <h4 className="bg-header">{processData.bgHeader}</h4>
          {processData.subTitle && (
            <p className="service-process-sub">{processData.subTitle}</p>
          )}
          <h2 className="main-head">{processData.heading}</h2>
        </div>

        <div ref={gridRef} className="service-process-grid-wrap">
          <div className="service-process-rail" aria-hidden="true">
            <span className="service-process-rail-fill" />
          </div>

          <Row className="g-4">
            {steps.map((item, idx) => (
              <Col lg={3} md={6} sm={12} key={item.step}>
                <article
                  className="service-process-card h-100"
                  style={{ "--step-idx": idx }}
                  onMouseMove={handleCardMove}
                >
                  <span className="service-process-spotlight" aria-hidden="true" />
                  <div className="service-process-top">
                    <span className="service-process-num">{item.step}</span>
                    {item.tag && (
                      <span className="service-process-tag">{item.tag}</span>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Col>
            ))}
          </Row>
        </div>

        {processData.cta && (
          <div className="service-process-cta">
            <div className="service-process-cta-text">
              <h3>{processData.cta.title}</h3>
              <p>{processData.cta.subtitle}</p>
            </div>
            <Button
              onClick={() => openEnquiryModal("services-process-cta")}
              icon={<HiArrowRight />}
            >
              {processData.cta.buttonLabel}
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ServiceProcess;
