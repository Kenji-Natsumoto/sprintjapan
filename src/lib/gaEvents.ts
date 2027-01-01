/**
 * GA4 のイベント名と placement（置き場所）の一覧（唯一の正本）。
 * 名前を変えるときはこのファイルだけを直す。
 *
 * - /contact へのクリック  → contact_click
 * - /ai-ops へのクリック   → aiops_link_click
 * - 資料申込の送信         → generate_lead（papers, cta_id）
 * - 資料のダウンロード     → file_download（file_name, cta_id）
 * - 限定動画の再生開始     → video_start（cta_id）
 */
export const GA_EVENTS = {
  contactClick: 'contact_click',
  aiOpsClick: 'aiops_link_click',
  homeServiceCardClick: 'home_service_card_click',
  homeInsightCardClick: 'home_insight_card_click',
  // 任意の補助計測（必須ではない）
  aiOpsNewsClick: 'ai_ops_news_click',
  aiOpsFaqOpen: 'ai_ops_faq_open',
  // 資料申込ページ（/ai-discovery-community/start）。GA4 の推奨イベント名に合わせる。
  // 名前・メールアドレスは決して送らない（papers と cta_id だけ）。
  wpLead: 'generate_lead',
  wpFileDownload: 'file_download',
  wpVideoStart: 'video_start',
  // AIネイティブ経営ラボ（甲 /service/ai-native-management-lab・乙 /lp/ai-native-management-lab・/rfi）
  // 名前・メールアドレス・会社名は決して送らない。
  keiejukuCtaClick: 'keiei_juku_cta_click',
  keiejukuNoteClick: 'keiei_juku_note_click',
  keiejukuLead: 'keiei_juku_lead',
} as const;

export const GA_PLACEMENTS = {
  // contact_click 用
  aiOpsHero: 'ai_ops_hero',
  aiOpsFaq: 'ai_ops_faq',
  aiOpsFooter: 'ai_ops_footer',
  newsAiOps: 'news_ai_ops',
  // aiops_link_click 用
  homeAiOpsBand: 'home_aiops_band',
  newsAiOpsBody: 'news_ai_ops_body',
  // ai_ops_news_click 用
  aiOpsService: 'ai_ops_service',
  // keiei_juku_cta_click 用
  keieiJukuKoHero: 'ko_hero',
  keieiJukuKoFinal: 'ko_final',
  keieiJukuKoWhitepaper: 'ko_whitepaper',
  keieiJukuOtsuHero: 'otsu_hero',
  keieiJukuOtsuSticky: 'otsu_sticky',
  keieiJukuOtsuFinal: 'otsu_final',
  keieiJukuOtsuWhitepaper: 'otsu_whitepaper',
} as const;

export type GaEventName = (typeof GA_EVENTS)[keyof typeof GA_EVENTS];
export type GaPlacement = (typeof GA_PLACEMENTS)[keyof typeof GA_PLACEMENTS];

export const isGaEventName = (v: string | null | undefined): v is GaEventName =>
  !!v && (Object.values(GA_EVENTS) as string[]).includes(v);
