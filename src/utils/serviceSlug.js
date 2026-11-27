import services from "@/data/services";

export function getPublicServiceSlug(category, slug) {
  if (category?.toLowerCase() === "design-services" && slug?.toLowerCase() === "logo-designing") {
    return "logo-design";
  }
  return slug;
}

export function getPublicServiceHref(category, slug) {
  const publicSlug = getPublicServiceSlug(category, slug);
  const entries = Object.hasOwn(services, category) ? services[category] : [];
  const service = entries.find((entry) => entry.slug === publicSlug || entry.href?.endsWith(`/${publicSlug}`));
  return service?.href ?? `/our-expertise/${category}/${publicSlug}`;
}
