import services from "../../../data/services";
import { serviceCategories } from "@/data/serviceCategories";
import { productionFaqs } from "@/data/productionServices";
import { notFound } from "next/navigation";
import DigitalServices from "./components/DigitalServices";
import DesignServices from "./components/DesignServices";
import WebDevelopmentServices from "./components/WebDevelopmentServices";
import ProductionServices from "./components/ProductionServices";
import AiExcellenceServices from "./components/AiExcellenceServices";
import { constructMetadata, SITE_URL } from "../../../utils/seo";
import JsonLd from "../../components/seo/JsonLd";
import { getServiceCategoryBySlug, getServiceCategories } from "@/lib/services";

export const dynamicParams = true;

const useFileContent =
  process.env.NODE_ENV === "development" && process.env.SERVICE_CONTENT_SOURCE !== "admin";

function getPublicCategory(slug) {
  if (useFileContent) {
    return serviceCategories.find((category) => category.slug === slug.toLowerCase());
  }
  return getServiceCategoryBySlug(slug);
}

export async function generateStaticParams() {
  if (useFileContent) {
    return serviceCategories.map(({ slug }) => ({ category: slug }));
  }

  const result = await getServiceCategories();
  if (result.success && Array.isArray(result.data) && result.data.length > 0) {
    return result.data.map((cat) => ({
      category: cat.slug,
    }));
  }
  return Object.keys(services).map((category) => ({
    category,
  }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const normalizedCategory = (category || "").toLowerCase();
  const catData = await getPublicCategory(category);
  const categoryData = services[category] || services[normalizedCategory];

  if (!catData && !categoryData) return {};

  const title =
    catData?.metaTitle ||
    `${catData?.name || category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())} | Digital Latte`;
  const description =
    catData?.metaDescription ||
    catData?.description ||
    `Explore our professional services and capabilities in ${category.replace(/-/g, " ")}.`;

  return constructMetadata({
    title,
    description,
    url: `/our-expertise/${category}`,
  });
}

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const normalizedCategory = (category || "").toLowerCase();
  const catData = await getPublicCategory(category);
  const categoryData = services[category] || services[normalizedCategory];

  if (!catData && !categoryData) {
    notFound();
  }

  const categoryName =
    catData?.name ||
    category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Our Expertise",
        item: `${SITE_URL}/what-we-brew`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: categoryName,
        item: `${SITE_URL}/our-expertise/${category}`,
      },
    ],
  };

  const faqs =
    catData?.faqs ||
    categoryData?.faqs ||
    (normalizedCategory === "production-services" ? productionFaqs : null);

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: typeof f.answer === "string" ? f.answer : f.question,
            },
          })),
        }
      : null;

  const renderContent = () => {
    switch (normalizedCategory) {
      case "digital-services":
        return <DigitalServices data={catData} categoryKey={category} />;
      case "design-services":
        return <DesignServices data={catData || categoryData} categoryKey={category} />;
      case "web-development-services":
        return <WebDevelopmentServices data={catData || categoryData} categoryKey={category} />;
      case "production-services":
        return <ProductionServices />;
      case "ai-excellence":
        return <AiExcellenceServices data={catData || categoryData} categoryKey={category} />;
      default:
        return <DigitalServices data={catData} categoryKey={category} />;
    }
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      {renderContent()}
    </>
  );
}
