"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";

import { getAssetPath } from "../../../../utils/assetPath";
import ContactSection from "../../../components/common/ContactSection";

const BeyondServicesCarousel = dynamic(
  () => import("../../../components/common/BeyondServicesCarousel"),
);

const caseStudiesData = [
  {
    heading: (
      <>
        From brief to <br /> breakthrough
      </>
    ),
    lead: "From first idea to finished asset, we create original, brand-ready work designed to scale.",
    checklist: [
      "AI can make the process faster.",
      "But great creative still needs direction.",
      "We bring strategy, creativity and AI together in a structured workflow designed to turn ideas into brand-ready output, not just interesting experiments.",
    ],
    image: "/img/ai-excellence/AI-excellence_a.webp",
    alt: "AI Creative Production",
  },
  {
    heading: (
      <>
        More versions. <br /> More possibilities.
      </>
    ),
    lead: "One strong idea, expanded across formats, platforms, markets and moments.",
    checklist: [
      "A campaign thought can become a film.",
      "A film can become multiple edits.",
      "A key visual can become an entire visual world.",
      "One market can become many languages, formats and audiences.",
      "AI helps us extend the life of an idea without sending every new execution back to the starting line.",
    ],
    image: "/img/ai-excellence/AI-excellence_b.webp",
    alt: "More versions. More possibilities.",
  },
  {
    heading: (
      <>
        Human thinking. <br /> AI-powered making
      </>
    ),
    lead: "AI accelerates the making. Human judgement shapes what makes the cut.",
    checklist: [
      "AI can make more. We make it matter.",
      "AI brings speed, scale and possibility.",
      "We bring context, instinct, taste and intent.",
      "AI brings the possibilities. We bring the taste.",
      "The future isn't human or AI. It's human and AI.",
    ],
    image: "/img/ai-excellence/AI-excellence_c.webp",
    alt: "Human thinking. AI-powered making",
  },
  {
    heading: (
      <>
        From Possibility to <br /> Precision
      </>
    ),
    lead: "Generated fast. Directed, refined and finished with intent.",
    checklist: [
      "Great AI work is not about generating more.",
      "Getting every frame, expression and detail exactly right.",
      "From visual consistency to final polish",
      "Until the work feels less like a generation.",
      "And more like a creative decision.",
    ],
    image: "/img/ai-excellence/AI-excellence_d.webp",
    alt: "From Possibility to Precision",
  },
];

const aiServicesData = [
  {
    title: "AI Video Production",
    slug: "ai-video-production",
    desc: "From brand films and product stories to social-first content, we combine creative direction, AI-generated visuals, motion, editing and sound to create films without conventional production limitations.",
    image: "/img/ai-excellence/ai_service_video.webp",
    featured: true,
  },
  {
    title: "Generative AI",
    slug: "generative-ai",
    desc: "Turn ideas into visual worlds. We use Generative AI to create campaign imagery, key visuals, concept art and content variations designed around your brand - not around what the tool happens to generate.",
    image: "/img/ai-excellence/ai_service_generative.webp",
    featured: true,
  },
  {
    title: "AI Character Development",
    slug: "ai-character-development",
    desc: "Create characters people can recognise, remember and return to. From mascots and fictional personalities to digital presenters, we build distinctive characters designed for consistent, ongoing storytelling.",
    image: "/img/ai-excellence/ai_service_character.webp",
    featured: false,
  },
  {
    title: "AI Product Visualisation",
    slug: "ai-product-visualisation",
    desc: "Put your product anywhere. Without taking it everywhere. We create premium product imagery, lifestyle environments and campaign-ready visual assets without organizing a new shoot for every campaign, season or occasion.",
    image: "/img/ai-excellence/ai_service_product.webp",
    featured: false,
  },
  {
    title: "AI Audio Production",
    slug: "ai-audio-production",
    desc: "Give every idea the right voice. From AI-assisted voiceovers and multilingual localisation to music, sound design and audio adaptations, we create sound built to travel across content, markets and audiences.",
    image: "/img/ai-excellence/ai_service_voice.webp",
    featured: false,
  },
];

