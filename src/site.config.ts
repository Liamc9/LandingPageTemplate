// src/site.config.ts

export type Feature = { title: string; text: string };
export type FAQ = { q: string; a: string };
export type Stat = { value: string; label: string };

export type NavItem = { label: string; href: string };
export type Testimonial = { quote: string; name: string; role: string };
export type TeamMember = { name: string; role: string; blurb: string; imageSrc: string };

export type SocialLinks = Partial<{
  twitter: string;
  instagram: string;
  tiktok: string;
  linkedin: string;
}>;

export type Theme = {
  colors: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    primary: string;
    primaryText: string;
    border: string;
    shadow: string;
  };
  radius: { sm: string; md: string; lg: string };
  font: { sans: string };
  blobs?: { a?: string; b?: string };
};

export type SectionToggles = Partial<
  Record<"product" | "how" | "pricing" | "story" | "team" | "testimonials" | "faq", boolean>
>;

export type SiteConfig = {
  brand: {
    name: string;
    heroHeading: string; // can include \n
    heroSub: string;
    logoSrc?: string;
  };

  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };

  stores: Partial<{
    appleUrl: string;
    playUrl: string;
  }>;

  links: {
    privacyUrl: string;
    termsUrl: string;
    contactEmail: string;
    loginUrl?: string;
    getStartedUrl?: string;
    social?: SocialLinks;
  };

  assets: {
    mockupSrc: string;
    appStoreBadgeSrc?: string;
    playBadgeSrc?: string;
    trustLogos?: string[];
  };

  nav?: NavItem[];

  featuresSection?: {
    eyebrow?: string;
    title?: string;
    subtitle?: string;
  };

  features: Feature[];
  checklist?: string[];
  stats?: Stat[];
  faqs?: FAQ[];

  testimonials?: Testimonial[];
  team?: TeamMember[];

  sections?: SectionToggles;

  theme: Theme;
};

const config: SiteConfig = {
  brand: {
    name: "SquadBet",
    heroHeading: "Sell from your home.\nJoin the homemade revolution.",
    heroSub: "List items in minutes, accept secure payments, and reach local buyers.",
    logoSrc: "./assets/AppIcon.png",
  },

  seo: {
    title: "Basil – Sell from your home",
    description: "List homemade goods in minutes. Secure payments. Local buyers.",
    // ogImage: "./assets/og.png",
  },

  stores: {
    appleUrl: "https://apps.apple.com/your-app",
    // playUrl: "https://play.google.com/store/apps/details?id=your.app",
  },

  links: {
    privacyUrl: "/privacy.html",
    termsUrl: "/terms.html",
    contactEmail: "hello@example.com",
    // loginUrl: "/login",
    // getStartedUrl: "/signup",
    social: {
      instagram: "https://instagram.com/yourbrand",
      twitter: "https://twitter.com/yourbrand",
      tiktok: "https://tiktok.com/@yourbrand",
    },
  },

  assets: {
    mockupSrc: "./assets/mockup.png",
    appStoreBadgeSrc: "./assets/download-on-the-app-store.svg",
    // playBadgeSrc: "./assets/google-play-badge.svg",
    trustLogos: [],
  },

  nav: [
    { label: "Home", href: "#top" },
    { label: "Product", href: "#product" },
    { label: "How it works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
  ],

  featuresSection: {
    eyebrow: "Why Basil",
    title: "Everything you need to sell from home — simply.",
    subtitle:
      "From fast listing to secure payments and local discovery, Basil streamlines every step so you can focus on what you make best.",
  },

  features: [
    { title: "List in minutes", text: "Create your shop, add photos, set prices—done." },
    { title: "Safe payments", text: "Stripe-powered checkout keeps money moving securely." },
    { title: "Local discovery", text: "Reach nearby buyers who love homemade goods." },
  ],

  checklist: [
    "List products in minutes — photos, price, and you’re live.",
    "Secure Stripe checkout with payout tracking.",
    "Local discovery tools to reach nearby buyers.",
    "Order management, receipts, and delivery notes.",
    "Clean, consistent storefronts. No design skills needed.",
  ],

  stats: [
    { value: "5 min", label: "avg. time to first listing" },
    { value: "0%", label: "coding or setup required" },
    { value: "100%", label: "payments secured by Stripe" },
  ],

  faqs: [
    {
      q: "How do I get paid?",
      a: "Payments are handled via Stripe. Funds are settled to your connected account on Stripe’s standard payout schedule.",
    },
    { q: "Do I need a website?", a: "No — Basil hosts your storefront and product pages for you. Just share your Basil link." },
    { q: "Is Basil available on iOS and Android?", a: "Yes. You can list, manage, and fulfill orders from our mobile apps." },
    { q: "What fees are there?", a: "Card processing is handled by Stripe. Basil’s own pricing is transparent — see the Pricing section for details." },
  ],

  testimonials: [
    { quote: "I listed my first items in under 10 minutes and got my first local order the same week.", name: "Aoife", role: "Baker • Dublin" },
    { quote: "The storefront looks polished without me needing to design anything. That alone is worth it.", name: "Sam", role: "Woodworker • London" },
    { quote: "Payments are smooth and clear. I can focus on making things, not chasing admin.", name: "Maya", role: "Ceramics • Manchester" },
    { quote: "Local discovery actually works. I’m getting repeat buyers from nearby neighborhoods.", name: "Chris", role: "Candles • Brighton" },
  ],

  team: [
    { name: "Liam", role: "Founder", blurb: "Product, growth, and shipping fast.", imageSrc: "/team/liam.jpg" },
    { name: "Ava", role: "Design", blurb: "Calm UI, premium brand, seamless flows.", imageSrc: "/team/ava.jpg" },
    { name: "Noah", role: "Engineering", blurb: "Payments, performance, reliability.", imageSrc: "/team/noah.jpg" },
  ],

  sections: {
    product: true,
    how: true,
    pricing: true,
    story: true,
    team: true,
    testimonials: true,
    faq: true,
  },

  theme: {
    colors: {
      bg: "#ffffff",
      surface: "#ffffff",
      text: "#0f172a",
      muted: "#64748b",
      primary: "#cc2ea4ff",
      primaryText: "#07120a",
      border: "#e5e7eb",
      shadow: "0 18px 40px rgba(2, 6, 23, 0.08)",
    },
    radius: { sm: "10px", md: "14px", lg: "18px" },
    font: { sans: "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial" },
    blobs: { a: "var(--primary)", b: "#84fab0" },
  },
};

export default config;
