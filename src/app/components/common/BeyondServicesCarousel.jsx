"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { getAssetPath } from "../../../utils/assetPath";
import { beyondPillars } from "../../../data/beyondPillars";

const wideSlidesPerView = 3.35;
const minimumLoopSlides = Math.ceil(wideSlidesPerView) + 1;

export default function BeyondServicesCarousel({
  currentCategory,
  categories,
  imageOverrides,
  filterCurrent = true,
  titlePrefix = "BEYOND",
  titleHighlight = "AI",
  title,
  className = "",
}) {
  // Filter pillars if currentCategory is provided and filterCurrent is true
  const items = React.useMemo(() => {
    if (categories) {
      return categories.map((category) => beyondPillars.find((pillar) => pillar.category === category)).filter(Boolean);
    }
    if (filterCurrent && currentCategory) {
      const filtered = beyondPillars.filter(
        (pillar) =>
          pillar.category !== currentCategory &&
          pillar.href !== `/our-expertise/${currentCategory}`
      );
      return filtered.length > 0 ? filtered : beyondPillars;
    }
    return beyondPillars;
  }, [categories, currentCategory, filterCurrent]);

  const canLoop = items.length > 1;
  // Repeat whole sets so the card order stays consistent across the loop boundary.
  const slides = canLoop && items.length < minimumLoopSlides
    ? Array.from({ length: Math.ceil(minimumLoopSlides / items.length) }, () => items).flat()
    : items;

  return (
    <section data-beyond-services className={`w-full bg-white pt-20 pb-24 font-sans font-normal select-none overflow-hidden ${className}`}>
      <h2 className="mb-16 text-center text-[42px]/[1.5] tracking-[3px] text-[#16110f] uppercase w769:text-[30px]/[1.5]">
        {title || (
          <>
            <span className="font-light mr-2">{titlePrefix}</span>
            <span className="font-medium">{titleHighlight}</span>
          </>
        )}
      </h2>

      {/* Carousel Container */}
      <div className="w-full overflow-hidden select-none">
        <div className="pr-0">
          <Swiper
            modules={[Autoplay]}
            autoplay={canLoop && {
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            loop={canLoop}
            speed={250}
            slidesPerView={1}
            spaceBetween={10}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 2.5,
                spaceBetween: 5,
              },
              1471: {
                slidesPerView: wideSlidesPerView,
                spaceBetween: 20,
              },
            }}
            className="w-full !overflow-visible"
          >
            {slides.map((pillar, index) => (
              <SwiperSlide key={`${pillar.category}-${Math.floor(index / items.length)}`} className="h-auto">
                <div className="relative rounded-[16px] overflow-hidden bg-[#ebebeb] w-full group cursor-pointer shadow-sm hover:shadow-md transition-shadow">
                  {/* Background Image */}
                  <Image
                    src={getAssetPath(imageOverrides?.[pillar.category] ?? pillar.image)}
                    alt={pillar.title}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover object-center transition-transform duration-500 group-hover:scale-105 select-none pointer-events-none block"
                  />

                  {/* Hover Overlay Container */}
                  <div data-carousel-overlay className="absolute inset-0 bg-[#16110f]/90 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-center p-8 w1281:p-6 text-white z-10 rounded-[16px] overflow-y-auto">
                    {/* Category Title */}
                    <h3 className="mb-4 text-[42px]/[1.5] font-medium tracking-wide text-[#ff9000] uppercase w1281:text-[28px]/[1.5]">
                      <Link
                        href={pillar.href}
                        className="text-[#ff9000] hover:text-white transition-colors duration-300"
                      >
                        {pillar.title}
                      </Link>
                    </h3>

                    {/* Description Copy */}
                    <p className="mb-8 font-sans text-[16px]/[26px] text-white">
                      <Link
                        href={pillar.href}
                        className="text-white hover:text-neutral-200 transition-colors"
                      >
                        {pillar.desc}
                      </Link>
                    </p>

                    {/* Subservice List links */}
                    <div className="flex flex-row gap-6 w-full text-left">
                      {[pillar.linksCol1, pillar.linksCol2].map((links, column) => (
                        <ul key={column} className="w-1/2 flex flex-col gap-3.5 list-none p-0 m-0">
                          {links?.map((item) => (
                            <li
                              key={item.href}
                              className="relative pl-3.5 before:content-[''] before:absolute before:left-0 before:top-[11px] before:w-1 before:h-1 before:bg-white before:rounded-none"
                            >
                              <Link
                                href={item.href}
                                className="block text-[16px]/[26px] text-[#ff9000] transition-colors duration-200 hover:text-white w1281:text-[13px]/[26px]"
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
