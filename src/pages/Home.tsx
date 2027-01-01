import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ExternalLink, Factory, FileText } from 'lucide-react';
import logo from '@/assets/spj-logo.png';
import SjNav from '@/components/SjNav';
import { insightsData, InsightStatus } from '@/data/insightsData';
import { aiOpsHomeBanner, AI_OPS_PATH } from '@/data/aiOpsData';
import { services } from '@/data/servicesData';
import { trackAiOpsClick, trackEvent } from '@/hooks/useAnalytics';
import { GA_EVENTS, GA_PLACEMENTS } from '@/lib/gaEvents';
import './home.css';

const THEME_KEY = 'sj-theme';
const FutureFactoryHero = lazy(() => import('@/components/FutureFactoryHero'));

const Home = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const location = useLocation();

  // /#services など、ほかのページから見出しへ来たときにその位置へ移る
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
  }, [location.hash]);

  useEffect(() => {
    document.title = "スプリントジャパン株式会社【公式】｜企業に、考えるAIを。現場に、動くAIを。";
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    return () => {
      document.documentElement.removeAttribute('data-theme');
    };
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(THEME_KEY, next);
  };

  const acePaper = insightsData.find((i) => i.id === 'ace-two-story');
  const papers = acePaper ? [acePaper] : [];
  const badgeClass = (status: InsightStatus) => {
    if (status === 'v0.1 初稿') return 'badge-primary';
    if (status === 'LOCKED') return 'badge-locked';
    return 'badge-muted';
  };

  return (
    <div className="sj-home">
      <header>
        <div className="nav-wrap nav">
          <Link to="/">
            <img src={logo} alt="スプリントジャパン株式会社" />
          </Link>
          <SjNav theme={theme} toggleTheme={toggleTheme} />
        </div>
      </header>

      <div className="hero">
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <span className="label">AI-Native Management Lab / Forward Deployed Engineering</span>
            <h1>経営に、答えが出せるAIを。<br />現場に、自動で動くAIを。</h1>
            <p>
              SPRINT Japanのできることは、AIの「導入」ではありません。経営の判断と現場の業務をAIエージェント群によって直結し、期待以上のアウトカムを実現させることです。
            </p>
            <div className="btns">
              <a href="#services" className="btn btn-primary">サービスを見る</a>
              <Link to="/contact" className="btn btn-ghost">お問い合わせ</Link>
            </div>
          </div>
          <Suspense fallback={(
            <div className="factory-visual factory-suspense" aria-label="3D工場を読み込み中">
              <Factory aria-hidden="true" />
              <span>FACTORY SYSTEM 起動中</span>
            </div>
          )}>
            <FutureFactoryHero />
          </Suspense>
        </div>
      </div>

      <div className="stats">
        <div className="wrap">
          <div className="stat">
            <b>9<small>年</small></b>
            <span>事業開発・組織開発の現場実績</span>
          </div>
          <div className="stat">
            <b>60<small>社以上</small></b>
            <span>国内企業への実装支援</span>
          </div>
          <div className="stat">
            <b>5<small>大学以上</small></b>
            <span>教育・研究機関での実績</span>
          </div>
        </div>
      </div>

      <div className="aiops-band">
        <div className="wrap">
          <Link to={AI_OPS_PATH} className="aiops-band-link" onClick={() => trackAiOpsClick(GA_PLACEMENTS.homeAiOpsBand)}>
            <span className="label">{aiOpsHomeBanner.label}</span>
            <span className="aiops-band-main">{aiOpsHomeBanner.main}</span>
            <span className="aiops-band-sub">{aiOpsHomeBanner.sub}</span>
            <span className="aiops-band-cta">{aiOpsHomeBanner.cta}</span>
          </Link>
        </div>
      </div>

      <section className="keiei-lab">
        <div className="wrap">
          <div className="keiei-lab-card">
            <span className="label">AIネイティブ経営ラボ</span>
            <h2>すべての会社に、AI経営チームを。</h2>
            <p>従業員10人以下の会社の経営者と幹部が、AIを使って自社の課題を自分たちで解いていけるようになるための場です。1回120分までの講義、オンラインの黙々会（月1〜2回）、会社向けの現場訪問で伴走します。</p>
            <Link
              to="/services/ai-native-management-lab"
              className="btn btn-primary"
              onClick={() => trackEvent({ category: 'navigation', action: 'home_keiei_lab_click', label: 'home_keiei_lab_block' })}
            >
              AIネイティブ経営ラボを見る
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="label">How We Work</span>
            <h2>AIを「導入」ではなく、「実装」する。</h2>
          </div>
          <div className="steps">
            <div className="step">
              <span className="no">01 / UNDERSTAND</span>
              <h3>現在地を解像する</h3>
              <p>業務の要件だけでなく、判断の傾向や組織の暗黙知までを構造化し、AIが働くための土台をつくります。</p>
            </div>
            <div className="step">
              <span className="no">02 / ALIGN</span>
              <h3>目的と意思決定をつなぐ</h3>
              <p>会社の目的から目標・判断・責任までを一本の線でつなぎ、AIが出す案に人が責任を持てる形に整えます。</p>
            </div>
            <div className="step">
              <span className="no">03 / OPERATE</span>
              <h3>現場で動くまで実装する</h3>
              <p>資料で終わらせず、業務フロー・AIエージェント・データをつないで現場で動く仕組みにし、改善まで伴走します。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <div className="sec-head">
            <span className="label">Services</span>
            <h2>いま提供している、3つのこと。</h2>
          </div>
          <div className="cards">
            <div className="card">
              <span className="no">01 / AI-Native Management Lab</span>
              <h3>AIネイティブ経営ラボ</h3>
              <p>従業員10人以下の会社の経営者と幹部が、AIを使って自社の課題を自分たちで解いていけるようになるための場です。</p>
              <dl>
                <div><dt>対象</dt><dd>従業員10人以下の会社の経営者と幹部</dd></div>
                <div><dt>形</dt><dd>講義・オンラインの黙々会・現場訪問</dd></div>
              </dl>
              <Link to={services[0].to} className="svc-link" onClick={() => trackEvent({ category: 'navigation', action: GA_EVENTS.homeServiceCardClick, label: services[0].name })}>
                {services[0].linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="card">
              <span className="no">02 / AI Education &amp; Community</span>
              <h3>AI実践コミュニティ</h3>
              <p>湯川塾分科会をはじめ、経営とAIの実践知を学び合う場を運営しています。学びから実装へつながる入口です。</p>
              <dl>
                <div><dt>対象</dt><dd>経営とAIを学びたい方</dd></div>
                <div><dt>形</dt><dd>分科会・コミュニティ</dd></div>
              </dl>
              <Link to={services[1].to} className="svc-link" onClick={() => trackEvent({ category: 'navigation', action: GA_EVENTS.homeServiceCardClick, label: services[1].name })}>
                {services[1].linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="card">
              <span className="no">03 / AI Ops</span>
              <h3>アプリのAI運用保守</h3>
              <p>AIで作ったアプリを、公開後も安心して使い続けられるよう、AIと人の分担で保守します。</p>
              <dl>
                <div><dt>対象</dt><dd>AIで作ったアプリや業務ツール</dd></div>
                <div><dt>形</dt><dd>AIと人の分担</dd></div>
              </dl>
              <Link to={services[2].to} className="svc-link" onClick={() => trackEvent({ category: 'navigation', action: GA_EVENTS.homeServiceCardClick, label: services[2].name })}>
                {services[2].linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="signity">
        <div className="wrap">
          <span className="label">Powered by Signity</span>
          <h2>自分たちが、最初のユーザーケース。</h2>
          <p>私たちは、AI経営戦略OS「Signity」のユーザーケース#1です。自社の経営そのものをAIネイティブに運営し、その毎日の実運用から得た実装知を、お客様の現場へ届けています。</p>
          <div className="links">
            <a href="https://signityos.io/ja" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              Signity を見る <ExternalLink size={16} aria-hidden="true" />
            </a>
            <Link to="/insights/">AIネイティブ経営の実践 →</Link>
          </div>
        </div>
      </section>

      <section className="insight" id="insight">
        <div className="wrap">
          <div className="sec-head">
            <span className="label">思想論文</span>
            <h2>インサイト</h2>
          </div>
          <p className="insight-lead">
            AIネイティブ経営の理論と実装。論文と設計ガイドを、版と日付つきで公開します。
          </p>
          <div className="insight-cards">
            {papers.map((item, n) => (
              <article key={item.id} className="insight-card">
                <span className={`status-badge ${badgeClass(item.status)}`}>
                  {item.status}
                </span>
                <p className="index">{String(n + 1).padStart(2, '0')}</p>
                <h3>{item.title}</h3>
                <p className="subtitle">{item.subtitle}</p>
                <p className="excerpt">{item.excerpt}</p>
                <div className="card-foot">
                  <Link to={item.path} className="read-link" onClick={() => trackEvent({ category: 'navigation', action: GA_EVENTS.homeInsightCardClick, label: item.id })}>
                    <FileText size={16} aria-hidden="true" />
                    論文を読む →
                  </Link>
                  <span className="meta">
                    {item.floor} ・ {item.date}（{item.version}）
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="links">
            <Link to="/insights/" className="btn btn-primary">インサイト一覧 →</Link>
          </div>
        </div>
      </section>

      <section className="contact">
        <div className="wrap">
          <h2>まずは、いまの経営課題を<br />お聞かせください。</h2>
          <p>ご紹介・情報交換からのご連絡も歓迎です。</p>
          <Link to="/contact" className="btn btn-primary">お問い合わせ</Link>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <ul>
            <li><Link to="/services">サービス</Link></li>
            <li><Link to="/insights/">インサイト</Link></li>
            <li><Link to="/company">会社情報</Link></li>
            <li><Link to="/contact">お問い合わせ</Link></li>
          </ul>
          <small>© 2026 Sprint Japan. All rights reserved.</small>
        </div>
      </footer>
    </div>
  );
};

export default Home;
