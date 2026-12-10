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

const recentDigitalDesignWork = [
  { title: "DCB Bank Fixed Deposit Promotional Emailer", src: "/img/design/emailer/small/small-2.webp" },
  { title: "Haldiram Festive Sweets Offer Email Campaign", src: "/img/design/emailer/small/small-3.webp" },
  { title: "Tim Hortons New Coffee Flavours Launch Newsletter", src: "/img/design/emailer/small/small-4.webp" },
  { title: "Puneri Paltan Match Tickets Exclusive Fan Emailer", src: "/img/design/emailer/small/small-5.webp" },
  { title: "Kaziranga University Course Admissions Announcement Email", src: "/img/design/emailer/small/small-6.webp" },
  { title: "Goldiee Masale Authentic Spices Range Product Newsletter", src: "/img/design/emailer/small/small-7.webp" },
  { title: "Suhana Quick Meal Mixes Digital Web Banner", src: "/img/design/web-banner/small/small-1.webp" },
  { title: "Bata End of Season Sale High-Impact Display Banner", src: "/img/design/web-banner/small/small-2.webp" },
  { title: "Hell Energy Drink High Voltage Digital Ad Banner", src: "/img/design/web-banner/small/small-3.webp" },
  { title: "Hockey India National Tournament Homepage Hero Banner", src: "/img/design/web-banner/small/small-4.webp" },
  { title: "Kumar Resorts Lonavala Weekend Getaway Promotional Banner", src: "/img/design/web-banner/small/small-5.webp" },
  { title: "Bengal Warriors Matchday Win Celebration Animated Graphic", src: "/img/design/gif/small/small-1.webp" },
  { title: "Times Fashion Week Designer Spotlight Motion Graphic", src: "/img/design/gif/small/small-2.webp" },
  { title: "PINC Wealth Advisory Investment Solutions Digital Graphic", src: "/img/design/gif/small/small-3.webp" },
  { title: "Cadini Italy Luxury Menswear Seasonal Lookbook Graphic", src: "/img/design/gif/small/small-4.webp" },
  { title: "Parry's Pure Refined Sugar Festive Cooking Social Graphic", src: "/img/design/gif/small/small-5.webp" },
];

const otherDesignServices = [
  {
    slug: "user-experience",
    title: "User Experience Design",
    icon: LuLayoutGrid,
  },
  { slug: "brand-identity", title: "Brand Identity", icon: LuPenTool },
  { slug: "print-designs", title: "Print Design", icon: LuPrinter },
  { slug: "logo-design", title: "Logo Design", icon: LuShapes },
  { slug: "digital-designs", title: "Digital Design", icon: LuMonitor },
];

export default function DigitalDesigns() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const swiperServicesRef = useRef(null);

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <Image
            src={`${basePath}/img/digital-design.webp`}
            alt="Digital Design Icon"
            width={85}
            height={85}
            className="w-[85px] h-[85px] object-contain flex-shrink-0 w769:w-[60px] w769:h-[60px]"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[28px] w1281:text-[24px] w769:text-[18px] text-[#181414] font-bold">
              Digital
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
          <span aria-current="page" className="font-medium">Digital Design</span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-20 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[24px] text-[#16110f] tracking-normal mb-8 leading-snug font-medium">
            Design that delivers
          </h2>
          <div className="font-libre text-[#16110f] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 font-light mx-auto text-justify md:text-center">
            <p>
              We are adept in creating bespoke digital experiences that are
              centred around customer behaviour. our highly skilled designers
              know where to find inspiration and how to combine that with
              seamless experiences to create content that not only catches the
              eye but keeps visitors engaged for longer.
            </p>
            <p>
              Be it Emailers, Infographics, Website Banners, Newsletters, Mobile
              App Designs or any other Digital Designs, we don&apos;t just
              create stunning visuals that help you to stand out, we create
              holistic identities. We&apos;re constantly evolving and adapting not
              only because business and design don&apos;t stand still but also
              because we love to brew fresh ideas.
            </p>
            <p>
              If you are looking for a fresh design approach ideas for your
              brand, we&apos;d love to hear from you.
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
              Make it simple,
            </span>{" "}
            <span className="text-[#ff9000] font-sans font-bold">
              but Significant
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
              items={recentDigitalDesignWork}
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
        title="Let's Talk Digital Design"
        subtitle="Looking for fresh digital designs, newsletter templates, social creatives, or high-conversion web banners? Let's connect over coffee."
        theme="dark"
      />
    </main>
  );
}
