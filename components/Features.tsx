"use client";

import { motion, type Variants } from "framer-motion";
import { Users, Truck, FileText, Building2, BarChart3, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Real-time attendance",
    body: "Workers and supervisors check in and out from their phone. See who's on site right now, across every site, without a single phone call.",
  },
  {
    icon: Truck,
    title: "Live equipment GPS tracking",
    body: "Every machine's location updates automatically while it's being operated - no separate hardware, just the operator's phone.",
  },
  {
    icon: FileText,
    title: "Daily site reports with photos",
    body: "Supervisors log progress, labor count, and issues in minutes, with photos attached - searchable, permanent, never lost in a group chat.",
  },
  {
    icon: Building2,
    title: "Built for multiple sites",
    body: "Run five sites or fifty. Switch between them instantly, each with its own team, equipment, and reports - fully separated.",
  },
  {
    icon: BarChart3,
    title: "Monthly reports that write themselves",
    body: "Days present vs. absent per worker, hours used vs. idle per machine - generated automatically from what your team already does each day.",
  },
  {
    icon: ShieldCheck,
    title: "Every company's data, kept separate",
    body: "Each site owner's account is fully isolated - your data is never visible to another company using ConstructionOS, enforced at every level.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } },
};

export function Features() {
  return (
    <section id="features" className="bg-paper py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-ink-faint">
            What you get
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-ink mt-3">
            Everything a site owner actually needs to see.
          </h2>
          <p className="text-ink-soft mt-4 text-lg leading-relaxed">
            Not a bloated enterprise suite - the specific things that replace
            the calls, the guesswork, and the missing paperwork.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="rounded-[var(--radius-md)] border border-border p-6 hover:shadow-lg hover:border-amber/30 transition-shadow"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-11 h-11 rounded-xl bg-amber-soft flex items-center justify-center mb-4"
              >
                <f.icon size={20} className="text-amber-strong" />
              </motion.div>
              <h3 className="font-semibold text-lg text-ink mb-2">{f.title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
