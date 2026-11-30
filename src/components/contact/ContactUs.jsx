"use client";

import React, { useMemo } from "react";
import { Container } from "react-bootstrap";
import { MdEmail, MdPhoneInTalk, MdWhatsapp } from "react-icons/md";
import { HiArrowRight } from "react-icons/hi";
import { BsGithub, BsLinkedin, BsInstagram } from "react-icons/bs";
import Button from "../common/Button";
import { useEnquiry } from "../../context/enquiryContext";
import contactContent from "../../content/contact.json";
import { resolveImage } from "../../utils/assetResolver";
import { sortByOrder } from "../../utils/contentHelpers";

const CONTACT_ICON_MAP = {
  MdEmail: <MdEmail />,
  MdPhoneInTalk: <MdPhoneInTalk />,
  BsGithub: <BsGithub />,
  BsLinkedin: <BsLinkedin />,
  BsInstagram: <BsInstagram />,
  MdWhatsapp: <MdWhatsapp />,
};

const renderCleanHeadline = (text = "") => {
  if (!text.includes("'")) return text;
  const parts = text.split("'");
  return parts.map((part, idx) => (
    <React.Fragment key={`${text}-${idx}`}>
      {part}
      {idx < parts.length - 1 && <span className="head-amp">&apos;</span>}
    </React.Fragment>
  ));
};

const ContactUs = () => {
  const { openEnquiryModal } = useEnquiry();
  const floatingItems = useMemo(
    () => sortByOrder(contactContent.floatingItems),
    []
  );
  const centerImgSrc = resolveImage(contactContent.centerImage);

  return (
    <section>
      <div className="inner-contact">
        <Container fluid>
          {/* Header */}
          <div
            className="header-wrap-3 text-center mb-3 mb-lg-5 wow animate__fadeInUp"
            data-wow-delay="0.1s"
          >
            <h4 className="bg-header">{contactContent.bgHeader}</h4>
            <h2 className="main-head">{contactContent.heading}</h2>
          </div>

          <div className="contact-wrap">
            {/* Left Visual + Floating Contact Items */}
            <div className="contact-visual-stage">
              <div
                className="contact-center-img wow animate__zoomIn"
                data-wow-delay="0.2s"
              >
                <img
                  src={centerImgSrc}
                  className="img-fluid"
                  alt={contactContent.centerImageAlt || "Contact"}
                />
              </div>

              <div className="contact-floating">
                {floatingItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={`contact-item ${item.className}`}
                  >
                    {CONTACT_ICON_MAP[item.icon]}
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Contact Content + Actions */}
            <div className="contact-info-panel">
              <div className="contact-content-1">
                <h2>{renderCleanHeadline(contactContent.headline)}</h2>
                <p>{contactContent.description}</p>
              </div>

              <div
                className="contact-btn d-flex flex-wrap align-items-center gap-3 wow animate__fadeInUp"
                data-wow-delay="0.8s"
              >
                {contactContent.enquiryCta && (
                  <Button
                    onClick={() => openEnquiryModal("contact-page")}
                    icon={<HiArrowRight />}
                  >
                    {contactContent.enquiryCta.label}
                  </Button>
                )}

                {contactContent.resumeCta && (
                  <Button
                    href={contactContent.resumeCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<HiArrowRight />}
                  >
                    {contactContent.resumeCta.label}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default ContactUs;
