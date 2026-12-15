import NotFound from '@/pages/NotFound';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import { keieiJuku } from '@/data/keieiJukuContent';

// 非公開・比較用。「入れた版」の本文はこのファイルの中だけに置く（共通データや甲・乙には入れない）。
const INCLUDED_BODY =
  '2026年12月13日、代表の夏本 健司は休日を返上し、AIとの約6時間の対話で SPRINT Japan の経営戦略をゼロから組み直しました。デザインスプリントのワークショップ、半年間続けた少人数のAI勉強会、小さな会社の中に入って3か月で景色を変えた経験、そして自社で毎日動かしているAIエージェントの経営チーム。バラバラに見えた取り組みが一本の線につながり、従業員10人以下の会社の経営者と幹部のための「AIネイティブ経営塾」が生まれました。ビジョンは「すべての会社に、AI経営チームを。」。その6時間の全文を note に書きました。';

const PRODUCTION_HOSTS = ['sprintjapan.net', 'www.sprintjapan.net'];

const toSentences = (text: string) => text.split(/(?<=。)/);

const Column = ({ label, body, other }: { label: string; body: string; other: string }) => {
  const otherSentences = toSentences(other);
  return (
    <article className="glass-card p-6 md:p-8">
      <p className="text-sm font-semibold text-primary mb-3">{label}</p>
      <h2 className="text-xl font-bold mb-4 leading-snug">{keieiJuku.story.title}</h2>
      <p className="text-foreground/80 leading-relaxed">
        {toSentences(body).map((s, i) =>
          s === otherSentences[i] ? (
            <span key={i}>{s}</span>
          ) : (
            <mark key={i} className="bg-yellow-300 text-black px-0.5 rounded-sm">
              {s}
            </mark>
          ),
        )}
      </p>
    </article>
  );
};

const CompareView = () => {
  useKeieiJukuHead('（比較用）関連記事の要約｜SPRINT Japan', undefined, true);
  const excluded = keieiJuku.story.body;

  return (
    <div className="min-h-screen">
      <div role="alert" className="bg-red-600 text-white text-center font-bold py-3 px-4">
        非公開・比較用。本番では表示しません
      </div>
      <main className="container mx-auto px-4 py-10 max-w-6xl">
        <h1 className="text-2xl md:text-3xl font-bold mb-8 text-center">関連記事の要約 比較</h1>
        <div className="grid gap-6 md:grid-cols-2">
          <Column label="外した版（本番で使う）" body={excluded} other={INCLUDED_BODY} />
          <Column label="入れた版" body={INCLUDED_BODY} other={excluded} />
        </div>
      </main>
    </div>
  );
};

const KeieiJukuSummaryCompare = () => {
  if (typeof window !== 'undefined' && PRODUCTION_HOSTS.includes(window.location.hostname)) {
    return <NotFound />;
  }
  return <CompareView />;
};

export default KeieiJukuSummaryCompare;
