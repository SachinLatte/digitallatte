import { getAssetPath } from "../../../utils/assetPath";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_SITE_NAVIGATION } from "../../../data/defaultNavigation";

export default function Footer({
  className = "",
  logoImage = "/img/footer_logo.webp",
  navigationConfig = DEFAULT_SITE_NAVIGATION,
}) {
  const year = new Date().getFullYear();
  const footerLinks = (navigationConfig?.footerLinks || DEFAULT_SITE_NAVIGATION.footerLinks).filter(
    (link) => link && link.visible !== false
  );
  const legalLinks = (navigationConfig?.legalLinks || DEFAULT_SITE_NAVIGATION.legalLinks).filter(
    (link) => link && link.visible !== false
  );
  const agencyText = navigationConfig?.copyrightAgencyText || DEFAULT_SITE_NAVIGATION.copyrightAgencyText;
  const agencyUrl = navigationConfig?.copyrightAgencyUrl || DEFAULT_SITE_NAVIGATION.copyrightAgencyUrl;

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
              {footerLinks.map((link) => (
                <li key={link.id || link.name}>
                  <Link
                    href={link.href}
                    target={link.newTab ? "_blank" : undefined}
                    rel={link.newTab ? "noopener noreferrer" : undefined}
                    className="text-[#181414] hover:text-[#e07f2a] transition-all duration-300 ease-in-out text-[15px] w1470:text-[12px] font-semibold tracking-[1px] uppercase"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyrights and Privacy Policy */}
        <div className="max-w-[1420px] mx-auto   pt-6  text-center copyrights w-full">
          <p className="text-neutral-500 text-[11px] font-libre">
            Copyright <span>{year}</span>. Digital Latte -{" "}
            <Link
              href={agencyUrl}
              className="hover:text-[#e07f2a] text-[#181414] font-medium transition-colors duration-300"
            >
              {agencyText}
            </Link>
            . All rights reserved.
            {legalLinks.map((link, idx) => (
              <React.Fragment key={link.id || link.name}>
                {idx === 0 ? " " : " | "}
                <Link
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  className={`hover:text-[#e07f2a] text-neutral-500 font-medium ${idx === 0 ? "ml-1" : ""} transition-colors duration-300`}
                >
                  {link.name}
                </Link>
              </React.Fragment>
            ))}
          </p>
        </div>
      </footer>
    </div>
  );
}
