import Link from "next/link";
import Image from "next/image";
import ContactSection from "@/app/components/common/ContactSection";
import RelatedServiceSpotlight from "@/app/components/ui/RelatedServiceSpotlight";
import { ServiceEditorial, ServiceHero, ServiceProcess } from "@/app/components/ui/ServiceDetailSections";
import ProductionBeyondServices from "@/app/our-expertise/[category]/components/ProductionBeyondServices";
import ProductionFaq from "@/app/our-expertise/[category]/components/ProductionFaq";
import StartProductionProject from "@/app/our-expertise/[category]/components/StartProductionProject";
import { beyondPillars } from "@/data/beyondPillars";
import { getAssetPath } from "@/utils/assetPath";

const container = "mx-auto w-[75%] max-[1440px]:w-[85%] max-[767px]:w-[95%]";
const allBeyondCategories = beyondPillars.map(({ category }) => category);

const heroType = [
  "max-[1537px]:[&_h1]:text-[45.6px]/[68px] max-[1471px]:[&_h1]:text-[40.8px]/[60px] max-[1281px]:[&_h1]:leading-[70px] max-[1281px]:[&_h1]:tracking-[1px]",
  "max-[1201px]:[&_h1]:text-[33.6px]/[50px] max-[992px]:[&_h1]:text-[24px]/[33px] max-[481px]:[&_h1]:text-[21px]/[29px]",
  "max-[992px]:[&_h2]:text-[16px]/[30px]",
  "max-[1471px]:[&>div>div>p]:text-[18px]/[27px] max-[1367px]:[&>div>div>p]:leading-7 max-[992px]:[&>div>div>p]:text-[14.5px]/[22px] max-[481px]:[&>div>div>p]:text-[13.5px]/5",
  "max-[361px]:[&_button:not([type])]:text-[11px]/4",
].join(" ");

const editorialTreatment = [
  "py-[100px] pb-[110px] max-[992px]:pt-[60px] max-[992px]:pb-[70px] max-[601px]:pt-[45px] max-[601px]:pb-[50px]",
  "[&_[data-editorial-container]]:w-[75%] max-[1441px]:[&_[data-editorial-container]]:w-[85%] max-[768px]:[&_[data-editorial-container]]:w-[95%]",
  "[&_[data-editorial-layout]]:gap-[70px] min-[992px]:[&_[data-editorial-layout]]:flex-row max-[992px]:[&_[data-editorial-layout]]:flex-col max-[992px]:[&_[data-editorial-layout]]:gap-[35px] max-[601px]:[&_[data-editorial-layout]]:gap-[30px]",
  "min-[992px]:[&_[data-editorial-sidebar]]:w-[30%] [&_[data-editorial-sidebar]]:top-[120px] max-[992px]:[&_[data-editorial-sidebar]]:static",
  "min-[601px]:max-[992px]:[&_[data-editorial-sidebar]]:flex min-[601px]:max-[992px]:[&_[data-editorial-sidebar]]:items-center min-[601px]:max-[992px]:[&_[data-editorial-sidebar]]:justify-between min-[601px]:max-[992px]:[&_[data-editorial-sidebar]]:gap-[30px]",
  "[&_[data-editorial-grid]]:min-w-0 [&_[data-editorial-grid]]:flex-1 [&_[data-editorial-grid]]:gap-x-[45px] [&_[data-editorial-grid]]:gap-y-[55px]",
  "min-[601px]:max-[992px]:[&_[data-editorial-grid]]:grid-cols-2 max-[992px]:[&_[data-editorial-grid]]:gap-x-[30px] max-[992px]:[&_[data-editorial-grid]]:gap-y-[35px] max-[601px]:[&_[data-editorial-grid]]:grid-cols-1 max-[601px]:[&_[data-editorial-grid]]:gap-[26px]",
  "[&_h2]:mb-[30px] [&_h2]:text-[46px]/[1.15] [&_h2]:font-normal [&_h2]:tracking-normal",
  "min-[601px]:max-[992px]:[&_h2]:mb-0 min-[601px]:max-[992px]:[&_h2]:text-[38px]/[1.15] min-[601px]:max-[992px]:[&_br]:hidden",
  "max-[992px]:[&_[data-editorial-image]]:max-w-[220px]",
  "max-[481px]:[&_h2]:mb-5 max-[481px]:[&_h2]:text-[28px]/[1.15] max-[481px]:[&_h2]:tracking-[1px] max-[481px]:[&_br]:hidden",
  "[&_h3]:text-[22px]/[34px] [&_h3]:font-medium [&_h3]:uppercase [&_h3]:tracking-[-0.5px] min-[601px]:max-[992px]:[&_h3]:text-[21px]/[34px] max-[481px]:[&_h3]:mb-2 max-[481px]:[&_h3]:text-[19px]/[34px]",
  "[&_p]:font-libre! [&_p]:text-[15px]/[1.65] min-[601px]:max-[992px]:[&_p]:text-[14.5px]/[1.65] max-[481px]:[&_p]:text-[14px]/[1.55]",
].join(" ");

