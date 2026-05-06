"use client";

import { motion } from "framer-motion";
import { petSummary } from "@/data/pet";

type PetSummaryProps = {
  visible: boolean;
  summary?: {
    title: string;
    text: string;
  };
};

export function PetSummary({ visible, summary = petSummary }: PetSummaryProps) {
  if (!visible) {
    return null;
  }

  return (
    <motion.div
      className="mt-4 rounded-lg border border-clay/30 bg-claySubtle p-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
    >
      <p className="text-xs font-semibold text-clayActive">{summary.title}</p>
      <p className="mt-2 text-base font-medium leading-7 text-ink">{summary.text}</p>
    </motion.div>
  );
}
