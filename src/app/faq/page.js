import React from "react";
import Link from "next/link";
import Image from "next/image";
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
    <main className="flex-grow flex flex-col w-full font-sans bg-white overflow-x-hidden">
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      {/* 1. Hero Header Banner */}
      <section className="relative w-full pt-[8%] pb-[4%] w769:py-16 w501:py-12 bg-[#ececec] text-[#16110f] select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto text-left">
          <h1 className="text-[65px] w1601:text-[60px] w1281:text-[55px] w1025:text-[40px] w769:text-[32px] w480:text-[26px] text-[#181414] uppercase leading-[1.25] tracking-[2px] font-light">
            Frequently <strong className="font-bold">Asked Questions</strong>
          </h1>
          <p className="text-[20px] w1440:text-[18px] w1025:text-[16px] w480:text-[14px] text-[#222222] font-light leading-[1.65] mt-6 w480:mt-3 max-w-3xl">
            Everything you need to know about working with Digital Latte — our process, capabilities, engagement models, and creative philosophy.
          </p>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none border-b border-neutral-100">
        <nav
          aria-label="Breadcrumb"
          className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-2 font-libre font-bold text-[14px] tracking-[1.5px] flex items-center gap-1 select-none"
        >
          <Link href="/" className="transition-colors hover:text-[#ff9000]">
            Home
          </Link>
          <Image
            src={`${basePath}/img/right_arrow_new.webp`}
            alt="arrow"
            width={10}
            height={10}
            className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1"
          />
          <span aria-current="page" className="font-medium text-neutral-500">
            FAQ
          </span>
        </nav>
      </div>

      {/* 3. Master Accordion Section */}
      <ProductionFaq
        items={masterFaqs}
        title="All Questions"
        id="master-faq"
        namePrefix="master-faq"
      />

      {/* 4. Contact CTA */}
      <ContactSection
        title="Still Have Questions?"
        subtitle="Feel free to drop us a line or schedule a coffee chat to discuss your brand's unique needs."
        theme="dark"
      />
    </main>
  );
}
