"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuVideo,
  LuMegaphone,
  LuThumbsUp,
  LuFileText,
  LuSearch,
  LuTrendingUp,
  LuCoins,
  LuTarget,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

// Import Swiper styles
import "swiper/css";
import { Autoplay } from "swiper/modules";

const otherServices = [
  {
    slug: "influencer-marketing",
    title: "Influencer & Celebrity Campaigns",
    icon: LuMegaphone,
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    icon: LuThumbsUp,
  },
  { slug: "seo", title: "Search Engine Optimization", icon: LuSearch },
  {
    slug: "google-analytics",
    title: "Google Analytics & Reporting",
    icon: LuTrendingUp,
  },
  {
    slug: "digital-media-planning",
    title: "Digital Media Planning",
    icon: LuCoins,
  },
  {
    slug: "digital-strategy-consulting",
    title: "Digital Strategy Consulting",
    icon: LuTarget,
  },
];

export default function SeoServices() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <div className="w-[85px] h-[85px] flex-shrink-0 flex items-center justify-center">
            <svg
              viewBox="0 0 100 130"
              className="w-full h-full object-contain"
              fill="none"
            >
              <circle
                cx="50"
                cy="45"
                r="38"
                stroke="#ff9000"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="50"
                cy="45"
                r="28"
                stroke="#ff9000"
                strokeWidth="4"
                fill="none"
              />
              <rect
                x="44"
                y="85"
                width="12"
                height="35"
                stroke="#ff9000"
                strokeWidth="4"
                fill="none"
                rx="2"
              />
            </svg>
          </div>
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-medium">
              Search
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-bold">
              Engine Optimisation
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none border-b border-neutral-100">
        <nav aria-label="Breadcrumb" className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-2 font-libre font-bold text-[14px] tracking-[1.5px] flex items-center gap-1 select-none">
          <Link
            href="/what-we-brew"
            className="transition-colors"
          >
            Our Expertise
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt="arrow"
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <Link
            href="/our-expertise/digital-services"
            className="transition-colors"
          >
            Digital Services
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt="arrow"
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            Search Engine Optimisation
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            Are You Being Found Online?
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto">
            <p>
              If you regularly use Google then you&apos;ve probably realised
              that when you search for something you don&apos;t typically scroll
              past the first page or even the first few results.
            </p>
            <p>
              We specialise in developing search campaigns that deliver
              visibility, qualified traffic, authority & conversions. Combining
              technical SEO, Core Web Vitals, Structured Data (Schema.org), and
              content architecture, we prepare your brand not just for traditional
              search, but also for AI search engines through Answer Engine
              Optimization (AEO) and Generative Engine Optimization (GEO). Be it
              AI search discoverability (Google AI Overviews, ChatGPT, Perplexity),
              keyword intent research, on-page & off-page optimisation, link
              authority, or technical performance, we ensure your brand commands
              the digital search landscape.
            </p>
            <p>Write to us for a free SEO analysis.</p>
          </div>
        </div>
      </section>

      {/* 4. Other Digital Services Carousel */}
      <section className="w-full bg-[#16110f] py-24 select-none overflow-hidden relative">
        <div className="w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-white uppercase tracking-[2px] text-center mb-16">
            <span className="font-sans font-light">Other Digital</span> Services
          </h2>

          <div className="relative w-full flex items-center px-12 w769:px-0">
            {/* Left Button */}
            <button
              onClick={() => swiperServicesRef.current?.slidePrev()}
              className="absolute left-0 w769:-left-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-white/5 transition-colors"
            >
              <LuChevronLeft className="w-8 h-8 text-neutral-500 hover:text-white transition-colors" />
            </button>

            {/* Carousel Slider */}
            <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              onBeforeInit={(swiper) => {
                swiperServicesRef.current = swiper;
              }}
              slidesPerView={2}
              spaceBetween={20}
              loop={true}
              breakpoints={{
                480: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
                769: {
                  slidesPerView: 4,
                  spaceBetween: 40,
                },
                1025: {
                  slidesPerView: 6,
                  spaceBetween: 40,
                },
              }}
              className="w-full"
            >
              {otherServices.concat(otherServices).map((service, index) => {
                const IconComp = service.icon;
                return (
                  <SwiperSlide key={index}>
                    <Link
                      href={`/our-expertise/digital-services/${service.slug}`}
                      className="flex flex-col items-center justify-center text-center group cursor-pointer"
                    >
                      <div className="flex items-center justify-center text-[#ff9000] group-hover:text-white transition-colors duration-300 p-4 rounded-full border border-neutral-800 bg-neutral-900/40 w-[80px] h-[80px] mb-4">
                        <IconComp className="w-[32px] h-[32px]" />
                      </div>
                      <span className="font-sans font-medium text-[17px] text-white group-hover:text-[#ff9000] tracking-wide leading-snug transition-colors duration-300 block max-w-[150px]">
                        {service.title}
                      </span>
                    </Link>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {/* Right Button */}
            <button
              onClick={() => swiperServicesRef.current?.slideNext()}
              className="absolute right-0 w769:-right-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-white/5 transition-colors"
            >
              <LuChevronRight className="w-8 h-8 text-neutral-500 hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Beyond Digital Section */}
      <BeyondServicesCarousel
        currentCategory="digital-services"
        titleHighlight="DIGITAL"
      />

      {/* 6. CTA Let's Talk Strategy */}
      <ContactSection
        title="Let's Talk"
        subtitle="Let's discuss your project at ideas@digitallatte.in"
        theme="dark"
      />
    </main>
  );
}
