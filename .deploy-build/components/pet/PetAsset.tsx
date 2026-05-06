"use client";

import { motion } from "framer-motion";
import { assetPath } from "@/lib/assetPath";
import type { PetNode } from "@/types/pet";

type PetAssetProps = {
  node: PetNode;
};

const animationByNode = {
  entrance: {
    y: [6, 0, 6],
    scale: [1, 1.02, 1],
    duration: 2.6
  },
  sofa: {
    y: [0, -2, 0],
    scale: [1, 1.035, 1],
    duration: 3.2
  },
  bed: {
    y: [4, 0, 4],
    scale: [0.99, 1.015, 0.99],
    duration: 3.8
  }
} satisfies Record<PetNode["id"], { y: number[]; scale: number[]; duration: number }>;

export function PetAsset({ node }: PetAssetProps) {
  const motionSetting = animationByNode[node.id];

  return (
    <motion.img
      key={node.id}
      src={assetPath(node.asset)}
      alt={`${node.label}的猫`}
      className="absolute w-[190px] max-w-[34vw] select-none rounded-xl border-2 border-cream shadow-float sm:w-[260px] lg:w-[320px]"
      style={{
        left: `${node.assetPosition.x * 100}%`,
        top: `${node.assetPosition.y * 100}%`,
        translateX: "-50%",
        translateY: "-50%",
        objectFit: "cover",
        filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.16))"
      }}
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{
        opacity: 1,
        y: motionSetting.y,
        scale: motionSetting.scale
      }}
      exit={{ opacity: 0, y: 10, scale: 0.96 }}
      transition={{
        opacity: { duration: 0.28 },
        y: { duration: motionSetting.duration, repeat: Infinity, ease: "easeInOut" },
        scale: {
          duration: motionSetting.duration,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
    />
  );
}
