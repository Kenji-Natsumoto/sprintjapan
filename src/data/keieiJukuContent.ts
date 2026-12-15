// 「AIネイティブ経営塾」の文面（甲 /ai-native-keiei-juku と 乙 /lp/ai-native-keiei-juku の共通の正本）。
// 文面は決められたとおりに置く。足さない（価格・実績・事例・人名・数は書かない）。

/** note の記事URL。公開されるまでは null（ボタンは押せない灰色になる）。 */
export const NOTE_URL: string | null = null;

export type KeieiJukuRequestType = 'consult' | 'whitepaper';
export type KeieiJukuVariant = 'ko' | 'otsu';
export type KeieiJukuPlacement =
  | 'ko_hero'
  | 'ko_final'
  | 'ko_whitepaper'
  | 'otsu_hero'
  | 'otsu_sticky'
  | 'otsu_final'
  | 'otsu_whitepaper';

export const KEIEI_JUKU_INTEREST = 'AIネイティブ経営塾';

/** source（URL の from）に使える文字：英数字・_・- だけ、40文字まで。合わなければ空文字。 */
export const sanitizeKeieiJukuSource = (v: string | null | undefined): string =>
  v && /^[A-Za-z0-9_-]{1,40}$/.test(v) ? v : '';

export const keieiJukuRfiHref = (type: KeieiJukuRequestType, from: KeieiJukuPlacement) =>
  `/rfi?type=${type}&from=${from}`;

export const keieiJukuMeta = {
  title: 'AIネイティブ経営塾｜SPRINT Japan',
  description:
    'AIネイティブ経営塾は、従業員10人以下の会社の経営者と幹部が、AIを使って自社の課題を自分たちで解いていけるようになるための、3か月の少人数制の経営塾です。',
};

export const keieiJukuRfiMeta = {
  title: 'AIネイティブ経営塾 お問い合わせ｜SPRINT Japan',
  heading: 'AIネイティブ経営塾 お問い合わせ・資料請求',
  lead: 'AIネイティブ経営塾についてのご相談と、ホワイトペーパーのお申し込みを受け付けています。ご記入・送信いただければ、担当者よりご連絡いたします。',
};

