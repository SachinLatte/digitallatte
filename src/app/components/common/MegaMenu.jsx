import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_MEGA_MENU_GROUPS } from "../../../data/defaultNavigation";

export default function MegaMenu({ closeMenu, megaMenuGroups = DEFAULT_MEGA_MENU_GROUPS }) {
  const pathname = usePathname();
  const normalizedPath = (pathname || "").replace(/\/+$/, "");

  const visibleGroups = (megaMenuGroups || DEFAULT_MEGA_MENU_GROUPS).filter(
    (g) => g && g.visible !== false
  );

  if (visibleGroups.length === 0) return null;

  const gridColsClass =
    visibleGroups.length === 1
      ? "grid-cols-1"
      : visibleGroups.length === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : visibleGroups.length === 3
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
      : visibleGroups.length === 4
      ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5";

  return (
    <div className="fixed top-[69px] w1101:top-[55px] right-0 w-full md:w-[94%] lg:w-[96%] xl:w-[100%] bg-[#16110f] border-t border-neutral-900/60 z-50 py-10 px-8 md:pr-12 md:pl-20 xl:pr-24 xl:pl-32 flex shadow-2xl">
      <div className={`w-full grid ${gridColsClass} gap-6 xl:gap-8 text-left`}>
        {visibleGroups.map((group) => {
          const isCategoryActive = normalizedPath === group.href;
          const visibleItems = (group.items || []).filter((item) => item && item.visible !== false);

          return (
            <div key={group.id || group.category} className="flex flex-col">
              {/* Category Header Link */}
              <Link
                href={group.href || `/our-expertise/${group.category}`}
                onClick={closeMenu}
                className={`font-bold text-[15px] xl:text-[16px] tracking-[1.5px] uppercase mb-6 transition-colors duration-300 block select-none ${
                  isCategoryActive ? "text-[#e07f2a]" : "text-[#e07f2a] hover:text-white"
                }`}
              >
                {group.title}
              </Link>

              {/* Service Submenu Items */}
              <ul className="flex flex-col space-y-2.5">
                {visibleItems.map((service) => {
                  const href = service.href;
                  const isServiceActive = normalizedPath === href;

                  return (
                    <li key={service.id || service.href}>
                      <Link
                        href={href}
                        onClick={closeMenu}
                        aria-current={isServiceActive ? "page" : undefined}
                        className={`text-[12px] xl:text-[13px] transition-colors duration-200 block py-0.5 uppercase tracking-wider leading-relaxed ${
                          isServiceActive
                            ? "text-[#e07f2a] font-semibold"
                            : "text-[#dedede] hover:text-[#e07f2a] font-normal"
                        }`}
                      >
                        {service.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
