import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import KeieiJukuInquiryForm from '@/components/KeieiJukuInquiryForm';
import { useKeieiJukuHead } from '@/components/keieiJukuHead';
import { keieiJukuRfiMeta } from '@/data/keieiJukuContent';

// AIネイティブ経営塾 専用のお問い合わせ・資料請求ページ
const RFI = () => {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const requestType = searchParams.get('type') === 'whitepaper' ? 'whitepaper' : 'consult';

  useKeieiJukuHead(keieiJukuRfiMeta.title, keieiJukuRfiMeta.lead);

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="pt-[100px] pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          {!submitted && (
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-3xl md:text-5xl font-bold mb-6">{keieiJukuRfiMeta.heading}</h1>
              <p className="text-foreground/80">{keieiJukuRfiMeta.lead}</p>
            </div>
          )}

          <KeieiJukuInquiryForm location="rfi" requestType={requestType} onSubmittedChange={setSubmitted} />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RFI;
