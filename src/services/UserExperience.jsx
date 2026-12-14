"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuPenTool,
  LuMonitor,
  LuPrinter,
  LuShapes,
  LuChevronLeft,
  LuChevronRight,
  LuExternalLink,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

// Import Swiper styles
import "swiper/css";
import { Autoplay } from "swiper/modules";

const recentWorkWebsites = [
  {
    title: "i-stron Website",
    alt: "i-stron Car Parking Systems responsive corporate website screenshot",
    image: "/img/development/website/i-stron-website.webp",
    link: "https://www.i-stron.com/",
  },
  {
    title: "Meshiva Website",
    alt: "Meshiva Sustainable Paper Bags & Packaging website screenshot",
    image: "/img/development/website/meshiva-website.webp",
    link: "https://www.meshiva.in/",
  },
  {
    title: "MPL T20 Website",
    alt: "Madhya Pradesh League (MPL T20) Scindia Cup official cricket website screenshot",
    image: "/img/development/website/mpleaguet20-website.webp",
    link: "https://mpleaguet20.com/",
  },
  {
    title: "Sigma Byte Website",
    alt: "Sigma Byte corporate website screenshot",
    image: "/img/development/website/sigma-byte-website.webp",
    link: "https://www.sigma-byte.com/",
  },
  {
    title: "Cradle of Life Website",
    alt: "Cradle of Life website screenshot",
    image: "/img/development/website/cradleoflife-website.webp",
    link: "https://cradleoflife.org.in/",
  },
  {
    title: "Sambhv Website",
    alt: "Sambhv corporate website screenshot",
    image: "/img/development/website/sambhv-website.webp",
    link: "https://www.sambhv.com/",
  },
];

const otherDesignServices = [
  { slug: "brand-identity", title: "Brand Identity", icon: LuPenTool },
  { slug: "digital-designs", title: "Digital Design", icon: LuMonitor },
  { slug: "print-designs", title: "Print Design", icon: LuPrinter },
  { slug: "logo-design", title: "Logo Design", icon: LuShapes },
];

