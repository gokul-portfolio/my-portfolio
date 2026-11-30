"use client";

import { useCallback, useEffect, useState } from "react";
import { EnquiryContext } from "./enquiryContext";

export const EnquiryProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [triggerSource, setTriggerSource] = useState("header");
  const [bannerReady, setBannerReady] = useState(true);

  const openEnquiryModal = useCallback((source = "manual") => {
    setTriggerSource(source);
    setIsOpen(true);
    try {
      window.sessionStorage?.setItem("enquiry_popup_shown", "1");
    } catch {
      // Ignore storage access restrictions in private mode
    }
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setIsOpen(false);
    try {
      window.sessionStorage?.setItem("enquiry_popup_shown", "1");
    } catch {
      // Ignore storage access restrictions in private mode
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeEnquiryModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeEnquiryModal]);

  return (
    <EnquiryContext.Provider
      value={{
        isOpen,
        triggerSource,
        bannerReady,
        setBannerReady,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};
