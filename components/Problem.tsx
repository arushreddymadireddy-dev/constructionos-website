"use client";

import { motion, type Variants } from "framer-motion";
import { MessageCircleQuestion, FileQuestion, MapPinOff } from "lucide-react";

const problems = [
  {
    icon: MessageCircleQuestion,
    title: "Attendance lives in someone's memory",
    body: "\u201cWho showed up at Site B today?\u201d means calling the supervisor and hoping they remember. Payroll disputes drag on for days.",
  },
  {
    icon: MapPinOff,
    title: "Equipment goes missing between sites",
    body: "An excavator that should be at Site A shows up idle at Site C. Nobody notices until the fuel bill or the schedule slips.",
  },
  {
    icon: FileQuestion,
    title: "Progress updates are a WhatsApp photo dump",
    body: "Site photos and updates scattered across group chats, impossible to search, and gone the moment someone leaves the group.",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } },
};

export function Problem() {
  return (
    <section className="bg-concrete py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-ink-faint">
            The problem
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl tracking-tight text-ink mt-3">
            Most sites run on memory, phone calls, and hope.
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid sm:grid-cols-3 gap-6"
        >
          {problems.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="bg-paper rounded-[var(--radius-md)] border border-border p-6 hover:shadow-lg hover:border-ink/10 transition-shadow"
            >
              <motion.div
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-10 h-10 rounded-xl bg-ink/[0.05] flex items-center justify-center mb-4"
              >
                <p.icon size={18} className="text-ink-soft" />
              </motion.div>
              <h3 className="font-semibold text-lg text-ink mb-2">{p.title}</h3>
              <p className="text-ink-soft text-sm leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