export default function UserExperience() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperWorkRef = useRef(null);
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/user-experience.webp`}
            alt="User Experience Design Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              User
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-medium">
              Experience Design
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none border-b border-neutral-100">
        <nav aria-label="Breadcrumb" className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-2 font-libre font-medium text-[14px] tracking-[1.5px] flex items-center gap-1 select-none">
          <Link
            href="/what-we-brew"
            className="transition-colors"
          >
            Our Expertise
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <Link
            href="/our-expertise/design-services"
            className="transition-colors"
          >
            Design Services
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            User Experience Design
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-6 leading-snug font-medium">
            <span>User Experience</span>
            <br className="hidden sm:inline" />
            <span> Is Never An Afterthought</span>
          </h2>
          <p className="font-sans font-medium text-[18px] w769:text-[16px] text-[#16110f] mb-6">
            What&apos;s the point of a great product if people can&apos;t use
            it?
          </p>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-5 font-light mx-auto text-justify md:text-center">
            <p>
              As designers and strategists, we immerse users in experiences,
              intuitively.
            </p>
            <p>
              Our expertise in User Experience Design (UX) helps us simplify
              complex experiences and enhance the interaction between the brand
              and its customers. Be it on a website, mobile application, email
              campaign, social media campaign or an ad banner, our designs
              define a path-breaking digital experience.
            </p>
            <p>
              We strive to create intuitive, engaging experiences that delight
              users.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Statement Banner (Dark Background) */}
      <section className="w-full bg-[#16110f] py-20 px-6 sm:px-12 text-center text-white relative overflow-hidden select-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff9000]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mx-auto relative z-10">
          <p className="font-sans text-[35px] w1281:text-[24px] w769:text-[18px] leading-relaxed tracking-wide text-gray-300 uppercase">
            <span className="font-sans font-bold text-white">
              User Experience (UX)
            </span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              should be the
            </span>
            <br />
            <span>core of</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              everything you do.
            </span>
          </p>
        </div>
      </section>

      {/* 5. Recent Work Showcase (Interactive Website Scroll Showcase) */}
      <section className="py-24 w769:py-16 bg-[#f6f6f6] text-[#16110f] select-none overflow-hidden relative">
        <div className="w-[85%] w1470:w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-[#16110f] uppercase tracking-[2px] text-center mb-16">
            <span className="font-sans font-light mr-2">Recent</span>
            <span>Work</span>
          </h2>

          <div className="relative w-full flex items-center px-12 w769:px-0">
            {/* Left Button */}
            <button
              onClick={() => swiperWorkRef.current?.slidePrev()}
              aria-label="Previous work"
              className="absolute left-0 w769:-left-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-neutral-200 transition-colors"
            >
              <LuChevronLeft className="w-8 h-8 text-neutral-400 hover:text-[#16110f] transition-colors" />
            </button>

            {/* Carousel Slider */}
            <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              onBeforeInit={(swiper) => {
                swiperWorkRef.current = swiper;
              }}
              slidesPerView={1}
              spaceBetween={24}
              loop={true}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 24,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}
              className="w-full"
            >
              {recentWorkWebsites.map((item, index) => (
                <SwiperSlide key={index}>
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <div className="relative w-full h-[520px] w1281:h-[440px] w769:h-[360px] w501:h-[280px] bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl border border-neutral-200 transition-all duration-300 cursor-n-resize">
                      <Image
                        src={getAssetPath(item.image)}
                        alt={item.alt || item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top transition-[object-position] duration-[8000ms] ease-in-out group-hover:object-bottom select-none pointer-events-none"
                      />

                      {/* Top Right Live Link Badge */}
                      <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#16110f]/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-medium shadow-md">
                        <span>Visit Site</span>
                        <LuExternalLink className="w-3.5 h-3.5 text-[#ff9000]" />
                      </div>
                    </div>
                    <p className="mt-4 text-center font-sans font-medium text-[16px] text-neutral-800 group-hover:text-[#ff9000] transition-colors">
                      {item.title}
                    </p>
                  </a>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Right Button */}
            <button
              onClick={() => swiperWorkRef.current?.slideNext()}
              aria-label="Next work"
              className="absolute right-0 w769:-right-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-neutral-200 transition-colors"
            >
              <LuChevronRight className="w-8 h-8 text-neutral-400 hover:text-[#16110f] transition-colors" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Other Design Services Carousel */}
      <section className="w-full bg-[#16110f] py-24 select-none overflow-hidden relative">
        <div className="w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-white uppercase tracking-[2px] text-center mb-16">
            <span className="font-sans font-light">Other Design</span> Services
          </h2>

          <div className="relative w-full flex items-center px-12 w769:px-0">
            {/* Left Button */}
            <button
              onClick={() => swiperServicesRef.current?.slidePrev()}
              aria-label="Previous service"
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
                  slidesPerView: 5,
                  spaceBetween: 40,
                },
              }}
              className="w-full"
            >
              {otherDesignServices
                .concat(otherDesignServices)
                .map((service, index) => {
                  const IconComp = service.icon;
                  return (
                    <SwiperSlide key={index}>
                      <Link
                        href={`/our-expertise/design-services/${service.slug}`}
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
              aria-label="Next service"
              className="absolute right-0 w769:-right-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-white/5 transition-colors"
            >
              <LuChevronRight className="w-8 h-8 text-neutral-500 hover:text-white transition-colors" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Beyond Design Section */}
      <BeyondServicesCarousel
        currentCategory="design-services"
        titleHighlight="DESIGN"
      />

      {/* 8. CTA Let's Talk */}
      <ContactSection
        title="Let's Talk UX & Design"
        subtitle="Have a product to build, an app to redesign, or a digital experience to elevate? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
