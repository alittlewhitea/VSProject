import type { Locale } from "../i18n/routing";

export type HomeSpotlightCopy = {
  sectionAriaLabel: string;
  labsHeading: string;
  labsCount: string;
  tryInStudio: string;
  learnMore: string;
  fourFiles: string;
  zeroPrompts: string;
  museImage2Badge: string;
  museImage2Desc: string;
  museVideo2Badge: string;
  museVideo2Desc: string;
  petBadge: string;
  petTitle: string;
  petDesc: string;
};

const HOME_SPOTLIGHT_COPY: Record<Locale, HomeSpotlightCopy> = {
  en: {
    sectionAriaLabel: "Integrated AI Labs and Featured Releases",
    labsHeading: "Powered by Leading AI Labs",
    labsCount: "9 AI Labs · 25+ Models",
    tryInStudio: "Try in Studio",
    learnMore: "Learn more",
    fourFiles: "4 files",
    zeroPrompts: "0 prompts",
    museImage2Badge: "NEW · 3 cr / image",
    museImage2Desc: "Crisp typography, editorial photography & up to 10-image reference editing across 11 ratios.",
    museVideo2Badge: "50% OFF · Native Audio",
    museVideo2Desc: "4–30s 720p video with synchronized native audio across text, image, and multi-ref workflows.",
    petBadge: "Popular App · 1-Click",
    petTitle: "Pet Sing & Dance",
    petDesc: "Turn any pet photo into a singing or dancing clip with Muse Image 2 scene-swapping built in."
  },
  "zh-CN": {
    sectionAriaLabel: "接入模型与热门新品",
    labsHeading: "一站式直连全球一线模型",
    labsCount: "9 大实验室 · 25+ 模型",
    tryInStudio: "立即体验",
    learnMore: "查看详情",
    fourFiles: "4 个文件",
    zeroPrompts: "0 提示词",
    museImage2Badge: "NEW · 3 积分/张",
    museImage2Desc: "精准文字排版、写实摄影与最多 10 张参考图融合编辑，11 种比例自由切换。",
    museVideo2Badge: "限时 5 折 · 原生音频",
    museVideo2Desc: "支持文生视频、图生视频与参考图生视频，4–30 秒 720p 原生声画同步输出。",
    petBadge: "热门应用 · 一键出片",
    petTitle: "宠物唱跳视频",
    petDesc: "上传宠物照片即可一键换场景并生成对口型唱跳短视频，支持 Muse 2 高清换景。"
  },
  "zh-TW": {
    sectionAriaLabel: "接入模型與熱門新品",
    labsHeading: "一站式直連全球一線模型",
    labsCount: "9 大實驗室 · 25+ 模型",
    tryInStudio: "立即體驗",
    learnMore: "查看詳情",
    fourFiles: "4 個檔案",
    zeroPrompts: "0 提示詞",
    museImage2Badge: "NEW · 3 點數/張",
    museImage2Desc: "精準文字排版、寫實攝影與最多 10 張參考圖融合編輯，11 種比例自由切換。",
    museVideo2Badge: "限時 5 折 · 原生音訊",
    museVideo2Desc: "支援文生影片、圖生影片與參考圖生影片，4–30 秒 720p 原生聲畫同步輸出。",
    petBadge: "熱門應用 · 一鍵出片",
    petTitle: "寵物唱跳影片",
    petDesc: "上傳寵物照片即可一鍵換場景並生成對嘴唱跳短影片，支援 Muse 2 高畫質換景。"
  },
  es: {
    sectionAriaLabel: "Laboratorios de IA integrados y lanzamientos destacados",
    labsHeading: "Con los mejores laboratorios de IA",
    labsCount: "9 laboratorios · 25+ modelos",
    tryInStudio: "Probar en Studio",
    learnMore: "Más info",
    fourFiles: "4 archivos",
    zeroPrompts: "0 prompts",
    museImage2Badge: "NUEVO · 3 cr / img",
    museImage2Desc: "Tipografía nítida, fotografía realista y edición con hasta 10 imágenes de referencia en 11 formatos.",
    museVideo2Badge: "50% DTO · Audio nativo",
    museVideo2Desc: "Videos 720p de 4–30 s con audio sincronizado desde texto, imagen o múltiples referencias.",
    petBadge: "App popular · 1 clic",
    petTitle: "Mascota Canta y Baila",
    petDesc: "Convierte cualquier foto de tu mascota en un video cantando o bailando con cambio de escena Muse 2."
  },
  fr: {
    sectionAriaLabel: "Laboratoires d’IA intégrés et nouveautés phares",
    labsHeading: "Propulsé par les meilleurs labos IA",
    labsCount: "9 labos IA · 25+ modèles",
    tryInStudio: "Essayer dans Studio",
    learnMore: "En savoir plus",
    fourFiles: "4 fichiers",
    zeroPrompts: "0 prompt",
    museImage2Badge: "NOUVEAU · 3 cr / img",
    museImage2Desc: "Typographie nette, photographie réaliste et édition multi-références (jusqu’à 10 images) en 11 ratios.",
    museVideo2Badge: "-50% · Audio natif",
    museVideo2Desc: "Vidéos 720p de 4–30 s avec audio synchronisé depuis texte, image ou références multiples.",
    petBadge: "App populaire · 1 clic",
    petTitle: "Animal qui Chante & Danse",
    petDesc: "Transformez la photo de votre animal en clip chantant ou dansant avec décor généré par Muse 2."
  },
  de: {
    sectionAriaLabel: "Integrierte KI-Labore und aktuelle Highlights",
    labsHeading: "Unterstützt von führenden KI-Laboren",
    labsCount: "9 KI-Labore · 25+ Modelle",
    tryInStudio: "Im Studio testen",
    learnMore: "Mehr erfahren",
    fourFiles: "4 Dateien",
    zeroPrompts: "0 Prompts",
    museImage2Badge: "NEU · 3 Cr / Bild",
    museImage2Desc: "Gestochen scharfe Typografie, realistische Fotos & Bearbeitung mit bis zu 10 Referenzbildern in 11 Formaten.",
    museVideo2Badge: "50% RABATT · Natives Audio",
    museVideo2Desc: "4–30 s 720p-Videos mit synchronem Audio aus Text, Bild oder bis zu 20 Referenzen.",
    petBadge: "Beliebte App · 1 Klick",
    petTitle: "Haustier Sing & Dance",
    petDesc: "Verwandle jedes Haustierfoto mit Muse-2-Szenenwechsel in ein singendes oder tanzendes Video."
  },
  "pt-BR": {
    sectionAriaLabel: "Laboratórios de IA integrados e lançamentos em destaque",
    labsHeading: "Com os principais laboratórios de IA",
    labsCount: "9 labs de IA · 25+ modelos",
    tryInStudio: "Testar no Studio",
    learnMore: "Saiba mais",
    fourFiles: "4 arquivos",
    zeroPrompts: "0 prompts",
    museImage2Badge: "NOVO · 3 cr / img",
    museImage2Desc: "Tipografia nítida, fotografia realista e edição com até 10 imagens de referência em 11 proporções.",
    museVideo2Badge: "50% OFF · Áudio nativo",
    museVideo2Desc: "Vídeos 720p de 4–30 s com áudio sincronizado a partir de texto, imagem ou referências.",
    petBadge: "App popular · 1 clique",
    petTitle: "Pet Canta e Dança",
    petDesc: "Transforme a foto do seu pet em um clipe cantando ou dançando com troca de cenário Muse 2."
  },
  ru: {
    sectionAriaLabel: "Интегрированные ИИ-лаборатории и новинки",
    labsHeading: "Ведущие ИИ-модели в одном месте",
    labsCount: "9 лабораторий · 25+ моделей",
    tryInStudio: "Открыть в Studio",
    learnMore: "Подробнее",
    fourFiles: "4 файла",
    zeroPrompts: "0 промптов",
    museImage2Badge: "НОВОЕ · 3 кр / фото",
    museImage2Desc: "Чёткая типографика, фотореализм и редактирование до 10 референсов в 11 форматах.",
    museVideo2Badge: "-50% · Нативный звук",
    museVideo2Desc: "Видео 720p 4–30 с со синхронным звуком из текста, фото и референсов.",
    petBadge: "Хит · В 1 клик",
    petTitle: "Поющий и танцующий питомец",
    petDesc: "Превратите фото питомца в клип с пением или танцем и сменой сцены на Muse 2."
  },
  ja: {
    sectionAriaLabel: "連携AIラボと注目の新モデル",
    labsHeading: "世界の主要AIモデルをひとつに",
    labsCount: "9つのAIラボ · 25+モデル",
    tryInStudio: "Studioで試す",
    learnMore: "詳細を見る",
    fourFiles: "4ファイル",
    zeroPrompts: "プロンプト不要",
    museImage2Badge: "新登場 · 3cr/枚",
    museImage2Desc: "鮮明な文字描画・写実写真・最大10枚の参照編集に対応。11種類のアスペクト比を選択可能。",
    museVideo2Badge: "50% OFF · 音声同時生成",
    museVideo2Desc: "テキスト・画像・複数参照から4〜30秒の720p音声付き動画を生成。",
    petBadge: "人気アプリ · 1クリック",
    petTitle: "ペット歌って踊る動画",
    petDesc: "ペットの写真からMuse 2の背景差し替え付きで歌う・踊るショート動画を簡単作成。"
  },
  ko: {
    sectionAriaLabel: "연동된 AI 연구소 및 주요 신기능",
    labsHeading: "글로벌 선도 AI 모델 한곳에서",
    labsCount: "9개 AI 랩 · 25+ 모델",
    tryInStudio: "스튜디오에서 체험",
    learnMore: "자세히 보기",
    fourFiles: "파일 4개",
    zeroPrompts: "프롬프트 불필요",
    museImage2Badge: "신규 · 장당 3크레딧",
    museImage2Desc: "선명한 타이포그래피, 사실적 사진 및 최대 10장 참조 편집과 11가지 비율 지원.",
    museVideo2Badge: "50% 할인 · 네이티브 오디오",
    museVideo2Desc: "텍스트·이미지·다중 참조로 4~30초 720p 음성 동기화 영상을 생성합니다.",
    petBadge: "인기 앱 · 원클릭",
    petTitle: "반려동물 댄스 & 노래",
    petDesc: "반려동물 사진 한 장으로 Muse 2 배경 교체와 노래·댄스 숏폼 영상을 즉시 완성하세요."
  },
  ar: {
    sectionAriaLabel: "مختبرات الذكاء الاصطناعي المدمجة وأحدث الإصدارات",
    labsHeading: "مدعوم بأقوى مختبرات الذكاء الاصطناعي",
    labsCount: "9 مختبرات · +25 نموذجًا",
    tryInStudio: "جرّبه في الاستوديو",
    learnMore: "المزيد",
    fourFiles: "4 ملفات",
    zeroPrompts: "بدون برومبت",
    museImage2Badge: "جديد · 3 رصيد/صورة",
    museImage2Desc: "نصوص دقيقة وصور واقعية وتعديل حتى 10 صور مرجعية عبر 11 نسبة أبعاد.",
    museVideo2Badge: "خصم 50% · صوت مدمج",
    museVideo2Desc: "فيديو 720p بمدة 4–30 ثانية مع صوت متزامن من النص أو الصورة أو المراجع.",
    petBadge: "تطبيق شائع · نقرة واحدة",
    petTitle: "غناء ورقص الحيوانات",
    petDesc: "حوّل صورة حيوانك الأليف إلى فيديو غنائي أو راقص مع تبديل المشهد عبر Muse 2."
  },
  it: {
    sectionAriaLabel: "Laboratori IA integrati e novità in evidenza",
    labsHeading: "Con i migliori laboratori IA al mondo",
    labsCount: "9 lab IA · 25+ modelli",
    tryInStudio: "Prova in Studio",
    learnMore: "Scopri di più",
    fourFiles: "4 file",
    zeroPrompts: "0 prompt",
    museImage2Badge: "NUOVO · 3 cr / img",
    museImage2Desc: "Tipografia nitida, fotografia realistica e modifica fino a 10 immagini di riferimento in 11 formati.",
    museVideo2Badge: "-50% · Audio nativo",
    museVideo2Desc: "Video 720p da 4–30 s con audio sincronizzato da testo, immagine o riferimenti multipli.",
    petBadge: "App popolare · 1 clic",
    petTitle: "Animali che Cantano e Ballano",
    petDesc: "Trasforma la foto del tuo animale in un video che canta o balla con cambio scena Muse 2."
  },
  nl: {
    sectionAriaLabel: "Geïntegreerde AI-labs en uitgelichte releases",
    labsHeading: "Aangedreven door toonaangevende AI-labs",
    labsCount: "9 AI-labs · 25+ modellen",
    tryInStudio: "Probeer in Studio",
    learnMore: "Meer info",
    fourFiles: "4 bestanden",
    zeroPrompts: "0 prompts",
    museImage2Badge: "NIEUW · 3 cr / beeld",
    museImage2Desc: "Scherpe typografie, realistische foto’s en bewerken met tot 10 referentiebeelden in 11 verhoudingen.",
    museVideo2Badge: "50% KORTING · Native audio",
    museVideo2Desc: "4–30s 720p-video’s met gesynchroniseerde audio uit tekst, beeld of meerdere referenties.",
    petBadge: "Populaire app · 1 klik",
    petTitle: "Huisdier Zingt & Danst",
    petDesc: "Maak van elke huisdierfoto een zingende of dansende clip met Muse 2-scènewissel."
  },
  vi: {
    sectionAriaLabel: "Các phòng lab AI tích hợp và tính năng nổi bật",
    labsHeading: "Kết nối các phòng lab AI hàng đầu",
    labsCount: "9 lab AI · 25+ mô hình",
    tryInStudio: "Dùng thử ngay",
    learnMore: "Xem chi tiết",
    fourFiles: "4 tệp",
    zeroPrompts: "0 prompt",
    museImage2Badge: "MỚI · 3 cr / ảnh",
    museImage2Desc: "Chữ sắc nét, ảnh chân thực và chỉnh sửa tối đa 10 ảnh tham chiếu với 11 tỷ lệ khung hình.",
    museVideo2Badge: "GIẢM 50% · Âm thanh gốc",
    museVideo2Desc: "Video 720p dài 4–30 giây đồng bộ âm thanh từ văn bản, ảnh hoặc nhiều tệp tham chiếu.",
    petBadge: "Ứng dụng hot · 1 chạm",
    petTitle: "Thú Cưng Hát & Nhảy",
    petDesc: "Biến ảnh thú cưng thành video hát nhảy cực vui với tính năng đổi bối cảnh Muse 2."
  },
  th: {
    sectionAriaLabel: "ห้องแล็บ AI ที่เชื่อมต่อและฟีเจอร์เด่น",
    labsHeading: "รวมโมเดลจากห้องแล็บ AI ชั้นนำ",
    labsCount: "9 ห้องแล็บ · 25+ โมเดล",
    tryInStudio: "ลองใช้ใน Studio",
    learnMore: "ดูรายละเอียด",
    fourFiles: "4 ไฟล์",
    zeroPrompts: "ไม่ต้องเขียนพรอมต์",
    museImage2Badge: "ใหม่ · 3 เครดิต/ภาพ",
    museImage2Desc: "ตัวอักษรคมชัด ภาพสมจริง และแก้ไขด้วยภาพอ้างอิงสูงสุด 10 ภาพใน 11 สัดส่วน",
    museVideo2Badge: "ลด 50% · เสียงในตัว",
    museVideo2Desc: "วิดีโอ 720p ยาว 4–30 วินาทีพร้อมเสียงซิงค์จากข้อความ ภาพ หรือหลายไฟล์อ้างอิง",
    petBadge: "แอปยอดนิยม · 1 คลิก",
    petTitle: "สัตว์เลี้ยงร้องและเต้น",
    petDesc: "เปลี่ยนภาพสัตว์เลี้ยงเป็นคลิปร้องเต้นสุดน่ารัก พร้อมเปลี่ยนฉากด้วย Muse 2"
  },
  he: {
    sectionAriaLabel: "מעבדות AI משולבות והשקות מובילות",
    labsHeading: "מופעל על ידי מעבדות ה-AI המובילות",
    labsCount: "9 מעבדות AI · 25+ מודלים",
    tryInStudio: "נסו בסטודיו",
    learnMore: "למידע נוסף",
    fourFiles: "4 קבצים",
    zeroPrompts: "0 פרומפטים",
    museImage2Badge: "חדש · 3 קרדיט/תמונה",
    museImage2Desc: "טיפוגרפיה חדה, צילום ריאליסטי ועריכה עם עד 10 תמונות ייחוס ב-11 יחסי גובה-רוחב.",
    museVideo2Badge: "50% הנחה · אודיו מובנה",
    museVideo2Desc: "וידאו 720p באורך 4–30 שניות עם אודיו מסונכרן מטקסט, תמונה או הפניות.",
    petBadge: "אפליקציה פופולרית · קליק אחד",
    petTitle: "חיית מחמד שרה ורוקדת",
    petDesc: "הפכו כל תמונת חיית מחמד לקליפ שר ורוקד עם החלפת רקע של Muse 2."
  }
};

export function homeSpotlightCopy(locale: Locale): HomeSpotlightCopy {
  return HOME_SPOTLIGHT_COPY[locale] || HOME_SPOTLIGHT_COPY.en;
}
