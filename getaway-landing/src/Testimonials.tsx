// src/components/Testimonials.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled, { css, keyframes } from "styled-components";

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
};

export type TestimonialsProps = {
  title?: string;
  subtitle?: string;
  brandName: string;
  items: Testimonial[];
  speedSeconds?: number;
  pauseOnHover?: boolean;
};

export default function Testimonials({
  title = "Loved by makers",
  subtitle,
  brandName,
  items,
  speedSeconds = 34,
  pauseOnHover = true,
}: TestimonialsProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  const base = useMemo(() => {
    if (!items.length) return [];
    const minCards = 10;
    const reps = Math.max(1, Math.ceil(minCards / items.length));
    return Array.from({ length: reps }, () => items).flat();
  }, [items]);

  const looped = useMemo(() => [...base, ...base], [base]);

  if (!items.length) return null;

  return (
    <Section aria-labelledby="t-title">
      <Shell>
        <Head>
          <Title id="t-title">{title}</Title>
          <Sub>
            {subtitle ?? `A few words from early sellers using ${brandName} for local orders.`}
          </Sub>
        </Head>

        <Rail>
          <FadeLeft />
          <FadeRight />

          <Row>
            <Track
              $animate={!reduceMotion}
              $pauseOnHover={pauseOnHover}
              $reverse={false}
              style={{ ["--tSpeed" as any]: `${speedSeconds}s` }}
            >
              {renderCards(looped, base.length)}
            </Track>
          </Row>

          <Row>
            <Track
              $animate={!reduceMotion}
              $pauseOnHover={pauseOnHover}
              $reverse
              style={{ ["--tSpeed" as any]: `${speedSeconds * 1.1}s` }}
            >
              {renderCards(looped, base.length)}
            </Track>
          </Row>
        </Rail>
      </Shell>
    </Section>
  );
}

/* ───────────────────────────────────────────── */

function renderCards(items: Testimonial[], baseLen: number) {
  return items.map((t, idx) => (
    <Card key={`${t.name}-${idx}`} aria-hidden={idx >= baseLen}>
      <Quote>“{t.quote}”</Quote>
      <Meta>
        <Avatar>{t.name?.[0]?.toUpperCase() ?? "?"}</Avatar>
        <Who>
          <WhoName>{t.name}</WhoName>
          {t.role && <WhoRole>{t.role}</WhoRole>}
        </Who>
      </Meta>
    </Card>
  ));
}

/* ─────────────────────────────────────────────
   Animations
───────────────────────────────────────────── */

const marqueeLeft = keyframes`
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
`;

const marqueeRight = keyframes`
  from { transform: translateX(-50%); }
  to   { transform: translateX(0); }
`;

/* ─────────────────────────────────────────────
   Styled Components
───────────────────────────────────────────── */

const Section = styled.section`
  margin-top: 56px;
`;

const Shell = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Head = styled.header`
  margin-bottom: 14px;
`;

const Title = styled.h2`
  margin: 0 0 8px;
  font-size: clamp(22px, 3.2vw, 32px);
  font-weight: 950;
`;

const Sub = styled.p`
  margin: 0;
  max-width: 70ch;
  color: var(--muted, #64748b);
  font-weight: 700;
`;

const Rail = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  padding: 12px 0;
`;

const Row = styled.div`
  overflow: hidden;
  &:not(:last-child) {
    margin-bottom: 12px;
  }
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
  background: linear-gradient(90deg, #f8fafc, transparent);
`;

const FadeRight = styled(Fade)`
  right: 0;
  background: linear-gradient(270deg, #f8fafc, transparent);
`;

const Track = styled.div<{
  $animate: boolean;
  $pauseOnHover: boolean;
  $reverse?: boolean;
}>`
  --tSpeed: 34s;

  display: flex;
  gap: 16px;
  width: max-content;
  padding: 10px 54px;

  ${({ $animate, $reverse }) =>
    $animate &&
    css`
      animation: ${$reverse ? marqueeRight : marqueeLeft} var(--tSpeed)
        linear infinite;
    `}

  ${({ $pauseOnHover }) =>
    $pauseOnHover &&
    css`
      &:hover {
        animation-play-state: paused;
      }
    `}
`;

const Card = styled.article`
  flex: 0 0 auto;
  width: clamp(260px, 28vw, 420px);
  border-radius: 20px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Quote = styled.p`
  margin: 0;
  font-weight: 850;
  line-height: 1.6;
`;

const Meta = styled.div`
  margin-top: auto;
  display: flex;
  gap: 12px;
`;

const Avatar = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-weight: 950;
  background: rgba(46, 204, 113, 0.18);
`;

const Who = styled.div`
  min-width: 0;
`;

const WhoName = styled.div`
  font-weight: 950;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const WhoRole = styled.div`
  font-size: 13px;
  color: var(--muted, #64748b);
`;
