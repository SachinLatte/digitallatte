"use client";

export default function CaseStudiesDisclosure({ gridId, firstAdditionalId }) {
  function handleToggle(event) {
    const details = event.currentTarget;
    const target = details.open
      ? document.getElementById(firstAdditionalId)
      : details.querySelector("summary");

    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "nearest" });
  }

  return (
    <details className="group/disclosure w-full" onToggle={handleToggle}>
      <summary
        aria-controls={gridId}
        className="mx-auto mt-8 mb-4 w-fit cursor-pointer list-none rounded-full border border-[#16110f] px-8 py-3.5 text-xs font-bold tracking-widest text-[#16110f] uppercase shadow-sm transition-colors hover:bg-[#16110f] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a85000] [&::-webkit-details-marker]:hidden"
      >
        <span className="group-open/disclosure:hidden">Load More</span>
        <span className="hidden group-open/disclosure:inline">Show Less</span>
      </summary>
      <a href={`#${firstAdditionalId}`} className="sr-only focus:not-sr-only focus:mx-auto focus:mb-4 focus:block focus:w-fit focus:underline">
        Go to the first additional case study
      </a>
    </details>
  );
}
