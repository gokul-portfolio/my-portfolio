"use client";

import React, { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import projectsContent from "../../content/projects.json";
import { resolveImage } from "../../utils/assetResolver";

const ProjectGallery = ({ images = [], title = "Project" }) => {
  const [show, setShow] = useState(false);
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) return null;

  const resolvedImages = images.map((img) => resolveImage(img)).filter(Boolean);
  if (resolvedImages.length === 0) return null;

  const openModal = (index) => {
    setCurrent(index);
    setShow(true);
  };

  const closeModal = () => setShow(false);

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % resolvedImages.length);
  };

  const prevImage = () => {
    setCurrent((prev) => (prev - 1 + resolvedImages.length) % resolvedImages.length);
  };

  return (
    <div className="project-gallery-inner">
      <Container fluid>
        {/* HEADER */}
        <div className="header-wrap-3 text-center mb-3 mb-lg-5">
          <h4 className="bg-header">{projectsContent.detail.galleryHeading}</h4>
        </div>

        {/* GALLERY */}
        <Row className="g-4">
          {resolvedImages.map((imgSrc, index) => (
            <Col lg={4} md={6} sm={12} key={index}>
              <div
                className="gallery-project-item"
                onClick={() => openModal(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openModal(index);
                  }
                }}
              >
                <img
                  src={imgSrc}
                  className="img-fluid"
                  alt={`${title} screen ${index + 1}`}
                />
                <div className="gallery-content">
                  <h6>{title}</h6>
                  <span>{projectsContent.detail.galleryActionLabel}</span>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        {/* FANCY POPUP */}
        <Modal
          show={show}
          onHide={closeModal}
          centered
          size="xl"
          className="gallery-fancy-modal"
        >
          <Modal.Body className="gallery-modal-body">
            <button
              type="button"
              className="close-btn"
              onClick={closeModal}
              aria-label="Close preview"
            >
              <FaTimes />
            </button>

            {resolvedImages.length > 1 && (
              <button
                type="button"
                className="nav-btn prev"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
            )}

            <div className="popup-image-wrap">
              <img
                src={resolvedImages[current]}
                alt={`${title} preview ${current + 1}`}
              />
            </div>

            {resolvedImages.length > 1 && (
              <button
                type="button"
                className="nav-btn next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            )}
          </Modal.Body>
        </Modal>
      </Container>
    </div>
  );
};

export default ProjectGallery;
