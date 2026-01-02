// src/App.tsx
import { useEffect, useMemo } from "react";
import "./styles.css";

import config from "./site.config";

import TopNav from "./components/TopNav";
import Hero from "./components/Hero";
import ProductSection from "./components/ProductSection";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import OurStory from "./components/OurStory";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQs";
import Footer from "./components/Footer";

const assets = import.meta.glob("./assets/**", { eager: true, as: "url" }) as Record<string, string>;

function asset(path?: string) {
  if (!path) return undefined;
  const key = path.startsWith("./") ? path : `./assets/${path}`;
  return assets[key];
}

function applyThemeFromConfig() {
  const root = document.documentElement;
  const t = config.theme;

  // colors -> CSS vars
  for (const [k, v] of Object.entries(t.colors)) {
    root.style.setProperty(`--${k}`, String(v));
  }

  // radius + font
  root.style.setProperty("--r-sm", t.radius.sm);
  root.style.setProperty("--r-md", t.radius.md);
  root.style.setProperty("--r-lg", t.radius.lg);
  root.style.setProperty("--font-sans", t.font.sans);

  // decorative blobs (optional)
  if (t.blobs?.a) root.style.setProperty("--blob-a", t.blobs.a);
  if (t.blobs?.b) root.style.setProperty("--blob-b", t.blobs.b);
}

export default function App() {
  const { brand, stores, links, assets: a, sections } = config;

  // Apply brand tokens once
  useEffect(() => {
    applyThemeFromConfig();
  }, []);

  // Scroll reveal (only hides when JS enables it via body class)
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;

    document.body.classList.add("reveal-on");

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.body.classList.remove("reveal-on");
    };
  }, []);

  const logoUrl = asset(brand.logoSrc);
  const mockupUrl = asset(a.mockupSrc);
  const appBadgeUrl = asset(a.appStoreBadgeSrc);
  const playBadgeUrl = asset(a.playBadgeSrc);

  const trustLogoUrls = useMemo(
    () => (a.trustLogos ?? []).map(asset).filter(Boolean) as string[],
    [a.trustLogos]
  );

  const navLinks = useMemo(
    () =>
      config.nav ?? [
        { label: "Home", href: "#top" },
        { label: "Product", href: "#product" },
        { label: "How it works", href: "#how" },
        { label: "Pricing", href: "#pricing" },
      ],
    []
  );

  const show = {
    product: sections?.product !== false,
    how: sections?.how !== false,
    pricing: sections?.pricing !== false,
    story: sections?.story !== false,
    team: sections?.team !== false,
    testimonials: sections?.testimonials !== false,
    faq: sections?.faq !== false,
  };

  return (
    <main id="top">
      <TopNav
        brandName={brand.name}
        logoUrl={logoUrl}
        links={navLinks}
        loginHref={links.loginUrl ?? "#"}
        ctaHref={links.getStartedUrl ?? "#download"}
      />

      <Hero
        id="hero"
        brand={brand}
        stores={stores}
        links={{ getStartedUrl: links.getStartedUrl }}
        assets={config.assets} // keep until HeroProps makes assets optional
        logoUrl={logoUrl}
        mockupUrl={mockupUrl}
        appBadgeUrl={appBadgeUrl}
        playBadgeUrl={playBadgeUrl}
        trustLogoUrls={trustLogoUrls}
      />

      {show.product && (
        <section id="product">
          <ProductSection
            features={config.features}
            checklist={config.checklist}
            proof={config.stats?.map((s) => ({ value: s.value, label: s.label }))}
            title={config.featuresSection?.title}
            subtitle={config.featuresSection?.subtitle}
          />
        </section>
      )}

      {show.how && (
        <section id="how">
          <HowItWorks />
        </section>
      )}

      {show.pricing && (
        <section id="pricing">
          <Pricing />
        </section>
      )}

      {show.story && (
        <section id="story">
          <OurStory brandName={brand.name} />
        </section>
      )}

      {show.team && (
        <section id="team">
          <Team members={config.team ?? []} />
        </section>
      )}

      {show.testimonials && (
        <Testimonials brandName={brand.name} items={config.testimonials ?? []} speedSeconds={40} />
      )}

      {show.faq && <FAQ brandName={brand.name} items={config.faqs ?? []} />}

      <Footer
        brandName={brand.name}
        logoSrc={logoUrl}
        appStoreBadgeSrc={appBadgeUrl}
        playBadgeSrc={playBadgeUrl}
        stores={stores}
        links={{
          privacyUrl: links.privacyUrl,
          termsUrl: links.termsUrl,
          contactEmail: links.contactEmail,
          social: links.social,
        }}
      />
    </main>
  );
}
