"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ToastContainer } from "react-toastify";

import Header from "../components/Header";
import Footer from "../components/Footer";
import FloatingMenu from "./FloatingMenu";
import ScrollToTop from "../components/common/ScrollToTop";
import ArrowCursor from "../components/common/ArrowCursor";
import BackgroundMusic from "../components/common/BackgroundMusic";
import IntroLoader from "../components/common/IntroLoader";
import PageLoader from "../components/common/PageLoader";
import EnquiryModal from "../components/common/EnquiryModal";
import { EnquiryProvider } from "../context/EnquiryProvider";
import { useEnquiry } from "../context/enquiryContext";

const PageEndEnquiryWatcher = ({ enabled }) => {
  const { isOpen, openEnquiryModal } = useEnquiry();

  useEffect(() => {
    if (!enabled || isOpen) return undefined;

    try {
      if (window.sessionStorage?.getItem("enquiry_popup_shown") === "1") {
        return undefined;
      }
    } catch {
      // Ignore storage restrictions
    }

    let timerId = 0;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight;
      const reachedBottom =
        window.scrollY > 400 &&
        window.scrollY + window.innerHeight >= docHeight - 200;

      if (reachedBottom) {
        if (!timerId) {
          timerId = window.setTimeout(() => {
            openEnquiryModal("page-bottom");
          }, 320);
        }
      } else if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerId) window.clearTimeout(timerId);
    };
  }, [enabled, isOpen, openEnquiryModal]);

  return null;
};

const MainLayoutShell = ({ children }) => {
  const pathname = usePathname() || "/";
  const { setBannerReady } = useEnquiry();

  const [introDismissed, setIntroDismissed] = useState(
    () => pathname !== "/"
  );
  const [musicStarted, setMusicStarted] = useState(false);
  const [activePath, setActivePath] = useState(pathname);
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);

  const showIntroLoader = !introDismissed && pathname === "/";
  const loadingPage = introDismissed && pathname !== activePath;

  useEffect(() => {
    setBannerReady(!showIntroLoader && !loadingPage);
  }, [showIntroLoader, loadingPage, setBannerReady]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    import("wowjs").then((WOWModule) => {
      const WOWClass =
        WOWModule?.WOW ||
        WOWModule?.default?.WOW ||
        (typeof WOWModule?.default === "function" ? WOWModule.default : null) ||
        (typeof window !== "undefined" ? window.WOW : null);

      if (typeof WOWClass === "function") {
        const wow = new WOWClass({
          boxClass: "wow",
          animateClass: "animate__animated",
          offset: 550,
          mobile: true,
          live: false,
          resetAnimation: true,
        });
        wow.init();
      }
    });
  }, [pathname]);

  useEffect(() => {
    if (!introDismissed || pathname === activePath) return undefined;

    const timer = setTimeout(() => {
      setActivePath(pathname);
    }, 550);

    return () => clearTimeout(timer);
  }, [pathname, introDismissed, activePath]);

  useEffect(() => {
    const handleScroll = () => setShowFloatingMenu(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnter = () => {
    setActivePath(pathname);
    setIntroDismissed(true);
    setMusicStarted(true);
  };

  return (
    <>
      {musicStarted && <BackgroundMusic play={musicStarted} />}

      {showIntroLoader && (
        <div className="loader-overlay">
          <IntroLoader onEnter={handleEnter} />
        </div>
      )}

      {loadingPage && (
        <div className="loader-overlay">
          <PageLoader />
        </div>
      )}

      <Header />
      <ArrowCursor />

      <main
        className="main-content"
        style={{
          opacity: showIntroLoader || loadingPage ? 0.4 : 1,
          transition: "opacity 0.3s ease-in-out",
        }}
      >
        {children}
      </main>

      <Footer />
      <FloatingMenu visible={showFloatingMenu} />
      <ScrollToTop />
      <PageEndEnquiryWatcher
        enabled={introDismissed && !loadingPage && pathname === "/"}
      />
      <EnquiryModal />
      <ToastContainer
        position="top-right"
        autoClose={3200}
        theme="dark"
        pauseOnHover
        draggable
      />
    </>
  );
};

const MainLayout = ({ children }) => (
  <EnquiryProvider>
    <MainLayoutShell>{children}</MainLayoutShell>
  </EnquiryProvider>
);

export default MainLayout;
