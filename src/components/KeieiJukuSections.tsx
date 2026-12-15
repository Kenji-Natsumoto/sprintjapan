import { Check, X } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { keieiJuku } from '@/data/keieiJukuContent';

const Section = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
  <section className="py-12 md:py-16">
    <div className="container mx-auto px-4 max-w-5xl">
      <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">{heading}</h2>
      {children}
    </div>
  </section>
);

/** 甲・乙に共通の本文セクション（「こんな経営者のための塾です」〜「よくある質問」）。 */
const KeieiJukuSections = () => {
  const { audience, goals, process, learning, scope, why, faq } = keieiJuku;

  return (
    <>
      <Section heading={audience.heading}>
        <ul className="grid gap-4 md:grid-cols-2">
          {audience.items.map((item) => (
            <li key={item} className="glass-card p-6 flex gap-3">
              <Check className="text-primary shrink-0 mt-1" size={20} aria-hidden="true" />
              <span className="text-foreground/90 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section heading={goals.heading}>
        <p className="text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-8">{goals.body}</p>
        <ol className="grid gap-4 md:grid-cols-3">
          {goals.items.map((item, i) => (
            <li key={item.title} className="glass-card p-6">
              <span className="text-primary font-bold text-lg">{i + 1}</span>
              <h3 className="font-bold text-lg mt-2">{item.title}</h3>
              {item.text && <p className="text-foreground/80 mt-2 leading-relaxed">{item.text}</p>}
            </li>
          ))}
        </ol>
        <p className="text-xs text-muted-foreground max-w-3xl mx-auto mt-6">{goals.note}</p>
      </Section>

      <Section heading={process.heading}>
        <div className="grid gap-4 md:grid-cols-3">
          {process.steps.map((step) => (
            <div key={step.period} className="glass-card p-6">
              <p className="text-sm font-semibold text-primary">{step.period}</p>
              <h3 className="font-bold text-lg mt-2 mb-3">{step.title}</h3>
              <p className="text-foreground/80 leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={learning.heading}>
        <p className="text-foreground/80 leading-relaxed max-w-3xl mx-auto mb-8">{learning.body}</p>
        <ol className="max-w-3xl mx-auto space-y-3">
          {learning.steps.map((step, i) => (
            <li key={step} className="glass-card p-5 flex gap-4 items-start">
              <span className="w-8 h-8 shrink-0 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="text-foreground/90 leading-relaxed pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section heading={scope.heading}>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass-card p-6">
            <h3 className="font-bold text-lg mb-4">{scope.doTitle}</h3>
            <ul className="space-y-3">
              {scope.doItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="text-primary shrink-0 mt-1" size={18} aria-hidden="true" />
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-6">
            <h3 className="font-bold text-lg mb-4">{scope.dontTitle}</h3>
            <ul className="space-y-3">
              {scope.dontItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <X className="text-muted-foreground shrink-0 mt-1" size={18} aria-hidden="true" />
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-foreground/80 leading-relaxed mt-6 text-center">{scope.footer}</p>
      </Section>

      <Section heading={why.heading}>
        <div className="grid gap-4 md:grid-cols-2">
          {why.items.map((item) => (
            <div key={item.title} className="glass-card p-6">
              <h3 className="font-bold text-lg mb-3">{item.title}</h3>
              <p className="text-foreground/80 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section heading={faq.heading}>
        <Accordion type="single" collapsible className="max-w-3xl mx-auto glass-card px-6">
          {faq.items.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`} className={i === faq.items.length - 1 ? 'border-b-0' : ''}>
              <AccordionTrigger className="text-left text-base font-semibold">Q. {item.q}</AccordionTrigger>
              <AccordionContent className="text-foreground/80 leading-relaxed text-base">A. {item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>
    </>
  );
};

export default KeieiJukuSections;
