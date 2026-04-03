"use client";

import { useEffect, useRef } from "react";

export default function PulseCircle() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const createRing = () => {
      const ring = document.createElement("div");
      ring.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 35px;
        height: 35px;
        margin-top: -17.5px;
        margin-left: -17.5px;
        border-radius: 50%;
        border: 2px solid rgba(41, 103, 163, 0.4);
        animation: rippleOut 4s ease-out forwards;
        pointer-events: none;
      `;
      wrapper.appendChild(ring);
      setTimeout(() => ring.remove(), 4000);
    };

    const interval = setInterval(createRing, 3000);
    const firstTimeout = setTimeout(createRing, 1800);

    return () => {
      clearInterval(interval);
      clearTimeout(firstTimeout);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-end pr-12">
      {/* Wrapper — overflow visible so ripples can expand across the hero */}
      <div ref={wrapperRef} className="relative w-[35px] h-[35px]" style={{ overflow: "visible" }}>
        <div className="w-[35px] h-[35px] rounded-full bg-blue blur-[14px] animate-[corePulse_3s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
