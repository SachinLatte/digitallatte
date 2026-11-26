export function getPublicServiceSlug(category, slug) {
  if (category?.toLowerCase() === "design-services" && slug?.toLowerCase() === "logo-designing") {
    return "logo-design";
  }
  return slug;
}
