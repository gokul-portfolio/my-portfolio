"use client";

import React, { useMemo } from "react";
import { Container } from "react-bootstrap";
import testimonialsContent from "../../content/testimonials.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const Testimonial = () => {
  const orderedTestimonials = useMemo(() => sortByOrder(testimonialsContent.items), []);
  const quoteIconSrc = resolveImage(testimonialsContent.quoteIcon);

  return (
    <section className="testimonial-inner">
      <Container fluid>
        <div className="header text-center mb-5">
          <h2 className="sub-title">{testimonialsContent.subTitle}</h2>
          <h3 className="main-title">{testimonialsContent.title}</h3>
        </div>

        <div className="testimonial-marquee">
          <div className="testimonial-track left">
            {[...orderedTestimonials, ...orderedTestimonials].map((item, index) => (
              <div className="testimonial-card" key={`top-${item.id}-${index}`}>
                <span className="quote">
                  <img src={quoteIconSrc} alt="" />
                </span>
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-user">
                  <h5>{item.name}</h5>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="testimonial-marquee mt-4">
          <div className="testimonial-track right">
            {[...orderedTestimonials, ...orderedTestimonials].map((item, index) => (
              <div className="testimonial-card" key={`bottom-${item.id}-${index}`}>
                <span className="quote">
                  <img src={quoteIconSrc} alt="" />
                </span>
                <p className="testimonial-text">{item.text}</p>
                <div className="testimonial-user">
                  <h5>{item.name}</h5>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Testimonial;
