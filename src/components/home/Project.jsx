"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row } from "react-bootstrap";
import Link from "next/link";
import { HiArrowUpRight } from "react-icons/hi2";
import ProjectCards from "../common/ProjectCards";
import homeContent from "../../content/home.json";
import projectsContent from "../../content/projects.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_PROJECTS_DATA =
  homeContent.sections.find((section) => section.type === "projectsPreview")?.data || {};

const Project = ({ data = DEFAULT_PROJECTS_DATA }) => {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const initialCount = data.initialCount || 4;
  const stepCount = data.stepCount || 2;
  const headingLines = data.headingLines || [];

  const projectItems = useMemo(() => sortByOrder(projectsContent.items), []);
  const [visibleCount, setVisibleCount] = useState(initialCount);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--projects-p", "0");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const offset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, offset));
      el.style.setProperty("--projects-p", clamped.toFixed(4));
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + stepCount, projectItems.length));
  };

  const loadLess = () => {
    setVisibleCount((prev) => Math.max(prev - stepCount, initialCount));
  };

  return (
    <section
      ref={sectionRef}
      className={`inner-projects ${inView ? "inner-projects--visible" : ""}`}
    >
      <Container fluid>
        {/* HEADER */}
        <div className="header-wrap project-header-reveal">
          <div className="header-wrap-3 project-bg-parallax">
            <h2 className="bg-header">{data.bgHeader}</h2>
          </div>

          <h4 className="sub-main-1">{data.subTitle}</h4>

          <h2 className="main-head">
            {headingLines.map((line, index) => (
              <React.Fragment key={line}>
                {line}
                {index < headingLines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h2>
        </div>

        {/* PROJECT LIST */}
        <div className="project-card-wrap">
          <Row className="g-4 align-items-stretch">
            {projectItems.slice(0, visibleCount).map((item, index) => (
              <ProjectCards
                key={item.id}
                index={index}
                title={item.title}
                image={resolveImage(item.thumbnail)}
                category={item.projectCategory}
                description={item.description}
                tech={item.tech}
                link={item.slug}
              />
            ))}
          </Row>

          {/* PAGINATION & ACTION BAR */}
          <div className="project-pagination">
            <p className="project-count-label mb-0">
              Showing <strong>{visibleCount}</strong> of{" "}
              <strong>{projectItems.length}</strong> Projects
            </p>

            <div className="project-pagination-actions">
              <button
                type="button"
                className="project-page-btn"
                onClick={loadLess}
                disabled={visibleCount <= initialCount}
              >
                {data.lessLabel || "− Less"}
              </button>

              <button
                type="button"
                className="project-page-btn"
                onClick={loadMore}
                disabled={visibleCount >= projectItems.length}
              >
                {data.moreLabel || "+ More"}
              </button>

              {data.viewAllCta && (
                <Link href={data.viewAllCta.to} className="project-view-all-btn">
                  <span>{data.viewAllCta.label}</span>
                  <HiArrowUpRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Project;
