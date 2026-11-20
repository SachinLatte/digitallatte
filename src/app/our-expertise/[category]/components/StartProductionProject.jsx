"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import Button from "@/app/components/ui/Button";
import ContactForm from "@/app/components/common/ContactForm";

export default function StartProductionProject({
  legacyEndpoint,
  title = "Start a Project",
  description = "Tell us about your project requirements and we'll get back to you shortly.",
  sourcePage = "Photos & Video Production",
  buttonVariant = "orangeOutline",
  buttonLabel = "Start a Project",
  buttonClassName,
  variant = "default",
}) {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);
  const isLight = variant === "light";

  useEffect(() => {
    if (isOpen) {
      dialogRef.current.showModal();
      if (isLight) headingRef.current.focus();
    }
  }, [isOpen, isLight]);

  return (
    <>
      <Button variant={buttonVariant} className={buttonClassName} onClick={() => setIsOpen(true)}>
        {buttonLabel}
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className={`fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto ${
          isLight
            ? "max-w-[700px] rounded-xl border border-[#dedede] bg-white text-[#16110f] shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop:bg-black/80"
            : "max-w-xl rounded-2xl bg-[#16110f] text-white backdrop:bg-black/75"
        }`}
        data-lenis-prevent
      >
        {isOpen && (
          <div className={isLight ? "relative px-5 pt-7 pb-6 sm:px-9 sm:pt-[34px] sm:pb-[30px]" : "relative p-6 sm:p-8"}>
            <button
              type="button"
              onClick={() => dialogRef.current.close()}
              aria-label="Close project enquiry"
              className={`absolute grid cursor-pointer place-items-center rounded-full ${
                isLight
                  ? "top-2.5 right-2 size-8 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#a85000]"
                  : "top-4 right-4 size-10 hover:bg-white/15"
              }`}
            >
              <LuX aria-hidden="true" className={isLight ? "size-[18px] stroke-[2.75]" : "size-5"} />
            </button>
            <h2
              id={`${id}-title`}
              ref={headingRef}
              tabIndex={isLight ? -1 : undefined}
              className={isLight ? "pr-6 font-libre text-[23px] leading-tight font-bold outline-none sm:text-[28px]" : "pr-10 text-2xl font-semibold"}
            >
              {title}
            </h2>
            <p id={`${id}-description`} className={isLight ? "mt-2 mb-5 border-b border-[#ffe0bc] pb-4 font-libre text-sm leading-relaxed text-[#333] sm:mb-[22px] sm:pb-[19px] sm:text-base" : "mt-2 mb-4 text-base text-neutral-300"}>
              {description}
            </p>
            <ContactForm sourcePage={sourcePage} submitLabel="Submit" legacyEndpoint={legacyEndpoint} variant={isLight ? "dialog" : undefined} />
          </div>
        )}
      </dialog>
    </>
  );
}
