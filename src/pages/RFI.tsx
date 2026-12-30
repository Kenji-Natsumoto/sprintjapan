import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SjShell from '@/components/SjShell';
import KeieiJukuInquiryForm from '@/components/KeieiJukuInquiryForm';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import { keieiJukuRfiMeta } from '@/data/keieiJukuContent';
import '@/styles/sj-keiei-juku.css';

// AIネイティブ経営ラボ 専用のお問い合わせ・資料請求ページ
const RFI = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const requestType = searchParams.get('type') === 'whitepaper' ? 'whitepaper' : 'consult';

  useKeieiJukuHead(keieiJukuRfiMeta.title, keieiJukuRfiMeta.lead);

  return (
    <SjShell>
      <main className="sj-native">
        {!submitted && (
          <div className="phero">
            <div className="wrap kj-narrow">
              <h1>{keieiJukuRfiMeta.heading}</h1>
              <p className="kj-hero-lead">{keieiJukuRfiMeta.lead}</p>
            </div>
          </div>
        )}

        <section className="kj-sec">
          <div className="wrap kj-narrow">
            <KeieiJukuInquiryForm location="rfi" requestType={requestType} onSubmittedChange={setSubmitted} />
          </div>
        </section>
      </main>
    </SjShell>
  );
};

export default RFI;
