"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Navbar, Nav, Container, Offcanvas } from "react-bootstrap";
import {
  FaFileAlt,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";

import Button from "./common/Button";
import { useEnquiry } from "../context/enquiryContext";
import useClickSound from "../hooks/useClickSound";
import siteContent from "../content/site.json";
import { resolveImage } from "../utils/assetResolver";
import { sortByOrder } from "../utils/contentHelpers";
import { isRouteActive } from "../utils/routeHelpers";

const SOCIAL_ICON_MAP = {
  linkedin: <FaLinkedinIn />,
  github: <FaGithub />,
  instagram: <FaInstagram />,
  facebook: <FaFacebookF />,
};

const Header = () => {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  const { openEnquiryModal } = useEnquiry();
  const playClickSound = useClickSound();

  const navItems = useMemo(() => sortByOrder(siteContent.navItems), []);
  const socialLinks = useMemo(() => sortByOrder(siteContent.socialLinks), []);
  const logoSrc = resolveImage(siteContent.brand.logo);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleMobileNav = () => {
    playClickSound();
    handleClose();
  };

  return (
    <>
      <a
        href={siteContent.brand.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-floating-btn"
        onClick={playClickSound}
      >
        <FaFileAlt className="icon" />
        <span className="label">{siteContent.brand.resumeLabel}</span>
      </a>

      {/* ================= HEADER ================= */}
      <Navbar expand="lg" className="portfolio-navbar">
        <Container fluid className="nav-wrapper">
          {/* LOGO */}
          <Link href="/" className="logo navbar-brand" onClick={playClickSound}>
            <img src={logoSrc} alt={siteContent.brand.logoAlt} />
          </Link>

          {/* CENTER MENU (DESKTOP) */}
          <Nav className="nav-center d-none d-lg-flex align-items-center">
            {navItems.map((item) => {
              const active = isRouteActive(pathname, item.to, item.end);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={`nav-link${active ? " active" : ""}`}
                  onClick={playClickSound}
                >
                  {item.label}
                </Link>
              );
            })}
          </Nav>

          {/* RIGHT SIDE (DESKTOP) */}
          <div className="nav-right d-none d-lg-flex align-items-center gap-3">
            <div className="nav-social">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  {SOCIAL_ICON_MAP[social.platform]}
                </a>
              ))}
            </div>

            <Button
              onClick={() => openEnquiryModal("header-desktop")}
              icon={<HiArrowRight />}
            >
              {siteContent.brand.contactCta.label}
            </Button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            className="menu-btn d-lg-none"
            onClick={() => {
              playClickSound();
              handleShow();
            }}
            aria-label="Open menu"
            aria-expanded={show}
            aria-controls="mobile-nav-offcanvas"
          >
            <i className="bi bi-list"></i>
          </button>
        </Container>
      </Navbar>

      {/* ================= OFFCANVAS (MOBILE MENU) ================= */}
      <Offcanvas
        id="mobile-nav-offcanvas"
        show={show}
        onHide={handleClose}
        placement="start"
        className="portfolio-offcanvas"
      >
        <Offcanvas.Header closeButton className="offcanvas-header-custom">
          <Link href="/" className="logo navbar-brand" onClick={handleMobileNav}>
            <img src={logoSrc} alt={siteContent.brand.logoAlt} />
          </Link>
        </Offcanvas.Header>

        <Offcanvas.Body className="offcanvas-body-custom">
          <Nav className="flex-column offcanvas-nav-left">
            {navItems.map((item) => {
              const active = isRouteActive(pathname, item.to, item.end);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  className={`nav-link${active ? " active" : ""}`}
                  onClick={handleMobileNav}
                >
                  {item.label}
                </Link>
              );
            })}

            <Button
              icon={<HiArrowRight />}
              onClick={() => {
                handleClose();
                openEnquiryModal("header-mobile");
              }}
              className="mt-4"
            >
              {siteContent.brand.contactCta.mobileLabel}
            </Button>
          </Nav>
        </Offcanvas.Body>

        <div className="offcanvas-footer offcanvas-footer-left">
          <p>{siteContent.brand.mobileTagline}</p>

          <div className="offcanvas-social">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                {SOCIAL_ICON_MAP[social.platform]}
              </a>
            ))}
          </div>
        </div>
      </Offcanvas>
    </>
  );
};

export default Header;
