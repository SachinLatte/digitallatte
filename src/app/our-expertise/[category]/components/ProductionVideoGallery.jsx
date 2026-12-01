"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuPlay, LuX } from "react-icons/lu";
import { getAssetPath } from "@/utils/assetPath";
import Button from "@/app/components/ui/Button";
import ProductionWorkGrid from "./ProductionWorkGrid";

const youtubeEmbed = "https://www.youtube-nocookie.com/embed/";

export default function ProductionVideoGallery({ items, additionalItems = [], loadMoreClassName }) {
  const dialogRef = useRef(null);
  const previewTimer = useRef(null);
  const loadMoreRef = useRef(null);
  const [showMore, setShowMore] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const visibleItems = showMore ? [...items, ...additionalItems] : items;
  const activeVideo = activeIndex === null ? null : visibleItems[activeIndex];
  const isOpen = activeVideo !== null;

  useEffect(() => () => clearTimeout(previewTimer.current), []);

  useEffect(() => {
    if (isOpen) dialogRef.current.showModal();
  }, [isOpen]);

  function stopPreview() {
    clearTimeout(previewTimer.current);
    setPreviewIndex(null);
  }

  function startPreview(event, index) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => setPreviewIndex(index), 180);
  }

  function navigate(offset) {
    setActiveIndex((index) => (index + offset + visibleItems.length) % visibleItems.length);
  }

  function renderTile(item, index) {
    const title = item.title ?? item.alt;
    return (
      <div key={item.id} className="group relative min-h-0 w-full overflow-hidden rounded-xl bg-neutral-950 max-[767px]:aspect-video">
        <Image
          src={getAssetPath(item.image)}
          alt={item.alt ?? item.title ?? ""}
          fill
          sizes="(max-width: 767px) 92vw, (max-width: 991px) 45vw, 30vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
        />
        {previewIndex === index && (
          <span className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden="true">
            <iframe
              src={`${youtubeEmbed}${item.id}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&disablekb=1&fs=0`}
              title={`${title} preview`}
              tabIndex={-1}
              allow="autoplay; encrypted-media"
              className="absolute top-1/2 left-1/2 size-[155%] -translate-x-1/2 -translate-y-1/2 border-0"
            />
          </span>
        )}
        <button
          type="button"
          aria-label={`Play ${title}`}
          onPointerEnter={(event) => startPreview(event, index)}
          onPointerLeave={stopPreview}
          onClick={() => {
            stopPreview();
            setActiveIndex(index);
          }}
          className="absolute inset-0 grid cursor-pointer place-items-center bg-black/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <span className="grid size-12 place-items-center rounded-full bg-black/65 text-white transition-colors group-hover:bg-white group-hover:text-black">
            <LuPlay aria-hidden="true" className="size-5 fill-current" />
          </span>
        </button>
      </div>
    );
  }

  return (
    <>
      <ProductionWorkGrid items={items} renderTile={renderTile} />
      {showMore && (
        <div ref={loadMoreRef} className="mt-4">
          <ProductionWorkGrid items={additionalItems} offset={items.length} renderTile={renderTile} />
        </div>
      )}
      {additionalItems.length > 0 && !showMore && (
        <div className="mt-10 text-center">
          <Button variant="solid" className={loadMoreClassName} onClick={() => {
            setShowMore(true);
            requestAnimationFrame(() => loadMoreRef.current?.querySelector("button")?.focus({ preventScroll: true }));
          }}>
            Load More Work
          </Button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Recent Work video gallery"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") navigate(-1);
          if (event.key === "ArrowRight") navigate(1);
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl rounded-xl bg-neutral-950 text-white backdrop:bg-black/95"
        data-lenis-prevent
      >
        {activeVideo && (
          <>
            <div className="flex items-center justify-between px-3 py-2 sm:px-5">
              <span aria-live="polite" className="font-libre text-sm">
                {activeVideo.title ?? activeVideo.alt} · {activeIndex + 1} / {visibleItems.length}
              </span>
              <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close video gallery" className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15">
                <LuX className="size-6" />
              </button>
            </div>
            <iframe
              key={activeVideo.id}
              src={`${youtubeEmbed}${activeVideo.id}?autoplay=1&playsinline=1&rel=0`}
              title={activeVideo.title ?? activeVideo.alt}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="aspect-video max-h-[70dvh] w-full border-0"
            />
            <div className="flex justify-between px-3 py-2 sm:px-5">
              <button type="button" onClick={() => navigate(-1)} aria-label="Previous video" className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15">
                <LuChevronLeft className="size-6" />
              </button>
              <button type="button" onClick={() => navigate(1)} aria-label="Next video" className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/15">
                <LuChevronRight className="size-6" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
