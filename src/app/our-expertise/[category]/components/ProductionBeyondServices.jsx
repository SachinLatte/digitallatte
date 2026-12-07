"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const BeyondServicesCarousel = dynamic(() => import("@/app/components/common/BeyondServicesCarousel"));

const defaultCategories = ["web-development-services", "digital-services", "design-services", "ai-excellence"];

export default function ProductionBeyondServices({ categories = defaultCategories, imageOverrides, title, titleHighlight = "PRODUCTION", className, wrapperClassName = "" }) {
  const sectionRef = useRef(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "500px" });

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className={`min-h-[calc(40vw+17rem)] max-[1470px]:min-h-[calc(54vw+18rem)] max-[1023px]:min-h-[calc(67vw+18rem)] max-[767px]:min-h-[calc(135vw+17rem)] ${wrapperClassName}`}>
      {isNear && <BeyondServicesCarousel categories={categories} imageOverrides={imageOverrides} titleHighlight={titleHighlight} title={title} className={className} />}
    </div>
  );
}
