"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import "./Watcher.css";

export interface WatcherProps {
  follow?: number;
  bounce?: number;
  size?: number;
  shape?: "Cube" | "Ball" | "Pill";
  eyes?: "Slant" | "Wide" | "Dot" | "Blink";
  className?: string;
  label?: string;
}

const QUIPS = [
  "Tracking candidate telemetry...",
  "Your STAR stories look sharp!",
  "Confidence score: 94.8% fit.",
  "System design drill primed!",
  "Resume keywords benchmarked.",
  "No fluff detected. Keep it up!",
  "Interview battlecard synchronized.",
  "Hey! I'm monitoring your pipeline.",
  "Ready for the technical round?",
  "Keep your answers concise and evidence-backed!"
];

export function Watcher({
  follow = 60,
  bounce = 30,
  size = 100,
  shape = "Cube",
  eyes = "Slant",
  className = "",
  label = "NextRole AI Observer",
}: WatcherProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isPoked, setIsPoked] = useState(false);
  const [speech, setSpeech] = useState<string | null>(null);
  const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);
      const maxDistance = 32;
      const factor = Math.min(distance / (follow * 4 || 240), 1);
      const angle = Math.atan2(deltaY, deltaX);
      const targetX = Math.cos(angle) * maxDistance * factor;
      const targetY = Math.sin(angle) * maxDistance * factor;

      setPupilPos({ x: targetX, y: targetY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [follow]);
  useEffect(() => {
    let blinkTimer: NodeJS.Timeout;
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 140);
      const nextInterval = 2500 + Math.random() * 4000;
      blinkTimer = setTimeout(triggerBlink, nextInterval);
    };

    blinkTimer = setTimeout(triggerBlink, 3000);
    return () => clearTimeout(blinkTimer);
  }, []);

  const handlePoke = useCallback(() => {
    setIsPoked(true);
    setTimeout(() => setIsPoked(false), 450);

    const nextQuip = QUIPS[Math.floor(Math.random() * QUIPS.length)];
    setSpeech(nextQuip);

    if (speechTimeoutRef.current) clearTimeout(speechTimeoutRef.current);
    speechTimeoutRef.current = setTimeout(() => {
      setSpeech(null);
    }, 3200);
  }, []);

  const shapeClass =
    shape === "Ball"
      ? "eyt-shape-ball"
      : shape === "Pill"
      ? "eyt-shape-pill"
      : "eyt-shape-cube";

  const eyesClass =
    eyes === "Slant"
      ? "eyt-eyes-slant"
      : eyes === "Dot"
      ? "eyt-eyes-dot"
      : "";

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={`${label} - click to interact`}
      onClick={handlePoke}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handlePoke();
        }
      }}
      className={`eyt ${className} ${isBlinking ? "eyt-blinking" : ""} ${
        isPoked ? "eyt-poked" : ""
      }`}
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      {speech && (
        <div className="eyt-say" role="status">
          {speech}
          <div className="eyt-caret" />
        </div>
      )}
      <div
        className={`eyt-body ${shapeClass}`}
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        <div className={`eyt-eyes ${eyesClass}`}>
          <div className="eyt-eye">
            <div
              className="eyt-pupil"
              style={{
                transform: `translate(${pupilPos.x}%, ${pupilPos.y}%)`,
              }}
            >
              <div className="eyt-pupil-glint" />
            </div>
          </div>
          <div className="eyt-eye">
            <div
              className="eyt-pupil"
              style={{
                transform: `translate(${pupilPos.x}%, ${pupilPos.y}%)`,
              }}
            >
              <div className="eyt-pupil-glint" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Watcher;