import {
  LuBox,
  LuLanguages,
  LuMic,
  LuMusic,
  LuSlidersHorizontal,
  LuSparkles,
  LuTarget,
  LuUserCheck,
  LuVideo,
  LuWand,
} from "react-icons/lu";
import ProductionVideoGallery from "@/app/our-expertise/[category]/components/ProductionVideoGallery";
import { productionDetailPages } from "@/data/productionDetailPages";
import AiServiceDetail from "./AiServiceDetail";

const whatWeCreateItems = [
  {
    title: "AI-Assisted Voiceovers",
    desc: "Create voice tracks across different tones, styles and content formats.",
  },
  {
    title: "Multilingual Voice Production",
    desc: "Take communication into multiple languages while maintaining the intent and tone of the original.",
  },
  {
    title: "Video Localisation",
    desc: "Create market-specific audio versions for films, explainers, social videos and campaign content.",
  },
  {
    title: "Sound Design",
    desc: "Build atmosphere, transitions, effects and sonic details that add depth to the creative.",
  },
  {
    title: "Music & Audio Beds",
    desc: "Develop audio directions that help establish pace, mood and energy.",
  },
  {
    title: "Audio Adaptations at Scale",
    desc: "Create multiple lengths, languages and versions without rebuilding every execution from the beginning.",
  },
];

const pipelineStages = [
  {
    title: "Understand the Communication",
    icon: LuTarget,
    desc: "Define audience, context, platform, language and desired emotional response.",
  },
  {
    title: "Set the Voice",
    icon: LuMic,
    desc: "Establish tone, pace, personality and delivery style.",
  },
  {
    title: "Generate & Direct",
    icon: LuSparkles,
    desc: "Explore voice and audio options while directing the output around the creative intent.",
  },
  {
    title: "Design the Sound",
    icon: LuMusic,
    desc: "Add music, effects, ambience and sonic layers where required.",
  },
  {
    title: "Review & Refine",
    icon: LuSlidersHorizontal,
    desc: "Fine-tune pronunciation, pacing, emphasis, timing and overall audio balance.",
  },
  {
    title: "Localise & Adapt",
    icon: LuLanguages,
    desc: "Create additional languages, durations, markets and platform-ready versions.",
  },
];

const batch1Items = productionDetailPages["concept-shoot"].videos.map((item, index) => ({
  ...item,
  alt: item.title,
  type: index === 4 ? "featured" : "standard",
}));

const showPlaceholderWork = false;
const batch2Items = [
  {
    id: "ntxu2XgUi8A",
    image: "/img/ai_service_video.webp",
    alt: "AI Multilingual Audio",
    type: "featured",
  },
  {
    id: "77yajMApoDs",
    image: "/img/ai-audio-production/ai_service_video1.webp",
    alt: "AI Sonic Branding",
    type: "standard",
  },
  {
    id: "znsnoz6w7Vk",
    image: "/img/ai_service_video.webp",
    alt: "AI Audio Dubbing",
    type: "standard",
  },
  {
    id: "1hfWhCjRHKg",
    image: "/img/ai_service_video.webp",
    alt: "AI Voice & Dialogue",
    type: "standard",
  },
  {
    id: "7QEC-KCNFQM",
    image: "/img/ai_service_video.webp",
    alt: "AI Foley & Atmosphere",
    type: "standard",
  },
  {
    id: "csJ2qEm6YWk",
    image: "/img/ai_service_video.webp",
    alt: "AI Studio Mastering",
    type: "standard",
  },
];

const otherAiServices = [
  {
    title: "Generative AI",
    href: "/our-expertise/ai-excellence/generative-ai",
    icon: LuWand,
    image: "/img/ai-excellence/generative-ai/generative-ai.webp",
  },
  {
    title: "AI Character Development",
    href: "/our-expertise/ai-excellence/ai-character-development",
    icon: LuUserCheck,
    image: "/img/ai-excellence/ai-character-development/character-development.webp",
  },
  {
    title: "AI Product Visualisation",
    href: "/our-expertise/ai-excellence/ai-product-visualisation",
    icon: LuBox,
    image: "/img/ai-excellence/ai-product-visualization/product-visualilzation.webp",
  },
  {
    title: "AI Video Production",
    href: "/our-expertise/ai-excellence/ai-video-production",
    icon: LuVideo,
    image: "/img/ai-character-development/video-production.webp",
  },
];

const hero = {
  title: "AI Audio Production",
  subtitle: "Give every idea the right voice.",
  description:
    "From voiceovers and localisation to sound design and audio adaptations, we use AI-assisted production to help brands create more audio possibilities, faster.",
  image: "/img/ai-audio-production/hero.webp",
  buttonLabel: "Start Audio Project",
};

const intro = {
  title: "Sound changes how an idea feels.",
  paragraphs: [
    "The right visual can get attention.",
    "The right voice, music and sound can make it stay.",
    "We combine AI-assisted audio production with human creative direction to develop audio that supports the story, fits the brand and works across audiences and markets.",
  ],
};

const process = {
  title: "From script to sound.",
  description:
    "A streamlined 6-stage auditory pipeline delivering broadcast-ready acoustic excellence.",
  stages: pipelineStages,
};

const direction = {
  title: "AI can synthesize audio.",
  subtitle: "Emotion makes it resonate.",
  lead: "A message can be technically correct and still feel completely wrong.",
  description:
    "We look beyond words to tone, rhythm, pronunciation, pacing and context - so adaptations retain the intent of the original communication rather than simply reproducing it in another language.",
  image: "/img/ai-audio-production/ai_service_video.webp",
  buttonLabel: "START A PROJECT",
};

const cta = {
  title: "More voices. More markets.",
  description: "Let's make your creative heard.",
  buttonLabel: "LET'S TALK AUDIO",
};

export default function AiAudioProduction() {
  return (
    <AiServiceDetail
      title="AI Audio Production"
      hero={hero}
      intro={intro}
      editorial={whatWeCreateItems}
      editorialImage="/img/ai-audio-production/what-we-create.webp"
      editorialImageAlt="3D monkey character wearing orange headphones for AI Audio Production"
      process={process}
      direction={direction}
      gallery={
        <ProductionVideoGallery
          items={batch1Items}
          additionalItems={showPlaceholderWork ? batch2Items : undefined}
          loadMoreClassName="text-[13px]/4! font-bold! max-[481px]:text-xs/4!"
        />
      }
      related={otherAiServices}
      beyondCategories={[
        "production-services",
        "digital-services",
        "design-services",
        "web-development-services",
      ]}
      cta={cta}
    />
  );
}
