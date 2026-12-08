import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import ContactSection from "@/app/components/common/ContactSection";
import { productionCards, productionFaqs, productionIntro, productionPortfolioSlides } from "@/data/productionServices";
import { getAssetPath } from "@/utils/assetPath";
import StartProjectModal from "@/app/components/common/StartProjectModal";
import ProductionBeyondServices from "./ProductionBeyondServices";
import ProductionFaq from "./ProductionFaq";

const PortfolioColumnCarousel = dynamic(() => import("@/app/components/ui/PortfolioColumnCarousel"));

const container = "w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%] mx-auto";
const sectionHeading = "font-sans text-[44px] w1281:text-[36px] w769:text-[28px] leading-tight";
const legacyEndpoint = "/form_process.php";

export default function ProductionServices() {
  return (
    <main className="w-full bg-white text-[#16110f]">
      <section className="relative isolate flex min-h-[773px] flex-col justify-center overflow-hidden bg-[#ececec] pt-20 w1281:min-h-[680px] w1025:min-h-[555px] w769:min-h-0 w769:pb-12">
        <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 w769:static w769:mx-auto w769:mb-6 w769:w-[52%]">
          <Image
            src={getAssetPath("/img/services/design-bg.webp")}
            alt=""
            width={960}
            height={901}
            sizes="52vw"
            preload
            className="h-full w-full object-contain object-right-bottom w769:h-auto"
          />
        </div>
        <div className={container}>
          <h1 className="max-w-[65%] font-sans text-[46px] font-normal uppercase leading-[1.5] tracking-[2px] w1281:text-[36px] w1025:text-[28px] w769:mx-auto w769:max-w-full w769:text-center w769:text-[24px]">
            We&apos;re passionate about <br className="w769:hidden" />
            <strong>building brands</strong> through <br className="w769:hidden" />
            <strong>meaningful design</strong>
          </h1>
        </div>
      </section>

      <div className={container}>
        <nav aria-label="Breadcrumb" className="py-6 font-libre text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/what-we-brew" className="font-semibold">Our Expertise</Link></li>
            <li aria-hidden="true"><LuChevronRight /></li>
            <li aria-current="page">Production</li>
          </ol>
        </nav>
        <section className="py-10 text-center md:py-16">
          <h2 className="mb-6 font-sans text-[36px] font-medium leading-tight w769:text-[28px]">
            We connect brands to customers <br className="w769:hidden" /> through robust web &amp; mobile products
          </h2>
          <div className="mx-auto max-w-4xl space-y-4 font-libre text-base leading-relaxed">
            {productionIntro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      </div>

      <section id="photography-grid" className="scroll-mt-16 bg-[#ececec] py-20 w769:py-12">
        <div className={container}>
          <h2 className={sectionHeading}>Where Ideas Meet <strong>Intelligence</strong></h2>
          <p className="mt-4 mb-10 font-libre text-base leading-relaxed text-neutral-700">
            From visual storytelling to characters, products and sound, we use AI to push creative possibilities further.
          </p>
          <div className="grid gap-6 max-[767px]:gap-4 min-[768px]:grid-cols-2 min-[992px]:grid-cols-3">
            {productionCards.map(({ title, href, image, description }) => (
              <Link key={title} href={href} prefetch={false} className="group relative isolate flex min-h-[400px] flex-col justify-end overflow-hidden rounded-2xl bg-neutral-950 p-6 text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a85000] min-[768px]:min-h-[450px] min-[992px]:min-h-[580px] xl:p-8">
                <Image
                  src={getAssetPath(image)}
                  alt={`${title} Creative Photo and Video Production Services by Digital Latte`}
                  fill
                  sizes="(max-width: 767px) 92vw, (max-width: 991px) 45vw, 30vw"
                  className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/65 to-transparent" />
                <div className="min-[768px]:min-h-[240px] min-[992px]:min-h-[280px] min-[1440px]:min-h-[230px] min-[1800px]:min-h-[200px]">
                  <h3 className="mb-2 font-sans text-2xl font-semibold leading-tight xl:text-3xl">{title}</h3>
                  <p className="font-libre text-base leading-relaxed text-white/90">{description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 w769:py-12" aria-labelledby="production-recent-work">
        <div className={container}>
          <h2 id="production-recent-work" className="font-sans text-[42px] w769:text-[30px] text-[#181414] uppercase tracking-[1px] font-light text-center mb-10 select-none">
            <span className="font-medium">RECENT</span> WORK
          </h2>
          <PortfolioColumnCarousel
            items={productionPortfolioSlides}
            spaceBetween={20}
            slideClassName="rounded-xl"
          />
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#08080a] py-16 text-white">
        <Image src={getAssetPath(productionCards[0].image)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#08080a]/90" />
        <div className={container + " grid items-center gap-10 lg:grid-cols-2 lg:gap-16"}>
          <div>
            <h2 className={sectionHeading + " font-bold uppercase"}>AI can generate frames.</h2>
            <p className="mt-2 text-xl text-white/80 md:text-2xl">Direction makes them a film.</p>
            <div aria-hidden="true" className="mt-6 h-[3px] w-12 bg-[#ff9000]" />
          </div>
          <div className="space-y-4 font-libre text-base leading-relaxed text-white/80">
            <p className="text-lg font-medium text-white">The value isn&apos;t in generating more footage.</p>
            <p>It&apos;s knowing which frame works. Which movement feels right. Which expression belongs. Which shot needs another iteration.</p>
            <p className="font-semibold text-white">That&apos;s where human creative direction makes the difference.</p>
            <StartProjectModal sourcePage="Photos & Video Production" legacyEndpoint={legacyEndpoint} />
          </div>
        </div>
      </section>

      <ProductionFaq items={productionFaqs} />

      <ProductionBeyondServices />
      <div id="contact-section">
        <ContactSection title="Photos & Video Production" legacyEndpoint={legacyEndpoint} />
      </div>
    </main>
  );
}
