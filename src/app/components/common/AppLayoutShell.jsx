"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { aiCharacterDevelopmentImageFolder, aiProductVisualisationImageFolder, aiVideoProductionImageFolder, generativeAiImageFolder } from "@/data/aiDetailImages";
import { DEFAULT_SITE_NAVIGATION } from "@/data/defaultNavigation";
import { getAssetPath } from "@/utils/assetPath";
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
  const [navConfig, setNavConfig] = useState(DEFAULT_SITE_NAVIGATION);

  useEffect(() => {
    if (isAdmin) return;
    let active = true;
    fetch(getAssetPath("/api/navigation/"), { cache: "no-store" })
      .then((res) => res.json())
      .then((json) => {
        if (active && json?.success && json.data) {
          setNavConfig(json.data);
        }
      })
      .catch(() => {
        // Keep defaults cleanly if offline
      });
    return () => {
      active = false;
    };
  }, [isAdmin, pathname]);

  const pagePath = pathname?.replace(/\/+$/, "");
  const isAiDetail = pagePath?.startsWith("/our-expertise/ai-excellence/");
  const logoFolder = logoFolders[pagePath];

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <SmoothScroll />
      <Header
        lightMobileMenu={isAiDetail}
        logoImage={logoFolder ? `${logoFolder}/logo.png` : undefined}
        navLinksConfig={navConfig.headerLinks}
        megaMenuGroups={navConfig.megaMenuGroups}
      />
      {children}
      <Footer
        logoImage={logoFolder ? `${logoFolder}/footer_logo.png` : undefined}
        navigationConfig={navConfig}
        className={isAiDetail ? [
          "[&_ul_a]:font-libre [&_ul_a]:text-[15px]/4 [&_ul_a]:font-semibold",
          "max-[1441px]:[&_ul_a]:text-[13px]/4 max-[1367px]:[&_ul_a]:text-xs/4 max-[1281px]:[&_ul_a]:text-sm/4",
          "[&_.copyrights_p]:font-libre! [&_.copyrights_p]:text-[11px]/6 [&_.copyrights_a]:font-normal",
        ].join(" ") : undefined}
      />
      <ScrollToTop />
    </>
  );
}
