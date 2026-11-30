"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaCheckCircle,
  FaEnvelope,
  FaPaperPlane,
  FaPhoneAlt,
  FaRegCommentDots,
  FaTimes,
  FaTools,
  FaUser,
} from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { useEnquiry } from "../../context/enquiryContext";
import useClickSound from "../../hooks/useClickSound";

const rawBase =
  (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_BASE_URL
    ? process.env.NEXT_PUBLIC_API_BASE_URL
    : ""
  ).trim().replace(/\/+$/, "");
const ENQUIRY_ENDPOINT = rawBase ? `${rawBase}/api/enquiry` : "/api/enquiry";

const SERVICE_OPTIONS = [
  "Full-Stack Web Application",
  "Enterprise ERP & CRM Solutions",
  "AI-Assisted App / RAG Workflows",
  "Backend API & PostgreSQL Architecture",
  "UI/UX Design & Performance Optimization",
  "Other / Consultation",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  service: SERVICE_OPTIONS[0],
  message: "",
};

const EnquiryModal = () => {
  const { isOpen, triggerSource, closeEnquiryModal } = useEnquiry();
  const playClickSound = useClickSound();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (isOpen) {
      setErrorMsg("");
      setSubmitted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    playClickSound();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (trimmedMessage.length < 5) {
      setErrorMsg("Please enter a short message about your project or enquiry.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const response = await axios.post(ENQUIRY_ENDPOINT, {
        name: trimmedName,
        email: trimmedEmail,
        phone: formData.phone.trim(),
        service: formData.service,
        message: trimmedMessage,
        source: triggerSource,
      });

      setSubmitted(true);
      setFormData(INITIAL_FORM);
      toast.success(response.data?.message || "Enquiry sent successfully!");
    } catch (err) {
      const apiError =
        err?.response?.data?.error ||
        "Unable to send enquiry right now. Please try again shortly.";
      setErrorMsg(apiError);
      toast.error(apiError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      playClickSound();
      closeEnquiryModal();
    }
  };

  return (
    <div
      className="enquiry-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={handleBackdropClick}
    >
      <div className="enquiry-modal-panel">
        <button
          type="button"
          className="enquiry-modal-close"
          onClick={() => {
            playClickSound();
            closeEnquiryModal();
          }}
          aria-label="Close enquiry popup"
        >
          <FaTimes />
        </button>

        {submitted ? (
          <div className="enquiry-success-state">
            <div className="enquiry-success-icon" aria-hidden="true">
              <FaCheckCircle />
            </div>
            <h3 className="main-head">Enquiry Sent!</h3>
            <p>
              Thank you for reaching out. Your message has been delivered to{" "}
              <strong>Gokulnath T</strong>, and a confirmation email is on its way.
            </p>
            <button
              type="button"
              className="get-started-btn"
              onClick={() => {
                playClickSound();
                closeEnquiryModal();
              }}
            >
              <span className="btn-text">Done</span>
              <span className="btn-arrow">
                <HiArrowRight />
              </span>
            </button>
          </div>
        ) : (
          <>
            <div className="enquiry-modal-header">
              <span className="enquiry-modal-kicker">Start a Conversation</span>
              <h2 id="enquiry-modal-title" className="main-head">
                Let’s Build Something{" "}
                <span className="enquiry-accent">Great</span>
              </h2>
              <p className="enquiry-modal-subtitle">
                Share your project idea, ERP/CRM requirement, or hiring enquiry — I respond
                within 24 hours.
              </p>
            </div>

            <form className="enquiry-modal-form" onSubmit={handleSubmit} noValidate>
              <div className="enquiry-field-grid">
                <label className="enquiry-field">
                  <span className="enquiry-label">
                    <FaUser /> Full Name *
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    disabled={submitting}
                  />
                </label>

                <label className="enquiry-field">
                  <span className="enquiry-label">
                    <FaEnvelope /> Email Address *
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    disabled={submitting}
                  />
                </label>

                <label className="enquiry-field">
                  <span className="enquiry-label">
                    <FaPhoneAlt /> Phone / WhatsApp
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    disabled={submitting}
                  />
                </label>

                <label className="enquiry-field">
                  <span className="enquiry-label">
                    <FaTools /> Service Required
                  </span>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    disabled={submitting}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="enquiry-field enquiry-field--full">
                <span className="enquiry-label">
                  <FaRegCommentDots /> Your Message *
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your goals, timeline, or role..."
                  required
                  disabled={submitting}
                />
              </label>

              {errorMsg && (
                <div className="enquiry-error-banner" role="alert">
                  {errorMsg}
                </div>
              )}

              <div className="enquiry-form-footer">
                <span className="enquiry-direct-note">
                  Sent directly to gokulnath2k24@gmail.com
                </span>

                <button
                  type="submit"
                  className="get-started-btn enquiry-submit-btn"
                  disabled={submitting}
                >
                  <span className="btn-text">
                    {submitting ? "Sending..." : "Send Enquiry"}
                  </span>
                  <span className="btn-arrow">
                    {submitting ? <span className="enquiry-spinner" /> : <FaPaperPlane />}
                  </span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default EnquiryModal;
