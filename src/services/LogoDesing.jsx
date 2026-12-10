"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuPenTool,
  LuMonitor,
  LuLayoutGrid,
  LuPrinter,
  LuShapes,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import WorkShowcaseCarousel from "../app/components/ui/WorkShowcaseCarousel";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

// Import Swiper styles
import "swiper/css";
import { Autoplay } from "swiper/modules";

const recentLogoWork = [
  {
    title: "Goldiee Queen Women Empowerment Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-9-big.webp",
  },
  {
    title: "Happlykids Brand Identity & Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-10-big.webp",
  },
  {
    title: "CORTEX Medical and Surgical Training Hub Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-1-small.webp",
  },
  {
    title: "Future Monomer Packaging Brand Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-2-small.webp",
  },
  {
    title: "Golden Egg Heritage Group Brand Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-3-small.webp",
  },
  {
    title: "GOD Relations India Corporate Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-4-small.webp",
  },
  {
    title: "Shake Hands Pet Care Brand Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-5-small.webp",
  },
  {
    title: "Trans Leap HR Services Company Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-6-small.webp",
  },
  {
    title: "Traveling Suzy Travel Community Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-7-small.webp",
  },
  {
    title: "USK Partners Financial Advisory Logo Design",
    src: "/img/digital/social-meida-creatives/square-size/logo-8-small.webp",
  },
];

const otherDesignServices = [
  {
    slug: "user-experience",
    title: "User Experience Design",
    icon: LuLayoutGrid,
  },
  { slug: "brand-identity", title: "Brand Identity", icon: LuPenTool },
  { slug: "print-designs", title: "Print Design", icon: LuPrinter },
  { slug: "digital-designs", title: "Digital Design", icon: LuMonitor },
  { slug: "logo-design", title: "Logo Designing", icon: LuShapes },
];

export default function LogoDesing() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/logo-design.webp`}
            alt="Logo Design Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              Logo
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-medium">
              Design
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
          <span aria-current="page" className="font-medium">Logo Design</span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>Your Brand Story</span>
            <br className="hidden sm:inline" />
            <span> starts with your logo</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              Your Logo is a representational symbol of who or what you are. It
              is one of the most essential branding elements. It&apos;s the face
              of your company and distinctly communicates the company&apos;s persona
              to your customers. It&apos;s also more often than not, your
              customer&apos;s first impression of you and is how your customers
              recognise you.
            </p>
            <p>
              Designing an effective logo is not a quick or easy process. It
              requires research to ensure the final logo design delivers the
              right message. We ensure that your logo is timeless and has a
              unique concept that is striking and conveys your brand&apos;s values
              and personality.
            </p>
            <p>
              Let&apos;s tell your brand story the way you want, with a new logo
              design.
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
            <span className="font-sans font-bold text-white">A Good Logo</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              is an investment
            </span>
            <br />
            <span>for the</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">future.</span>
          </p>
        </div>
      </section>

      {/* 5. Recent Work Showcase (Full Height Squares with Lightbox) */}
      <section className="py-24 w769:py-16 bg-[#f6f6f6] text-[#16110f] select-none overflow-hidden relative">
        <div className="w-[85%] w1470:w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-[#16110f] uppercase tracking-[2px] text-center mb-12">
            <span className="font-sans font-light mr-2">Recent</span>
            <span>Work</span>
          </h2>

          <div className="w-full mt-4">
            <WorkShowcaseCarousel
              items={recentLogoWork}
              slidesPerView={3}
              loop={true}
              autoplay={true}
            />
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
        title="Let's Talk Logo Design"
        subtitle="Looking to create a memorable logo and iconic corporate identity for your brand? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
