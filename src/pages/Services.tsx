import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SjShell from '@/components/SjShell';
import { services, servicesMeta } from '@/data/servicesData';
import { photoCredits } from '@/data/photoCredits';
import { SITE_DEFAULT_DESCRIPTION, SITE_DEFAULT_TITLE } from '@/data/siteMeta';
import '@/styles/sj-services.css';

const Services = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // 旧リンクは履歴を増やさず置換する。ネイティブのハッシュ変更も対象。
  useEffect(() => {
    const replaceLegacyHash = () => {
      if (window.location.hash !== '#fde') return;
      navigate(
        { pathname: location.pathname, search: window.location.search, hash: '#keiei-lab' },
        { replace: true },
      );
    };
    replaceLegacyHash();
    window.addEventListener('hashchange', replaceLegacyHash);
    return () => window.removeEventListener('hashchange', replaceLegacyHash);
  }, [location.pathname, location.hash, navigate]);

  useEffect(() => {
    if (location.hash !== '#keiei-lab') return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('keiei-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  useEffect(() => {
    document.title = servicesMeta.title;
    const desc = document.querySelector('meta[name="description"]');
    desc?.setAttribute('content', servicesMeta.description);
    return () => {
      document.title = SITE_DEFAULT_TITLE;
      desc?.setAttribute('content', SITE_DEFAULT_DESCRIPTION);
    };
  }, []);

  return (
    <SjShell>
      <div className="sj-native">
        <div className="phero">
          <div className="wrap">
            <span className="label">Services</span>
            <h1>サービス</h1>
            <p className="svc-lead">経営の判断と現場の業務にAIを実装するために、いま3つのことを提供しています。</p>
          </div>
        </div>

        <section className="svc-list">
          <div className="wrap">
            <div className="svc-cards">
              {services.map((s, i) => {
                const photo = photoCredits[s.photoSlotId];
                return (
                <article key={s.id} id={s.id} className="svc-card">
                  <div className="svc-photo" data-photo-slot={photo.slotId === 'service-ai-ops' ? photo.slotId : undefined}>
                    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                  </div>
                  <div className="svc-body">
                  <span className="svc-no">
                    {String(i + 1).padStart(2, '0')} / {s.en}
                  </span>
                  <h2>{s.name}</h2>
                  {s.navSub && <p className="svc-sub">{s.navSub}</p>}
                  <span className="svc-audience">対象：{s.audience}</span>
                  <p>{s.description}</p>
                  <Link to={s.to} className="svc-link">
                    {s.linkLabel} <span aria-hidden="true">→</span>
                  </Link>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="sj-contact">
          <div className="wrap">
            <h2>どれが合うか分からなくても、<br />まずはご相談ください。</h2>
            <p>いまの課題をお聞きして、合う形をご提案します。</p>
            <Link to="/contact" className="btn btn-primary">お問い合わせ</Link>
          </div>
        </section>
      </div>
    </SjShell>
  );
};

export default Services;
