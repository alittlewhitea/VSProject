import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type SeedAudioBodyCopy = {
  overviewEyebrow: string;
  overviewTitle: string;
  overviewP1: string;
  overviewP2: string;
  languagesEyebrow: string;
  languagesTitle: string;
  languagesDesc: string;
  specsEyebrow: string;
  specsTitle: string;
  specsDesc: string;
  specCol1: string;
  specCol2: string;
  pricingEyebrow: string;
  pricingTitle: string;
  pricingP1: string;
  pricingP2: string;
  pricingCta: string;
  pricingCardTitle: string;
  pricingCardSub: string;
  creditsUnit: string;
  useCasesEyebrow: string;
  useCasesTitle: string;
  stepsEyebrow: string;
  stepsTitle: string;
  stepsCta: string;
  faqEyebrow: string;
  faqTitle: string;
  sourcesEyebrow: string;
  sourcesTitle: string;
  relatedTitle: string;
  relatedDesc: string;
};

export type SeedAudioArticleCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbHome: string;
  breadcrumbVideo: string;
  eyebrow: string;
  heroTitlePrefix: string;
  heroTitleAccent: string;
  heroLead: string;
  heroDescription: string;
  ctaPrimary: string;
  ctaSecondary: string;
  availability: string;
  watchNav: string;
  nav: {
    overview: string;
    languages: string;
    specifications: string;
    pricing: string;
    howItWorks: string;
    faq: string;
  };
  body: SeedAudioBodyCopy;
};

const EN_BODY: SeedAudioBodyCopy = {
  overviewEyebrow: "Built for professional production",
  overviewTitle: "What is Seed Audio 1.5?",
  overviewP1:
    "Introduced by ByteDance Seed on November 30, 2026, Seed Audio 1.5 is a next-generation multimodal audio foundation model engineered for film, advertising, podcasts, audiobooks, and global video localization.",
  overviewP2:
    "Compared with Seed Audio 1.0, version 1.5 triples single-pass duration up to six minutes, understands reference videos directly, separates voices and sound effects into editable post-production stems, and delivers natural 30-language video dubbing that preserves speaker identity and pacing.",
  languagesEyebrow: "Global localization",
  languagesTitle: "30 supported target languages",
  languagesDesc:
    "Dub Chinese or English source videos into major European, Asian, Middle Eastern, and Latin American markets — including regional variants for Spain vs. Mexico Spanish and Brazil vs. Portugal Portuguese.",
  specsEyebrow: "Technical specs",
  specsTitle: "Seed Audio 1.5 Video Translation specifications",
  specsDesc: "Exact input limits, controls, and deliverables wired into DreamFace Studio Apps.",
  specCol1: "Specification",
  specCol2: "Details & DreamFace controls",
  pricingEyebrow: "Transparent pay-as-you-go pricing",
  pricingTitle: "Billed by exact video length.",
  pricingP1:
    "Seed Audio 1.5 Video Translation is billed transparently by exact video duration. DreamFace checks your uploaded video before submitting so you always know the exact credit total up front — with no subscription required.",
  pricingP2:
    "Translating the same clip into multiple languages reuses your already-verified upload inside the Studio App, so localizing one product demo into 5 markets takes just a few clicks.",
  pricingCta: "Check your video quote in Studio",
  pricingCardTitle: "1-minute translated video (MP4 + audio + SRTs)",
  pricingCardSub: "No subscription · Pay only for the seconds you dub",
  creditsUnit: "credits",
  useCasesEyebrow: "Where creators use it",
  useCasesTitle: "Built for global reach without re-recording.",
  stepsEyebrow: "Zero learning curve",
  stepsTitle: "How to translate a video in 3 steps",
  stepsCta: "Open AI Video Translator",
  faqEyebrow: "Questions, answered",
  faqTitle: "Seed Audio 1.5 FAQ",
  sourcesEyebrow: "Sources & availability",
  sourcesTitle: "Official model release, connected to DreamFace Studio.",
  relatedTitle: "Try Seed Audio 1.5 in DreamFace",
  relatedDesc: "Launch the guided 3-step Video Translator directly inside Studio Apps."
};

