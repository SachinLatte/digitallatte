import CaseStudiesPage, { metadata as caseStudiesMetadata } from "../case-studies/page";
import { constructMetadata } from "@/utils/seo";

export const metadata = constructMetadata({
  title: "Digital Marketing | Social Media | Case Studies | India",
  description:
    "We are a Digital Media Agency based in Mumbai, India. Check what we have brewed in the past on Digital & Social media marketing platforms.",
  url: "/best-digital-marketing-case-studies",
});

export default function BestDigitalMarketingCaseStudiesPage() {
  return <CaseStudiesPage />;
}
