"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Create your account",
    body: "Sign up as the site owner - no sales call, no waiting. Takes about a minute.",
  },
  {
    n: "02",
    title: "Add your site, equipment, and team",
    body: "Name your site, list your machines, and add your workers and supervisors with a phone number and password.",
  },
  {
    n: "03",
    title: "Your team checks in and works as normal",
    body: "Workers check in, start equipment assignments, and supervisors log daily reports - all from their own phone.",
  },
  {
    n: "04",
    title: "You see it all, live, from anywhere",
    body: "Attendance, equipment location, and reports update on your dashboard in real time - no more calling the site to find out what's happening.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
};

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-concrete py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-ink-faint">
            How it works
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-ink mt-3">
            Live in an afternoon, not a quarter.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 relative"
        >
          {/* Connecting line for larger screens - purely decorative */}
          <div className="hidden lg:block absolute top-[22px] left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {steps.map((s) => (
            <motion.div key={s.n} variants={item} className="relative">
              <motion.span
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="inline-block font-mono text-3xl font-bold text-amber/40"
              >
                {s.n}
              </motion.span>
              <h3 className="font-semibold text-lg text-ink mt-3 mb-2">{s.title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
