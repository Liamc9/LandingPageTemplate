// src/components/Pricing.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { css } from "styled-components";

export type PricingPlan = {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  badge?: string;
  highlighted?: boolean;
  finePrint?: string;
};

export type PricingProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  plans?: PricingPlan[];
  note?: string;

  /** scroll by ~this many cards per click (desktop). default 1 */
  stepCards?: number;
};

export default function Pricing({
  id = "pricing",
  title = "Pricing",
  subtitle = "Start free, upgrade when you’re ready. Transparent pricing designed for local sellers.",
  plans,
  note = "Prices shown exclude VAT where applicable. Cancel anytime.",
  stepCards = 1,
}: PricingProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const data = useMemo<PricingPlan[]>(
    () =>
      plans ?? [
        {
          name: "Starter",
          price: "Free",
          description: "For testing the waters and taking your first local orders.",
          features: ["Basic storefront", "Up to 10 listings", "Local discovery", "Standard payouts"],
          ctaLabel: "Get started",
          ctaHref: "#download",
        },
        {
          name: "Pro",
          price: "£9",
          period: "/month",
          description: "For active sellers who want a premium storefront and faster growth.",
          features: ["Unlimited listings", "Custom categories", "Priority support", "Discounted payment fees"],
          ctaLabel: "Start Pro",
          ctaHref: "#download",
          badge: "Most popular",
          highlighted: true,
          finePrint: "7-day free trial included.",
        },
        {
          name: "Studio",
          price: "£19",
          period: "/month",
          description: "For high-volume makers and small teams that want more control.",
          features: ["Team access", "Advanced analytics", "Featured placement tools", "Dedicated onboarding"],
          ctaLabel: "Talk to us",
          ctaHref: "#footer",
        },
      ],
    [plans]
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      setCanLeft(left > 2);
      setCanRight(left < max - 2);
    };

    update();

    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [data.length]);

  const scrollByCards = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>("[data-pricing-card]");
    const cardW = firstCard?.offsetWidth ?? 320;

    // Read the CSS gap from the scroller so it stays correct across breakpoints.
    const gapPx = (() => {
      const v = getComputedStyle(el).columnGap || getComputedStyle(el).gap;
      const n = parseFloat(v || "0");
      return Number.isFinite(n) ? n : 14;
    })();

    const amount = (cardW + gapPx) * Math.max(1, stepCards);

    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  if (!data.length) return null;

  return (
    <Section id={id} aria-labelledby="pricing-title" data-reveal>
      <Shell>
        <Head>
          <HeadText>
            <Title id="pricing-title">{title}</Title>
            <Sub>{subtitle}</Sub>
          </HeadText>

          <Controls aria-label="Pricing carousel controls">
            <IconButton
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canLeft}
              aria-label="Scroll pricing left"
              title="Scroll left"
            >
              ‹
            </IconButton>
            <IconButton
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canRight}
              aria-label="Scroll pricing right"
              title="Scroll right"
            >
              ›
            </IconButton>
          </Controls>
        </Head>

        <Rail aria-label="Pricing plans">
          <FadeLeft aria-hidden="true" />
          <FadeRight aria-hidden="true" />

          <Scroller ref={scrollerRef} role="list" tabIndex={0}>
            {data.map((p) => (
              <Card key={p.name} role="listitem" data-pricing-card $highlighted={!!p.highlighted}>
                <Top>
                  <PlanMeta>
                    <PlanName>{p.name}</PlanName>
                    {p.badge ? <Badge>{p.badge}</Badge> : null}
                  </PlanMeta>

                  <PriceRow>
                    <Price>{p.price}</Price>
                    {p.period ? <Period>{p.period}</Period> : null}
                  </PriceRow>

                  <Desc>{p.description}</Desc>
                </Top>

                <Features>
                  {p.features.map((f) => (
                    <Feature key={f}>
                      <Tick aria-hidden="true">✓</Tick>
                      <span>{f}</span>
                    </Feature>
                  ))}
                </Features>

                <CtaArea>
                  <Cta href={p.ctaHref} $primary={!!p.highlighted}>
                    {p.ctaLabel}
                  </Cta>
                  {p.finePrint ? <FinePrint>{p.finePrint}</FinePrint> : null}
                </CtaArea>
              </Card>
            ))}
          </Scroller>
        </Rail>

        <Note>{note}</Note>
      </Shell>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Styled Components
────────────────────────────────────────────────────────── */

const Section = styled.section`
  margin-top: 56px;
`;

const Shell = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 0 var(--pad, 20px);
`;

const Head = styled.header`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: start;
  gap: 14px;
  margin-bottom: 14px;
  max-width: 78ch;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

const HeadText = styled.div`
  min-width: 0;
`;

const Controls = styled.div`
  display: flex;
  gap: 10px;
  justify-self: end;

  @media (max-width: 620px) {
    justify-self: start;
  }

  @media (max-width: 420px) {
    gap: 8px;
  }
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 12px;

  display: grid;
  place-items: center;

  border: 1px solid rgba(15, 23, 42, 0.12);
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 10px 22px rgba(2, 6, 23, 0.08);

  color: #0b1220;
  font-size: 22px;
  font-weight: 900;
  line-height: 1;

  transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 14px 26px rgba(2, 6, 23, 0.12);
    border-color: rgba(46, 204, 113, 0.35);
  }

  &:active:not(:disabled) {
    transform: translateY(0px);
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  @media (max-width: 520px) {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    font-size: 24px;
  }
`;

