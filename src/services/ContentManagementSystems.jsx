"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuGlobe,
  LuSmartphone,
  LuLayers,
  LuShieldCheck,
  LuShoppingBag,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

// Import Swiper styles
import "swiper/css";
import { Autoplay } from "swiper/modules";

const otherDevelopmentServices = [
  {
    slug: "website-microsite",
    title: "Website & Microsite Development",
    icon: LuGlobe,
  },
  {
    slug: "mobile-applications",
    title: "Mobile Apps & Websites",
    icon: LuSmartphone,
  },
  {
    slug: "content-management-systems",
    title: "Content Management Systems (CMS)",
    icon: LuLayers,
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance & Security",
    icon: LuShieldCheck,
  },
  {
    slug: "ecommerce-solutions",
    title: "Ecommerce Solutions",
    icon: LuShoppingBag,
  },
];

export default function ContentManagementSystems() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/cms.webp`}
            alt="Content Management Systems Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              Content Management
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-medium">
              Systems (CMS)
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
            href="/our-expertise/web-development-services"
            className="transition-colors"
          >
            Web Development Services
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt="arrow"
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            Content Management System
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>Every complex website</span>
            <br className="hidden sm:inline" />
            <span> needs a simple back end.</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              Getting your website live is really just the beginning. The task
              of keeping content up-to-date, adding pages, products or posts and
              modifying existing content is a job in itself.
            </p>
            <p>
              Content Management Systems (CMS) allow you to easily update your
              website without the need for any technical knowledge, from any
              computer with internet access and without installing any software.
              Update webpage content, change or upload new images, add
              interactive content such as videos, upload documents, or choose
              bespoke calls to action.
            </p>
            <p>
              Whether it is PHP, WordPress, Magento or an open-source platform,
              our Content Management Systems are robust &amp; reliable.
            </p>
            <p>
              Talk to our team of web development experts to find out which
              content management system is right for you.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Other Development Services Carousel */}
      <section className="w-full bg-[#16110f] py-24 select-none overflow-hidden relative">
        <div className="w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-white uppercase tracking-[2px] text-center mb-16">
            <span className="font-sans font-light">Other Development</span>{" "}
            Services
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
              {otherDevelopmentServices
                .concat(otherDevelopmentServices)
                .map((service, index) => {
                  const IconComp = service.icon;
                  return (
                    <SwiperSlide key={index}>
                      <Link
                        href={`/our-expertise/web-development-services/${service.slug}`}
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

      {/* 6. Beyond Development Section */}
      <BeyondServicesCarousel
        currentCategory="web-development-services"
        titleHighlight="DEVELOPMENT"
      />

      {/* 7. CTA Let's Talk */}
      <ContactSection
        title="Let's Build Your CMS"
        subtitle="Looking for custom WordPress, headless CMS, or bespoke admin dashboards? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
