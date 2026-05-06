"use client";

import { ArtworkCardImage } from "@/components/artwork/ArtworkCardImage";
import type { ArtworkNode } from "@/types/artwork";

type ArtworkInspirationCardProps = {
  node: ArtworkNode;
  onBack: () => void;
};

export function ArtworkInspirationCard({
  node,
  onBack
}: ArtworkInspirationCardProps) {
  return (
    <section className="rounded-lg border border-clay/30 bg-claySubtle p-4">
      <p className="text-xs font-semibold text-clayActive">后张卡片｜解释页</p>
      <h4 className="mt-2 text-lg font-semibold leading-tight text-ink">
        {node.inspirationTitle ?? "画里画外的陪伴"}
      </h4>
      {node.inspirationImages?.length ? (
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {node.inspirationImages.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-lg border border-clay/20 bg-cream"
            >
              <ArtworkCardImage
                src={image.src}
                alt={image.alt}
                className="h-36 w-full object-contain sm:h-32"
                fallbackText="请把这张解释照片保存到项目指定图片路径后，卡片会直接显示画面。"
              />
              {image.caption ? (
                <figcaption className="border-t border-clay/15 px-3 py-2 text-xs text-warmGray">
                  {image.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}
      <p className="mt-2 whitespace-pre-line text-sm leading-6 text-cocoa">
        {node.inspiration}
      </p>
      <button
        type="button"
        onClick={onBack}
        className="mt-4 rounded-lg border border-clay/35 bg-cream px-4 py-2 text-sm font-medium text-clayActive transition-colors hover:bg-soft"
      >
        返回作品页
      </button>
    </section>
  );
}
