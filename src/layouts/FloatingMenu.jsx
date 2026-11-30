"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiHome,
  HiUser,
  HiBriefcase,
  HiPhotograph,
  HiMail,
} from "react-icons/hi";
import siteContent from "../content/site.json";
import useClickSound from "../hooks/useClickSound";
import { sortByOrder } from "../utils/contentHelpers";
import { isRouteActive } from "../utils/routeHelpers";

const DOCK_ICON_MAP = {
  HiHome: <HiHome />,
  HiUser: <HiUser />,
  HiBriefcase: <HiBriefcase />,
  HiPhotograph: <HiPhotograph />,
  HiMail: <HiMail />,
};

const FloatingMenu = ({ visible }) => {
  const pathname = usePathname();
  const playClickSound = useClickSound();
  const [hoveredTo, setHoveredTo] = useState(null);

  const menuItems = useMemo(() => sortByOrder(siteContent.floatingMenu), []);

  if (!visible) return null;

  return (
    <nav
      className="floating-menu"
      aria-label="Quick navigation"
      onMouseLeave={() => setHoveredTo(null)}
    >
      {menuItems.map((item) => {
        const isActiveRoute = isRouteActive(pathname, item.to, item.end);
        const isExpanded = hoveredTo !== null ? hoveredTo === item.to : isActiveRoute;

        return (
          <React.Fragment key={item.to}>
            <Link
              href={item.to}
              className={`${isActiveRoute ? "active " : ""}${isExpanded ? "is-expanded" : ""}`}
              onMouseEnter={() => setHoveredTo(item.to)}
              onFocus={() => setHoveredTo(item.to)}
              onBlur={() => setHoveredTo(null)}
              onClick={playClickSound}
              aria-label={item.label}
            >
              <span className="floating-icon">{DOCK_ICON_MAP[item.icon]}</span>
              <span className="floating-label">{item.label}</span>
            </Link>

            {item.dividerAfter && (
              <span className="floating-divider" aria-hidden="true" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default FloatingMenu;
