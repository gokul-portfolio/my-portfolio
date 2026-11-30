"use client";

import React, { useMemo } from "react";
import { Container } from "react-bootstrap";
import homeContent from "../../content/home.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_SKILLS_DATA =
  homeContent.sections.find((section) => section.type === "skills")?.data || {};

const Skills = ({ data = DEFAULT_SKILLS_DATA }) => {
  const skillsData = useMemo(() => sortByOrder(data.items), [data.items]);

  return (
    <section className="inner-skills">
      <Container fluid>
        <div className="header-wrap-3 text-center mb-3 mb-lg-5">
          <h4 className="bg-header">{data.bgHeader}</h4>
          <h2 className="main-head">{data.heading}</h2>
        </div>

        <div className="skills-wrap">
          {skillsData.map((skill) => (
            <div key={skill.name} className="skill-icon" data-skill={skill.name}>
              <img
                src={resolveImage(skill.icon)}
                className="img-fluid"
                alt={skill.name}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Skills;
