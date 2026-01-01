// src/components/HowItWorks.tsx
import React, { useMemo } from "react";
import styled from "styled-components";

export type HowStep = {
  title: string;
  text: string;
};

export type HowItWorksProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  steps?: HowStep[];
};

export default function HowItWorks({
  id = "how",
  title = "How it works",
  subtitle = "From listing to payout in a few simple steps — designed to feel effortless.",
  steps,
}: HowItWorksProps) {
  const data = useMemo<HowStep[]>(
    () =>
      steps ?? [
        { title: "Create your storefront", text: "Set up your profile, add details, and make your shop look premium in minutes." },
        { title: "List your products", text: "Upload photos, set prices, and publish. We handle formatting and discovery for you." },
        { title: "Get discovered locally", text: "Buyers nearby find you through local search and curated collections." },
        { title: "Get paid smoothly", text: "Secure payments, clear order tracking, and reliable payouts — without chasing admin." },
      ],
    [steps]
  );

  return (
    <Section id={id} aria-labelledby="how-title" data-reveal>
      <Shell>
        <Head>
          <Title id="how-title">{title}</Title>
          <Sub>{subtitle}</Sub>
        </Head>

        <Grid aria-label="How it works steps">
          {data.map((s, i) => (
            <Card key={`${s.title}-${i}`} tabIndex={0}>
              <Top>
                <StepBadge aria-hidden="true">
                  <Num>{String(i + 1).padStart(2, "0")}</Num>
                </StepBadge>
                <Kicker>Step {i + 1}</Kicker>
              </Top>

              <StepTitle>{s.title}</StepTitle>
              <StepText>{s.text}</StepText>
            </Card>
          ))}
        </Grid>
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
  margin-bottom: 16px;
  max-width: 78ch;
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
  line-height: 1.7;
  font-weight: 700;
  max-width: 70ch;
  font-size: 15px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.article`
  grid-column: span 3;

  border-radius: 22px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.06);
  padding: 18px;

  display: grid;
  gap: 10px;
  align-content: start;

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

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const StepBadge = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 16px;

  display: grid;
  place-items: center;

  background: linear-gradient(180deg, rgba(46, 204, 113, 0.18), rgba(46, 204, 113, 0.08));
  border: 1px solid rgba(46, 204, 113, 0.24);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6);
`;

const Num = styled.div`
  font-weight: 950;
  letter-spacing: -0.02em;
  color: #0b1220;
`;

const Kicker = styled.div`
  font-weight: 950;
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(2, 6, 23, 0.55);
`;

const StepTitle = styled.h3`
  margin: 0;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 950;
  letter-spacing: -0.02em;
  color: #0b1220;
`;

const StepText = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  line-height: 1.7;
  font-weight: 700;
  font-size: 14px;
`;
