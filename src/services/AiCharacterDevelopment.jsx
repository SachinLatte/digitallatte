import {
  LuArrowRight,
  LuBox,
  LuGlobe,
  LuMaximize2,
  LuMic,
  LuShieldCheck,
  LuSmile,
  LuTarget,
  LuUser,
  LuVideo,
  LuWand,
} from "react-icons/lu";
import ProductionImageGallery from "@/app/our-expertise/[category]/components/ProductionImageGallery";
import { aiCharacterDevelopmentImageFolder as imageFolder, getAiBeyondImages } from "@/data/aiDetailImages";
import AiServiceDetail from "./AiServiceDetail";

const whatWeCreateItems = [
  {
    title: "Brand Mascots",
    desc: "Develop recognisable characters that give brands a distinctive visual personality.",
  },
  {
    title: "Fictional Brand Personalities",
    desc: "Create human or non-human personalities designed around a specific audience and communication role.",
  },
  {
    title: "Digital Presenters",
    desc: "Develop recurring on-screen identities for explainers, content series and branded communication.",
  },
  {
    title: "Social Characters",
    desc: "Build personalities designed for episodic and recurring social storytelling.",
  },
  {
    title: "Character Worlds",
    desc: "Extend a character into environments, situations, supporting characters and visual narratives.",
  },
  {
    title: "Character Content Systems",
    desc: "Create repeatable poses, expressions, outfits, situations and formats to help characters appear consistently across content.",
  },
];

const pipelineStages = [
  {
    title: "Define the Role",
    icon: LuTarget,
    desc: "What does the character do for the brand? Entertain? Explain? Represent? Engage?",
  },
  {
    title: "Build the Personality",
    icon: LuSmile,
    desc: "Define attitude, traits, tone, behaviour, backstory and audience relationship.",
  },
  {
    title: "Design the Character",
    icon: LuUser,
    desc: "Explore appearance, proportions, features, wardrobe, expressions and visual style.",
  },
  {
    title: "Build Consistency",
    icon: LuShieldCheck,
    desc: "Establish the details that need to remain recognisable from one execution to the next.",
  },
  {
    title: "Build the World",
    icon: LuGlobe,
    desc: "Develop environments, situations and storytelling possibilities around the character.",
  },
  {
    title: "Put Them to Work",
    icon: LuMaximize2,
    desc: "Extend the character across social content, campaigns, videos, explainers and other brand communication.",
  },
];

const batch1Items = [
  {
    id: "char-1",
    image: `${imageFolder}/1.webp`,
    alt: "Cravana Makhana 3D Brand Mascot",
    category: "Brand Mascot",
    type: "standard",
  },
  {
    id: "char-2",
    image: `${imageFolder}/6.webp`,
    alt: "Mature Woman Digital Brand Presenter",
    category: "Brand Ambassador",
    type: "standard",
  },
  {
    id: "char-3",
    image: `${imageFolder}/4.webp`,
    alt: "Cravana Peri Peri Campaign Mascot",
    category: "Campaign Mascot",
    type: "standard",
  },
  {
    id: "char-4",
    image: `${imageFolder}/3.webp`,
    alt: "Stylized 3D Pirate Warrior Character",
    category: "Stylized Design",
    type: "standard",
  },
  {
    id: "char-5",
    image: `${imageFolder}/2.webp`,
    alt: "Pirate Mascot Ship Continuity Scene",
    category: "Narrative Continuity",
    type: "featured",
  },
  {
    id: "char-6",
    image: `${imageFolder}/5.webp`,
    alt: "Mature Man Digital Brand Presenter",
    category: "Digital Presenter",
    type: "standard",
  },
];

const showPlaceholderWork = false;
const batch2Items = [
  {
    id: "char-7",
    image: `${imageFolder}/ai_cta_impossible_shoot.webp`,
    alt: "Cinematic Character Staging",
    category: "Cinematic Staging",
    type: "featured",
  },
  {
    id: "char-8",
    image: `${imageFolder}/ai_service_motion.jpg`,
    alt: "Motion Character Concept",
    category: "Kinetic Diffusion",
    type: "standard",
  },
  {
    id: "char-9",
    image: `${imageFolder}/ai_case_product.jpg`,
    alt: "Human Product Interaction",
    category: "Product Interaction",
    type: "standard",
  },
  {
    id: "char-10",
    image: `${imageFolder}/ai_service_video.webp`,
    alt: "Digital Actor Performance",
    category: "Digital Actor",
    type: "standard",
  },
  {
    id: "char-11",
    image: `${imageFolder}/ai_service_voice.jpg`,
    alt: "Voice Synced Persona",
    category: "Voice Sync",
    type: "standard",
  },
  {
    id: "char-12",
    image: `${imageFolder}/ai_service_product.jpg`,
    alt: "Commercial Character Showcase",
    category: "Commercial Asset",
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
    title: "AI Product Visualisation",
    slug: "ai-product-visualisation",
    icon: LuBox,
    image: `${imageFolder}/product-visualilzation.webp`,
  },
  {
    title: "AI Audio Production",
    slug: "ai-audio-production",
    icon: LuMic,
    image: `${imageFolder}/audio-production.webp`,
  },
];

const hero = {
  title: "AI CHARACTER DEVELOPMENT",
  subtitle: "Create a character. Build a brand asset.",
  description: "From mascots and fictional personalities to digital presenters and recurring brand characters, we create distinctive AI-powered identities designed to live beyond a single post or campaign.",
  image: `${imageFolder}/character-development-ai-excellence-bg.webp`,
  buttonLabel: "CREATE A CHARACTER",
};

const intro = {
  title: "More than a face.",
  paragraphs: [
    "A memorable character needs more than an interesting appearance.",
    "It needs personality. Behaviour. Expressions. A world. A reason to exist.",
    "We build AI characters with enough consistency and depth to become recurring creative assets for brands.",
  ],
};

const process = {
  title: "From personality to pixels.",
  description: "A precise 6-stage character design pipeline delivering total visual continuity.",
  stages: pipelineStages,
};

const direction = {
  title: "Recognition comes from consistency.",
  subtitle: "Identity gives them life.",
  lead: "A great character shouldn't become a different person every time you generate it.",
  description: "We focus on the details that make the identity recognisable - facial features, proportions, wardrobe, personality, expressions and visual language; so the character can become an asset rather than a one-off experiment.",
  image: `${imageFolder}/ai_service_video.webp`,
  buttonLabel: "START A PROJECT",
};

const cta = {
  title: ["Do you think your brand could","use a character?"],
  description: "Bring a consistent, versatile AI character to life that can represent your brand across all digital platforms. Tell us what you want to build.",
  buttonLabel: "Let's Create One",
};

const beyondImages = getAiBeyondImages(imageFolder);

export default function AiCharacterDevelopment() {
  return (
    <AiServiceDetail
      title="AI Character Development"
      hero={hero}
      breadcrumbArrow={`${imageFolder}/right_arrow_new.png`}
      intro={intro}
      editorial={whatWeCreateItems}
      editorialImage={`${imageFolder}/character-development-ai-excellence-box-img.webp`}
      editorialImageAlt="Stylized 3D owl photographer mascot with camera for AI Character Development"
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
      relatedLinkArrow={<LuArrowRight aria-hidden="true" className="size-[18px]" />}
      beyondImages={beyondImages}
      cta={cta}
    />
  );
}
