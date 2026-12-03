import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type SeedanceFlashBodyCopy = {
  overviewEyebrow: string;
  overviewTitle: string;
  specsEyebrow: string;
  specsTitle: string;
  specsDesc: string;
  examplesEyebrow: string;
  examplesTitle: string;
  pricingEyebrow: string;
  pricingTitle: string;
  pricingCta: string;
  useCasesEyebrow: string;
  useCasesTitle: string;
  promptEyebrow: string;
  promptTitle: string;
  promptCta: string;
  faqEyebrow: string;
  faqTitle: string;
  sourcesEyebrow: string;
  sourcesTitle: string;
};

export type SeedanceFlashArticleCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbHome: string;
  breadcrumbVideo: string;
  eyebrow: string;
  heroLeadLine1: string;
  heroLeadLine2: string;
  heroDescription: string;
  ctaText: string;
  ctaImage: string;
  ctaReference: string;
  availabilityPrefix: string;
  watchExamples: string;
  nav: {
    overview: string;
    specifications: string;
    examples: string;
    pricing: string;
    promptGuide: string;
    faq: string;
  };
  body: SeedanceFlashBodyCopy;
};

const EN_BODY: SeedanceFlashBodyCopy = {
  overviewEyebrow: "The model, explained",
  overviewTitle: "What is Seedance 2.5 Flash?",
  specsEyebrow: "At a glance",
  specsTitle: "Seedance 2.5 Flash specifications",
  specsDesc: "Model capabilities and the controls connected to DreamFace Studio.",
  examplesEyebrow: "See the creative directions",
  examplesTitle: "Seedance 2.5 Flash video examples",
  pricingEyebrow: "DreamFace credit pricing",
  pricingTitle: "Choose the settings for your idea.",
  pricingCta: "See your quote in Studio",
  useCasesEyebrow: "Creative possibilities",
  useCasesTitle: "Where a faster workflow helps.",
  promptEyebrow: "Give the scene a clear brief",
  promptTitle: "How to plan a Seedance 2.5 Flash prompt",
  promptCta: "Use this prompt in Studio",
  faqEyebrow: "Questions, answered",
  faqTitle: "Seedance 2.5 Flash FAQ",
  sourcesEyebrow: "Sources & availability",
  sourcesTitle: "Official examples, connected Studio workflows."
};

