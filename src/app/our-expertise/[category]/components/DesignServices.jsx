import { getAssetPath } from "../../../../utils/assetPath";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LuLayoutList,
  LuPrinter,
  LuPenTool,
  LuFingerprint,
  LuMonitor,
} from "react-icons/lu";
import ContactSection from "../../../components/common/ContactSection";
import ClientsCarousel from "../../../components/case-studies/ClientsCarousel";
import BeyondServicesCarousel from "../../../components/common/BeyondServicesCarousel";
import ProductionFaq from "./ProductionFaq";
import { designServicesFaqs } from "@/data/serviceCategories";
import { getPublicServiceSlug } from "@/utils/serviceSlug";

const designServices = [
  {
    slug: "user-experience",
    title: "User Experience Design",
    icon: LuLayoutList,
    description:
      "What's the point of a great product if people can't use it? As designers and As designers and strategists, we...",
  },
  {
    slug: "print-designs",
    title: "Print Design",
    icon: LuPrinter,
    description:
      "Print design goes beyond aesthetics. It is carefully crafted to communicate a message and evoke a response...",
  },
  {
    slug: "logo-design",
    title: "Logo Design",
    icon: LuPenTool,
    description:
      "Your logo is a visual representation of your brand of who or what you are is one of the essential branding elements It's the...",
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    icon: LuFingerprint,
    description:
      "A good brand strategy connects your business to your market. It drives every aspect of your business and...",
  },
  {
    slug: "digital-designs",
    title: "Digital Design",
    icon: LuMonitor,
    description:
      "We are adept in creating bespoke digital experiences that are centred on customer behaviour Our team of...",
  },
];

