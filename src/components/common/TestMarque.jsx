"use client";

import React, { useMemo } from "react";
import homeContent from "../../content/home.json";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_MARQUEE_DATA =
  homeContent.sections.find((section) => section.type === "marquee")?.data || {};

const MarqueeGroup = ({ items, groupKey, ariaHidden = false }) => (
  <div className="x-marquee-group" aria-hidden={ariaHidden || undefined}>
    {[0, 1].map((pass) =>
      items.map((item) => (
        <span className="x-marquee-item" key={`${groupKey}-${pass}-${item.order}`}>
          <span className="x-marquee-text">{item.text}</span>
          <span className="x-marquee-sep" aria-hidden="true" />
        </span>
      ))
    )}
  </div>
);

const MarqueeBand = ({ items, variant, direction }) => (
  <div className={`x-marquee-band x-marquee-band--${variant}`}>
    <div className={`x-marquee-track x-marquee-track--${direction}`}>
      <MarqueeGroup items={items} groupKey={`${variant}-a`} />
      <MarqueeGroup items={items} groupKey={`${variant}-b`} ariaHidden />
    </div>
  </div>
);

const TestMarque = ({ data = DEFAULT_MARQUEE_DATA }) => {
  const topItems = useMemo(
    () => sortByOrder(data.topItems || data.items),
    [data.topItems, data.items]
  );
  const bottomItems = useMemo(
    () => sortByOrder(data.bottomItems || data.items),
    [data.bottomItems, data.items]
  );

  return (
    <section className="x-marquee" aria-label="Technical specialties">
      <div className="x-marquee-stage">
        {bottomItems.length > 0 && (
          <MarqueeBand items={bottomItems} variant="back" direction="ltr" />
        )}
        {topItems.length > 0 && (
          <MarqueeBand items={topItems} variant="front" direction="rtl" />
        )}
      </div>
    </section>
  );
};

export default TestMarque;
