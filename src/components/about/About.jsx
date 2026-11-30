"use client";

import React, { useMemo } from "react";
import {
  BsLinkedin,
  BsInstagram,
  BsGithub,
  BsFacebook,
  BsStarFill,
  BsQuote,
} from "react-icons/bs";
import aboutContent from "../../content/about.json";
import siteContent from "../../content/site.json";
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

const About = ({ data = DEFAULT_HERO_DATA }) => {
  const socialLinks = useMemo(() => sortByOrder(siteContent.socialLinks), []);
  const marqueeSkills = useMemo(() => sortByOrder(data.marqueeSkills), [data.marqueeSkills]);
  const imageSrc = resolveImage(data.image);
  const starCount = data.stars || 5;

  return (
    <section>
      <div className="about-sec">
        <div className="container-fluid">
          {/* Heading */}
          <div
            className="about-head-wrap wow animate__animated animate__fadeInDown"
            data-wow-delay="0.2s"
          >
            <h4 className="round-head mb-3 mb-lg-4">{data.badge}</h4>

            <h2 className="main-head">
              {data.headingPrefix} <span className="name">{data.headingHighlight}</span>{" "}
              {data.headingMid} <br />
              <span>{data.headingSub}</span>
            </h2>
          </div>

          <div className="about-sec-content">
            {/* Main Image */}
            <div
              className="about-main-img wow animate__animated animate__zoomIn"
              data-wow-delay="0.4s"
            >
              <img
                src={imageSrc}
                className="img-fluid"
                alt={data.imageAlt || "About Gokul"}
              />
            </div>

            {/* Experience Box */}
            <div
              className="experience-box wow animate__animated animate__fadeInLeft"
              data-wow-delay="0.6s"
            >
              <div className="star">
                {[...Array(starCount)].map((_, index) => (
                  <BsStarFill className="star-icon" key={index} />
                ))}
              </div>

              <div className="experience-content">
                <h4>
                  {data.experienceValue} <br />
                  <span>{data.experienceLabel}</span>
                </h4>
              </div>
            </div>

            {/* About Text */}
            <div
              className="about-box wow animate__animated animate__fadeInRight"
              data-wow-delay="0.8s"
            >
              <p>
                <span>
                  <BsQuote />
                </span>
              </p>
              <p>{data.bioText}</p>
            </div>

            {/* Social Links */}
            <div
              className="about-social wow animate__animated animate__fadeInUp"
              data-wow-delay="1s"
            >
              <h2>{data.socialTitle}</h2>
              <ul className="social-list">
                {socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      {SOCIAL_ICONS[social.platform]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Marquee */}
          <div
            className="aboout-footer-marquee wow animate__animated animate__fadeInUp"
            data-wow-delay="1.2s"
          >
            <div className="marquee-track">
              {marqueeSkills.map((item) => (
                <React.Fragment key={item.order}>
                  <span>{item.text}</span>
                  <span className="dot">✦</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
