"use client";

import { useCallback } from "react";

let sharedAudio = null;

const getClickAudio = () => {
  if (typeof Audio === "undefined") return null;
  if (!sharedAudio) {
    sharedAudio = new Audio("/sounds/click.wav");
    sharedAudio.volume = 0.4;
  }
  return sharedAudio;
};

/**
 * Plays a short UI click sound effect without throwing on browser autoplay blocks.
 */
const useClickSound = () => {
  return useCallback(() => {
    const audio = getClickAudio();
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }, []);
};

export default useClickSound;
