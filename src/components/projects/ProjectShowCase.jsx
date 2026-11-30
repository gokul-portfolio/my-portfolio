"use client";

import React, { useMemo, useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import ProjectCards from "./ProjectCard";
import ProjectGalleryCard from "./ProjectGalleryCard";
import projectsContent from "../../content/projects.json";
import postersContent from "../../content/posters.json";
import { sortByOrder } from "../../utils/contentHelpers";

const ProjectShowCase = () => {
  const config = projectsContent.showcase;
  const itemsPerPage = config.itemsPerPage || 6;

  const tabs = useMemo(() => sortByOrder(config.tabs), [config.tabs]);
  const orderedProjects = useMemo(() => sortByOrder(projectsContent.items), []);
  const orderedPosters = useMemo(() => sortByOrder(postersContent.items), []);

  const [activeTab, setActiveTab] = useState(() => tabs[0]?.key || "page1");
  const [currentPage, setCurrentPage] = useState(1);

  const currentTabConfig = useMemo(
    () => tabs.find((tab) => tab.key === activeTab) || tabs[0],
    [activeTab, tabs]
  );

  const totalItems = useMemo(() => {
    if (!currentTabConfig) return 0;
    if (currentTabConfig.type === "poster") {
      return orderedPosters.filter(
        (item) => item.category === currentTabConfig.category
      ).length;
    }
    return orderedProjects.filter(
      (item) => item.category === currentTabConfig.category
    ).length;
  }, [currentTabConfig, orderedPosters, orderedProjects]);

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const headingLines = config.headingLines || [];

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    setCurrentPage(1);
  };

  return (
    <div className="project-show-inner">
      <Container fluid>
        {/* HEADER */}
        <div className="project-show-head">
          <Row className="align-items-end">
            <Col lg={9}>
              <h4 className="sub-head">{config.subTitle}</h4>
              <h2 className="main-head">
                {headingLines.map((line, index) => (
                  <React.Fragment key={line}>
                    {line}
                    {index < headingLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
            </Col>

            <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
              {config.cta && (
                <Button to={config.cta.to} icon={<HiArrowRight />}>
                  {config.cta.label}
                </Button>
              )}
            </Col>
          </Row>
        </div>

        {/* TABS */}
        <div className="project-main-tab d-flex flex-column align-items-center">
          <div className="tab-buttons d-none d-md-flex gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
                onClick={() => handleTabChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="tab-dropdown d-md-none w-100 mt-3">
            <Form.Select
              value={activeTab}
              onChange={(e) => handleTabChange(e.target.value)}
              aria-label="Filter projects by category"
            >
              {tabs.map((tab) => (
                <option key={tab.key} value={tab.key}>
                  {tab.label}
                </option>
              ))}
            </Form.Select>
          </div>
        </div>

        {/* CONTENT */}
        {currentTabConfig?.type === "project" ? (
          <ProjectCards
            category={currentTabConfig.category}
            page={currentPage}
            limit={itemsPerPage}
          />
        ) : (
          <ProjectGalleryCard
            category={currentTabConfig?.category}
            page={currentPage}
            limit={itemsPerPage}
          />
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="project-pagination text-center mt-4">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              ← Prev
            </button>

            <span className="mx-3">
              Page {currentPage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next →
            </button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProjectShowCase;
