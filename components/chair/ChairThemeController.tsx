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
import { chairArtworkNodes, chairHighlights, chairSummary } from "@/data/chair";
import type { ArtworkPanel } from "@/types/artwork";

export function ChairThemeController() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<ArtworkPanel>("artwork");
  const [visitedNodes, setVisitedNodes] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => chairArtworkNodes.find((node) => node.id === activeNode) ?? null,
    [activeNode]
  );
  const isComplete = visitedNodes.length === chairArtworkNodes.length;

  function handleSelectNode(nodeId: string) {
    setActiveNode(nodeId);
    setActivePanel("artwork");
    setVisitedNodes((current) =>
      current.includes(nodeId) ? current : [...current, nodeId]
    );
  }

  return (
    <>
      <MapHighlightLayer activeTheme="chair" highlights={chairHighlights} />

      <NodeLayer>
        {chairArtworkNodes.map((node) => (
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
          key={selectedNode?.id ?? "chair-intro"}
          eyebrow={
            selectedNode
              ? `${selectedNode.category}｜${selectedNode.era ?? "待补充"}`
              : "圈椅与坐姿｜安顿"
          }
          title={selectedNode ? selectedNode.title : "点击过渡角落的交互点"}
          description={
            selectedNode
              ? "先阅读明代圈椅的形制，再进入家中木椅的片刻停留。"
              : "安顿板块目前保留圈椅这一处节点，从明代坐具进入家中可供身体停放的角落。"
          }
        >
          <div className="mb-4 flex gap-2">
            {chairArtworkNodes.map((node) => (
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
          <PetSummary visible={isComplete} summary={chairSummary} />
        </InfoOverlay>
      </AnimatePresence>
    </>
  );
}
