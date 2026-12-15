import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/spj-logo.png';
import { Button } from '@/components/ui/button';
import KeieiJukuSections from '@/components/KeieiJukuSections';
import KeieiJukuStoryCard from '@/components/KeieiJukuStoryCard';
import KeieiJukuInquiryForm from '@/components/KeieiJukuInquiryForm';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import {
  keieiJuku,
  keieiJukuMeta,
  keieiJukuRfiMeta,
  KeieiJukuPlacement,
  KeieiJukuRequestType,
} from '@/data/keieiJukuContent';
import { trackKeieiJukuCtaClick } from '@/hooks/useAnalytics';

// 乙：1枚で問い合わせまで運ぶLP（グローバルナビなし・ページ内フォーム・noindex）
const KeieiJukuLP = () => {
  const { hero, finalCta, whitepaper, sticky } = keieiJuku;
  const formRef = useRef<HTMLElement>(null);
  const [formType, setFormType] = useState<{ type: KeieiJukuRequestType; nonce: number }>({ type: 'consult', nonce: 0 });

  useKeieiJukuHead(keieiJukuMeta.title, keieiJukuMeta.description, true);

  /** ページ内フォームへ運ぶ。type を渡したときだけ「ご希望」を切り替える。 */
  const goToForm = (placement: KeieiJukuPlacement, ctaType: KeieiJukuRequestType, setType: boolean) => {
    trackKeieiJukuCtaClick(placement, 'otsu', ctaType);
    if (setType) setFormType((prev) => ({ type: ctaType, nonce: prev.nonce + 1 }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center">
          <Link to="/" aria-label="SPRINT Japan トップへ">
            <img src={logo} alt="スプリントジャパン株式会社" className="h-7" />
          </Link>
        </div>
      </header>

      <main>
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 max-w-4xl text-center animate-fade-in">
            <h1 className="text-[1.6rem] sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">{hero.heading}</h1>
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">{hero.lead}</p>
            <Button variant="hero" size="lg" onClick={() => goToForm('otsu_hero', 'consult', true)}>
              {hero.button}
            </Button>
          </div>
        </section>

        <KeieiJukuSections />
        <KeieiJukuStoryCard variant="otsu" />

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="glass-card-strong p-8 md:p-12 text-center">
              <p className="text-xl md:text-2xl font-bold mb-6">{finalCta.body}</p>
              <Button variant="hero" size="lg" onClick={() => goToForm('otsu_final', 'consult', false)}>
                {finalCta.button}
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{whitepaper.heading}</h2>
            <p className="text-foreground/80 leading-relaxed mb-8">{whitepaper.body}</p>
            <Button variant="outline" size="lg" onClick={() => goToForm('otsu_whitepaper', 'whitepaper', true)}>
              {whitepaper.button}
            </Button>
          </div>
        </section>

        <section ref={formRef} id="inquiry" className="py-12 md:py-16 scroll-mt-4">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">{keieiJukuRfiMeta.heading}</h2>
              <p className="text-foreground/80">{keieiJukuRfiMeta.lead}</p>
            </div>
            <KeieiJukuInquiryForm location="lp" requestType={formType.type} requestTypeNonce={formType.nonce} />
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center">
          <small className="text-muted-foreground">© 2026 Sprint Japan. All rights reserved.</small>
        </div>
      </footer>

      {/* スマホだけ：画面下の固定ボタン（右下のチャットのアイコンと重ならないよう右を空ける） */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur border-t border-border p-3 pr-20">
        <Button variant="hero" size="lg" className="w-full" onClick={() => goToForm('otsu_sticky', 'consult', true)}>
          {sticky}
        </Button>
      </div>
    </div>
  );
};

export default KeieiJukuLP;
