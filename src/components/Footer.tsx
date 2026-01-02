// src/components/Footer.tsx
import styled from "styled-components";

type FooterSocialLinks = {
  instagram?: string;
  twitter?: string;
  tiktok?: string;
  linkedin?: string;
};

type FooterLinks = {
  privacyUrl: string;
  termsUrl: string;
  contactEmail: string;
  social?: FooterSocialLinks;
};

type FooterStores = {
  appleUrl?: string;
  playUrl?: string;
};

export type FooterProps = {
  brandName: string;
  logoSrc?: string; // resolved URL or undefined
  appStoreBadgeSrc?: string; // resolved URL or undefined
  playBadgeSrc?: string; // resolved URL or undefined
  stores: FooterStores;
  links: FooterLinks;
  blurb?: string;
  onBackToTopHref?: string; // default "#top"
};

export default function Footer({
  brandName,
  logoSrc,
  appStoreBadgeSrc,
  playBadgeSrc,
  stores,
  links,
  blurb = "Sell from your home in minutes. Secure payments, local discovery, and a clean storefront—without the hassle.",
  onBackToTopHref = "#top",
}: FooterProps) {
  const hasApple = !!stores.appleUrl;
  const hasPlay = !!stores.playUrl;

  return (
    <Shell aria-label="Footer">
      <TopRow>
        <Inner>
          <Brand>
            <LogoLink href={onBackToTopHref} aria-label={`${brandName} home`}>
              {logoSrc ? <LogoImg src={logoSrc} alt={`${brandName} logo`} /> : <Mark aria-hidden="true" />}
              <Name>{brandName}</Name>
            </LogoLink>
            <Blurb>{blurb}</Blurb>
          </Brand>

          <Right>
            <Downloads aria-label="Get the app">
              {hasApple && (
                <StoreLink href={stores.appleUrl!} target="_blank" rel="noreferrer">
                  {appStoreBadgeSrc ? (
                    <StoreBadge src={appStoreBadgeSrc} alt="Download on the App Store" />
                  ) : (
                    <AppleBadgeFallback />
                  )}
                </StoreLink>
              )}

              {hasPlay && (
                <StoreLink href={stores.playUrl!} target="_blank" rel="noreferrer">
                  {playBadgeSrc ? <StoreBadge src={playBadgeSrc} alt="Get it on Google Play" /> : <PlayIcon />}
                </StoreLink>
              )}
            </Downloads>

            {!!links.social && (
              <Socials aria-label="Social media">
                {links.social.instagram && (
                  <IconLink href={links.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                    <InstagramIcon />
                  </IconLink>
                )}
                {links.social.twitter && (
                  <IconLink href={links.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter">
                    <TwitterIcon />
                  </IconLink>
                )}
                {links.social.tiktok && (
                  <IconLink href={links.social.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
                    <TikTokIcon />
                  </IconLink>
                )}
                {links.social.linkedin && (
                  <IconLink href={links.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <LinkedInIcon />
                  </IconLink>
                )}
              </Socials>
            )}
          </Right>
        </Inner>
      </TopRow>

      <BottomRow>
        <BottomInner>
          <Copyright>
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </Copyright>

          <BottomLinks>
            <BottomA href={links.privacyUrl}>Privacy</BottomA>
            <Dot aria-hidden="true">•</Dot>
            <BottomA href={links.termsUrl}>Terms</BottomA>
            <Dot aria-hidden="true">•</Dot>
            <BottomA href={`mailto:${links.contactEmail}`}>Contact</BottomA>
          </BottomLinks>
        </BottomInner>
      </BottomRow>
    </Shell>
  );
}

/* ─────────────────────────────────────────────────────────
   Styled Components
────────────────────────────────────────────────────────── */

const Shell = styled.footer`
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(15, 23, 42, 0.08);
  background: radial-gradient(900px 420px at 10% 20%, rgba(46, 204, 113, 0.1), transparent 60%),
    radial-gradient(700px 360px at 100% 0%, rgba(132, 250, 176, 0.1), transparent 60%),
    linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);

  &::before {
    content: "";
    position: absolute;
    inset: -1px 0 auto 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(46, 204, 113, 0.35), transparent);
  }
`;

const TopRow = styled.div``;

const Inner = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 56px var(--pad, 20px) 34px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 32px;
  align-items: start;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 44px var(--pad, 14px) 26px;
  }
`;

const Brand = styled.div``;

const LogoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  width: fit-content;
`;

const LogoImg = styled.img`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: block;
  object-fit: contain;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(2, 6, 23, 0.06), 0 8px 20px rgba(2, 6, 23, 0.08);
`;

const Mark = styled.span`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: block;
  background: var(--primary, #2ecc71);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.75), 0 8px 20px rgba(2, 6, 23, 0.08);
`;

const Name = styled.span`
  font-weight: 950;
  letter-spacing: -0.02em;
  font-size: 20px;
  color: #0b1220;
`;

const Blurb = styled.p`
  margin: 14px 0 0;
  color: #475569;
  line-height: 1.7;
  max-width: 56ch;
  font-size: 15px;
`;

const Right = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;

  @media (max-width: 760px) {
    align-items: flex-start;
  }
`;

const Downloads = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
`;

const StoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const StoreBadge = styled.img`
  height: 44px;
  width: auto;
  display: block;
  transition: transform 0.15s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    filter: saturate(1.05);
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const IconLink = styled.a`
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  color: #0b1220;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(15, 23, 42, 0.1);
  box-shadow: 0 6px 14px rgba(2, 6, 23, 0.06);
  transition: transform 0.15s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.95);
    box-shadow: 0 12px 22px rgba(2, 6, 23, 0.1);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35);
  }
