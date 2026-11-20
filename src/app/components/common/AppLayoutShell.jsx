"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { aiCharacterDevelopmentImageFolder, aiProductVisualisationImageFolder, aiVideoProductionImageFolder, generativeAiImageFolder } from "@/data/aiDetailImages";
import Header from "./Header";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import ScrollToTop from "./ScrollToTop";

const logoFolders = {
  "/our-expertise/ai-excellence/generative-ai": generativeAiImageFolder,
  "/our-expertise/ai-excellence/ai-video-production": aiVideoProductionImageFolder,
  "/our-expertise/ai-excellence/ai-character-development": aiCharacterDevelopmentImageFolder,
  "/our-expertise/ai-excellence/ai-product-visualisation": aiProductVisualisationImageFolder,
};

export default function AppLayoutShell({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  const pagePath = pathname?.replace(/\/+$/, "");
  const isAiDetail = pagePath?.startsWith("/our-expertise/ai-excellence/");
  const logoFolder = logoFolders[pagePath];

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SmoothScroll />
      <Header lightMobileMenu={isAiDetail} logoImage={logoFolder ? `${logoFolder}/logo.png` : undefined} />
      {children}
      <Footer logoImage={logoFolder ? `${logoFolder}/footer_logo.png` : undefined} className={isAiDetail ? [
        "[&_ul_a]:font-libre [&_ul_a]:text-[15px]/4 [&_ul_a]:font-semibold",
        "max-[1441px]:[&_ul_a]:text-[13px]/4 max-[1367px]:[&_ul_a]:text-xs/4 max-[1281px]:[&_ul_a]:text-sm/4",
        "[&_.copyrights_p]:font-libre! [&_.copyrights_p]:text-[11px]/6 [&_.copyrights_a]:font-normal",
      ].join(" ") : undefined} />
      <ScrollToTop />
    </>
  );
}
