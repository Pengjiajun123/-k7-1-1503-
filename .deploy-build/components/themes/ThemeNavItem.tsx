"use client";

import { motion } from "framer-motion";
import type { Theme, ThemeKey } from "@/types/theme";

type ThemeNavItemProps = {
  theme: Theme;
  isActive: boolean;
  onSelect: (theme: ThemeKey) => void;
};

export function ThemeNavItem({
  theme,
  isActive,
  onSelect
}: ThemeNavItemProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(theme.id)}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      className={[
        "group w-full rounded-lg border p-4 text-left transition-colors backdrop-blur-md",
        isActive
          ? "border-clay/80 bg-claySubtle/85 text-ink shadow-accent"
          : "border-white/20 bg-white/10 text-white hover:border-white/40 hover:bg-white/20"
      ].join(" ")}
      aria-pressed={isActive}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold leading-6">{theme.title}</p>
          <p
            className={[
              "mt-1 text-sm",
              isActive ? "text-cocoa" : "text-white/70"
            ].join(" ")}
          >
            {theme.description}
          </p>
        </div>
        <span
          className={[
            "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium",
            isActive
              ? "bg-clay text-cream"
              : "bg-white/15 text-white/85"
          ].join(" ")}
        >
          {theme.keyword}
        </span>
      </div>
      <div
        className={[
          "mt-3 h-1 w-full rounded-full",
          isActive ? "bg-clay" : "bg-white/20"
        ].join(" ")}
      />
    </motion.button>
  );
}
