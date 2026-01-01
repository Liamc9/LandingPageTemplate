// src/components/TopNav.tsx
import React from "react";
import styled, { css } from "styled-components";

export type TopNavLink = { label: string; href: string };

export type TopNavProps = {
  brandName: string;
  logoUrl?: string;

  links?: TopNavLink[];

  /** Right-side buttons (optional) */
  loginLabel?: string;
  loginHref?: string;
  ctaLabel?: string;
  ctaHref?: string;

  /** Make nav sticky (default true) */
  sticky?: boolean;
};

export default function TopNav({
  brandName,
  logoUrl,
  links = [
    { label: "Home", href: "#top" },
    { label: "Product", href: "#product" },
    { label: "Pricing", href: "#pricing" },
  ],
  loginLabel = "Login",
  loginHref = "#",
  ctaLabel = "Get started",
  ctaHref = "#download",
  sticky = true,
}: TopNavProps) {
  return (
    <Nav $sticky={sticky} aria-label="Primary">
      <Inner>
        <Brand href="#top" aria-label={`${brandName} home`}>
          {logoUrl ? <LogoImg src={logoUrl} alt={`${brandName} logo`} /> : <LogoFallback aria-hidden="true" />}
          <BrandName>{brandName}</BrandName>
        </Brand>

        <Links aria-label="Site">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
        </Links>

        <Ctas aria-label="Account actions">
          <Login href={loginHref}>{loginLabel}</Login>
          <Start href={ctaHref}>{ctaLabel}</Start>
        </Ctas>
      </Inner>
    </Nav>
  );
}

/* ─────────────────────────────────────────────────────────
   Styled Components
────────────────────────────────────────────────────────── */

const Nav = styled.nav<{ $sticky: boolean }>`
  ${(p) =>
    p.$sticky
      ? css`
          position: sticky;
          top: 0;
        `
      : css`
          position: relative;
        `}

  z-index: 50;

  background: rgba(255, 255, 255, 0.72);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  backdrop-filter: blur(12px) saturate(140%);

  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
  box-shadow: 0 2px 12px rgba(2, 6, 23, 0.04);
`;

const Inner = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 12px 18px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 760px) {
    padding: 10px 14px;
    gap: 10px;
  }
`;

const Brand = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  min-width: 0;

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35);
    border-radius: 10px;
  }
`;

const LogoFallback = styled.span`
  width: 36px;
  height: 36px;
  border-radius: 9px;
  background: var(--primary, #2ecc71);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8), 0 2px 6px rgba(2, 6, 23, 0.08);
  flex: 0 0 auto;
`;

const LogoImg = styled.img`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: block;
  object-fit: contain;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(2, 6, 23, 0.06), 0 2px 6px rgba(2, 6, 23, 0.06);
  flex: 0 0 auto;
`;

const BrandName = styled.span`
  font-weight: 900;
  letter-spacing: -0.01em;
  font-size: 28px;
  color: #0b1220;
  white-space: nowrap;

  @media (max-width: 760px) {
    font-size: 22px;
  }
`;

const Links = styled.div`
  display: inline-flex;
  gap: 14px;
  align-items: center;

  @media (max-width: 760px) {
    display: none;
  }
`;

const NavLink = styled.a`
  padding: 8px 10px;
  text-decoration: none;
  color: #334155;
  font-weight: 700;
  border-radius: 10px;

  transition: background-color 0.15s ease, transform 0.15s ease, color 0.15s ease;

  &:hover {
    background: rgba(15, 23, 42, 0.04);
    color: #0b1220;
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35);
  }
`;

const Ctas = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
`;

const Login = styled.a`
  font-size: 13px;
  font-weight: 800;
  color: #334155;
  text-decoration: none;
  padding: 8px 8px;
  border-radius: 10px;

  &:hover {
    background: rgba(15, 23, 42, 0.04);
    color: #0b1220;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35);
  }
`;

const Start = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 10px 14px;
  border-radius: 12px;

  font-weight: 900;
  text-decoration: none;
  color: #0b1220;

  background: linear-gradient(180deg, rgba(46, 204, 113, 0.95), rgba(46, 204, 113, 0.8));
  border: 1px solid rgba(46, 204, 113, 0.55);
  box-shadow: 0 10px 18px rgba(46, 204, 113, 0.18), 0 2px 6px rgba(2, 6, 23, 0.06);

  transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    filter: saturate(1.05);
    box-shadow: 0 16px 26px rgba(46, 204, 113, 0.22), 0 2px 8px rgba(2, 6, 23, 0.08);
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(46, 204, 113, 0.35), 0 16px 26px rgba(46, 204, 113, 0.22),
      0 2px 8px rgba(2, 6, 23, 0.08);
  }
`;
