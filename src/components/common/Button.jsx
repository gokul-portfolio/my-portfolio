"use client";

import Link from "next/link";
import useClickSound from "../../hooks/useClickSound";

const EXTERNAL_PROTOCOL_RE = /^(https?:|tel:|mailto:)/i;

/**
 * Shared CTA button supporting Next.js routes, external/protocol links, and click handlers.
 */
const Button = ({
  children,
  to,
  href,
  onClick,
  className = "",
  icon,
  type = "button",
  target,
  rel,
}) => {
  const playClickSound = useClickSound();

  const handleClick = (e) => {
    playClickSound();
    if (onClick) onClick(e);
  };

  const targetUrl = href || to;
  const isExternal =
    Boolean(href) || (typeof targetUrl === "string" && EXTERNAL_PROTOCOL_RE.test(targetUrl));
  const isHttp = typeof targetUrl === "string" && /^https?:/i.test(targetUrl);

  const content = (
    <>
      <span className="btn-text">{children}</span>
      {icon && <span className="btn-arrow">{icon}</span>}
    </>
  );

  if (targetUrl && isExternal) {
    return (
      <a
        href={targetUrl}
        onClick={handleClick}
        className={`get-started-btn ${className}`}
        target={target ?? (isHttp ? "_blank" : undefined)}
        rel={rel ?? (isHttp ? "noopener noreferrer" : undefined)}
      >
        {content}
      </a>
    );
  }

  if (targetUrl) {
    return (
      <Link
        href={targetUrl}
        onClick={handleClick}
        className={`get-started-btn ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`get-started-btn ${className}`}
    >
      {content}
    </button>
  );
};

export default Button;