const BODY_TRANSLATIONS: Partial<Record<Locale, SeedAudioBodyCopy>> = {
  "zh-CN": {
    overviewEyebrow: "面向专业内容制作",
    overviewTitle: "什么是 Seed Audio 1.5？",
    overviewP1: "Seed Audio 1.5 是字节跳动 Seed 团队于 2026 年 11 月 30 日推出的新一代多模态音频基础模型，专为影视、广告、播客、有声书与全球视频本地化打造。",
    overviewP2: "相比 1.0 版本，1.5 单次处理时长提升 3 倍至 6 分钟，可直接理解参考视频画面，支持人声与音效分轨输出，并提供保留原说话人音色与节奏的 30 种语言自然配音。",
    languagesEyebrow: "全球化本地分发",
    languagesTitle: "支持 30 种目标语言",
    languagesDesc: "将中/英文原视频一键配音至欧美、日韩、东南亚、中东及拉美主流市场，并细分为西班牙/墨西哥西语、巴西/葡萄牙葡语等地区变体。",
    specsEyebrow: "技术规格",
    specsTitle: "Seed Audio 1.5 视频翻译规格参数",
    specsDesc: "DreamFace Studio 应用内已接入的完整输入限制、控制项与交付文件。",
    specCol1: "规格项",
    specCol2: "详情与 DreamFace 控制项",
    pricingEyebrow: "透明按秒计费",
    pricingTitle: "按视频实际时长精确计费。",
    pricingP1: "DreamFace 在提交前自动检测视频精确时长并展示所需积分，无需订阅，按实际配音秒数透明扣费。",
    pricingP2: "同一段视频翻译为多个语种时可直接复用已上传素材，把一条产品演示分发到 5 个海外市场只需几次点击。",
    pricingCta: "在工作台查看视频报价",
    pricingCardTitle: "1 分钟译制视频（MP4 + 音轨 + 双语 SRT）",
    pricingCardSub: "免订阅 · 仅按实际配音时长计费",
    creditsUnit: "积分",
    useCasesEyebrow: "典型应用场景",
    useCasesTitle: "无需重拍重录，轻松触达全球观众。",
    stepsEyebrow: "零学习成本",
    stepsTitle: "3 步完成 AI 视频翻译配音",
    stepsCta: "打开 AI 视频翻译工作台",
    faqEyebrow: "常见问题解答",
    faqTitle: "Seed Audio 1.5 常见问题",
    sourcesEyebrow: "官方来源与可用性",
    sourcesTitle: "官方模型发布，已直连 DreamFace Studio。",
    relatedTitle: "在 DreamFace 体验 Seed Audio 1.5",
    relatedDesc: "直接在 Studio 应用中启动引导式 3 步视频翻译工作台。"
  },
  "zh-TW": {
    overviewEyebrow: "為專業內容製作而生",
    overviewTitle: "什麼是 Seed Audio 1.5？",
    overviewP1: "Seed Audio 1.5 是位元組跳動 Seed 團隊於 2026 年 11 月 30 日推出的新一代多模態音訊基礎模型，專為影視、廣告、Podcast、有聲書與全球影片在地化打造。",
    overviewP2: "相較 1.0 版本，1.5 單次處理長度提升 3 倍至 6 分鐘，能直接理解參考影片畫面，支援人聲與音效分軌，並提供保留原說話者音色與節奏的 30 種語言自然配音。",
    languagesEyebrow: "全球在地化發行",
    languagesTitle: "支援 30 種目標語言",
    languagesDesc: "將中／英文原影片一鍵配音至歐美、日韓、東南亞、中東與拉美市場，並區分西班牙／墨西哥西語、巴西／葡萄牙葡語等地區變體。",
    specsEyebrow: "技術規格",
    specsTitle: "Seed Audio 1.5 影片翻譯規格參數",
    specsDesc: "DreamFace Studio 應用程式內已整合的完整輸入限制、控制項與匯出檔案。",
    specCol1: "規格項目",
    specCol2: "詳情與 DreamFace 控制項",
    pricingEyebrow: "透明按秒計費",
    pricingTitle: "依影片實際長度精準計費。",
    pricingP1: "DreamFace 會在送出前自動偵測影片精確長度並顯示所需點數，免訂閱，僅依實際配音秒數計費。",
    pricingP2: "同一支影片翻譯成多種語言時可直接重複使用已上傳素材，將產品介紹推廣到多個海外市場只需幾下點擊。",
    pricingCta: "前往工作台查看報價",
    pricingCardTitle: "1 分鐘譯製影片（MP4 + 音軌 + 雙語 SRT）",
    pricingCardSub: "免訂閱 · 僅依實際配音秒數計費",
    creditsUnit: "點數",
    useCasesEyebrow: "常見應用場景",
    useCasesTitle: "無需重拍重錄，輕鬆觸及全球觀眾。",
    stepsEyebrow: "零學習門檻",
    stepsTitle: "3 步驟完成 AI 影片翻譯配音",
    stepsCta: "開啟 AI 影片翻譯工作台",
    faqEyebrow: "常見問題解答",
    faqTitle: "Seed Audio 1.5 常見問題",
    sourcesEyebrow: "官方來源與可用性",
    sourcesTitle: "官方模型發布，已直連 DreamFace Studio。",
    relatedTitle: "在 DreamFace 體驗 Seed Audio 1.5",
    relatedDesc: "直接在 Studio 應用程式中啟動 3 步驟影片翻譯工作台。"
  },
  ja: {
    overviewEyebrow: "プロ品質の制作に対応",
    overviewTitle: "Seed Audio 1.5 とは？",
    overviewP1: "2026年11月30日にByteDance Seedが発表したSeed Audio 1.5は、映像・広告・ポッドキャスト・グローバル動画ローカライズ向けの次世代マルチモーダル音声基盤モデルです。",
    overviewP2: "1.0から最大処理時間が3倍の6分へと拡張され、話者の声質や間を保った30言語の自然な吹き替えと、編集可能な音声トラック・字幕出力を実現します。",
    languagesEyebrow: "グローバル展開",
    languagesTitle: "30の対象言語に対応",
    languagesDesc: "中国語・英語の元動画を欧米・アジア・中東・中南米の主要言語へ吹き替え。スペイン語（スペイン／メキシコ）やポルトガル語（ブラジル／ポルトガル）などの地域差にも対応します。",
    specsEyebrow: "技術仕様",
    specsTitle: "Seed Audio 1.5 動画翻訳の仕様",
    specsDesc: "DreamFace Studioアプリに統合された入力上限・設定項目・出力ファイル一覧。",
    specCol1: "仕様項目",
    specCol2: "詳細・DreamFaceでの設定",
    pricingEyebrow: "わかりやすい従量課金",
    pricingTitle: "動画の正確な長さに応じた料金。",
    pricingP1: "アップロード時に動画の長さを自動判定し、実行前に必要クレジット数を明示。サブスクリプション不要で使った分だけ支払えます。",
    pricingP2: "同じ動画を複数言語へ展開する場合もアップロード済み素材を再利用できるため、数クリックで多地域展開が可能です。",
    pricingCta: "Studioで見積もりを確認",
    pricingCardTitle: "1分間の翻訳動画（MP4＋音声＋SRT）",
    pricingCardSub: "サブスク不要 · 吹き替え秒数に応じた課金",
    creditsUnit: "クレジット",
    useCasesEyebrow: "主な活用シーン",
    useCasesTitle: "撮り直しなしで世界中の視聴者へ。",
    stepsEyebrow: "かんたん操作",
    stepsTitle: "3ステップで動画を翻訳・吹き替え",
    stepsCta: "AI動画翻訳を開く",
    faqEyebrow: "よくある質問",
    faqTitle: "Seed Audio 1.5 FAQ",
    sourcesEyebrow: "公式情報・提供状況",
    sourcesTitle: "公式モデルを DreamFace Studio で今すぐ利用可能。",
    relatedTitle: "DreamFace で Seed Audio 1.5 を試す",
    relatedDesc: "Studioアプリ内の3ステップ動画翻訳ツールをすぐに起動できます。"
  },
  ko: {
    overviewEyebrow: "전문 제작 환경에 최적화",
    overviewTitle: "Seed Audio 1.5란 무엇인가요?",
    overviewP1: "2026년 11월 30일 ByteDance Seed가 공개한 Seed Audio 1.5는 영상, 광고, 팟캐스트, 글로벌 비디오 현지화를 위한 차세대 멀티모달 오디오 파운데이션 모델입니다.",
    overviewP2: "1.0 대비 최대 처리 길이가 3배인 6분으로 늘어났으며, 원래 화자의 음색과 호흡을 살린 30개 언어 자연 더빙과 분리 오디오·이중 언어 SRT 출력을 지원합니다.",
    languagesEyebrow: "글로벌 현지화",
    languagesTitle: "30개 대상 언어 지원",
    languagesDesc: "중국어·영어 원본 영상을 유럽, 아시아, 중동, 중남미 주요 언어로 더빙하며 스페인어(스페인/멕시코), 포르투갈어(브라질/포르투갈) 등 지역 변형도 지원합니다.",
    specsEyebrow: "기술 사양",
    specsTitle: "Seed Audio 1.5 영상 번역 사양",
    specsDesc: "DreamFace Studio 앱에 연동된 입력 제한, 제어 옵션 및 결과물 목록입니다.",
    specCol1: "사양 항목",
    specCol2: "세부 내용 및 DreamFace 옵션",
    pricingEyebrow: "투명한 종량제 요금",
    pricingTitle: "정확한 영상 길이 기준 과금.",
    pricingP1: "업로드한 영상 길이를 실행 전 자동 확인해 필요한 크레딧을 미리 안내합니다. 구독 없이 사용한 초만큼만 결제하세요.",
    pricingP2: "같은 영상을 여러 언어로 번역할 때 업로드한 파일을 재사용해 몇 번의 클릭만으로 다국어 버전을 만들 수 있습니다.",
    pricingCta: "Studio에서 견적 확인",
    pricingCardTitle: "1분 번역 영상 (MP4 + 오디오 + SRT)",
    pricingCardSub: "구독 없음 · 더빙한 길이만큼만 결제",
    creditsUnit: "크레딧",
    useCasesEyebrow: "주요 활용 분야",
    useCasesTitle: "재촬영 없이 전 세계 시청자에게.",
    stepsEyebrow: "누구나 쉽게",
    stepsTitle: "3단계로 영상 번역·더빙하기",
    stepsCta: "AI 영상 번역 열기",
    faqEyebrow: "자주 묻는 질문",
    faqTitle: "Seed Audio 1.5 FAQ",
    sourcesEyebrow: "공식 출처 및 지원",
    sourcesTitle: "공식 모델 출시, DreamFace Studio에 바로 연동.",
    relatedTitle: "DreamFace에서 Seed Audio 1.5 체험하기",
    relatedDesc: "Studio 앱에서 3단계 영상 번역 도구를 바로 실행해 보세요."
  }
};

