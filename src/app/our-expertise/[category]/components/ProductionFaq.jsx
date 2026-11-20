import { LuChevronDown } from "react-icons/lu";
import SlidingFaqColumn from "./SlidingFaqColumn";
import styles from "./ProductionServices.module.css";

const container = "w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto";

export default function ProductionFaq({ items, className = "", slide = false }) {
  const Column = slide ? SlidingFaqColumn : "div";

  return (
    <section className={`bg-[#ececec] py-20 w769:py-12 ${className}`} aria-labelledby="production-faq">
      <div className={container}>
        <h2 id="production-faq" className={"mb-10 text-center font-sans text-[44px] font-semibold leading-tight w1281:text-[36px] w769:text-[28px]"}>Frequently Asked Questions</h2>
        <div className="grid items-start gap-5 min-[992px]:grid-cols-2">
          {[items.slice(0, 3), items.slice(3)].map((column, index) => (
            <Column key={column[0]?.question ?? index} className="space-y-4">
              {column.map(({ question, answer }) => (
                <details key={question} name={`production-faq-${index}`} className={`group rounded-[14px] border border-transparent ${slide
                  ? "relative isolate [&:not([open])::details-content]:h-0 [&:not([open])::details-content]:[content-visibility:visible]"
                  : `${styles.faqItem} bg-[#ddd] open:border-[#d67800] open:bg-white`
                }`}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-[14px] p-5 font-sans text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a85000]">
                    {slide && <span aria-hidden="true" data-faq-surface className="pointer-events-none absolute -inset-px -z-10 origin-top rounded-[14px] border border-transparent bg-[#ddd] group-open:border-[#d67800] group-open:bg-white" />}
                    {question}
                    <LuChevronDown aria-hidden="true" className={`size-5 shrink-0 motion-safe:transition-transform group-open:rotate-180 ${slide
                      ? "motion-safe:duration-350 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]"
                      : "motion-safe:duration-250 motion-safe:ease-out"
                    }`} />
                  </summary>
                  <p className={`font-libre text-base leading-relaxed text-neutral-700 ${slide ? "overflow-hidden group-not-open:invisible" : "px-5 pb-5"}`}>
                    {slide ? <span className="block px-5 pb-5">{answer}</span> : answer}
                  </p>
                </details>
              ))}
            </Column>
          ))}
        </div>
      </div>
    </section>
  );
}
