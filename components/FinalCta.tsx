"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";

const APP_URL = "https://constructionos-frontend.vercel.app";

function MagneticButton() {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={`${APP_URL}/signup`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center justify-center gap-2 mt-8 bg-amber text-amber-ink font-semibold rounded-[var(--radius-sm)] px-8 py-4 hover:bg-amber-strong transition-colors shadow-[var(--shadow-amber)]"
    >
      Get started free
      <ArrowRight size={18} />
    </motion.a>
  );
}

export function FinalCta() {
  return (
    <section className="bg-concrete py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-ink">
            See your sites the way you always wanted to.
          </h2>
          <p className="text-ink-soft mt-4 text-lg max-w-lg mx-auto leading-relaxed">
            Set up your first site in a few minutes. No card, no sales call,
            no commitment.
          </p>
          <MagneticButton />
        </motion.div>
      </div>
    </section>
  );
}