const EN: SeedAudioArticleCopy = {
  pageTitle: "Seed Audio 1.5 AI Video Translation & 30-Language Dubbing | DreamFace",
  pageDescription:
    "Translate and dub Chinese or English videos (4s–6 min) into 30 languages with ByteDance Seed Audio 1.5 on DreamFace. Preserves original voice timbre, timing, and outputs MP4, audio track & SRT subtitles.",
  breadcrumbHome: "Home",
  breadcrumbVideo: "AI Video",
  eyebrow: "ByteDance Seed Audio 1.5 · Now Live",
  heroTitlePrefix: "AI Video Translation &",
  heroTitleAccent: "30-Language Dubbing.",
  heroLead: "Same voice. Same pacing. Global reach.",
  heroDescription:
    "Upload any 4s–6m Chinese or English video and dub it into 30 languages while preserving the speaker's voice timbre and cadence — with dubbed MP4, standalone audio track, and bilingual SRT subtitles.",
  ctaPrimary: "Try Video Translator",
  ctaSecondary: "View 30 Languages",
  availability: "Available in DreamFace Studio · No prompt required · 4s–6 min MP4/MOV",
  watchNav: "3-Step Guide ↓",
  nav: {
    overview: "What is Seed Audio 1.5",
    languages: "30 Languages",
    specifications: "Specifications",
    pricing: "Pricing",
    howItWorks: "3-Step Guide",
    faq: "FAQ"
  },
  body: EN_BODY
};

