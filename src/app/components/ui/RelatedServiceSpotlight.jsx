"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getAssetPath } from "@/utils/assetPath";

export default function RelatedServiceSpotlight({ title, items, showCaption = true, captionLabel, linkArrow, className = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cleanWords = String(title || "Services")
    .replace(/^other\s+/i, "")
    .trim()
    .split(/\s+/);
  const tailWord = cleanWords.length > 1 ? cleanWords.pop() : "Services";
  const prefixWords = cleanWords.join(" ");

  return (
    <section className={`w-full bg-[#16110f] text-[#f5f5f5] py-20 w769:py-14 select-none relative overflow-hidden ${className}`}>
      {/* Ambient Glows */}
      <div className="absolute top-[5%] right-[15%] w-[550px] h-[550px] rounded-full bg-[#f59e0b]/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[5%] w-[450px] h-[450px] rounded-full bg-[#f59e0b]/5 blur-[130px] pointer-events-none" />

      <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto relative z-10">
        <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-white uppercase tracking-[2px] text-center mb-12">
          <span className="font-sans font-light mr-2">
            {prefixWords ? `Other ${prefixWords}` : "Other"}
          </span>
          <span>{tailWord}</span>
        </h2>

        <div className="grid grid-cols-[7fr_5fr] w992:grid-cols-1 gap-14 w992:gap-10 items-center">
          {/* Left Stream List */}
          <div className="flex flex-col divide-y divide-white/10">
            {items.map((srv, idx) => {
              const isActive = activeIndex === idx;
              return (
                <Link
                  key={srv.href}
                  href={srv.href}
                  prefetch={false}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`group relative py-7 px-2 flex items-center justify-between transition-all duration-300 cursor-pointer ${
                    isActive ? "translate-x-3 text-[#ff9000]" : "hover:translate-x-2 text-white"
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <h3
                      className={`font-sans text-[28px] w1281:text-[24px] w769:text-[20px] font-bold tracking-[0.5px] transition-all duration-300 ${
                        isActive
                          ? "text-[#e77809] drop-shadow-[0_0_35px_rgba(245,158,11,0.45)]"
                          : "text-white group-hover:text-[#e77809]"
                      }`}
                    >
                      {srv.title}
                    </h3>
                  </div>

                  <div
                    className={`min-w-[52px] h-[52px] rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shrink-0 ${
                      isActive
                        ? "text-[#e77809] scale-110"
                        : "text-neutral-500 group-hover:text-[#e77809] group-hover:scale-105"
                    }`}
                  >
                    {srv.icon}
                    {linkArrow}
                  </div>

                  {/* Glowing bottom line */}
                  <div
                    className={`absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#ff9000] via-white/20 to-transparent motion-safe:transition-transform duration-500 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right Spotlight Preview Card */}
          <aside className="w992:hidden flex items-center justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/3] rounded-[16px] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,144,0,0.15)] bg-[#111] transition-all duration-500">
              <Image
                src={getAssetPath(items[activeIndex]?.image)}
                alt={items[activeIndex]?.title ? `${items[activeIndex].title} Service Showcase by Digital Latte` : "AI Service Showcase by Digital Latte"}
                fill
                sizes="420px"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              {showCaption && (
                <div className="absolute right-5 bottom-4 left-5 z-10 font-sans text-lg font-bold text-white drop-shadow">
                  {captionLabel && <span className="mb-1 block font-libre text-xs tracking-wider text-[#ff9000]">{captionLabel}</span>}
                  {items[activeIndex]?.title}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
