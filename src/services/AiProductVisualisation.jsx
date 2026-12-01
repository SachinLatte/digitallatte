import {
  LuArrowRight,
  LuBox,
  LuGlobe,
  LuLightbulb,
  LuMaximize2,
  LuMic,
  LuSlidersHorizontal,
  LuSparkles,
  LuUserCheck,
  LuVideo,
  LuWand,
} from "react-icons/lu";
import ProductionImageGallery from "@/app/our-expertise/[category]/components/ProductionImageGallery";
import {
  aiProductVisualisationImageFolder as imageFolder,
  getAiBeyondImages,
} from "@/data/aiDetailImages";
import AiServiceDetail from "./AiServiceDetail";

const whatWeCreateItems = [
  {
    title: "Product Key Visuals",
    desc: "High-impact hero imagery for campaigns, launches and digital communication.",
  },
  {
    title: "Lifestyle Visuals",
    desc: "Place products naturally within relevant lifestyle environments and usage situations.",
  },
  {
    title: "Studio Visuals",
    desc: "Create clean, premium product compositions without building a new physical setup for every requirement.",
  },
  {
    title: "Conceptual Worlds",
    desc: "Take products into surreal, imaginative or impossible environments.",
  },
  {
    title: "Seasonal & Topical Visuals",
    desc: "Adapt product communication around moments, festivals, seasons and cultural occasions.",
  },
  {
    title: "Content Variations",
    desc: "Build multiple backgrounds, formats, compositions and platform adaptations around the same product.",
  },
];

const pipelineStages = [
  {
    title: "Study the Product",
    icon: LuBox,
    desc: "Understand shape, proportions, packaging, materials, colours and non-negotiable brand details.",
  },
  {
    title: "Define the Idea",
    icon: LuLightbulb,
    desc: "Establish what the visual needs to communicate and the environment that best delivers it.",
  },
  {
    title: "Build the World",
    icon: LuGlobe,
    desc: "Develop compositions, locations, lighting, surfaces, props and atmosphere around the product.",
  },
  {
    title: "Generate & Compose",
    icon: LuSparkles,
    desc: "Create the visual world and integrate the product into the chosen direction.",
  },
  {
    title: "Refine",
    icon: LuSlidersHorizontal,
    desc: "Correct composition, shadows, reflections, packaging details and other visual inconsistencies.",
  },
  {
    title: "Adapt",
    icon: LuMaximize2,
    desc: "Extend approved imagery across aspect ratios, platforms, campaigns and content requirements.",
  },
];

const batch1Items = [
  {
    id: "prod-1",
    image: `${imageFolder}/1.webp`,
    alt: "Paawak Natural Jaggery Powder Packshot",
    category: "FMCG Packaging",
    type: "standard",
  },
  {
    id: "prod-2",
    image: `${imageFolder}/2.webp`,
    alt: "SYNCO Invictus Football Stadium Visual",
    category: "Sports & Lifestyle",
    type: "standard",
  },
  {
    id: "prod-3",
    image: `${imageFolder}/4.webp`,
    alt: "Cadini Italy Roman Affair Perfume Poolside",
    category: "Luxury & Fragrance",
    type: "standard",
  },
  {
    id: "prod-4",
    image: `${imageFolder}/3.webp`,
    alt: "Paawak Gud Saunf 75g Classic Jar Packshot",
    category: "Packshot Suite",
    type: "standard",
  },
  {
    id: "prod-5",
    image: `${imageFolder}/5.webp`,
    alt: "Revae Matte Liquid Lip Colour Beauty Shoot",
    category: "Beauty & Cosmetics",
    type: "featured",
  },
  {
    id: "prod-6",
    image: `${imageFolder}/6.webp`,
    alt: "Cadini Italy Renaissance Perfume in Paris",
    category: "Global Campaign",
    type: "standard",
  },
];

