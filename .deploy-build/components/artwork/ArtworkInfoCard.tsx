"use client";

import { ArtworkCardImage } from "@/components/artwork/ArtworkCardImage";
import type { ArtworkNode } from "@/types/artwork";

type ArtworkInfoCardProps = {
  node: ArtworkNode;
  onNext: () => void;
};

export function ArtworkInfoCard({ node, onNext }: ArtworkInfoCardProps) {
  return (
    <section className="rounded-lg border border-mist bg-cream p-4">
      <p className="text-xs font-semibold text-clay">首张卡片｜作品页</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <h4 className="text-lg font-semibold leading-tight text-ink">{node.title}</h4>
        {node.era ? (
          <span className="rounded-full bg-claySubtle px-2.5 py-1 text-xs font-medium text-clayActive">
            {node.era}
          </span>
        ) : null}
      </div>
      {node.artworkMeta?.length ? (
        <div className="mt-2 space-y-1 text-sm font-medium text-warmGray">
          {node.artworkMeta.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      ) : null}
      <figure className="mt-3 overflow-hidden rounded-lg border border-mist bg-soft">
        <ArtworkCardImage
          src={node.image}
          alt={node.title}
          className="max-h-[420px] w-full object-contain"
          fallbackText="请把这张作品图保存到项目指定图片路径后，卡片会直接显示画面。"
        />
      </figure>
      <p className="mt-2 whitespace-pre-line text-sm leading-6 text-cocoa">
        {node.artworkInfo}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {node.keywords.map((keyword) => (
          <span
            key={keyword}
            className="rounded-full border border-mist bg-soft px-2.5 py-1 text-xs text-warmGray"
          >
            {keyword}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={onNext}
        className="mt-4 rounded-lg bg-clay px-4 py-2 text-sm font-medium text-cream shadow-accent transition-colors hover:bg-clayHover"
      >
        查看解释卡片
      </button>
    </section>
  );
}
