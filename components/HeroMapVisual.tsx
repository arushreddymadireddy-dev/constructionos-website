"use client";

import { motion } from "framer-motion";
import { useTilt } from "@/hooks/useTilt";

/**
 * The page's signature element: a stylized, abstract site map with the
 * road drawing itself in on load, then a beacon continuously traveling
 * it - an honest preview of the real product's live GPS equipment
 * tracking, not a generic illustration. Subtle cursor-tilt and a slow
 * floating motion give it the "alive" feel of a premium product hero.
 */
export function HeroMapVisual() {
  const roadPath = "M 40 210 C 110 90, 200 260, 280 140 S 420 40, 470 130";
  const roadPath2 = "M 60 40 C 140 120, 90 200, 180 260";

  const { ref, rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(5);

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full aspect-[3/2] rounded-[var(--radius-lg)] bg-steel border border-steel-line overflow-hidden shadow-lg"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06]"
          viewBox="0 0 500 300"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="300" stroke="white" strokeWidth="1" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="500" y2={i * 50} stroke="white" strokeWidth="1" />
          ))}
        </svg>

        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 300" preserveAspectRatio="none">
          <motion.path
            d={roadPath}
            fill="none"
            stroke="#3a4759"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
          />
          <motion.path
            d={roadPath2}
            fill="none"
            stroke="#3a4759"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.6 }}
          />
        </svg>

        <motion.div
          className="absolute"
          style={{ left: "12%", top: "13%" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 0.4 }}
        >
          <motion.div
            className="w-2.5 h-2.5 rounded-full bg-on-dark-soft/50"
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          />
        </motion.div>
        <motion.div
          className="absolute"
          style={{ left: "34%", top: "83%" }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.4 }}
        >
          <motion.div
            className="w-2.5 h-2.5 rounded-full bg-on-dark-soft/50"
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: 1.2 }}
          />
        </motion.div>

        <motion.div
          className="absolute w-4 h-4 -ml-2 -mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
          style={{
            offsetPath: `path("${roadPath}")`,
            offsetRotate: "0deg",
            animation: "hero-travel 9s linear infinite",
            animationDelay: "1.7s",
          }}
        >
          <div className="relative w-4 h-4">
            <div className="beacon-dot absolute inset-0 rounded-full bg-amber" />
            <div className="absolute top-1/2 left-full ml-2 -translate-y-1/2 whitespace-nowrap bg-dark-elevated border border-steel-line rounded-full px-2.5 py-1 text-[11px] font-mono font-medium text-on-dark shadow-md">
              EX-2001 &middot; Excavator
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes hero-travel {
          from {
            offset-distance: 0%;
          }
          to {
            offset-distance: 100%;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          div[style*="hero-travel"] {
            animation: none !important;
            offset-distance: 45% !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
