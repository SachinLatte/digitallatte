import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function LogoRevealVideos() {
  return <ProductionServiceDetail data={productionDetailPages["logo-reveal-videos"]} />;
}
