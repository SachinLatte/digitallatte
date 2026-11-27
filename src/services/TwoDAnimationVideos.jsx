import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function TwoDAnimationVideos() {
  return <ProductionServiceDetail data={productionDetailPages["2d-animation-videos"]} />;
}