const processTreatment = [
  "border-y-0 py-[90px] [background-position:0_0] max-[1201px]:py-[75px] max-[992px]:py-[55px] max-[768px]:py-10 max-[481px]:py-[35px]",
  "[&_[data-process-container]]:w-[75%] max-[1441px]:[&_[data-process-container]]:w-[85%] max-[768px]:[&_[data-process-container]]:w-[95%]",
  "[&_[data-process-heading]]:mb-[55px] max-[992px]:[&_[data-process-heading]]:mb-[35px] max-[768px]:[&_[data-process-heading]]:mb-[25px]",
  "[&_[data-process-grid]]:grid-cols-3 [&_[data-process-grid]]:auto-rows-[200px] [&_[data-process-grid]]:gap-[22px]",
  "max-[1201px]:[&_[data-process-grid]]:grid-cols-2 max-[1201px]:[&_[data-process-grid]]:auto-rows-auto max-[1201px]:[&_[data-process-grid]]:gap-5 max-[992px]:[&_[data-process-grid]]:gap-4",
  "max-[768px]:[&_[data-process-grid]]:grid-cols-1 max-[768px]:[&_[data-process-grid]]:gap-3.5 max-[481px]:[&_[data-process-grid]]:gap-3",
  "[&_h2]:text-[42px]/[1.25] [&_h2]:font-medium [&_h2]:tracking-[0.2px] [&_h2]:capitalize max-[1441px]:[&_h2]:text-[38px]/[1.25] max-[1201px]:[&_h2]:text-[36px]/[1.25]",
  "max-[992px]:[&_h2]:mb-3 max-[992px]:[&_h2]:text-[30px]/[40px] max-[768px]:[&_h2]:text-[25px]/[34px] max-[481px]:[&_h2]:text-[22px]/[30px]",
  "[&_h2+p]:font-libre! [&_h2+p]:text-[17px]/[1.6] max-[992px]:[&_h2+p]:text-[15px]/6 max-[768px]:[&_h2+p]:text-[14px]/[22px] max-[481px]:[&_h2+p]:text-[13px]/5",
].join(" ");

