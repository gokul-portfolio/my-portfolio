"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebookF, FaHeart } from "react-icons/fa6";
import Link from "next/link";
import siteContent from "../content/site.json";
import { resolveImage } from "../utils/assetResolver";
import { sortByOrder } from "../utils/contentHelpers";

const FOOTER_SOCIAL_ICONS = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  instagram: <FaInstagram />,
  facebook: <FaFacebookF />,
};

const Footer = () => {
  const footerRef = useRef(null);
  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const footerData = siteContent.footer;
  const footerLinks = useMemo(() => sortByOrder(footerData.links), [footerData.links]);
  const socialLinks = useMemo(() => {
    const allowed = new Set(footerData.socialPlatforms || []);
    return sortByOrder(siteContent.socialLinks).filter((item) =>
      allowed.has(item.platform)
    );
  }, [footerData.socialPlatforms]);

  const logoSrc = resolveImage(siteContent.brand.footerLogo);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.14 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`mui-footer ${inView ? "mui-footer--visible" : ""}`}
    >
      <Container fluid>
        {/* TOP */}
        <Row className="align-items-center gy-4">
          {/* LEFT : BRAND */}
          <Col md={7} sm={12}>
            <div
              className="footer-brand d-flex align-items-center gap-3 footer-reveal"
              style={{ "--footer-idx": 0 }}
            >
              <Link href="/" className="footer-logo-wrap" aria-label={siteContent.brand.name}>
                <img
                  src={logoSrc}
                  className="img-fluid footer-logo-img"
                  alt={siteContent.brand.logoAlt}
                />
              </Link>
              <p className="footer-text mb-0">{footerData.description}</p>
            </div>
          </Col>

          {/* RIGHT : NAV (ROUTER LINKS) */}
          <Col md={5} sm={12}>
            <ul
              className="footer-links d-flex justify-content-md-end justify-content-center align-items-center flex-wrap gap-4 mb-0 footer-reveal"
              style={{ "--footer-idx": 1 }}
            >
              {footerLinks.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.to}>{link.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </Col>
        </Row>

        {/* BOTTOM */}
        <div
          className="footer-bottom d-flex justify-content-between align-items-center flex-wrap gap-3 footer-reveal"
          style={{ "--footer-idx": 2 }}
        >
          <p className="mb-0">
            {footerData.creditPrefix} <strong>{footerData.creditAuthor}</strong>{" "}
            {footerData.creditSuffix}{" "}
            <FaHeart className="footer-heart ms-2" aria-hidden="true" />
          </p>

          <div className="social-icons d-flex align-items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {FOOTER_SOCIAL_ICONS[social.platform]}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
