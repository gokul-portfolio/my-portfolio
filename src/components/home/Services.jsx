"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import ServiceCard from "../common/ServiceCard";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_SERVICES_DATA =
  homeContent.sections.find((section) => section.type === "servicesPreview")?.data || {};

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

const Services = ({ data = DEFAULT_SERVICES_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const cards = useMemo(() => sortByOrder(data.cards), [data.cards]);
  const headingLines = data.headingLines || [];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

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
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`services-inner ${inView ? "services-inner--visible" : ""}`}
    >
      <Container fluid>
        <div className="header-wrap-1">
          <Row className="align-items-center g-3">
            <Col lg={8} md={8}>
              <h4 className="sub-main services-reveal services-reveal--sub">
                {data.subTitle}
              </h4>
              <h2 className="main-head services-reveal services-reveal--title">
                {headingLines.map((line, index) => (
                  <React.Fragment key={line}>
                    {renderCleanHeadingLine(line)}
                    {index < headingLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
            </Col>

            <Col
              lg={4}
              md={4}
              className="d-flex justify-content-md-end justify-content-start"
            >
              {data.cta && (
                <div className="services-reveal services-reveal--cta">
                  <Button to={data.cta.to} icon={<HiArrowRight />}>
                    {data.cta.label}
                  </Button>
                </div>
              )}
            </Col>
          </Row>
        </div>

        <div className="service-sec services-reveal services-reveal--track">
          <div className="service-track">
            <div className="service-group">
              {cards.map((item, index) => (
                <ServiceCard
                  key={`a-${item.title}-${index}`}
                  title={item.title}
                  subtitle={item.subtitle}
                  image={resolveImage(item.image)}
                  link={item.link}
                />
              ))}
            </div>

            <div className="service-group" aria-hidden="true">
              {cards.map((item, index) => (
                <ServiceCard
                  key={`b-${item.title}-${index}`}
                  title={item.title}
                  subtitle={item.subtitle}
                  image={resolveImage(item.image)}
                  link={item.link}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Services;
