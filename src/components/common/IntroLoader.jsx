"use client";

import { useEffect, useState } from "react";
import siteContent from "../../content/site.json";

const IntroLoader = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress < 100) return;

    const readyTimer = setTimeout(() => {
      setReady(true);
    }, 250);

    return () => clearTimeout(readyTimer);
  }, [progress]);

  return (
    <div className="intro-loader">
      {!ready ? (
        <>
          <h2 className="loader-title">{siteContent.loaders.introTitle}</h2>
          <div className="loader-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className="loader-percent">{progress}%</p>
        </>
      ) : (
        <div className="start-inner">
          <button type="button" className="enter-btn" onClick={onEnter}>
            {siteContent.loaders.introButton}
          </button>
        </div>
      )}
    </div>
  );
};

export default IntroLoader;
