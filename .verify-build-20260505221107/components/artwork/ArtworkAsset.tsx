"use client";

import { motion } from "framer-motion";
import { assetPath } from "@/lib/assetPath";
import type { ArtworkNode } from "@/types/artwork";

type ArtworkAssetProps = {
  node: ArtworkNode;
};

export function ArtworkAsset({ node }: ArtworkAssetProps) {
  const imagePosition = node.imagePosition ?? node.position;

  return (
    <motion.figure
      className="absolute w-[210px] max-w-[36vw] overflow-hidden rounded-lg border border-mist bg-cream p-2 shadow-float sm:w-[280px] lg:w-[340px]"
      style={{
        left: `${imagePosition.x * 100}%`,
        top: `${imagePosition.y * 100}%`,
        translateX: "-50%",
        translateY: "-50%"
      }}
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: [4, 0, 4], scale: [1, 1.015, 1] }}
      exit={{ opacity: 0, y: 12, scale: 0.96 }}
      transition={{
        opacity: { duration: 0.28 },
        y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
        scale: { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <img
        src={assetPath(node.image)}
        alt={node.title}
        className="h-auto w-full rounded-md object-contain"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </motion.figure>
  );
}
