"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuThumbsUp,
  LuPlay,
  LuSearch,
  LuTrendingUp,
  LuCoins,
  LuTarget,
  LuMegaphone,
  LuShoppingBag,
  LuLayers,
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import WorkShowcaseCarousel from "../app/components/ui/WorkShowcaseCarousel";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

import "swiper/css";
import { Autoplay } from "swiper/modules";

const recentContentWork = [
  {
    src: "/img/digital/social-meida-creatives/full-size/pinc2.webp",
    alt: "PINC Wealth Advisory Thought Leadership & Content Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/goldiee1.webp",
    alt: "Goldiee Masale Culinary Storytelling & Recipe Content",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/ku-1.webp",
    alt: "Kaziranga University Editorial & Digital Content Strategy",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/puneripaltan1.webp",
    alt: "Puneri Paltan Fan Storytelling & Sports Content Marketing",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/patna2.webp",
    alt: "Patna Pirates Interactive Matchday Content Series",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/suhana.webp",
    alt: "Suhana Masale Home Chef Community & Recipe Content",
  },
];

const otherServices = [
  { slug: "social-media-marketing", title: "Social Media Marketing", icon: LuThumbsUp },
  { slug: "video-content-creation", title: "Video Content Creation", icon: LuPlay },
  { slug: "seo", title: "Search Engine Optimization", icon: LuSearch },
  { slug: "google-analytics", title: "Google Analytics & Reporting", icon: LuTrendingUp },
  { slug: "digital-media-planning", title: "Digital Media Planning", icon: LuCoins },
  { slug: "digital-strategy-consulting", title: "Digital Strategy Consulting", icon: LuTarget },
  { slug: "influencer-marketing", title: "Influencer Campaigns", icon: LuMegaphone },
  { slug: "ecommerce-solutions", title: "Ecommerce & Quick Commerce", icon: LuShoppingBag },
  { slug: "amazon-enhanced-brand-content", title: "Enhanced Brand Content", icon: LuLayers },
];

export default function ContentMarketing() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/content-marketing.png`}
            alt="Content Marketing Strategy Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-medium">
              Content
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-bold">
              Marketing
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none border-b border-neutral-100">
        <nav aria-label="Breadcrumb" className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-2 font-libre font-medium text-[14px] tracking-[1.5px] flex items-center gap-1 select-none">
          <Link href="/what-we-brew" className="transition-colors">
            Our Expertise
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <Link href="/our-expertise/digital-services" className="transition-colors">
            Digital Services
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            Content Marketing
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>Drive more value</span>
            <br className="hidden sm:inline" />
            <span> from content</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              In the age of Digital, there is so much content being created every
              minute that even great content can be lost in the noise on the web.
            </p>
            <p>
              With every corner of the Internet being an opportunity to showcase
              your brand, Content Marketing is not about selling, but about
              engaging with your audience to attract customers, raise brand
              awareness &amp; influence behaviour.
            </p>
            <p>
              We create quality content in the form of blogs, emailers,
              infographics, video, GIFs, podcasts and digital stories that
              attracts, retains and engages your audience—resulting in increased
              brand value, citations &amp; site authority.
            </p>
            <p>What kind of content takes your fancy?</p>
          </div>
        </div>
      </section>

      {/* 4. Statement Banner */}
      <section className="w-full bg-[#16110f] py-20 px-6 sm:px-12 text-center text-white relative overflow-hidden select-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff9000]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mx-auto relative z-10">
          <p className="font-sans text-[35px] w1281:text-[24px] w769:text-[18px] leading-relaxed tracking-wide text-gray-300 uppercase">
            <span className="font-sans font-bold text-white">Great content marketing</span>{" "}
            <span>goes well</span>
            <br />
            <span className="text-[#ff9000] font-sans font-bold">
              beyond blogs or guest posts.
            </span>
          </p>
        </div>
      </section>

      {/* 5. Recent Work Showcase */}
      <section className="py-24 w769:py-16 bg-[#f6f6f6] text-[#16110f] select-none overflow-hidden relative">
        <div className="w-[85%] w1470:w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-[#16110f] uppercase tracking-[2px] text-center mb-12">
            <span className="font-sans font-light mr-2">Recent</span>
            <span>Work</span>
          </h2>

          <div className="w-full mt-4">
            <WorkShowcaseCarousel
              items={recentContentWork.map((item) => ({ src: item.src, title: item.alt }))}
              slidesPerView={3}
              loop={true}
              autoplay={true}
            />
          </div>
        </div>
      </section>

      {/* 6. Other Digital Services Carousel */}
      <section className="w-full bg-[#16110f] py-24 select-none overflow-hidden relative">
        <div className="w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-white uppercase tracking-[2px] text-center mb-16">
            <span className="font-sans font-light">Other Digital</span> Services
          </h2>

          <div className="relative w-full flex items-center px-12 w769:px-0">
            <button
              onClick={() => swiperServicesRef.current?.slidePrev()}
              aria-label="Previous service"
              className="absolute left-0 w769:-left-4 z-20 flex items-center justify-center p-2 rounded-full cursor-pointer hover:bg-white/5 transition-colors"
            >
              <LuChevronLeft className="w-8 h-8 text-neutral-500 hover:text-white transition-colors" />
            </button>

            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              onBeforeInit={(swiper) => {
                swiperServicesRef.current = swiper;
              }}
              slidesPerView={2}
              spaceBetween={20}
              loop={true}
              breakpoints={{
                480: { slidesPerView: 3, spaceBetween: 30 },
                769: { slidesPerView: 4, spaceBetween: 40 },
                1025: { slidesPerView: 5, spaceBetween: 40 },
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

      {/* 7. Beyond Digital */}
      <BeyondServicesCarousel currentCategory="digital-services" titleHighlight="DIGITAL" />

      {/* 8. CTA Let's Talk */}
      <ContactSection
        title="Let's Tell Your Brand Story"
        subtitle="Need strategic editorial, visual, or omnichannel content marketing? Let's chat over coffee."
        theme="dark"
      />
    </main>
  );
}
