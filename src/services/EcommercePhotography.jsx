import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function EcommercePhotography() {
  return <ProductionServiceDetail data={productionDetailPages["ecommerce-photography"]} />;
}
