import React from "react";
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

      {/* 1. Hero Header Banner */}
      <section className="relative w-full pt-[8%] pb-[4%] w1025:pt-24 w1025:pb-12 w501:pt-20 w501:pb-10 bg-[#ececec] text-[#181414] select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto text-left">
          <h1 className="text-[45px] w1601:text-[42px] w1281:text-[38px] w1025:text-[34px] w769:text-[30px] w480:text-[26px] text-[#181414] uppercase leading-[1.2] tracking-[1px] font-bold">
            FAQ
          </h1>
        </div>
      </section>

      {/* 2. Dark Statement Banner */}
      <section className="w-full bg-[#16110f] py-24 w1025:py-16 w501:py-12">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto text-center">
          <h2 className="font-sans text-[24px] w1281:text-[22px] w769:text-[18px] w480:text-[16px] font-normal uppercase tracking-[2.5px] leading-[1.35] text-[#ff9000] mb-4">
            OUR USE AND SHARING OF THE INFORMATION
          </h2>
          <p className="font-libre font-light text-[15px] w769:text-[14px] leading-[1.8] text-[#868382] max-w-4xl mx-auto">
            Ideas excite us, they shape the future, add value, and signal change. Through fresh ideas, we blend together beautiful designs, functional digital strategies, and engaging experiences.
          </p>
        </div>
      </section>

      {/* 3. Master Accordion Section */}
      <ProductionFaq
        items={masterFaqs}
        title="Frequently Asked Questions"
        id="master-faq"
        namePrefix="master-faq"
        sectionBgClass="bg-[#f5f5f5]"
        headingClassName="mb-10 text-center font-sans text-[36px] font-medium leading-tight text-[#181414] w1281:text-[32px] w769:text-[26px]"
        cardRadiusClass="rounded-[10px]"
        cardClosedClassName="border-transparent bg-[#e6e6e6] hover:bg-[#dedede]"
        buttonClassName="px-5 py-[18px] text-[15px] font-semibold"
        chevronClassName="text-[#ff9000]"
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
