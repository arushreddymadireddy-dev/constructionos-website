"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is ConstructionOS on the Play Store or App Store?",
    a: "Not yet - we're still in pilot. Right now it runs as a web app that opens straight from a link (works on any phone's browser), and there's an early Android test build we can share directly for a closer-to-native experience. A proper Play Store and App Store release is planned once pilot feedback is in.",
  },
  {
    q: "Do workers need a fancy phone for this?",
    a: "No. Any phone with a browser and a working data connection works for checking in, starting equipment, and submitting reports. The GPS tracking feature needs location access, which is a standard permission on any Android or iOS phone.",
  },
  {
    q: "Can I manage more than one site?",
    a: "Yes - switch between as many sites as you run, each with its own team, equipment, and reports, all from one account.",
  },
  {
    q: "Is my company's data visible to other companies using ConstructionOS?",
    a: "No. Every owner's data - sites, workers, equipment, reports - is fully isolated from every other account on the platform, enforced at the server level, not just hidden in the interface.",
  },
  {
    q: "What happens to the GPS tracking if a worker closes the app?",
    a: "In the native Android app, tracking keeps running in the background as long as the app isn't fully force-closed. In the plain web version, tracking is active while that browser tab is open - closing it pauses tracking, the same way any website works.",
  },
  {
    q: "What does 'free during pilot' actually mean?",
    a: "Every feature, with no limits on sites, workers, or equipment, at no cost, while ConstructionOS is being tested with a small number of contractors. Pricing for a full launch hasn't been set yet.",
  },
];

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-border"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="font-semibold text-ink group-hover:text-amber-strong transition-colors">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-ink-faint" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p className="text-ink-soft text-sm leading-relaxed pb-5 pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="bg-paper py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-ink-faint">FAQ</span>
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-ink mt-3">
            Questions site owners actually ask.
          </h2>
        </motion.div>

        <div>
          {faqs.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
