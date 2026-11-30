"use client";

import React from "react";
import siteContent from "../../content/site.json";

const PageLoader = () => {
  return (
    <div className="loader-page">
      <div className="loader-container">
        <div className="loader-ring ring1"></div>
        <div className="loader-ring ring2"></div>
        <div className="loader-ring ring3"></div>
        <div className="loader-ring ring4"></div>
        <h3 className="loader-text">{siteContent.loaders.pageLoaderText}</h3>
      </div>
    </div>
  );
};

export default PageLoader;
