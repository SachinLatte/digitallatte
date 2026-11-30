import { getAssetPath } from "../../../utils/assetPath";
import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer({
  className = "",
  logoImage = "/img/footer_logo.webp",
}) {
  const year = new Date().getFullYear();

  return (
    <div className="w-full flex flex-col font-sans">
      {/* 2. Main Footer Section */}
      <footer
        className={`w-full bg-white text-[#181414] py-8 px-24 w1101:px-13 w769:px-10 ${className}`}
      >
        <div className="max-w-[1700px] mx-auto flex flex-col md:flex-row items-center gap-30 w1601:gap-10 justify-between">
          {/* Footer Logo */}
          <div className="footer_logo flex-shrink-0">
            <Link href="/">
              <Image
                src={getAssetPath(logoImage)}
                alt="Digital Latte Logo"
                width={200}
                height={64}
                className="h-16 w1470:h-12 w-auto object-contain"
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
          </div>

          {/* Footer Nav links */}
          <div className="w-full md:w-auto">
            <ul className="flex flex-col sm:flex-row flex-wrap justify-start items-center gap-13 w1536:gap-10">
              <li>
                <Link
                  href="/our-expertise/digital-services"
                  className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                >
                  Digital Marketing Services
                </Link>
              </li>
              <li>
                <Link
                  href="/our-expertise/design-services"
                  className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                >
                  Design Services
                </Link>
              </li>
              <li>
                <Link
                  href="/our-expertise/web-development-services"
                  className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                >
                  Web Development Services
                </Link>
              </li>
              <li>
                <Link
                  href="/our-expertise/ai-excellence"
                  className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                >
                  AI Excellence
                </Link>
              </li>
              <li>
                <Link
                  href="/our-expertise/production-services"
                  className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                >
                  Production
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyrights and Privacy Policy */}
        <div className="max-w-[1420px] mx-auto   pt-6  text-center copyrights w-full">
          <p className="text-neutral-500 text-[11px] font-libre">
            Copyright <span>{year}</span>. Digital Latte -{" "}
            <Link
              href="/"
              className="hover:text-[#e07f2a] text-[#181414] font-medium transition-colors duration-300"
            >
              Best Digital Agency Mumbai, India
            </Link>
            . All rights reserved.{" "}
            <Link
              href="/privacy-policy"
              className="hover:text-[#e07f2a] text-neutral-500 font-medium ml-1 transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            {" | "}
            <Link
              href="/faq"
              className="hover:text-[#e07f2a] text-neutral-500 font-medium transition-colors duration-300"
            >
              FAQ
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