const BODY_TRANSLATIONS: Partial<Record<Locale, SeedanceFlashBodyCopy>> = {
  "zh-CN": {
    overviewEyebrow: "模型深度解析",
    overviewTitle: "什么是 Seedance 2.5 Flash？",
    specsEyebrow: "核心规格一览",
    specsTitle: "Seedance 2.5 Flash 规格参数",
    specsDesc: "模型核心能力以及已接入 DreamFace Studio 的完整参数控制。",
    examplesEyebrow: "创意方向参考",
    examplesTitle: "Seedance 2.5 Flash 官方视频示例",
    pricingEyebrow: "DreamFace 积分定价",
    pricingTitle: "按创意需求自由选择分辨率与时长。",
    pricingCta: "在工作台查看实时报价",
    useCasesEyebrow: "高频应用场景",
    useCasesTitle: "更快的工作流适合哪些创作？",
    promptEyebrow: "写好分镜与指令",
    promptTitle: "如何规划 Seedance 2.5 Flash 提示词",
    promptCta: "在工作台使用此提示词",
    faqEyebrow: "常见问题解答",
    faqTitle: "Seedance 2.5 Flash 常见问题",
    sourcesEyebrow: "官方来源与可用性",
    sourcesTitle: "官方示例，已直连 DreamFace Studio 工作流。"
  },
  "zh-TW": {
    overviewEyebrow: "模型深度解析",
    overviewTitle: "什麼是 Seedance 2.5 Flash？",
    specsEyebrow: "核心規格一覽",
    specsTitle: "Seedance 2.5 Flash 規格參數",
    specsDesc: "模型核心能力以及已整合至 DreamFace Studio 的完整控制項。",
    examplesEyebrow: "創意方向參考",
    examplesTitle: "Seedance 2.5 Flash 官方影片範例",
    pricingEyebrow: "DreamFace 點數定價",
    pricingTitle: "依創意需求自由選擇解析度與長度。",
    pricingCta: "前往工作台查看即時報價",
    useCasesEyebrow: "高頻應用場景",
    useCasesTitle: "更快速的工作流程適合哪些創作？",
    promptEyebrow: "寫好分鏡與指令",
    promptTitle: "如何規劃 Seedance 2.5 Flash 提示詞",
    promptCta: "在工作台使用此提示詞",
    faqEyebrow: "常見問題解答",
    faqTitle: "Seedance 2.5 Flash 常見問題",
    sourcesEyebrow: "官方來源與可用性",
    sourcesTitle: "官方範例，已直連 DreamFace Studio 工作流。"
  },
  ja: {
    overviewEyebrow: "モデル解説",
    overviewTitle: "Seedance 2.5 Flash とは？",
    specsEyebrow: "仕様一覧",
    specsTitle: "Seedance 2.5 Flash の仕様",
    specsDesc: "DreamFace Studioで利用できるモデル機能と設定項目。",
    examplesEyebrow: "表現サンプル",
    examplesTitle: "Seedance 2.5 Flash 公式動画事例",
    pricingEyebrow: "DreamFace クレジット料金",
    pricingTitle: "用途に合わせて解像度と長さを選択。",
    pricingCta: "Studioで見積もりを確認",
    useCasesEyebrow: "活用アイデア",
    useCasesTitle: "高速ワークフローが活きるシーン",
    promptEyebrow: "プロンプト設計のコツ",
    promptTitle: "Seedance 2.5 Flash プロンプトの書き方",
    promptCta: "このプロンプトをStudioで使う",
    faqEyebrow: "よくある質問",
    faqTitle: "Seedance 2.5 Flash FAQ",
    sourcesEyebrow: "出典・提供状況",
    sourcesTitle: "公式サンプルと DreamFace Studio の連携ワークフロー。"
  },
  ko: {
    overviewEyebrow: "모델 소개",
    overviewTitle: "Seedance 2.5 Flash란?",
    specsEyebrow: "주요 사양",
    specsTitle: "Seedance 2.5 Flash 사양",
    specsDesc: "DreamFace Studio에 연동된 모델 기능과 제어 옵션입니다.",
    examplesEyebrow: "크리에이티브 예시",
    examplesTitle: "Seedance 2.5 Flash 공식 영상 예시",
    pricingEyebrow: "DreamFace 크레딧 요금",
    pricingTitle: "아이디어에 맞는 옵션을 선택하세요.",
    pricingCta: "Studio에서 견적 보기",
    useCasesEyebrow: "활용 사례",
    useCasesTitle: "빠른 워크플로가 빛나는 순간",
    promptEyebrow: "명확한 장면 지시",
    promptTitle: "Seedance 2.5 Flash 프롬프트 작성법",
    promptCta: "Studio에서 이 프롬프트 사용",
    faqEyebrow: "자주 묻는 질문",
    faqTitle: "Seedance 2.5 Flash FAQ",
    sourcesEyebrow: "출처 및 지원",
    sourcesTitle: "공식 예시와 바로 연결된 Studio 워크플로."
  }
};

const EN: SeedanceFlashArticleCopy = {
  pageTitle: "Seedance 2.5 Flash: Official Examples, Specs & DreamFace Guide",
  pageDescription:
    "Explore ByteDance's faster AI video model Seedance 2.5 Flash on DreamFace. Text-to-video, image-to-video, and multimodal references up to 30 seconds with 480p/720p output and audio.",
  breadcrumbHome: "Home",
  breadcrumbVideo: "AI video",
  eyebrow: "Meet the faster Seedance",
  heroLeadLine1: "More ideas in motion.",
  heroLeadLine2: "Less time between them.",
  heroDescription:
    "Explore ByteDance’s faster AI video model for text, images and multimodal references. Build stories up to 30 seconds long, with 480p or 720p output and sound.",
  ctaText: "Create from text",
  ctaImage: "Animate an image",
  ctaReference: "Use references",
  availabilityPrefix: "Available in DreamFace Studio · 720p and 5 seconds by default ·",
  watchExamples: "Watch official examples ↓",
  nav: {
    overview: "Overview",
    specifications: "Specifications",
    examples: "Examples",
    pricing: "Pricing",
    promptGuide: "Prompt guide",
    faq: "FAQ"
  },
  body: EN_BODY
};

