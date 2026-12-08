"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { LuArrowUpRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { getAssetPath } from "@/utils/assetPath";

import "swiper/css";

/**
 * Reusable 3-column portfolio carousel restored from the original
 * Photos & Video Production showcase.
 */
export default function PortfolioColumnCarousel({
  items = [],
  heightClass = "h-[440px] sm:h-[520px] lg:h-[600px]",
  spaceBetween = 0,
  slideClassName = "",
  overlayTopText,
  overlayBottomText,
  priorityFirstSlides = false,
  className = "",
}) {
  const swiperRef = useRef(null);

  if (!items.length) return null;

  const hasGap = spaceBetween > 0;
  const mobileGap = hasGap ? Math.min(spaceBetween, 16) : 0;

  return (
    <div
      className={`relative w-full ${heightClass} ${hasGap ? "" : "bg-[#16110f] overflow-hidden"} select-none ${className}`}
    >
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        slidesPerView={1}
        spaceBetween={mobileGap}
        loop={items.length > 3}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: mobileGap,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween,
          },
        }}
        className="w-full h-full"
      >
        {items.map((item, index) => {
          const cardContent = (
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={getAssetPath(item.image)}
                alt={item.title}
                fill
                priority={priorityFirstSlides && index < 3}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 45vw, 26vw"
                className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              />

              {/* Base gradient for title legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none transition-opacity duration-300 lg:group-hover:opacity-0 lg:group-focus-within:opacity-0" />

              {/* Default state: bottom-left title with orange underline (+ touch CTA below lg) */}
              <div className="absolute bottom-7 left-6 right-6 xl:bottom-10 xl:left-8 xl:right-8 z-10 transition-opacity duration-300 lg:group-hover:opacity-0 lg:group-focus-within:opacity-0 pointer-events-none">
                <h3 className="text-white text-[22px] sm:text-[24px] xl:text-[28px] font-sans font-medium mb-2 leading-tight">
                  {item.title}
                </h3>
                <div className="w-14 h-[3px] bg-[#fe9000]" />
                {item.link && (
                  <span className="mt-4 inline-flex lg:hidden items-center gap-2 px-5 py-2 rounded-full border border-[#fe9000] bg-black/45 text-white uppercase tracking-widest text-[11px] font-semibold backdrop-blur-xs">
                    <span>Read More</span>
                    <LuArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              {/* Hover / focus state overlay on desktop */}
              <div className="hidden lg:flex absolute inset-0 bg-black/80 backdrop-blur-xs p-6 xl:p-8 flex-col justify-end opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 z-15">
                <h3 className="text-white text-[24px] xl:text-[28px] font-sans font-medium mb-2 leading-tight">
                  {item.title}
                </h3>
                <div className="w-14 h-[3px] bg-[#fe9000] mb-4" />
                {item.description && (
                  <p className="font-libre text-[14px] text-gray-200 leading-relaxed font-light mb-6 line-clamp-4">
                    {item.description}
                  </p>
                )}
                {item.link && (
                  <span className="inline-flex items-center gap-2 self-start px-6 py-2.5 rounded-full border border-[#fe9000] text-white group-hover:bg-[#fe9000]/20 hover:bg-[#fe9000] transition-colors duration-300 uppercase tracking-widest text-xs font-semibold">
                    <span>Read More</span>
                    <LuArrowUpRight className="w-4 h-4" />
                  </span>
                )}
              </div>
            </div>
          );

          return (
            <SwiperSlide
              key={item.link || item.title || index}
              className={`relative w-full h-full group overflow-hidden ${hasGap ? "bg-[#16110f]" : "border-r border-black/20"} ${slideClassName}`}
            >
              {item.link ? (
                <Link
                  href={item.link}
                  prefetch={false}
                  aria-label={`Read more about ${item.title}`}
                  className="block relative w-full h-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#fe9000]"
                >
                  {cardContent}
                </Link>
              ) : (
                cardContent
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>

      {(overlayTopText || overlayBottomText) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 px-4">
          <div className="text-center select-none drop-shadow-2xl">
            <h1 className="font-sans uppercase tracking-[2px] leading-tight">
              {overlayTopText && (
                <span className="text-[#fe9000] font-bold text-[30px] sm:text-[38px] lg:text-[46px] xl:text-[56px] block drop-shadow-md">
                  {overlayTopText}
                </span>
              )}
              {overlayBottomText && (
                <span className="text-white font-medium text-[30px] sm:text-[38px] lg:text-[46px] xl:text-[56px] block -mt-1 sm:-mt-2 drop-shadow-md">
                  {overlayBottomText}
                </span>
              )}
            </h1>
          </div>
        </div>
      )}

      {/* Navigation chevrons */}
      <button
        type="button"
        onClick={() => swiperRef.current?.slidePrev()}
        aria-label="Previous portfolio"
        className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-[#fe9000] text-white flex items-center justify-center transition-colors duration-300 backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <LuChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
      <button
        type="button"
        onClick={() => swiperRef.current?.slideNext()}
        aria-label="Next portfolio"
        className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-[#fe9000] text-white flex items-center justify-center transition-colors duration-300 backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <LuChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>
    </div>
  );
}
