"use client";

import React from "react";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";

const ServiceCard = ({ image, title, subtitle, link }) => {
  return (
    <Link href={link} className="service-link">
      <div className="service-card">
        <img src={image} className="img-fluid" alt={title} />

        <div className="service-overlay"></div>

        <div className="service-content">
          <div className="service-text">
            <h4>{title}</h4>
            {subtitle && <p className="service-sub">{subtitle}</p>}
          </div>
          <span className="service-arrow">
            <HiArrowRight />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCard;
