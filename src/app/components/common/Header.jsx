"use client";

import { getAssetPath } from "../../../utils/assetPath";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import MegaMenu from "./MegaMenu";
import { DEFAULT_SITE_NAVIGATION } from "../../../data/defaultNavigation";
import { FaCaretDown } from "react-icons/fa";

export default function Header({
  lightMobileMenu = false,
  logoImage = "/img/logo.webp",
  navLinksConfig = DEFAULT_SITE_NAVIGATION.headerLinks,
  megaMenuGroups = DEFAULT_SITE_NAVIGATION.megaMenuGroups,
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMobileDropdownId, setOpenMobileDropdownId] = useState(null);
  const [hoveredDropdownId, setHoveredDropdownId] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);
  const [grayscale, setGrayscale] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    setOpenMobileDropdownId(null);
    setHoveredDropdownId(null);
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  }, [hoverTimeout]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeout) clearTimeout(hoverTimeout);
    };
  }, [hoverTimeout]);

  const handleMouseEnterDropdown = (dropdownId) => {
    if (window.innerWidth > 1025) {
      if (hoverTimeout) {
        clearTimeout(hoverTimeout);
        setHoverTimeout(null);
      }
      setHoveredDropdownId(dropdownId);
    }
  };

  const handleMouseLeaveDropdown = () => {
    if (window.innerWidth > 1025) {
      const timeout = setTimeout(() => {
        setHoveredDropdownId(null);
      }, 150);
      setHoverTimeout(timeout);
    }
  };

  // Scroll handler to toggle solid background & collapse menu
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      // Only collapse the menu on scroll in desktop viewports.
      // On mobile/tablet (<= 1025px), we must allow scrolling to view all links.
      if (menuOpen && window.innerWidth > 1025) {
        closeMenu();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen, closeMenu]);

  // Disable background scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen && window.innerWidth <= 1025) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);


  // Apply Grayscale Filter to HTML Root
  useEffect(() => {
    if (grayscale) {
      document.documentElement.classList.add("grayscale");
    } else {
      document.documentElement.classList.remove("grayscale");
    }
  }, [grayscale]);

  const navLinks = (navLinksConfig || DEFAULT_SITE_NAVIGATION.headerLinks).filter(
    (link) => link && link.visible !== false
  );
  const visibleMegaGroups = (megaMenuGroups || DEFAULT_SITE_NAVIGATION.megaMenuGroups).filter(
    (group) => group && group.visible !== false
  );

  const isDarkHeroPage =
    pathname.startsWith("/what-we-brew") ||
    pathname.startsWith("/our-expertise/production/") ||
    pathname.startsWith("/thank-you");

  const isDarkHeader = menuOpen || scrolled;
  const isDarkHamburger = !isDarkHeader && !isDarkHeroPage;
  const hamburgerColor = isDarkHamburger
    ? `bg-[#16110f] ${lightMobileMenu ? "max-[992px]:bg-white" : ""}`
    : "bg-white";

  return (
    <>
      {/* Main Fixed Header */}
      <header
        className="fixed top-0 left-0 w-full h-[69px] w1101:h-[55px] z-[9999] flex items-center justify-between font-sans bg-transparent pointer-events-none"
      >
        {/* Logo (left) */}
        <div
          className={`flex-shrink-0 flex items-center h-full pl-2 md:pl-6 pt-2 w1101:pt-2 md:pt-[45px] transition-opacity duration-200 ${
            menuOpen ? "opacity-0 pointer-events-none delay-[350ms]" : "opacity-100 pointer-events-auto delay-[100ms]"
          }`}
        >
          <Link
            href="/"
            onClick={closeMenu}
            className="logo-container relative overflow-hidden h-[36px] sm:h-[42px] md:h-[72px] w1101:h-[42px] w-auto block"
          >
            <Image
              src={getAssetPath(logoImage)}
              alt="Digital Latte Logo"
              width={175}
              height={125}
              priority
              className="h-full w-auto object-contain block"
            />
          </Link>
        </div>

        {/* Sliding Menu Overlay Container */}
        <div
          className={`fixed top-0 right-0 bg-[#16110f] transition-all duration-[600ms] ease-in-out z-[9998] h-screen md:h-[69px] w1101:h-[55px] w-full md:w-[94%] lg:w-[96%] xl:w-[100%] flex md:flex-row flex-col items-center justify-start pt-24 w501:pt-20 md:pt-0 px-8 pr-25 w1101:pr-10 pl-35 gap-1 w1367:pl-20 w1101:pl-5 md:overflow-visible w1025:fixed w1025:top-0 w1025:right-0 w1025:w-full w1025:h-[100dvh] w1025:flex w1025:flex-col w1025:items-start w1025:justify-start w1025:pt-24 w1025:px-8 w1025:pb-12 w1025:overflow-y-auto w1025:pl-8 w501:pl-6 w1025:pr-8 w1025:gap-6 ${menuOpen ? "translate-x-0 opacity-100 pointer-events-auto" : "translate-x-full opacity-0 pointer-events-none"}`}
        >
          {/* Navigation Links */}
          <ul className="flex flex-col md:flex-row items-center w-full justify-center md:justify-start space-y-6 md:space-y-0 w1281:space-x-2 space-x-3 max-h-[80vh] md:max-h-none overflow-y-auto md:overflow-visible md:h-full w1025:flex-col w1025:items-start w1025:justify-start w1025:space-y-2 w1025:space-x-0 w1025:max-h-none w1025:overflow-visible w1025:h-auto w1025:w-full">
            {navLinks.map((link) => {
              const linkPath = (link.href || "/").replace(/\/+$/, "") || "/";
              const normalizedCurrent = (pathname || "/").replace(/\/+$/, "") || "/";
              const isActive =
                linkPath === "/"
                  ? normalizedCurrent === "/"
                  : normalizedCurrent.startsWith(linkPath) ||
                  (link.hasDropdown && normalizedCurrent.startsWith("/our-expertise/"));
              const targetProps = link.newTab
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};

              if (link.hasDropdown) {
                const dropdownKey = link.id || link.name;
                const isPrimaryExpertise =
                  link.id === "nav-expertise" || linkPath === "/what-we-brew";
                const linkGroups = (
                  link.dropdownGroups && link.dropdownGroups.length > 0
                    ? link.dropdownGroups
                    : isPrimaryExpertise
                      ? visibleMegaGroups
                      : []
                ).filter((g) => g && g.visible !== false);
                const isDesktopHovered = hoveredDropdownId === dropdownKey;
                const isMobileExpanded = openMobileDropdownId === dropdownKey;

                return (
                  <li
                    key={dropdownKey}
                    className="relative group py-2 w-full md:w-auto text-center md:text-left md:h-full md:flex md:items-center w1025:w-full w1025:text-left w1025:block w1025:h-auto"
                    onMouseEnter={() => handleMouseEnterDropdown(dropdownKey)}
                    onMouseLeave={handleMouseLeaveDropdown}
                  >
                    {/* Desktop Hover Link (Direct navigation) */}
                    <div className="flex items-center w1025:hidden">
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        {...targetProps}
                        className={`
                          text-[16px] w1536:text-[14px] w1101:text-[12px] font-medium uppercase tracking-[1.5px] transition duration-300 py-3 px-1 w1536:px-2 w1601:px-4
                          ${isActive ? "text-[#e07f2a]" : "text-white hover:text-[#e07f2a]"}
                        `}
                      >
                        {link.name}
                      </Link>
                      {linkGroups.length > 0 && (
                        <FaCaretDown
                          className={`text-xs ml-[-3px] transition-transform duration-300 ${isDesktopHovered ? "rotate-180" : ""} ${isActive ? "text-[#e07f2a]" : "text-white"}`}
                        />
                      )}
                    </div>

                    {/* Mobile Accordion Trigger Link */}
                    <div className="hidden w1025:flex w1025:flex-col w1025:items-start w1025:w-full">
                      <button
                        onClick={() =>
                          setOpenMobileDropdownId(isMobileExpanded ? null : dropdownKey)
                        }
                        className={`flex items-center justify-between w-full text-lg font-bold uppercase tracking-wider transition duration-300 py-2 ${isActive ? "text-[#e07f2a]" : "text-white"} w1025:text-[15px] w1025:font-semibold w1025:py-1 w1025:tracking-[1.5px]`}
                      >
                        <span>{link.name}</span>
                        <div className="bg-white/10 hover:bg-white/20 p-2 rounded transition-colors duration-300 flex items-center justify-center">
                          <FaCaretDown
                            className={`text-sm text-[#e07f2a] transition-transform duration-300 ${isMobileExpanded ? "rotate-180" : ""}`}
                          />
                        </div>
                      </button>

                      {/* Mobile Accordion Content */}
                      {isMobileExpanded && (
                        <div className="w-full text-left bg-transparent mt-2 pl-4 pr-2 space-y-6 transition-all duration-300 ease-in-out">
                          <Link
                            href={link.href || "/what-we-brew"}
                            onClick={closeMenu}
                            className="text-[#e07f2a] font-bold text-sm uppercase block py-2 border-b border-neutral-800 tracking-wider"
                          >
                            {isPrimaryExpertise ? "What We Brew" : link.name}
                          </Link>
                          {linkGroups.map((group) => {
                            const normalizedPath = (pathname || "").replace(/\/+$/, "");
                            const isCatActive = normalizedPath === group.href;
                            const visibleItems = (group.items || []).filter(
                              (item) => item && item.visible !== false
                            );

                            return (
                              <div key={group.id || group.category} className="space-y-3 mt-4">
                                <Link
                                  href={group.href || `/our-expertise/${group.category}`}
                                  onClick={closeMenu}
                                  className={`text-[13px] font-bold block uppercase tracking-wider ${isCatActive ? "text-[#e07f2a]" : "text-[#e07f2a] hover:text-white"
                                    }`}
                                >
                                  {group.title}
                                </Link>
                                <ul className="pl-4 border-l border-neutral-850 space-y-3">
                                  {visibleItems.map((s) => {
                                    const isSubActive = normalizedPath === s.href;

                                    return (
                                      <li key={s.id || s.href}>
                                        <Link
                                          href={s.href}
                                          onClick={closeMenu}
                                          aria-current={isSubActive ? "page" : undefined}
                                          className={`text-[12px] uppercase tracking-wide block py-1 transition-colors duration-200 ${isSubActive
                                            ? "text-[#e07f2a] font-semibold"
                                            : "text-neutral-300 font-medium hover:text-white"
                                            }`}
                                        >
                                          {s.title}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Desktop Hover Mega Menu */}
                    <div className="w1025:hidden">
                      {isDesktopHovered && linkGroups.length > 0 && (
                        <MegaMenu closeMenu={closeMenu} megaMenuGroups={linkGroups} />
                      )}
                    </div>
                  </li>
                );
              }

              return (
                <li
                  key={link.id || link.name}
                  className="py-2 w1281:py-1 w-full md:w-auto text-center md:text-left md:h-full md:flex md:items-center w1025:w-full w1025:text-left w1025:py-1 w1025:h-auto"
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    {...targetProps}
                    className={`
                      text-[16px] w1536:text-[13px] w1101:text-[12px] font-medium uppercase tracking-[1.5px] transition duration-300 py-3 px-4 w1601:px-1 block
                      ${isActive ? "text-[#e07f2a]" : "text-white hover:text-[#e07f2a]"}
                      w1025:text-[15px] w1025:py-1 w1025:px-0 w1025:font-semibold
                    `}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}

            {/* Desktop Grayscale ON / OFF Image Switch */}
            <li
              className="hidden md:block w1025:hidden pl-4 flex-shrink-0 cursor-pointer select-none"
              onClick={() => setGrayscale(!grayscale)}
            >
              <Image
                src={grayscale ? `${basePath}/img/on-btn.webp` : `${basePath}/img/off-btn.webp`}
                alt="Grayscale Toggle Switch"
                width={120}
                height={33}
                className="h-[33px] w-[120px] w1101:w-[100px] object-contain transition-opacity duration-300 hover:opacity-90"
              />
            </li>
          </ul>
        </div>

        {/* Floating Menu Toggle Button */}
        <button
          type="button"
          aria-label="Toggle Navigation Menu"
          className="relative z-[10000] pointer-events-auto w-[46px] h-[46px] md:w-[55px] md:h-[69px] mr-2 md:mr-6 flex flex-col justify-center items-center cursor-pointer select-none bg-transparent hover:bg-transparent border-none p-0 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {/* Top Bar */}
          <span
            className={`
              block w-[26px] md:w-[40px] h-[2.5px] md:h-[3px] rounded-full absolute transition-all duration-[300ms] ease-in-out
              ${menuOpen
                ? "bg-white rotate-45 translate-y-0"
                : `${hamburgerColor} -translate-y-[4px] md:-translate-y-[6px]`
              }
            `}
          />
          {/* Bottom Bar */}
          <span
            className={`
              block w-[26px] md:w-[40px] h-[2.5px] md:h-[3px] rounded-full absolute transition-all duration-[300ms] ease-in-out
              ${menuOpen
                ? "bg-white -rotate-45 translate-y-0"
                : `${hamburgerColor} translate-y-[4px] md:translate-y-[6px]`
              }
            `}
          />
        </button>
      </header>
    </>
  );
}

