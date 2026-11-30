"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_WHY_DATA =
  homeContent.sections.find((section) => section.type === "whyChoose")?.data || {};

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

const WhyChoose = ({ data = DEFAULT_WHY_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const points = useMemo(() => sortByOrder(data.points), [data.points]);
  const imageSrc = resolveImage(data.image);
  const tickSrc = resolveImage(data.tickIcon);
  const headingLines = data.headingLines || [];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--why-p", "0");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.16 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const offset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, offset));
      el.style.setProperty("--why-p", clamped.toFixed(4));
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
      className={`inner-why-us ${inView ? "inner-why-us--visible" : ""}`}
    >
      <Container fluid>
        <div className="header-wrap mb-4 why-reveal why-reveal--header">
          <div className="header-wrap-3">
            <h2 className="bg-header">{data.bgHeader}</h2>
          </div>

          <h4 className="sub-main-1">{data.subTitle}</h4>
        </div>

        <Row className="align-items-center g-4">
          <Col lg={5} md={5} className="mb-3 order-2 order-md-1 mb-lg-0">
            <div className="why-left why-left-parallax why-reveal why-reveal--visual">
              <img
                src={imageSrc}
                className="img-fluid"
                alt={data.imageAlt || "Why Choose Me"}
              />
            </div>
          </Col>

          <Col lg={7} md={7} className="order-1 order-md-2">
            <div className="why-right why-right-parallax">
              <h2 className="main-head why-reveal why-reveal--title">
                {headingLines.map((line, index) => (
                  <React.Fragment key={line}>
                    {renderCleanHeadingLine(line)}
                    {index < headingLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>

              <p className="why-desc why-reveal why-reveal--desc">
                {data.description}
              </p>

              {/* FEATURES LIST */}
              <div className="why-points">
                {points.map((point, idx) => (
                  <div
                    className="why-point why-reveal why-reveal--point"
                    style={{ "--item-idx": idx }}
                    key={point.text}
                  >
                    <img src={tickSrc} className="img-fluid" alt="" />
                    <span>{point.text}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              {data.cta && (
                <div className="why-btn why-reveal why-reveal--cta">
                  <Button to={data.cta.to} icon={<HiArrowRight />}>
                    {data.cta.label}
                  </Button>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default WhyChoose;
