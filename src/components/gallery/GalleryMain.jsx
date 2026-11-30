"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import galleryContent from "../../content/gallery.json";
import postersContent from "../../content/posters.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const GalleryMain = () => {
  const mainConfig = galleryContent.main;
  const itemsPerPage = mainConfig.itemsPerPage || 8;
  const tabs = useMemo(() => sortByOrder(mainConfig.tabs), [mainConfig.tabs]);

  const [activeTab, setActiveTab] = useState(() => tabs[0]?.key || "all");
  const [popupIndex, setPopupIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const allItems = useMemo(() => {
    const galleryItems = sortByOrder(galleryContent.items).map((item) => ({
      ...item,
      resolvedSrc: resolveImage(item.src),
    }));

    const posterItems = sortByOrder(postersContent.items).map((poster) => ({
      id: `poster-${poster.id}`,
      category: "branding",
      src: poster.image,
      resolvedSrc: resolveImage(poster.image),
      title: poster.name,
      description: mainConfig.posterDescription,
    }));

    return [...galleryItems, ...posterItems];
  }, [mainConfig.posterDescription]);

  const filteredImages = useMemo(
    () =>
      activeTab === "all"
        ? allItems
        : allItems.filter((img) => img.category === activeTab),
    [activeTab, allItems]
  );

  const totalPages = Math.max(1, Math.ceil(filteredImages.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedImages = filteredImages.slice(startIndex, startIndex + itemsPerPage);

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    setCurrentPage(1);
    setPopupIndex(null);
  };

  const handlePrev = useCallback(() => {
    setPopupIndex((prev) =>
      prev === null ? null : prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  }, [filteredImages.length]);

  const handleNext = useCallback(() => {
    setPopupIndex((prev) =>
      prev === null ? null : prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  }, [filteredImages.length]);

  useEffect(() => {
    if (popupIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setPopupIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [popupIndex, handlePrev, handleNext]);

  const activePopupItem = popupIndex !== null ? filteredImages[popupIndex] : null;

  return (
    <div className="gallery-tabs-wrapper">
      <Container fluid>
        <div className="header-wrap mb-5">
          <div className="header-wrap-3">
            <h2 className="bg-header">{mainConfig.bgHeader}</h2>
          </div>
          <h4 className="sub-main-1">{mainConfig.subTitle}</h4>
        </div>

        <div className="gallery-tabs desktop-tabs mb-4">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`tab ${activeTab === tab.key ? "active" : ""}`}
              onClick={() => handleTabChange(tab.key)}
            >
              <span className="tab-icon">
                <MdOutlineDashboardCustomize />
              </span>
              <span className="tab-text">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="gallery-dropdown mobile-tabs">
          <select
            value={activeTab}
            onChange={(e) => handleTabChange(e.target.value)}
            aria-label="Filter gallery items"
          >
            {tabs.map((tab) => (
              <option key={tab.key} value={tab.key}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        <div className="gallery-grid">
          {paginatedImages.map((img, index) => (
            <div
              key={img.id}
              className="gallery-item"
              onClick={() => setPopupIndex(startIndex + index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setPopupIndex(startIndex + index);
                }
              }}
            >
              <img src={img.resolvedSrc} alt={img.title} />
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="gallery-pagination">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                type="button"
                className={currentPage === i + 1 ? "active" : ""}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            >
              Next
            </button>
          </div>
        )}

        {activePopupItem && (
          <div
            className="gallery-popup"
            role="dialog"
            aria-modal="true"
            aria-label={activePopupItem.title}
          >
            <button
              type="button"
              className="close"
              onClick={() => setPopupIndex(null)}
              aria-label="Close gallery popup"
            >
              ×
            </button>

            {filteredImages.length > 1 && (
              <button
                type="button"
                className="nav left"
                onClick={handlePrev}
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
            )}

            <div className="popup-content">
              <h2 className="popup-title">{activePopupItem.title}</h2>
              {activePopupItem.description && (
                <p className="popup-desc">{activePopupItem.description}</p>
              )}
              <img src={activePopupItem.resolvedSrc} alt={activePopupItem.title} />
            </div>

            {filteredImages.length > 1 && (
              <button
                type="button"
                className="nav right"
                onClick={handleNext}
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            )}
          </div>
        )}
      </Container>

      <div className="text-overlay">
        <h3>{mainConfig.overlayLabel}</h3>
      </div>
    </div>
  );
};

export default GalleryMain;
