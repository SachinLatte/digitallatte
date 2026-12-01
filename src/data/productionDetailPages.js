import { generativeAiRecentImages } from "./aiDetailImages";

const HERO_IMAGE = "/img/ai-excellence-bg.webp";
const EDITORIAL_IMAGE = "/img/production/concept-shoot/editorial.webp";
const DIRECTION_IMAGE = "/img/ai-excellence/ai-video-production/ai_service_video.webp";

export const productionDetailPages = {
  "concept-shoot": {
    title: "Concept Shoot",
    hero: {
      subtitle: "Turn an idea into a visual world.",
      description: [
        "From campaign imagery and product stories to social-first content, we plan and",
        "produce concept-led shoots built around one clear creative thought."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start a Concept Shoot Project",
      description: "Tell us about your concept shoot requirements and we'll get back to you shortly."
    },
    breadcrumb: "Product Shoot",
    intro: {
      title: "More than a photoshoot.",
      description: "A strong concept shoot does more than make a product look good. It creates a visual language around the campaign - from mood and styling to location, talent, props, lighting and framing - so every asset feels connected to the same idea."
    },
    editorial: {
      lines: [
        [
          "Built for",
          "campaigns"
        ],
        [
          "Planned for",
          "platforms"
        ]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "Concept Shoot production and visual direction",
      items: [
        {
          title: "Campaign key visuals",
          desc: "Hero frames art-directed around a central campaign thought for digital banners, print, and outdoor launches."
        },
        {
          title: "Product and lifestyle shoots",
          desc: "Styled studio and on-location setups that show your product in real, aspirational consumer contexts."
        },
        {
          title: "Social-first photography and video",
          desc: "Vertical and square visual assets framed intentionally for reels, stories, carousels, and social feeds."
        },
        {
          title: "Seasonal and topical content",
          desc: "Festive, tactical, and occasion-led creative shoots planned cleanly around upcoming calendar moments."
        },
        {
          title: "Talent-led brand shoots",
          desc: "Model, founder, and creator-led productions covering casting, wardrobe styling, hair and makeup direction."
        },
        {
          title: "Multi-format asset libraries",
          desc: "Coordinated shot lists that deliver hero stills, motion snippets, and cutdowns from a single shoot day."
        }
      ]
    },
    process: {
      title: "From moodboard to final frame.",
      description: "Every shoot moves through a structured six-stage workflow so creative ambition, production budgets, and platform aspect ratios stay aligned before cameras roll.",
      stages: [
        {
          title: "Brief & objective",
          desc: "Define the role of the shoot."
        },
        {
          title: "Concept & Moodboard",
          desc: "Establish visual direction."
        },
        {
          title: "Pre-production",
          desc: "Plan talent, location, styling, props and shot list."
        },
        {
          title: "Shoot & art direction",
          desc: "Capture hero and supporting assets."
        },
        {
          title: "Retouch & edit",
          desc: "Refine colour, composition and details."
        },
        {
          title: "Adapt & deliver",
          desc: "Prepare assets for social, web, ads and print."
        }
      ]
    },
    direction: {
      title: "One shoot.",
      subtitle: "More useful content.",
      description: "We plan around the complete content requirement before shoot day, so hero imagery, cutdowns, verticals, stills and supporting frames are captured intentionally rather than treated as afterthoughts.",
      image: DIRECTION_IMAGE
    },
    videos: [
      {
        id: "w3VMvkleZwI",
        image: "/img/production/concept-shoot/1.webp",
        title: "AI Voice & Audio Sync"
      },
      {
        id: "Dn_YOj54S9E",
        image: "/img/production/concept-shoot/4.webp",
        title: "AI Audio Scoring"
      },
      {
        id: "o57QX6bj5ls",
        image: "/img/production/concept-shoot/2.webp",
        title: "AI Multilingual Voiceover"
      },
      {
        id: "CrzlGue6Hls",
        image: "/img/production/concept-shoot/3.webp",
        title: "AI Cinematic Sound Design"
      },
      {
        id: "dGr1lpk7pFg",
        image: "/img/production/concept-shoot/5.webp",
        title: "AI Vocal Composition"
      },
      {
        id: "pEx6bTR5X1w",
        image: "/img/production/concept-shoot/6.webp",
        title: "AI Audio Commercial"
      }
    ],
    related: [
      "logo-reveal-videos",
      "digital-films",
      "product-explainer-videos",
      "2d-animation-videos",
      "ecommerce-photography"
    ],
    faqs: [
      {
        question: "What is a concept photoshoot?",
        answer: "A concept photoshoot is built around a defined creative idea rather than simply documenting a product or person. The team develops a visual narrative, mood, setting, styling, props, lighting and compositions that express the campaign or brand message. Concept shoots are useful when a brand needs distinctive imagery for advertising, social media, launches or seasonal communication."
      },
      {
        question: "What is included in a brand concept shoot?",
        answer: "A concept shoot can include creative development, moodboards, shot planning, location or set selection, casting, styling, art direction, props, lighting, photography or videography and post-production. The exact scope depends on the idea and deliverables. Planning should also identify every required format so the same production can generate a useful content library."
      },
      {
        question: "How do you plan a product or campaign shoot?",
        answer: "Planning begins with the campaign objective, audience and required deliverables, then develops the visual concept and practical production plan. The team defines products, talent, scenes, shot lists, props, locations, styling, lighting and format requirements before the shoot. This makes it easier to balance creative ambition with the available time and budget."
      },
      {
        question: "Can a single concept shoot create content for multiple platforms?",
        answer: "Yes. A well-planned shoot can produce hero images, social posts, reels, stories, website banners, paid ads, ecommerce support assets and behind-the-scenes content from the same production. The key is to plan framing, orientation and shot variety before shooting. Capturing adaptable material intentionally is more effective than trying to repurpose one hero frame for every platform."
      },
      {
        question: "What is the difference between a concept shoot and ecommerce photography?",
        answer: "A concept shoot focuses on storytelling, mood and campaign differentiation, while ecommerce photography prioritises clear and accurate product representation for shopping environments. Concept imagery may use models, sets, props and dramatic lighting; ecommerce images often follow cleaner and more consistent specifications. Many brands need both because they serve different stages of the customer journey."
      },
      {
        question: "How should brands evaluate the success of a concept shoot?",
        answer: "Success should be judged against how well the final assets deliver the intended campaign idea and how effectively they work across the planned channels. Practical measures can include content usability, engagement, ad performance, brand consistency and whether the shoot generated enough high-quality variations for the campaign period. Production efficiency matters, but the creative should still feel distinctive."
      }
    ]
  },
  "ecommerce-photography": {
    title: "Ecommerce Photography",
    hero: {
      subtitle: "Show the product. Remove the doubt.",
      description: [
        "We create accurate, consistent product imagery for ecommerce websites and marketplaces - from clean",
        "catalogue frames and detail views to lifestyle and conversion-support content."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start an Ecommerce Photography Project",
      description: "Tell us about your ecommerce photography requirements and we'll get back to you shortly."
    },
    intro: {
      title: "Every image should answer a shopper question.",
      description: "Online shoppers cannot hold the product. Photography needs to communicate shape, finish, scale, features and context clearly enough to reduce uncertainty and support the buying decision."
    },
    editorial: {
      lines: [
        ["Built for product pages and", "marketplaces.", ""]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "Ecommerce product photography and catalogue image production",
      items: [
        { title: "White-background catalogue photography", desc: "Crisp, evenly lit packshots meeting strict marketplace upload specifications for Amazon, Flipkart, and brand stores." },
        { title: "Multi-angle product images", desc: "Front, back, side, top, and packaging views that let online shoppers inspect every side of the SKU." },
        { title: "Detail and macro shots", desc: "Close-up frames highlighting fabric weave, surface finishes, ingredient textures, controls, and build quality." },
        { title: "Scale and feature imagery", desc: "In-hand and dimension-callout visuals that clarify size, capacity, compatibility, and key product specifications." },
        { title: "Lifestyle photography", desc: "Context-rich scenes showing the product in real-world use so shoppers can picture ownership immediately." },
        { title: "Large-catalogue image systems", desc: "Standardised lighting rigs, naming conventions, and retouching presets built for multi-SKU seasonal rollouts." }
      ]
    },
    process: {
      title: "Consistency at catalogue scale.",
      description: "We follow a repeatable six-step studio pipeline built around marketplace specs so large SKU batches stay uniform, sharp, and conversion-ready.",
      stages: [
        { title: "Product & platform review", desc: "Review products and marketplace specifications." },
        { title: "Shot list & visual standard", desc: "Build the shot list and visual standard." },
        { title: "Product & set preparation", desc: "Prepare products, lighting and backgrounds." },
        { title: "Photography", desc: "Shoot hero, angle and detail frames." },
        { title: "Retouching", desc: "Retouch while protecting product accuracy." },
        { title: "File preparation & delivery", desc: "Name, size and deliver files for the required platforms." }
      ]
    },
    direction: {
      title: "Accuracy first. Style where it helps.",
      description: "Catalogue imagery must represent the product faithfully. We keep colour, proportions and pack details accurate, then introduce lifestyle or creative context where it adds useful information or brand value.",
      image: DIRECTION_IMAGE
    },
    images: generativeAiRecentImages,
    related: [
      "logo-reveal-videos",
      "digital-films",
      "product-explainer-videos",
      "2d-animation-videos",
      "concept-shoot"
    ],
    faqs: [
      {
        question: "What is ecommerce product photography?",
        answer: "Ecommerce product photography creates clear, accurate images that help shoppers evaluate products online. It can include clean catalogue shots, multiple angles, detail views, scale references and lifestyle imagery depending on the platform and category. Consistency across a product range is important because shoppers often compare several items within the same listing or catalogue."
      },
      {
        question: "What images do ecommerce marketplaces usually require?",
        answer: "Requirements differ by marketplace and category, but common needs include a clear primary image, alternate angles, detail views and supporting images that explain size, features or use. Background, file size and image-dimension rules can also apply. Brands should check the current specifications of each marketplace rather than assuming one image set will be accepted everywhere."
      },
      {
        question: "How can product photography improve ecommerce conversion?",
        answer: "Strong product photography reduces uncertainty by showing the product clearly, accurately and from the angles customers need before purchasing. Detail shots, scale cues and relevant lifestyle imagery can answer visual questions that text alone cannot. Photography works best when it complements clear product information, reviews, pricing and a low-friction shopping experience."
      },
      {
        question: "What is the difference between catalogue photography and lifestyle photography?",
        answer: "Catalogue photography prioritises accurate, consistent product representation, often on simple backgrounds and from standardised angles. Lifestyle photography places the product in a context that demonstrates use, aspiration or scale. Ecommerce brands often need both: catalogue images help comparison, while lifestyle images help customers imagine the product in real life."
      },
      {
        question: "How should ecommerce photography be planned for a large product catalogue?",
        answer: "Large catalogues benefit from a repeatable production system covering lighting, angles, backgrounds, naming, retouching and file delivery. Products should be grouped logically so the shoot can move efficiently without sacrificing consistency. A clear shot list and marketplace specification sheet also reduce rework when assets need to be uploaded at scale."
      },
      {
        question: "Can ecommerce photography be combined with AI product visualisation?",
        answer: "Yes. Accurate product photography can provide the foundation for AI-assisted lifestyle or campaign environments, while conventional ecommerce images continue to serve marketplace and catalogue needs. The two approaches should be used according to the accuracy requirements of each placement. AI visualisation is most useful when it expands context without compromising the product itself."
      }
    ]
  },
  "logo-reveal-videos": {
    title: "Logo Reveal Videos",
    hero: {
      subtitle: "Give your logo a moment.",
      description: [
        "We turn static brand identities into motion through custom logo reveals, animated stings",
        "and branded transitions designed for digital films, social, events and presentations."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start a Logo Reveal Videos Project",
      description: "Tell us about your logo reveal video requirements and we'll get back to you shortly."
    },
    intro: {
      title: "Motion can become part of the identity.",
      description: "A logo reveal should not feel like an effect pasted onto a logo. Pace, movement, typography, sound and transitions should reflect the personality of the brand and create a recognisable motion signature."
    },
    editorial: {
      lines: [
        ["Motion built around the", "brand", "."]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "Custom logo reveal motion design and animated brand stings",
      items: [
        { title: "Logo reveal films", desc: "Bespoke hero animations that introduce your brand mark with purposeful pacing, texture, and storytelling." },
        { title: "Animated logo stings", desc: "Punchy two-to-five-second idents crafted to hook viewers at the opening or closing of digital content." },
        { title: "Intro and outro sequences", desc: "Consistent branded bumpers for YouTube channels, podcasts, webinars, and recurring video series." },
        { title: "Transparent logo overlays", desc: "Alpha-channel motion exports ready to drop cleanly onto live-action footage, reels, and event screens." },
        { title: "Event screen animations", desc: "High-resolution widescreen and LED-wall reveals engineered to hold impact across large stage venues." },
        { title: "Social and video brand idents", desc: "Vertical and square motion signatures designed to reinforce brand recall even in sound-off feeds." }
      ]
    },
    process: {
      title: "From identity to motion.",
      description: "We deconstruct your brand geometry, typography, and tone before keyframing so the final animation feels native to your visual identity.",
      stages: [
        { title: "Study the identity", desc: "Understand geometry, meaning and brand tone." },
        { title: "Motion concept", desc: "Define how the logo should enter, transform or resolve." },
        { title: "Style frames", desc: "Establish colour, effects and timing." },
        { title: "Animation", desc: "Build the sequence." },
        { title: "Sound design", desc: "Add a sonic cue where relevant." },
        { title: "Versions", desc: "Deliver formats for social, films, events and presentations." }
      ]
    },
    direction: {
      title: "Not a template.",
      subtitle: "A motion signature.",
      description: "The strongest logo reveals feel inevitable for the brand. We build movement around the identity rather than selecting a generic animation and dropping the logo into it.",
      image: DIRECTION_IMAGE
    },
    related: [
      "digital-films",
      "product-explainer-videos",
      "2d-animation-videos",
      "ecommerce-photography",
      "concept-shoot"
    ],
    faqs: [
      {
        question: "What is a logo reveal video?",
        answer: "A logo reveal video is a short animation that introduces or resolves into a brand's logo using motion, sound and visual effects. It can be used as an opening, closing or transition device in brand films, social videos, presentations, events and launch content. The animation should reflect the brand's personality rather than using a generic effect."
      },
      {
        question: "Where can logo reveal animations be used?",
        answer: "Logo reveals can appear in brand films, reels, YouTube videos, event screens, product launches, presentations, digital ads and other motion content. Different placements may need different durations and aspect ratios. A flexible master animation can often be adapted into short stings, transparent overlays or platform-specific versions."
      },
      {
        question: "How long should a logo reveal video be?",
        answer: "Most logo reveals are intentionally short because their role is to identify the brand without delaying the main content. The ideal duration depends on the context: a quick social sting may be only a few seconds, while an event or launch sequence can be more cinematic. The motion should feel purposeful and end with enough time for the logo to be recognised."
      },
      {
        question: "What makes a logo animation feel on-brand?",
        answer: "The motion language should connect with the brand's visual identity, tone and positioning. Typography, shapes, colour, pace, sound and transitions can all reinforce personality. A playful consumer brand may use energetic movement, while a premium or corporate brand may require more restraint. The logo should remain legible and recognisable throughout the animation."
      },
      {
        question: "Can an existing logo be converted into a logo reveal?",
        answer: "Yes, an existing logo can usually be animated without redesigning the identity. The creative team studies how the logo is constructed and develops motion that feels natural to its geometry and brand meaning. Source vector files are preferable because they provide greater control over individual elements and clean scaling."
      },
      {
        question: "Does a logo reveal need sound design?",
        answer: "Sound is not always essential, but it can add impact and make the motion feel more complete when the placement includes audio. A short sonic cue, transition or branded sound can reinforce timing and recall. The animation should also work in silent environments, particularly on social platforms where viewers may initially watch without sound."
      }
    ]
  },
  "digital-films": {
    title: "Digital Films",
    hero: {
      subtitle: "Stories built for the screen people actually watch.",
      description: [
        "From brand films and campaign stories to social-first videos, we create digital films designed",
        "around the idea, audience and platform - not a fixed broadcast format."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start a Digital Films Project",
      description: "Tell us about your digital film requirements and we'll get back to you shortly."
    },
    intro: {
      title: "One story. Many screens.",
      description: "Digital gives a film more freedom in length, format and distribution. We develop the master idea with the complete content ecosystem in mind, so the same production can create a hero film, cutdowns, vertical edits and platform-specific versions."
    },
    editorial: {
      lines: [
        ["Film for", "brands", ", campaigns and products."]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "Digital brand film production and post-production studio",
      items: [
        { title: "Brand films", desc: "Long-form and flagship stories that articulate your brand purpose, heritage, and point of view." },
        { title: "Campaign films", desc: "Launch and seasonal digital commercials built to anchor integrated marketing rollouts across channels." },
        { title: "Social-first films", desc: "Thumb-stopping vertical and short-form narratives structured around fast three-second hooks and pacing." },
        { title: "Founder and corporate stories", desc: "Authentic leadership, culture, and behind-the-scenes films that build credibility with customers and partners." },
        { title: "Product films", desc: "Cinematic product showcases combining macro lighting, motion control, and lifestyle demonstration." },
        { title: "Digital commercials and cutdowns", desc: "Modular edits delivered in 6s, 15s, 30s, and multi-ratio versions optimised for paid performance placements." }
      ]
    },
    process: {
      title: "From script to screen.",
      description: "Our end-to-end film pipeline connects audience insight, storyboarding, direction, and multi-format post-production in one unified workflow.",
      stages: [
        { title: "Discover", desc: "Clarify objective and audience." },
        { title: "Concept & script", desc: "Develop the central story." },
        { title: "Pre-production", desc: "Storyboard, cast, locations, crew and schedule." },
        { title: "Production", desc: "Direct and capture the film." },
        { title: "Post-production", desc: "Edit, grade, motion, music and sound." },
        { title: "Adapt", desc: "Create platform, duration and language versions." }
      ]
    },
    direction: {
      title: "Digital-first from the first frame.",
      description: "We plan hooks, aspect ratios, cutdowns and usage before production, helping the master film retain its idea when it travels from a website or YouTube to reels, ads and short-form placements.",
      image: DIRECTION_IMAGE
    },
    related: [
      "logo-reveal-videos",
      "product-explainer-videos",
      "2d-animation-videos",
      "ecommerce-photography",
      "concept-shoot"
    ],
    faqs: [
      {
        question: "What is a digital brand film?",
        answer: "A digital brand film is video content created primarily for online audiences and platforms to communicate a brand story, campaign idea, product or point of view. It can range from a short social-first film to a longer narrative piece. Digital films are often designed with multiple cutdowns and placements in mind rather than as one fixed television format."
      },
      {
        question: "How is a digital film different from a TV commercial?",
        answer: "A TV commercial is typically produced around fixed broadcast durations and media requirements, while digital films can use more flexible lengths, formats and storytelling structures. Digital distribution also allows content to be targeted, tested, cut down and adapted across platforms. The creative standard can be equally high; the main difference is how the audience encounters and interacts with the content."
      },
      {
        question: "What goes into producing a brand film?",
        answer: "A brand film can involve strategy, concept development, scriptwriting, storyboards, casting, location or set planning, production, direction, cinematography, editing, colour, motion graphics, music and sound design. The exact process depends on the idea. Strong films align every production decision with one clear communication objective instead of adding visual complexity for its own sake."
      },
      {
        question: "How long should a digital film be?",
        answer: "There is no universal ideal length. A film should be long enough to land the idea and short enough to respect the audience and platform. Social placements may need concise hooks and cutdowns, while a brand story on a website or YouTube can support a longer narrative. It is often useful to create a master film and several shorter edits from the same production."
      },
      {
        question: "Can a digital film be adapted for social media and paid advertising?",
        answer: "Yes. Adaptation should be planned before production so important scenes, text and product moments work in vertical, square and horizontal formats. A campaign can also create shorter hooks, six- or ten-second cutdowns and platform-specific openings. Designing these variations early helps preserve the idea instead of forcing a single widescreen film into every placement."
      },
      {
        question: "How do you measure the performance of a digital film?",
        answer: "Measurement depends on where the film appears and what it is expected to achieve. Useful signals can include reach, completed views, watch time, engagement, click-throughs, brand search, leads or conversions. Creative diagnostics such as retention by second can also reveal where attention drops. The film should be evaluated as part of the campaign objective, not only by total views."
      }
    ]
  },
  "product-explainer-videos": {
    title: "Product Explainer Videos",
    hero: {
      subtitle: "Make the product easier to understand.",
      description: [
        "We turn features, workflows and benefits into clear visual stories using live action,",
        "product footage, animation, screen capture, motion graphics and voiceover."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start a Product Explainer Video Project",
      description: "Tell us about your product explainer video requirements and we'll get back to you shortly."
    },
    intro: {
      title: "Clarity is the creative challenge.",
      description: "A good explainer does not try to say everything. It identifies what the audience needs to understand first, shows why it matters and then guides them through the product or service without unnecessary complexity."
    },
    editorial: {
      lines: [
        ["Explain. Demonstrate.", "Convert.", ""]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "Product explainer video scripting, motion graphics, and production",
      items: [
        { title: "Product demos", desc: "Guided demonstrations showing physical or digital products solving real customer pain points step by step." },
        { title: "Service explainers", desc: "Clear conceptual storytelling that makes intangible service offerings easy to grasp and evaluate." },
        { title: "SaaS and platform walkthroughs", desc: "Motion-enhanced UI captures that spotlight key workflows, dashboards, and time-saving product features." },
        { title: "Feature videos", desc: "Short, focused clips unpacking individual capabilities for product pages, social launches, and sales decks." },
        { title: "Onboarding videos", desc: "Welcoming instructional videos that help new customers or teams get started quickly with fewer support tickets." },
        { title: "Sales and website explainers", desc: "Conversion-focused overview films tailored for landing pages, marketplace listings, and B2B pitch decks." }
      ]
    },
    process: {
      title: "From complex to clear.",
      description: "We distil product complexity into a clear script and choose between live action, UI motion, or hybrid animation before entering production.",
      stages: [
        { title: "Audience question", desc: "Define the audience question." },
        { title: "Information hierarchy", desc: "Build the information hierarchy." },
        { title: "Story & script", desc: "Script the story around benefits and actions." },
        { title: "Visual format", desc: "Choose the right visual format - live action, animation, screen or hybrid." },
        { title: "Production & edit", desc: "Produce, edit and add voice or sound." },
        { title: "Versions", desc: "Create cutdowns, subtitles and language versions." }
      ]
    },
    direction: {
      title: "We simplify before we animate.",
      description: "The value of an explainer is not visual complexity. We first reduce the message to what the audience truly needs, then choose the production style that communicates it most clearly.",
      image: DIRECTION_IMAGE
    },
    related: [
      "logo-reveal-videos",
      "digital-films",
      "2d-animation-videos",
      "ecommerce-photography",
      "concept-shoot"
    ],
    faqs: [
      {
        question: "What is a product explainer video?",
        answer: "A product explainer video demonstrates what a product or service does, who it is for and why it is useful in a clear visual format. It can combine live action, product footage, motion graphics, animation, screen recordings or voiceover. The best explainers simplify decisions for the audience rather than trying to communicate every feature at once."
      },
      {
        question: "How long should a product explainer video be?",
        answer: "The ideal length depends on complexity and placement. A social or ad explainer may need to communicate the core benefit in seconds, while a website or sales video can take longer to demonstrate workflows or features. The script should prioritise the audience's main question first and move secondary detail into supporting assets where possible."
      },
      {
        question: "Live action or animation: which is better for an explainer video?",
        answer: "Live action is useful when real people, physical products or authentic demonstrations are important. Animation can make abstract services, processes, software or data easier to explain. Hybrid videos can combine both. The choice should be driven by what the audience needs to understand, the available assets and the desired brand tone."
      },
      {
        question: "What should a product explainer video include?",
        answer: "A strong explainer typically establishes the problem or context, introduces the product, demonstrates the most important benefits or steps and ends with a clear next action. Supporting elements can include feature callouts, proof points, interface demonstrations and voiceover. The script should focus on customer value rather than simply reading a list of specifications."
      },
      {
        question: "Can product explainer videos be created in multiple languages?",
        answer: "Yes. Explainers can be localised through translated on-screen text, subtitles, voiceovers or market-specific edits. Localisation should consider timing, pronunciation and cultural context rather than replacing words mechanically. Planning clean text areas and editable graphics during production makes future language versions easier to create."
      },
      {
        question: "Where can product explainer videos be used?",
        answer: "Explainer videos can support websites, product pages, sales presentations, onboarding, paid advertising, social media, events and customer support. Different placements may need different edits. A master explainer can often be broken into shorter feature clips or FAQ-style videos, extending the value of the original production."
      }
    ]
  },
  "2d-animation-videos": {
    title: "2D Animation Videos",
    hero: {
      subtitle: "When the idea needs its own world.",
      description: [
        "We create 2D animation and motion graphics for explainers, campaigns, product stories and",
        "branded content - built around a visual language that belongs to the brand."
      ],
      image: HERO_IMAGE
    },
    project: {
      title: "Start a 2D Animation Video Project",
      description: "Tell us about your 2D animation video requirements and we'll get back to you shortly."
    },
    intro: {
      title: "Some stories are easier to draw than shoot.",
      description: "Animation can simplify abstract ideas, visualise processes and create worlds that are difficult to capture in live action. The strongest work begins with a clear script and art direction before anything starts moving."
    },
    editorial: {
      lines: [
        ["Illustrated stories in", "motion.", ""]
      ],
      image: EDITORIAL_IMAGE,
      imageAlt: "2D animation and custom brand illustration in motion",
      items: [
        { title: "2D explainers", desc: "Custom-illustrated stories that break down complex concepts, workflows, and propositions cleanly." },
        { title: "Motion graphics", desc: "Kinetic typography, data visualisation, and branded graphic systems engineered for clarity and pace." },
        { title: "Character animation", desc: "Expressive original characters and brand mascots animated to build warmth and narrative continuity." },
        { title: "Product and service animations", desc: "Stylised visual sequences highlighting benefits that are difficult or costly to capture on camera." },
        { title: "Social media animations", desc: "Looping stories, carousels, and animated campaign assets designed for thumb-stopping social engagement." },
        { title: "Internal and corporate communication", desc: "Accessible training, policy, and culture animations built for effortless comprehension across teams." }
      ]
    },
    process: {
      title: "From storyboard to motion.",
      description: "We lock scripts, storyboards, and illustrated style frames upfront so every character, icon, and transition animates seamlessly on brand.",
      stages: [
        { title: "Brief & script", desc: "Define the message and pace." },
        { title: "Storyboard", desc: "Map the narrative scene by scene." },
        { title: "Style frames", desc: "Approve illustration, colour and typography." },
        { title: "Asset creation", desc: "Build characters, icons and environments." },
        { title: "Animation & sound", desc: "Create movement, voice, music and effects." },
        { title: "Adapt", desc: "Deliver formats, cutdowns and language versions." }
      ]
    },
    direction: {
      title: "Design the system before the movement.",
      description: "By defining the visual language first, the animation stays consistent with the brand and can be extended into future films, social assets and motion templates.",
      image: DIRECTION_IMAGE
    },
    related: [
      "logo-reveal-videos",
      "digital-films",
      "product-explainer-videos",
      "ecommerce-photography",
      "concept-shoot"
    ],
    faqs: [
      {
        question: "What is 2D animation?",
        answer: "2D animation creates movement using illustrated or graphic elements in a two-dimensional visual space. It can range from simple motion graphics to fully illustrated character animation. For brands, 2D animation is useful when a concept, process or service is easier to communicate through designed visuals than through live-action footage."
      },
      {
        question: "When should a brand use a 2D animated video?",
        answer: "2D animation works well for explainers, abstract services, educational content, product features, social campaigns, internal communication and stories that need a distinctive illustration style. It is especially useful when filming the subject would be difficult or when the brand wants a controlled visual world that can be adapted across many assets."
      },
      {
        question: "What is the process for creating a 2D animation video?",
        answer: "The process usually includes briefing, concept and script development, storyboard, visual-style exploration, illustration or asset creation, animation, voiceover, music, sound design and final editing. Approving the storyboard and style frames before full animation is important because changes become more time-consuming once movement has been built."
      },
      {
        question: "How long should a 2D animation video be?",
        answer: "Length should follow the communication objective and platform. Short social animations may work in a few seconds, while explainers can require more time to build understanding. The script should prioritise one clear message and keep scenes purposeful. Longer information can often be split into a series rather than forced into one dense video."
      },
      {
        question: "Can 2D animation follow an existing brand identity?",
        answer: "Yes. Illustration style, colour, typography, iconography, transitions and character design can all be developed within an existing brand system. This helps animated content feel like part of the wider brand rather than a separate visual language. A defined motion toolkit can also make future videos faster and more consistent to produce."
      },
      {
        question: "Can animated videos be adapted into multiple formats and languages?",
        answer: "Yes. If the animation is planned with editable text, separated voiceover and flexible compositions, it can be adapted for different aspect ratios, durations and languages. Localisation should account for text expansion and voice timing. Building the master files cleanly makes future social cutdowns and regional versions significantly easier."
      }
    ]
  },
};

export const relatedProductionServices = {
  "concept-shoot": {
    title: "Concept Photoshoot",
    image: "/img/production/concept-photoshoot.webp"
  },
  "logo-reveal-videos": {
    title: "Logo Reveal Videos",
    image: "/img/production/concept-shoot/logo-reveal.webp"
  },
  "digital-films": {
    title: "Digital Films",
    image: "/img/ai-excellence/ai-character-development/character-development.webp"
  },
  "product-explainer-videos": {
    title: "Product Explainer Videos",
    image: "/img/ai-excellence/ai-product-visualization/product-visualilzation.webp"
  },
  "2d-animation-videos": {
    title: "2D Animation Video",
    image: "/img/ai-excellence/ai-audio-production/audio-production.webp"
  },
  "ecommerce-photography": {
    title: "Ecommerce Photography",
    image: "/img/ai-excellence/ai-audio-production/audio-production.webp"
  }
};
