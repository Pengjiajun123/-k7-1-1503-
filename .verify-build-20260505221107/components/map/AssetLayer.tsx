"use client";

import type { ReactNode } from "react";

type AssetLayerProps = {
  children: ReactNode;
};

export function AssetLayer({ children }: AssetLayerProps) {
  return <div className="pointer-events-none absolute inset-0 z-20">{children}</div>;
}
