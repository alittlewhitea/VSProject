import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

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
  }
};

const TRANSLATIONS: Partial<Record<Locale, Partial<SeedAudioArticleCopy>>> = {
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
    nav: {
      overview: "什么是 Seed Audio 1.5",
      languages: "30 种语言",
      specifications: "规格参数",
      pricing: "积分定价",
      howItWorks: "3 步指南",
      faq: "常见问题"
    }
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
    nav: {
      overview: "認識 Seed Audio 1.5",
      languages: "30 種語言",
      specifications: "規格參數",
      pricing: "點數定價",
      howItWorks: "3 步驟指南",
      faq: "常見問題"
    }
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
    nav: {
      overview: "Seed Audio 1.5とは",
      languages: "30言語",
      specifications: "仕様",
      pricing: "料金",
      howItWorks: "使い方",
      faq: "よくある質問"
    }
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
    nav: {
      overview: "Seed Audio 1.5 소개",
      languages: "30개 언어",
      specifications: "사양",
      pricing: "가격",
      howItWorks: "사용 방법",
      faq: "FAQ"
    }
  },
  es: {
    pageTitle: "Seed Audio 1.5: traducción y doblaje de video con IA en 30 idiomas | DreamFace",
    pageDescription:
      "Traduce y dobla videos en chino o inglés (4 s–6 min) a 30 idiomas con ByteDance Seed Audio 1.5 en DreamFace, conservando la voz original y generando MP4, audio y subtítulos SRT.",
    breadcrumbHome: "Inicio",
    breadcrumbVideo: "Video IA",
    eyebrow: "ByteDance Seed Audio 1.5 · Ya disponible",
    heroTitlePrefix: "Traducción de video IA y",
    heroTitleAccent: "doblaje en 30 idiomas.",
    heroLead: "Misma voz. Mismo ritmo. Alcance global.",
    heroDescription:
      "Sube un video en chino o inglés de 4 s a 6 min y dóblalo a 30 idiomas preservando la voz y el ritmo originales, con MP4 doblado, pista de audio independiente y subtítulos SRT.",
    ctaPrimary: "Probar traductor de video",
    ctaSecondary: "Ver 30 idiomas",
    availability: "Disponible en DreamFace Studio · Sin prompts · MP4/MOV de 4 s–6 min",
    watchNav: "Guía en 3 pasos ↓",
    nav: { overview: "Qué es Seed Audio 1.5", languages: "30 idiomas", specifications: "Especificaciones", pricing: "Precios", howItWorks: "Cómo funciona", faq: "FAQ" }
  },
  "pt-BR": {
    pageTitle: "Seed Audio 1.5: tradução e dublagem de vídeo com IA em 30 idiomas | DreamFace",
    pageDescription:
      "Traduza e duble vídeos em chinês ou inglês (4 s–6 min) para 30 idiomas com o ByteDance Seed Audio 1.5 no DreamFace, preservando voz, ritmo, MP4 dublado, áudio e legendas SRT.",
    breadcrumbHome: "Início",
    breadcrumbVideo: "Vídeo IA",
    eyebrow: "ByteDance Seed Audio 1.5 · Disponível agora",
    heroTitlePrefix: "Tradução de vídeo IA e",
    heroTitleAccent: "dublagem em 30 idiomas.",
    heroLead: "Mesma voz. Mesmo ritmo. Alcance global.",
    heroDescription:
      "Envie vídeos em chinês ou inglês de 4 s a 6 min e duble para 30 idiomas preservando a voz e o ritmo originais — com MP4 dublado, faixa de áudio separada e legendas SRT.",
    ctaPrimary: "Testar tradutor de vídeo",
    ctaSecondary: "Ver 30 idiomas",
    availability: "Disponível no DreamFace Studio · Sem prompts · MP4/MOV de 4 s–6 min",
    watchNav: "Guia em 3 passos ↓",
    nav: { overview: "O que é Seed Audio 1.5", languages: "30 idiomas", specifications: "Especificações", pricing: "Preços", howItWorks: "Como funciona", faq: "FAQ" }
  },
  fr: {
    pageTitle: "Seed Audio 1.5 : traduction et doublage vidéo IA en 30 langues | DreamFace",
    pageDescription:
      "Traduisez et doublez vos vidéos en chinois ou anglais (4 s–6 min) en 30 langues avec ByteDance Seed Audio 1.5 sur DreamFace, en conservant la voix d'origine avec MP4, audio et SRT.",
    breadcrumbHome: "Accueil",
    breadcrumbVideo: "Vidéo IA",
    eyebrow: "ByteDance Seed Audio 1.5 · Disponible",
    heroTitlePrefix: "Traduction vidéo IA et",
    heroTitleAccent: "doublage en 30 langues.",
    heroLead: "Même voix. Même rythme. Portée mondiale.",
    heroDescription:
      "Importez une vidéo en chinois ou anglais (4 s à 6 min) et doublez-la en 30 langues en gardant le timbre et le rythme d'origine — avec MP4 doublé, piste audio et sous-titres SRT.",
    ctaPrimary: "Essayer le traducteur vidéo",
    ctaSecondary: "Voir les 30 langues",
    availability: "Disponible dans DreamFace Studio · Sans prompt · MP4/MOV 4 s–6 min",
    watchNav: "Guide en 3 étapes ↓",
    nav: { overview: "Présentation", languages: "30 langues", specifications: "Spécifications", pricing: "Tarifs", howItWorks: "Mode d'emploi", faq: "FAQ" }
  },
  de: {
    pageTitle: "Seed Audio 1.5: KI-Videoübersetzung & Synchronisation in 30 Sprachen | DreamFace",
    pageDescription:
      "Übersetze und synchronisiere chinesische oder englische Videos (4 Sek.–6 Min.) in 30 Sprachen mit ByteDance Seed Audio 1.5 auf DreamFace — inklusive Originalstimme, MP4, Tonspur & SRT.",
    breadcrumbHome: "Startseite",
    breadcrumbVideo: "KI-Video",
    eyebrow: "ByteDance Seed Audio 1.5 · Jetzt live",
    heroTitlePrefix: "KI-Videoübersetzung &",
    heroTitleAccent: "Synchronisation in 30 Sprachen.",
    heroLead: "Gleiche Stimme. Gleiches Timing. Globale Reichweite.",
    heroDescription:
      "Lade ein chinesisches oder englisches Video (4 Sek.–6 Min.) hoch und synchronisiere es in 30 Sprachen mit Originalstimme, MP4, separater Tonspur und SRT-Untertiteln.",
    ctaPrimary: "Video-Übersetzer testen",
    ctaSecondary: "30 Sprachen ansehen",
    availability: "Im DreamFace Studio verfügbar · Ohne Prompt · 4 Sek.–6 Min. MP4/MOV",
    watchNav: "3-Schritte-Anleitung ↓",
    nav: { overview: "Über Seed Audio 1.5", languages: "30 Sprachen", specifications: "Spezifikationen", pricing: "Preise", howItWorks: "Anleitung", faq: "FAQ" }
  },
  it: {
    pageTitle: "Seed Audio 1.5: traduzione e doppiaggio video IA in 30 lingue | DreamFace",
    pageDescription:
      "Traduci e doppia video in cinese o inglese (4 s–6 min) in 30 lingue con ByteDance Seed Audio 1.5 su DreamFace, mantenendo voce e ritmo originali con MP4, audio e sottotitoli SRT.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "Video IA",
    eyebrow: "ByteDance Seed Audio 1.5 · Disponibile ora",
    heroTitlePrefix: "Traduzione video IA e",
    heroTitleAccent: "doppiaggio in 30 lingue.",
    heroLead: "Stessa voce. Stesso ritmo. Portata globale.",
    heroDescription:
      "Carica un video in cinese o inglese (4 s–6 min) e doppialo in 30 lingue mantenendo timbro e ritmo originali, con MP4 doppiato, traccia audio e sottotitoli SRT.",
    ctaPrimary: "Prova il traduttore video",
    ctaSecondary: "Vedi le 30 lingue",
    availability: "Disponibile in DreamFace Studio · Senza prompt · MP4/MOV 4 s–6 min",
    watchNav: "Guida in 3 passi ↓",
    nav: { overview: "Cos'è Seed Audio 1.5", languages: "30 lingue", specifications: "Specifiche", pricing: "Prezzi", howItWorks: "Come funziona", faq: "FAQ" }
  },
  ru: {
    pageTitle: "Seed Audio 1.5: ИИ-перевод и дубляж видео на 30 языков | DreamFace",
    pageDescription:
      "Переводите и дублируйте видео на китайском или английском (4 сек–6 мин) на 30 языков с ByteDance Seed Audio 1.5 в DreamFace: сохранение голоса, MP4, аудиодорожка и SRT.",
    breadcrumbHome: "Главная",
    breadcrumbVideo: "ИИ-видео",
    eyebrow: "ByteDance Seed Audio 1.5 · Уже доступно",
    heroTitlePrefix: "ИИ-перевод видео и",
    heroTitleAccent: "дубляж на 30 языков.",
    heroLead: "Тот же голос. Тот же темп. Глобальный охват.",
    heroDescription:
      "Загрузите видео на китайском или английском (4 сек–6 мин) и переведите на 30 языков с сохранением голоса и ритма — с MP4, отдельной аудиодорожкой и субтитрами SRT.",
    ctaPrimary: "Попробовать перевод видео",
    ctaSecondary: "Посмотреть 30 языков",
    availability: "Доступно в DreamFace Studio · Без промптов · MP4/MOV 4 сек–6 мин",
    watchNav: "Гайд за 3 шага ↓",
    nav: { overview: "О Seed Audio 1.5", languages: "30 языков", specifications: "Характеристики", pricing: "Цены", howItWorks: "Как это работает", faq: "FAQ" }
  },
  vi: {
    pageTitle: "Seed Audio 1.5: Dịch & lồng tiếng video AI sang 30 ngôn ngữ | DreamFace",
    pageDescription:
      "Dịch và lồng tiếng video tiếng Trung hoặc tiếng Anh (4 giây–6 phút) sang 30 ngôn ngữ với ByteDance Seed Audio 1.5 trên DreamFace, giữ nguyên giọng nói cùng MP4, audio và SRT.",
    breadcrumbHome: "Trang chủ",
    breadcrumbVideo: "Video AI",
    eyebrow: "ByteDance Seed Audio 1.5 · Đã ra mắt",
    heroTitlePrefix: "Dịch video AI &",
    heroTitleAccent: "lồng tiếng 30 ngôn ngữ.",
    heroLead: "Giữ nguyên chất giọng. Đồng bộ nhịp nói. Vươn ra toàn cầu.",
    heroDescription:
      "Tải lên video tiếng Trung hoặc tiếng Anh (4 giây–6 phút) và lồng tiếng sang 30 ngôn ngữ với MP4 lồng tiếng, file âm thanh riêng và phụ đề SRT song ngữ.",
    ctaPrimary: "Thử dịch video ngay",
    ctaSecondary: "Xem 30 ngôn ngữ",
    availability: "Có sẵn trong DreamFace Studio · Không cần prompt · MP4/MOV 4 giây–6 phút",
    watchNav: "Hướng dẫn 3 bước ↓",
    nav: { overview: "Seed Audio 1.5 là gì", languages: "30 ngôn ngữ", specifications: "Thông số", pricing: "Bảng giá", howItWorks: "Cách dùng", faq: "FAQ" }
  },
  th: {
    pageTitle: "Seed Audio 1.5 แปลและพากย์เสียงวิดีโอ AI 30 ภาษา | DreamFace",
    pageDescription:
      "แปลและพากย์เสียงวิดีโอภาษาจีนหรืออังกฤษ (4 วินาที–6 นาที) เป็น 30 ภาษาด้วย ByteDance Seed Audio 1.5 บน DreamFace คงเสียงเดิมพร้อม MP4 ไฟล์เสียง และ SRT",
    breadcrumbHome: "หน้าแรก",
    breadcrumbVideo: "วิดีโอ AI",
    eyebrow: "ByteDance Seed Audio 1.5 · พร้อมใช้งานแล้ว",
    heroTitlePrefix: "แปลวิดีโอ AI และ",
    heroTitleAccent: "พากย์เสียง 30 ภาษา",
    heroLead: "เสียงเดิม จังหวะเดิม เข้าถึงผู้ชมทั่วโลก",
    heroDescription:
      "อัปโหลดวิดีโอภาษาจีนหรืออังกฤษ (4 วินาที–6 นาที) เพื่อพากย์เสียงเป็น 30 ภาษาโดยคงโทนเสียงและจังหวะเดิม พร้อม MP4 เสียงแยก และซับไตเติล SRT",
    ctaPrimary: "ลองใช้เครื่องมือแปลวิดีโอ",
    ctaSecondary: "ดูทั้ง 30 ภาษา",
    availability: "ใช้งานได้ใน DreamFace Studio · ไม่ต้องเขียนพรอมต์ · MP4/MOV 4 วิ–6 นาที",
    watchNav: "คู่มือ 3 ขั้นตอน ↓",
    nav: { overview: "Seed Audio 1.5 คืออะไร", languages: "30 ภาษา", specifications: "สเปก", pricing: "ราคา", howItWorks: "วิธีใช้งาน", faq: "คำถามที่พบบ่อย" }
  },
  nl: {
    pageTitle: "Seed Audio 1.5: AI-videovertaling & dubbing in 30 talen | DreamFace",
    pageDescription:
      "Vertaal en dub Chinese of Engelse video's (4 sec–6 min) in 30 talen met ByteDance Seed Audio 1.5 op DreamFace, met behoud van stem en timing plus MP4, audio en SRT.",
    breadcrumbHome: "Home",
    breadcrumbVideo: "AI-video",
    eyebrow: "ByteDance Seed Audio 1.5 · Nu live",
    heroTitlePrefix: "AI-videovertaling &",
    heroTitleAccent: "dubbing in 30 talen.",
    heroLead: "Dezelfde stem. Hetzelfde tempo. Wereldwijd bereik.",
    heroDescription:
      "Upload een Chinese of Engelse video (4 sec–6 min) en dub deze in 30 talen met behoud van stem en timing — inclusief MP4, losse audiotrack en SRT-ondertitels.",
    ctaPrimary: "Probeer videovertaler",
    ctaSecondary: "Bekijk 30 talen",
    availability: "Beschikbaar in DreamFace Studio · Geen prompt nodig · 4 sec–6 min MP4/MOV",
    watchNav: "Gids in 3 stappen ↓",
    nav: { overview: "Over Seed Audio 1.5", languages: "30 talen", specifications: "Specificaties", pricing: "Prijzen", howItWorks: "Zo werkt het", faq: "FAQ" }
  },
  he: {
    pageTitle: "Seed Audio 1.5: תרגום ודיבוב וידאו ב-AI ל-30 שפות | DreamFace",
    pageDescription:
      "תרגמו ודבבו סרטונים בסינית או אנגלית (4 שניות–6 דקות) ל-30 שפות עם ByteDance Seed Audio 1.5 ב-DreamFace, כולל שמירת קול, MP4, רצועת שמע וכתוביות SRT.",
    breadcrumbHome: "דף הבית",
    breadcrumbVideo: "וידאו AI",
    eyebrow: "ByteDance Seed Audio 1.5 · זמין כעת",
    heroTitlePrefix: "תרגום וידאו AI ו",
    heroTitleAccent: "דיבוב ל-30 שפות.",
    heroLead: "אותו קול. אותו קצב. קהל עולמי.",
    heroDescription:
      "העלו סרטון בסינית או אנגלית (4 שניות–6 דקות) ודבבו אותו ל-30 שפות תוך שמירה על קול הדובר — כולל MP4 מדובב, רצועת שמע וכתוביות SRT.",
    ctaPrimary: "נסו את מתרגם הווידאו",
    ctaSecondary: "צפו ב-30 השפות",
    availability: "זמין ב-DreamFace Studio · ללא צורך בפרומפט · MP4/MOV עד 6 דקות",
    watchNav: "מדריך ב-3 שלבים ↓",
    nav: { overview: "מה זה Seed Audio 1.5", languages: "30 שפות", specifications: "מפרט", pricing: "מחירים", howItWorks: "איך זה עובד", faq: "שאלות נפוצות" }
  },
  ar: {
    pageTitle: "Seed Audio 1.5: ترجمة ودبلجة الفيديو بالذكاء الاصطناعي إلى 30 لغة | DreamFace",
    pageDescription:
      "ترجم ودبلج الفيديوهات الصينية أو الإنجليزية (4 ثوانٍ–6 دقائق) إلى 30 لغة باستخدام ByteDance Seed Audio 1.5 على DreamFace مع الحفاظ على الصوت وملفات MP4 والصوت وSRT.",
    breadcrumbHome: "الرئيسية",
    breadcrumbVideo: "فيديو الذكاء الاصطناعي",
    eyebrow: "ByteDance Seed Audio 1.5 · متاح الآن",
    heroTitlePrefix: "ترجمة الفيديو بالذكاء الاصطناعي و",
    heroTitleAccent: "الدبلجة إلى 30 لغة.",
    heroLead: "نفس الصوت. نفس الإيقاع. وصول عالمي.",
    heroDescription:
      "ارفع فيديو بالصينية أو الإنجليزية (4 ثوانٍ–6 دقائق) ودبلجه إلى 30 لغة مع الحفاظ على نبرة الصوت والإيقاع — مع ملف MP4 مدبلج، مسار صوتي، وترجمة SRT.",
    ctaPrimary: "جرّب مترجم الفيديو",
    ctaSecondary: "عرض 30 لغة",
    availability: "متاح في DreamFace Studio · بدون أوامر نصية · MP4/MOV حتى 6 دقائق",
    watchNav: "دليل من 3 خطوات ↓",
    nav: { overview: "ما هو Seed Audio 1.5", languages: "30 لغة", specifications: "المواصفات", pricing: "الأسعار", howItWorks: "كيف يعمل", faq: "الأسئلة الشائعة" }
  }
};

export function getSeedAudioArticleCopy(rawLocale?: string | null): { locale: Locale; copy: SeedAudioArticleCopy } {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const override = TRANSLATIONS[locale];
  if (!override) return { locale, copy: EN };
  return {
    locale,
    copy: {
      ...EN,
      ...override,
      nav: { ...EN.nav, ...override.nav }
    }
  };
}
