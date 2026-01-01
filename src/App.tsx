// src/App.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";
import config from "./site.config";
import Footer from "./Footer";
import FAQ from "./FAQs";
import Testimonials from "./Testimonials";
import Team from "./Team";
import OurStory from "./OurStory";
import Pricing from "./Pricing";
import HowItWorks from "./HowItWorks";
import ProductSection from "./ProductSection";  
import Hero from "./Hero";
import TopNav from "./TopNav";

const assets = import.meta.glob("./assets/**", { eager: true, as: "url" }) as Record<string, string>;
const img = (p?: string) => (p ? assets[p.startsWith("./") ? p : `./assets/${p}`] : undefined);

function applyCssVars() {
  const c = config.theme.colors;
  const css = `:root{--bg:${c.bg};--text:${c.text};--muted:${c.muted};--primary:${c.primary};--border:${c.border}}`;
  const tag = document.createElement("style");
  tag.setAttribute("data-vars", "true");
  tag.innerHTML = css;
  document.head.appendChild(tag);
}
applyCssVars();

type StoryCard = { title: string; text: string; bullets?: never } | { title: string; bullets: string[]; text?: never };

export default function App() {
  const { brand, stores, links, assets: a, theme } = config;

  const logo = img(brand.logoSrc);
  const mockup = img(a.mockupSrc);
  const appBadge = img(a.appStoreBadgeSrc);
  const playBadge = img(a.playBadgeSrc);

  const hasApple = !!stores.appleUrl;
  const hasPlay = !!stores.playUrl;

  // Scroll reveal
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Story carousel state
  const storyRef = useRef<HTMLDivElement | null>(null);
  const [storyAtStart, setStoryAtStart] = useState(true);
  const [storyAtEnd, setStoryAtEnd] = useState(false);

  const storyCards = useMemo<StoryCard[]>(
    () => [
      { title: "The idea", text: "We noticed talented makers struggling with the business side of selling locally." },
      { title: "The problem", bullets: ["Setup was complex", "Payments were unreliable", "No local discovery"] },
      { title: "The solution", text: "A simple platform that handles everything, so creators can focus on what they do best." },
    ],
    []
  );

  useEffect(() => {
    const el = storyRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      const eps = 2;
      setStoryAtStart(left <= eps);
      setStoryAtEnd(left >= max - eps);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Testimonials carousel (simple)
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const testimonials = useMemo(
    () => [
      { quote: "I listed my first items in under 10 minutes and got my first local order the same week.", name: "Aoife", role: "Baker • Dublin" },
      { quote: "The storefront looks polished without me needing to design anything. That alone is worth it.", name: "Sam", role: "Woodworker • London" },
      { quote: "Payments are smooth and clear. I can focus on making things, not chasing admin.", name: "Maya", role: "Ceramics • Manchester" },
      { quote: "Local discovery actually works. I’m getting repeat buyers from nearby neighborhoods.", name: "Chris", role: "Candles • Brighton" },
    ],
    []
  );

  return (
    <main>
     <TopNav
  brandName={brand.name}
  logoUrl={logo}
  links={[
    { label: "Home", href: "#top" },
    { label: "Product", href: "#product" },
    { label: "How it works", href: "#how" },
    { label: "Pricing", href: "#pricing" },
  ]}
  loginHref={links.loginUrl ?? "#"}
  ctaHref={links.getStartedUrl ?? "#download"}
/>

   <Hero
  brand={brand}
  stores={stores}
  links={links}
  assets={config.assets}
  theme={theme}
  logoUrl={logo}
  mockupUrl={mockup}
  appBadgeUrl={appBadge}
  playBadgeUrl={playBadge}
  trustLogoUrls={(config.assets.trustLogos ?? []).map((p) => img(p)!)}
/>
<ProductSection
  features={config.features}
  checklist={config.extras?.checklist}
  proof={config.extras?.stats?.map((s) => ({ value: s.value, label: s.label }))}
/>
    
<HowItWorks/>
<Pricing />

      <section id="story">
<OurStory brandName={brand.name} />
</section>
<section id="team">
  <Team
    members={[
      { name: "Liam", role: "Founder", blurb: "Product, growth, and shipping fast.", imageSrc: "/team/liam.jpg" },
      { name: "Ava", role: "Design", blurb: "Calm UI, premium brand, seamless flows.", imageSrc: "/team/ava.jpg" },
      { name: "Noah", role: "Engineering", blurb: "Payments, performance, reliability.", imageSrc: "/team/noah.jpg" },
    ]}
  />
</section>


<Testimonials brandName={brand.name} items={testimonials} speedSeconds={40} />
       <FAQ brandName={brand.name} items={config.extras?.faqs ?? []} />
      <Footer
  brandName={brand.name}
  logoSrc={logo}
  appStoreBadgeSrc={appBadge}
  playBadgeSrc={playBadge}
  stores={stores}
  links={{
    privacyUrl: links.privacyUrl!,
    termsUrl: links.termsUrl!,
    contactEmail: links.contactEmail!,
    social: links.social,
  }}
/>
    </main>
  );
}

function PlayIcon() {
  return (
    <svg width="182" height="54" viewBox="0 0 182 54" fill="none" xmlns="http://www.w3.org/2000/svg" className="store-badge">
      <rect x="0.5" y="0.5" width="181" height="53" rx="11.5" stroke="currentColor" />
      <g transform="translate(12,10)">
        <polygon points="0,16 0,0 20,10" fill="currentColor" opacity="0.9" />
        <text x="28" y="16" fontFamily="Inter, system-ui" fontSize="14" fontWeight="700" fill="currentColor">
          Get it on Google Play
        </text>
      </g>
    </svg>
  );
}

function AppleBadgeFallback() {
  return (
    <svg width="150" height="44" viewBox="0 0 150 44" xmlns="http://www.w3.org/2000/svg" className="store-badge">
      <rect width="150" height="44" rx="12" fill="#000" />
      <text x="16" y="27" fontFamily="Inter, system-ui" fontSize="14" fontWeight="700" fill="#fff">
        Download on the App Store
      </text>
    </svg>
  );
}