const showPlaceholderWork = false;
const batch2Items = [
  {
    id: "prod-7",
    image: `${imageFolder}/ai_service_generative.jpg`,
    alt: "Creative Packshot Stage",
    category: "Hero Visual",
    type: "featured",
  },
  {
    id: "prod-8",
    image: `${imageFolder}/ai_service_motion.jpg`,
    alt: "Motion Product Backdrop",
    category: "Motion & FX",
    type: "standard",
  },
  {
    id: "prod-9",
    image: `${imageFolder}/ai_case_character.jpg`,
    alt: "Model & Product Staging",
    category: "Human Context",
    type: "standard",
  },
  {
    id: "prod-10",
    image: `${imageFolder}/ai_service_video.webp`,
    alt: "Commercial Product Feature",
    category: "Commercial Showcase",
    type: "standard",
  },
  {
    id: "prod-11",
    image: `${imageFolder}/ai_service_voice.jpg`,
    alt: "Multi-Modal Product Media",
    category: "Multi-Modal Media",
    type: "standard",
  },
  {
    id: "prod-12",
    image: `${imageFolder}/ai_service_product.jpg`,
    alt: "E-Commerce Hero Shot",
    category: "E-Commerce Asset",
    type: "standard",
  },
];

const otherAiServices = [
  {
    title: "Generative AI",
    slug: "generative-ai",
    icon: LuWand,
    image: `${imageFolder}/generative-ai.webp`,
  },
  {
    title: "AI Video Production",
    slug: "ai-video-production",
    icon: LuVideo,
    image: `${imageFolder}/video-production.webp`,
  },
  {
    title: "AI Character Development",
    slug: "ai-character-development",
    icon: LuUserCheck,
    image: `${imageFolder}/character-development.webp`,
  },
  {
    title: "AI Audio Production",
    slug: "ai-audio-production",
    icon: LuMic,
    image: `${imageFolder}/audio-production.webp`,
  },
];

const hero = {
  title: "AI PRODUCT VISUALISATION",
  subtitle: "Put your product anywhere.",
  description:
    "From perfect studio worlds to impossible landscapes, we create premium AI-powered product imagery designed for campaigns, social, e-commerce and digital content.",
  image: `${imageFolder}/product-visualization-ai-excellence-bg.webp`,
  buttonLabel: "VISUALISE YOUR PRODUCT",
};

const intro = {
  title: "The product stays real. The possibilities don't have to.",
  paragraphs: [
    "A shoot gives you the locations, sets and compositions you planned for.",
    "AI opens up considerably more.",
    "We combine product accuracy with AI-generated environments and creative direction to place products in worlds that would be difficult, slow or impossible to build conventionally.",
  ],
};

const process = {
  title: "Product first. Possibility second.",
  description:
    "A meticulous 6-stage product rendering pipeline ensuring optical realism and brand precision.",
  stages: pipelineStages,
};

const direction = {
  title: "AI can imagine the world.",
  subtitle: "The product still has to be right.",
  lead: "A spectacular background means very little if the pack is wrong.",
  description: "Colour. Form. Branding. Label. Proportion. Material.",
  conclusion:
    "We treat product accuracy as part of the creative - not something to fix as an afterthought.",
  image: `${imageFolder}/ai_service_video.webp`,
  buttonLabel: "START A PROJECT",
};

const cta = {
  title: "Where should your product go next?",
  description: "A studio? A mountain? Mars? Start with the idea.",
  buttonLabel: "LET'S VISUALISE IT",
};

const beyondImages = getAiBeyondImages(imageFolder);

export default function AiProductVisualisation() {
  return (
    <AiServiceDetail
      title="AI Product Visualisation"
      hero={hero}
      breadcrumbArrow={`${imageFolder}/right_arrow_new.png`}
      intro={intro}
      editorial={whatWeCreateItems}
      editorialImage={`${imageFolder}/product-visualization-ai-excellence-box-img.webp`}
      editorialImageAlt="3D animated potato chip mascot for AI Product Visualisation"
      process={process}
      direction={direction}
      gallery={
        <ProductionImageGallery
          items={batch1Items}
          additionalItems={showPlaceholderWork ? batch2Items : undefined}
          showCaptions={false}
        />
      }
      related={otherAiServices}
      relatedLinkArrow={
        <LuArrowRight aria-hidden="true" className="size-[18px]" />
      }
      beyondImages={beyondImages}
      cta={cta}
    />
  );
}
