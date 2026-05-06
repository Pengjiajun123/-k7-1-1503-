"use client";

import type { ReactNode } from "react";

type NodeLayerProps = {
  children: ReactNode;
};

export function NodeLayer({ children }: NodeLayerProps) {
  return <div className="absolute inset-0 z-30">{children}</div>;
}