export default function DesignServices({ data, categoryKey }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  const categoryName = data?.name || "Design Services";
  const heroHeading =
    data?.heroHeading ||
    "We're passionate about <br class='hidden md:block' /> <span class='font-bold'>building brands</span> through <br class='hidden md:block' /> <span class='font-bold'>meaningful design</span>";
  const heroImage = data?.heroImage || "/img/services/design-bg.webp";
  const bioTitle =
    data?.bioTitle || "Design is the Silent Ambassador of Your Brand!";
  const bioParagraphs =
    data?.bioParagraphs && data.bioParagraphs.length > 0
      ? data.bioParagraphs
      : [
          "Design, in every sense, has always been at the heart of what we do. We believe design is not just about how something looks, but how it works and the experience it creates.",
          "Good design is the art of planning, constructing, and projecting ideas and experiences with visual and textual content. We create functional visual strategies that are driven by user behaviour & help communicate your message effectively.",
          "With the passion to build brands through meaningful design & transform ideas into visual communications, we help businesses grow by creating experiences people love. Explore our design services below.",
        ];

  const getSubServiceIcon = (slug, fallbackIndex = 0) => {
    const found = designServices.find((s) => s.slug === slug);
    if (found?.icon) return found.icon;
    const fallbackList = [
      LuLayoutList,
      LuPrinter,
      LuPenTool,
      LuFingerprint,
      LuMonitor,
    ];
    return fallbackList[fallbackIndex % fallbackList.length] || LuLayoutList;
  };

  const subServicesList =
    data?.subServices && data.subServices.length > 0
      ? data.subServices.map((sub, idx) => {
          const slug = getPublicServiceSlug("design-services", sub.slug);
          return {
            slug,
            title: sub.title,
            description: sub.description || sub.metaDescription || "",
            icon: getSubServiceIcon(slug, idx),
          };
        })
      : designServices;

  const clientsTitle = data?.clientsTitle || "OUR CLIENTS";
  const showClients = data?.showClients !== undefined ? data.showClients : true;
  const faqs = data?.faqs || designServicesFaqs;

  const currentSlug = data?.slug || categoryKey || "design-services";

  return (
    <main className="flex-grow flex flex-col w-full font-sans bg-white">
      {/* 1. Header Banner */}
      <section
        className="w-full bg-[#ececec] relative overflow-hidden select-none flex flex-col justify-center min-h-[770px] w1281:min-h-[680px] w1025:min-h-[555px] w769:min-h-0 pt-24 pb-12 w769:pt-32 bg-no-repeat bg-[position:right_bottom] bg-[size:50%_auto] w1470:bg-[size:43%_auto] w1281:bg-[size:43%_auto] w769:bg-none"
        style={{ backgroundImage: `url('${getAssetPath(heroImage)}')` }}
      >
        {/* On mobile, display illustration inline above text */}
        <div className="hidden w769:block w-full px-6 mb-8">
          <Image
            src={getAssetPath(heroImage)}
            alt={`${categoryName} - Creative Design and Branding Services by Digital Latte Mumbai`}
            width={400}
            height={300}
            className="w-[45%] w501:w-[60%] mx-auto block object-contain h-auto"
          />
        </div>

        {/* Text content container */}
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 w769:text-center select-none">
          <h1 className="font-sans text-[44px] w1470:text-[38px] w1281:text-[32px] w1025:text-[26px] w769:text-[22px] text-[#181414] leading-[1.35] tracking-[2px] uppercase select-none">
            {typeof heroHeading === "string" &&
            (heroHeading.includes("<") || heroHeading.includes("\n")) ? (
              <span
                dangerouslySetInnerHTML={{
                  __html: heroHeading.replace(/\n/g, "<br/>"),
                }}
              />
            ) : (
              heroHeading
            )}
          </h1>
        </div>
      </section>

      {/* 2. Breadcrumbs */}
      <div className="w-full bg-white py-6 select-none">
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
          <span aria-current="page" className="font-medium">{categoryName}</span>
        </nav>
      </div>

      {/* 3. Bio Description Section */}
      <section className="w-full bg-white py-16 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col text-center">
          <h2 className="font-sans text-[36px] w769:text-[28px] text-[#16110f] tracking-normal mb-8 select-none">
            <span className="block font-medium">{bioTitle}</span>
          </h2>
          <div className="font-libre text-center mx-auto text-[#000] text-[16px] w769:text-[14px] leading-[1.8] flex flex-col gap-6 select-none">
            {bioParagraphs.map((p, pIdx) => (
              <p
                key={pIdx}
                className="font-light text-[#16110f] text-[16px] w769:text-[16px] leading-[1.6]"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Design Services Grid (Dark Background) */}
      <section className="w-full bg-[#16110f] py-24 select-none">
        <div className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto px-4 flex flex-col">
          {/* Section Heading */}
          <h2 className="font-sans text-[42px] w769:text-[30px] uppercase tracking-[3px] text-center text-white select-none mb-16">
            <span className="font-medium mr-2">
              {categoryName.split(" ")[0]}
            </span>
            <span className="font-light">
              {categoryName.split(" ").slice(1).join(" ") || "Services"}
            </span>
          </h2>

          {/* Grid Container */}
          <div className="grid grid-cols-3 w1025:grid-cols-2 w769:grid-cols-1 gap-12 w1281:gap-8 gap-y-16">
            {subServicesList.map((service) => {
              const IconComp = service.icon || LuLayoutList;
              return (
                <div
                  key={service.slug}
                  className="flex flex-row items-start gap-4"
                >
                  {/* Left Column: Orange outline icon */}
                  <div className="flex-shrink-0 flex items-center justify-center text-[#ff9000] p-1 mt-1 select-none">
                    <IconComp className="w-[38px] h-[38px] stroke-[1.2]" />
                  </div>
                  {/* Right Column: Title and details */}
                  <div className="flex flex-col text-left">
                    <h3 className="font-sans font-medium text-[20px] w1281:text-[15px] tracking-wider mb-2 leading-snug">
                      <Link
                        href={`/our-expertise/${currentSlug}/${service.slug}`}
                        className="text-white hover:text-[#ff9000] transition-colors duration-300"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="font-libre text-[#a3a3a3] text-[14px] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Beyond Design Section */}
      <BeyondServicesCarousel
        currentCategory="design-services"
        titleHighlight="DESIGN"
      />

      {/* 6. Frequently Asked Questions */}
      {faqs && faqs.length > 0 && (
        <ProductionFaq
          items={faqs}
          id="design-services-faq"
          namePrefix="design-faq"
        />
      )}

      {/* 7. Clients Carousel */}
      {showClients && <ClientsCarousel title={clientsTitle} />}

      {/* 7. Let's Talk CTA */}
      <ContactSection
        title="Brew Something Fresh"
        subtitle="Have a digital project, design challenge, or production need? Let's talk over coffee."
        theme="dark"
      />
    </main>
  );
}