const processCardTreatment = [
  "px-6! py-[30px]! shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-transform! duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:hover:-translate-y-[5px]! motion-reduce:hover:translate-y-0",
  "max-[1201px]:px-5! max-[1201px]:py-[26px]! max-[992px]:rounded-[14px] max-[992px]:px-[18px]! max-[992px]:py-[22px]!",
  "max-[768px]:py-5! max-[481px]:rounded-xl max-[481px]:px-3.5! max-[481px]:py-4!",
  "[&_[data-process-card-header]]:mb-2.5 [&_[data-process-card-header]]:flex-row [&_[data-process-card-header]]:items-center",
  "max-[768px]:[&_[data-process-card-header]]:mb-2 max-[768px]:[&_[data-process-card-header]]:gap-3 max-[481px]:[&_[data-process-card-header]]:mb-1.5 max-[481px]:[&_[data-process-card-header]]:gap-2.5",
  "[&_[data-process-icon]]:size-[38px] [&_[data-process-icon]]:shadow-none [&_[data-process-icon]]:transition-transform max-[768px]:[&_[data-process-icon]]:size-11 max-[768px]:[&_[data-process-icon]]:rounded-xl max-[481px]:[&_[data-process-icon]]:size-[38px] max-[481px]:[&_[data-process-icon]]:rounded-[10px]",
  "[&_h3]:text-[21px]/[1.5] [&_h3]:font-medium [&_h3]:tracking-[1.65px] [&_h3]:uppercase",
  "max-[992px]:[&_h3]:text-[19px]/[1.5] max-[768px]:[&_h3]:mb-1.5 max-[768px]:[&_h3]:text-[18px]/6 max-[768px]:[&_h3]:tracking-[1.5px] max-[481px]:[&_h3]:tracking-[1.2px] max-[481px]:[&_h3]:mb-1 max-[481px]:[&_h3]:text-[16px]/[22px]",
  "[&_p]:font-libre! [&_p]:text-[16px]/[26px] max-[992px]:[&_p]:text-[14px]/[22px] max-[768px]:[&_p]:text-[13.5px]/5",
].join(" ");

const spotlightType = [
  "[&_h2]:text-[36px]/[46px] max-[1201px]:[&_h2]:text-[32px]/[42px] max-[992px]:[&_h2]:text-[28px]/[38px] max-[768px]:[&_h2]:text-[24px]/[33px] max-[481px]:[&_h2]:text-[21px]/[29px]",
  "[&_h3]:text-[28px]/[1.2] max-[1201px]:[&_h3]:text-[26px]/[1.2] max-[992px]:[&_h3]:text-[20px]/[1.2] max-[768px]:[&_h3]:text-[18px]/[1.2] max-[481px]:[&_h3]:text-[15px]/[1.3]",
].join(" ");

const faqType = [
  "[&_h2]:text-[44px]/[1.2] [&_h2]:tracking-[1.5px] max-[1537px]:[&_h2]:text-[35px]/[1.2] max-[1471px]:[&_h2]:text-[32px]/[1.4] max-[1201px]:[&_h2]:text-[38px]/[1.4] max-[992px]:[&_h2]:text-[26px]/[34px] max-[481px]:[&_h2]:text-[22px]/[30px]",
  "[&_summary]:font-libre [&_summary]:text-[17px]/[1.4] max-[992px]:[&_summary]:text-[15.5px]/[22px] max-[577px]:[&_summary]:text-[14.5px]/5",
  "[&_p]:font-libre! [&_p]:text-[15.5px]/[1.65]",
].join(" ");

const beyondType = [
  "max-[767px]:py-12 max-[767px]:[&_h2]:mb-8 max-[992px]:pointer-coarse:[&_[data-carousel-overlay]]:opacity-100",
  "[&_h2]:text-[38px]/[46px] [&_h2]:tracking-normal max-[992px]:[&_h2]:text-[24px]/8",
  "[&_h3]:font-medium [&_h3]:text-[40px]/[56px] [&_h3]:tracking-normal max-[1537px]:[&_h3]:text-[35px]/[56px] max-[1367px]:[&_h3]:text-[30px]/[56px] max-[1201px]:[&_h3]:text-[28px]/[38px] max-[992px]:[&_h3]:text-[22px]/7",
  "[&_h3_a]:text-[#e07f2a] [&_h3_a:hover]:text-[#ff9000]",
  "[&_p]:font-libre! [&_p]:font-normal [&_p]:text-[17px]/7 [&_p_a:hover]:text-white max-[1441px]:[&_p]:text-[16px]/[26px] max-[1201px]:[&_p]:text-[15px]/6 max-[992px]:[&_p]:text-sm/5",
  "[&_li_a]:font-libre [&_li_a]:text-[17px]/[30px] [&_li_a]:tracking-[0.5px] max-[1537px]:[&_li_a]:text-[15px]/[30px]",
  "max-[1441px]:[&_li_a]:font-sans max-[1441px]:[&_li_a]:font-extrabold max-[1441px]:[&_li_a]:text-[16px]/[25px] max-[1367px]:[&_li_a]:text-[14px]/[18px] max-[1281px]:[&_li_a]:text-[14px]/[23px]",
  "max-[1102px]:[&_li_a]:text-[13px]/[23px] max-[1025px]:[&_li_a]:text-[13px]/[18px] max-[992px]:[&_li_a]:min-h-6 max-[992px]:[&_li_a]:font-libre! max-[992px]:[&_li_a]:font-normal max-[992px]:[&_li_a]:text-[13px]/5",
].join(" ");

