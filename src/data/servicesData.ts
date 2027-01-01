// サービス一覧（ナビのドロップダウン・スマホメニュー・/services ページの正本）
export interface ServiceItem {
  id: string;
  navLabel: string; // ナビ用の短い名前
  name: string; // カードの見出し
  navSub?: string; // サブタイトル（ナビの説明行・カードの小見出し。なければ name）
  en: string;
  description: string; // 何をするか（1行）
  to: string;
  linkLabel: string;
  photoSlotId: 'service-keiei-lab' | 'service-community' | 'service-ai-ops';
  audience: string;
}

export const SERVICES_PATH = '/services';

export const services: ServiceItem[] = [
  {
    id: 'keiei-lab',
    photoSlotId: 'service-keiei-lab',
    audience: '従業員10人以下の経営者・幹部',
    navLabel: 'AIネイティブ経営ラボ',
    name: 'AIネイティブ経営ラボ',
    navSub: 'すべての会社に、AI経営チームを。',
    en: 'AI-Native Management Lab',
    description: '従業員10人以下の会社の経営者と幹部が、AIを使って自社の課題を自分たちで解いていけるようになるための場です。',
    to: '/services/ai-native-management-lab',
    linkLabel: 'AIネイティブ経営ラボを見る',
  },
  {
    id: 'education',
    photoSlotId: 'service-community',
    audience: '経営とAIを学びたい方',
    navLabel: 'AI実践コミュニティ',
    name: 'AI実践コミュニティ',
    navSub: '仲間を作って高め合う場',
    en: 'AI Education & Community',
    description: '経営とAIの実践知を学び合う場を運営しています。学びから実装へつながる入口です。',
    to: '/services/ai-practice-community',
    linkLabel: 'コミュニティを見る',
  },
  {
    id: 'ai-ops',
    photoSlotId: 'service-ai-ops',
    audience: 'AIで作ったアプリや業務ツール',
    navLabel: 'アプリのAI運用保守',
    name: 'アプリのAI運用保守',
    navSub: '効果的な次世代運用保守',
    en: 'AI Ops',
    description: 'AIで作ったアプリを、公開後も安心して使い続けられるよう、AIと人の分担で保守します。当社の累計35個（稼働22・停止13）のアプリもこの形で守っています。',
    to: '/services/ai-ops',
    linkLabel: '保守の仕組みを見る',
  },
];

export const servicesMeta = {
  title: 'サービス｜スプリントジャパン株式会社',
  description: 'スプリントジャパンのサービス一覧。AIネイティブ経営ラボ、AI実践コミュニティ、アプリのAI運用保守を提供しています。',
};
