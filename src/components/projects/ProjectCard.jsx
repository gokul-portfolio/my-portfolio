"use client";

import React, { useMemo } from "react";
import { Col, Row } from "react-bootstrap";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import projectsContent from "../../content/projects.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const ProjectCards = ({ category, page = 1, limit = 6 }) => {
  const orderedProjects = useMemo(() => sortByOrder(projectsContent.items), []);

  const filteredProjects = category
    ? orderedProjects.filter((project) => project.category === category)
    : orderedProjects;

  const startIndex = (page - 1) * limit;
  const paginatedProjects = filteredProjects.slice(startIndex, startIndex + limit);

  return (
    <Row className="g-4 justify-content-center align-items-center">
      {paginatedProjects.length === 0 && (
        <Col xs={12} className="text-center py-5">
          <h5 className="text-muted">No projects found</h5>
        </Col>
      )}

      {paginatedProjects.map((project) => (
        <Col lg={6} md={6} sm={12} key={project.id}>
          <div className="project-show-card">
            <div className="project-show-img">
              <img
                src={resolveImage(project.thumbnail)}
                className="img-fluid"
                alt={project.title}
              />

              <div className="project-overlay-content">
                <h2>{project.title}</h2>
                <p>{project.description}</p>

                <Link
                  href={`/projectdetail/${project.slug}`}
                  className="project-link"
                >
                  View Project <HiArrowUpRight />
                </Link>
              </div>

              {project.tag && (
                <div className="project-main-tag">
                  <h5>{project.tag}</h5>
                </div>
              )}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default ProjectCards;
