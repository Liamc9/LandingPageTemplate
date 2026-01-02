// src/components/Hero.tsx
import { useMemo } from "react";
import styled from "styled-components";

export type HeroBrand = {
  name: string;
  heroHeading: string; // can include \n
  heroSub: string;
  logoSrc?: string;
};

export type HeroStores = {
  appleUrl?: string;
  playUrl?: string;
};

export type HeroLinks = {
  getStartedUrl?: string;
};

export type HeroAssets = {
  mockupSrc?: string;
  appStoreBadgeSrc?: string;
  playBadgeSrc?: string;
  trustLogos?: string[];
};

export type HeroProps = {
  id?: string;
  brand: HeroBrand;
  stores: HeroStores;
  links: HeroLinks;
  assets?: HeroAssets;

  /** resolved URLs (so Hero has no knowledge of Vite asset globbing) */
  logoUrl?: string;
  mockupUrl?: string;
  appBadgeUrl?: string;
  playBadgeUrl?: string;
  trustLogoUrls?: string[];
};

export default function Hero({
  id = "top",
  brand,
  stores,
  links,
  //logoUrl, // currently unused in this component but kept for future
  mockupUrl,
  appBadgeUrl,
  playBadgeUrl,
  trustLogoUrls,
}: HeroProps) {
  const hasApple = !!stores.appleUrl;
  const hasPlay = !!stores.playUrl;

  const headingLines = useMemo(() => brand.heroHeading.split("\n"), [brand.heroHeading]);
  const logos = useMemo(() => trustLogoUrls ?? [], [trustLogoUrls]);

  return (
    <Section id={id} aria-label="Hero">
      <Shell>
        <Inner>
          <Copy data-reveal>
            <Badge>
              <Dot aria-hidden="true" />
              Built for makers. Designed to convert.
            </Badge>

            <H1>
              {headingLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < headingLines.length - 1 ? <br /> : null}
                </span>
              ))}
            </H1>

            <HeroSub>{brand.heroSub}</HeroSub>

            <Actions>
              <PrimaryBtn href={links.getStartedUrl ?? "#download"}>Get started</PrimaryBtn>
              <GhostBtn href="#product">See how it works</GhostBtn>
            </Actions>

            <CtaRow id="download" aria-label="Download the app">
              {hasApple && (
                <StoreLink href={stores.appleUrl} target="_blank" rel="noreferrer" aria-label="Download on the App Store">
                  {appBadgeUrl ? <StoreBadge src={appBadgeUrl} alt="Download on the App Store" /> : <AppleBadgeFallback />}
                </StoreLink>
              )}

              {hasPlay && (
                <StoreLink href={stores.playUrl} target="_blank" rel="noreferrer" aria-label="Get it on Google Play">
                  {playBadgeUrl ? <StoreBadge src={playBadgeUrl} alt="Get it on Google Play" /> : <PlayIcon />}
                </StoreLink>
              )}

              <MicroCopy>
                <Check aria-hidden="true">✓</Check>
                No setup. No code. Start listing today.
              </MicroCopy>
            </CtaRow>
          </Copy>

          <Visual data-reveal>
            <Phone>
              <Notch />
              {mockupUrl ? <Screen src={mockupUrl} alt="App preview" loading="eager" /> : null}
              <Shine aria-hidden="true" />
            </Phone>

            <BlobA aria-hidden="true" />
            <BlobB aria-hidden="true" />
          </Visual>
        </Inner>

        {logos.length ? (
          <MarqueeWrap aria-label="As seen in" data-reveal>
            <MarqueeTrack>
              {[0, 1].map((loop) => (
                <MarqueeRow key={loop} aria-hidden={loop === 1}>
                  {logos.map((src, i) => (
                    <LogoImg key={`${loop}-${i}`} src={src} alt={`Logo ${i + 1}`} loading="lazy" />
                  ))}
                </MarqueeRow>
              ))}
            </MarqueeTrack>
          </MarqueeWrap>
        ) : null}
      </Shell>
    </Section>
  );
}

/* ─────────────────────────────────────────────────────────
   Styled Components (tokenized)
────────────────────────────────────────────────────────── */

const Section = styled.section`
  position: relative;
  overflow: hidden;

  /* Use global theme tints (from styles.css) */
  background: linear-gradient(180deg, var(--tint-a, rgba(46, 204, 113, 0.06)) 0%, rgba(0, 0, 0, 0) 100%);
`;

