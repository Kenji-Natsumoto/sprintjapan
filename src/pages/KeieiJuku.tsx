import { Link } from 'react-router-dom';
import SjShell from '@/components/SjShell';
import KeieiJukuSections from '@/components/KeieiJukuSections';
import KeieiJukuStoryCard from '@/components/KeieiJukuStoryCard';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import { keieiJuku, keieiJukuMeta, keieiJukuRfiHref } from '@/data/keieiJukuContent';
import { trackKeieiJukuCtaClick } from '@/hooks/useAnalytics';
import '@/styles/sj-services.css';
import '@/styles/sj-keiei-juku.css';

// 甲：サービスページ（新ヘッダー・新フッターあり）
const KeieiJuku = () => {
  const { hero, finalCta, whitepaper } = keieiJuku;
  useKeieiJukuHead(keieiJukuMeta.title, keieiJukuMeta.description);

  return (
    <SjShell>
      <main className="sj-native">
        <div className="phero">
          <div className="wrap">
            <h1>{hero.heading}</h1>
            <p className="kj-hero-lead">{hero.lead}</p>
            <div className="kj-hero-cta">
              <Link
                to={keieiJukuRfiHref('consult', 'ko_hero')}
                className="btn btn-primary"
                onClick={() => trackKeieiJukuCtaClick('ko_hero', 'ko', 'consult')}
              >
                {hero.button}
              </Link>
            </div>
          </div>
        </div>

        <KeieiJukuSections />
        <KeieiJukuStoryCard variant="ko" />

        <section className="sj-contact">
          <div className="wrap">
            <p className="kj-cta-body">{finalCta.body}</p>
            <Link
              to={keieiJukuRfiHref('consult', 'ko_final')}
              className="btn btn-primary"
              onClick={() => trackKeieiJukuCtaClick('ko_final', 'ko', 'consult')}
            >
              {finalCta.button}
            </Link>
          </div>
        </section>

        <section className="sj-contact">
          <div className="wrap">
            <h2>{whitepaper.heading}</h2>
            <p>{whitepaper.body}</p>
            <Link
              to={keieiJukuRfiHref('whitepaper', 'ko_whitepaper')}
              className="btn kj-btn-ghost"
              onClick={() => trackKeieiJukuCtaClick('ko_whitepaper', 'ko', 'whitepaper')}
            >
              {whitepaper.button}
            </Link>
          </div>
        </section>
      </main>
    </SjShell>
  );
};

export default KeieiJuku;
