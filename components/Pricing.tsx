"use client";

import { motion, type Variants } from "framer-motion";
import { Check, ArrowRight, Mail } from "lucide-react";

const APP_URL = "https://constructionos-frontend.vercel.app";
const CONTACT_EMAIL = "arushreddymadireddy@gmail.com";

const included = [
  "Unlimited sites and equipment",
  "Unlimited worker and supervisor accounts",
  "Live GPS equipment tracking",
  "Daily site reports with photos",
  "Monthly attendance and usage reports",
  "Direct support from the founder",
];

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const listItem: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

export function Pricing() {
  return (
    <section id="pricing" className="bg-dark py-20 sm:py-28 relative overflow-hidden">
      <motion.div
        className="absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.12] blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--amber), transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-3xl mx-auto px-5 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-on-dark-soft">
            Pricing
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-on-dark mt-3">
            Free during early access.
          </h2>
          <p className="text-on-dark-soft mt-4 text-lg max-w-xl mx-auto leading-relaxed">
            ConstructionOS is in pilot with a small number of contractors right
            now. Every feature is free while we build alongside real sites.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="relative bg-dark-elevated border border-white/10 rounded-[var(--radius-lg)] p-8 sm:p-10 group"
        >
          {/* Subtle breathing glow border */}
          <motion.div
            className="absolute -inset-px rounded-[var(--radius-lg)] pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, rgba(245,165,36,0.25), transparent 40%, transparent 60%, rgba(245,165,36,0.15))",
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative">
            <div className="flex items-baseline justify-between mb-1">
              <h3 className="font-bold text-2xl text-on-dark">Pilot Program</h3>
              <span className="font-extrabold text-3xl text-amber">Free</span>
            </div>
            <p className="text-on-dark-soft text-sm mb-7">
              For contractors trying ConstructionOS on a real site.
            </p>

            <motion.ul
              variants={list}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-col gap-3 mb-8"
            >
              {included.map((thing) => (
                <motion.li
                  key={thing}
                  variants={listItem}
                  className="flex items-start gap-3 text-sm text-on-dark"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={12} className="text-emerald" />
                  </span>
                  {thing}
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              href={`${APP_URL}/signup`}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              className="relative flex items-center justify-center gap-2 w-full bg-amber text-amber-ink font-semibold rounded-[var(--radius-sm)] px-6 py-3.5 overflow-hidden shadow-[var(--shadow-amber)]"
            >
              {/* Shimmer sweep on hover */}
              <motion.span
                className="absolute inset-0 -translate-x-full"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.5) 50%, transparent 70%)",
                }}
                variants={{ hover: { translateX: "200%" } }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              />
              <span className="relative">Start free</span>
              <ArrowRight size={18} className="relative" />
            </motion.a>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-on-dark-soft text-sm mt-8"
        >
          Running a large contracting business with different needs?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-amber hover:underline inline-flex items-center gap-1"
          >
            <Mail size={13} />
            Get in touch
          </a>
        </motion.p>
      </div>
    </section>
  );
}
