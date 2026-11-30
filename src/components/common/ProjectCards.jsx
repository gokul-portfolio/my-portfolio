"use client";

import React from "react";
import { Col } from "react-bootstrap";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";

const ProjectCards = ({
  title,
  link,
  image,
  category,
  description,
  tech = [],
  index = 0,
}) => {
  const detailPath = `/projectdetail/${link}`;
  const orderBadge = String(index + 1).padStart(2, "0");

  return (
    <Col
      lg={6}
      md={6}
      sm={12}
      className="d-flex project-reveal"
      style={{ "--proj-idx": index % 2 }}
    >
      <article className="project-card w-100">
        <Link
          href={detailPath}
          className="project-img"
          aria-label={`View ${title} case study`}
        >
          <img src={image} className="img-fluid" alt={title} loading="lazy" />
          <span className="project-index-badge">{orderBadge}</span>
          <span className="project-hover-pill" aria-hidden="true">
            <span>View Case Study</span>
            <HiArrowUpRight />
          </span>
        </Link>

        <div className="project-content">
          {category && (
            <div className="project-meta-row">
              <span className="project-category">{category}</span>
            </div>
          )}

          <h3>
            <Link href={detailPath} className="project-title-link">
              <span>{title}</span>
              <HiArrowUpRight className="project-title-arrow" aria-hidden="true" />
            </Link>
          </h3>

          {description && <p className="project-summary">{description}</p>}

          <div className="tag-wrap">
            {tech.slice(0, 5).map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </article>
    </Col>
  );
};

export default ProjectCards;
