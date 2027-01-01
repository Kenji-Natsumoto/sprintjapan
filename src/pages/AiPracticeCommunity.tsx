import { Link } from 'react-router-dom';
import SjShell from '@/components/SjShell';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import {
  AI_PRACTICE_COMMUNITY_ARCHIVE_PATH,
  aiPracticeCommunity,
  aiPracticeCommunityMeta,
} from '@/data/aiPracticeCommunityData';
import '@/styles/sj-ai-practice.css';

// AI実践コミュニティ（サービスページ）。文言は src/data/aiPracticeCommunityData.ts が正本。
const AiPracticeCommunity = () => {
  const { label, heading, sub, intro, note, archive, contact } = aiPracticeCommunity;
  useKeieiJukuHead(aiPracticeCommunityMeta.title, aiPracticeCommunityMeta.description);

  return (
    <SjShell>
      <main className="sj-native sj-apc">
        <div className="phero">
          <div className="wrap">
            <span className="label">{label}</span>
            <h1>{heading}</h1>
            <p className="apc-sub">{sub}</p>
            <p className="apc-lead">{intro}</p>
            <p className="apc-note">{note}</p>
          </div>
        </div>

        <section className="apc-archive">
          <div className="wrap">
            <h2>{archive.heading}</h2>
            <Link to={AI_PRACTICE_COMMUNITY_ARCHIVE_PATH} className="apc-link">
              {archive.linkLabel} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="sj-contact">
          <div className="wrap">
            <h2>{contact.heading}</h2>
            <Link to="/contact" className="btn btn-primary">{contact.button}</Link>
          </div>
        </section>
      </main>
    </SjShell>
  );
};

export default AiPracticeCommunity;
