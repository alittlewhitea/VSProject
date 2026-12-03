import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type VideoExamplesCopy = {
  pageTitle: string;
  pageDescription: string;
  breadcrumbName: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  reviewedNote: string;
  anchorT2v: string;
  anchorI2v: string;
  compareTitle: string;
  compareBody: string;
  linkT2vGuide: string;
  linkI2vGuide: string;
  linkAvatarVideos: string;
};

const EN: VideoExamplesCopy = {
  pageTitle: "AI Video Examples, Prompts & Credit Estimates | DreamFace",
  pageDescription:
    "Explore text-to-video and image-to-video examples with source links, original prompts, model settings and current DreamFace credit estimates.",
  breadcrumbName: "AI Video Examples",
  heroEyebrow: "Video creation field notes",
  heroTitle: "Watch the example. Read the prompt. Explore the settings.",
  heroSubtitle:
    "See how published supplier examples connect an input, a prompt and model settings. Use these as starting points for your own scenes.",
  reviewedNote:
    "These are existing supplier demonstrations, not new DreamFace benchmark runs. We do not have matching-scene test results, generation latency measurements or a measured cost per usable clip for these examples.",
  anchorT2v: "Text-to-video examples",
  anchorI2v: "Image-to-video examples",
  compareTitle: "How to compare your own results",
  compareBody:
    "Use a source image you own, the same prompt, aspect ratio and duration across supported models. Save every attempt, including failures, and record the credits spent. Judge the clips against your actual goal: subject consistency, readable product details, camera movement or spoken delivery. Calculate the cost of accepted clips after including retries.",
  linkT2vGuide: "Text-to-video guide",
  linkI2vGuide: "Image-to-video guide",
  linkAvatarVideos: "Talking avatar videos"
};

