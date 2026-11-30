"use client";

import React, { useMemo } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  BsAward,
  BsEmojiSmile,
  BsCheck2Circle,
  BsPeopleFill,
} from "react-icons/bs";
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

const WhyChoose = ({ data = DEFAULT_STATS_DATA }) => {
  const stats = useMemo(() => sortByOrder(data.stats), [data.stats]);
  const leftStats = stats.filter((item) => item.variant !== "highlight");
  const highlightStat = stats.find((item) => item.variant === "highlight");

  return (
    <section className="inner-why-choose py-5">
      <Container fluid>
        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-5">
          <h4 className="bg-header">{data.bgHeader}</h4>
          <h2 className="main-head">{data.heading}</h2>
        </div>

        {/* Grid */}
        <div className="why-inner-grid">
          <Row className="g-3 align-items-stretch">
            {/* Left Side */}
            <Col lg={6} md={6}>
              <Row className="g-3 h-100">
                {leftStats.map((stat) => (
                  <Col xs={stat.variant === "wide" ? 12 : 6} key={stat.label}>
                    <div
                      className={`why-card ${stat.variant === "wide" ? "wide " : ""}h-100`}
                    >
                      <div className="icon">{STAT_ICONS[stat.icon]}</div>
                      <h3>{stat.value}</h3>
                      <p>{stat.label}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>

            {/* Right Highlight */}
            {highlightStat && (
              <Col lg={6} md={6}>
                <div className="why-card highlight h-100">
                  <div className="icon">{STAT_ICONS[highlightStat.icon]}</div>
                  <h3>{highlightStat.value}</h3>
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
