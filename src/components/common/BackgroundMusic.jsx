"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

/**
 * Loops ambient background music with smooth fade-in and a mute toggle button.
 */
const BackgroundMusic = ({ play }) => {
  const audioRef = useRef(null);
  const fadeRef = useRef(null);
  const [muted, setMuted] = useState(false);

  const fadeIn = useCallback(() => {
    clearInterval(fadeRef.current);

    fadeRef.current = setInterval(() => {
      if (!audioRef.current) return;

      if (audioRef.current.volume < 0.35) {
        audioRef.current.volume = Math.min(0.35, audioRef.current.volume + 0.02);
      } else {
        audioRef.current.volume = 0.35;
        clearInterval(fadeRef.current);
      }
    }, 120);
  }, []);

  useEffect(() => {
    const audio = new Audio("/sounds/bg-music.mp3");
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;

    return () => {
      clearInterval(fadeRef.current);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (play && audioRef.current && !muted) {
      audioRef.current
        .play()
        .then(() => fadeIn())
        .catch(() => {});
    }
  }, [play, muted, fadeIn]);

  const toggleMute = () => {
    if (!audioRef.current) return;

    if (muted) {
      setMuted(false);
      audioRef.current
        .play()
        .then(() => fadeIn())
        .catch(() => {});
    } else {
      clearInterval(fadeRef.current);
      audioRef.current.pause();
      setMuted(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label="Toggle background music"
      className="speaker-btn"
    >
      {muted ? <FaVolumeMute /> : <FaVolumeUp />}
    </button>
  );
};

export default BackgroundMusic;
