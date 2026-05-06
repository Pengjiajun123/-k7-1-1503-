"use client";

import { AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { ArtworkInfoCard } from "@/components/artwork/ArtworkInfoCard";
import { ArtworkInspirationCard } from "@/components/artwork/ArtworkInspirationCard";
import { ArtworkNodeMarker } from "@/components/artwork/ArtworkNodeMarker";
import { InfoOverlay } from "@/components/map/InfoOverlay";
import { MapHighlightLayer } from "@/components/map/MapHighlightLayer";
import { NodeLayer } from "@/components/map/NodeLayer";
import { PetSummary } from "@/components/pet/PetSummary";
import { foodArtworkNodes, foodHighlights, foodSummary } from "@/data/food";
import type { ArtworkPanel } from "@/types/artwork";

export function FoodThemeController() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<ArtworkPanel>("artwork");
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => foodArtworkNodes.find((node) => node.id === activeNode) ?? null,
    [activeNode]
  );
  const isComplete = visitedNodes.length === foodArtworkNodes.length;

  function handleSelectNode(nodeId: string) {
    setActiveNode(nodeId);
    setActivePanel("artwork");
    setVisitedNodes((current) =>
      current.includes(nodeId) ? current : [...current, nodeId]
    );
  }

  return (
    <>
      <MapHighlightLayer activeTheme="food" highlights={foodHighlights} />

      <NodeLayer>
        {foodArtworkNodes.map((node) => (
          <ArtworkNodeMarker
            key={node.id}
            node={node}
            active={node.id === activeNode}
            visited={visitedNodes.includes(node.id)}
            onSelect={handleSelectNode}
          />
        ))}
      </NodeLayer>

      <AnimatePresence mode="wait">
        <InfoOverlay
          key={selectedNode?.id ?? "food-intro"}
          eyebrow={
            selectedNode
              ? `${selectedNode.category}｜${selectedNode.era ?? "待补充"}`
              : "妈妈做的饭菜｜温度"
          }
          title={selectedNode ? selectedNode.title : "点击餐桌的交互点"}
          description={
            selectedNode
              ? "先阅读古画雅赏，再进入饭菜记忆里的温度。"
              : "温度板块目前保留餐桌这一处节点，从宫廷宴乐进入家中饭菜的双层叙事。"
          }
        >
          <div className="mb-4 flex gap-2">
            {foodArtworkNodes.map((node) => (
              <span
                key={node.id}
                className={[
                  "h-2 flex-1 rounded-full",
                  visitedNodes.includes(node.id) ? "bg-clay" : "bg-mist"
                ].join(" ")}
              />
            ))}
          </div>
          <AnimatePresence mode="wait">
            {selectedNode && activePanel === "artwork" ? (
              <ArtworkInfoCard
                key={`${selectedNode.id}-artwork`}
                node={selectedNode}
                onNext={() => setActivePanel("inspiration")}
              />
            ) : null}
            {selectedNode && activePanel === "inspiration" ? (
              <ArtworkInspirationCard
                key={`${selectedNode.id}-inspiration`}
                node={selectedNode}
                onBack={() => setActivePanel("artwork")}
              />
            ) : null}
          </AnimatePresence>
          <PetSummary visible={isComplete} summary={foodSummary} />
        </InfoOverlay>
      </AnimatePresence>
    </>
  );
}
