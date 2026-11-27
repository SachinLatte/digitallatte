export const generativeAiImageFolder = "/img/gnerative-ai";
export const aiVideoProductionImageFolder = "/img/ai-video-production";
export const aiCharacterDevelopmentImageFolder = "/img/ai-character-development";
export const aiProductVisualisationImageFolder = "/img/ai-product-visualization";

export const generativeAiRecentImages = [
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

export function getAiBeyondImages(folder) {
  return {
    "web-development-services": `${folder}/devlopment-service-carousel.webp`,
    "digital-services": `${folder}/digital-service-carousel.webp`,
    "production-services": `${folder}/production-service-carousel.webp`,
    "design-services": `${folder}/design-service-carousel.webp`,
  };
}
