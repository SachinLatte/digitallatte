"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { getAssetPath } from "@/utils/assetPath";
import { clients as defaultClients } from "@/data/clientele";

export default function HomeTopBrands({ initialClients = defaultClients }) {
  const [brands, setBrands] = useState(() => {
    const seen = new Set();
    return (initialClients || []).filter((item) => {
      const key = item.logo || item.name;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  });

  useEffect(() => {
    async function loadHomeClients() {
      try {
        const res = await fetch(getAssetPath("/api/clientele/?showOnHome=true"));
        const data = await res.json();
        if (
          data.success &&
          Array.isArray(data.clients) &&
          data.clients.length > 0
        ) {
          const uniqueBrands = [];
          const seen = new Set();
          for (const item of data.clients) {
            const key = item.logo || item.name;
            if (!seen.has(key)) {
              seen.add(key);
              uniqueBrands.push(item);
            }
          }
          setBrands(uniqueBrands);
        }
      } catch (err) {
        console.warn("[HomeTopBrands] Using fallback clients:", err);
      }
    }
    loadHomeClients();
  }, []);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w501:gap-6 auto-rows-[230px] w1470:auto-rows-[200px] w1367:auto-rows-[180px] w1025:auto-rows-[170px] w501:auto-rows-[160px] w-full">
        {brands.map((brand, i) => (
          <div
            key={brand.id || brand._id || i}
            className="relative flex items-center justify-center p-6 w769:p-4 min-w-0 min-h-0 overflow-hidden bg-[#ddd] rounded-lg transition-all duration-300 group hover:bg-white"
          >
            <Image
              src={getAssetPath(brand.logo)}
              alt={`${brand.name} Client Logo - Digital Latte`}
              width={240}
              height={140}
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 240px"
              className="max-h-[88%] max-w-[85%] w-auto h-auto min-w-0 min-h-0 object-contain transition duration-500 group-hover:scale-105"
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href="/clientele"
          className="px-7 py-3 mt-5 w501:mt-0 border border-white text-white rounded-full text-[13px] font-semibold uppercase tracking-[2px] hover:bg-white hover:text-[#16110f] transition-all duration-300 inline-block text-center cursor-pointer hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
        >
          Explore Our Clientele
        </Link>
      </div>
    </div>
  );
}
