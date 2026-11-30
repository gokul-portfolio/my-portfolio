"use client";

import React from "react";
import { Container } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import galleryContent from "../../content/gallery.json";
import { resolveImage } from "../../utils/assetResolver";

const GalleryHead = () => {
  const head = galleryContent.head;
  const imageSrc = resolveImage(head.image);

  return (
    <div className="inner-gallery-main">
      <Container fluid>
        <div className="header-wrap-3 text-center mb-3 mb-lg-5">
          <h4 className="bg-header">{head.bgHeader}</h4>
          <h2 className="main-head">{head.heading}</h2>
        </div>

        <div className="gallery-header">
          <p>{head.description}</p>

          {head.cta && (
            <Button to={head.cta.to} icon={<HiArrowRight />}>
              {head.cta.label}
            </Button>
          )}
        </div>
      </Container>

      {/* Image Section */}
      <div className="gallery-main-img">
        <img
          src={imageSrc}
          className="img-fluid"
          alt={head.imageAlt || "Gallery Showcase"}
        />
      </div>
    </div>
  );
};

export default GalleryHead;
