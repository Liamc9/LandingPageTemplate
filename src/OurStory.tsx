// src/components/OurStory.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";

type StoryCard =
  | { title: string; text: string; bullets?: never }
  | { title: string; bullets: string[]; text?: never };

export type OurStoryProps = {
  brandName: string;
  title?: string;
  subtitle?: string;
  cards?: StoryCard[];
};

export default function OurStory({
  brandName,
  title = "Our story",
  subtitle = `${brandName} started as a simple idea: make it easier for talented people to sell locally without turning it into a full-time job.`,
  cards,
}: OurStoryProps) {
  const storyRef = useRef<HTMLDivElement | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const storyCards = useMemo<StoryCard[]>(
    () =>
      cards ?? [
        { title: "The idea", text: "We noticed talented makers struggling with the business side of selling locally." },
        { title: "The problem", bullets: ["Setup was complex", "Payments were unreliable", "No local discovery"] },
        { title: "The solution", text: "A simple platform that handles everything, so creators can focus on what they do best." },
      ],
    [cards]
  );

  useEffect(() => {
    const el = storyRef.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      const eps = 2;
      setAtStart(left <= eps);
      setAtEnd(left >= max - eps);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Section id="story" aria-labelledby="story-title" data-reveal>
      <Shell>
        <Head>
          <Title id="story-title">{title}</Title>
          <Sub>{subtitle}</Sub>
        </Head>

        {/* Key change: container-clipped rail (no full-bleed). */}
        <Rail>
          <FadeLeft $hidden={atStart} aria-hidden="true" />
          <FadeRight $hidden={atEnd} aria-hidden="true" />

          <Track ref={storyRef} aria-label="Our story">
            {storyCards.map((c, i) => (
              <Slide key={`${c.title}-${i}`}>
                <Media aria-hidden="true">
                  <MediaPh />
                  <MediaMark />
                </Media>

                <Panel>
                  <Kicker>{c.title}</Kicker>

                  {"bullets" in c && c.bullets?.length ? (
                    <List>
                      {c.bullets.map((b) => (
                        <ListItem key={b}>
                          <Dot aria-hidden="true" />
                          <span>{b}</span>
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <P>{"text" in c ? c.text : ""}</P>
                  )}
                </Panel>
              </Slide>
            ))}
          </Track>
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
  gap: 10px;
  max-width: 78ch;
  margin-bottom: 14px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: clamp(22px, 3.4vw, 30px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 950;
  color: #0b1220;
`;

const Sub = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  font-weight: 700;
  line-height: 1.7;
  font-size: 15px;
  max-width: 76ch;
`;

const Rail = styled.div`
  position: relative;
  overflow: hidden; /* critical: clip within container */
  border-radius: 20px; /* makes clipping feel intentional */
  padding: 8px 0 10px;
`;

const FadeBase = styled.div<{ $hidden?: boolean }>`
  position: absolute;
  top: 0;
  bottom: 0;
  width: 54px;
  pointer-events: none;
  z-index: 2;
  opacity: ${(p) => (p.$hidden ? 0 : 1)};
  transition: opacity 160ms ease;

  @media (max-width: 760px) {
    display: none;
  }
`;

const FadeLeft = styled(FadeBase)`
  left: 0;
  background: linear-gradient(90deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0));
`;

const FadeRight = styled(FadeBase)`
  right: 0;
  background: linear-gradient(270deg, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0));
`;

const Track = styled.div`
  display: flex;
  gap: 16px;

  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;

  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;

  /* Keep slides away from fades on desktop */
  padding: 10px 54px 14px;

  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }

  @media (max-width: 760px) {
    padding: 10px 10px 14px;
    gap: 12px;
    scroll-snap-type: x proximity;
  }
`;

const Slide = styled.article`
  flex: 0 0 auto;
  width: clamp(320px, 82vw, 980px);
  scroll-snap-align: start;

  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 14px;

  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(15, 23, 42, 0.1);
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 18px 44px rgba(2, 6, 23, 0.08);

  transition: transform 0.18s ease, box-shadow 0.22s ease, border-color 0.22s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 22px 54px rgba(2, 6, 23, 0.11);
    border-color: rgba(46, 204, 113, 0.3);
  }

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 760px) {
    width: clamp(260px, 88vw, 520px);
    border-radius: 22px;
  }
`;

const Media = styled.div`
  position: relative;
  min-height: 300px;
  background: rgba(15, 23, 42, 0.04);

  @media (max-width: 980px) {
    min-height: 240px;
  }
`;

const MediaPh = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 25% 30%, rgba(46, 204, 113, 0.28), transparent 55%),
    radial-gradient(circle at 70% 70%, rgba(132, 250, 176, 0.22), transparent 60%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(248, 250, 252, 0.9));
`;

const MediaMark = styled.div`
  position: absolute;
  left: 16px;
  bottom: 16px;
  width: 140px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: rgba(255, 255, 255, 0.7);
  box-shadow: 0 10px 22px rgba(2, 6, 23, 0.05);
`;

const Panel = styled.div`
  padding: 18px 18px 16px;
  display: grid;
  align-content: start;
  gap: 10px;

  @media (max-width: 760px) {
    padding: 16px;
  }
`;

const Kicker = styled.div`
  font-weight: 950;
  letter-spacing: -0.02em;
  font-size: 16px;
  color: #0b1220;
`;

const P = styled.p`
  margin: 0;
  color: #334155;
  font-weight: 750;
  line-height: 1.7;
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
  color: #334155;
  font-weight: 750;
  line-height: 1.7;
`;

const ListItem = styled.li`
  display: grid;
  grid-template-columns: 12px 1fr;
  gap: 10px;
  align-items: start;
`;

const Dot = styled.span`
  width: 10px;
  height: 10px;
  margin-top: 7px;
  border-radius: 999px;
  background: rgba(46, 204, 113, 0.35);
  border: 1px solid rgba(46, 204, 113, 0.35);
`;
