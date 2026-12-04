"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LuX } from "react-icons/lu";
import Button from "@/app/components/ui/Button";
import ContactForm from "@/app/components/common/ContactForm";

export default function StartProjectModal({
  legacyEndpoint,
  title = "Start a Project",
  description = "Tell us about your project requirements and we'll get back to you shortly.",
  sourcePage = "Service Enquiry",
  buttonVariant = "orangeOutline",
  buttonLabel = "Start a Project",
  buttonClassName,
}) {
  const dialogRef = useRef(null);
  const headingRef = useRef(null);
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current.showModal();
      headingRef.current.focus();
    }
  }, [isOpen]);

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
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[700px] overflow-y-auto rounded-xl border border-[#dedede] bg-white text-[#16110f] shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop:bg-black/80"
        data-lenis-prevent
      >
        {isOpen && (
          <div className="relative px-5 pt-7 pb-6 sm:px-9 sm:pt-[34px] sm:pb-[30px]">
            <button
              type="button"
              onClick={() => dialogRef.current.close()}
              aria-label="Close project enquiry"
              className="absolute top-2.5 right-2 grid size-8 cursor-pointer place-items-center rounded-full hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#a85000]"
            >
              <LuX aria-hidden="true" className="size-[18px] stroke-[2.75]" />
            </button>
            <h2
              id={`${id}-title`}
              ref={headingRef}
              tabIndex={-1}
              className="pr-6 font-libre text-[23px] leading-tight font-bold outline-none sm:text-[28px]"
            >
              {title}
            </h2>
            <p id={`${id}-description`} className="mt-2 mb-5 border-b border-[#ffe0bc] pb-4 font-libre text-sm leading-relaxed text-[#333] sm:mb-[22px] sm:pb-[19px] sm:text-base">
              {description}
            </p>
            <ContactForm
              sourcePage={sourcePage}
              submitLabel="Submit"
              legacyEndpoint={legacyEndpoint}
              variant="dialog"
              onSuccess={() => dialogRef.current?.close()}
            />
          </div>
        )}
      </dialog>
    </>
  );
}
