"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  BsAward,
  BsEmojiSmile,
  BsCheck2Circle,
  BsPeopleFill,
} from "react-icons/bs";
import Counter from "../common/Counter";
import aboutContent from "../../content/about.json";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_STATS_DATA =
  aboutContent.sections.find((section) => section.type === "aboutStats")?.data || {};

const STAT_ICONS = {
  BsAward: <BsAward />,
  BsEmojiSmile: <BsEmojiSmile />,
  BsCheck2Circle: <BsCheck2Circle />,
  BsPeopleFill: <BsPeopleFill />,
};

const renderStatValue = (stat, inView) => {
  if (inView && typeof stat.numericValue === "number") {
    return (
      <Counter
        end={stat.numericValue}
        suffix={stat.suffix || ""}
        duration={1500}
      />
    );
  }
  return stat.value;
};

const WhyChoose = ({ data = DEFAULT_STATS_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const stats = useMemo(() => sortByOrder(data.stats), [data.stats]);
  const leftStats = stats.filter((item) => item.variant !== "highlight");
  const highlightStat = stats.find((item) => item.variant === "highlight");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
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
      { threshold: 0.16 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const handleCardMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      className={`inner-why-choose py-5 ${inView ? "inner-why-choose--visible" : ""}`}
    >
      <Container fluid>
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-5 why-stats-reveal why-stats-reveal--head">
          <h4 className="bg-header">{data.bgHeader}</h4>
          <h2 className="main-head">{data.heading}</h2>
        </div>

        {/* Grid */}
        <div className="why-inner-grid">
          <Row className="g-3 align-items-stretch">
            {/* Left Side */}
            <Col lg={6} md={6}>
              <Row className="g-3 h-100">
                {leftStats.map((stat, idx) => (
                  <Col xs={stat.variant === "wide" ? 12 : 6} key={stat.label}>
                    <div
                      className={`why-card why-stats-reveal ${stat.variant === "wide" ? "wide " : ""}h-100`}
                      style={{ "--stat-idx": idx }}
                      onMouseMove={handleCardMove}
                    >
                      <span className="why-card-spotlight" aria-hidden="true" />
                      <div className="icon">{STAT_ICONS[stat.icon]}</div>
                      <h3 className="why-stat-num">{renderStatValue(stat, inView)}</h3>
                      <p>{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>

            {/* Right Highlight */}
            {highlightStat && (
              <Col lg={6} md={6}>
                <div
                  className="why-card highlight why-stats-reveal h-100"
                  style={{ "--stat-idx": leftStats.length }}
                  onMouseMove={handleCardMove}
                >
                  <span className="why-card-spotlight" aria-hidden="true" />
                  <div className="icon">{STAT_ICONS[highlightStat.icon]}</div>
                  <h3 className="why-stat-num">{renderStatValue(highlightStat, inView)}</h3>
                  <p>{highlightStat.label}</p>
                </div>
              </Col>
            )}
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default WhyChoose;
