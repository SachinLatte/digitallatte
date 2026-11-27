import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function ProductExplainerVideos() {
  return <ProductionServiceDetail data={productionDetailPages["product-explainer-videos"]} />;
}
