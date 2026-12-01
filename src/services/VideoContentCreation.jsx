"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  LuThumbsUp,
  LuFileText,
  LuSearch,
  LuTrendingUp,
  LuCoins,
  LuTarget,
  LuMegaphone,
  LuShoppingBag,
  LuLayers,
  LuPlay,
  LuChevronLeft,
  LuChevronRight,
  LuX,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

import "swiper/css";
import { Autoplay } from "swiper/modules";

const recentVideoWork = [
  {
    id: "kPIgF8PX5o0",
    title: "Hockey India Tournament Anthem & Fan Campaign Video",
    src: "/img/hockey-recent-work.jpg",
  },
  {
    id: "iEEfG9PfPNU",
    title: "Raheja Real Estate Lifestyle Brand Film",
    src: "/img/raheja-recent-work.jpg",
  },
  {
    id: "FvA8SuVJYyQ",
    title: "Puneri Paltan Pro Kabaddi Team Anthem Video",
    src: "/img/puneri-paltan-recent-work.jpg",
  },
  {
    id: "wwpa5Bn5LhI",
    title: "Patna Pirates Pro Kabaddi Digital Campaign Film",
    src: "/img/patna-recent-work.jpg",
  },
  {
    id: "C9fQUVPcD4o",
    title: "Goldiee Masale Festive Story & Product Video",
    src: "/img/goldiee-recent-work-video.jpg",
  },
  {
    id: "JMatQZoJGlk",
    title: "Bengal Warriors Pro Kabaddi Matchday Video Campaign",
    src: "/img/bengal-warriors-recent-work.jpg",
  },
];

const otherServices = [
  { slug: "social-media-marketing", title: "Social Media Marketing", icon: LuThumbsUp },
  { slug: "content-marketing", title: "Content Marketing", icon: LuFileText },
  { slug: "seo", title: "Search Engine Optimization", icon: LuSearch },
  { slug: "google-analytics", title: "Google Analytics & Reporting", icon: LuTrendingUp },
  { slug: "digital-media-planning", title: "Digital Media Planning", icon: LuCoins },
  { slug: "digital-strategy-consulting", title: "Digital Strategy Consulting", icon: LuTarget },
  { slug: "influencer-marketing", title: "Influencer Campaigns", icon: LuMegaphone },
  { slug: "ecommerce-solutions", title: "Ecommerce & Quick Commerce", icon: LuShoppingBag },
  { slug: "amazon-enhanced-brand-content", title: "Enhanced Brand Content", icon: LuLayers },
];

export default function VideoContentCreation() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);
  const swiperWorkRef = useRef(null);
  const [activeVideoId, setActiveVideoId] = useState(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/video-content-creation.png`}
            alt="Video Content Creation Services Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-medium">
              Video Content
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-bold">
              Creation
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
            Video Content Creation
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            <span>Still think you</span>
            <br className="hidden sm:inline" />
            <span> can compete without video?</span>
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              Faster data speed, upgraded smartphones and the rise of content
              distribution networks (CDNs) have changed the way people consume
              information on the Internet. Video Content is no longer just an
              addition to an organisation&apos;s promotional collaterals, but
              creating engaging and unique video content has become a vital cog of
              any digital marketing strategy.
            </p>
            <p>
              We create shareable video content that builds real value,
              captivates audiences, inspires action and drives results. Videos
              that are voluntarily shared among a receptive and engaged target
              audience, amplifying organic reach while building trust and brand
              loyalty.
            </p>
            <p>
              Whether you choose to create product videos, explainer videos,
              customer testimonial videos, company culture videos, training
              videos, fun/viral videos or event videos, we integrate consumer
              perspectives and brand relevance seamlessly within the storyline.
            </p>
            <p>
              Shoot us an email for a quick discussion about your Video Content
              Creation.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Statement Banner */}
      <section className="w-full bg-[#16110f] py-20 px-6 sm:px-12 text-center text-white relative overflow-hidden select-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff9000]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mx-auto relative z-10">
          <p className="font-sans text-[35px] w1281:text-[24px] w769:text-[18px] leading-relaxed tracking-wide text-gray-300 uppercase">
            <span className="font-sans font-bold text-white">Effective video</span>{" "}
            <span>is a</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              video that drives action.
            </span>
          </p>
        </div>
      </section>

      {/* 5. Recent Video Work Carousel */}
      <section className="py-24 w769:py-16 bg-[#f6f6f6] text-[#16110f] select-none overflow-hidden relative">
        <div className="w-[85%] w1470:w-[90%] mx-auto px-4 relative">
          <h2 className="font-sans font-bold text-[42px] w769:text-[30px] text-[#16110f] uppercase tracking-[2px] text-center mb-12">
            <span className="font-sans font-light mr-2">Recent</span>
            <span>Work</span>
          </h2>

          <div className="relative w-full flex items-center px-10 w769:px-6">
            <button
              onClick={() => swiperWorkRef.current?.slidePrev()}
              aria-label="Previous video"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full cursor-pointer text-[#bfbfbf] hover:text-[#16110f] transition-colors"
            >
              <LuChevronLeft className="w-8 h-8" />
            </button>

            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              onBeforeInit={(swiper) => {
                swiperWorkRef.current = swiper;
              }}
              slidesPerView={1}
              spaceBetween={24}
              loop={true}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
              }}
              className="w-full"
            >
              {recentVideoWork.map((video) => (
                <SwiperSlide key={video.id}>
                  <button
                    type="button"
                    onClick={() => setActiveVideoId(video.id)}
                    aria-label={`Play ${video.title}`}
                    className="group relative block w-full aspect-square overflow-hidden rounded-xl bg-neutral-900 cursor-pointer"
                  >
                    <Image
                      src={getAssetPath(video.src)}
                      alt={video.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/25 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-black/70 group-hover:bg-[#ff9000] text-white flex items-center justify-center transition-colors">
                        <LuPlay className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                    </span>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              onClick={() => swiperWorkRef.current?.slideNext()}
              aria-label="Next video"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full cursor-pointer text-[#bfbfbf] hover:text-[#16110f] transition-colors"
            >
              <LuChevronRight className="w-8 h-8" />
            </button>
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
        title="Let's Create Impactful Videos"
        subtitle="Have a product film, brand story, or social reel campaign in mind? Let's talk over coffee."
        theme="dark"
      />

      {/* Video Lightbox Modal */}
      {activeVideoId && (
        <div
          className="fixed inset-0 z-[99999] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveVideoId(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-black rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveVideoId(null)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 text-white hover:bg-[#ff9000] flex items-center justify-center cursor-pointer transition-colors"
            >
              <LuX className="w-6 h-6" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideoId}?autoplay=1&rel=0`}
                title="Video Content Creation Work Showcase"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
