"use client";

import React, { useMemo } from "react";
import { Row, Col } from "react-bootstrap";
import postersContent from "../../content/posters.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const ProjectGalleryCard = ({ category, page = 1, limit = 6 }) => {
  const orderedPosters = useMemo(() => sortByOrder(postersContent.items), []);

  const filteredPosters = category
    ? orderedPosters.filter((item) => item.category === category)
    : orderedPosters;

  const startIndex = (page - 1) * limit;
  const paginatedPosters = filteredPosters.slice(startIndex, startIndex + limit);

  return (
    <Row className="g-4 justify-content-center">
      {paginatedPosters.length === 0 && (
        <Col xs={12} className="text-center py-5">
          <h5 className="text-muted">{postersContent.emptyMessage}</h5>
        </Col>
      )}

      {paginatedPosters.map((item) => (
        <Col lg={4} md={6} sm={12} key={item.id}>
          <div className="poster-gallery-card">
            <div className="poster-img">
              <img
                src={resolveImage(item.image)}
                alt={item.name}
                className="img-fluid"
              />
            </div>

            <div className="poster-content">
              <h6>{item.name}</h6>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default ProjectGalleryCard;
