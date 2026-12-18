import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const NODES = [
  { id: "git", cx: 88, cy: 112, label: "git push", color: "#60A5FA", pulseDelay: "0s" },
  { id: "gw", cx: 238, cy: 112, label: "gateway", color: "#38BDF8", pulseDelay: "0.4s" },
  { id: "queue", cx: 312, cy: 196, label: "worker", color: "#60A5FA", pulseDelay: "0.8s" },
  { id: "api", cx: 438, cy: 196, label: "service", color: "#38BDF8", pulseDelay: "1.1s" },
  { id: "db", cx: 518, cy: 112, label: "postgres", color: "#4ADE80", pulseDelay: "1.5s" },
  { id: "ci", cx: 438, cy: 304, label: "codeql", color: "#4ADE80", pulseDelay: "1.9s" },
  { id: "docker", cx: 212, cy: 296, label: "docker", color: "#60A5FA", pulseDelay: "2.2s" },
];

export default function HeroPipelineSvg() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shiftX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.5 });
  const shiftY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.5 });

  // Pause SVG flow keyframes when scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle GPU-only pointer parallax on desktop Hero section
  useEffect(() => {
    if (prefersReducedMotion) {
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }

    const section = containerRef.current?.closest("section");
    if (!section) return undefined;

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      const rect = section.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      rawX.set(nx * -14);
      rawY.set(ny * -10);
    };

    const onPointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] overflow-hidden lg:block ${
        !inView ? "svg-flow-paused" : ""
      }`}
    >
      {/* Radial mask blends the blueprint seamlessly into #090B0E canvas */}
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 84% 82% at 78% 48%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.42) 60%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 82% at 78% 48%, rgba(0,0,0,0.95) 28%, rgba(0,0,0,0.42) 60%, transparent 90%)",
        }}
      >
        <motion.svg
          viewBox="0 0 600 400"
          width="600"
          height="400"
          fill="none"
          style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
          className="h-full w-full opacity-[0.68] will-change-transform"
        >
          {/* Base structural connections */}
          <g stroke="#1E2530" strokeWidth="1.25">
            <path d="M88 112H238L312 196H438L518 112" />
            <path d="M88 112V226L212 296H438V196" />
            <path d="M238 112H518" />
            <path d="M312 196L212 296" />
          </g>

          {/* Animated telemetry flow streams (stroke-dashoffset only) */}
          <path
            d="M88 112H238L312 196H438L518 112"
            stroke="#60A5FA"
            strokeOpacity="0.6"
            strokeWidth="1.4"
            className="svg-flow-line"
          />
          <path
            d="M212 296H438V196"
            stroke="#38BDF8"
            strokeOpacity="0.48"
            strokeWidth="1.25"
            className="svg-flow-line svg-flow-line-slow"
          />
          <path
            d="M238 112H518"
            stroke="#4ADE80"
            strokeOpacity="0.32"
            strokeWidth="1.15"
            className="svg-flow-line svg-flow-line-slow"
          />

          {/* Compact coordinate ticks */}
          <g stroke="#2E3949" strokeWidth="1" opacity="0.55">
            <path d="M160 108v8M156 112h8" />
            <path d="M376 192v8M372 196h8" />
            <path d="M324 292v8M320 296h8" />
          </g>

          {/* Pipeline Nodes */}
          {NODES.map((node) => (
            <g key={node.id}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="14"
                fill={node.color}
                fillOpacity="0.08"
                className="svg-pulse-dot"
                style={{ animationDelay: node.pulseDelay }}
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r="6.5"
                fill="#10141A"
                stroke={node.color}
                strokeWidth="1.5"
              />
              <circle cx={node.cx} cy={node.cy} r="2.2" fill={node.color} />
              <text
                x={node.cx}
                y={node.cy + 24}
                textAnchor="middle"
                fill="#7C8EA3"
                fontSize="10"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                letterSpacing="0.04em"
              >
                {node.label}
              </text>
            </g>
          ))}
        </motion.svg>
      </div>
    </div>
  );
}
