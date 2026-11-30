"use client";

import React, { useMemo } from "react";
import { Container } from "react-bootstrap";
import Counter from "../common/Counter";
import servicesContent from "../../content/services.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const ServiceTop = () => {
  const hero = servicesContent.hero;
  const counters = useMemo(() => sortByOrder(hero.counters), [hero.counters]);
  const marqueeItems = useMemo(() => sortByOrder(hero.marqueeItems), [hero.marqueeItems]);
  const imageSrc = resolveImage(hero.image);

  return (
    <section className="service-parent">
      <Container fluid>
        {/* Header */}
        <div className="header-wrap-3 text-center mb-3 mb-lg-5">
          <h4 className="bg-header">{hero.bgHeader}</h4>
          <h2 className="main-head">{hero.heading}</h2>
        </div>

        <div className="service-hero-grid">
          {/* Counters */}
          <div className="service-hero-counters">
            {counters.map((counter, index) => (
              <div
                key={counter.label}
                className={index === 0 ? "parent-overlay-box-3" : "parent-overlay-box-4"}
              >
                <h4 className="service-counter">
                  <Counter end={counter.end} suffix={counter.suffix} />
                </h4>
                <p className="service-counter-para">{counter.label}</p>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="parent-wrap">
            <div className="parent-overlay-box-1">
              <img
                src={imageSrc}
                className="img-fluid"
                alt={hero.imageAlt || "Service Visual"}
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="parent-overlay-box-2">
            <h4>{hero.strategyTitle}</h4>
            <p>{hero.strategyDescription}</p>
          </div>
        </div>

        {/* Marquee */}
        <div className="wraper">
          <div className="parent-marquee">
            <div className="marquee-track">
              {marqueeItems.map((item, index) => (
                <React.Fragment key={item.order}>
                  <span>{item.text}</span>
                  {index < marqueeItems.length - 1 && (
                    <span className="weapper-plux">+</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServiceTop;
