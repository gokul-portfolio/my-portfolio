"use client";

import React, { useMemo } from "react";
import HomeBanner from "./HomeBanner";
import Aboutus from "./Aboutus";
import TestMarque from "../common/TestMarque";
import Skills from "./Skills";
import CtaSection from "./CtaSection";
import Services from "./Services";
import WhyChoose from "./WhyChoose";
import Pills from "./Pills";
import Project from "./Project";
import homeContent from "../../content/home.json";
import { sortByOrder } from "../../utils/contentHelpers";
import { useEnquiry } from "../../context/enquiryContext";

const SECTION_COMPONENTS = {
  banner: HomeBanner,
  aboutPreview: Aboutus,
  marquee: TestMarque,
  skills: Skills,
  cta: CtaSection,
  servicesPreview: Services,
  whyChoose: WhyChoose,
  pills: Pills,
  projectsPreview: Project,
};

const HomePageClient = () => {
  const { bannerReady } = useEnquiry();
  const orderedSections = useMemo(() => sortByOrder(homeContent.sections), []);

  return (
    <div className="Page-wrap">
      {orderedSections.map((section) => {
        const Component = SECTION_COMPONENTS[section.type];
        if (!Component) return null;
        return (
          <Component
            key={`${section.type}-${section.order}`}
            data={section.data}
            ready={bannerReady}
          />
        );
      })}
    </div>
  );
};

export default HomePageClient;
