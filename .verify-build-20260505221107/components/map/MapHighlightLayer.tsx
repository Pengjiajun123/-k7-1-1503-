"use client";

import { AnimatePresence, motion } from "framer-motion";
import { petHighlights } from "@/data/pet";
import type { MapHighlight } from "@/types/map";
import type { ThemeKey } from "@/types/theme";

type MapHighlightLayerProps = {
  activeTheme: ThemeKey;
  highlights?: MapHighlight[];
};

export function MapHighlightLayer({
  activeTheme,
  highlights
}: MapHighlightLayerProps) {
  const visibleHighlights = highlights ?? (activeTheme === "pet" ? petHighlights : []);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <AnimatePresence>
        {visibleHighlights.map((highlight) => (
          <motion.div
            key={highlight.id}
            className="absolute rounded-lg border border-clay/30 bg-claySubtle/60"
            style={{
              left: `${highlight.position.x * 100}%`,
              top: `${highlight.position.y * 100}%`,
              width: `${highlight.size.width * 100}%`,
              height: `${highlight.size.height * 100}%`
            }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.32, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