const Shell = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 0 var(--pad, 20px);
`;

const Inner = styled.div`
  padding: 52px 0 56px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 48px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 34px;
    padding: 54px 0 44px;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;

  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text, #0f172a);

  background: color-mix(in srgb, var(--primary, #2ecc71) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--primary, #2ecc71) 22%, transparent);
  padding: 8px 10px;
  border-radius: 999px;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--primary, #2ecc71);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--primary, #2ecc71) 18%, transparent);
`;

const H1 = styled.h1`
  font-size: clamp(38px, 6vw, 68px);
  line-height: 1.05;
  margin: 0;
  font-weight: 950;
  letter-spacing: -0.03em;
  color: var(--text, #0f172a);

  @media (max-width: 900px) {
    font-size: clamp(34px, 8vw, 56px);
  }
`;

const HeroSub = styled.p`
  color: var(--muted, #64748b);
  font-size: 19px;
  max-width: 56ch;
  margin: 0;
  line-height: 1.6;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 4px;
`;

const BtnBase = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  text-decoration: none;

  border-radius: var(--r-md, 14px);
  padding: 12px 14px;
  font-weight: 900;
  letter-spacing: -0.01em;

  border: 1px solid transparent;
  transition: transform 0.15s ease, box-shadow 0.2s ease, background-color 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--focus-ring, rgba(46, 204, 113, 0.35));
  }
`;

const PrimaryBtn = styled(BtnBase)`
  color: var(--btn-text, var(--primaryText, #0b1220));
  background: var(--btn-primary-bg, linear-gradient(180deg, rgba(46, 204, 113, 0.95), rgba(46, 204, 113, 0.8)));
  border-color: var(--btn-primary-br, rgba(46, 204, 113, 0.55));
  box-shadow: var(--btn-primary-shadow, 0 12px 22px rgba(46, 204, 113, 0.18)), 0 2px 6px rgba(2, 6, 23, 0.06);

  &:hover {
    filter: saturate(1.05);
    box-shadow: var(--btn-primary-shadow-hover, 0 18px 28px rgba(46, 204, 113, 0.22)), 0 2px 8px rgba(2, 6, 23, 0.08);
  }
`;

const GhostBtn = styled(BtnBase)`
  color: var(--text, #0f172a);
  background: var(--btn-ghost-bg, rgba(255, 255, 255, 0.72));
  border-color: var(--btn-ghost-br, rgba(15, 23, 42, 0.1));
  box-shadow: var(--btn-ghost-shadow, var(--shadow-sm, 0 10px 22px rgba(2, 6, 23, 0.05)));

  &:hover {
    background: var(--btn-ghost-bg-hover, rgba(255, 255, 255, 0.92));
    box-shadow: var(--btn-ghost-shadow-hover, 0 16px 26px rgba(2, 6, 23, 0.08));
  }
`;

const CtaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 6px;
`;

const StoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--focus-ring, rgba(46, 204, 113, 0.35));
  }
`;

const StoreBadge = styled.img`
  display: block;
  height: 58px;
  width: auto;
  border-radius: 14px;
`;

const MicroCopy = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: var(--muted, #64748b);
  font-weight: 800;
  font-size: 13px;

  padding: 10px 12px;
  border-radius: 999px;

  background: color-mix(in srgb, var(--surface, #fff) 78%, transparent);
  border: 1px solid var(--divider, rgba(15, 23, 42, 0.08));
  box-shadow: var(--shadow-sm, 0 10px 18px rgba(2, 6, 23, 0.05));
`;

const Check = styled.span`
  width: 20px;
  height: 20px;
  border-radius: 999px;
  display: grid;
  place-items: center;

  background: color-mix(in srgb, var(--primary, #2ecc71) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--primary, #2ecc71) 22%, transparent);
  color: var(--text, #0f172a);
`;

const Visual = styled.div`
  position: relative;
  min-height: 460px;
  display: grid;
  place-items: center;

  @media (max-width: 900px) {
    min-height: 420px;
  }
`;

const Phone = styled.div`
  position: relative;
  width: min(340px, 85%);
  aspect-ratio: 9/19;

  border: 1px solid var(--card-br, rgba(15, 23, 42, 0.1));
  border-radius: 30px;
  background: var(--surface, #fff);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(0, 0, 0, 0.04);
  overflow: hidden;
`;

const Notch = styled.div`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 38%;
  height: 12px;

  /* use text token instead of hard-coded black */
  background: var(--text, #0f172a);
  border-radius: 0 0 12px 12px;
  opacity: 0.92;
  z-index: 2;
`;

const Screen = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Shine = styled.div`
  position: absolute;
  inset: -40% -10% auto auto;
  width: 70%;
  height: 70%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.65), transparent 55%);
  transform: rotate(18deg);
  opacity: 0.55;
  pointer-events: none;
`;

const Blob = styled.div`
  position: absolute;
  filter: blur(70px);
  opacity: 0.25;
  z-index: -1;
`;

const BlobA = styled(Blob)`
  width: 420px;
  height: 420px;
  top: -80px;
  right: -80px;
  background: radial-gradient(circle at 30% 30%, var(--blob-a, var(--primary, #2ecc71)), transparent 60%);
`;

const BlobB = styled(Blob)`
  width: 360px;
  height: 360px;
  bottom: -100px;
  left: -40px;
  background: radial-gradient(circle at 70% 70%, var(--blob-b, color-mix(in srgb, var(--primary, #2ecc71) 45%, #ffffff)));
`;

const MarqueeWrap = styled.div`
  padding: 0 0 36px;
`;

const MarqueeTrack = styled.div`
  border: 1px solid var(--divider, rgba(15, 23, 42, 0.08));
  background: color-mix(in srgb, var(--surface, #fff) 65%, transparent);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-sm, 0 10px 22px rgba(2, 6, 23, 0.05));
  white-space: nowrap;
`;

const MarqueeRow = styled.div`
  display: inline-flex;
  gap: 34px;
  align-items: center;
  padding: 16px 18px;
  animation: marquee 22s linear infinite;

  ${MarqueeTrack}:hover & {
    animation-play-state: paused;
  }

  @keyframes marquee {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }
`;

const LogoImg = styled.img`
  height: 22px;
  width: auto;
  filter: grayscale(1) contrast(0.9);
  opacity: 0.85;
`;

/* ─────────────────────────────────────────────────────────
   Fallback badges
────────────────────────────────────────────────────────── */

function PlayIcon() {
  return (
    <svg
      width="182"
      height="54"
      viewBox="0 0 182 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", height: 58, width: "auto" }}
    >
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
    <svg
      width="150"
      height="44"
      viewBox="0 0 150 44"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", height: 58, width: "auto", borderRadius: 14 }}
    >
      <rect width="150" height="44" rx="12" fill="#000" />
      <text x="16" y="27" fontFamily="Inter, system-ui" fontSize="14" fontWeight="700" fill="#fff">
        Download on the App Store
      </text>
    </svg>
  );
}
