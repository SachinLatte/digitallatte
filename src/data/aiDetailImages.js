export const generativeAiImageFolder = "/img/gnerative-ai";
export const aiVideoProductionImageFolder = "/img/ai-video-production";
export const aiCharacterDevelopmentImageFolder = "/img/ai-character-development";
export const aiProductVisualisationImageFolder = "/img/ai-product-visualization";

export function getAiBeyondImages(folder) {
  return {
    "web-development-services": `${folder}/devlopment-service-carousel.webp`,
    "digital-services": `${folder}/digital-service-carousel.webp`,
    "production-services": `${folder}/production-service-carousel.webp`,
    "design-services": `${folder}/design-service-carousel.webp`,
  };
}
