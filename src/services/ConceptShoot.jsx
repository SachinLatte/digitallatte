import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function ConceptShoot() {
  return <ProductionServiceDetail data={productionDetailPages["concept-shoot"]} />;
}