const TRANSLATIONS: Partial<Record<Locale, Partial<Omit<SeedAudioArticleCopy, "body">>>> = {
  "zh-CN": {
    pageTitle: "Seed Audio 1.5 AI 视频翻译与 30 种语言配音指南 | DreamFace",
    pageDescription:
      "在 DreamFace 上使用字节跳动 Seed Audio 1.5，将 4 秒至 6 分钟的中/英文视频一键翻译配音为 30 种语言，保留原声色与节奏，输出译制 MP4、独立音轨与双语 SRT 字幕。",
    breadcrumbHome: "首页",
    breadcrumbVideo: "AI 视频",
    eyebrow: "ByteDance Seed Audio 1.5 · 现已上线",
    heroTitlePrefix: "AI 视频一键翻译与",
    heroTitleAccent: "30 种语言原声配音",
    heroLead: "保留原声色，同步口型节奏，一键出海。",
    heroDescription:
      "上传 4 秒至 6 分钟的中/英文视频，保留原说话人音色与节奏，一键输出译制 MP4、独立配音音轨与双语 SRT 字幕，支持术语表和自定义字幕。",
    ctaPrimary: "立即体验翻译工作台",
    ctaSecondary: "查看 30 种支持语言",
    availability: "已在 DreamFace Studio 上线 · 无需提示词 · 支持 4 秒–6 分钟 MP4/MOV",
    watchNav: "3 步上手指南 ↓",
    nav: { overview: "什么是 Seed Audio 1.5", languages: "30 种语言", specifications: "规格参数", pricing: "积分定价", howItWorks: "3 步指南", faq: "常见问题" }
  },
  "zh-TW": {
    pageTitle: "Seed Audio 1.5 AI 影片翻譯與 30 種語言配音指南 | DreamFace",
    pageDescription:
      "在 DreamFace 使用位元組跳動 Seed Audio 1.5，將 4 秒至 6 分鐘的中／英文影片一鍵翻譯配音為 30 種語言，保留原說話者音色與節奏，匯出譯製 MP4、獨立音軌與雙語 SRT 字幕。",
    breadcrumbHome: "首頁",
    breadcrumbVideo: "AI 影片",
    eyebrow: "ByteDance Seed Audio 1.5 · 現已上線",
    heroTitlePrefix: "AI 影片一鍵翻譯與",
    heroTitleAccent: "30 種語言原聲配音",
    heroLead: "保留原聲色，同步節奏，輕鬆面向全球觀眾。",
    heroDescription:
      "上傳 4 秒至 6 分鐘的中／英文影片，保留原說話者音色與節奏，一鍵匯出譯製 MP4、獨立音軌與雙語 SRT 字幕，支援術語表與自訂字幕。",
    ctaPrimary: "立即體驗翻譯工作台",
    ctaSecondary: "查看 30 種支援語言",
    availability: "已在 DreamFace Studio 上線 · 免寫提示詞 · 支援 4 秒–6 分鐘 MP4/MOV",
    watchNav: "3 步驟指南 ↓",
    nav: { overview: "認識 Seed Audio 1.5", languages: "30 種語言", specifications: "規格參數", pricing: "點數定價", howItWorks: "3 步驟指南", faq: "常見問題" }
  },
  ja: {
    pageTitle: "Seed Audio 1.5 AI動画翻訳・30言語吹き替えガイド | DreamFace",
    pageDescription:
      "DreamFaceでByteDance Seed Audio 1.5を使い、4秒〜6分の中国語・英語動画を30言語に翻訳・吹き替え。元の声質とテンポを保ったままMP4・音声トラック・SRT字幕を出力します。",
    breadcrumbHome: "ホーム",
    breadcrumbVideo: "AI動画",
    eyebrow: "ByteDance Seed Audio 1.5 · 提供開始",
    heroTitlePrefix: "AI動画翻訳＆",
    heroTitleAccent: "30言語吹き替え",
    heroLead: "元の声とテンポのまま、世界中の視聴者へ。",
    heroDescription:
      "4秒〜6分の中国語・英語動画をアップロードするだけで、話者の声質や間を保ったまま30言語に吹き替え。翻訳済みMP4、独立音声トラック、2言語SRT字幕を一括出力できます。",
    ctaPrimary: "動画翻訳を試す",
    ctaSecondary: "対応30言語を見る",
    availability: "DreamFace Studioで利用可能 · プロンプト不要 · 4秒〜6分のMP4/MOV対応",
    watchNav: "3ステップガイド ↓",
    nav: { overview: "Seed Audio 1.5とは", languages: "30言語", specifications: "仕様", pricing: "料金", howItWorks: "使い方", faq: "よくある質問" }
  },
  ko: {
    pageTitle: "Seed Audio 1.5 AI 영상 번역 및 30개 언어 더빙 가이드 | DreamFace",
    pageDescription:
      "DreamFace에서 ByteDance Seed Audio 1.5로 4초~6분 분량의 중국어·영어 영상을 30개 언어로 번역·더빙하세요. 원래 음색과 호흡을 유지하며 MP4, 오디오 트랙, SRT 자막을 제공합니다.",
    breadcrumbHome: "홈",
    breadcrumbVideo: "AI 영상",
    eyebrow: "ByteDance Seed Audio 1.5 · 지금 이용 가능",
    heroTitlePrefix: "AI 영상 번역 및",
    heroTitleAccent: "30개 언어 더빙",
    heroLead: "원래 목소리와 호흡 그대로, 전 세계 시청자에게.",
    heroDescription:
      "4초~6분 분량의 중국어·영어 영상을 업로드하면 원래 화자의 음색과 리듬을 살려 30개 언어로 더빙합니다. 더빙 MP4, 분리 오디오 트랙, 이중 언어 SRT 자막을 한 번에 받아보세요.",
    ctaPrimary: "영상 번역 시작하기",
    ctaSecondary: "30개 지원 언어 보기",
    availability: "DreamFace Studio에서 이용 가능 · 프롬프트 불필요 · 4초~6분 MP4/MOV",
    watchNav: "3단계 가이드 ↓",
    nav: { overview: "Seed Audio 1.5 소개", languages: "30개 언어", specifications: "사양", pricing: "가격", howItWorks: "사용 방법", faq: "FAQ" }
  },
  es: {
    pageTitle: "Seed Audio 1.5: traducción y doblaje de video con IA en 30 idiomas | DreamFace",
    pageDescription: "Traduce y dobla videos en chino o inglés (4 s–6 min) a 30 idiomas con ByteDance Seed Audio 1.5 en DreamFace, conservando la voz original y generando MP4, audio y subtítulos SRT.",
    breadcrumbHome: "Inicio", breadcrumbVideo: "Video IA", eyebrow: "ByteDance Seed Audio 1.5 · Ya disponible",
    heroTitlePrefix: "Traducción de video IA y", heroTitleAccent: "doblaje en 30 idiomas.", heroLead: "Misma voz. Mismo ritmo. Alcance global.",
    heroDescription: "Sube un video en chino o inglés de 4 s a 6 min y dóblalo a 30 idiomas preservando la voz y el ritmo originales, con MP4 doblado, pista de audio independiente y subtítulos SRT.",
    ctaPrimary: "Probar traductor de video", ctaSecondary: "Ver 30 idiomas", availability: "Disponible en DreamFace Studio · Sin prompts · MP4/MOV de 4 s–6 min", watchNav: "Guía en 3 pasos ↓",
    nav: { overview: "Qué es Seed Audio 1.5", languages: "30 idiomas", specifications: "Especificaciones", pricing: "Precios", howItWorks: "Cómo funciona", faq: "FAQ" }
  },
  "pt-BR": {
    pageTitle: "Seed Audio 1.5: tradução e dublagem de vídeo com IA em 30 idiomas | DreamFace",
    pageDescription: "Traduza e duble vídeos em chinês ou inglês (4 s–6 min) para 30 idiomas com o ByteDance Seed Audio 1.5 no DreamFace, preservando voz, ritmo, MP4 dublado, áudio e legendas SRT.",
    breadcrumbHome: "Início", breadcrumbVideo: "Vídeo IA", eyebrow: "ByteDance Seed Audio 1.5 · Disponível agora",
    heroTitlePrefix: "Tradução de vídeo IA e", heroTitleAccent: "dublagem em 30 idiomas.", heroLead: "Mesma voz. Mesmo ritmo. Alcance global.",
    heroDescription: "Envie vídeos em chinês ou inglês de 4 s a 6 min e duble para 30 idiomas preservando a voz e o ritmo originais — com MP4 dublado, faixa de áudio separada e legendas SRT.",
    ctaPrimary: "Testar tradutor de vídeo", ctaSecondary: "Ver 30 idiomas", availability: "Disponível no DreamFace Studio · Sem prompts · MP4/MOV de 4 s–6 min", watchNav: "Guia em 3 passos ↓",
    nav: { overview: "O que é Seed Audio 1.5", languages: "30 idiomas", specifications: "Especificações", pricing: "Preços", howItWorks: "Como funciona", faq: "FAQ" }
  },
  fr: {
    pageTitle: "Seed Audio 1.5 : traduction et doublage vidéo IA en 30 langues | DreamFace",
    pageDescription: "Traduisez et doublez vos vidéos en chinois ou anglais (4 s–6 min) en 30 langues avec ByteDance Seed Audio 1.5 sur DreamFace, en conservant la voix d'origine avec MP4, audio et SRT.",
    breadcrumbHome: "Accueil", breadcrumbVideo: "Vidéo IA", eyebrow: "ByteDance Seed Audio 1.5 · Disponible",
    heroTitlePrefix: "Traduction vidéo IA et", heroTitleAccent: "doublage en 30 langues.", heroLead: "Même voix. Même rythme. Portée mondiale.",
    heroDescription: "Importez une vidéo en chinois ou anglais (4 s à 6 min) et doublez-la en 30 langues en gardant le timbre et le rythme d'origine — avec MP4 doublé, piste audio et sous-titres SRT.",
    ctaPrimary: "Essayer le traducteur vidéo", ctaSecondary: "Voir les 30 langues", availability: "Disponible dans DreamFace Studio · Sans prompt · MP4/MOV 4 s–6 min", watchNav: "Guide en 3 étapes ↓",
    nav: { overview: "Présentation", languages: "30 langues", specifications: "Spécifications", pricing: "Tarifs", howItWorks: "Mode d'emploi", faq: "FAQ" }
  },
  de: {
    pageTitle: "Seed Audio 1.5: KI-Videoübersetzung & Synchronisation in 30 Sprachen | DreamFace",
    pageDescription: "Übersetze und synchronisiere chinesische oder englische Videos (4 Sek.–6 Min.) in 30 Sprachen mit ByteDance Seed Audio 1.5 auf DreamFace — inklusive Originalstimme, MP4, Tonspur & SRT.",
    breadcrumbHome: "Startseite", breadcrumbVideo: "KI-Video", eyebrow: "ByteDance Seed Audio 1.5 · Jetzt live",
    heroTitlePrefix: "KI-Videoübersetzung &", heroTitleAccent: "Synchronisation in 30 Sprachen.", heroLead: "Gleiche Stimme. Gleiches Timing. Globale Reichweite.",
    heroDescription: "Lade ein chinesisches oder englisches Video (4 Sek.–6 Min.) hoch und synchronisiere es in 30 Sprachen mit Originalstimme, MP4, separater Tonspur und SRT-Untertiteln.",
    ctaPrimary: "Video-Übersetzer testen", ctaSecondary: "30 Sprachen ansehen", availability: "Im DreamFace Studio verfügbar · Ohne Prompt · 4 Sek.–6 Min. MP4/MOV", watchNav: "3-Schritte-Anleitung ↓",
    nav: { overview: "Über Seed Audio 1.5", languages: "30 Sprachen", specifications: "Spezifikationen", pricing: "Preise", howItWorks: "Anleitung", faq: "FAQ" }
  },
  it: {
    pageTitle: "Seed Audio 1.5: traduzione e doppiaggio video IA in 30 lingue | DreamFace",
    pageDescription: "Traduci e doppia video in cinese o inglese (4 s–6 min) in 30 lingue con ByteDance Seed Audio 1.5 su DreamFace, mantenendo voce e ritmo originali con MP4, audio e sottotitoli SRT.",
    breadcrumbHome: "Home", breadcrumbVideo: "Video IA", eyebrow: "ByteDance Seed Audio 1.5 · Disponibile ora",
    heroTitlePrefix: "Traduzione video IA e", heroTitleAccent: "doppiaggio in 30 lingue.", heroLead: "Stessa voce. Stesso ritmo. Portata globale.",
    heroDescription: "Carica un video in cinese o inglese (4 s–6 min) e doppialo in 30 lingue mantenendo timbro e ritmo originali, con MP4 doppiato, traccia audio e sottotitoli SRT.",
    ctaPrimary: "Prova il traduttore video", ctaSecondary: "Vedi le 30 lingue", availability: "Disponibile in DreamFace Studio · Senza prompt · MP4/MOV 4 s–6 min", watchNav: "Guida in 3 passi ↓",
    nav: { overview: "Cos'è Seed Audio 1.5", languages: "30 lingue", specifications: "Specifiche", pricing: "Prezzi", howItWorks: "Come funziona", faq: "FAQ" }
  },
  ru: {
    pageTitle: "Seed Audio 1.5: ИИ-перевод и дубляж видео на 30 языков | DreamFace",
    pageDescription: "Переводите и дублируйте видео на китайском или английском (4 сек–6 мин) на 30 языков с ByteDance Seed Audio 1.5 в DreamFace: сохранение голоса, MP4, аудиодорожка и SRT.",
    breadcrumbHome: "Главная", breadcrumbVideo: "ИИ-видео", eyebrow: "ByteDance Seed Audio 1.5 · Уже доступно",
    heroTitlePrefix: "ИИ-перевод видео и", heroTitleAccent: "дубляж на 30 языков.", heroLead: "Тот же голос. Тот же темп. Глобальный охват.",
    heroDescription: "Загрузите видео на китайском или английском (4 сек–6 мин) и переведите на 30 языков с сохранением голоса и ритма — с MP4, отдельной аудиодорожкой и субтитрами SRT.",
    ctaPrimary: "Попробовать перевод видео", ctaSecondary: "Посмотреть 30 языков", availability: "Доступно в DreamFace Studio · Без промптов · MP4/MOV 4 сек–6 мин", watchNav: "Гайд за 3 шага ↓",
    nav: { overview: "О Seed Audio 1.5", languages: "30 языков", specifications: "Характеристики", pricing: "Цены", howItWorks: "Как это работает", faq: "FAQ" }
  },
  vi: {
    pageTitle: "Seed Audio 1.5: Dịch & lồng tiếng video AI sang 30 ngôn ngữ | DreamFace",
    pageDescription: "Dịch và lồng tiếng video tiếng Trung hoặc tiếng Anh (4 giây–6 phút) sang 30 ngôn ngữ với ByteDance Seed Audio 1.5 trên DreamFace, giữ nguyên giọng nói cùng MP4, audio và SRT.",
    breadcrumbHome: "Trang chủ", breadcrumbVideo: "Video AI", eyebrow: "ByteDance Seed Audio 1.5 · Đã ra mắt",
    heroTitlePrefix: "Dịch video AI &", heroTitleAccent: "lồng tiếng 30 ngôn ngữ.", heroLead: "Giữ nguyên chất giọng. Đồng bộ nhịp nói. Vươn ra toàn cầu.",
    heroDescription: "Tải lên video tiếng Trung hoặc tiếng Anh (4 giây–6 phút) và lồng tiếng sang 30 ngôn ngữ với MP4 lồng tiếng, file âm thanh riêng và phụ đề SRT song ngữ.",
    ctaPrimary: "Thử dịch video ngay", ctaSecondary: "Xem 30 ngôn ngữ", availability: "Có sẵn trong DreamFace Studio · Không cần prompt · MP4/MOV 4 giây–6 phút", watchNav: "Hướng dẫn 3 bước ↓",
    nav: { overview: "Seed Audio 1.5 là gì", languages: "30 ngôn ngữ", specifications: "Thông số", pricing: "Bảng giá", howItWorks: "Cách dùng", faq: "FAQ" }
  },
  th: {
    pageTitle: "Seed Audio 1.5 แปลและพากย์เสียงวิดีโอ AI 30 ภาษา | DreamFace",
    pageDescription: "แปลและพากย์เสียงวิดีโอภาษาจีนหรืออังกฤษ (4 วินาที–6 นาที) เป็น 30 ภาษาด้วย ByteDance Seed Audio 1.5 บน DreamFace คงเสียงเดิมพร้อม MP4 ไฟล์เสียง และ SRT",
    breadcrumbHome: "หน้าแรก", breadcrumbVideo: "วิดีโอ AI", eyebrow: "ByteDance Seed Audio 1.5 · พร้อมใช้งานแล้ว",
    heroTitlePrefix: "แปลวิดีโอ AI และ", heroTitleAccent: "พากย์เสียง 30 ภาษา", heroLead: "เสียงเดิม จังหวะเดิม เข้าถึงผู้ชมทั่วโลก",
    heroDescription: "อัปโหลดวิดีโอภาษาจีนหรืออังกฤษ (4 วินาที–6 นาที) เพื่อพากย์เสียงเป็น 30 ภาษาโดยคงโทนเสียงและจังหวะเดิม พร้อม MP4 เสียงแยก และซับไตเติล SRT",
    ctaPrimary: "ลองใช้เครื่องมือแปลวิดีโอ", ctaSecondary: "ดูทั้ง 30 ภาษา", availability: "ใช้งานได้ใน DreamFace Studio · ไม่ต้องเขียนพรอมต์ · MP4/MOV 4 วิ–6 นาที", watchNav: "คู่มือ 3 ขั้นตอน ↓",
    nav: { overview: "Seed Audio 1.5 คืออะไร", languages: "30 ภาษา", specifications: "สเปก", pricing: "ราคา", howItWorks: "วิธีใช้งาน", faq: "คำถามที่พบบ่อย" }
  },
  nl: {
    pageTitle: "Seed Audio 1.5: AI-videovertaling & dubbing in 30 talen | DreamFace",
    pageDescription: "Vertaal en dub Chinese of Engelse video's (4 sec–6 min) in 30 talen met ByteDance Seed Audio 1.5 op DreamFace, met behoud van stem en timing plus MP4, audio en SRT.",
    breadcrumbHome: "Home", breadcrumbVideo: "AI-video", eyebrow: "ByteDance Seed Audio 1.5 · Nu live",
    heroTitlePrefix: "AI-videovertaling &", heroTitleAccent: "dubbing in 30 talen.", heroLead: "Dezelfde stem. Hetzelfde tempo. Wereldwijd bereik.",
    heroDescription: "Upload een Chinese of Engelse video (4 sec–6 min) en dub deze in 30 talen met behoud van stem en timing — inclusief MP4, losse audiotrack en SRT-ondertitels.",
    ctaPrimary: "Probeer videovertaler", ctaSecondary: "Bekijk 30 talen", availability: "Beschikbaar in DreamFace Studio · Geen prompt nodig · 4 sec–6 min MP4/MOV", watchNav: "Gids in 3 stappen ↓",
    nav: { overview: "Over Seed Audio 1.5", languages: "30 talen", specifications: "Specificaties", pricing: "Prijzen", howItWorks: "Zo werkt het", faq: "FAQ" }
  },
  he: {
    pageTitle: "Seed Audio 1.5: תרגום ודיבוב וידאו ב-AI ל-30 שפות | DreamFace",
    pageDescription: "תרגמו ודבבו סרטונים בסינית או אנגלית (4 שניות–6 דקות) ל-30 שפות עם ByteDance Seed Audio 1.5 ב-DreamFace, כולל שמירת קול, MP4, רצועת שמע וכתוביות SRT.",
    breadcrumbHome: "דף הבית", breadcrumbVideo: "וידאו AI", eyebrow: "ByteDance Seed Audio 1.5 · זמין כעת",
    heroTitlePrefix: "תרגום וידאו AI ו", heroTitleAccent: "דיבוב ל-30 שפות.", heroLead: "אותו קול. אותו קצב. קהל עולמי.",
    heroDescription: "העלו סרטון בסינית או אנגלית (4 שניות–6 דקות) ודבבו אותו ל-30 שפות תוך שמירה על קול הדובר — כולל MP4 מדובב, רצועת שמע וכתוביות SRT.",
    ctaPrimary: "נסו את מתרגם הווידאו", ctaSecondary: "צפו ב-30 השפות", availability: "זמין ב-DreamFace Studio · ללא צורך בפרומפט · MP4/MOV עד 6 דקות", watchNav: "מדריך ב-3 שלבים ↓",
    nav: { overview: "מה זה Seed Audio 1.5", languages: "30 שפות", specifications: "מפרט", pricing: "מחירים", howItWorks: "איך זה עובד", faq: "שאלות נפוצות" }
  },
  ar: {
    pageTitle: "Seed Audio 1.5: ترجمة ودبلجة الفيديو بالذكاء الاصطناعي إلى 30 لغة | DreamFace",
    pageDescription: "ترجم ودبلج الفيديوهات الصينية أو الإنجليزية (4 ثوانٍ–6 دقائق) إلى 30 لغة باستخدام ByteDance Seed Audio 1.5 على DreamFace مع الحفاظ على الصوت وملفات MP4 والصوت وSRT.",
    breadcrumbHome: "الرئيسية", breadcrumbVideo: "فيديو الذكاء الاصطناعي", eyebrow: "ByteDance Seed Audio 1.5 · متاح الآن",
    heroTitlePrefix: "ترجمة الفيديو بالذكاء الاصطناعي و", heroTitleAccent: "الدبلجة إلى 30 لغة.", heroLead: "نفس الصوت. نفس الإيقاع. وصول عالمي.",
    heroDescription: "ارفع فيديو بالصينية أو الإنجليزية (4 ثوانٍ–6 دقائق) ودبلجه إلى 30 لغة مع الحفاظ على نبرة الصوت والإيقاع — مع ملف MP4 مدبلج، مسار صوتي، وترجمة SRT.",
    ctaPrimary: "جرّب مترجم الفيديو", ctaSecondary: "عرض 30 لغة", availability: "متاح في DreamFace Studio · بدون أوامر نصية · MP4/MOV حتى 6 دقائق", watchNav: "دليل من 3 خطوات ↓",
    nav: { overview: "ما هو Seed Audio 1.5", languages: "30 لغة", specifications: "المواصفات", pricing: "الأسعار", howItWorks: "كيف يعمل", faq: "الأسئلة الشائعة" }
  }
};

export function getSeedAudioArticleCopy(rawLocale?: string | null): { locale: Locale; copy: SeedAudioArticleCopy } {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const override = TRANSLATIONS[locale];
  const body = BODY_TRANSLATIONS[locale] ?? EN_BODY;
  if (!override) return { locale, copy: { ...EN, body } };
  return {
    locale,
    copy: {
      ...EN,
      ...override,
      nav: { ...EN.nav, ...override.nav },
      body
    }
  };
}