`;

const BottomRow = styled.div`
  border-top: 1px solid rgba(15, 23, 42, 0.08);
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(10px) saturate(120%);
`;

const BottomInner = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 14px var(--pad, 20px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: #475569;
  font-size: 13px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Copyright = styled.span``;

const BottomLinks = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

const BottomA = styled.a`
  text-decoration: none;
  color: #334155;
  font-weight: 800;

  &:hover {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35);
    border-radius: 8px;
  }
`;

const Dot = styled.span`
  opacity: 0.55;
`;

/* ─────────────────────────────────────────────────────────
   Inline SVG fallbacks (kept local to Footer)
────────────────────────────────────────────────────────── */

function PlayIcon() {
  return (
    <svg width="182" height="54" viewBox="0 0 182 54" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 44, width: "auto", display: "block" }}>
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
    <svg width="150" height="44" viewBox="0 0 150 44" xmlns="http://www.w3.org/2000/svg" style={{ height: 44, width: "auto", display: "block" }}>
      <rect width="150" height="44" rx="12" fill="#000" />
      <text x="16" y="27" fontFamily="Inter, system-ui" fontSize="14" fontWeight="700" fill="#fff">
        Download on the App Store
      </text>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M23 4.8a9.3 9.3 0 0 1-2.7.7 4.7 4.7 0 0 0 2-2.6 9.4 9.4 0 0 1-3 1.1 4.7 4.7 0 0 0-8 4.3A13.3 13.3 0 0 1 1.6 3.2a4.7 4.7 0 0 0 1.5 6.3 4.6 4.6 0 0 1-2.1-.6v.1a4.7 4.7 0 0 0 3.8 4.6 4.7 4.7 0 0 1-2.1.1 4.7 4.7 0 0 0 4.4 3.3A9.4 9.4 0 0 1 0 19.5a13.3 13.3 0 0 0 7.2 2.1c8.6 0 13.3-7.1 13.3-13.3v-.6A9.4 9.4 0 0 0 23 4.8z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M16 3a5.4 5.4 0 0 0 4 1.7v3.3a8.7 8.7 0 0 1-4-1.1v7.2a5.9 5.9 0 1 1-5.9-5.9c.4 0 .8 0 1.2.1v3.3a2.6 2.6 0 1 0 1.9 2.5V3h2.8z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 8.98h4v12H3zM9 8.98h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2.1c4.1 0 4.9 2.7 4.9 6.2v6.3h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.7H9z" />
    </svg>
  );
}
