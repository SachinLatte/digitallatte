import Image from "next/image";
import Link from "next/link";
import { LuCalendarCheck, LuCamera, LuChevronRight, LuClapperboard, LuClipboardCheck, LuDownload, LuImage, LuShoppingBag, LuSlidersHorizontal, LuVideo } from "react-icons/lu";
import ContactSection from "@/app/components/common/ContactSection";
import RelatedServiceSpotlight from "@/app/components/ui/RelatedServiceSpotlight";
import { ServiceEditorial, ServiceHero, ServiceProcess } from "@/app/components/ui/ServiceDetailSections";
import { productionDetailPages, relatedProductionServices } from "@/data/productionDetailPages";
import { getAssetPath } from "@/utils/assetPath";
import ProductionBeyondServices from "./ProductionBeyondServices";
import ProductionFaq from "./ProductionFaq";
import ProductionImageGallery from "./ProductionImageGallery";
import ProductionVideoGallery from "./ProductionVideoGallery";
import StartProjectModal from "@/app/components/common/StartProjectModal";

const container = "mx-auto w-[75%] w1470:w-[80%] w1281:w-[85%] w1101:w-[90%] w769:w-[92%]";
const legacyEndpoint = "/form_process.php";
const projectButton = "border-white! text-white! hover:border-[#e07f2a]!";

const processIcons = [LuClipboardCheck, LuImage, LuCalendarCheck, LuCamera, LuSlidersHorizontal, LuDownload];
const relatedIcons = {
  "concept-shoot": LuCamera,
  "logo-reveal-videos": LuVideo,
  "digital-films": LuClapperboard,
  "product-explainer-videos": LuImage,
  "2d-animation-videos": LuVideo,
  "ecommerce-photography": LuShoppingBag,
};

export default function ProductionServiceDetail({ data }) {
  const project = { ...data.project, sourcePage: data.title, legacyEndpoint };
  const related = data.related.map((slug) => {
    const path = `/our-expertise/production/${slug}`;
    const Icon = relatedIcons[slug];
    return {
      ...relatedProductionServices[slug],
      href: path,
      icon: <Icon aria-hidden="true" className="size-8" />,
    };
  });

  return (
    <main className="w-full bg-white text-[#16110f]">
      <ServiceHero
        title={data.title}
        {...data.hero}
        mobileShade
        action={<StartProjectModal {...project} buttonVariant="heroOutline" />}
      />

      <div className={container}>
        <nav aria-label="Breadcrumb" className="py-6 font-libre text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link href="/what-we-brew"><strong>Our</strong> Expertise</Link></li>
            <li aria-hidden="true"><LuChevronRight /></li>
            <li><Link href="/our-expertise/production-services">Production</Link></li>
            <li aria-hidden="true"><LuChevronRight /></li>
            <li aria-current="page">{data.breadcrumb || data.title}</li>
          </ol>
        </nav>
        <section className="pb-14 text-center w769:pb-10">
          <h2 className="mb-6 text-[36px] font-medium leading-tight w769:text-[28px]">{data.intro.title}</h2>
          <p className="mx-auto max-w-[950px] font-libre text-base leading-relaxed">{data.intro.description}</p>
        </section>
      </div>

      <ServiceEditorial
        {...data.editorial}
        heading={data.editorial.lines.map(([text, emphasis, suffix = "."]) => (
          <span key={text} className="block capitalize">{text} <strong className="text-[#ff9000]">{emphasis}</strong>{suffix}</span>
        ))}
      />
      <ServiceProcess {...data.process} icons={processIcons} cardClassName="min-[1282px]:min-h-[200px]" />

      <section className="relative isolate overflow-hidden bg-[#08080a] py-16 text-white w769:py-12">
        <Image src={getAssetPath(data.direction.image)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-[#08080a]/88 to-[#08080a]/93" />
        <div className={`${container} grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14`}>
          <div>
            <h2 className="mb-2.5 text-[38px] font-bold uppercase leading-tight tracking-[1.5px] w769:text-[26px]">{data.direction.title}</h2>
            {data.direction.subtitle && <p className="mb-5 text-[26px] font-bold uppercase leading-tight tracking-[1px] text-[#ff9000] w769:text-[19px]">{data.direction.subtitle}</p>}
            <div aria-hidden="true" className="h-[3px] w-[50px] rounded bg-[#ff9000]" />
          </div>
          <div>
            <p className="mb-6 font-libre text-[19px] font-semibold leading-relaxed w769:text-base">{data.direction.description}</p>
            <StartProjectModal {...project} buttonClassName={projectButton} />
          </div>
        </div>
      </section>

      <section className="py-20 w769:py-12" aria-labelledby="detail-recent-work">
        <div className={container}>
          <h2 id="detail-recent-work" className="font-sans text-[42px] w769:text-[30px] text-[#181414] uppercase tracking-[1px] font-light text-center mb-10 select-none">
            <span className="font-medium">RECENT</span> WORK
          </h2>
          {data.images ? (
            <ProductionImageGallery items={data.images} showCaptions={false} />
          ) : (
            <ProductionVideoGallery items={data.videos ?? productionDetailPages["concept-shoot"].videos} />
          )}
        </div>
      </section>

      <RelatedServiceSpotlight title="Production Services" items={related} showCaption={false} />
      <ProductionFaq items={data.faqs} />
      <ProductionBeyondServices
        categories={["web-development-services", "digital-services", "production-services", "design-services"]}
        titleHighlight="AI"
      />
      <div id="contact-section">
        <ContactSection title={data.title} legacyEndpoint={legacyEndpoint} />
      </div>
    </main>
  );
}
