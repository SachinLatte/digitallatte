import services from "./services";

const productionServiceLinks = Object.fromEntries(
  services["production-services"].map(({ slug, href }) => [slug, href]),
);

export const productionIntro = [
  "We're a curious bunch of problem solvers helping clients grow through new digital products, platforms, and experiences. With scrupulous attention to quality, we develop digital products that are fast, secure, scalable and delight your users.",
  "Our approach combines creative and strategic thinking with technical expertise and customized solution. Flexibility is built into our process, as every unique challenge requires its own bespoke solution. we're always experimenting, prototyping and testing to stay ahead of the curve. Quality is at the core of everything we do.",
  "Let us help you plan, design, develop and launch your next website, microsite, or a mobile app."
];

export const productionCards = [
  {
    title: "Concept Photoshoots",
    description: "Turn an idea into a visual world. From campaign imagery and product stories to social-first content, we plan and produce concept-led shoots built around one clear creative thought.",
    image: "/img/production/concept-photoshoot.webp",
    href: productionServiceLinks["concept-shoot"]
  },
  {
    title: "Logo Reveal Videos",
    description: "Give your logo a moment. We turn static brand identities into motion through custom logo reveals, animated stings and branded transitions designed for digital films, social, events and presentations.",
    image: "/img/production/logo-reveal.webp",
    href: productionServiceLinks["logo-reveal-videos"]
  },
  {
    title: "Digital Films",
    description: "Stories built for the screen people actually watch. From brand films and campaign stories to social-first videos, we create digital films designed around the idea, audience and platform - not a fixed broadcast format.",
    image: "/img/production/digital-films.webp",
    href: productionServiceLinks["digital-films"]
  },
  {
    title: "Product Explainer Videos",
    description: "Make the product easier to understand. We turn features, workflows and benefits into clear visual stories using live action, product footage, animation, screen capture, motion graphics and voiceover.",
    image: "/img/production/product-explainer.webp",
    href: productionServiceLinks["product-explainer-videos"]
  },
  {
    title: "2D Animation Videos",
    description: "When the idea needs its own world. We create 2D animation and motion graphics for explainers, campaigns, product stories and branded content - built around a visual language that belongs to the brand.",
    image: "/img/production/animation-and-ecommerce.webp",
    href: productionServiceLinks["two-d-animation-videos"]
  },
  {
    title: "E-commerce Photography",
    description: "Show the product. Remove the doubt. We create accurate, consistent product imagery for e-commerce websites and marketplaces - from clean catalogue frames and detail views to lifestyle and conversion-support content.",
    image: "/img/production/animation-and-ecommerce.webp",
    href: productionServiceLinks["ecommerce-photography"]
  }
];

export const productionVideos = [
  {
    id: "AFh_ulQfvVc",
    image: "/img/production/recent-ai-video.webp",
    title: "Parry's Jaggery Powder AI Film",
    alt: "Parry's Jaggery Powder festive modak preparation commercial video"
  },
  {
    id: "1hfWhCjRHKg",
    image: "/img/production/recent-character-animation.webp",
    title: "DOMS 3D Animated AI Film",
    alt: "DOMS A Bigger Brighter You 3D animated boy in illustrated sketchbook world video"
  },
  {
    id: "1QkCTTCuLf0",
    image: "/img/ai-excellence/ai-video-production/3.webp",
    title: "AI Digital Presenter Commercial",
    alt: "AI digital presenter speaking on a studio podcast microphone"
  },
  {
    id: "dKuuCB6bh1U",
    image: "/img/ai-excellence/ai-video-production/4.webp",
    title: "Cinematic Golf Sphere Film",
    alt: "Cinematic glowing golf sphere orbiting in outer space motion production"
  },
  {
    id: "Pn0JBdLc8uw",
    image: "/img/ai-excellence/ai-video-production/2.webp",
    title: "Kesh King Gold Product Film",
    alt: "Kesh King Gold Advanced Hair Growth Serum bottle and box studio product video"
  },
  {
    id: "fwmLCN_31xw",
    image: "/img/ai-excellence/ai-video-production/6.webp",
    title: "Puneri Paltan Season 12 Teaser",
    alt: "Puneri Paltan Season 12 Fixtures Pro Kabaddi players in warrior armour video"
  }
];

