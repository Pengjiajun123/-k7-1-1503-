"use client";

import { motion } from "framer-motion";
import type { PetNode, PetNodeId } from "@/types/pet";

type PetNodeMarkerProps = {
  node: PetNode;
  active: boolean;
  visited: boolean;
  onSelect: (id: PetNodeId) => void;
};

export function PetNodeMarker({
  node,
  active,
  visited,
  onSelect
}: PetNodeMarkerProps) {
  return (
    <motion.button
      type="button"
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2"
      style={{
        left: `${node.position.x * 100}%`,
        top: `${node.position.y * 100}%`
      }}
      onClick={() => onSelect(node.id)}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.96 }}
      aria-label={`查看${node.label}的宠物记忆`}
    >
      <span
        className={[
          "absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full",
          active ? "bg-clay/25" : "bg-clay/10"
        ].join(" ")}
      />
      <motion.span
        className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-clay"
        animate={{
          opacity: active ? [0.2, 0.58, 0.2] : [0.16, 0.32, 0.16],
          scale: active ? [0.82, 1.22, 0.82] : [0.82, 1.06, 0.82]
        }}
        transition={{ duration: active ? 1.4 : 2.2, repeat: Infinity }}
      />
      <span
        className={[
          "relative block h-4 w-4 rounded-full border-2 border-cream shadow-accent",
          visited ? "bg-clayActive" : "bg-clay",
          active ? "ring-4 ring-clay/25" : ""
        ].join(" ")}
      />
      <span className="absolute left-1/2 top-7 min-w-max -translate-x-1/2 rounded-full bg-sand px-3 py-1 text-xs font-medium text-cocoa shadow-warm">
        {node.label}
      </span>
    </motion.button>
  );
}