const uspData = [
  {
    title: ["STRATEGY BEFORE", "PROMPTS"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    paragraphs: [
      "We start with the problem, not the platform.",
      "Brand. Audience. Objective. Idea.",
      "AI comes after.",
    ],
  },
  {
    title: ["BUILT AROUND", "YOUR BRAND"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    paragraphs: [
      "We develop visual directions around your identity, tone, product, audience & existing brand language to create work that feels recognisable, not generic.",
    ],
  },
  {
    title: ["HUMAN +", "AI"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="20" x2="12" y2="12" />
        <line x1="12" y1="12" x2="6" y2="6" />
        <line x1="12" y1="12" x2="18" y2="6" />
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="12" cy="20" r="2.5" />
      </svg>
    ),
    paragraphs: [
      "AI expands the possibilities.",
      "People make the decisions.",
      "Our teams direct, curate and refine every output until it feels crafted - not generated.",
    ],
  },
  {
    title: ["BUILT TO", "SCALE"],
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="13 19 22 12 13 5 13 19" />
        <polygon points="2 19 11 12 2 5 2 19" />
      </svg>
    ),
    paragraphs: [
      "One strong idea can travel further.",
      "Across formats. Platforms. Markets. Languages.",
      "Without rebuilding the creative process every time.",
    ],
  },
];

const clientLogos = [
  {
    name: "Hell Energy",
    src: "/img/clientele/top_brands/hell-energy-logo.webp",
  },
  {
    name: "Cradle of Life",
    src: "/img/clientele/real-estate/cradleoflife_logo.webp",
  },
  { name: "Cravana", src: "/img/clientele/fmcg/cravana_logo.webp" },
  { name: "Suhana", src: "/img/clientele/top_brands/suhana.webp" },
  { name: "Parrys", src: "/img/clientele/fmcg/parrys-logo.webp" },
  { name: "Goldiee", src: "/img/clientele/top_brands/goldiee_logo.webp" },
  {
    name: "Puneri Paltan",
    src: "/img/clientele/sports/puneripaltan_logo.webp",
  },
  { name: "EPL Global", src: "/img/clientele/B2B/essel.webp" },
  { name: "Revae Beaute", src: "/img/clientele/beauty/revae_logo.webp" },
];

const sectionWidth = "mx-auto w-3/4 max-[1441px]:w-[85%]";
const sectionHeading =
  "font-sans text-[44px]/[1.2] font-semibold text-[#111] capitalize max-[1601px]:text-[35px]";
const sectionCopy =
  "text-[16px]/[1.65] font-normal text-[#2c2c2c] max-[992px]:text-[14.5px]/[22px]";
const contactButton =
  "mt-[30px] cursor-pointer rounded-full border border-white px-[25px] py-3 font-libre text-[14px] text-white uppercase transition-colors hover:bg-[#ff9000] max-[992px]:mt-5";
const beyondCategories = [
  "web-development-services",
  "digital-services",
  "production-services",
  "design-services",
  "ai-excellence",
];

const faqCol1 = [
  {
    question: "What is an AI creative agency?",
    answer:
      "An AI creative agency combines human strategy, creativity and brand thinking with artificial intelligence to develop content faster and explore new creative possibilities. At Digital Latte, AI supports the creative process across video, visuals, characters, product imagery and audio, while human teams continue to direct, curate and refine the final output.",
  },
  {
    question: "What AI creative services does Digital Latte offer?",
    answer: (
      <>
        Digital Latte&apos;s AI Excellence offering includes{" "}
        <Link
          href="/our-expertise/ai-excellence/ai-video-production"
          className="text-[#ff9000] font-semibold hover:underline"
        >
          AI Video Production,
        </Link>{" "}
        <Link
          href="/our-expertise/ai-excellence/generative-ai"
          className="text-[#ff9000] font-semibold hover:underline"
        >
          Generative AI,
        </Link>{" "}
        <Link
          href="/our-expertise/ai-excellence/ai-character-development"
          className="text-[#ff9000] font-semibold hover:underline"
        >
          AI Character Development,
        </Link>{" "}
        <Link
          href="/our-expertise/ai-excellence/ai-product-visualisation"
          className="text-[#ff9000] font-semibold hover:underline"
        >
          AI Product Visualisation,
        </Link>{" "}
        and{" "}
        <Link
          href="/our-expertise/ai-excellence/ai-audio-production"
          className="text-[#ff9000] font-semibold hover:underline"
        >
          AI Audio Production.
        </Link>{" "}
        Together, these capabilities help brands create films, campaign visuals,
        digital characters, product imagery, voiceovers, sound and scalable
        content across platforms and markets.
      </>
    ),
  },
  {
    question: "How can brands use AI in marketing and creative campaigns?",
    answer:
      "Brands can use AI to create campaign visuals, advertising films, social content, product imagery, digital characters, multilingual voiceovers and multiple creative adaptations. AI also makes it possible to explore concepts and visual worlds that may be difficult or expensive to produce conventionally, while allowing approved ideas to scale across formats and audiences.",
  },
];

const faqCol2 = [
  {
    question: "Does AI replace human creativity in advertising and marketing?",
    answer: (
      <>
        No. AI expands what creative teams can explore and produce, but
        strategy, storytelling, taste and judgment still require human
        direction. Digital Latte follows a{" "}
        <strong className="font-semibold text-[#111111]">Human + AI</strong>{" "}
        approach where ideas and brand objectives lead the process, while AI
        helps bring those ideas to life in new and more scalable ways.
      </>
    ),
  },
  {
    question:
      "How do you ensure AI-generated content stays consistent with a brand?",
    answer:
      "We start with the brand rather than the AI tool. Existing identity, visual language, tone, audience, product details and campaign objectives guide the creative direction. Every output is then selected, refined and quality-checked so that the work feels intentionally designed for the brand rather than looking like generic AI-generated content.",
  },
  {
    question:
      "Why work with an AI-powered digital marketing agency in Mumbai, India?",
    answer:
      "Working with an AI-powered digital marketing agency gives brands access to creative strategy, digital expertise and AI production within one integrated team. Digital Latte combines its experience across digital marketing, design and content production with AI capabilities to help brands create, adapt and scale high-quality creative across India and global markets.",
  },
];

export default function AiExcellenceServices() {
  const sectionRef = useRef(null);
  const mobileContainerRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqs, setOpenFaqs] = useState([null, null]);

  const scrollToContact = (e) => {
    e?.preventDefault?.();
    const contactEl =
      document.getElementById("contact-us") || document.querySelector("footer");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSlide = (index) => {
    const isMobile = window.innerWidth < 992;
    if (isMobile && mobileContainerRef.current) {
      const container = mobileContainerRef.current;
      const target = container.children[index];
      if (target) {
        container.scrollTo({
          left: target.offsetLeft,
          behavior: "smooth",
        });
      }
      setActiveSlide(index);
      return;
    }

    const section =
      sectionRef.current || document.getElementById("ai-case-studies");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const sectionHeight = section.offsetHeight;
    const windowHeight = window.innerHeight;
    const totalScrollable = sectionHeight - windowHeight;
    if (totalScrollable <= 0) return;
    const targetScroll =
      sectionTop + (index / (caseStudiesData.length - 1)) * totalScrollable;
    if (window.lenis) {
      window.lenis.scrollTo(targetScroll, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  // Desktop Stacked Scroll Animation (Exact logic matching live reference)
  useEffect(() => {
    const section =
      sectionRef.current || document.getElementById("ai-case-studies");
    if (!section) return;

    const dots = section.querySelectorAll(".ai-case-dot");
    const steps = section.querySelectorAll(".ai-case-step");
    const numSlides = steps.length;
    let currentActive = -1;

    function update() {
      const isMobile = window.innerWidth < 992;
      if (isMobile) {
        currentActive = -1;
        steps.forEach(function (step) {
          step.classList.remove("past", "future");
          step.classList.add("active");
          const media = step.querySelector(".ai-case-step-media");
          const content = step.querySelector(".ai-case-step-content");
          if (media) {
            media.style.transform = "";
            media.style.opacity = "";
            media.style.zIndex = "";
          }
          if (content) {
            content.style.transform = "";
            content.style.opacity = "";
          }
        });
        return;
      }

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      const totalScrollable = sectionHeight - windowHeight;
      if (totalScrollable <= 0) return;
      const scrolled = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      const floatIndex = rawProgress * (numSlides - 1);

      steps.forEach(function (step, i) {
        const diff = i - floatIndex;
        const media = step.querySelector(".ai-case-step-media");
        const content = step.querySelector(".ai-case-step-content");

        // 3D Media Stack Animation (Exact Live Formula)
        if (media) {
          const translateY = diff * 620;
          const rotate = diff * 18;
          const scale = Math.max(0.85, 1 - Math.abs(diff) * 0.05);
          let opacity = 1;
          if (diff < 0) {
            opacity = Math.max(0, 1 + diff * 0.9);
          } else if (diff > 1.1) {
            opacity = Math.max(0, 1 - (diff - 1.1) * 0.85);
          } else {
            opacity = 1;
          }
          const zIndex = Math.round(30 - diff * 5);
          media.style.transform = `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`;
          media.style.opacity = opacity;
          media.style.zIndex = zIndex;
        }

        // Smooth Crossfading Text Animation (Exact Live Formula)
        if (content) {
          const textTranslateY = diff * 20;
          const textOpacity = Math.max(0, 1 - Math.abs(diff) * 1.5);
          content.style.transform = `translateY(${textTranslateY}px)`;
          content.style.opacity = textOpacity;
        }

        step.style.pointerEvents = Math.abs(diff) < 0.4 ? "auto" : "none";
        step.classList.toggle("active", Math.abs(diff) < 0.5);
      });

      const currentSlide = Math.min(
        numSlides - 1,
        Math.max(0, Math.round(floatIndex)),
      );
      if (currentSlide !== currentActive) {
        currentActive = currentSlide;
        setActiveSlide(currentSlide);
        dots.forEach(function (dot, idx) {
          dot.classList.toggle("active", idx === currentSlide);
        });
      }
    }

    let animationFrame = null;
    function onScroll() {
      if (animationFrame !== null) return;
      animationFrame = requestAnimationFrame(() => {
        animationFrame = null;
        update();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    if (window.lenis) {
      window.lenis.on("scroll", onScroll);
    }
    update();

    return () => {
      if (animationFrame !== null) cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (window.lenis) {
        window.lenis.off("scroll", onScroll);
      }
    };
  }, []);

  // Mobile Autoplay Carousel
  useEffect(() => {
    const container = mobileContainerRef.current;
    if (!container) return;

    let currentSlide = 0;
    let resumeAfter = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pauseAutoplay = () => {
      resumeAfter = Date.now() + 5000;
    };

    const handleScroll = () => {
      if (window.innerWidth >= 992) return;
      const step = container.children[1]?.offsetLeft;
      if (!step) return;
      currentSlide = Math.min(
        caseStudiesData.length - 1,
        Math.round(container.scrollLeft / step),
      );
      setActiveSlide(currentSlide);
    };

    const autoplayTimer = setInterval(() => {
      if (
        window.innerWidth >= 992 ||
        reducedMotion.matches ||
        Date.now() < resumeAfter
      )
        return;
      const target =
        container.children[(currentSlide + 1) % caseStudiesData.length];
      container.scrollTo({ left: target.offsetLeft, behavior: "smooth" });
    }, 4000);

    container.addEventListener("pointerdown", pauseAutoplay, { passive: true });
    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearInterval(autoplayTimer);
      container.removeEventListener("pointerdown", pauseAutoplay);
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="flex w-full grow flex-col bg-white [&>section:not([data-beyond-services])]:font-libre [&>section:not([data-beyond-services])_p]:font-libre!">
      {/* 1. HERO BANNER */}
      <section className="relative flex h-[773px] w-full items-center overflow-hidden bg-[#ebebeb] pl-[13%] max-[1441px]:h-[680px] max-[1201px]:h-[580px] max-[1201px]:pl-[8%] max-[992px]:h-auto max-[992px]:flex-col max-[992px]:px-[15px] max-[992px]:pt-[70px] max-[992px]:pb-[25px] max-[481px]:px-3 max-[481px]:pt-[65px] max-[481px]:pb-5">
        <div className="relative z-10 max-[992px]:order-2 max-[992px]:text-center">
          <h1 className="font-sans text-[46px]/[70px] font-normal text-[#181414] uppercase max-[1441px]:text-[42px]/[60px] max-[1201px]:text-[36px]/[50px] max-[992px]:text-[28px]/[38px] max-[768px]:text-[24px]/[34px] max-[481px]:text-[clamp(17px,5.38vw,21px)]/[29px]">
            <span className="block">
              TURNING <strong className="font-bold">IMAGINATION</strong> INTO
            </span>
            <span className="block">
              EXTRAORDINARY <strong className="font-bold">POSSIBILITIES</strong>
              ,
            </span>
            <span className="block">
              POWERED BY <strong className="font-bold">AI</strong>.
            </span>
          </h1>
        </div>
        <div className="pointer-events-none absolute top-1/2 right-[7.3%] flex h-[92%] w-1/2 -translate-y-1/2 items-center max-[1681px]:h-4/5 max-[1441px]:top-[52.5%] max-[1441px]:right-20 max-[1441px]:w-[48%] max-[1201px]:right-10 max-[1201px]:w-[45%] max-[992px]:static max-[992px]:order-1 max-[992px]:mb-4 max-[992px]:h-auto max-[992px]:w-full max-[992px]:max-w-[340px] max-[992px]:translate-y-0 max-[768px]:max-w-[250px] max-[481px]:mb-3">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            width={368}
            height={368}
            className="block size-full max-h-[750px] object-contain object-right max-[992px]:aspect-square max-[992px]:h-auto max-[992px]:object-center"
          >
            <source
              src={getAssetPath(
                "/img/ai-excellence/ai-excellence-right-video.mp4",
              )}
              type="video/mp4"
            />
          </video>
        </div>
      </section>

      {/* 2. BREADCRUMBS & BIO */}
      <div className="w-full bg-white pt-8 pb-[50px] font-libre max-[992px]:pt-10 max-[992px]:pb-5 [&_p]:font-libre!">
        <div className={`${sectionWidth} max-[992px]:w-[79%]`}>
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-1 text-[14px] font-semibold max-[992px]:mb-6 max-[501px]:text-[12px]"
          >
            <Link
              href="/what-we-brew"
              className="transition-colors"
            >
              Our Expertise
            </Link>
            <Image
              src={getAssetPath("/img/right_arrow_new.webp")}
              alt=""
              width={10}
              height={10}
              className="w-[10px] h-[10px] object-contain select-none pointer-events-none mx-1 shrink-0"
            />
            <span aria-current="page" className="font-normal">
              AI Excellence
            </span>
          </nav>

          <h2 className="mb-5 text-center text-[38px]/[46px] font-normal tracking-[1px] text-[#181414] capitalize max-[1441px]:text-[46px]/[58px] max-[1201px]:text-[38px]/[50px] max-[992px]:text-[28px]/[38px] max-[768px]:mb-[14px] max-[768px]:text-[24px]/[33px] max-[481px]:text-[20px]/[28px]">
            AI can generate <br /> almost anything.
          </h2>
          <div className="flex flex-col gap-[15px] text-center text-[16px]/[28px] font-normal text-[#16110f] max-[1201px]:text-[15.5px]/[27px] max-[992px]:text-[14.5px]/[24px] max-[768px]:gap-3 max-[768px]:text-[14px]/[23px] max-[481px]:text-[13px]/[20px]">
            <p>The difference is knowing what&apos;s worth generating.</p>
            <p>
              We combine human imagination, strategic thinking and creative
              craft with the possibilities of{" "}
              <span className="text-[#ff9000]">Generative AI</span> to create
              content that moves faster, goes further and still feels
              unmistakably yours.
            </p>
            <p>
              From AI films and campaign visuals to product worlds, characters,
              avatars and content at scale, We turn prompts into possibilities
              and possibilities into brand-ready creative.
            </p>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE CASE STUDIES STICKY STACK */}
      <section
        className="ai-case-studies-section relative h-[360vh] w-full bg-white max-[992px]:h-auto max-[992px]:bg-[#f7f7f7] max-[992px]:pt-[35px] max-[992px]:pb-10"
        id="ai-case-studies"
        ref={sectionRef}
      >
        {/* Desktop Sticky Viewport */}
        <div className="ai-sticky-track relative w-full h-full max-[992px]:hidden">
          <div className="ai-sticky-viewport sticky top-0 left-0 flex h-screen w-full items-center overflow-hidden bg-[#ececec]">
            <div className={`${sectionWidth} relative flex items-center`}>
              {/* Left Side Dot Progress Indicators (Desktop) */}
              <div className="ai-case-nav absolute -left-12 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3 max-[1201px]:-left-6">
                {caseStudiesData.map((_, dotIdx) => (
                  <button
                    key={dotIdx}
                    type="button"
                    onClick={() => scrollToSlide(dotIdx)}
                    className={`ai-case-dot cursor-pointer transition-colors duration-[350ms] border-none p-0 ${
                      activeSlide === dotIdx
                        ? "active w-[7px] h-[22px] bg-[#ffad43] rounded-[10px] shadow-[0_0_10px_rgba(0,0,0,0.25)]"
                        : "w-[7px] h-[7px] rounded-full bg-black/22 hover:bg-black/60 hover:scale-125"
                    }`}
                    data-slide={dotIdx}
                    aria-label={`Slide ${dotIdx + 1}`}
                    aria-current={activeSlide === dotIdx ? "true" : undefined}
                  />
                ))}
              </div>

              <div className="ai-case-steps-container relative w-full min-h-[550px]">
                {caseStudiesData.map((item, idx) => (
                  <div
                    key={idx}
                    aria-hidden={activeSlide !== idx}
                    className={`ai-case-step absolute top-1/2 left-0 grid w-full -translate-y-1/2 grid-cols-[minmax(0,46fr)_minmax(0,50fr)] items-center gap-[60px] max-[1201px]:gap-8 ${
                      activeSlide === idx
                        ? "active pointer-events-auto"
                        : "pointer-events-none"
                    }`}
                    data-index={idx}
                  >
                    {/* Left Content */}
                    <div
                      className={`ai-case-step-content relative text-left ${idx === 0 ? "" : "opacity-0"}`}
                    >
                      <h2 className="mb-[45px] font-sans text-[50px]/[65px] font-extrabold tracking-[1px] text-[#111] uppercase max-[1601px]:text-[45px] max-[1201px]:mb-[25px] max-[1201px]:text-[38px]/[48px]">
                        {item.heading}
                      </h2>
                      <h3 className="mb-[45px] max-w-[535px] text-[22px]/[32px] font-medium text-[#111] max-[1601px]:text-[20px] max-[1201px]:mb-[25px] max-[1201px]:text-[18px]/[26px]">
                        {item.lead}
                      </h3>
                      <ul className="ai-case-checklist flex flex-col gap-[16px] list-none p-0 m-0">
                        {item.checklist.map((point, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-center gap-[14px]"
                          >
                            <span className="ai-case-check-icon flex-shrink-0 w-[22px] h-[22px] rounded-full bg-[#111111] text-[#ffffff] flex items-center justify-center mt-[1px]">
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            </span>
                            <span className="text-[16px]/[1.5] font-medium text-[#2b2b2b] max-[1201px]:text-[15px]">
                              {point}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Right 3D Media Card */}
                    <div
                      className={`ai-case-step-media relative flex items-center justify-center ${idx === 0 ? "" : "opacity-0"}`}
                      style={{ willChange: "transform, opacity" }}
                    >
                      <div className="ai-case-img-holder w-full max-w-[550px] rounded-[20px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.22)] bg-[#f0f0f0] border border-black/8 relative">
                        <Image
                          src={getAssetPath(item.image)}
                          alt={item.alt}
                          width={550}
                          height={550}
                          sizes="(max-width: 992px) 0px, (max-width: 1200px) 38vw, 550px"
                          className="block h-[min(550px,68svh)] w-full object-cover max-[1201px]:h-[min(420px,65svh)]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Horizontal Carousel */}
        <div className="hidden w-full px-[15px] max-[992px]:block">
          <div
            ref={mobileContainerRef}
            className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2.5"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {caseStudiesData.map((item, idx) => (
              <div
                key={idx}
                className="flex w-[88%] shrink-0 snap-start flex-col gap-[18px] rounded-[14px] border border-[#e0e0e0] bg-white px-[18px] py-6 shadow-sm last:mr-[12%]"
              >
                <div className="relative h-[250px] w-full overflow-hidden rounded-xl bg-neutral-900 max-[481px]:h-[210px]">
                  <Image
                    src={getAssetPath(item.image)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 992px) 82vw, 0px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="mb-2.5 font-sans text-[24px]/[32px] font-bold tracking-[1px] text-[#111] uppercase max-[481px]:text-[21px]/[28px]">
                    {item.heading}
                  </h2>
                  <h3 className="mb-3.5 text-[14.5px]/[21px] font-medium text-[#111]">
                    {item.lead}
                  </h3>
                  <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
                    {item.checklist.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-[18px] h-[18px] rounded-full bg-[#111111] text-white flex items-center justify-center mt-0.5">
                          <svg
                            width="9"
                            height="9"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="text-[14px]/[20px] font-medium text-[#2b2b2b]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Carousel Dots */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {caseStudiesData.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => scrollToSlide(dotIdx)}
                className={`transition-colors duration-300 ${
                  activeSlide === dotIdx
                    ? "w-6 h-2 bg-[#ff9000] rounded-full"
                    : "w-2 h-2 bg-neutral-300 rounded-full"
                }`}
                aria-label={`Slide ${dotIdx + 1}`}
                aria-current={activeSlide === dotIdx ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI SERVICES MOSAIC GRID */}
      <section className="w-full bg-white py-[100px] max-[1201px]:py-20 max-[992px]:pt-[35px] max-[992px]:pb-10">
        <div className={sectionWidth}>
          <div className="mb-[50px] max-[992px]:mb-5">
            <h2
              className={`${sectionHeading} mb-6 max-[1601px]:mb-5 max-[992px]:mb-2 max-[992px]:text-[26px]/[34px] max-[481px]:text-[23px]/[30px]`}
            >
              Where Ideas Meet <strong>Intelligence</strong>
            </h2>
            <p className={sectionCopy}>
              From visual storytelling to characters, products and sound, we use
              AI to push creative possibilities further.
            </p>
          </div>

          <div className="grid grid-cols-6 gap-6 max-[1201px]:gap-5 max-[992px]:grid-cols-1 max-[992px]:gap-4">
            {aiServicesData.map((item, idx) => (
              <Link
                key={idx}
                href={`/our-expertise/ai-excellence/${item.slug}`}
                className={`group relative flex min-h-[650px] flex-col justify-end overflow-hidden rounded-2xl bg-[#121212] px-7 py-8 shadow-[0_10px_30px_#00000014] transition-[transform,box-shadow] duration-400 hover:-translate-y-1.5 hover:shadow-xl max-[1681px]:min-h-[530px] max-[1441px]:min-h-[560px] max-[1201px]:min-h-[500px] max-[1201px]:p-7 max-[992px]:col-span-1 max-[992px]:min-h-[400px] max-[992px]:rounded-[14px] max-[992px]:px-[22px] max-[481px]:min-h-[350px] max-[481px]:px-4 ${item.featured ? "col-span-3" : "col-span-2"}`}
              >
                <Image
                  src={getAssetPath(item.image)}
                  alt=""
                  fill
                  sizes={
                    item.featured
                      ? "(max-width: 991px) 85vw, 42vw"
                      : "(max-width: 991px) 85vw, 28vw"
                  }
                  className="object-cover transition-transform duration-600 group-hover:scale-[1.06]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,.05)_30%,rgba(0,0,0,.75)_60%,rgba(0,0,0,.95)_100%)]" />
                <div className="relative z-10 text-left">
                  <h3 className="mb-2.5 text-[32px]/[1.25] font-medium text-white drop-shadow max-[1601px]:text-[28px] max-[1441px]:text-[31px] max-[1201px]:text-[26px] max-[992px]:text-[22px]/[28px] max-[481px]:text-[20px]/[26px]">
                    {item.title}
                  </h3>
                  <p className="line-clamp-3 text-[16px]/[1.55] text-white/92 drop-shadow-sm max-[1201px]:text-[15px] max-[992px]:line-clamp-4 max-[992px]:text-[14px]/[21px] max-[481px]:leading-5">
                    {item.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MID-PAGE BANNER / QUOTE */}
      <section className="relative isolate flex min-h-[560px] w-full items-center bg-[#16110f] py-20 max-[1201px]:min-h-[480px] max-[992px]:min-h-0 max-[992px]:pt-[85px] max-[992px]:pb-[35px] max-[992px]:text-center">
        <Image
          src={getAssetPath("/img/ai-excellence/ai-excellence-bg.webp")}
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className={sectionWidth}>
          <div className="max-w-[850px] max-[992px]:mx-auto">
            <h2 className="mb-2.5 font-sans text-[56px]/[75px] font-bold tracking-[3px] text-white uppercase max-[1601px]:text-[53px]/[68px] max-[1201px]:text-[39px]/[50px] max-[992px]:text-[24px]/[33px] max-[992px]:tracking-[1px]">
              THE BEST AI DOESN&apos;T <br /> LOOK LIKE AI.
            </h2>
            <p className="text-[20px]/[1.5] text-white max-[1201px]:text-[18px] max-[992px]:text-[14.5px]/[22px]">
              It doesn&apos;t ask for attention. It gives the idea more room to
              earn it.
            </p>
            <button
              type="button"
              onClick={scrollToContact}
              className={contactButton}
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* 6. AI USP SECTION */}
      <section className="w-full bg-white py-[100px] max-[1201px]:py-20 max-[992px]:py-[35px]">
        <div className={sectionWidth}>
          <div className="mb-[55px] text-center max-[992px]:mb-6">
            <h2
              className={`${sectionHeading} mb-6 max-[1601px]:mb-5 max-[992px]:mb-2.5 max-[992px]:text-[26px]/[34px]`}
            >
              Because AI can generate. <br /> Taste still needs humans
            </h2>
            <p className={sectionCopy}>
              Everyone has access to AI tools. What matters is the thinking,
              taste and creative judgment behind them. We bring years of brand,
              digital, design and content experience into AI-powered production,
              so the technology serves the idea, rather than becoming the idea.
            </p>
          </div>

          <div className="grid grid-cols-4 items-start gap-[30px] max-[1201px]:grid-cols-2 max-[1201px]:gap-5 max-[992px]:grid-cols-1 max-[992px]:gap-4">
            {uspData.map((usp, idx) => (
              <div
                key={idx}
                className="group flex flex-col items-center text-center max-[992px]:rounded-[14px] max-[992px]:border max-[992px]:border-[#eee] max-[992px]:bg-[#fafafa] max-[992px]:px-[18px] max-[992px]:py-[22px]"
              >
                <div
                  aria-hidden="true"
                  className="mb-6 flex size-[65px] items-center justify-center rounded-lg bg-[#ff9000] text-white transition-[background-color,transform] group-hover:-translate-y-0.5 group-hover:bg-[#d6c6af] max-[992px]:mb-3.5 max-[992px]:size-[50px] max-[992px]:rounded-[10px]"
                >
                  {usp.icon}
                </div>
                <h3 className="mb-3 text-[22px]/[30px] font-medium text-[#111] max-[1201px]:text-[19px]/[26px] max-[992px]:text-[17px]/[23px] max-[992px]:font-bold">
                  {usp.title.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
                {usp.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[16px]/[26px] text-[#4a4a4a] max-[1201px]:text-[15px]/[24px] max-[992px]:text-[13.5px]/[20px]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. AI CLIENTS / CREATIVE ADVANTAGE */}
      <section className="w-full bg-white pb-[100px] max-[1201px]:pb-20 max-[992px]:pt-[35px] max-[992px]:pb-10">
        <div className={sectionWidth}>
          <div className="grid grid-cols-[minmax(0,38fr)_minmax(0,58fr)] items-stretch gap-[60px] max-[1201px]:gap-10 max-[992px]:grid-cols-1 max-[992px]:gap-5">
            {/* Left Astronaut Image */}
            <div className="relative overflow-hidden rounded-[20px] bg-[#111] shadow-[0_20px_45px_#0000001f] max-[992px]:aspect-[896/1200] max-[992px]:rounded-[14px]">
              <Image
                src={getAssetPath(
                  "/img/ai-excellence/ai_clients_astronaut.webp",
                )}
                alt="Creative Advantage"
                fill
                sizes="(max-width: 992px) 96vw, 32vw"
                className="w-full h-full object-cover rounded-[20px] transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Right Copy & 9-Logo Grid */}
            <div className="flex flex-col justify-between">
              <div>
                <h2
                  className={`${sectionHeading} mb-6 max-[1601px]:mb-5 max-[992px]:mb-2.5 max-[992px]:text-[24px]/[32px]`}
                >
                  Fresh Ideas. Now with infinite possibilities
                </h2>
                <p className="mb-10 text-[16px]/[1.6] text-[#3a3a3a] max-[1201px]:mb-[30px] max-[1201px]:text-[15px] max-[992px]:mb-[18px] max-[992px]:text-[14px]/[21px]">
                  Built for brands that need to move at the speed of culture.
                  Strategy. Content. Design. Digital. Production. And now AI.
                  Different capabilities, one integrated creative partner.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 max-[992px]:grid-cols-2 max-[992px]:gap-3.5">
                {clientLogos.map((logo, idx) => (
                  <div
                    key={idx}
                    className="group flex h-[130px] items-center justify-center rounded-[14px] border border-[#e9ecef] bg-[#f8f9fa] px-[22px] shadow-[0_2px_6px_#00000005] transition-[background-color,border-color,box-shadow,transform] duration-350 hover:-translate-y-1 hover:border-[#ff9000] hover:bg-white hover:shadow-md max-[1201px]:h-[95px] max-[992px]:h-[92px] max-[992px]:rounded-xl max-[992px]:px-3.5"
                    title={logo.name}
                  >
                    <Image
                      src={getAssetPath(logo.src)}
                      alt={logo.name}
                      width={120}
                      height={60}
                      sizes="(max-width: 992px) 38vw, 14vw"
                      className="h-auto max-h-[80px] w-auto max-w-[65%] object-contain opacity-90 transition-[transform,opacity] duration-350 group-hover:scale-[1.08] group-hover:opacity-100 max-[1681px]:max-w-[90%] max-[992px]:max-h-12 max-[992px]:max-w-[75%]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. AI CTA CARD */}
      <section className="w-full bg-[#16110f] py-20 max-[1201px]:py-[70px] max-[992px]:py-[45px] max-[992px]:text-center">
        <div className={sectionWidth}>
          <div className="max-w-[700px] max-[992px]:mx-auto">
            <h2 className="mb-[18px] font-sans text-[42px]/[58px] font-semibold tracking-[1.5px] text-white capitalize max-[1601px]:text-[40px] max-[1201px]:text-[36px]/[48px] max-[992px]:mb-3 max-[992px]:text-[22px]/[30px]">
              Ready to put AI to work <br /> for your brand?
            </h2>
            <p className="max-w-[600px] text-[17px]/[1.55] text-white/88 max-[1601px]:text-[16px]/[1.65] max-[992px]:mx-auto max-[992px]:text-[13.5px]/[20px]">
              Just sharper ideas, faster experimentation, smarter production and
              more ways to bring great creative to life. Tell us what you want
              to create. We&apos;ll explore how far we can take it.
            </p>
            <button
              type="button"
              onClick={scrollToContact}
              className={contactButton}
            >
              LET&apos;S TALK AI
            </button>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS ACCORDION */}
      <section className="w-full bg-[#ececec] pt-[85px] pb-[95px] max-[992px]:pt-[55px] max-[992px]:pb-[65px]">
        <div className={sectionWidth}>
          <h2
            className={`${sectionHeading} text-center max-[1441px]:text-[32px]/[1.4] max-[992px]:text-[26px]/[34px] max-[481px]:text-[22px]/[30px]`}
          >
            Frequently Asked Questions
          </h2>

          <div className="mt-[60px] grid grid-cols-2 items-start gap-6 max-[992px]:grid-cols-1 max-[992px]:gap-3.5">
            {[faqCol1, faqCol2].map((column, colIndex) => (
              <div
                key={column[0].question}
                className="flex min-w-0 flex-col gap-[18px] max-[992px]:gap-3.5"
              >
                {column.map((faq, index) => {
                  const isOpen = openFaqs[colIndex] === index;
                  const answerId = `ai-faq-answer-${colIndex}-${index}`;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-[14px] border border-transparent bg-[#ddd] transition-colors hover:bg-[#e3e7e4]"
                    >
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() =>
                            setOpenFaqs((current) =>
                              current.map((value, columnIndex) =>
                                columnIndex === colIndex
                                  ? value === index
                                    ? null
                                    : index
                                  : value,
                              ),
                            )
                          }
                          className="flex w-full cursor-pointer items-center justify-between gap-5 px-5 pt-[15px] pb-2.5 text-left text-[17px]/[1.4] font-semibold text-[#1a1a1a] capitalize focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#c26b00] max-[992px]:gap-3.5 max-[992px]:py-[18px] max-[992px]:text-[15.5px]/[22px] max-[481px]:px-[17px] max-[481px]:py-[15px] max-[481px]:text-[14px]/5"
                        >
                          {faq.question}
                          <span
                            aria-hidden="true"
                            className={`flex size-[30px] shrink-0 items-center justify-center text-[#ff9000] transition-transform ${isOpen ? "rotate-180" : ""}`}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          </span>
                        </button>
                      </h3>
                      <div
                        id={answerId}
                        hidden={!isOpen}
                        className="pr-7 pb-[26px] pl-5 text-[15.5px]/[1.65] text-[#444] max-[992px]:px-5 max-[992px]:pb-5 max-[481px]:px-[14px]"
                      >
                        {faq.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BEYOND AI SERVICES CAROUSEL */}
      <BeyondServicesCarousel
        categories={beyondCategories}
        title={
          <>
            <strong>Beyond</strong> AI
          </>
        }
        className="pt-0! [&>h2]:mb-0! [&>h2]:py-[50px] max-[992px]:[&>h2]:py-5"
      />

      {/* 11. CONTACT SECTION */}
      <div id="contact-us">
        <ContactSection />
      </div>
    </main>
  );
}
