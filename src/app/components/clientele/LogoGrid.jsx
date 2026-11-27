"use client";

import { getAssetPath } from "../../../utils/assetPath";
import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { defaultClienteleCategories, defaultClienteleClients } from "../../../data/clienteleDirectory";

const clientsPerPage = 24;
const defaultDirectory = {
  categories: defaultClienteleCategories,
  clients: defaultClienteleClients,
};
const pageButtonClass = "rounded-full border border-[#16110f] px-4 py-2 text-sm font-semibold transition-colors hover:bg-[#16110f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a85000] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#16110f]";

export default function LogoGrid() {
  const sectorId = useId();
  const gridRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("top-brands");
  const [page, setPage] = useState(1);
  const [{ categories, clients }, setDirectory] = useState(defaultDirectory);

  useEffect(() => {
    const controller = new AbortController();

    async function loadClientele() {
      try {
        const res = await fetch(getAssetPath("/api/clientele/"), { signal: controller.signal });
        if (!res.ok) throw new Error(`Clientele request failed (${res.status})`);
        const data = await res.json();
        if (!data.success || !Array.isArray(data.categories) || !Array.isArray(data.clients)) {
          throw new Error("Invalid clientele response");
        }
        setDirectory({ categories: data.categories, clients: data.clients });
      } catch (err) {
        if (!controller.signal.aborted) {
          console.warn("[LogoGrid] Using local fallback clientele:", err);
        }
      }
    }
    loadClientele();
    return () => controller.abort();
  }, []);

  const sectors = new Map(categories.map(({ id, name }) => [id, name]));
  for (const { category } of clients) {
    if (category && !sectors.has(category)) {
      sectors.set(category, defaultClienteleCategories.find(({ id }) => id === category)?.name ?? category.replaceAll("-", " "));
    }
  }
  sectors.delete("all");

  const selectedSector = sectors.has(activeCategory) ? activeCategory : "all";
  const filteredClients = selectedSector === "all"
    ? clients
    : clients.filter(({ category }) => category === selectedSector);
  const totalPages = Math.max(1, Math.ceil(filteredClients.length / clientsPerPage));
  const currentPage = Math.min(page, totalPages);
  const firstClient = (currentPage - 1) * clientsPerPage;
  const visibleClients = filteredClients.slice(firstClient, firstClient + clientsPerPage);

  function changePage(nextPage) {
    setPage(nextPage);
    gridRef.current?.focus({ preventScroll: true });
    gridRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* 1. Sector Selector (Dropdown style matching live site) */}
      <div className="w-full flex justify-center mb-16 w769:mb-10 px-4">
        <div className="flex items-center justify-center w-full max-w-lg select-none">
          <label htmlFor={sectorId} className="bg-[#16110f] text-white text-[15px] w480:text-[13px] px-[18px] py-[10px] inline-block font-sans font-normal border border-[#16110f] select-none whitespace-nowrap">
            Filter By Sector
          </label>
          <select
            id={sectorId}
            value={selectedSector}
            onChange={(event) => {
              setActiveCategory(event.target.value);
              setPage(1);
            }}
            className="font-sans w-[55%] w480:w-[65%] px-[12px] py-[10.5px] text-[15px] w480:text-[13px] text-black bg-white outline-none border border-[#16110f] hover:border-[#ff9000] focus:border-[#ff9000] focus-visible:outline-2 focus-visible:outline-[#a85000] cursor-pointer transition-colors duration-300 rounded-none"
          >
            <option value="all">All Sectors</option>
            {Array.from(sectors, ([id, name]) => (
              <option key={id} value={id} className="text-black bg-white">
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Responsive Logo Grid */}
      <div
        ref={gridRef}
        tabIndex={-1}
        role="region"
        aria-label="Client logos"
        className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] grid grid-cols-4 w1025:grid-cols-3 w769:grid-cols-2 gap-8 px-4 scroll-mt-24"
      >
        {visibleClients.map((client) => (
          <div
            key={client.id}
            className="bg-[#ddd] flex items-center justify-center p-6 h-[230px] w1281:h-[160px] w769:h-[130px] border border-transparent hover:shadow-xl transition duration-300 relative group overflow-hidden"
          >
            <div className="w-full h-full flex items-center justify-center relative">
              {/* Brand Logo */}
              <Image
                src={getAssetPath(client.logo)}
                alt={`${client.name} Logo`}
                width={180}
                height={90}
                sizes="(max-width: 769px) 36vw, 180px"
                className="max-h-[55%] max-w-[75%] w-auto h-auto object-contain relative z-10 transition-all duration-300 select-none group-hover:scale-105"
                style={{ width: "auto", height: "auto" }}
              />
            </div>
          </div>
        ))}

        {visibleClients.length === 0 && (
          <div role="status" className="col-span-full py-16 bg-[#16110f] text-center text-neutral-400 uppercase tracking-widest text-xs font-semibold rounded-2xl">
            No brand logos found in this sector.
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Clientele pagination" className="mt-10 flex items-center justify-center gap-3 px-4 font-sans">
          <button type="button" className={pageButtonClass} onClick={() => changePage(currentPage - 1)} disabled={currentPage === 1}>
            Previous
          </button>
          <span role="status" className="whitespace-nowrap text-sm">Page {currentPage} of {totalPages}</span>
          <button type="button" className={pageButtonClass} onClick={() => changePage(currentPage + 1)} disabled={currentPage === totalPages}>
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
