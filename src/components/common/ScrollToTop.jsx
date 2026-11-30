"use client";

import React, { useEffect, useState } from "react";
import siteContent from "../../content/site.json";
import { resolveImage } from "../../utils/assetResolver";

const ScrollToTop = () => {
  const [show, setShow] = useState(false);
  const iconSrc = resolveImage(siteContent.scrollTopIcon);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`scroll-top-btn ${show ? "show" : "hide"}`}
      onClick={scrollTop}
      aria-label="Scroll to top"
    >
      <img src={iconSrc} className="img-fluid" alt="" />
    </button>
  );
};

export default ScrollToTop;
