"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ChairThemeController } from "@/components/chair/ChairThemeController";
import { DeskThemeController } from "@/components/desk/DeskThemeController";
import { FamilyThemeController } from "@/components/family/FamilyThemeController";
import { FlowerThemeController } from "@/components/flower/FlowerThemeController";
import { FoodThemeController } from "@/components/food/FoodThemeController";
import { InkThemeController } from "@/components/ink/InkThemeController";
import { PetThemeController } from "@/components/pet/PetThemeController";
import { TeaThemeController } from "@/components/tea/TeaThemeController";
import { InfoOverlay } from "@/components/map/InfoOverlay";
import { MapBase } from "@/components/map/MapBase";
import { MapHighlightLayer } from "@/components/map/MapHighlightLayer";
import { themes } from "@/data/themes";
import type { Theme, ThemeKey } from "@/types/theme";

type MainStageProps = {
  activeTheme: ThemeKey;
  activeThemeData: Theme | null;
};

export function MainStage({ activeTheme, activeThemeData }: MainStageProps) {
  const plannedTheme = activeThemeData?.status === "planned";
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!activeTheme) {
      return;
    }

    if (window.matchMedia("(max-width: 1023px)").matches) {
      stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeTheme]);

  return (
    <section
      ref={stageRef}
      className="flex-1 overflow-x-hidden overflow-y-auto p-3 sm:p-6 lg:h-dvh lg:p-8"
    >
      <div className="flex min-h-dvh flex-col lg:h-full lg:min-h-0">
        <header className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-clay">
              {activeThemeData?.keyword ?? "家庭空间"}
            </p>
            <h2 className="mt-1 text-2xl font-semibold leading-tight sm:text-3xl">
              {activeThemeData?.title ?? "立体家庭地图"}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-cocoa">
            {activeThemeData?.description ??
              "从左侧选择主题，进入一个带有房间结构与家具记忆的立体家庭场景。"}
          </p>
        </header>

        <motion.div
          className="map-grid map-stage relative flex min-h-[420px] flex-1 items-center justify-center overflow-auto rounded-[20px] border border-mist bg-sand p-2 shadow-warm sm:min-h-[520px] sm:rounded-[28px] sm:p-3 lg:min-h-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="map-canvas relative shrink-0">
            <MapBase dimmed={activeTheme !== null} />

            {activeTheme === "pet" ? (
              <PetThemeController />
            ) : activeTheme === "ink" ? (
              <InkThemeController />
            ) : activeTheme === "food" ? (
              <FoodThemeController />
            ) : activeTheme === "desk" ? (
              <DeskThemeController />
            ) : activeTheme === "family" ? (
              <FamilyThemeController />
            ) : activeTheme === "chair" ? (
              <ChairThemeController />
            ) : activeTheme === "tea" ? (
              <TeaThemeController />
            ) : activeTheme === "flower" ? (
              <FlowerThemeController />
            ) : (
              <>
                <MapHighlightLayer activeTheme={activeTheme} />
                <InfoOverlay
                  eyebrow={plannedTheme ? "已规划入口" : "等待选择"}
                  title={
                    plannedTheme
                      ? `${activeThemeData.title}｜${activeThemeData.keyword}`
                      : "请选择一个记忆主题"
                  }
                  description={
                    plannedTheme
                      ? "这个主题会在下一阶段补齐艺术品节点、作品信息和家庭摆放灵感。"
                      : `目前可完整体验 ${themes.length} 个数字策展模块，请从左侧选择一个主题。`
                  }
                />
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
