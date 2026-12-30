import { Check, X } from 'lucide-react';
import { keieiJuku } from '@/data/keieiJukuContent';

const Section = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
  <section className="kj-sec">
    <div className="wrap">
      <div className="sec-head">
        <h2>{heading}</h2>
      </div>
      {children}
    </div>
  </section>
);

/** 甲・乙に共通の本文セクション（「こんな経営者のためのラボです」〜「よくある質問」）。 */
const KeieiJukuSections = () => {
  const { audience, goals, process, learning, scope, why, faq } = keieiJuku;

  return (
    <>
      <Section heading={audience.heading}>
        <ul className="kj-grid kj-grid-2">
          {audience.items.map((item) => (
            <li key={item} className="svc-card kj-row">
              <Check size={20} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section heading={goals.heading}>
        <p className="kj-text">{goals.body}</p>
        <ol className="kj-grid kj-grid-3">
          {goals.items.map((item, i) => (
            <li key={item.title} className="svc-card">
              <span className="svc-no">{String(i + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              {item.text && <p>{item.text}</p>}
            </li>
          ))}
        </ol>
        <p className="kj-note">{goals.note}</p>
      </Section>

      <Section heading={process.heading}>
        <div className="kj-grid kj-grid-3">
          {process.steps.map((step) => (
            <div key={step.period} className="svc-card">
              <span className="svc-no">{step.period}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={learning.heading}>
        <p className="kj-text">{learning.body}</p>
        <div className="svc-card is-featured kj-narrow">
          <span className="svc-no">{learning.questionLabel}</span>
          <blockquote className="kj-quote">{learning.question}</blockquote>
        </div>
      </Section>

      <Section heading={scope.heading}>
        <div className="kj-grid kj-grid-2">
          <div className="svc-card">
            <h3>{scope.doTitle}</h3>
            <ul className="kj-list">
              {scope.doItems.map((item) => (
                <li key={item}>
                  <Check size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="svc-card">
            <h3>{scope.dontTitle}</h3>
            <ul className="kj-list">
              {scope.dontItems.map((item) => (
                <li key={item}>
                  <X className="kj-x" size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="kj-foot">{scope.footer}</p>
      </Section>

      <Section heading={why.heading}>
        <div className="kj-grid kj-grid-2">
          {why.items.map((item) => (
            <div key={item.title} className="svc-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={faq.heading}>
        <div className="kj-faq">
          {faq.items.map((item) => (
            <details key={item.q}>
              <summary>Q. {item.q}</summary>
              <p>A. {item.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
};

export default KeieiJukuSections;
