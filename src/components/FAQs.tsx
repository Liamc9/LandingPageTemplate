// src/components/FAQ.tsx
import styled from "styled-components";

export type FAQItem = { q: string; a: string };

export type FAQProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  brandName: string;
  items: FAQItem[];
};

export default function FAQ({ id = "faq", title = "Questions, answered", subtitle, brandName, items }: FAQProps) {
  if (!items?.length) return null;

  return (
    <Section id={id} className="anchor" aria-labelledby="faq-title">
      <Container>
        <Head>
          <div>
            <Title id="faq-title">{title}</Title>
            <Sub>
              {subtitle ??
                `Everything you need to know about ${brandName}. If you can’t find what you’re looking for, contact us.`}
            </Sub>
          </div>
        </Head>

        <Grid aria-label="FAQs">
          {items.map((item, idx) => (
            <Item key={idx}>
              <Summary>
                <Question>{item.q}</Question>
                <Icon aria-hidden="true">+</Icon>
              </Summary>
              <Answer>
                <p>{item.a}</p>
              </Answer>
            </Item>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

const Section = styled.section`
  padding: 84px 0;
  border-top: 1px solid var(--divider, rgba(15, 23, 42, 0.06));
  background: var(--surface, #fff);
`;

const Container = styled.div`
  max-width: var(--max, 1120px);
  margin: 0 auto;
  padding: 0 var(--pad, 20px);
`;

const Head = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 16px;

  @media (max-width: 900px) {
    align-items: flex-start;
  }
`;

const Title = styled.h2`
  margin: 12px 0 8px;
  font-size: clamp(22px, 3.4vw, 30px);
  line-height: 1.1;
  letter-spacing: -0.02em;
  font-weight: 950;
  max-width: 60ch;
  color: var(--text, #0f172a);
`;

const Sub = styled.p`
  margin: 0;
  color: var(--muted, #64748b);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.7;
  max-width: 76ch;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin: 0 auto;
`;

const Summary = styled.summary`
  cursor: pointer;
  list-style: none;
  padding: 14px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-weight: 950;
  color: var(--text, #0f172a);

  &::-webkit-details-marker {
    display: none;
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--focus-ring, rgba(46, 204, 113, 0.35));
    border-radius: 12px;
  }
`;

const Question = styled.span`
  min-width: 0;
`;

/** ✅ Declare Icon BEFORE Item because Item references it */
const Icon = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 950;

  color: var(--text, #0f172a);
  background: color-mix(in srgb, var(--primary, #2ecc71) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--primary, #2ecc71) 24%, transparent);

  transition: transform 0.2s ease;
  flex: 0 0 auto;
`;

const Item = styled.details`
  border: 1px solid var(--card-br, rgba(15, 23, 42, 0.1));
  border-radius: var(--r-md, 16px);
  background: var(--card-bg, rgba(255, 255, 255, 0.78));
  box-shadow: var(--shadow-sm, 0 10px 22px rgba(2, 6, 23, 0.05));
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

  &[open] {
    border-color: color-mix(in srgb, var(--primary, #2ecc71) 32%, transparent);
    box-shadow: var(--shadow-md, 0 16px 28px rgba(2, 6, 23, 0.08));
    transform: translateY(-1px);
  }

  &[open] ${Icon} {
    transform: rotate(45deg);
  }
`;

const Answer = styled.div`
  padding: 0 16px 14px;

  p {
    margin: 0;
    color: var(--muted, #64748b);
    line-height: 1.7;
    font-weight: 700;
  }
`;
