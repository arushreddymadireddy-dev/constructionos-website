"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HeroMapVisual } from "./HeroMapVisual";

const APP_URL = "https://constructionos-frontend.vercel.app";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] },
  },
};

export function Hero() {
  return (
    <section id="top" className="relative bg-dark overflow-hidden">
      <motion.div
        className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.15] blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--amber), transparent 70%)" }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.2, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 relative">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-1.5 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald beacon-dot" />
              <span className="text-xs font-medium text-on-dark-soft">
                Now accepting pilot partners
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] tracking-tight text-on-dark"
            >
              Your sites, workers, and equipment.{" "}
              <span className="text-amber">One screen.</span>
            </motion.h1>

            <motion.p variants={item} className="mt-6 text-lg text-on-dark-soft leading-relaxed max-w-lg">
              ConstructionOS replaces the WhatsApp groups and paper registers
              running most sites today - real-time attendance, live GPS on
              every machine, and daily site reports your supervisors actually
              send.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-col sm:flex-row gap-3.5">
              <motion.a
                href={`${APP_URL}/signup`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center justify-center gap-2 bg-amber text-amber-ink font-semibold rounded-[var(--radius-sm)] px-7 py-3.5 hover:bg-amber-strong transition-colors shadow-[var(--shadow-amber)]"
              >
                Get started free
                <ArrowRight size={18} />
              </motion.a>
              <motion.a
                href="#how-it-works"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center justify-center gap-2 border border-white/15 text-on-dark font-semibold rounded-[var(--radius-sm)] px-7 py-3.5 hover:bg-white/5 transition-colors"
              >
                See how it works
              </motion.a>
            </motion.div>

            <motion.p variants={item} className="mt-5 text-xs text-on-dark-soft/70">
              Free during early access. No card required.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
          >
            <HeroMapVisual />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.6 }}
              className="text-center text-xs text-on-dark-soft/60 mt-3 font-mono"
            >
              Live equipment location, updating in real time
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
