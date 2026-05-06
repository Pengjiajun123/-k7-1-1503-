"use client";

import type { Theme, ThemeKey } from "@/types/theme";
import { ThemeNavItem } from "@/components/themes/ThemeNavItem";
import { assetPath } from "@/lib/assetPath";

type SidebarProps = {
  themes: Theme[];
  activeTheme: ThemeKey;
  onThemeChange: (theme: ThemeKey) => void;
};

export function Sidebar({ themes, activeTheme, onThemeChange }: SidebarProps) {
  const active = themes.find((theme) => theme.id === activeTheme);

  return (
    <aside
      className="relative flex min-h-dvh w-full shrink-0 flex-col overflow-x-hidden overflow-y-auto bg-sidebar bg-cover bg-center px-5 py-6 text-white lg:h-dvh lg:w-[340px] lg:px-7 lg:py-8"
      style={{
        backgroundImage: `linear-gradient(rgba(13, 16, 13, 0.56), rgba(13, 16, 13, 0.64)), url('${assetPath("/assets/qianli-jiangshan.jpg")}')`
      }}
    >
      {/* 千里江山图背景 */}
      <div
        className="hidden"
        style={{
          backgroundImage: `url('${assetPath("/assets/qianli-jiangshan-fast.jpg")}')`
        }}
      />
      {/* 暗色遮罩，保证文字可读 */}
      <div className="hidden" />

      <div className="relative z-10 mb-7">
        <p className="mb-2 text-xs font-medium uppercase text-white/50">
          Phase 1 Prototype
        </p>
        <h1 className="text-3xl font-semibold leading-tight drop-shadow-md">家-K7-1-1503</h1>
        <p className="mt-3 text-sm leading-6 text-white/75 drop-shadow">
          选择一个主题，把中国古代艺术品安放进同一张家庭地图。
        </p>
      </div>

      <nav className="relative z-10 grid gap-3" aria-label="记忆主题">
        {themes.map((theme) => (
          <ThemeNavItem
            key={theme.id}
            theme={theme}
            isActive={theme.id === activeTheme}
            onSelect={onThemeChange}
          />
        ))}
      </nav>

      <div className="relative z-10 mt-6 rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur-md">
        <p className="text-xs font-medium uppercase text-white/50">
          当前状态
        </p>
        <p className="mt-2 text-sm leading-6 text-white/80">
          {active
            ? active.status === "ready"
              ? `正在浏览「${active.title}｜${active.keyword}」。`
              : `「${active.title}」已规划，当前先保留入口。`
            : "地图处于静态状态，尚未激活主题。"}
        </p>
      </div>

      <p className="relative z-10 mt-auto hidden pt-6 text-xs leading-5 text-white/45 lg:block">
        家庭成为展厅。每一个节点都是作品、空间与生活经验的交汇点。
      </p>
    </aside>
  );
}