const TRANSLATIONS: Partial<Record<Locale, Partial<Omit<SeedanceFlashArticleCopy, "body">>>> = {
  "zh-CN": {
    pageTitle: "Seedance 2.5 Flash 官方案例、规格参数与 DreamFace 使用指南",
    pageDescription:
      "在 DreamFace 体验字节跳动更快、更具性价比的 Seedance 2.5 Flash 视频模型：支持文生视频、图生视频与多模态参考，最长 30 秒、480p/720p 含同步音效。",
    breadcrumbHome: "首页",
    breadcrumbVideo: "AI 视频",
    eyebrow: "更快的 Seedance 视频模型",
    heroLeadLine1: "更多创意快速动起来，",
    heroLeadLine2: "把等待时间缩到最短。",
    heroDescription:
      "探索字节跳动面向高频迭代与批量创作的 AI 视频模型：支持文字、图片与多模态参考，最长可生成 30 秒 480p/720p 含声视频。",
    ctaText: "文生视频创作",
    ctaImage: "让图片动起来",
    ctaReference: "多模态参考生成",
    availabilityPrefix: "已在 DreamFace Studio 上线 · 默认 720p / 5 秒 ·",
    watchExamples: "观看官方示例 ↓",
    nav: { overview: "模型概览", specifications: "规格参数", examples: "官方示例", pricing: "积分定价", promptGuide: "提示词指南", faq: "常见问题" }
  },
  "zh-TW": {
    pageTitle: "Seedance 2.5 Flash 官方範例、規格參數與 DreamFace 使用指南",
    pageDescription:
      "在 DreamFace 體驗位元組跳動更快、更高性價比的 Seedance 2.5 Flash 影片模型：支援文字生成影片、圖片生成影片與多模態參考，最長 30 秒、480p/720p 含同步音效。",
    breadcrumbHome: "首頁",
    breadcrumbVideo: "AI 影片",
    eyebrow: "更快的 Seedance 影片模型",
    heroLeadLine1: "讓更多靈感迅速動起來，",
    heroLeadLine2: "大幅縮短等待時間。",
    heroDescription:
      "探索位元組跳動專為高頻迭代與批次創作打造的 AI 影片模型：支援文字、圖片與多模態參考，最長可生成 30 秒 480p/720p 含聲影片。",
    ctaText: "文字生成影片",
    ctaImage: "讓圖片動起來",
    ctaReference: "多模態參考生成",
    availabilityPrefix: "已在 DreamFace Studio 上線 · 預設 720p / 5 秒 ·",
    watchExamples: "觀看官方範例 ↓",
    nav: { overview: "模型概覽", specifications: "規格參數", examples: "官方範例", pricing: "點數定價", promptGuide: "提示詞指南", faq: "常見問題" }
  },
  ja: {
    pageTitle: "Seedance 2.5 Flash 公式事例・仕様・DreamFace 活用ガイド",
    pageDescription:
      "DreamFaceでByteDanceの高速AI動画モデル「Seedance 2.5 Flash」を体験。テキスト・画像・マルチモーダル参照に対応し、最大30秒の音声付き動画を生成できます。",
    breadcrumbHome: "ホーム",
    breadcrumbVideo: "AI動画",
    eyebrow: "より速くなった Seedance",
    heroLeadLine1: "アイデアをもっと自由に動かし、",
    heroLeadLine2: "待ち時間をもっと短く。",
    heroDescription:
      "テキスト・画像・マルチモーダル参照に対応したByteDanceの高速AI動画モデル。480p/720p・音声付きで最大30秒のストーリーを素早く制作できます。",
    ctaText: "テキストから動画作成",
    ctaImage: "画像を動画にする",
    ctaReference: "参照素材を使う",
    availabilityPrefix: "DreamFace Studioで利用可能 · デフォルト 720p / 5秒 ·",
    watchExamples: "公式サンプルを見る ↓",
    nav: { overview: "概要", specifications: "仕様", examples: "事例", pricing: "料金", promptGuide: "プロンプトガイド", faq: "FAQ" }
  },
  ko: {
    pageTitle: "Seedance 2.5 Flash 공식 예시, 사양 및 DreamFace 가이드",
    pageDescription:
      "DreamFace에서 ByteDance의 초고속 AI 영상 모델 Seedance 2.5 Flash를 만나보세요. 텍스트·이미지·멀티모달 레퍼런스로 최대 30초 480p/720p 사운드 영상을 제작할 수 있습니다.",
    breadcrumbHome: "홈",
    breadcrumbVideo: "AI 영상",
    eyebrow: "더 빨라진 Seedance",
    heroLeadLine1: "더 많은 아이디어를 영상으로,",
    heroLeadLine2: "기다림은 더 짧게.",
    heroDescription:
      "텍스트, 이미지, 멀티모달 레퍼런스를 지원하는 ByteDance의 고속 AI 영상 모델. 480p/720p 화질과 사운드로 최대 30초 영상을 빠르게 제작해 보세요.",
    ctaText: "텍스트로 만들기",
    ctaImage: "이미지 움직이게 하기",
    ctaReference: "레퍼런스 활용하기",
    availabilityPrefix: "DreamFace Studio에서 이용 가능 · 기본 720p / 5초 ·",
    watchExamples: "공식 예시 보기 ↓",
    nav: { overview: "개요", specifications: "사양", examples: "예시", pricing: "가격", promptGuide: "프롬프트 가이드", faq: "FAQ" }
  },
  es: {
    pageTitle: "Seedance 2.5 Flash: ejemplos oficiales, especificaciones y guía | DreamFace",
    pageDescription:
      "Explora el modelo de video IA más rápido de ByteDance en DreamFace: texto a video, imagen a video y referencias multimodales de hasta 30 s en 480p/720p con sonido.",
    breadcrumbHome: "Inicio",
    breadcrumbVideo: "Video IA",
    eyebrow: "Conoce el Seedance más rápido",
    heroLeadLine1: "Más ideas en movimiento.",
    heroLeadLine2: "Menos espera entre pruebas.",
    heroDescription:
      "Explora el modelo de video IA rápido de ByteDance para texto, imágenes y referencias multimodales. Crea historias de hasta 30 segundos en 480p o 720p con sonido.",
    ctaText: "Crear desde texto",
    ctaImage: "Animar una imagen",
    ctaReference: "Usar referencias",
    availabilityPrefix: "Disponible en DreamFace Studio · 720p y 5 s por defecto ·",
    watchExamples: "Ver ejemplos oficiales ↓",
    nav: { overview: "Resumen", specifications: "Especificaciones", examples: "Ejemplos", pricing: "Precios", promptGuide: "Guía de prompts", faq: "FAQ" }
  },
  "pt-BR": {
    pageTitle: "Seedance 2.5 Flash: exemplos oficiais, especificações e guia | DreamFace",
    pageDescription:
      "Conheça o modelo de vídeo IA mais rápido da ByteDance no DreamFace: texto para vídeo, imagem para vídeo e referências multimodais de até 30 s em 480p/720p com som.",
    breadcrumbHome: "Início",
    breadcrumbVideo: "Vídeo IA",
    eyebrow: "Conheça o Seedance mais rápido",
    heroLeadLine1: "Mais ideias em movimento.",
    heroLeadLine2: "Menos tempo de espera.",
    heroDescription:
      "Explore o modelo de vídeo IA rápido da ByteDance para texto, imagens e referências multimodais. Crie vídeos de até 30 segundos em 480p ou 720p com áudio.",
    ctaText: "Criar a partir de texto",
    ctaImage: "Animar uma imagem",
    ctaReference: "Usar referências",
    availabilityPrefix: "Disponível no DreamFace Studio · 720p e 5 s por padrão ·",
    watchExamples: "Ver exemplos oficiais ↓",
    nav: { overview: "Visão geral", specifications: "Especificações", examples: "Exemplos", pricing: "Preços", promptGuide: "Guia de prompts", faq: "FAQ" }
  },
  fr: {
    pageTitle: "Seedance 2.5 Flash : exemples officiels, spécifications et guide | DreamFace",
    pageDescription:
      "Découvrez le modèle vidéo IA rapide de ByteDance sur DreamFace : texte en vidéo, image en vidéo et références multimodales jusqu'à 30 s en 480p/720p avec son.",
    breadcrumbHome: "Accueil",
    breadcrumbVideo: "Vidéo IA",
    eyebrow: "Découvrez le Seedance plus rapide",
    heroLeadLine1: "Plus d'idées en mouvement.",
    heroLeadLine2: "Moins d'attente entre chaque essai.",
    heroDescription:
      "Explorez le modèle vidéo IA rapide de ByteDance pour le texte, les images et les références multimodales. Créez jusqu'à 30 secondes en 480p ou 720p avec son.",
    ctaText: "Créer depuis un texte",
    ctaImage: "Animer une image",
    ctaReference: "Utiliser des références",
    availabilityPrefix: "Disponible dans DreamFace Studio · 720p et 5 s par défaut ·",
    watchExamples: "Voir les exemples officiels ↓",
    nav: { overview: "Aperçu", specifications: "Spécifications", examples: "Exemples", pricing: "Tarifs", promptGuide: "Guide de prompt", faq: "FAQ" }
  },
  de: {
    pageTitle: "Seedance 2.5 Flash: Offizielle Beispiele, Specs & Guide | DreamFace",
    pageDescription:
      "Entdecke ByteDances schnelleres KI-Videomodell Seedance 2.5 Flash auf DreamFace: Text-zu-Video, Bild-zu-Video und multimodale Referenzen bis 30 Sek. in 480p/720p mit Ton.",
    breadcrumbHome: "Startseite",
    breadcrumbVideo: "KI-Video",
    eyebrow: "Das schnellere Seedance",
    heroLeadLine1: "Mehr Ideen in Bewegung.",
    heroLeadLine2: "Weniger Wartezeit dazwischen.",
    heroDescription:
      "Entdecke ByteDances schnelles KI-Videomodell für Text, Bilder und multimodale Referenzen. Erstelle Clips bis 30 Sekunden in 480p oder 720p mit Ton.",
    ctaText: "Aus Text erstellen",
    ctaImage: "Bild animieren",
    ctaReference: "Referenzen nutzen",
    availabilityPrefix: "Im DreamFace Studio verfügbar · Standard: 720p & 5 Sek. ·",
    watchExamples: "Offizielle Beispiele ansehen ↓",
    nav: { overview: "Überblick", specifications: "Spezifikationen", examples: "Beispiele", pricing: "Preise", promptGuide: "Prompt-Guide", faq: "FAQ" }
  },
  it: {
    pageTitle: "Seedance 2.5 Flash: esempi ufficiali, specifiche e guida | DreamFace",
    pageDescription:
      "Scopri il modello video IA veloce di ByteDance su DreamFace: testo in video, immagine in video e riferimenti multimodali fino a 30 s in 480p/720p con audio.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "Video IA",
    eyebrow: "Scopri il Seedance più veloce",
    heroLeadLine1: "Più idee in movimento.",
    heroLeadLine2: "Meno attesa tra una prova e l'altra.",
    heroDescription:
      "Esplora il modello video IA veloce di ByteDance per testo, immagini e riferimenti multimodali. Crea storie fino a 30 secondi in 480p o 720p con audio.",
    ctaText: "Crea da testo",
    ctaImage: "Anima un'immagine",
    ctaReference: "Usa riferimenti",
    availabilityPrefix: "Disponibile in DreamFace Studio · 720p e 5 s predefiniti ·",
    watchExamples: "Guarda gli esempi ufficiali ↓",
    nav: { overview: "Panoramica", specifications: "Specifiche", examples: "Esempi", pricing: "Prezzi", promptGuide: "Guida ai prompt", faq: "FAQ" }
  },
  ru: {
    pageTitle: "Seedance 2.5 Flash: официальные примеры, характеристики и гайд | DreamFace",
    pageDescription:
      "Попробуйте быструю ИИ-видеомодель ByteDance Seedance 2.5 Flash в DreamFace: текст в видео, фото в видео и мультимодальные референсы до 30 сек в 480p/720p со звуком.",
    breadcrumbHome: "Главная",
    breadcrumbVideo: "ИИ-видео",
    eyebrow: "Более быстрый Seedance",
    heroLeadLine1: "Больше идей в движении.",
    heroLeadLine2: "Меньше времени на ожидание.",
    heroDescription:
      "Быстрая ИИ-видеомодель ByteDance для текста, изображений и мультимодальных референсов. Создавайте ролики до 30 секунд в 480p или 720p со звуком.",
    ctaText: "Создать из текста",
    ctaImage: "Оживить фото",
    ctaReference: "С референсами",
    availabilityPrefix: "Доступно в DreamFace Studio · По умолчанию 720p и 5 сек ·",
    watchExamples: "Смотреть примеры ↓",
    nav: { overview: "Обзор", specifications: "Характеристики", examples: "Примеры", pricing: "Цены", promptGuide: "Гайд по промптам", faq: "FAQ" }
  },
  vi: {
    pageTitle: "Seedance 2.5 Flash: Ví dụ chính thức, thông số & hướng dẫn | DreamFace",
    pageDescription:
      "Khám phá mô hình video AI tốc độ cao Seedance 2.5 Flash của ByteDance trên DreamFace: văn bản thành video, ảnh thành video và tham chiếu đa phương thức tới 30 giây.",
    breadcrumbHome: "Trang chủ",
    breadcrumbVideo: "Video AI",
    eyebrow: "Seedance phiên bản nhanh hơn",
    heroLeadLine1: "Nhiều ý tưởng chuyển động hơn.",
    heroLeadLine2: "Thời gian chờ ngắn hơn.",
    heroDescription:
      "Khám phá mô hình video AI tốc độ cao của ByteDance cho văn bản, hình ảnh và tham chiếu đa phương thức. Tạo video dài tới 30 giây ở 480p/720p có âm thanh.",
    ctaText: "Tạo từ văn bản",
    ctaImage: "Tạo chuyển động ảnh",
    ctaReference: "Dùng tham chiếu",
    availabilityPrefix: "Có sẵn trong DreamFace Studio · Mặc định 720p / 5 giây ·",
    watchExamples: "Xem ví dụ chính thức ↓",
    nav: { overview: "Tổng quan", specifications: "Thông số", examples: "Ví dụ", pricing: "Bảng giá", promptGuide: "Hướng dẫn prompt", faq: "FAQ" }
  },
  th: {
    pageTitle: "Seedance 2.5 Flash: ตัวอย่างทางการ สเปก และคู่มือ | DreamFace",
    pageDescription:
      "สัมผัสโมเดลวิดีโอ AI ความเร็วสูง Seedance 2.5 Flash จาก ByteDance บน DreamFace รองรับข้อความ ภาพ และไฟล์อ้างอิง ยาวสุด 30 วินาที ความละเอียด 480p/720p พร้อมเสียง",
    breadcrumbHome: "หน้าแรก",
    breadcrumbVideo: "วิดีโอ AI",
    eyebrow: "พบกับ Seedance ที่เร็วกว่าเดิม",
    heroLeadLine1: "เปลี่ยนไอเดียเป็นวิดีโอได้มากขึ้น",
    heroLeadLine2: "ใช้เวลารอน้อยลง",
    heroDescription:
      "โมเดลวิดีโอ AI ความเร็วสูงจาก ByteDance สำหรับข้อความ ภาพ และไฟล์อ้างอิง สร้างวิดีโอความยาวสูงสุด 30 วินาทีที่ 480p/720p พร้อมเสียง",
    ctaText: "สร้างจากข้อความ",
    ctaImage: "ทำให้ภาพเคลื่อนไหว",
    ctaReference: "ใช้ไฟล์อ้างอิง",
    availabilityPrefix: "ใช้งานได้ใน DreamFace Studio · ค่าเริ่มต้น 720p / 5 วินาที ·",
    watchExamples: "ดูตัวอย่างทางการ ↓",
    nav: { overview: "ภาพรวม", specifications: "สเปก", examples: "ตัวอย่าง", pricing: "ราคา", promptGuide: "คู่มือพรอมต์", faq: "FAQ" }
  },
  nl: {
    pageTitle: "Seedance 2.5 Flash: officiële voorbeelden, specs & gids | DreamFace",
    pageDescription:
      "Ontdek ByteDance's snellere AI-videomodel Seedance 2.5 Flash op DreamFace: tekst-naar-video, afbeelding-naar-video en multimodale referenties tot 30 sec in 480p/720p met geluid.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "AI-video",
    eyebrow: "Maak kennis met de snellere Seedance",
    heroLeadLine1: "Meer ideeën in beweging.",
    heroLeadLine2: "Minder wachttijd ertussen.",
    heroDescription:
      "Ontdek ByteDance's snelle AI-videomodel voor tekst, afbeeldingen en multimodale referenties. Maak video's tot 30 seconden in 480p of 720p met geluid.",
    ctaText: "Maak van tekst",
    ctaImage: "Animeer afbeelding",
    ctaReference: "Gebruik referenties",
    availabilityPrefix: "Beschikbaar in DreamFace Studio · Standaard 720p / 5 sec ·",
    watchExamples: "Bekijk officiële voorbeelden ↓",
    nav: { overview: "Overzicht", specifications: "Specificaties", examples: "Voorbeelden", pricing: "Prijzen", promptGuide: "Promptgids", faq: "FAQ" }
  },
  he: {
    pageTitle: "Seedance 2.5 Flash: דוגמאות רשמיות, מפרט ומדריך | DreamFace",
    pageDescription:
      "גלו את מודל הווידאו המהיר של ByteDance ב-DreamFace: טקסט לווידאו, תמונה לווידאו ורפרנסים מולטימודליים עד 30 שניות באיכות 480p/720p עם סאונד.",
    breadcrumbHome: "דף הבית",
    breadcrumbVideo: "וידאו AI",
    eyebrow: "הכירו את Seedance המהיר יותר",
    heroLeadLine1: "יותר רעיונות בתנועה.",
    heroLeadLine2: "פחות זמן המתנה.",
    heroDescription:
      "מודל הווידאו המהיר של ByteDance לטקסט, תמונות ורפרנסים מולטימודליים. צרו סרטונים עד 30 שניות ב-480p או 720p עם סאונד.",
    ctaText: "יצירה מטקסט",
    ctaImage: "הנפשת תמונה",
    ctaReference: "שימוש ברפרנסים",
    availabilityPrefix: "זמין ב-DreamFace Studio · ברירת מחדל 720p / 5 שניות ·",
    watchExamples: "צפו בדוגמאות הרשמיות ↓",
    nav: { overview: "סקירה", specifications: "מפרט", examples: "דוגמאות", pricing: "מחירים", promptGuide: "מדריך פרומפטים", faq: "שאלות נפוצות" }
  },
  ar: {
    pageTitle: "Seedance 2.5 Flash: أمثلة رسمية ومواصفات ودليل الاستخدام | DreamFace",
    pageDescription:
      "استكشف نموذج الفيديو السريع Seedance 2.5 Flash من ByteDance على DreamFace: نص إلى فيديو، صورة إلى فيديو ومراجع متعددة الوسائط حتى 30 ثانية بدقة 480p/720p مع صوت.",
    breadcrumbHome: "الرئيسية",
    breadcrumbVideo: "فيديو الذكاء الاصطناعي",
    eyebrow: "تعرّف على Seedance الأسرع",
    heroLeadLine1: "أفكار أكثر في حركة.",
    heroLeadLine2: "ووقت انتظار أقل.",
    heroDescription:
      "استكشف نموذج الفيديو السريع من ByteDance للنصوص والصور والمراجع متعددة الوسائط. أنشئ مقاطع حتى 30 ثانية بدقة 480p أو 720p مع صوت.",
    ctaText: "إنشاء من نص",
    ctaImage: "تحريك صورة",
    ctaReference: "استخدام المراجع",
    availabilityPrefix: "متاح في DreamFace Studio · افتراضياً 720p و5 ثوانٍ ·",
    watchExamples: "شاهد الأمثلة الرسمية ↓",
    nav: { overview: "نظرة عامة", specifications: "المواصفات", examples: "أمثلة", pricing: "الأسعار", promptGuide: "دليل الأوامر", faq: "الأسئلة الشائعة" }
  }
};

export function getSeedanceFlashArticleCopy(rawLocale?: string | null): { locale: Locale; copy: SeedanceFlashArticleCopy } {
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