export const productionPortfolioSlides = [
  {
    title: "MMF Group",
    image: "/img/photography/mmf-group-thumb.webp",
    description:
      "We executed a multi-location photography and video production project for Manoj Multifoods (MMF Group), a Super Stockist and Integrated Logistics Partner for FMCG and Food Brands.",
    link: "/our-expertise/digital-marketing-services/mmfgroup-corporate-warehouse-videoshoot"
  },
  {
    title: "Rentio Tea",
    image: "/img/photography/rentio-tea-thumb.webp",
    description:
      "Rentio Tea is a name synonymous with purity, tradition, and an uncompromising love for tea. Digital Latte is proud to present this beautifully crafted video that pays homage to the brand's legacy. Here's to a collaboration that's steeped in excellence.",
    link: "/our-expertise/digital-marketing-services/rentio-tea-photography-and-videoshoot"
  },
  {
    title: "Patna Pirates",
    image: "/img/photography/patna-pirates-thumb.webp",
    description:
      "Patna Pirates is one of the most successful kabaddi franchise in Pro Kabaddi League. We conceptualised thematic photoshoot & videography to bring out team's pride and the personality of the athletes.",
    link: "/our-expertise/digital-marketing-services/patna-pirates-photography-and-videoshoot"
  },
  {
    title: "Goldiee Masale",
    image: "/img/photography/goldiee-group-thumb.webp",
    description:
      "A pinch of tradition, a dash of creativity, and a whole lot of passion, this is how Digital Latte captured the magic of Goldiee Masale. Goldiee Masale is more than just spices it's an experience and we're thrilled to be part of its journey!",
    link: "/our-expertise/digital-marketing-services/goldiee-masale-photography-and-videoshoot"
  },
  {
    title: "J. Hampstead",
    image: "/img/photography/j-hampsted-thumb2.webp",
    description:
      "J. Hampstead stands for style, elegance, and craftsmanship. Digital Latte had the privilege of creating this captivating visual story that celebrates the brand's iconic legacy, from rich textures to contemporary designs.",
    link: "/our-expertise/digital-marketing-services/j-hampstead-photography-and-videoshoot"
  }
];

export const productionFaqs = [
  {
    question: "What photography and video production services does a creative agency provide?",
    answer: "A creative production agency can support concept shoots, digital films, product explainers, ecommerce photography, logo reveal videos and animation, along with planning, editing and final adaptations. The exact mix depends on the campaign and where the content will be used. Strong production starts with the communication idea and works backwards into the right format, crew, location, animation or post-production approach."
  },
  {
    question: "What is included in pre-production for a brand shoot or film?",
    answer: "Pre-production can include briefing, concept and script development, storyboards or shot lists, budgets, schedules, casting, location planning, art direction, styling, props, product preparation and technical planning. The depth depends on the scale of the project. Good pre-production reduces uncertainty on shoot day and gives everyone a shared view of the intended final output."
  },
  {
    question: "How long does a typical photo or video production project take?",
    answer: "Timelines vary widely based on concept complexity, approvals, locations, casting, number of deliverables, animation and post-production. A simple product shoot can be relatively quick, while a campaign film may require multiple stages of preparation and review. The production plan should include pre-production, shoot time, editing, feedback and final adaptations rather than focusing only on the day of the shoot."
  },
  {
    question: "What factors affect the cost of professional photography or video production?",
    answer: "Production cost is influenced by concept, crew size, equipment, talent, locations, set design, styling, number of shoot days, travel, licensing, music, animation, editing and the volume of final deliverables. Usage rights can also affect commercial terms. A clear brief helps separate elements that genuinely improve the idea from elements that add cost without increasing communication value."
  },
  {
    question: "Can one shoot be planned for multiple social media and advertising formats?",
    answer: "Yes. Planning for multiple formats before the shoot can make production much more efficient. The team can capture horizontal, vertical and square compositions, alternate hooks, clean product frames, cutdowns and stills while the set, talent and lighting are available. The creative treatment should identify these requirements in advance so adaptations are intentional rather than awkward crops made later."
  },
  {
    question: "When should a brand use traditional production versus AI-powered production?",
    answer: "Traditional production is valuable when authentic people, locations, tactile product detail or real-world performance are central to the idea. AI-powered production can be useful for impossible environments, rapid visual exploration, scalable variations or concepts that are difficult to shoot physically. Many projects can combine both approaches; the best choice depends on the creative objective, accuracy requirements, rights, budget and timeline."
  }
];
