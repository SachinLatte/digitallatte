"use client";

import React, { useState, useEffect } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";
import { getAssetPath } from "../../../utils/assetPath";

export default function HomeHeroVideoSection() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Lock body scroll and handle Escape key when modal is open
  useEffect(() => {
    if (isVideoModalOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e) => {
        if (e.key === "Escape") setIsVideoModalOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isVideoModalOpen]);

  return (
    <>
      {/* Action Button in Hero */}
      <div className="mt-8 flex flex-wrap gap-4 items-center">
        <button
          type="button"
          onClick={() => setIsVideoModalOpen(true)}
          aria-label="Watch agency showreel video"
          className="group inline-flex items-center gap-2.5 px-8 w1101:px-6 py-3.5 w1367:px-6 w1280:px-4 w1367:py-3 w1101:py-3 text-[13px] font-semibold tracking-[2px] uppercase rounded-full bg-[#16110f] text-white hover:bg-[#e07f2a] hover:border-[#e07f2a] border border-[#16110f] transition duration-300 shadow-sm hover:shadow-md cursor-pointer"
        >
          <FaPlay className="text-xs text-[#e07f2a] group-hover:text-white transition-colors duration-300" />
          <span>Watch Video</span>
        </button>
      </div>

      {/* Video Modal Overlay */}
      {isVideoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Agency Showreel Video"
          className="fixed inset-0 z-[100000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Floating Modern Close Button */}
            <button
              type="button"
              onClick={() => setIsVideoModalOpen(false)}
              aria-label="Close video player"
              className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#e07f2a] text-white backdrop-blur-md border border-white/15 transition-colors duration-200 cursor-pointer"
            >
              <FaTimes className="w-4 h-4" />
            </button>

            {/* Cinema Video Frame */}
            <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/15">
              <iframe
                src="https://www.youtube-nocookie.com/embed/n6bNxvVKXkE?autoplay=1&rel=0&modestbranding=1&controls=1"
                title="Digital Latte Showreel Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function HomeCoffeeCupVideo() {
  return (
    <div className="relative w-full flex justify-center items-center">
      <video
        muted
        playsInline
        autoPlay
        loop
        preload="metadata"
        poster={getAssetPath("/img/home/coffee-cup-poster.webp")}
        aria-label="Digital Latte creative coffee cup animation"
        className="w-full h-auto object-contain block"
      >
        <source src={getAssetPath("/img/home/coffee-cup.mp4")} type="video/mp4" />
        <p className="text-sm text-neutral-500">Your browser does not support the video tag.</p>
      </video>
    </div>
  );
}

export function HomeExpertiseVideo() {
  return (
    <div className="relative w-full md:w-[85%] w1101:w-[90%] mx-auto rounded-2xl overflow-hidden mt-8">
      <video
        muted
        playsInline
        autoPlay
        loop
        preload="metadata"
        poster={getAssetPath("/img/home/text-poster.webp")}
        aria-label="Our expertise animated text loop"
        className="w-full h-auto w769:h-[100px] w501:h-[70px] object-cover block"
      >
        <source src={getAssetPath("/img/home/text.mp4")} type="video/mp4" />
        <p className="text-sm text-neutral-500">Your browser does not support the video tag.</p>
      </video>
    </div>
  );
}
