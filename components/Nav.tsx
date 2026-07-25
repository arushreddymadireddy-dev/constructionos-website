"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, HardHat } from "lucide-react";

const APP_URL = "https://constructionos-frontend.vercel.app";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} className="relative text-sm font-medium text-on-dark-soft hover:text-on-dark transition-colors group py-1">
      {label}
      <motion.span
        className="absolute left-0 -bottom-0.5 h-px bg-amber"
        initial={{ width: 0 }}
        whileHover={{ width: "100%" }}
        transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      />
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  const bgOpacity = useTransform(scrollY, [0, 80], [0.4, 0.92]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.08]);
  const backgroundColor = useTransform(
    bgOpacity,
    (v) => `rgba(12, 15, 22, ${v})`
  );
  const borderColor = useTransform(
    borderOpacity,
    (v) => `rgba(255, 255, 255, ${v})`
  );

  return (
    <motion.header
      style={{ backgroundColor, borderBottomColor: borderColor }}
      className="sticky top-0 z-50 backdrop-blur-lg border-b"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber/10 flex items-center justify-center">
            <HardHat size={16} className="text-amber" />
          </div>
          <span className="font-extrabold text-lg tracking-tight text-on-dark">
            Construction<span className="text-amber">OS</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.href} label={l.label} href={l.href} />
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={`${APP_URL}/login`}
            className="text-sm font-medium text-on-dark-soft hover:text-on-dark transition-colors px-2"
          >
            Log in
          </a>
          <motion.a
            href={`${APP_URL}/signup`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="text-sm font-semibold bg-amber text-amber-ink rounded-full px-4 py-2 hover:bg-amber-strong transition-colors shadow-[var(--shadow-amber)]"
          >
            Get started free
          </motion.a>
        </div>

        <button
          className="md:hidden text-on-dark p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="md:hidden border-t border-white/[0.06] px-5 py-4 flex flex-col gap-4 bg-dark"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-on-dark-soft"
            >
              {l.label}
            </a>
          ))}
          <div className="border-t border-white/[0.06] pt-4 flex flex-col gap-3">
            <a href={`${APP_URL}/login`} className="text-sm font-medium text-on-dark-soft">
              Log in
            </a>
            <a
              href={`${APP_URL}/signup`}
              className="text-sm font-semibold bg-amber text-amber-ink rounded-full px-4 py-2.5 text-center"
            >
              Get started free
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
