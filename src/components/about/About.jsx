"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BsLinkedin,
  BsInstagram,
  BsGithub,
  BsFacebook,
  BsStarFill,
  BsQuote,
} from "react-icons/bs";
import { HiArrowRight } from "react-icons/hi";
import Button from "../common/Button";
import Counter from "../common/Counter";
import aboutContent from "../../content/about.json";
import siteContent from "../../content/site.json";
import useClickSound from "../../hooks/useClickSound";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const DEFAULT_HERO_DATA =
  aboutContent.sections.find((section) => section.type === "aboutHero")?.data || {};

const SOCIAL_ICONS = {
  linkedin: <BsLinkedin />,
  instagram: <BsInstagram />,
  github: <BsGithub />,
  facebook: <BsFacebook />,
};

const renderCleanAmp = (text = "") => {
  if (!text.includes("&")) return text;
  const parts = text.split("&");
  return parts.map((part, idx) => (
    <React.Fragment key={`${text}-${idx}`}>
      {part}
      {idx < parts.length - 1 && <span className="head-amp">&amp;</span>}
    </React.Fragment>
  ));
};

const About = ({ data = DEFAULT_HERO_DATA }) => {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const playClickSound = useClickSound();

  const [inView, setInView] = useState(
    () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches)
  );

  const socialLinks = useMemo(() => sortByOrder(siteContent.socialLinks), []);
  const marqueeSkills = useMemo(() => sortByOrder(data.marqueeSkills), [data.marqueeSkills]);
  const imageSrc = resolveImage(data.image);
  const starCount = data.stars || 5;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (motionQuery?.matches) {
      el.style.setProperty("--about-hero-p", "0");
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    let frameId = 0;
    const updateParallax = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const offset = (rect.top + rect.height * 0.5 - viewportH * 0.5) / viewportH;
      const clamped = Math.max(-1, Math.min(1, offset));
      el.style.setProperty("--about-hero-p", clamped.toFixed(4));
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  const handleImageMove = (event) => {
    const el = imageWrapRef.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--tilt-x", `${(-y * 10).toFixed(2)}deg`);
  };

  const handleImageLeave = () => {
    const el = imageWrapRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <section>
      <div
        ref={sectionRef}
        className={`about-sec ${inView ? "about-sec--visible" : ""}`}
      >
        <div className="container-fluid">
          {/* Heading */}
          <div className="about-head-wrap about-hero-reveal about-hero-reveal--head">
            <h4 className="round-head mb-2 mb-lg-3">{data.badge}</h4>

            <h2 className="main-head">
              {renderCleanAmp(data.headingPrefix)}{" "}
              <span className="name">{renderCleanAmp(data.headingHighlight)}</span>{" "}
              {renderCleanAmp(data.headingMid)} <br />
              <span>{renderCleanAmp(data.headingSub)}</span>
            </h2>
          </div>

          <div className="about-sec-content">
            {/* Main Image with Scroll Parallax & 3D Tilt */}
            <div
              ref={imageWrapRef}
              className="about-main-img about-hero-reveal about-hero-reveal--img"
              onMouseMove={handleImageMove}
              onMouseLeave={handleImageLeave}
            >
              <div className="about-main-img-inner">
                <img
                  src={imageSrc}
                  className="img-fluid"
                  alt={data.imageAlt || "About Gokul"}
                />
              </div>
            </div>

            {/* Experience Box */}
            <div className="experience-box about-hero-reveal about-hero-reveal--exp">
              <div className="star">
                {[...Array(starCount)].map((_, index) => (
                  <BsStarFill className="star-icon" key={index} />
                ))}
              </div>

              <div className="experience-content">
                <h4>
                  {inView && typeof data.experienceNumeric === "number" ? (
                    <Counter
                      end={data.experienceNumeric}
                      suffix={data.experienceSuffix || "+ Years"}
                      duration={1400}
                    />
                  ) : (
                    data.experienceValue
                  )}{" "}
                  <br />
                  <span>{data.experienceLabel}</span>
                </h4>
              </div>
            </div>

            {/* About Bio Card */}
            <div className="about-box about-hero-reveal about-hero-reveal--bio">
              <p>
                <span>
                  <BsQuote />
                </span>
              </p>

              {(data.bioLead || data.bioRole) && (
                <div className="about-bio-header">
                  {data.bioLead && <h3>{data.bioLead}</h3>}
                  {data.bioRole && <span className="about-bio-role">{data.bioRole}</span>}
                </div>
              )}

              <p>{data.bioText}</p>

              {(data.primaryCta || data.secondaryCta) && (
                <div className="about-bio-actions">
                  {data.primaryCta && (
                    <Button to={data.primaryCta.to} icon={<HiArrowRight />}>
                      {data.primaryCta.label}
                    </Button>
                  )}
                  {data.secondaryCta && (
                    <Button
                      href={data.secondaryCta.href}
                      to={data.secondaryCta.to}
                      className="about-secondary-btn"
                      icon={<HiArrowRight />}
                    >
                      {data.secondaryCta.label}
                    </Button>
                  )}
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="about-social about-hero-reveal about-hero-reveal--social">
              <h2>{data.socialTitle}</h2>
              <ul className="social-list">
                {socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      onClick={playClickSound}
                    >
                      {SOCIAL_ICONS[social.platform]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Seamless 2-Pass Marquee */}
          <div className="aboout-footer-marquee">
            <div className="marquee-track">
              {[0, 1].map((pass) => (
                <div
                  className="marquee-pass"
                  key={`about-marquee-pass-${pass}`}
                  aria-hidden={pass === 1 || undefined}
                >
                  {marqueeSkills.map((item) => (
                    <React.Fragment key={`${pass}-${item.order}`}>
                      <span>{item.text}</span>
                      <span className="dot">✦</span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
