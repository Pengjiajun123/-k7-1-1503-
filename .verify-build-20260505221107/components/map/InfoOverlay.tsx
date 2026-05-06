"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type InfoOverlayProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function InfoOverlay({
  eyebrow,
  title,
  description,
  children
}: InfoOverlayProps) {
  return (
    <motion.aside
      className="info-overlay absolute z-40 overflow-y-auto rounded-lg border border-mist bg-sand/92 p-4 shadow-float backdrop-blur sm:p-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
    >
      <p className="text-xs font-semibold uppercase text-clay">{eyebrow}</p>
      <h3 className="mt-2 text-xl font-semibold leading-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-cocoa">{description}</p>
      {children ? <div className="mt-4">{children}</div> : null}
    </motion.aside>
  );
}
