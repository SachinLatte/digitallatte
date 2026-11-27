import { notFound, permanentRedirect } from "next/navigation";
import { productionDetailPages } from "@/data/productionDetailPages";
import services from "@/data/services";
import { productionServicePages } from "@/services/productionServicePages";
import { constructMetadata } from "@/utils/seo";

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
  if (service === "2d-animation-video") {
    permanentRedirect("/our-expertise/production/2d-animation-videos");
  }
  const servicePath = `/our-expertise/production/${service}`;
  const serviceEntry = services["production-services"].find((entry) => entry.href === servicePath);
  const loadComponent = serviceEntry && productionServicePages[serviceEntry.component];
  if (!findPage(service) || !loadComponent) notFound();

  const { default: ServicePage } = await loadComponent();
  return <ServicePage />;
}
