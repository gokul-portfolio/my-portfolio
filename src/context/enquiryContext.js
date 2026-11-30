"use client";

import { createContext, useContext } from "react";

export const EnquiryContext = createContext({
  isOpen: false,
  triggerSource: "header",
  bannerReady: true,
  setBannerReady: () => {},
  openEnquiryModal: () => {},
  closeEnquiryModal: () => {},
});

export const useEnquiry = () => useContext(EnquiryContext);