const Rail = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 8px 0 10px;
`;

const Fade = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 54px;
  pointer-events: none;
  z-index: 2;

  @media (max-width: 760px) {
    display: none;
  }
`;

const FadeLeft = styled(Fade)`
  left: 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0));
`;

const FadeRight = styled(Fade)`
  right: 0;
  background: linear-gradient(270deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0));
`;

const Scroller = styled.div`
  display: flex;
  gap: 14px;

  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;

  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;

  padding: 10px 54px 14px;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  scroll-behavior: smooth;

  &:focus {
    outline: none;
  }
  &:focus-visible {
    outline: 2px solid rgba(46, 204, 113, 0.45);
    outline-offset: 4px;
    border-radius: 16px;
  }

  @media (max-width: 760px) {
    padding: 10px 10px 14px;
    gap: 12px;
    scroll-snap-type: x proximity;
  }
`;

const Card = styled.article<{ $highlighted: boolean }>`
  flex: 0 0 auto;

  /* Responsive width:
     - Desktop: shows ~3 cards
     - Tablet: ~2 cards
     - Mobile: ~1 card */
  width: clamp(260px, 38vw, 360px);
  scroll-snap-align: start;

  border-radius: 22px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.06);
  padding: 18px;

  display: grid;
  gap: 14px;
  align-content: start;

  transition: transform 0.18s ease, box-shadow 0.22s ease, border-color 0.22s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 40px rgba(2, 6, 23, 0.09);
    border-color: rgba(46, 204, 113, 0.3);
  }

  ${(p) =>
    p.$highlighted &&
    css`
      border-color: rgba(46, 204, 113, 0.45);
      box-shadow: 0 18px 44px rgba(46, 204, 113, 0.12), 0 16px 36px rgba(2, 6, 23, 0.06);
      background: linear-gradient(180deg, rgba(46, 204, 113, 0.09), rgba(255, 255, 255, 0.78));
    `}

  @media (max-width: 760px) {
    width: clamp(240px, 86vw, 420px);
    border-radius: 20px;
    padding: 16px;
  }
`;

const Top = styled.div`
  display: grid;
  gap: 8px;
`;

const PlanMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const PlanName = styled.div`
  font-weight: 950;
  letter-spacing: -0.01em;
  color: #0b1220;
  font-size: 16px;
`;

const Badge = styled.div`
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  padding: 7px 10px;
  border-radius: 999px;

  color: #0b1220;
  background: rgba(46, 204, 113, 0.14);
  border: 1px solid rgba(46, 204, 113, 0.28);
`;

const PriceRow = styled.div`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
`;

const Price = styled.div`
  font-weight: 950;
  letter-spacing: -0.02em;
  font-size: 34px;
  line-height: 1;
  color: #0b1220;
`;

const Period = styled.div`
  color: var(--muted, #64748b);
  font-weight: 850;
  font-size: 13px;
`;

const Desc = styled.p`
  margin: 0;
  color: #334155;
  font-weight: 750;
  line-height: 1.7;
`;

const Features = styled.ul`
  margin: 4px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
`;

const Feature = styled.li`
  display: grid;
  grid-template-columns: 22px 1fr;
  gap: 10px;
  align-items: start;
  color: #0f172a;
  font-weight: 750;
  line-height: 1.6;
`;

const Tick = styled.span`
  width: 22px;
  height: 22px;
  border-radius: 10px;
  display: grid;
  place-items: center;

  background: rgba(46, 204, 113, 0.12);
  border: 1px solid rgba(46, 204, 113, 0.24);
  color: #0b1220;
  font-weight: 950;
`;

const CtaArea = styled.div`
  display: grid;
  gap: 8px;
  margin-top: 2px;
`;

const Cta = styled.a<{ $primary: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  text-decoration: none;
  padding: 12px 14px;
  border-radius: 14px;

  font-weight: 950;
  letter-spacing: -0.01em;

  border: 1px solid rgba(15, 23, 42, 0.12);
  background: rgba(255, 255, 255, 0.9);
  color: #0b1220;

  transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 16px 26px rgba(2, 6, 23, 0.08);
    border-color: rgba(46, 204, 113, 0.32);
  }

  ${(p) =>
    p.$primary &&
    css`
      background: linear-gradient(180deg, rgba(46, 204, 113, 0.95), rgba(46, 204, 113, 0.8));
      border-color: rgba(46, 204, 113, 0.55);
      box-shadow: 0 12px 22px rgba(46, 204, 113, 0.18), 0 2px 6px rgba(2, 6, 23, 0.06);

      &:hover {
        filter: saturate(1.05);
        box-shadow: 0 18px 28px rgba(46, 204, 113, 0.22), 0 2px 8px rgba(2, 6, 23, 0.08);
      }
    `}
`;

const FinePrint = styled.div`
  color: var(--muted, #64748b);
  font-weight: 750;
  font-size: 12.5px;
  line-height: 1.5;
`;

const Note = styled.p`
  margin: 14px 0 0;
  color: var(--muted, #64748b);
  font-weight: 750;
  font-size: 13px;
  line-height: 1.6;
`;
const Title = styled.h2`
  margin: 0;
  font-weight: 950;
  letter-spacing: -0.02em;
  font-size: 28px;
  color: #0b1220;

  @media (max-width: 520px) {
    font-size: 24px;
  }
`;

const Sub = styled.p`
  margin: 6px 0 0;
  color: #334155;   
    font-weight: 750;
    line-height: 1.6;
    font-size: 16px;
`;