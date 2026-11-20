import { notFound } from "next/navigation";
import { productionDetailPages } from "@/data/productionDetailPages";
import { constructMetadata } from "@/utils/seo";
import ProductionServiceDetail from "../../[category]/components/ProductionServiceDetail";

function findPage(service) {
  return Object.hasOwn(productionDetailPages, service) ? productionDetailPages[service] : undefined;
}

export function generateStaticParams() {
  return Object.keys(productionDetailPages).map((service) => ({ service }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  const data = findPage(service);
  if (!data) return {};

  const metadata = constructMetadata({
    title: data.title,
    description: [data.hero.description].flat().join(" "),
    image: data.hero.image,
    url: `/our-expertise/production/${service}`,
  });
  return { ...metadata, title: { absolute: metadata.title } };
}

export default async function Page({ params }) {
  const { service } = await params;
  const data = findPage(service);
  if (!data) notFound();

  return <ProductionServiceDetail data={data} />;
}
