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
import {
  familyArtworkNodes,
  familyHighlights,
  familySummary
} from "@/data/family";
import type { ArtworkPanel } from "@/types/artwork";

export function FamilyThemeController() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<ArtworkPanel>("artwork");
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => familyArtworkNodes.find((node) => node.id === activeNode) ?? null,
    [activeNode]
  );
  const isComplete = visitedNodes.length === familyArtworkNodes.length;

  function handleSelectNode(nodeId: string) {
    setActiveNode(nodeId);
    setActivePanel("artwork");
    setVisitedNodes((current) =>
      current.includes(nodeId) ? current : [...current, nodeId]
    );
  }

  return (
    <>
      <MapHighlightLayer activeTheme="family" highlights={familyHighlights} />

      <NodeLayer>
        {familyArtworkNodes.map((node) => (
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
          key={selectedNode?.id ?? "family-intro"}
          eyebrow={
            selectedNode
              ? `${selectedNode.category}｜${selectedNode.era ?? "待补充"}`
              : "家庭的合影｜共同体"
          }
          title={selectedNode ? selectedNode.title : "点击合影的交互点"}
          description={
            selectedNode
              ? "先阅读古画雅赏，再进入全家福里的共同体记忆。"
              : "共同体板块目前保留家庭合影这一处节点，从兄弟会棋进入今日全家福的双层叙事。"
          }
        >
          <div className="mb-4 flex gap-2">
            {familyArtworkNodes.map((node) => (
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
          <PetSummary visible={isComplete} summary={familySummary} />
        </InfoOverlay>
      </AnimatePresence>
    </>
  );
}
