import services from "./services";

const MEGA_MENU_TITLES = {
  "digital-services": "DIGITAL",
  "design-services": "DESIGN",
  "web-development-services": "DEVELOPMENT",
  "ai-excellence": "AI EXCELLENCE",
  "production-services": "PRODUCTION",
};

export const DEFAULT_HEADER_LINKS = [
  { id: "nav-home", name: "Home", href: "/", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-who", name: "Who we are", href: "/who-we-are", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-motto", name: "Our Motto", href: "/our-motto", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-expertise", name: "our expertise", href: "/what-we-brew", visible: true, hasDropdown: true, newTab: false },
  { id: "nav-clientele", name: "Clientele", href: "/clientele", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-cases", name: "case studies", href: "/case-studies", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-blog", name: "Blog", href: "/digital-marketing-blog", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-careers", name: "careers", href: "/careers", visible: true, hasDropdown: false, newTab: false },
  { id: "nav-contact", name: "contact us", href: "/contact-us", visible: true, hasDropdown: false, newTab: false },
];

export const DEFAULT_MEGA_MENU_GROUPS = Object.entries(MEGA_MENU_TITLES)
  .filter(([category]) => Array.isArray(services[category]))
  .map(([category, title]) => ({
    id: `group-${category}`,
    category,
    title,
    href: `/our-expertise/${category}`,
    visible: true,
    items: services[category].map((service) => ({
      id: `item-${category}-${service.slug}`,
      title: service.title,
      href: service.href ?? `/our-expertise/${category}/${service.slug}`,
      visible: category === "digital-services" ? service.showOnHome !== false : true,
    })),
  }));

export const DEFAULT_FOOTER_LINKS = [
  { id: "footer-digital", name: "Digital Marketing Services", href: "/our-expertise/digital-services", visible: true, newTab: false },
  { id: "footer-design", name: "Design Services", href: "/our-expertise/design-services", visible: true, newTab: false },
  { id: "footer-web", name: "Web Development Services", href: "/our-expertise/web-development-services", visible: true, newTab: false },
  { id: "footer-ai", name: "AI Excellence Services", href: "/our-expertise/ai-excellence", visible: true, newTab: false },
  { id: "footer-prod", name: "Production Services", href: "/our-expertise/production-services", visible: true, newTab: false },
];

export const DEFAULT_LEGAL_LINKS = [
  { id: "legal-privacy", name: "Privacy Policy", href: "/privacy-policy", visible: true, newTab: false },
  { id: "legal-faq", name: "FAQ", href: "/faq", visible: true, newTab: false },
];

export const DEFAULT_SITE_NAVIGATION = {
  headerLinks: DEFAULT_HEADER_LINKS,
  megaMenuGroups: DEFAULT_MEGA_MENU_GROUPS,
  footerLinks: DEFAULT_FOOTER_LINKS,
  copyrightAgencyText: "Best Digital Agency Mumbai, India",
  copyrightAgencyUrl: "/",
  legalLinks: DEFAULT_LEGAL_LINKS,
};

export function cloneDefaultNavigation() {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_NAVIGATION));
}
