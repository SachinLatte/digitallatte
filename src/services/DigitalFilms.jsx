import ProductionServiceDetail from "@/app/our-expertise/[category]/components/ProductionServiceDetail";
import { productionDetailPages } from "@/data/productionDetailPages";

export default function DigitalFilms() {
  return <ProductionServiceDetail data={productionDetailPages["digital-films"]} />;
}