const contactType = [
  "[&_h4]:font-sans [&_h4]:text-[92px]/[102px] [&_h4]:font-black [&_h4]:tracking-[4px] max-[1441px]:[&_h4]:text-[69px]/[72px]",
  "max-[768px]:[&_h4]:text-[43px]/[43px] max-[481px]:[&_h4]:text-[33px]/[37px] max-[361px]:[&_h4]:text-[30px]/[34px]",
  "[&_h5]:text-[18px]/[18px] [&_h5]:font-bold [&_h5_a]:font-bold max-[1441px]:[&_h5]:text-[16px]/[18px] max-[769px]:[&_h5]:text-[16px]/[25px]",
  "[&_input]:font-libre [&_input]:text-xs/[15px] [&_input]:font-normal [&_button[type=submit]]:font-libre [&_button[type=submit]]:text-xs/4 [&_button[type=submit]]:font-normal [&_button[type=submit]]:tracking-[2px]",
  "max-[992px]:[&_input]:text-base/5",
].join(" ");

const modalType = [
  "[&_dialog]:text-left",
  "[&_dialog_h2]:text-[28px]/[1.3] [&_dialog_h2]:font-semibold [&_dialog_h2]:capitalize max-[768px]:[&_dialog_h2]:text-[23px]/[1.3] max-[481px]:[&_dialog_h2]:text-[20px]/[1.3]",
  "[&_dialog_p]:font-libre! [&_dialog_p]:text-base/[25px] max-[768px]:[&_dialog_p]:text-sm/[22px] max-[481px]:[&_dialog_p]:text-[13px]/5",
  "[&_dialog_input]:text-sm/[15px] max-[992px]:[&_dialog_input]:text-base/5",
  "[&_dialog_button[type=submit]]:font-sans [&_dialog_button[type=submit]]:text-[15px]/4 [&_dialog_button[type=submit]]:tracking-[1.5px] max-[768px]:[&_dialog_button[type=submit]]:text-sm/4 max-[481px]:[&_dialog_button[type=submit]]:text-[13px]/4 max-[481px]:[&_dialog_button[type=submit]]:tracking-[1.2px]",
].join(" ");

