// src/components/Team.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";

export type TeamMember = {
  name: string;
  role: string;
  blurb?: string;
  imageSrc?: string;
};

export type TeamProps = {
  title?: string;
  subtitle?: string;
  members: TeamMember[];
};

export default function Team({
  title = "Meet the team",
  subtitle = "A small team obsessed with craft, trust, and making local selling feel modern.",
  members,
}: TeamProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const items = useMemo(() => members ?? [], [members]);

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
  }, [items.length]);

  const scrollByCards = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    // Scroll by ~1 card width (card + gap). Robust across breakpoints.
    const firstCard = el.querySelector<HTMLElement>("[data-team-card]");
    const cardW = firstCard?.offsetWidth ?? 260;
    const gap = 14;
    const amount = (cardW + gap) * 1.2;

    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  if (!items.length) return null;

  return (
    <Section aria-label="Team" data-reveal>
      <Shell>
        <Head>
          <HeadText>
            <H3>{title}</H3>
            <Sub>{subtitle}</Sub>
          </HeadText>

          <Controls aria-label="Team carousel controls">
            <IconButton
              type="button"
              onClick={() => scrollByCards(-1)}
              disabled={!canLeft}
              aria-label="Scroll team left"
              title="Scroll left"
            >
              ‹
            </IconButton>
            <IconButton
              type="button"
              onClick={() => scrollByCards(1)}
              disabled={!canRight}
              aria-label="Scroll team right"
              title="Scroll right"
            >
              ›
            </IconButton>
          </Controls>
        </Head>

        <Rail aria-label="Team carousel">
          <FadeLeft aria-hidden="true" />
          <FadeRight aria-hidden="true" />

          <Scroller ref={scrollerRef} role="list" tabIndex={0}>
            {items.map((m, idx) => (
              <Card key={`${m.name}-${idx}`} role="listitem" data-team-card>
                <AvatarWrap aria-hidden={!m.imageSrc}>
                  {m.imageSrc ? (
                    <AvatarImg src={m.imageSrc} alt={`${m.name} profile`} loading="lazy" />
                  ) : (
                    <AvatarFallback aria-hidden="true">
                      {m.name.slice(0, 1).toUpperCase()}
                    </AvatarFallback>
                  )}
                </AvatarWrap>

                <Name title={m.name}>{m.name}</Name>
                <Role title={m.role}>{m.role}</Role>
                {m.blurb ? <Blurb>{m.blurb}</Blurb> : null}
              </Card>
            ))}
          </Scroller>
        </Rail>
      </Shell>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Styled Components
────────────────────────────────────────────────────────── */

const Section = styled.section`
  margin-top: 6px;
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

  margin-bottom: 12px;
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

  transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease,
    opacity 0.2s ease;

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

  /* Better touch target on small screens */
  @media (max-width: 520px) {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    font-size: 24px;
  }
`;

const H3 = styled.h3`
  margin: 0 0 6px;
  font-size: clamp(18px, 2.2vw, 22px);
  letter-spacing: -0.02em;
  font-weight: 950;
`;

const Sub = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  font-weight: 700;
  line-height: 1.7;
`;

const Rail = styled.div`
  position: relative;
  overflow: hidden;
  padding: 8px 0 10px;
  border-radius: 20px;

  @media (max-width: 760px) {
    border-radius: 18px;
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

  /* Keep cards away from fades */
  padding: 8px 54px 10px;

  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  scroll-behavior: smooth;

  /* Optional: makes it feel nicer on desktop */
  cursor: grab;
  &:active {
    cursor: grabbing;
  }

  /* Focus outline for keyboard users */
  &:focus {
    outline: none;
  }
  &:focus-visible {
    outline: 2px solid rgba(46, 204, 113, 0.45);
    outline-offset: 4px;
    border-radius: 16px;
  }

  @media (max-width: 760px) {
    padding: 8px 8px 10px;
    gap: 12px;
    scroll-snap-type: x proximity;
  }

  @media (max-width: 420px) {
    padding: 8px 6px 10px;
  }
`;

const Card = styled.article`
  flex: 0 0 auto;

  width: clamp(210px, 60vw, 280px);
  scroll-snap-align: start;

  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  border-radius: 20px;
  box-shadow: 0 16px 36px rgba(2, 6, 23, 0.06);
  padding: 18px 16px 16px;

  display: grid;
  justify-items: center;
  text-align: center;
  gap: 8px;

  transition: transform 0.18s ease, box-shadow 0.22s ease, border-color 0.22s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 38px rgba(2, 6, 23, 0.09);
    border-color: rgba(46, 204, 113, 0.3);
  }

  @media (max-width: 760px) {
    border-radius: 18px;
    width: clamp(220px, 78vw, 320px);
  }

  @media (max-width: 420px) {
    width: clamp(220px, 88vw, 360px);
  }
`;

const AvatarWrap = styled.div`
  width: 84px;
  height: 84px;
  border-radius: 999px;
  overflow: hidden;

  display: grid;
  place-items: center;

  background: linear-gradient(180deg, rgba(46, 204, 113, 0.18), rgba(46, 204, 113, 0.1));
  border: 1px solid rgba(46, 204, 113, 0.24);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6), 0 12px 26px rgba(2, 6, 23, 0.08);
`;

const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const AvatarFallback = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;

  font-weight: 950;
  font-size: 28px;
  color: #0b1220;
`;

const Name = styled.div`
  font-weight: 950;
  letter-spacing: -0.01em;
  color: #0b1220;
  line-height: 1.1;
  margin-top: 2px;

  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Role = styled.div`
  color: var(--muted, #64748b);
  font-weight: 800;
  font-size: 13px;
  line-height: 1.2;

  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Blurb = styled.p`
  margin: 6px 0 0;
  color: #334155;
  font-weight: 750;
  line-height: 1.6;
`;
