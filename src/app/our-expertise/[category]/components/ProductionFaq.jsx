"use client";

import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const container = "w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto";

export default function ProductionFaq({
  items = [],
  title = "Frequently Asked Questions",
  id = "faq",
  namePrefix = "faq",
  className = "",
  sectionBgClass = "bg-[#ececec]",
  headingClassName = "mb-10 text-center font-sans text-[44px] font-semibold leading-tight w1281:text-[36px] w769:text-[28px]",
  cardRadiusClass = "rounded-[14px]",
  cardClosedClassName = "border-transparent bg-[#ddd] hover:bg-[#e3e7e4]",
  buttonClassName = "p-5 text-base font-semibold",
  chevronClassName = "text-[#1a1a1a]",
  slide = false,
}) {
  const [openItems, setOpenItems] = useState([null, null]);

  if (!items || items.length === 0) return null;

  const midpoint = Math.ceil(items.length / 2);
  const col1 = items.slice(0, midpoint);
  const col2 = items.slice(midpoint);
  const columns = [col1, col2];

  const handleToggle = (colIndex, itemIndex) => {
    setOpenItems((prev) => {
      const next = [...prev];
      next[colIndex] = next[colIndex] === itemIndex ? null : itemIndex;
      return next;
    });
  };

  return (
    <section className={`${sectionBgClass} py-20 w769:py-12 ${className}`} aria-labelledby={`${id}-heading`}>
      <div className={container}>
        <h2 id={`${id}-heading`} className={headingClassName}>
          {title}
        </h2>
        <div className="grid items-start gap-5 min-[992px]:grid-cols-2">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="space-y-4">
              {column.map(({ question, answer }, itemIndex) => {
                const isOpen = openItems[colIndex] === itemIndex;
                const answerId = `${id}-answer-${colIndex}-${itemIndex}`;

                return (
                  <div
                    key={question}
                    className={`overflow-hidden ${cardRadiusClass} border transition-colors duration-300 ${
                      isOpen
                        ? "border-[#d67800] bg-white shadow-[0_4px_15px_rgba(0,0,0,0.04)]"
                        : cardClosedClassName
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => handleToggle(colIndex, itemIndex)}
                        className={`flex w-full cursor-pointer list-none items-center justify-between gap-4 ${cardRadiusClass} ${buttonClassName} text-left font-sans text-[#181414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a85000]`}
                      >
                        <span className="flex-1">{question}</span>
                        <LuChevronDown
                          aria-hidden="true"
                          className={`size-5 shrink-0 ${chevronClassName} transition-transform duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      className="grid transition-[grid-template-rows] duration-[280ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 font-libre text-base leading-relaxed text-neutral-700">
                          {answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
