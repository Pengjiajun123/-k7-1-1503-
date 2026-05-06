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
import { deskArtworkNodes, deskHighlights, deskSummary } from "@/data/desk";
import type { ArtworkPanel } from "@/types/artwork";

export function DeskThemeController() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<ArtworkPanel>("artwork");
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => deskArtworkNodes.find((node) => node.id === activeNode) ?? null,
    [activeNode]
  );
  const isComplete = visitedNodes.length === deskArtworkNodes.length;

  function handleSelectNode(nodeId: string) {
    setActiveNode(nodeId);
    setActivePanel("artwork");
    setVisitedNodes((current) =>
      current.includes(nodeId) ? current : [...current, nodeId]
    );
  }

  return (
    <>
      <MapHighlightLayer activeTheme="desk" highlights={deskHighlights} />

      <NodeLayer>
        {deskArtworkNodes.map((node) => (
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
          key={selectedNode?.id ?? "desk-intro"}
          eyebrow={
            selectedNode
              ? `${selectedNode.category}｜${selectedNode.era ?? "待补充"}`
              : "我的书桌｜成长"
          }
          title={selectedNode ? selectedNode.title : "点击书桌的交互点"}
          description={
            selectedNode
              ? "先阅读古画雅赏，再进入自己的书桌记忆。"
              : "成长板块目前保留书桌这一处节点，从明代文人书房进入自己的伏案时光。"
          }
        >
          <div className="mb-4 flex gap-2">
            {deskArtworkNodes.map((node) => (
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
          <PetSummary visible={isComplete} summary={deskSummary} />
        </InfoOverlay>
      </AnimatePresence>
    </>
  );
}
