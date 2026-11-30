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

const recentPrintWork = [
  {
    title: "Puneri Paltan Team Bus Branding & OOH Campaign",
    src: "/img/design/print/small-8.webp",
  },
  {
    title: "DCB Bank Corporate Print Collateral & Annual Report",
    src: "/img/design/print/small-10.webp",
  },
  {
    title: "Puneri Paltan #Paltangiri Pro Kabaddi Player Jersey Campaign Poster",
    src: "/img/design/print/small-7.webp",
  },
  {
    title: "Suhana Masale Traditional Recipe Cookbook & Packaging Print",
    src: "/img/design/print/small-9.webp",
  },
  {
    title: "Kaziranga University Admission Brochure & Prospectus Design",
    src: "/img/design/print/small-11.webp",
  },
  {
    title: "Manoj Multifoods Pan-India Sales Network Distribution Creative",
    src: "/img/design/print/small-6.webp",
  },
  {
    title: "Bengal Warriors Pro Kabaddi Stadium & Match Day Print Campaign",
    src: "/img/design/print/small-1.webp",
  },
  {
    title: "Novotel Imagica Khopoli Vacation Print Advertisement & Flyer",
    src: "/img/design/print/small-2.webp",
  },
  {
    title: "Parinee Juhu Half Marathon with Hrithik Roshan Event Flyer",
    src: "/img/design/print/small-3.webp",
  },
  {
    title: "Rêves Travels South India Holiday Package Tour Brochure",
    src: "/img/design/print/small-4.webp",
  },
  {
    title: "TopDog Luxury Pet Resorts Facility Launch Print Advertisement",
    src: "/img/design/print/small-5.webp",
  },
];

const otherDesignServices = [
  {
    slug: "user-experience",
    title: "User Experience Design",
    icon: LuLayoutGrid,
  },
  { slug: "brand-identity", title: "Brand Identity", icon: LuPenTool },
  { slug: "digital-designs", title: "Digital Design", icon: LuMonitor },
  { slug: "logo-design", title: "Logo Design", icon: LuShapes },
  { slug: "print-designs", title: "Print Design", icon: LuPrinter },
];

export default function PrintDesigns() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/print-design.webp`}
            alt="Print Design Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              Print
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
            alt="arrow"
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
            alt="arrow"
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">Print Design</span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>Don't just design for brands.</span>
            <br className="hidden sm:inline" />
            <span> Design for the people who interact with them.</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              Print Designs are not just a piece of art that need appreciation,
              but they are astutely crafted to evoke a strong response from the
              target audience. Creating design solutions that are both
              aesthetically beautiful and strategic, with clear, consistent
              messaging, results in more effective marketing campaigns.
            </p>
            <p>
              We have been consistently delivering high-quality designs across
              formats such as - (Out Of Home) Billboards, Standees, Tent Cards,
              Company Stationery &amp; Brochures, Packaging Designs, Backdrops,
              etc.
            </p>
            <p>
              If you&apos;re looking for quality design, you can be assured you
              will get the very best of us, each and every time.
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
              Good design goes beyond
            </span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              colours and pixels,
            </span>
            <br />
            <span>it is</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              visual identity.
            </span>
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
              items={recentPrintWork}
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
        title="Let's Talk Print Design"
        subtitle="Looking to create premium packaging, brochures, billboards, or event backdrops? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
