"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuMaximize2, LuX } from "react-icons/lu";
import Button from "@/app/components/ui/Button";
import { getAssetPath } from "@/utils/assetPath";
import ProductionWorkGrid from "./ProductionWorkGrid";

export default function ProductionImageGallery({ items, additionalItems = [], showCaptions = true }) {
  const dialogRef = useRef(null);
  const moreRef = useRef(null);
  const [showMore, setShowMore] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const visibleItems = showMore ? [...items, ...additionalItems] : items;
  const active = activeIndex === null ? null : visibleItems[activeIndex];
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (isOpen) dialogRef.current.showModal();
  }, [isOpen]);

  function navigate(offset) {
    setActiveIndex((index) => (index + offset + visibleItems.length) % visibleItems.length);
  }

  function renderTile(item, index) {
    return (
      <button key={item.id} type="button" onClick={() => setActiveIndex(index)} className="group relative block min-h-0 w-full cursor-pointer overflow-hidden rounded-xl bg-neutral-950 text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white max-[767px]:aspect-video">
        <Image src={getAssetPath(item.image)} alt={item.alt} fill sizes="(max-width: 767px) 95vw, (max-width: 991px) 45vw, 30vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
        {showCaptions && (
          <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent px-5 pt-8 pb-4 text-white max-[481px]:px-3.5 max-[481px]:pb-3">
            <span className="block font-libre text-xs font-semibold tracking-wider text-[#ff9000] uppercase">{item.category}</span>
            <span className="block pr-9 text-base font-semibold max-[481px]:text-sm">{item.alt}</span>
          </span>
        )}
        <LuMaximize2 aria-hidden="true" className="absolute right-3 bottom-3 size-8 rounded-full bg-black/65 p-2 text-white" />
      </button>
    );
  }

  const control = "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white";

  return (
    <>
      <ProductionWorkGrid items={items} renderTile={renderTile} />
      {showMore && (
        <div ref={moreRef} className="mt-4">
          <ProductionWorkGrid items={additionalItems} offset={items.length} renderTile={renderTile} />
        </div>
      )}
      {!showMore && additionalItems.length > 0 && (
        <div className="mt-10 text-center">
          <Button variant="solid" className="text-[13px]/4! font-bold! max-[481px]:text-xs/4!" onClick={() => {
            setShowMore(true);
            requestAnimationFrame(() => moreRef.current?.querySelector("button")?.focus({ preventScroll: true }));
          }}>
            Load More Work
          </Button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label="Recent Work image gallery"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") navigate(-1);
          if (event.key === "ArrowRight") navigate(1);
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-xl bg-neutral-950 text-white backdrop:bg-black/95"
        data-lenis-prevent
      >
        {active && (
          <>
            <div className="flex items-center gap-3 px-3 py-2 sm:px-5">
              <div aria-live="polite" className={showCaptions ? undefined : "sr-only"}>
                <span className="block font-libre text-xs font-semibold tracking-wider text-[#ff9000] uppercase">{active.category}</span>
                <span className="font-libre text-sm">{active.alt}</span>
              </div>
              <button type="button" aria-label="Close modal" onClick={() => dialogRef.current.close()} className={`${control} ml-auto`}><LuX aria-hidden="true" className="size-6" /></button>
            </div>
            <div className="relative h-[min(62dvh,58vw)] min-h-32">
              <Image src={getAssetPath(active.image)} alt={active.alt} fill sizes="(max-width: 1024px) 95vw, 1024px" className="object-contain" />
            </div>
            <div className="flex justify-between px-3 py-2 sm:px-5">
              <button type="button" aria-label="Previous image" onClick={() => navigate(-1)} className={control}><LuChevronLeft aria-hidden="true" className="size-6" /></button>
              <button type="button" aria-label="Next image" onClick={() => navigate(1)} className={control}><LuChevronRight aria-hidden="true" className="size-6" /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
