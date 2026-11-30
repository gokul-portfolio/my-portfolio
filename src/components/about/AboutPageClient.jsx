"use client";

import React, { useMemo } from "react";
import Aboutus from "./About";
import WhyChoose from "./WhyChoose";
import WhyChooseMain from "../home/WhyChoose";
import aboutContent from "../../content/about.json";
import { sortByOrder } from "../../utils/contentHelpers";

const SECTION_COMPONENTS = {
  aboutHero: Aboutus,
  whyChooseMain: WhyChooseMain,
  aboutStats: WhyChoose,
};

const AboutPageClient = () => {
  const orderedSections = useMemo(() => sortByOrder(aboutContent.sections), []);

  return (
    <>
      {orderedSections.map((section) => {
        const Component = SECTION_COMPONENTS[section.type];
        if (!Component) return null;
        return <Component key={`${section.type}-${section.order}`} data={section.data} />;
      })}
    </>
  );
};

export default AboutPageClient;