export default function AiServiceDetail({
  title,
  hero,
  breadcrumbArrow = "/img/right_arrow_new.webp",
  intro,
  editorial,
  editorialImage,
  editorialImageAlt = title,
  process,
  direction,
  gallery,
  related,
  showRelatedCaption = false,
  relatedCaptionLabel,
  relatedLinkArrow,
  cta,
  faq,
  beyondCategories = allBeyondCategories,
  beyondImages,
  project,
  contactSource,
  contactEndpoint,
}) {
  const { buttonLabel: heroButtonLabel, ...heroContent } = hero;
  const enquiry = {
    sourcePage: title,
    legacyEndpoint: "/form_process.php",
    buttonVariant: "heroOutline",
    variant: "light",
    ...project,
  };
  const relatedItems = related.map(({ icon: Icon, ...item }) => ({
    ...item,
    href: item.href ?? "/our-expertise/ai-excellence/" + item.slug,
    icon: <Icon className="size-8" aria-hidden="true" />,
  }));

  return (
    <main className={`flex w-full grow flex-col bg-white font-sans text-[#16110f] ${modalType}`}>
      <ServiceHero
        title={title}
        {...heroContent}
        mobileShade
        className={heroType}
        action={<StartProductionProject {...enquiry} buttonLabel={heroButtonLabel} />}
      />

      <div className={container}>
        <nav className="py-8 font-libre text-[15px]/[19px] font-semibold text-[#181414] max-[481px]:py-5 max-[481px]:text-xs/[19px] max-[481px]:[&_img]:mx-1" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center">
            <li><Link href="/what-we-brew" className="hover:text-[#ff9000]">Our Expertise</Link></li>
            <li className="inline-flex items-center">
              <Image src={getAssetPath(breadcrumbArrow)} alt="" width={9} height={9} className="mx-2.5 size-[9px] shrink-0 object-contain" />
              <Link href="/our-expertise/ai-excellence" className="hover:text-[#ff9000]">AI Excellence</Link>
            </li>
            <li aria-current="page" className="inline-flex items-center font-normal text-[#ff9000]">
              <Image src={getAssetPath(breadcrumbArrow)} alt="" width={9} height={9} className="mx-2.5 size-[9px] shrink-0 object-contain" />
              {title}
            </li>
          </ol>
        </nav>
        <section className="pb-[50px] text-center w769:pb-9">
          <h2 className="mb-5 font-libre text-[38px]/[46px] font-normal tracking-[1px] capitalize max-[1471px]:text-[36px]/[46px] max-[1441px]:text-[46px]/[58px] max-[1201px]:text-[38px]/[50px] max-[1102px]:text-[30px]/[44px] max-[992px]:text-[30px]/10 max-[768px]:text-[25px]/[34px] max-[481px]:text-[20px]/7">{intro.title}</h2>
          <div className="mx-auto max-w-[1080px] space-y-[15px] text-base/7 font-normal max-[1201px]:text-[15.5px]/[27px] max-[992px]:text-[15px]/[25px] max-[768px]:text-sm/[23px] max-[481px]:text-[13px]/5">
            {intro.paragraphs.map((paragraph) => <p key={paragraph} className="font-libre!">{paragraph}</p>)}
          </div>
        </section>
      </div>

      <ServiceEditorial
        heading={<><strong className="text-[#ff9000]">WHAT WE</strong>{" "}<br />CREATE</>}
        image={editorialImage}
        imageAlt={editorialImageAlt}
        items={editorial}
        className={editorialTreatment}
      />
      <ServiceProcess {...process} className={processTreatment} cardClassName={processCardTreatment} />

      <section aria-labelledby="ai-direction" className="relative isolate overflow-hidden bg-[#08080a] pt-[65px] pb-[70px] text-white max-[992px]:pt-[55px] max-[992px]:pb-[60px] max-[601px]:pt-[50px] max-[601px]:pb-[55px]">
        {direction.image && (
          <>
            <Image src={getAssetPath(direction.image)} alt="" fill sizes="100vw" className="-z-20 object-cover min-[992px]:object-[center_45%]" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-[#08080a]/88 to-[#08080a]/93" />
          </>
        )}
        <div className={`${container} grid items-center gap-[35px] max-[992px]:text-center max-[601px]:gap-7 min-[992px]:grid-cols-[1.1fr_1fr] min-[992px]:gap-[60px] min-[992px]:text-left`}>
          <div>
            <h2 id="ai-direction" className="mb-2.5 text-[38px]/[1.15] font-medium tracking-[0.8px] uppercase max-[992px]:text-[32px]/[1.15] max-[601px]:text-[24px]/[1.25]">{direction.title}</h2>
            <h3 className="mb-5 text-[26px]/[1.25] font-medium tracking-[0.7px] text-[#ff9000] uppercase max-[992px]:text-[24px]/[1.25] max-[601px]:mb-[15px] max-[601px]:text-[20px]/[1.25]">{direction.subtitle}</h3>
            <div className="h-[3px] w-[50px] rounded-[3px] bg-[#ff9000] shadow-[0_0_10px_rgba(255,144,0,0.5)] max-[992px]:mx-auto" aria-hidden="true" />
          </div>
          <div>
            <p className="mb-2.5 font-libre! text-[19px] leading-[1.45] font-semibold min-[601px]:max-[992px]:text-[18px]/[1.45] max-[481px]:text-[16px]/[1.45]">{direction.lead}</p>
            {direction.description && <p className="mb-3 font-libre! text-[15px] leading-[1.65] text-[#dfdfe2] max-[481px]:text-[14px]/[1.6]">{direction.description}</p>}
            {direction.conclusion && <p className="mb-[22px] font-libre! text-base leading-6 font-semibold text-[#ff9000] max-[481px]:text-[15px]/[1.5]">{direction.conclusion}</p>}
            <StartProductionProject
              {...enquiry}
              buttonLabel={direction.buttonLabel}
              buttonClassName="px-[30px]! font-medium! tracking-[1.5px] hover:border-[#ff9000] max-[601px]:px-7! max-[481px]:text-[13.5px]/4"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="ai-recent-work" className="py-20 max-[600px]:py-10">
        <div className={container}>
          <h2 id="ai-recent-work" className="mb-10 text-center text-[36px]/[46px] font-normal tracking-[2px] max-[992px]:text-[30px]/10 max-[768px]:text-[24px]/8 max-[600px]:mb-5 max-[481px]:text-[22px]/[30px]"><strong>Recent</strong> Work</h2>
          {gallery}
        </div>
      </section>

      <RelatedServiceSpotlight title="AI Services" items={relatedItems} showCaption={showRelatedCaption} captionLabel={relatedCaptionLabel} linkArrow={relatedLinkArrow} className={spotlightType} />

      <section aria-labelledby="ai-project-cta" className="border-y border-[#ebebeb] bg-[#f7f7f8] py-[55px] max-[992px]:py-[42px] max-[481px]:py-9">
        <div className={`${container} max-[992px]:px-[15px] max-[992px]:text-center`}>
          <h2 id="ai-project-cta" className="mb-3 text-[38px]/[48px] font-medium tracking-[0.3px] text-[#16110f] capitalize max-[992px]:mb-2 max-[992px]:text-[22px]/[30px] max-[481px]:text-[20px]/[27px]">
            {Array.isArray(cta.title) ? (
              <>
                <span className="min-[992px]:tracking-[1.3px]">{cta.title[0]}</span>{" "}<br />
                <span className="min-[992px]:tracking-[-0.1px]">{cta.title[1]}</span>
              </>
            ) : cta.title}
          </h2>
          <p className="mb-5 max-w-[650px] font-libre! text-base/[25px] text-[#4a4a4a] max-[992px]:mx-auto max-[992px]:mb-3.5 max-[992px]:max-w-[480px] max-[992px]:text-[13.5px]/5 max-[481px]:mb-3 max-[481px]:text-[13px]/[19px]">{cta.description}</p>
          <StartProductionProject
            {...enquiry}
            buttonLabel={cta.buttonLabel}
            buttonClassName="border-[#16110f]! text-[#16110f]! duration-[400ms]! hover:border-[#ff9000]! hover:text-white! max-[361px]:text-[11px]/4"
          />
        </div>
      </section>

      {faq?.length > 0 && <ProductionFaq items={faq} className={faqType} slide />}
      <ProductionBeyondServices
        categories={beyondCategories}
        imageOverrides={beyondImages}
        title={<><strong>Beyond</strong> AI</>}
        className={beyondType}
        wrapperClassName="max-[767px]:min-h-[calc(135.42vw+10rem)]!"
      />
      <ContactSection title={contactSource} legacyEndpoint={contactEndpoint} className={contactType} />
    </main>
  );
}
