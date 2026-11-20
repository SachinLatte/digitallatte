import Image from "next/image";
import { getAssetPath } from "@/utils/assetPath";

export function ServiceHero({ title, subtitle, description, image, action, mobileShade = false, className = "" }) {
  return (
    <section
      className={`relative flex h-[560px] w-full items-center bg-black max-[1440px]:h-[640px] max-[1366px]:h-[590px] max-[1200px]:h-[480px] max-[991px]:h-auto max-[991px]:px-[15px] max-[991px]:pt-[85px] max-[991px]:pb-[35px] max-[480px]:pt-20 max-[480px]:pb-[30px] ${className}`}
    >
      <Image src={getAssetPath(image)} alt="" fill sizes="100vw" preload className="object-cover" />
      {mobileShade && (
        <div aria-hidden="true" className="absolute inset-0 hidden bg-black/60 max-[991px]:block" />
      )}
      <div className="relative z-10 mx-auto w-[75%] max-[1440px]:w-[85%] max-[767px]:w-[95%]">
        <div className="w-fit max-w-full text-left max-[991px]:mx-auto max-[991px]:text-center">
          <h1 className="mb-2.5 font-sans text-[48px] leading-[75px] font-medium tracking-[3px] text-white uppercase max-[1536px]:text-[45.6px] max-[1536px]:leading-[68px] max-[1470px]:text-[40.8px] max-[1470px]:leading-[60px] max-[1280px]:leading-[70px] max-[1280px]:tracking-[1px] max-[1200px]:text-[33.6px] max-[1200px]:leading-[50px] max-[991px]:mb-2 max-[991px]:text-[24px] max-[991px]:leading-[33px] max-[480px]:text-[21px] max-[480px]:leading-[29px]">
            {title}
          </h1>
          <h2 className="mb-[18px] font-libre text-[26px] leading-[44px] font-semibold tracking-[0.5px] text-[#ff9000] uppercase max-[991px]:mb-3 max-[991px]:text-[16px] max-[991px]:leading-[30px]">
            {subtitle}
          </h2>
          <p className="mt-5 max-w-[760px] font-libre! text-[20px] leading-[30px] font-light text-white max-[1470px]:text-[18px] max-[1470px]:leading-[27px] max-[1440px]:mt-2.5 max-[1366px]:leading-[28px] max-[991px]:mx-auto max-[991px]:mt-0 max-[991px]:max-w-[440px] max-[991px]:text-[14.5px] max-[991px]:leading-[22px] max-[991px]:text-white/90 max-[480px]:text-[13.5px] max-[480px]:leading-5">
            {Array.isArray(description)
              ? description.map((line, index) => (
                  <span key={line}>
                    {index > 0 && <><br className="max-[991px]:hidden" />{" "}</>}{line}
                  </span>
                ))
              : description}
          </p>
          <div className="mt-[30px] max-[991px]:mt-5">{action}</div>
        </div>
      </div>
    </section>
  );
}

export function ServiceEditorial({ heading, image, imageAlt, items, className = "" }) {
  return (
    <section className={`w-full bg-[#0b0a0f] py-24 w769:py-16 select-none border-t border-white/5 ${className}`}>
      <div data-editorial-container className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto">
        <div data-editorial-layout className="flex flex-row w992:flex-col justify-between items-start gap-16 w992:gap-10">
          {/* Left Sticky Sidebar */}
          <div data-editorial-sidebar className="w-[30%] w992:w-full lg:sticky lg:top-28 shrink-0">
            <h2 className="font-sans text-[46px] w1281:text-[38px] w769:text-[30px] font-bold text-white tracking-[2px] leading-[1.15] mb-6">
              {heading}
            </h2>
            <div data-editorial-image className="relative w-full max-w-[290px] aspect-[4/3] rounded-[14px] overflow-hidden border border-white/10 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.7),0_0_20px_rgba(255,144,0,0.12)] bg-[#111018] group">
              <Image
                src={getAssetPath(image)}
                alt={imageAlt}
                fill
                sizes="290px"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a0f]/60 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Right Editorial Grid */}
          <div data-editorial-grid className="w-[66%] w992:w-full grid grid-cols-2 w769:grid-cols-1 gap-x-12 gap-y-12 w769:gap-y-8">
            {items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col text-left transition-transform duration-300 hover:-translate-y-1 group"
              >
                <h3 className="font-sans text-[22px] w769:text-[19px] font-bold text-[#ff9000] group-hover:text-white tracking-[0.5px] mb-3 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-libre text-[15px] w769:text-[14px] leading-[1.65] text-[#dfdfe2]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceProcess({ title, description, stages, icons, cardClassName = "", className = "" }) {
  return (
    <section className={`w-full py-20 w769:py-14 bg-[#f8f9fb] bg-[radial-gradient(#d1d5db_1px,transparent_1px)] [background-size:24px_24px] select-none border-y border-neutral-200/60 ${className}`}>
      <div data-process-container className="w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto">
        <div data-process-heading className="text-center max-w-[820px] mx-auto mb-14 w769:mb-8">
          <h2 className="font-sans text-[42px] w1281:text-[36px] w769:text-[25px] font-bold text-[#111111] leading-[1.25] mb-4">
            {title}
          </h2>
          <p className="font-libre text-[17px] w769:text-[14px] text-[#555555] font-medium leading-[1.6]">
            {description}
          </p>
        </div>

        <div data-process-grid className="grid grid-cols-3 w1281:grid-cols-2 w769:grid-cols-1 gap-6 w769:gap-3.5">
          {stages.map((stage, index) => {
            const Icon = icons?.[index] ?? stage.icon;
            return (
              <div
                key={stage.title}
                className={`bg-white border border-[#ffd39b] hover:border-[#ff9000] rounded-[16px] p-7 w769:p-5 flex flex-col justify-start transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08),0_0_20px_rgba(255,144,0,0.12)] group ${cardClassName}`}
              >
                <div data-process-card-header className="flex items-center justify-between mb-3 w769:flex-col-reverse w769:items-start w769:gap-2">
                  <h3 className="font-sans text-[21px] w769:text-[18px] font-bold text-[#111111] tracking-[0.5px] leading-snug">
                    {stage.title}
                  </h3>
                  <div data-process-icon className="w-[38px] h-[38px] w769:w-[44px] w769:h-[44px] rounded-[10px] bg-[#ff9000] text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm shrink-0">
                    {Icon && <Icon aria-hidden="true" className="w-5 h-5" />}
                  </div>
                </div>
                <p className="font-libre text-[16px] w769:text-[13.5px] text-[#373737] leading-[26px] w769:leading-[20px]">
                  {stage.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
