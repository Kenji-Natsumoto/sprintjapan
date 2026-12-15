import { Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import KeieiJukuSections from '@/components/KeieiJukuSections';
import KeieiJukuStoryCard from '@/components/KeieiJukuStoryCard';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import { keieiJuku, keieiJukuMeta, keieiJukuRfiHref } from '@/data/keieiJukuContent';
import { trackKeieiJukuCtaClick } from '@/hooks/useAnalytics';

// 甲：既存サイトの1ページ（Navigation と Footer あり）
const KeieiJuku = () => {
  const { hero, finalCta, whitepaper } = keieiJuku;
  useKeieiJukuHead(keieiJukuMeta.title, keieiJukuMeta.description);

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-[100px] pb-12">
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 max-w-4xl text-center animate-fade-in">
            <h1 className="text-[1.6rem] sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">{hero.heading}</h1>
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">{hero.lead}</p>
            <Button variant="hero" size="lg" asChild>
              <Link
                to={keieiJukuRfiHref('consult', 'ko_hero')}
                onClick={() => trackKeieiJukuCtaClick('ko_hero', 'ko', 'consult')}
              >
                {hero.button}
              </Link>
            </Button>
          </div>
        </section>

        <KeieiJukuSections />
        <KeieiJukuStoryCard variant="ko" />

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="glass-card-strong p-8 md:p-12 text-center">
              <p className="text-xl md:text-2xl font-bold mb-6">{finalCta.body}</p>
              <Button variant="hero" size="lg" asChild>
                <Link
                  to={keieiJukuRfiHref('consult', 'ko_final')}
                  onClick={() => trackKeieiJukuCtaClick('ko_final', 'ko', 'consult')}
                >
                  {finalCta.button}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{whitepaper.heading}</h2>
            <p className="text-foreground/80 leading-relaxed mb-8">{whitepaper.body}</p>
            <Button variant="outline" size="lg" asChild>
              <Link
                to={keieiJukuRfiHref('whitepaper', 'ko_whitepaper')}
                onClick={() => trackKeieiJukuCtaClick('ko_whitepaper', 'ko', 'whitepaper')}
              >
                {whitepaper.button}
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default KeieiJuku;
