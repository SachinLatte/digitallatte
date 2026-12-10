"use client";

import { getAssetPath } from "../utils/assetPath";
import React, { useRef } from "react";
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
  LuChevronLeft,
  LuChevronRight,
} from "react-icons/lu";
import ContactSection from "../app/components/common/ContactSection";
import WorkShowcaseCarousel from "../app/components/ui/WorkShowcaseCarousel";
import BeyondServicesCarousel from "../app/components/common/BeyondServicesCarousel";

// Import Swiper styles
import "swiper/css";
import { Autoplay } from "swiper/modules";

const recentWork = [
  {
    src: "/img/digital/social-meida-creatives/full-size/pinc2.webp",
    alt: "PINC Wealth Advisory Brand Identity & Social Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/bengal-warriors1.webp",
    alt: "Bengal Warriors Pro Kabaddi League Matchday Social Media Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/dcb1.webp",
    alt: "DCB Bank Digital Banking & Savings Social Media Creative",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/goldiee1.webp",
    alt: "Goldiee Masale Festive Recipes & Engagement Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/hocky1.webp",
    alt: "Hockey India International Tournament Fan Cheer Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/ku-1.webp",
    alt: "Kaziranga University Campus Life & Admissions Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/puneripaltan1.webp",
    alt: "Puneri Paltan #Paltangiri Match Buzz & Player Highlights",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/patna2.webp",
    alt: "Patna Pirates Pro Kabaddi Championship Social Creatives",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/suhana.webp",
    alt: "Suhana Masale Traditional Flavour Stories & UGC Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/1-big.webp",
    alt: "Tim Hortons India Store Launch & Fresh Brew Social Campaign",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/3-big.webp",
    alt: "Hell Energy Drink Active Lifestyle & High-Octane Engagement Post",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/4-big.webp",
    alt: "Haldiram Snack Fest & Quick Commerce Social Promotion",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/5-big.webp",
    alt: "Times Fashion Week Runway Showcase & Influencer Coverage",
  },
  {
    src: "/img/digital/social-meida-creatives/full-size/6-big.webp",
    alt: "Cadini Italy Autumn-Winter Menswear Social Media Visual",
  },
];

const otherServices = [
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    icon: LuThumbsUp,
  },
  { slug: "content-marketing", title: "Content Marketing", icon: LuFileText },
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

export default function SocialMediaMarketing() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16  flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/social-media-marketing.webp`}
            alt="Social Media Marketing Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-medium">
              Social Media
            </span>
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] -mt-1 font-bold">
              {" "}
              Marketing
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
            alt=""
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
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium">
            Social Media Marketing
          </span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            Don&apos;t just connect with people. Connect with the right people.
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto">
            <p>
              Customers today are more engaged than ever before, thanks to the
              Social Media that gives them direct access to businesses. But the
              story isn&apos;t the same for the brands. Not only is it difficult
              for brands to find the right Social Media Strategy, but cutting
              through the noise is overwhelming.
            </p>
            <p>
              Social media can be the cornerstone of your online content mix,
              supporting aspects like driving website traffic, PR outreach,
              remarketing via paid adverts, and providing valuable insights for
              your CRM. We isolate key Social Media Marketing platforms that
              present opportunities for your brand and outline strategies to
              develop, manage, and grow those platforms.
            </p>
            <p>
              Our Social Media Marketing team can help your brand engage with
              your audience through compelling designs, unique applications,
              meaningful interactions, and relevant content primed to entice
              participation and feedback.
            </p>
            <p>
              If you&apos;re looking for creative &amp; fresh ways to leverage
              Social Media Marketing &amp; build an online community, we can
              help you realise your social media marketing goals.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Orange Statement Banner (Dark Background) */}
      <section className="w-full bg-[#16110f] py-20 px-6 sm:px-12 text-center text-white relative overflow-hidden select-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[#ff9000]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="mx-auto relative z-10">
          <p className="font-sans text-[35px] w1281:text-[24px] w769:text-[18px] leading-relaxed tracking-wide text-gray-300 uppercase">
            <span className="font-sans font-bold text-white">Social media</span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              isn&apos;t just a marketing tool,
            </span>{" "}
            It&apos;s a <br />
            conversation. - and it&apos;s{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              happening with or without you.
            </span>
          </p>
        </div>
      </section>

      {/* 5. Recent Work Grid with Carousel */}
      <section className="py-24 w769:py-16 w501:py-12 bg-white text-[#16110f] border-t border-neutral-100">
        <div className="w-[90%] mx-auto text-center flex flex-col items-center">
          <h2 className="font-bold text-[42px] w769:text-[30px] text-[#181414] uppercase tracking-[1px] font-light text-center mb-5 select-none">
            <span className="font-medium">RECENT</span> WORK
          </h2>

          {/* Dynamic Reusable Carousel Component */}
          <div className="w-full mt-4">
            <WorkShowcaseCarousel
              items={recentWork.map((item) => ({
                src: item.src,
                title: item.alt,
              }))}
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

      {/* 7. Beyond Digital Section */}
      <BeyondServicesCarousel
        currentCategory="digital-services"
        titleHighlight="DIGITAL"
      />

      {/* 8. CTA Let's Talk */}
      <ContactSection
        title="Brew Something Fresh"
        subtitle="Have a digital project, design challenge, or production need? Let's talk over coffee."
        theme="dark"
      />
    </main>
  );
}
