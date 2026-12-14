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

export default function WebsiteMicrosite() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperWorkRef = useRef(null);
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/website-development.webp`}
            alt="Website & Microsite Development Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              Website &amp; Microsite
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-medium">
              Development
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
            href="/our-expertise/web-development-services"
            className="transition-colors"
          >
            Web Development Services
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            Website &amp; Microsite
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>If You Dream It,</span>
            <br className="hidden sm:inline" />
            <span> We Can Build It</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              Our team has the coding chops and the designer&apos;s acumen to
              develop interactive, engaging and aesthetically appealing websites
              for your brand. By integrating powerful content, with unique
              creatives and sound technicals, we set new benchmarks.
            </p>
            <p>
              Be it static HTML-based websites, database-driven E-commerce
              websites or chic Corporate websites, our creative and tech teams
              work in close tandem through the project lifecycle, ensuring that
              the user interface, visual design and technologies function
              seamlessly and aid the overarching strategy within your digital
              estate.
            </p>
            <p>
              Our developers are experienced across a wide range of modern
              frameworks, platforms, and technologies including React, Next.js,
              HTML5, CSS3, Node.js, PHP, WordPress, WooCommerce, and Shopify,
              enabling us to conceptualise, architect, and build scalable
              digital solutions.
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
            <span className="font-sans font-bold text-white">Make your</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">website</span>
            <br />
            <span>your biggest</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">asset.</span>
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

      {/* 6. Other Development Services Carousel */}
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

      {/* 7. Beyond Development Section */}
      <BeyondServicesCarousel
        currentCategory="web-development-services"
        titleHighlight="DEVELOPMENT"
      />

      {/* 8. CTA Let's Talk */}
      <ContactSection
        title="Let's Build Your Website"
        subtitle="Have a web application, microsite, or digital product to engineer? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
