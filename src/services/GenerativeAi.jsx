import {
  LuArrowRight,
  LuBox,
  LuCompass,
  LuMaximize2,
  LuMic,
  LuPalette,
  LuSparkles,
  LuTarget,
  LuUserCheck,
  LuVideo,
  LuWrench,
} from "react-icons/lu";
import ProductionImageGallery from "@/app/our-expertise/[category]/components/ProductionImageGallery";
import {
  generativeAiImageFolder,
  getAiBeyondImages,
} from "@/data/aiDetailImages";
import AiServiceDetail from "./AiServiceDetail";

const whatWeCreateItems = [
  {
    title: "Campaign Visuals",
    desc: "Build distinctive campaign imagery around a central communication idea.",
  },
  {
    title: "Key Visuals",
    desc: "Create high-impact hero visuals that can become the foundation of wider campaigns.",
  },
  {
    title: "Concept Visualisation",
    desc: "See ideas before producing them - from creative pitches and treatments to visual experimentation.",
  },
  {
    title: "Branded Content",
    desc: "Create social, digital and content assets while maintaining a recognisable visual language.",
  },
  {
    title: "Impossible Worlds",
    desc: "Take products, people and stories into environments that would be difficult, expensive or impossible to create conventionally.",
  },
  {
    title: "Content Variations",
    desc: "Extend one visual direction into multiple compositions, formats, audiences and platform requirements.",
  },
];

const pipelineStages = [
  {
    title: "Define",
    icon: LuTarget,
    desc: "Start with the communication objective, audience and role the creative needs to play.",
  },
  {
    title: "Art Direct",
    icon: LuPalette,
    desc: "Establish the visual language, mood, composition, style and creative references.",
  },
  {
    title: "Build",
    icon: LuWrench,
    desc: "Develop structured AI workflows around the chosen creative direction.",
  },
  {
    title: "Explore",
    icon: LuCompass,
    desc: "Generate possibilities and push the idea across different visual interpretations.",
  },
  {
    title: "Curate & Refine",
    icon: LuSparkles,
    desc: "Select, correct and polish the strongest outputs until they feel intentional and brand-ready.",
  },
  {
    title: "Scale",
    icon: LuMaximize2,
    desc: "Extend approved directions across campaigns, formats, platforms and content requirements.",
  },
];

const batch1Items = [
  {
    id: "gen-1",
    image: `${generativeAiImageFolder}/1.webp`,
    alt: "Generative AI Artistry",
    category: "Visual Synthesis",
    type: "standard",
  },
  {
    id: "gen-2",
    image: `${generativeAiImageFolder}/6.webp`,
    alt: "Generative Fashion Concepts",
    category: "Haute Couture AI",
    type: "standard",
  },
  {
    id: "gen-3",
    image: `${generativeAiImageFolder}/3.webp`,
    alt: "Generative Character Art",
    category: "Persona Creation",
    type: "standard",
  },
  {
    id: "gen-4",
    image: `${generativeAiImageFolder}/4.webp`,
    alt: "Generative Creative Suite",
    category: "Brand Architecture",
    type: "standard",
  },
  {
    id: "gen-5",
    image: `${generativeAiImageFolder}/5.webp`,
    alt: "Generative Visual World",
    category: "Campaign Worlds",
    type: "featured",
  },
  {
    id: "gen-6",
    image: `${generativeAiImageFolder}/2.webp`,
    alt: "Generative Campaign Imagery",
    category: "Multimodal Systems",
    type: "standard",
  },
];

const showPlaceholderWork = false;
const batch2Items = [
  {
    id: "gen-7",
    image: `${generativeAiImageFolder}/ai_cta_impossible_shoot.webp`,
    alt: "Generative Surreal Worlds",
    category: "Impossible Shoots",
    type: "featured",
  },
  {
    id: "gen-8",
    image: `${generativeAiImageFolder}/ai_service_motion.jpg`,
    alt: "Generative Motion Art",
    category: "Motion Diffusion",
    type: "standard",
  },
  {
    id: "gen-9",
    image: `${generativeAiImageFolder}/ai_service_product.jpg`,
    alt: "Generative Product Staging",
    category: "Product Imagery",
    type: "standard",
  },
  {
    id: "gen-10",
    image: `${generativeAiImageFolder}/ai_service_character.jpg`,
    alt: "Generative Digital Personas",
    category: "Character Design",
    type: "standard",
  },
  {
    id: "gen-11",
    image: `${generativeAiImageFolder}/ai_service_voice.jpg`,
    alt: "Generative Multi-Modal AI",
    category: "Audio-Visual Systems",
    type: "standard",
  },
  {
    id: "gen-12",
    image: `${generativeAiImageFolder}/ai_case_fashion.jpg`,
    alt: "Generative Editorial Suite",
    category: "High Fashion",
    type: "standard",
  },
];

const otherAiServices = [
  {
    title: "AI Video Production",
    slug: "ai-video-production",
    icon: LuVideo,
    image: `${generativeAiImageFolder}/video-production.webp`,
  },
  {
    title: "AI Character Development",
    slug: "ai-character-development",
    icon: LuUserCheck,
    image: `${generativeAiImageFolder}/character-development.webp`,
  },
  {
    title: "AI Product Visualisation",
    slug: "ai-product-visualisation",
    icon: LuBox,
    image: `${generativeAiImageFolder}/product-visualilzation.webp`,
  },
  {
    title: "AI Audio Production",
    slug: "ai-audio-production",
    icon: LuMic,
    image: `${generativeAiImageFolder}/audio-production.webp`,
  },
];

const hero = {
  title: "GENERATIVE AI",
  subtitle: "Create worlds. Not just assets.",
  description:
    "We use generative AI to turn creative ideas into campaign imagery, visual worlds, key visuals and content systems designed to go further than a single execution.",
  image: `${generativeAiImageFolder}/generative-ai-excellence-bg.webp`,
  buttonLabel: "START A PROJECT",
};

const intro = {
  title: "From one thought to many possibilities.",
  paragraphs: [
    "generative AI makes exploration almost limitless. But limitless output isn't the goal. We combine brand thinking, art direction and AI workflows to find the visual direction worth pursuing and then develop it into creative that can actually be used.",
  ],
};

const process = {
  title: "From possibility to precision.",
  description:
    "A rigorous 6-stage generative pipeline ensuring brand consistency and pixel perfection.",
  stages: pipelineStages,
};

const direction = {
  title: "Generating is easy. Knowing what to keep isn't.",
  subtitle: "Taste gives it substance.",
  lead: "More output doesn't automatically mean better creative. Our role is to bring taste, context and judgment to the process - because the strongest AI-powered work shouldn't look like an experiment.",
  conclusion: "It should simply look brilliantly made.",
  image: `${generativeAiImageFolder}/ai_service_video.jpg`,
  buttonLabel: "START A PROJECT",
};

const cta = {
  title: "Start with an idea.",
  description: "We'll see how far it can go.",
  buttonLabel: "Let's Generate",
};

const beyondImages = getAiBeyondImages(generativeAiImageFolder);

export default function GenerativeAi() {
  return (
    <AiServiceDetail
      title="Generative AI"
      hero={hero}
      breadcrumbArrow={`${generativeAiImageFolder}/right_arrow_new.png`}
      intro={intro}
      editorial={whatWeCreateItems}
      editorialImage={`${generativeAiImageFolder}/generative-ai-box-img.webp`}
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
