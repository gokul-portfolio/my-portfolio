"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Accordion } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import { useEnquiry } from "../../context/enquiryContext";
import useClickSound from "../../hooks/useClickSound";
import servicesContent from "../../content/services.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const Services = () => {
  const sectionRef = useRef(null);
  const { openEnquiryModal } = useEnquiry();
  const playClickSound = useClickSound();

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const servicesData = useMemo(() => sortByOrder(servicesContent.items), []);
  const header = servicesContent.accordion;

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
      { threshold: 0.1 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`service-accordian-inner ${inView ? "service-accordian-inner--visible" : ""}`}
    >
      <Container fluid>
        <div className="header-wrap mb-4 service-acc-header">
          <div className="header-wrap-3">
            <h2 className="bg-header">{header.bgHeader}</h2>
          </div>
          <h4 className="sub-main-1">{header.subTitle}</h4>
        </div>

        <div className="service-accordion mx-auto">
          <Accordion
            defaultActiveKey={header.defaultActiveKey || "01"}
            flush
            onSelect={playClickSound}
          >
            {servicesData.map((item, idx) => (
              <Accordion.Item
                eventKey={item.id}
                key={item.id}
                className="service-acc-reveal"
                style={{ "--svc-idx": idx }}
              >
                <Accordion.Header>
                  <span className="service-acc-num me-3">{item.id}</span>
                  <span className="service-acc-title">{item.title}</span>
                </Accordion.Header>
                <Accordion.Body>
                  <div className="service-accordian-wrap">
                    <div className="service-content2">
                      <div className="service-body-inner">
                        <p className="service-body-desc">{item.description}</p>

                        {item.tags?.length > 0 && (
                          <div className="service-body-tags">
                            {item.tags.map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                        )}

                        <div className="service-body-cta">
                          <Button
                            onClick={() => openEnquiryModal(`service-${item.title}`)}
                            icon={<HiArrowRight />}
                          >
                            Request Quote
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="service-inside-img">
                      <img
                        src={resolveImage(item.image)}
                        className="img-fluid"
                        alt={item.title}
                      />
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
};

export default Services;
