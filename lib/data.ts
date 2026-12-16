import ecommerceBody from "@/content/blog/ecommerce-conversion-optimization";
import cloudBody from "@/content/blog/cloud-migration-checklist";
import securityBody from "@/content/blog/cybersecurity-basics-small-business";
import seoBody from "@/content/blog/seo-for-sri-lankan-businesses";
import choosingBody from "@/content/blog/choosing-a-web-development-company";
// ============================================
// SERVICES DATA
// ============================================

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  icon: string;
  category: "digital" | "infrastructure" | "security" | "managed";
  features: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  relatedServices: string[];
  isFeatured?: boolean;
  // Optional extended properties for service detail pages
  problems?: string[];
  process?: { title: string; description: string }[];
  deliverables?: string[];
}

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Dev",
    description:
      "Custom websites and web applications built with modern frameworks. Fast, accessible, and optimized for conversions.",
    excerpt:
      "High-performance websites built with Next.js, React, and modern frameworks.",
    icon: "Globe",
    category: "digital",
    isFeatured: true,
    features: [
      "Custom design and development",
      "Responsive mobile-first approach",
      "SEO optimization built-in",
      "Performance optimization",
      "CMS integration",
      "E-commerce capabilities",
    ],
    benefits: [
      "Increased online visibility",
      "Better user engagement",
      "Higher conversion rates",
      "Reduced bounce rates",
    ],
    faqs: [
      {
        question: "How long does a website project take?",
        answer:
          "Standard websites: 4-8 weeks. Complex web apps: 3-6 months. Timeline depends on scope and features.",
      },
      {
        question: "What technologies do you use?",
        answer:
          "We primarily use Next.js, React, TypeScript, and Tailwind CSS for modern, performant websites.",
      },
      {
        question: "Do you provide hosting?",
        answer:
          "Yes, we offer managed hosting on Vercel, AWS, or your preferred platform with ongoing maintenance.",
      },
    ],
    relatedServices: ["mobile-apps", "e-commerce", "ui-ux-design"],
    problems: [
      "Slow loading times affecting conversion rates",
      "Poor mobile responsiveness losing users",
      "Low search engine visibility",
      "Complex content management",
      "Security vulnerabilities",
    ],
    process: [
      {
        title: "Discovery",
        description:
          "We analyze your requirements, target audience, and competitors.",
      },
      {
        title: "Design",
        description:
          "Creating wireframes and high-fidelity mockups for your approval.",
      },
      {
        title: "Development",
        description:
          "Building your solution using modern, scalable technologies.",
      },
      {
        title: "Testing",
        description:
          "Rigorous testing for performance, security, and compatibility.",
      },
      {
        title: "Launch",
        description: "Smooth deployment and post-launch verification.",
      },
    ],
    deliverables: [
      "Custom responsive website",
      "CMS integration (Sanity/Strapi)",
      "SEO setup & optimization",
      "Analytics dashboard",
      "30 days post-launch support",
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications for iOS and Android. Engaging user experiences that drive results.",
    excerpt:
      "iOS and Android apps built with React Native and native technologies.",
    icon: "Smartphone",
    category: "digital",
    features: [
      "iOS and Android development",
      "Cross-platform with React Native",
      "Native performance",
      "Offline capabilities",
      "Push notifications",
      "App Store optimization",
    ],
    benefits: [
      "Reach mobile users",
      "Improved customer engagement",
      "Brand presence on app stores",
      "Direct communication channel",
    ],
    faqs: [
      {
        question: "Should I build native or cross-platform?",
        answer:
          "Cross-platform (React Native) is cost-effective for most apps. Native is better for performance-critical or hardware-intensive apps.",
      },
      {
        question: "How much does an app cost?",
        answer:
          "It depends on the screens, features and integrations. We give a fixed written quote after a short discovery call, before any work starts.",
      },
    ],
    relatedServices: ["web-development", "ui-ux-design", "cloud-solutions"],
  },
  {
    slug: "e-commerce",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce",
    description:
      "Complete online store solutions with payment processing, inventory management, and optimized checkout flows.",
    excerpt:
      "Shopify, WooCommerce, and custom e-commerce solutions that convert.",
    icon: "ShoppingCart",
    category: "digital",
    isFeatured: true,
    features: [
      "Custom storefront design",
      "Payment gateway integration",
      "Inventory management",
      "Order processing automation",
      "Multi-currency support",
      "Analytics and reporting",
    ],
    benefits: [
      "Sell around the clock",
      "Expanded market reach",
      "Reduced operational costs",
      "Data-driven insights",
    ],
    faqs: [
      {
        question: "Which e-commerce platform is best?",
        answer:
          "Shopify for simplicity, WooCommerce for WordPress sites, custom solutions for unique requirements.",
      },
      {
        question: "Can you migrate my existing store?",
        answer:
          "Yes, we handle full migrations including products, customers, and order history with minimal downtime.",
      },
    ],
    relatedServices: [
      "web-development",
      "digital-marketing",
      "cloud-solutions",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    shortTitle: "Marketing",
    description:
      "Data-driven marketing strategies including SEO, paid advertising, and content marketing to grow your online presence.",
    excerpt:
      "SEO, PPC, and content marketing strategies that drive measurable growth.",
    icon: "TrendingUp",
    category: "digital",
    features: [
      "Search engine optimization",
      "Google Ads management",
      "Social media marketing",
      "Content strategy",
      "Email marketing",
      "Conversion optimization",
    ],
    benefits: [
      "Increased organic traffic",
      "Higher search rankings",
      "Better ROI on ad spend",
      "Measurable results",
    ],
    faqs: [
      {
        question: "When will I see SEO results?",
        answer:
          "Initial improvements in 2-3 months; significant gains typically take 6-12 months of consistent effort.",
      },
      {
        question: "Do you guarantee rankings?",
        answer:
          "We don't guarantee specific rankings (no one legitimately can), but we guarantee transparent effort and measurable progress.",
      },
    ],
    relatedServices: ["web-development", "e-commerce", "ui-ux-design"],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "Design",
    description:
      "User-centered design that balances aesthetics with usability. Research-backed interfaces that users love.",
    excerpt:
      "Research-driven design that creates intuitive, engaging user experiences.",
    icon: "Palette",
    category: "digital",
    features: [
      "User research and testing",
      "Wireframing and prototyping",
      "Visual design systems",
      "Interaction design",
      "Accessibility compliance",
      "Design system creation",
    ],
    benefits: [
      "Improved user satisfaction",
      "Reduced development costs",
      "Higher conversion rates",
      "Consistent brand experience",
    ],
    faqs: [
      {
        question: "What's included in UI/UX design?",
        answer:
          "Research, wireframes, visual designs, prototypes, and a handoff-ready design system for developers.",
      },
    ],
    relatedServices: ["web-development", "mobile-apps", "e-commerce"],
  },
  {
    slug: "cloud-solutions",
    title: "Cloud Solutions",
    shortTitle: "Cloud",
    description:
      "Scalable cloud infrastructure on AWS, Google Cloud, or Azure. Migration, optimization, and managed services.",
    excerpt:
      "AWS, Google Cloud, and Azure solutions for scalable, reliable infrastructure.",
    icon: "Cloud",
    category: "infrastructure",
    features: [
      "Cloud architecture design",
      "Migration planning and execution",
      "Cost optimization",
      "Auto-scaling configuration",
      "Disaster recovery",
      "Uptime and cost monitoring",
    ],
    benefits: [
      "Reduced infrastructure costs",
      "Improved reliability",
      "Automatic scaling",
      "Global reach",
    ],
    faqs: [
      {
        question: "Which cloud provider is best?",
        answer:
          "AWS for breadth of services, Google Cloud for data/ML, Azure for Microsoft ecosystem integration.",
      },
    ],
    relatedServices: ["network-infrastructure", "cybersecurity", "managed-it"],
  },
  {
    slug: "network-infrastructure",
    title: "Network Infrastructure",
    shortTitle: "Networks",
    description:
      "Enterprise networking solutions including design, implementation, and ongoing management for reliable connectivity.",
    excerpt: "Enterprise networking design, implementation, and management.",
    icon: "Network",
    category: "infrastructure",
    features: [
      "Network architecture design",
      "Hardware procurement",
      "Wireless solutions",
      "VPN and remote access",
      "Network monitoring",
      "Performance optimization",
    ],
    benefits: [
      "Reliable connectivity",
      "Improved security",
      "Better performance",
      "Reduced downtime",
    ],
    faqs: [
      {
        question: "Do you support existing infrastructure?",
        answer:
          "Yes, we work with existing equipment and can recommend upgrades where beneficial.",
      },
    ],
    relatedServices: ["cloud-solutions", "cybersecurity", "managed-it"],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Security",
    description:
      "Comprehensive security solutions including assessments, implementation, and ongoing monitoring to protect your business.",
    excerpt: "Security assessments, hardening and ongoing monitoring.",
    icon: "Shield",
    category: "security",
    features: [
      "Security assessments",
      "Penetration testing",
      "Compliance consulting",
      "Incident response",
      "Security awareness training",
      "Security monitoring and alerts",
    ],
    benefits: [
      "Reduced risk",
      "Regulatory compliance",
      "Customer trust",
      "Business continuity",
    ],
    faqs: [
      {
        question: "How often should we do security assessments?",
        answer:
          "Annual comprehensive assessments minimum, with quarterly vulnerability scans and continuous monitoring.",
      },
    ],
    relatedServices: [
      "cloud-solutions",
      "managed-it",
      "network-infrastructure",
    ],
  },
  {
    slug: "managed-it",
    title: "Managed IT Services",
    shortTitle: "Managed IT",
    description:
      "Proactive IT management and support. Focus on your business while we handle your technology infrastructure.",
    excerpt:
      "Proactive IT management, monitoring, and support for your business.",
    icon: "Settings",
    category: "managed",
    features: [
      "Monitoring and alerting",
      "Help desk support",
      "Patch management",
      "Backup and recovery",
      "Vendor management",
      "Strategic IT consulting",
    ],
    benefits: [
      "Predictable IT costs",
      "Reduced downtime",
      "Access to expertise",
      "Focus on core business",
    ],
    faqs: [
      {
        question: "What's the difference from break-fix support?",
        answer:
          "Managed IT is proactive—we prevent issues before they happen. Break-fix is reactive—you call when something breaks.",
      },
    ],
    relatedServices: [
      "cloud-solutions",
      "cybersecurity",
      "network-infrastructure",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(
  category: Service["category"],
): Service[] {
  return services.filter((s) => s.category === category);
}

export function getFeaturedServices(): Service[] {
  return services.filter((s) => s.isFeatured);
}

export function getRelatedServices(slugs: string[]): Service[] {
  return services.filter((s) => slugs.includes(s.slug));
}

// ============================================
// BLOG DATA
// ============================================

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  /** Meta description for search results; falls back to the excerpt. */
  description?: string;
  featured?: boolean;
}

function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

// Posts are credited to the company, not to individual staff.
const EVISION_AUTHOR = {
  name: "Evision IT",
  avatar: "/logo/square/logo_dark.png",
  role: "Evision IT (PVT) Ltd., Nugegoda",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ecommerce-conversion-optimization",
    title: "Ecommerce Conversion Optimization: A Small Store Checklist",
    excerpt: "A step-by-step checklist for finding where shoppers give up on your online store and fixing it.",
    description: "A practical checklist to turn more visitors into orders: product pages, shorter checkout, local payment and delivery options, page speed and trust signals.",
    content: ecommerceBody,
    image: "/og-image.png",
    category: "E-commerce",
    tags: ["conversion rate", "checkout", "product pages", "page speed", "online store"],
    author: EVISION_AUTHOR,
    publishedAt: "2026-12-16",
    readingTime: readingMinutes(ecommerceBody),
    featured: true,
  },
  {
    slug: "cloud-migration-checklist",
    title: "Cloud Migration Checklist for Small Businesses",
    excerpt: "A plain checklist for moving a small business to the cloud without surprise bills or lost data.",
    description: "What to inventory, which systems to move or keep, costs to watch, backups and a phased cutover plan for a small business moving to the cloud.",
    content: cloudBody,
    image: "/og-image.png",
    category: "Cloud",
    tags: ["cloud migration", "backups", "cloud costs", "small business IT", "data protection"],
    author: EVISION_AUTHOR,
    publishedAt: "2026-12-16",
    readingTime: readingMinutes(cloudBody),
  },
  {
    slug: "cybersecurity-basics-small-business",
    title: "Cybersecurity Basics for Small Businesses in Sri Lanka",
    excerpt: "Five security basics a small Sri Lankan business can finish this month, and how to prepare for the Personal Data Protection Act.",
    description: "A four-week plan: MFA, tested backups, updates, phishing awareness and removing leavers' access, plus what the Personal Data Protection Act asks of you.",
    content: securityBody,
    image: "/og-image.png",
    category: "Security",
    tags: ["cybersecurity", "MFA", "backups", "phishing", "PDPA Sri Lanka"],
    author: EVISION_AUTHOR,
    publishedAt: "2026-12-16",
    readingTime: readingMinutes(securityBody),
    featured: true,
  },
  {
    slug: "seo-for-sri-lankan-businesses",
    title: "SEO for Sri Lankan Businesses: Where to Start",
    excerpt: "Where a Sri Lankan business should start with SEO, from Google Business Profile to measuring results in Search Console.",
    description: "Start with Google Business Profile, page basics and helpful content in English, Sinhala or Tamil, then track progress in Google Search Console.",
    content: seoBody,
    image: "/og-image.png",
    category: "Marketing",
    tags: ["SEO", "local SEO", "Google Business Profile", "Search Console", "multilingual"],
    author: EVISION_AUTHOR,
    publishedAt: "2026-12-16",
    readingTime: readingMinutes(seoBody),
  },
  {
    slug: "choosing-a-web-development-company",
    title: "How to Choose a Web Development Company in Sri Lanka",
    excerpt: "What to ask, what a good quote should contain, and how to keep ownership of your domain, code and accounts.",
    description: "Questions to ask, what a good quote includes, who should own your domain, code and accounts, and the red flags to watch for before you sign.",
    content: choosingBody,
    image: "/og-image.png",
    category: "Web Development",
    tags: ["web development", "hiring a developer", "website quote", "domain ownership", "Sri Lanka"],
    author: EVISION_AUTHOR,
    publishedAt: "2026-12-16",
    readingTime: readingMinutes(choosingBody),
    featured: true,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.featured);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  if (!current) return [];

  return blogPosts
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}

// Alias for blog detail page
export function getRelatedBlogPosts(
  currentSlug: string,
  limit = 3,
): BlogPost[] {
  return getRelatedPosts(currentSlug, limit);
}

// Get featured blog posts, or latest if not enough featured
export function getFeaturedBlogPosts(limit = 3): BlogPost[] {
  const featured = blogPosts.filter((post) => post.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  // Fill with latest posts if not enough featured
  const latestPosts = blogPosts
    .filter((post) => !post.featured)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  return [...featured, ...latestPosts].slice(0, limit);
}

// ============================================
// FAQ DATA
// ============================================

export interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export const generalFaqs: FAQ[] = [
  {
    question: "How long does a website project take?",
    answer:
      "Standard websites: 4-8 weeks. Complex web apps: 3-6 months. We provide a detailed timeline during discovery.",
  },
  {
    question: "What are your pricing options?",
    answer:
      "Fixed-price, time & materials, or retainer. Transparent quotes with no hidden fees—tailored to your budget.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes. Maintenance plans cover updates, security patches, monitoring and technical support.",
  },
  {
    question: "When will I see SEO results?",
    answer:
      "Initial improvements in 2-3 months; significant gains in 6-12 months. Paid ads deliver immediate traffic.",
  },
  {
    question: "How do you handle security?",
    answer:
      "SSL, secure coding, regular audits, encryption, and compliance with GDPR/PCI-DSS where applicable.",
  },
  {
    question: "Can you host my website?",
    answer:
      "Yes. Managed hosting on AWS, Google Cloud, or Azure—including scaling, backups, and monitoring.",
  },
];
