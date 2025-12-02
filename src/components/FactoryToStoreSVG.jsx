// src/components/FactoryToStoreSVG.jsx
import React, { useEffect, useRef } from "react";
import { MdFactory } from "react-icons/md";
import { FaStore, FaTruck } from "react-icons/fa";

export default function FactoryToStoreSVG({ width = 860, duration = 3800 }) {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const truckGroupRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const pathEl = pathRef.current;
    const truckG = truckGroupRef.current;
    const trail = trailRef.current;
    if (!pathEl || !truckG || !trail) return;

    const totalLen = pathEl.getTotalLength();

    trail.setAttribute("stroke-dasharray", `${totalLen}`);
    trail.setAttribute("stroke-dashoffset", `${totalLen}`);

    let rafId;
    let start = performance.now();

    const angleBetween = (p1, p2) => {
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      return (Math.atan2(dy, dx) * 180) / Math.PI;
    };

    function step(now) {
      const elapsed = (now - start) % duration;
      const t = elapsed / duration;

      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const progress = ease;

      const curLen = progress * totalLen;
      const forwardSample = Math.min(totalLen, curLen + totalLen * 0.015);
      const p = pathEl.getPointAtLength(curLen);
      const pNext = pathEl.getPointAtLength(forwardSample);

      const truckW = 80;
      const truckH = 50;

      const cx = p.x - truckW / 2;
      const cy = p.y - truckH / 2;

      const ang = angleBetween(p, pNext);

      truckG.setAttribute(
        "transform",
        `translate(${cx},${cy}) rotate(${ang}, ${truckW / 2}, ${truckH / 2})`
      );

      const dashOff = Math.max(0, totalLen * (1 - progress));
      trail.setAttribute("stroke-dashoffset", `${dashOff}`);

      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration]);

  return (
    <div className="w-full flex justify-center pointer-events-none">
      <svg
        ref={svgRef}
        viewBox="0 0 900 260"
        width={width}
        height={(width * 260) / 900}
        role="img"
        aria-hidden="true"
        className="max-w-full"
      >
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* Left Factory */}
        <g transform="translate(60,20)">
          <foreignObject x="0" y="0" width="120" height="120">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                width: "120px",
                height: "120px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <MdFactory style={{ color: "#FACC15", width: 84, height: 84 }} />
            </div>
          </foreignObject>

          <text
            x="60"
            y="145"
            textAnchor="middle"
            fontFamily="Inter, Poppins, sans-serif"
            fontSize="14"
            fill="#ffffff"
            fontWeight="600"
          >
            FACTORY
          </text>
        </g>

        {/* Right Cafe */}
        <g transform="translate(720,80)">
          <foreignObject x="0" y="0" width="120" height="120">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                width: "120px",
                height: "120px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <FaStore style={{ color: "#FACC15", width: 84, height: 84 }} />
            </div>
          </foreignObject>

          <text
            x="60"
            y="145"
            textAnchor="middle"
            fontFamily="Inter, Poppins, sans-serif"
            fontSize="14"
            fill="#ffffff"
            fontWeight="600"
          >
            CAFE
          </text>
        </g>

        {/* NEW Straight S-curve Path */}
        <path
          id="motionPath"
          ref={pathRef}
          d="M140 60 C 300 60, 300 180, 460 180 S 620 60, 760 60"
          fill="none"
          stroke="none"
        />

        {/* Trail shown behind truck */}
        <path
          id="trail"
          ref={trailRef}
          d="M140 60 C 300 60, 300 180, 460 180 S 620 60, 760 60"
          fill="none"
          stroke="#ffffff"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.98"
        />

        {/* Truck */}
        <g id="truckGroup" ref={truckGroupRef} filter="url(#shadow)">
          <foreignObject x="0" y="0" width="80" height="50">
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                width: "80px",
                height: "50px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <FaTruck style={{ color: "#FACC15", width: 64, height: 42 }} />
            </div>
          </foreignObject>
        </g>
      </svg>
    </div>
  );
}
