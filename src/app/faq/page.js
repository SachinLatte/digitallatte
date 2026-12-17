import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LuMessageCircleQuestion } from "react-icons/lu";
import { constructMetadata, SITE_URL } from "../../utils/seo";
import JsonLd from "../components/seo/JsonLd";
import ContactSection from "../components/common/ContactSection";
import ProductionFaq from "../our-expertise/[category]/components/ProductionFaq";
import { masterFaqs } from "@/data/masterFaqs";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions (FAQ) | Best Digital Agency Mumbai",
  description:
    "Find answers to frequently asked questions about Digital Latte's services, pricing, process, and creative solutions across digital, design, development, and AI.",
  url: "/faq",
});

export default function FaqPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: masterFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "FAQ",
        item: `${SITE_URL}/faq`,
      },
    ],
  };

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-[#f5f5f5] overflow-x-hidden">
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Header Banner (Heading with Icon) */}
      <section className="w-full bg-[#ececec] pt-32 pb-16 flex items-center justify-center min-h-[350px]">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto flex flex-row items-center gap-8 w769:gap-4 select-none">
          <LuMessageCircleQuestion
            aria-hidden="true"
            strokeWidth={1.15}
            className="w-[75px] h-[75px] w769:w-[52px] w769:h-[52px] text-[#ff9000] flex-shrink-0"
          />
          <h1 className="text-left leading-[1.5] uppercase tracking-[1px]">
            <span className="font-sans block text-[38px] w1470:text-[40px] w1281:text-[34px] w769:text-[24px] text-[#181414] font-bold">
              FAQ
            </span>
          </h1>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none border-b border-neutral-100">
        <nav
          aria-label="Breadcrumb"
          className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-2 font-libre font-medium text-[14px] tracking-[1.5px] flex items-center gap-1 select-none"
        >
          <Link href="/" className="transition-colors hover:text-[#ff9000]">
            Home
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt=""
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium text-[#ff9000]">
            FAQ
          </span>
        </nav>
      </div>

      {/* 3. Centered Intro Heading & Paragraph */}
      <section className="w-full bg-white py-16 md:py-20">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto text-center">
          <h2 className="font-sans text-[32px] w1281:text-[28px] w769:text-[22px] font-medium leading-[1.35] text-[#181414] mb-5">
            Our Use and Sharing of the Information
          </h2>
          <p className="font-libre font-light text-[15px] sm:text-[16px] leading-[1.85] text-[#4a4a4a] max-w-3xl mx-auto">
            Ideas excite us, they shape the future, add value, and signal change. Through fresh ideas, we blend together beautiful designs, functional digital strategies, and engaging experiences.
          </p>
        </div>
      </section>

      {/* 3. Master Accordion Section */}
      <div className="relative overflow-hidden bg-[#f5f5f5]">
        <Image
          src={`${basePath}/img/elements-02.png`}
          alt=""
          width={460}
          height={460}
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-5 -bottom-16 w-[320px] h-[320px] md:w-[460px] md:h-[460px] object-contain opacity-[0.30]"
        />
        <div className="relative z-10">
          <ProductionFaq
            items={masterFaqs}
            title="Frequently Asked Questions"
            id="master-faq"
            namePrefix="master-faq"
            sectionBgClass="bg-transparent"
            headingClassName="mb-10 text-center font-sans text-[36px] font-medium leading-tight text-[#181414] w1281:text-[32px] w769:text-[26px]"
            cardRadiusClass="rounded-[10px]"
            cardClosedClassName="border-transparent bg-[#e6e6e6] hover:bg-[#dedede]"
            buttonClassName="px-5 py-[18px] text-[1rem] font-semibold"
            chevronClassName="text-[#ff9000]"
          />
        </div>
      </div>

      {/* 4. Contact CTA */}
      <ContactSection
        title="Still Have Questions?"
        subtitle="Feel free to drop us a line or schedule a coffee chat to discuss your brand's unique needs."
        theme="dark"
      />
    </main>
  );
}
