import {
  LuBox,
  LuFileText,
  LuFilm,
  LuLightbulb,
  LuMic,
  LuSearch,
  LuSlidersVertical,
  LuStar,
  LuUserCheck,
  LuWand,
} from "react-icons/lu";
import ProductionVideoGallery from "@/app/our-expertise/[category]/components/ProductionVideoGallery";
import { aiVideoProductionImageFolder as videoAssets, getAiBeyondImages } from "@/data/aiDetailImages";
import { aiVideoProduction } from "@/data/aiVideoProduction";
import AiServiceDetail from "./AiServiceDetail";

const legacyEndpoint = "/form_process.php";

const hero = {
  subtitle: "Film what used to be impossible.",
  description: [
    "From brand films and product stories to social content and campaign videos,",
    "we combine creative direction with AI-powered production to turn ambitious",
    "ideas into finished films.",
  ],
  image: `${videoAssets}/video-production-ai-excellence-bg.webp`,
};
const project = {
  title: "Start an AI Video Project",
  description: "Tell us about your video requirements and we'll get back to you shortly.",
  legacyEndpoint,
};
const processIcons = [LuSearch, LuLightbulb, LuFileText, LuFilm, LuStar, LuSlidersVertical];
const relatedIcons = [LuWand, LuUserCheck, LuBox, LuMic];
const beyondImages = getAiBeyondImages(videoAssets);

export default function AiVideoProduction() {
  const { intro, editorial, process, direction, videos, related, cta, faq } = aiVideoProduction;

  return (
    <AiServiceDetail
      title="AI Video Production"
      hero={hero}
      breadcrumbArrow={`${videoAssets}/right_arrow_new.png`}
      intro={intro}
      editorial={editorial}
      editorialImage={`${videoAssets}/video-production-ai-excellence-box-img.webp`}
      editorialImageAlt="AI Video Creation"
      process={{ ...process, stages: process.stages.map((stage, index) => ({ ...stage, icon: processIcons[index] })) }}
      direction={{ ...direction, image: `${videoAssets}/ai_service_video.jpg` }}
      gallery={<ProductionVideoGallery items={videos.slice(0, 6)} additionalItems={videos.slice(6)} loadMoreClassName="text-[13px]/4! font-bold! max-[481px]:text-xs/4!" />}
      related={related.map((item, index) => ({ ...item, icon: relatedIcons[index] }))}
      cta={{ ...cta, buttonLabel: "Let's Make It" }}
      faq={faq}
      beyondCategories={["web-development-services", "digital-services", "production-services", "design-services"]}
      beyondImages={beyondImages}
      project={project}
      contactSource="AI Video Production"
      contactEndpoint={legacyEndpoint}
    />
  );
}
