"use client";

import { useMemo, useState } from "react";
import { MainStage } from "@/components/layout/MainStage";
import { Sidebar } from "@/components/layout/Sidebar";
import { themes } from "@/data/themes";
import type { ThemeKey } from "@/types/theme";

export default function HomePage() {
  const [activeTheme, setActiveTheme] = useState<ThemeKey>(null);
  const activeThemeData = useMemo(
    () => themes.find((theme) => theme.id === activeTheme) ?? null,
    [activeTheme]
  );

  return (
    <main className="min-h-dvh bg-cream text-ink">
      <div className="flex min-h-dvh flex-col lg:flex-row">
        <Sidebar
          activeTheme={activeTheme}
          onThemeChange={setActiveTheme}
          themes={themes}
        />
        <MainStage activeTheme={activeTheme} activeThemeData={activeThemeData} />
      </div>
    </main>
  );
}
