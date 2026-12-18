import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/spj-logo.png';
import { useSjTheme } from '@/components/SjShell';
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
import '@/styles/sj-shell.css';
import '@/styles/sj-services.css';
import '@/styles/sj-keiei-juku.css';

// 乙：1枚で問い合わせまで運ぶLP（グローバルナビなし・ページ内フォーム・noindex）
const KeieiJukuLP = () => {
  const { hero, finalCta, whitepaper, sticky } = keieiJuku;
  const formRef = useRef<HTMLElement>(null);
  const [formType, setFormType] = useState<{ type: KeieiJukuRequestType; nonce: number }>({ type: 'consult', nonce: 0 });

  // 切替ボタンは置かないが、サイト共通のテーマ（既定はダーク）に従う
  useSjTheme();
  useKeieiJukuHead(keieiJukuMeta.title, keieiJukuMeta.description, true);

  /** ページ内フォームへ運ぶ。type を渡したときだけ「ご希望」を切り替える。 */
  const goToForm = (placement: KeieiJukuPlacement, ctaType: KeieiJukuRequestType, setType: boolean) => {
    trackKeieiJukuCtaClick(placement, 'otsu', ctaType);
    if (setType) setFormType((prev) => ({ type: ctaType, nonce: prev.nonce + 1 }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="sj-page kj-lp">
      <header>
        <div className="nav-wrap nav">
          <Link to="/" aria-label="SPRINT Japan トップへ">
            <img src={logo} alt="スプリントジャパン株式会社" />
          </Link>
        </div>
      </header>

      <main className="sj-native">
        <div className="phero">
          <div className="wrap">
            <h1>{hero.heading}</h1>
            <p className="kj-hero-lead">{hero.lead}</p>
            <div className="kj-hero-cta">
              <button type="button" className="btn btn-primary" onClick={() => goToForm('otsu_hero', 'consult', true)}>
                {hero.button}
              </button>
            </div>
          </div>
        </div>

        <KeieiJukuSections />
        <KeieiJukuStoryCard variant="otsu" />

        <section className="sj-contact">
          <div className="wrap">
            <p className="kj-cta-body">{finalCta.body}</p>
            <button type="button" className="btn btn-primary" onClick={() => goToForm('otsu_final', 'consult', false)}>
              {finalCta.button}
            </button>
          </div>
        </section>

        <section className="sj-contact">
          <div className="wrap">
            <h2>{whitepaper.heading}</h2>
            <p>{whitepaper.body}</p>
            <button type="button" className="btn kj-btn-ghost" onClick={() => goToForm('otsu_whitepaper', 'whitepaper', true)}>
              {whitepaper.button}
            </button>
          </div>
        </section>

        <section ref={formRef} id="inquiry" className="kj-sec kj-inquiry">
          <div className="wrap kj-narrow">
            <div className="sec-head">
              <h2>{keieiJukuRfiMeta.heading}</h2>
            </div>
            <p className="kj-text">{keieiJukuRfiMeta.lead}</p>
            <KeieiJukuInquiryForm location="lp" requestType={formType.type} requestTypeNonce={formType.nonce} />
          </div>
        </section>

        {/* スマホだけ：画面下の固定ボタン */}
        <div className="kj-sticky">
          <button type="button" className="btn btn-primary kj-block" onClick={() => goToForm('otsu_sticky', 'consult', true)}>
            {sticky}
          </button>
        </div>
      </main>

      <footer className="kj-lp-footer">
        <div className="wrap">
          <small>© 2026 Sprint Japan. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
};

export default KeieiJukuLP;
