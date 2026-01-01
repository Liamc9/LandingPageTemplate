// src/components/ProductSection.tsx
import React, { useMemo } from "react";
import styled from "styled-components";

export type ProductFeature = {
  title: string;
  text: string;
};

export type ProductProof = {
  value: string;
  label: string;
};

export type ProductSectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;

  highlights?: string[]; // small pills on the right

  features?: ProductFeature[];

  /** Optional: checklist box */
  checklistTitle?: string;
  checklistSubtitle?: string;
  checklist?: string[];

  /** Optional: stats/proof box */
  proofTitle?: string;
  proofSubtitle?: string;
  proof?: ProductProof[];
};

export default function ProductSection({
  id = "product",
  title = "Everything you need to sell locally",
  subtitle = "A premium storefront, simple fulfilment, and trusted payments — designed to convert without adding busywork.",
  highlights,
  features,
  checklistTitle = "What you get",
  checklistSubtitle = "Built to help you launch quickly and keep selling effortlessly.",
  checklist,
  proofTitle = "Proof, not promises",
  proofSubtitle = "A snapshot from early usage.",
  proof,
}: ProductSectionProps) {
  const pills = useMemo(
    () => highlights ?? ["Fast setup", "Stripe-backed payments", "Local discovery"],
    [highlights]
  );

  const feats = useMemo<ProductFeature[]>(
    () =>
      features ?? [
        { title: "Premium storefront", text: "A clean, modern shop that builds trust and converts without you designing anything." },
        { title: "Listings that look great", text: "Upload photos, set pricing, and publish. Your catalog stays polished by default." },
        { title: "Local discovery built in", text: "Get found by people nearby through search, location-based browsing, and collections." },
        { title: "Reliable payments", text: "Secure checkout, clear fees, and dependable payouts — no chasing invoices." },
        { title: "Simple fulfilment", text: "Order tracking and buyer messaging that keeps everything in one place." },
        { title: "Insights that matter", text: "Understand what sells, what doesn’t, and where demand is coming from." },
      ],
    [features]
  );

  const list = useMemo(
    () =>
      checklist ?? ["Launch in minutes", "Manage orders from your phone", "Keep buyers updated", "Reduce admin and no-shows", "Grow repeat local customers"],
    [checklist]
  );

  const stats = useMemo<ProductProof[]>(
    () =>
      proof ?? [
        { value: "10 min", label: "to set up a shop" },
        { value: "2×", label: "faster listing" },
        { value: "24/7", label: "secure checkout" },
      ],
    [proof]
  );

  return (
    <Section id={id} aria-labelledby="product-title" data-reveal>
      <Shell>
        <Head>
          <Copy>
            <Title id="product-title">{title}</Title>
            <Sub>{subtitle}</Sub>
          </Copy>

          <Badges aria-label="Highlights">
            {pills.map((p) => (
              <Pill key={p}>{p}</Pill>
            ))}
          </Badges>
        </Head>

        <FeatureGrid aria-label="Product features">
          {feats.map((f, i) => (
            <FeatureCard key={`${f.title}-${i}`} tabIndex={0}>
              <FeatureTop>
                <Icon aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 7L10 17l-5-5" />
                  </svg>
                </Icon>
                <Kicker>Feature {String(i + 1).padStart(2, "0")}</Kicker>
              </FeatureTop>

              <FeatureTitle>{f.title}</FeatureTitle>
              <FeatureText>{f.text}</FeatureText>
            </FeatureCard>
          ))}
        </FeatureGrid>

        {(list?.length || stats?.length) && (
          <Extras>
            {list?.length ? (
              <Box aria-label="Why use it">
                <BoxHead>
                  <BoxTitle>{checklistTitle}</BoxTitle>
                  <BoxSub>{checklistSubtitle}</BoxSub>
                </BoxHead>

                <List>
                  {list.map((line) => (
                    <ListItem key={line}>
                      <Tick aria-hidden="true">✓</Tick>
                      <span>{line}</span>
                    </ListItem>
                  ))}
                </List>
              </Box>
            ) : (
              <div />
            )}

            {stats?.length ? (
              <Box aria-label="Proof">
                <BoxHead>
                  <BoxTitle>{proofTitle}</BoxTitle>
                  <BoxSub>{proofSubtitle}</BoxSub>
                </BoxHead>

                <Stats>
                  {stats.map((s) => (
                    <Stat key={s.label}>
                      <StatNum>{s.value}</StatNum>
                      <StatLab>{s.label}</StatLab>
                    </Stat>
                  ))}
                </Stats>
              </Box>
            ) : null}
          </Extras>
        )}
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
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  padding-top: 6px;

  @media (max-width: 980px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`;

const Copy = styled.div`
  max-width: 78ch;
  min-width: 0;
`;

const Title = styled.h2`
  margin: 0 0 8px;
  font-size: clamp(22px, 3.2vw, 32px);
  letter-spacing: -0.02em;
  font-weight: 950;
  line-height: 1.15;
`;

const Sub = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  font-size: 15px;
  line-height: 1.7;
  font-weight: 700;
  max-width: 76ch;
`;

const Badges = styled.div`
  display: inline-flex;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;

  @media (max-width: 980px) {
    justify-content: flex-start;
  }
`;

const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 9px 12px;
  border-radius: 999px;

  font-weight: 900;
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  color: #0b1220;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(15, 23, 42, 0.1);
  box-shadow: 0 10px 22px rgba(2, 6, 23, 0.05);
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const FeatureCard = styled.article`
  grid-column: span 4;

  border-radius: 22px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.06);
  padding: 18px 18px 16px;

  display: grid;
  gap: 10px;

  transition: transform 0.18s ease, box-shadow 0.22s ease, border-color 0.22s ease;

  &:hover,
  &:focus-within {
    transform: translateY(-2px);
    box-shadow: 0 18px 40px rgba(2, 6, 23, 0.09);
    border-color: rgba(46, 204, 113, 0.3);
  }

  &:focus {
    outline: none;
  }
  &:focus-visible {
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.28), 0 18px 40px rgba(2, 6, 23, 0.09);
  }

  @media (max-width: 980px) {
    grid-column: auto;
  }

  @media (max-width: 760px) {
    border-radius: 18px;
    padding: 16px;
  }
`;

const FeatureTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Icon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  color: #0b1220;

  background: linear-gradient(180deg, rgba(46, 204, 113, 0.18), rgba(46, 204, 113, 0.08));
  border: 1px solid rgba(46, 204, 113, 0.24);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6);
`;

const Kicker = styled.div`
  font-weight: 950;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(2, 6, 23, 0.55);
`;

const FeatureTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 950;
  letter-spacing: -0.02em;
  color: #0b1220;
`;

const FeatureText = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  line-height: 1.7;
  font-weight: 700;
  font-size: 14px;
`;

const Extras = styled.div`
  margin-top: 18px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 14px;
  align-items: stretch;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const Box = styled.aside`
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  border-radius: 22px;
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.06);
  padding: 18px;

  display: grid;
  gap: 12px;

  @media (max-width: 760px) {
    border-radius: 18px;
    padding: 16px;
  }
`;

const BoxHead = styled.div`
  display: grid;
  gap: 6px;
`;

const BoxTitle = styled.div`
  font-weight: 950;
  letter-spacing: -0.02em;
  color: #0b1220;
`;

const BoxSub = styled.div`
  color: var(--muted, #64748b);
  font-weight: 700;
  line-height: 1.6;
  font-size: 14px;
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
`;

const ListItem = styled.li`
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 10px;
  align-items: start;

  padding: 10px;
  border-radius: 16px;

  background: rgba(255, 255, 255, 0.65);
  border: 1px solid rgba(15, 23, 42, 0.06);
`;

const Tick = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 10px;
  display: grid;
  place-items: center;

  background: rgba(46, 204, 113, 0.12);
  border: 1px solid rgba(46, 204, 113, 0.24);
  font-size: 14px;
  font-weight: 950;
  color: #0b1220;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const Stat = styled.div`
  border-radius: 18px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  background: rgba(255, 255, 255, 0.65);
  padding: 12px 10px;
  text-align: center;

  @media (max-width: 620px) {
    text-align: left;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 12px;
    align-items: baseline;
  }
`;

const StatNum = styled.div`
  font: 950 26px/1 Inter, system-ui;
  letter-spacing: -0.01em;
  color: #0b1220;
`;

const StatLab = styled.div`
  margin-top: 6px;
  color: var(--muted, #64748b);
  font-size: 13px;
  font-weight: 800;
  line-height: 1.3;

  @media (max-width: 620px) {
    margin-top: 0;
  }
`;