const TRANSLATIONS: Partial<Record<Locale, Partial<VideoExamplesCopy>>> = {
  "zh-CN": {
    pageTitle: "AI 视频示例、提示词与积分预估 | DreamFace",
    pageDescription: "浏览文生视频与图生视频精选示例，附带官方来源链接、原始提示词、模型参数设置与当前 DreamFace 积分预估。",
    breadcrumbName: "AI 视频示例",
    heroEyebrow: "视频创作实战笔记",
    heroTitle: "看成片示例，读原始提示词，拆解参数设置。",
    heroSubtitle: "了解各大模型官方示例如何把输入素材、提示词与参数组合在一起，直接作为你创作新镜头的起点。",
    reviewedNote: "以下为各模型方公开发布的演示案例，并非 DreamFace 新跑的同场景评测基准，不包含生成耗时或单条可用成片的实测成本。",
    anchorT2v: "文生视频示例",
    anchorI2v: "图生视频示例",
    compareTitle: "如何对比你自己的生成效果",
    compareBody: "建议用你自己的原始图片，在多个受支持的模型中保持相同的提示词、画幅和时长。保存每一次尝试（含失败样本）并记录消耗积分，围绕主体一致性、商品细节清晰度、运镜流畅度或口播自然度来评估，并把重试成本计入最终可用成片成本。",
    linkT2vGuide: "文生视频指南",
    linkI2vGuide: "图生视频指南",
    linkAvatarVideos: "数字人说话视频"
  },
  "zh-TW": {
    pageTitle: "AI 影片範例、提示詞與點數預估 | DreamFace",
    pageDescription: "探索文字生成影片與圖片生成影片範例，附帶來源連結、原始提示詞、模型設定與目前 DreamFace 點數預估。",
    breadcrumbName: "AI 影片範例",
    heroEyebrow: "影片創作實戰筆記",
    heroTitle: "看範例影片、讀原始提示詞、探索模型設定。",
    heroSubtitle: "了解已公開的供應商範例如何串聯輸入素材、提示詞與模型參數，作為你自己創作場景的起點。",
    reviewedNote: "這些為既有供應商展示範例，並非 DreamFace 新執行的基準測試，不含同場景對照、生成延遲或每支可用片段的實測成本。",
    anchorT2v: "文字生成影片範例",
    anchorI2v: "圖片生成影片範例",
    compareTitle: "如何比較你自己的生成結果",
    compareBody: "使用你自己的來源圖片，在不同支援模型間套用相同的提示詞、比例與長度。保存每次嘗試（含失敗作品）並記錄消耗點數，依主體一致性、商品細節可讀性、運鏡或口播表現評估，並將重試計入最終成本。",
    linkT2vGuide: "文字生成影片指南",
    linkI2vGuide: "圖片生成影片指南",
    linkAvatarVideos: "說話虛擬人影片"
  },
  "pt-BR": {
    pageTitle: "Exemplos de Vídeo IA, Prompts e Créditos | DreamFace",
    pageDescription: "Explore exemplos de texto para vídeo e imagem para vídeo com fontes, prompts originais, configurações de modelo e créditos estimados.",
    breadcrumbName: "Exemplos de Vídeo IA",
    heroEyebrow: "Notas práticas de criação de vídeo",
    heroTitle: "Assista ao exemplo. Leia o prompt. Explore os ajustes.",
    heroSubtitle: "Veja como exemplos oficiais conectam entrada, prompt e configurações do modelo. Use-os como ponto de partida para suas cenas.",
    reviewedNote: "São demonstrações existentes dos fornecedores, não novos benchmarks do DreamFace. Não incluem testes pareados, latência nem custo real por clipe utilizável.",
    anchorT2v: "Exemplos de texto para vídeo",
    anchorI2v: "Exemplos de imagem para vídeo",
    compareTitle: "Como comparar seus próprios resultados",
    compareBody: "Use uma imagem própria com o mesmo prompt, proporção e duração entre os modelos compatíveis. Salve todas as tentativas, incluindo falhas, anote os créditos gastos e avalie consistência, detalhes do produto, movimento de câmera ou fala.",
    linkT2vGuide: "Guia de texto para vídeo",
    linkI2vGuide: "Guia de imagem para vídeo",
    linkAvatarVideos: "Vídeos de avatar falante"
  },
  ru: {
    pageTitle: "Примеры ИИ-видео, промпты и кредиты | DreamFace",
    pageDescription: "Изучите примеры генерации видео из текста и изображений с ссылками на источники, промптами, настройками и оценкой кредитов DreamFace.",
    breadcrumbName: "Примеры ИИ-видео",
    heroEyebrow: "Заметки по созданию видео",
    heroTitle: "Смотрите пример. Читайте промпт. Изучайте настройки.",
    heroSubtitle: "Посмотрите, как официальные примеры связывают исходник, промпт и параметры модели, и используйте их как основу для своих сцен.",
    reviewedNote: "Это опубликованные демонстрации поставщиков, а не новые бенчмарки DreamFace. Мы не приводим парные тесты, задержку генерации или стоимость одного удачного ролика.",
    anchorT2v: "Примеры: текст в видео",
    anchorI2v: "Примеры: изображение в видео",
    compareTitle: "Как сравнивать собственные результаты",
    compareBody: "Используйте собственное изображение и одинаковые промпт, пропорции и длительность в разных моделях. Сохраняйте все попытки, включая неудачные, фиксируйте расход кредитов и оценивайте ролики по реальной задаче.",
    linkT2vGuide: "Гид: текст в видео",
    linkI2vGuide: "Гид: изображение в видео",
    linkAvatarVideos: "Видео с говорящим аватаром"
  },
  vi: {
    pageTitle: "Ví Dụ Video AI, Prompt & Ước Tính Credit | DreamFace",
    pageDescription: "Khám phá các ví dụ tạo video từ văn bản và hình ảnh kèm nguồn, prompt gốc, cài đặt mô hình và ước tính credit DreamFace.",
    breadcrumbName: "Ví Dụ Video AI",
    heroEyebrow: "Ghi chú thực tế về tạo video",
    heroTitle: "Xem ví dụ. Đọc prompt. Khám phá cài đặt.",
    heroSubtitle: "Xem cách các ví dụ chính thức kết nối đầu vào, prompt và thông số mô hình để làm điểm khởi đầu cho cảnh quay của bạn.",
    reviewedNote: "Đây là các bản trình diễn hiện có từ nhà cung cấp, không phải bài đo chuẩn mới của DreamFace nên không kèm độ trễ hay chi phí thực tế cho mỗi clip đạt yêu cầu.",
    anchorT2v: "Ví dụ văn bản sang video",
    anchorI2v: "Ví dụ ảnh sang video",
    compareTitle: "Cách so sánh kết quả của chính bạn",
    compareBody: "Dùng ảnh gốc của bạn với cùng prompt, tỷ lệ khung hình và thời lượng trên các mô hình hỗ trợ. Lưu mọi lần thử kể cả bản lỗi, ghi lại số credit đã dùng và đánh giá theo mục tiêu thực tế của bạn.",
    linkT2vGuide: "Hướng dẫn văn bản sang video",
    linkI2vGuide: "Hướng dẫn ảnh sang video",
    linkAvatarVideos: "Video avatar biết nói"
  },
  de: {
    pageTitle: "KI-Video-Beispiele, Prompts & Credits | DreamFace",
    pageDescription: "Entdecke Text-zu-Video- und Bild-zu-Video-Beispiele mit Quellen, Original-Prompts, Modelleinstellungen und aktuellen Credit-Schätzungen.",
    breadcrumbName: "KI-Video-Beispiele",
    heroEyebrow: "Praxisnotizen zur Videoproduktion",
    heroTitle: "Beispiel ansehen. Prompt lesen. Einstellungen erkunden.",
    heroSubtitle: "Sieh dir an, wie veröffentlichte Anbieter-Beispiele Eingabe, Prompt und Modelleinstellungen verbinden – als Startpunkt für deine eigenen Szenen.",
    reviewedNote: "Dies sind bestehende Anbieter-Demos und keine neuen DreamFace-Benchmarks. Es liegen keine abgeglichenen Szenentests, Latenzwerte oder Kosten pro nutzbarem Clip vor.",
    anchorT2v: "Text-zu-Video-Beispiele",
    anchorI2v: "Bild-zu-Video-Beispiele",
    compareTitle: "So vergleichst du deine eigenen Ergebnisse",
    compareBody: "Nutze ein eigenes Ausgangsbild mit demselben Prompt, Seitenverhältnis und derselben Dauer über mehrere Modelle. Speichere jeden Versuch samt Fehlschlägen, notiere die verbrauchten Credits und bewerte die Clips nach deinem echten Ziel.",
    linkT2vGuide: "Text-zu-Video-Guide",
    linkI2vGuide: "Bild-zu-Video-Guide",
    linkAvatarVideos: "Sprechende Avatar-Videos"
  },
  fr: {
    pageTitle: "Exemples Vidéo IA, Prompts & Crédits | DreamFace",
    pageDescription: "Explorez des exemples texte-vers-vidéo et image-vers-vidéo avec sources, prompts d'origine, réglages de modèle et crédits estimés.",
    breadcrumbName: "Exemples Vidéo IA",
    heroEyebrow: "Notes pratiques de création vidéo",
    heroTitle: "Regardez l'exemple. Lisez le prompt. Explorez les réglages.",
    heroSubtitle: "Voyez comment les exemples publiés relient une source, un prompt et des paramètres, et utilisez-les comme point de départ.",
    reviewedNote: "Il s'agit de démonstrations fournisseurs existantes et non de nouveaux benchmarks DreamFace. Aucun test apparié, temps de latence ou coût par clip exploitable n'est mesuré ici.",
    anchorT2v: "Exemples texte-vers-vidéo",
    anchorI2v: "Exemples image-vers-vidéo",
    compareTitle: "Comment comparer vos propres résultats",
    compareBody: "Utilisez une image vous appartenant avec le même prompt, format et durée sur les modèles pris en charge. Conservez chaque essai, y compris les échecs, notez les crédits dépensés et jugez selon votre objectif réel.",
    linkT2vGuide: "Guide texte-vers-vidéo",
    linkI2vGuide: "Guide image-vers-vidéo",
    linkAvatarVideos: "Vidéos d'avatar parlant"
  },
  ja: {
    pageTitle: "AI動画サンプル・プロンプト・クレジット目安 | DreamFace",
    pageDescription: "出典リンク、元のプロンプト、モデル設定、DreamFaceクレジット目安付きでテキスト動画化・画像動画化のサンプルを確認できます。",
    breadcrumbName: "AI動画サンプル",
    heroEyebrow: "動画制作フィールドノート",
    heroTitle: "サンプルを観て、プロンプトを読み、設定を探る。",
    heroSubtitle: "公開されている提供元サンプルが入力・プロンプト・モデル設定をどう組み合わせているかを確認し、自分の制作の出発点にしましょう。",
    reviewedNote: "これらは提供元が公開している既存デモであり、DreamFaceによる新規ベンチマークではありません。同一シーン比較や生成時間、実用クリップ単価の計測は含まれません。",
    anchorT2v: "テキストから動画のサンプル",
    anchorI2v: "画像から動画のサンプル",
    compareTitle: "自分の結果を比較する方法",
    compareBody: "自身のソース画像と同一のプロンプト・比率・長さで対応モデルを比較しましょう。失敗作も含め全試行と消費クレジットを記録し、一貫性や細部の再現性、カメラワークなど目的に照らして評価してください。",
    linkT2vGuide: "テキストから動画ガイド",
    linkI2vGuide: "画像から動画ガイド",
    linkAvatarVideos: "トーキングアバター動画"
  },
  th: {
    pageTitle: "ตัวอย่างวิดีโอ AI พรอมต์ และเครดิตโดยประมาณ | DreamFace",
    pageDescription: "สำรวจตัวอย่างข้อความเป็นวิดีโอและภาพเป็นวิดีโอ พร้อมลิงก์แหล่งที่มา พรอมต์ต้นฉบับ การตั้งค่าโมเดล และเครดิต DreamFace",
    breadcrumbName: "ตัวอย่างวิดีโอ AI",
    heroEyebrow: "บันทึกภาคสนามการสร้างวิดีโอ",
    heroTitle: "ดูตัวอย่าง อ่านพรอมต์ สำรวจการตั้งค่า",
    heroSubtitle: "ดูว่าตัวอย่างจากผู้ให้บริการเชื่อมต่อภาพตั้งต้น พรอมต์ และการตั้งค่าโมเดลอย่างไร เพื่อใช้เป็นจุดเริ่มต้นสำหรับฉากของคุณ",
    reviewedNote: "นี่คือตัวอย่างสาธิตที่มีอยู่ของผู้ให้บริการ ไม่ใช่การทดสอบเปรียบเทียบใหม่ของ DreamFace จึงไม่มีผลวัดความเร็วหรือต้นทุนต่อคลิปที่ใช้งานได้จริง",
    anchorT2v: "ตัวอย่างข้อความเป็นวิดีโอ",
    anchorI2v: "ตัวอย่างภาพเป็นวิดีโอ",
    compareTitle: "วิธีเปรียบเทียบผลลัพธ์ของคุณเอง",
    compareBody: "ใช้ภาพต้นฉบับของคุณเอง พร้อมพรอมต์ สัดส่วน และความยาวเดียวกันข้ามโมเดลที่รองรับ บันทึกทุกครั้งที่ลองรวมถึงครั้งที่ไม่ผ่าน และจดเครดิตที่ใช้เพื่อประเมินตามเป้าหมายจริง",
    linkT2vGuide: "คู่มือข้อความเป็นวิดีโอ",
    linkI2vGuide: "คู่มือภาพเป็นวิดีโอ",
    linkAvatarVideos: "วิดีโออวาตาร์พูดได้"
  },
  nl: {
    pageTitle: "AI-videovoorbeelden, Prompts & Credits | DreamFace",
    pageDescription: "Bekijk tekst-naar-video en beeld-naar-video voorbeelden met bronlinks, originele prompts, modelinstellingen en actuele DreamFace-credits.",
    breadcrumbName: "AI-videovoorbeelden",
    heroEyebrow: "Praktijknotities voor videocreatie",
    heroTitle: "Bekijk het voorbeeld. Lees de prompt. Verken de instellingen.",
    heroSubtitle: "Zie hoe gepubliceerde voorbeelden een invoer, prompt en modelinstellingen combineren als startpunt voor je eigen scènes.",
    reviewedNote: "Dit zijn bestaande leveranciersdemo's, geen nieuwe DreamFace-benchmarks. Er zijn geen gelijke-scènetests, latentiemetingen of kosten per bruikbare clip opgenomen.",
    anchorT2v: "Tekst-naar-video voorbeelden",
    anchorI2v: "Beeld-naar-video voorbeelden",
    compareTitle: "Zo vergelijk je je eigen resultaten",
    compareBody: "Gebruik een eigen bronafbeelding met dezelfde prompt, beeldverhouding en duur over ondersteunde modellen. Bewaar elke poging inclusief mislukkingen, noteer de bestede credits en beoordeel op je werkelijke doel.",
    linkT2vGuide: "Tekst-naar-video gids",
    linkI2vGuide: "Beeld-naar-video gids",
    linkAvatarVideos: "Sprekende avatar-video's"
  },
  he: {
    pageTitle: "דוגמאות וידאו AI, פרומפטים והערכת קרדיטים | DreamFace",
    pageDescription: "גלו דוגמאות טקסט לווידאו ותמונה לווידאו עם קישורי מקור, פרומפטים מקוריים, הגדרות מודל והערכת קרדיטים ב-DreamFace.",
    breadcrumbName: "דוגמאות וידאו AI",
    heroEyebrow: "הערות שטח ליצירת וידאו",
    heroTitle: "צפו בדוגמה. קראו את הפרומפט. חקרו את ההגדרות.",
    heroSubtitle: "ראו כיצד דוגמאות רשמיות מחברות בין קלט, פרומפט והגדרות מודל והשתמשו בהן כנקודת פתיחה לסצנות שלכם.",
    reviewedNote: "אלו הדגמות קיימות של ספקים ולא מבחני השוואה חדשים של DreamFace, ללא מדידת זמן יצירה או עלות לקליפ שמיש.",
    anchorT2v: "דוגמאות טקסט לווידאו",
    anchorI2v: "דוגמאות תמונה לווידאו",
    compareTitle: "איך להשוות את התוצאות שלכם",
    compareBody: "השתמשו בתמונת מקור שלכם עם אותו פרומפט, יחס מסך ומשך בין המודלים. שמרו כל ניסיון כולל כישלונות, תעדו את הקרדיטים והעריכו לפי היעד האמיתי שלכם.",
    linkT2vGuide: "מדריך טקסט לווידאו",
    linkI2vGuide: "מדריך תמונה לווידאו",
    linkAvatarVideos: "סרטוני אווטאר מדבר"
  },
  ko: {
    pageTitle: "AI 영상 예시, 프롬프트 및 크레딧 예상 | DreamFace",
    pageDescription: "출처 링크, 원본 프롬프트, 모델 설정 및 현재 DreamFace 크레딧 예상치와 함께 텍스트/이미지 기반 영상 예시를 살펴보세요.",
    breadcrumbName: "AI 영상 예시",
    heroEyebrow: "영상 제작 필드 노트",
    heroTitle: "예시를 보고, 프롬프트를 읽고, 설정을 확인하세요.",
    heroSubtitle: "공개된 공급사 예시가 입력, 프롬프트, 모델 설정을 어떻게 연결하는지 확인하고 나만의 장면 제작 출발점으로 활용해 보세요.",
    reviewedNote: "이들은 기존 공급사 데모이며 DreamFace의 신규 벤치마크가 아닙니다. 동일 장면 비교, 생성 지연 시간, 사용 가능한 클립당 실측 비용은 포함되지 않습니다.",
    anchorT2v: "텍스트-투-비디오 예시",
    anchorI2v: "이미지-투-비디오 예시",
    compareTitle: "직접 결과를 비교하는 방법",
    compareBody: "본인의 원본 이미지와 동일한 프롬프트, 화면 비율, 길이를 지원 모델들에 적용해 보세요. 실패작을 포함한 모든 시도와 사용 크레딧을 기록하고 실제 목표에 맞춰 평가하세요.",
    linkT2vGuide: "텍스트-투-비디오 가이드",
    linkI2vGuide: "이미지-투-비디오 가이드",
    linkAvatarVideos: "말하는 아바타 영상"
  },
  es: {
    pageTitle: "Ejemplos de Video IA, Prompts y Créditos | DreamFace",
    pageDescription: "Explora ejemplos de texto a video e imagen a video con fuentes, prompts originales, ajustes del modelo y créditos estimados en DreamFace.",
    breadcrumbName: "Ejemplos de Video IA",
    heroEyebrow: "Notas prácticas de creación de video",
    heroTitle: "Mira el ejemplo. Lee el prompt. Explora los ajustes.",
    heroSubtitle: "Observa cómo los ejemplos publicados conectan una entrada, un prompt y los ajustes del modelo para empezar tus propias escenas.",
    reviewedNote: "Son demostraciones existentes de proveedores, no nuevas pruebas de referencia de DreamFace. No incluyen comparativas idénticas, latencia ni costo real por clip útil.",
    anchorT2v: "Ejemplos de texto a video",
    anchorI2v: "Ejemplos de imagen a video",
    compareTitle: "Cómo comparar tus propios resultados",
    compareBody: "Usa una imagen propia con el mismo prompt, relación de aspecto y duración en varios modelos. Guarda cada intento, incluidos los fallos, registra los créditos gastados y evalúa según tu objetivo real.",
    linkT2vGuide: "Guía de texto a video",
    linkI2vGuide: "Guía de imagen a video",
    linkAvatarVideos: "Videos de avatar parlante"
  },
  it: {
    pageTitle: "Esempi Video IA, Prompt e Crediti | DreamFace",
    pageDescription: "Esplora esempi testo-video e immagine-video con link alle fonti, prompt originali, impostazioni del modello e crediti stimati su DreamFace.",
    breadcrumbName: "Esempi Video IA",
    heroEyebrow: "Appunti pratici di creazione video",
    heroTitle: "Guarda l'esempio. Leggi il prompt. Esplora le impostazioni.",
    heroSubtitle: "Scopri come gli esempi ufficiali collegano input, prompt e parametri del modello, e usali come base per le tue scene.",
    reviewedNote: "Si tratta di demo esistenti dei fornitori e non di nuovi benchmark DreamFace. Non includono test abbinati, latenza né costo misurato per clip utilizzabile.",
    anchorT2v: "Esempi testo-video",
    anchorI2v: "Esempi immagine-video",
    compareTitle: "Come confrontare i tuoi risultati",
    compareBody: "Usa una tua immagine con lo stesso prompt, formato e durata sui modelli supportati. Salva ogni tentativo, inclusi quelli non riusciti, annota i crediti spesi e valuta rispetto al tuo obiettivo reale.",
    linkT2vGuide: "Guida testo-video",
    linkI2vGuide: "Guida immagine-video",
    linkAvatarVideos: "Video avatar parlanti"
  },
  ar: {
    pageTitle: "أمثلة فيديو بالذكاء الاصطناعي والوصفات وتقدير الرصيد | DreamFace",
    pageDescription: "استكشف أمثلة النص إلى فيديو والصورة إلى فيديو مع روابط المصادر والوصفات الأصلية وإعدادات النماذج وتقدير الرصيد في DreamFace.",
    breadcrumbName: "أمثلة فيديو AI",
    heroEyebrow: "ملاحظات عملية لإنشاء الفيديو",
    heroTitle: "شاهد المثال. اقرأ الوصف. استكشف الإعدادات.",
    heroSubtitle: "تعرّف على كيفية ربط الأمثلة المنشورة بين المدخل والوصف وإعدادات النموذج، واستخدمها كنقطة انطلاق لمشاهدك.",
    reviewedNote: "هذه عروض منشورة من مزودي النماذج وليست اختبارات قياس جديدة من DreamFace، ولا تتضمن قياسات زمن التوليد أو التكلفة الفعلية لكل مقطع صالح.",
    anchorT2v: "أمثلة النص إلى فيديو",
    anchorI2v: "أمثلة الصورة إلى فيديو",
    compareTitle: "كيف تقارن نتائجك بنفسك",
    compareBody: "استخدم صورة تملكها مع نفس الوصف ونسبة العرض والمدة عبر النماذج المدعومة. احفظ كل محاولة بما فيها غير الناجحة وسجّل الرصيد المستهلك وقيّم النتائج وفق هدفك الفعلي.",
    linkT2vGuide: "دليل النص إلى فيديو",
    linkI2vGuide: "دليل الصورة إلى فيديو",
    linkAvatarVideos: "فيديوهات الأفاتار المتحدث"
  }
};

export function getVideoExamplesCopy(rawLocale?: string | null): { locale: Locale; copy: VideoExamplesCopy } {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  if (locale === "en") return { locale, copy: EN };
  const t = TRANSLATIONS[locale];
  if (!t) return { locale, copy: EN };
  return { locale, copy: { ...EN, ...t } };
}
