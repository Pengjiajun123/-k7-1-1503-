"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { assetPath } from "@/lib/assetPath";

type MapBaseProps = {
  dimmed?: boolean;
};

export function MapBase({ dimmed = false }: MapBaseProps) {
  const mapSources = [
    "/assets/floorplan-render-fast.jpg",
    "/assets/floorplan-render-web.jpg",
    "/assets/map.png"
  ];
  const [sourceIndex, setSourceIndex] = useState(0);
  const mapSrc = mapSources[sourceIndex];

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden rounded-[18px] bg-[#e8e8e8] bg-contain bg-center bg-no-repeat sm:rounded-[24px]"
      style={{ backgroundImage: `url(${assetPath(mapSrc)})` }}
    >
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: dimmed ? 0.88 : 1,
          scale: dimmed ? 0.994 : 1
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath(mapSrc)}
          alt="3D 户型图"
          width={1740}
          height={1625}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-contain"
          draggable={false}
          onError={() =>
            setSourceIndex((current) =>
              Math.min(current + 1, mapSources.length - 1)
            )
          }
        />
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(217,119,87,0.06),transparent_30%),linear-gradient(180deg,rgba(250,248,245,0.08),rgba(74,69,67,0.03))]"
        animate={{ opacity: dimmed ? 0.7 : 0.4 }}
        transition={{ duration: 0.35 }}
      />

      <motion.div
        className="pointer-events-none absolute inset-0 bg-ink"
        animate={{ opacity: dimmed ? 0.06 : 0 }}
        transition={{ duration: 0.35 }}
      />
    </div>
  );
}
