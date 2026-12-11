"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Oversized Studio Index + Live Stage showcase for the homepage Case Studies section.
 * Displays two featured case studies with an interactive preview stage using Tailwind CSS.
 */
export default function HomeCaseStudies({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = items.slice(0, 2);

  if (featured.length === 0) return null;

  const activeStudy = featured[activeIndex] || featured[0];

  return (
    <section className="w-full py-28 w1367:py-20 w769:py-12 bg-[#ececec] text-[#16110f] font-sans">
      <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] mx-auto">
        {/* Section Header */}
        <div className="mb-14 w1367:mb-10 w769:mb-8">
          <h2 className="w1367:text-[34px] text-[45px] font-light uppercase tracking-[4px] leading-tight text-[#16110f] text-left">
            <span className="font-extrabold">case</span> studies
          </h2>
        </div>

        {/* Main Split: Studio Index (Left) + Live Stage (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Oversized Studio Index */}
          <div className="lg:col-span-6 flex flex-col order-2 lg:order-1">
            <div className="border-t border-[#16110f]/15">
              {featured.map((study, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <Link
                    key={study.slug}
                    href={study.href}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={`group relative block py-8 w1367:py-6 border-b transition-colors duration-300 focus:outline-none ${isActive ? "border-[#ff9000]" : "border-[#16110f]/15"
                      }`}
                  >
                    {/* Title (matches existing site h4/h3 card typography) */}
                    <h3
                      className={`font-sans text-[22px] font-semibold leading-[30px] capitalize transition-colors duration-300 text-[#16110f]`}
                    >
                      {study.title}
                    </h3>

                    {/* Clean 2-line Description */}
                    <p
                      className={`font-sans text-[15px] leading-[26px] font-light mt-2 line-clamp-2 transition-colors duration-300 ${isActive ? "text-neutral-700" : "text-neutral-500"
                        }`}
                    >
                      {study.description}
                    </p>

                    {/* Read More Cue */}
                    <span
                      className={`inline-flex items-center gap-2 mt-4 font-sans text-[14px] font-semibold uppercase tracking-wider underline underline-offset-4 transition-colors duration-300 ${isActive
                        ? "text-[#ff9000]"
                        : "text-[#16110f]/70 group-hover:text-[#ff9000]"
                        }`}
                    >
                      Read More
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Bottom Note & CTA */}
            <div className="flex flex-col items-start w-full mt-10 w1367:mt-8">
              <h3 className="font-sans text-[17px] w769:text-[15px] text-[#16110f] text-left font-medium tracking-wide">
                Check out more digital marketing case studies
              </h3>
              <Link
                href="/case-studies"
                className="inline-block mt-4 px-8 py-3 w769:px-6 w769:py-2.5 bg-[#16110f] hover:bg-[#ff9000] rounded-full text-xs font-sans font-bold uppercase tracking-[1.5px] text-white transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                View More
              </Link>
            </div>
          </div>

          {/* Right Column: Live Visual Stage */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center lg:items-end">
            <div className="w-full max-w-[460px] lg:max-w-[500px]">
              <Link
                href={activeStudy.href}
                aria-label={`View ${activeStudy.title} case study`}
                className="group relative block w-full aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#16110f]/5 shadow-lg"
              >
                {featured.map((study, idx) => {
                  const isActive = idx === activeIndex;

                  return (
                    <div
                      key={study.slug}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-500 ease-out ${isActive
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                        }`}
                    >
                      <Image
                        src={study.image}
                        alt={study.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 500px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  );
                })}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
