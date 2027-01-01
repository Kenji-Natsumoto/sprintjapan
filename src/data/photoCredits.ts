import homeKeieiLab from '@/assets/photos/home-keiei-lab-block.webp';
import serviceKeieiLab from '@/assets/photos/service-keiei-lab.webp';
import serviceCommunity from '@/assets/photos/service-community.webp';
import serviceAiOps from '@/assets/photos/service-ai-ops.webp';
import homeSignity from '@/assets/photos/home-signity.webp';
import homeInsightAce from '@/assets/photos/home-insight-ace.webp';

export interface PhotoCredit {
  slotId: string;
  file: string;
  src: string;
  location: string;
  sourceUrl: string;
  license: string;
  alt: string;
  width: number;
  height: number;
  replaceWithKenjiPhoto: boolean;
  replaceNote: string;
}

// 出典・ライセンスは提供された写真台帳に基づく。人物写真はサービスのイメージ。
export const photoCredits = {
  'home-keiei-lab-block': {
    slotId: 'home-keiei-lab-block', file: 'src/assets/photos/home-keiei-lab-block.webp', src: homeKeieiLab,
    location: 'トップ / AIネイティブ経営ラボ',
    sourceUrl: 'https://unsplash.com/photos/two-businessmen-talking-over-coffee-at-a-table-VpCJ42lG7sk',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: 'テーブルを囲んで対話する人たちのイメージ', width: 960, height: 640,
    replaceWithKenjiPhoto: true, replaceNote: '健司さんの伴走対話・経営者面談の写真',
  },
  'service-keiei-lab': {
    slotId: 'service-keiei-lab', file: 'src/assets/photos/service-keiei-lab.webp', src: serviceKeieiLab,
    location: 'トップ・サービス一覧 / AIネイティブ経営ラボ',
    sourceUrl: 'https://unsplash.com/photos/a-group-of-people-sitting-around-a-table-writing-on-a-piece-of-paper--ieXKEI1ivg',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: '机に向かい、手を動かして考えをまとめるイメージ', width: 960, height: 600,
    replaceWithKenjiPhoto: true, replaceNote: '健司さんの講義・現場訪問で手を動かす写真',
  },
  'service-community': {
    slotId: 'service-community', file: 'src/assets/photos/service-community.webp', src: serviceCommunity,
    location: 'トップ・サービス一覧 / AI実践コミュニティ',
    sourceUrl: 'https://unsplash.com/photos/four-people-collaborating-around-a-table-with-documents-i4BPnD5nrPc',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: '資料を囲んで学び合う人たちのイメージ', width: 960, height: 600,
    replaceWithKenjiPhoto: true, replaceNote: '健司さんのコミュニティ・勉強会の写真',
  },
  'service-ai-ops': {
    slotId: 'service-ai-ops', file: 'src/assets/photos/service-ai-ops.webp', src: serviceAiOps,
    location: 'トップ・サービス一覧 / アプリのAI運用保守',
    sourceUrl: 'https://unsplash.com/photos/hands-typing-on-a-laptop-keyboard-at-a-desk-lMScFOdgRNg',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: 'ノートパソコンで作業する手元のイメージ', width: 960, height: 600,
    replaceWithKenjiPhoto: false, replaceNote: '任意：確認・運用作業の写真',
  },
  'home-signity': {
    slotId: 'home-signity', file: 'src/assets/photos/home-signity.webp', src: homeSignity,
    location: 'トップ / Powered by Signity',
    sourceUrl: 'https://unsplash.com/photos/a-modern-meeting-room-with-a-large-wooden-table-Zf0PaiE4bt8',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: '大きなテーブルのある会議室のイメージ', width: 960, height: 640,
    replaceWithKenjiPhoto: true, replaceNote: '健司さんの実運用デスク・会議室の写真※機密画面なし',
  },
  'home-insight-ace': {
    slotId: 'home-insight-ace', file: 'src/assets/photos/home-insight-ace.webp', src: homeInsightAce,
    location: 'トップ / インサイト ACE',
    sourceUrl: 'https://unsplash.com/photos/modern-building-interior-with-geometric-patterns-dp7qXItvT84',
    license: 'Unsplash License（商用利用可・帰属表示不要）',
    alt: '幾何学的な構造が重なる建築空間', width: 960, height: 600,
    replaceWithKenjiPhoto: false, replaceNote: '差し替え予定なし',
  },
} satisfies Record<string, PhotoCredit>;

export type PhotoSlotId = keyof typeof photoCredits;