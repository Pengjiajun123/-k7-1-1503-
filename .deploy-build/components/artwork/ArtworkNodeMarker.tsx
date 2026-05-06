"use client";

import { motion } from "framer-motion";
import type { ArtworkNode } from "@/types/artwork";

type ArtworkNodeMarkerProps = {
  node: ArtworkNode;
  active: boolean;
  visited: boolean;
  onSelect: (id: string) => void;
};

export function ArtworkNodeMarker({
  node,
  active,
  visited,
  onSelect
}: ArtworkNodeMarkerProps) {
  return (
    <motion.button
      type="button"
      className="absolute z-40 -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
      style={{
        left: `${node.position.x * 100}%`,
        top: `${node.position.y * 100}%`
      }}
      onClick={() => onSelect(node.id)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      aria-label={`查看艺术品：${node.title}`}
    >
      <span
        className={[
          "absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-14 sm:w-14",
          active ? "bg-clay/25" : "bg-clay/10"
        ].join(" ")}
      />
      <motion.span
        className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay sm:h-14 sm:w-14"
        animate={{
          opacity: active ? [0.24, 0.6, 0.24] : [0.14, 0.28, 0.14],
          scale: active ? [0.82, 1.2, 0.82] : [0.84, 1.06, 0.84]
        }}
        transition={{ duration: active ? 1.45 : 2.4, repeat: Infinity }}
      />
      <span
        className={[
          "relative grid h-7 w-7 place-items-center rounded-full border-2 border-cream shadow-accent sm:h-5 sm:w-5",
          visited ? "bg-clayActive" : "bg-clay",
          active ? "ring-4 ring-clay/25" : ""
        ].join(" ")}
      >
        <span className="h-2 w-2 rounded-full bg-cream sm:h-1.5 sm:w-1.5" />
      </span>
      <span className="absolute left-1/2 top-9 min-w-max -translate-x-1/2 rounded-full bg-sand px-3 py-1 text-xs font-medium text-cocoa shadow-warm sm:top-8">
        {node.category}
      </span>
    </motion.button>
  );
}