export const keieiJuku = {
  hero: {
    heading: 'すべての会社に、AI経営チームを。',
    lead: 'AIネイティブ経営塾は、従業員10人以下の会社の経営者と幹部が、AIを使って自社の課題を自分たちで解いていけるようになるための、3か月の少人数制の経営塾です。',
    button: 'まずは話を聞いてみる',
  },
  audience: {
    heading: 'こんな経営者のための塾です',
    items: [
      'AIが大事なのは分かっている。けれど、自分の会社のどの仕事に、どう使えばいいかが決まらない',
      '社員にAIを勧めても、使われずに終わってしまった',
      'やりたいことは頭の中にたくさんある。けれど整理がつかず、誰に何を任せればいいかが見えない',
      '新しい事業を立ち上げたい。けれど、日々の仕事で手がいっぱいだ',
    ],
  },
  goals: {
    heading: 'この塾で目指すこと',
    body: '次のどれかが御社で起きていることを目指します。どれを優先するかは、最初にお話を伺って一緒に決めます。',
    items: [
      { title: 'AI組織が動いている', text: '経営者と幹部がAIを自由に使い、AIに任せる仕事が回っている' },
      { title: '新しい事業が1つ立ち上がっている', text: '' },
      { title: '売上が伸びる仕組みができている', text: '' },
    ],
    note: '成果を保証するものではありません。売上の目標は、御社が選ぶ挑戦の目標として一緒に置きます。',
  },
  process: {
    heading: '進め方（3か月）',
    steps: [
      {
        period: '最初の1か月',
        title: '詳しいヒアリングと目標づくり',
        text: '御社の今の姿、お客様、売上と利益、目指す姿、いちばんの詰まりを伺い、向こう3か月の目標を綿密に置きます。',
      },
      {
        period: '2か月目',
        title: '実装と改善',
        text: '決めた目標に向けて、経営者と幹部が自分の手でAIを使い、仕事を1つずつ前に進めます。',
      },
      {
        period: '3か月目',
        title: '成果と引き継ぎ',
        text: '何が変わったかを数字と言葉で確かめ、社内で続けられる形にして、次の90日を決めます。',
      },
    ],
  },
  learning: {
    heading: '1回の学びの形',
    body: '1回の学びは、短く、必ず自社の仕事に戻ってくる形にしています。',
    steps: [
      '約2分の講義を聞く',
      'AIから1つの問いを受け取る —「いま学んだことを、あなたの会社のどの仕事に当てはめますか？」',
      '自社の仕事を1つ、実際に進める',
      '結果を記録し、次の学びにつなげる',
    ],
  },
  scope: {
    heading: '支援の範囲',
    doTitle: '一緒にやること',
    doItems: ['経営者と幹部の皆さんへの伴走', '経営の目標づくりと、AIに任せる仕事の設計'],
    dontTitle: 'この塾ではお引き受けしないこと',
    dontItems: ['全社員への個別の指導', 'パソコンや環境の個別の設定', '日々の業務の代行'],
    footer:
      '実行するのは、御社の経営者と幹部の皆さんです。実践できる人が社内に育てば、その先は御社の中で自走できます。',
  },
  why: {
    heading: 'なぜ SPRINT Japan なのか',
    items: [
      {
        title: '自分たちで先に使っている',
        text: 'SPRINT Japan は、AIの経営チームと一緒に毎日の経営を回しています。この塾は、自分たちが使って確かめてきた仕組みを、お客様の会社で使える形にしてお渡しするものです。SPRINT Japan 自身が、この塾の「第0号」の受講者です。',
      },
      {
        title: '教えてきた経験',
        text: '代表の夏本 健司は、デザインスプリントのワークショップと講座で、多くの方と新しいアイデアを形にしてきました。',
      },
    ],
  },
  faq: {
    heading: 'よくある質問',
    items: [
      {
        q: '費用はいくらですか？',
        a: '会社の規模と、ご一緒する範囲によって変わります。お話を伺ったうえで、個別にお伝えします。',
      },
      {
        q: 'AIに詳しくなくても大丈夫ですか？',
        a: '大丈夫です。必要なのは、自社の課題を自分で解きたいという意欲と、実行していただくことです。',
      },
      {
        q: '誰が参加できますか？',
        a: '経営者と幹部の方を対象にしています。人数はお話を伺って決めます。',
      },
    ],
  },
  story: {
    label: '関連記事',
    title: '休日をひとつ、壊してみた——「AIネイティブ経営塾」が生まれるまで',
    // 外した版（本番はこれだけ）
    body: '2026年12月13日、代表の夏本 健司は休日を返上し、AIとの約6時間の対話で SPRINT Japan の経営戦略をゼロから組み直しました。デザインスプリントのワークショップ、半年間続けた少人数のAI勉強会、そして自社で毎日動かしているAIエージェントの経営チーム。バラバラに見えた取り組みが一本の線につながり、社員10人以下の会社の経営者と幹部のための「AIネイティブ経営塾」が生まれました。ビジョンは「すべての会社に、AI経営チームを。」。その6時間の全文を note に書きました。',
    button: 'note で全文を読む',
    pending: 'note 公開後にリンクします',
  },
  finalCta: {
    body: 'まずは、御社の今と、目指す姿をお聞かせください。',
    button: 'お問い合わせ',
  },
  whitepaper: {
    heading: 'ホワイトペーパーを差し上げます。',
    body: '小さな会社にAI経営チームをつくるために、SPRINT Japan が自社で試してきたことをまとめてお届けします。ご希望の方は、下のボタンからお申し込みください。準備ができしだい、担当者よりお送りします。',
    button: 'ホワイトペーパーを受け取る',
  },
  sticky: '話を聞いてみる',
};
