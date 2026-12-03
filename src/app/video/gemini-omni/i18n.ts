import { defaultLocale, isLocale, type Locale } from "../../../i18n/routing";

export type GeminiOmniCopy = {
  pageTitle: string;
  pageDescription: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaText: string;
  ctaImage: string;
  featureCards: readonly [
    readonly [string, string],
    readonly [string, string],
    readonly [string, string]
  ];
  creditsTitle: string;
  creditsDescription: string;
  tableResolution: string;
  tableDuration: string;
  tableCredits: string;
  durationEightSeconds: string;
  reviewedNote: string;
  compareCreditPacks: string;
  workflowTitle: string;
  t2vCardTitle: string;
  t2vPrompt: string;
  t2vCta: string;
  i2vCardTitle: string;
  i2vCardBody: string;
  i2vCta: string;
  faqTitle: string;
  keyFaqs: readonly (readonly [string, string])[];
  sourcesPrefix: string;
  sourcesAnd: string;
  sourcesT2vApi: string;
  sourcesI2vApi: string;
  sourcesPlus: string;
  sourcesOpenRouter: string;
  sourcesSuffix: string;
};

const EN: GeminiOmniCopy = {
  pageTitle: "Gemini Omni Flash 1.2 AI Video Generator | DreamFace",
  pageDescription:
    "Create Gemini Omni Flash 1.2 videos from text or an image. Compare 360p to 4K settings, native audio, 3–15 second durations and current credit estimates.",
  heroEyebrow: "Gemini Omni Flash 1.2",
  heroTitle: "Create a new scene from words or a starting image.",
  heroSubtitle:
    "Generate short AI videos with native audio. Choose 360p to 4K, set a 3–15 second duration and use an optional end frame to guide where an image animation finishes.",
  ctaText: "Create from text",
  ctaImage: "Animate an image",
  featureCards: [
    ["Text or an image", "Start with a written scene, or upload a start frame and describe the movement."],
    ["Optional end frame", "Add an end image to guide the final composition. Clips with an end frame are capped at 10 seconds."],
    ["Native audio", "Audio is included. Describe speech, sound effects or atmosphere in the prompt when relevant."]
  ],
  creditsTitle: "Settings and estimated credits",
  creditsDescription:
    "These estimates are for an 8-second clip. Text-to-video and image-to-video use the same resolution-based credit calculation; native audio and input images do not add a separate charge.",
  tableResolution: "Resolution",
  tableDuration: "Duration",
  tableCredits: "Estimated credits",
  durationEightSeconds: "8 seconds",
  reviewedNote: "The quote beside Generate in Studio is current.",
  compareCreditPacks: "Compare credit packs",
  workflowTitle: "Choose the workflow that fits your input",
  t2vCardTitle: "Text-to-video starting point",
  t2vPrompt:
    "A lighthouse on a rocky cliff at dusk. The camera slowly moves toward the tower as waves break below. Wind and surf in the background.",
  t2vCta: "Open this prompt",
  i2vCardTitle: "Image-to-video starting point",
  i2vCardBody:
    "Use a clear photo and describe a simple movement. For a product image, start with a slow camera move and keep the product centered. Generated frames can change details, so review labels, faces and fine text.",
  i2vCta: "Explore sourced video examples",
  faqTitle: "Gemini Omni questions",
  keyFaqs: [
    [
      "What is Gemini Omni 1.2 Flash?",
      "Gemini Omni 1.2 Flash is Google's multimodal model for creating and editing video, following Gemini Omni 1.1 Flash. It can produce clips with native audio, up to 15 seconds long, in landscape or portrait formats and at resolutions from 360p to 4K. DreamFace currently offers its text-to-video and image-to-video workflows, including an optional end frame."
    ],
    [
      "Which Gemini Omni version does DreamFace use?",
      "The video workspace uses Gemini Omni Flash 1.2 text-to-video and image-to-video endpoints. The selected model is labeled Gemini Omni Flash 1.2 in Studio."
    ],
    [
      "Can I generate from a photo?",
      "Yes. Choose Image to Video, upload a start image and describe the motion. You can optionally add an end image for first-to-last-frame generation."
    ],
    [
      "How long can the video be?",
      "Text-to-video and single-start-image generation support 3–15 seconds. When an end image is supplied, the maximum is 10 seconds. The default is 8 seconds."
    ],
    [
      "Which resolutions and formats are available?",
      "Choose 360p, 720p, 1080p or 4K, with 16:9 or 9:16 aspect ratio. The default resolution is 720p."
    ],
    [
      "Is audio included?",
      "Native audio is included in this workflow. The 1.2 endpoints do not expose a separate audio toggle in DreamFace."
    ]
  ],
  sourcesPrefix: "Sources:",
  sourcesAnd: "and",
  sourcesT2vApi: "text-to-video API",
  sourcesI2vApi: "image-to-video API",
  sourcesPlus: "plus the",
  sourcesOpenRouter: "OpenRouter model listing",
  sourcesSuffix:
    "for release information, broader model capabilities and API specifications. OpenRouter prices and API details are separate from the DreamFace settings and credit estimates above. Product facts reviewed on"
};

const TRANSLATIONS: Partial<Record<Locale, Partial<GeminiOmniCopy>>> = {
  "zh-CN": {
    pageTitle: "Gemini Omni Flash 1.2 AI 视频生成器 | DreamFace",
    pageDescription: "使用 Gemini Omni Flash 1.2 通过文字或图片生成带原生音频的 AI 视频。对比 360p 到 4K 分辨率、3–15 秒时长与当前积分预估。",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "用文字或起始图片，快速生成全新视频场景。",
    heroSubtitle: "生成自带原生音频的 AI 短视频。支持 360p 至 4K 分辨率、3–15 秒时长，并可添加可选尾帧来引导图生视频的最终画面。",
    ctaText: "文生视频",
    ctaImage: "图生视频",
    featureCards: [
      ["文字或图片起步", "输入文字描述场景，或上传起始帧并说明镜头与主体动作。"],
      ["可选尾帧控制", "添加结束画面引导最终构图；启用尾帧时，片段最长支持 10 秒。"],
      ["原生音频同步", "默认包含原生音频，可在提示词中描述人声、音效或环境氛围。"]
    ],
    creditsTitle: "参数设置与积分预估",
    creditsDescription: "以下为 8 秒片段的预估积分。文生视频与图生视频采用相同的分辨率计费规则；原生音频与参考图不额外收费。",
    tableResolution: "分辨率",
    tableDuration: "时长",
    tableCredits: "预估积分",
    durationEightSeconds: "8 秒",
    reviewedNote: "请以 Studio 中「生成」按钮旁显示的实时积分为准。",
    compareCreditPacks: "对比积分套餐",
    workflowTitle: "按你的素材选择合适的工作流",
    t2vCardTitle: "文生视频示例起点",
    t2vCta: "打开此提示词",
    i2vCardTitle: "图生视频示例起点",
    i2vCardBody: "选择清晰照片并描述简洁动作。商品图建议从缓慢推拉镜头开始并保持主体居中；生成帧可能改变细节，请留意标签、人脸与小字。",
    i2vCta: "浏览带来源的视频示例",
    faqTitle: "Gemini Omni 常见问题",
    keyFaqs: [
      ["什么是 Gemini Omni 1.2 Flash？", "Gemini Omni 1.2 Flash 是 Google 推出的多模态视频生成与编辑模型，支持生成 360p 至 4K、最长 15 秒且带原生音频的横竖屏视频。DreamFace 目前提供其文生视频与图生视频（含可选尾帧）工作流。"],
      ["DreamFace 接入的是哪个版本？", "工作台接入的是 Gemini Omni Flash 1.2 文生视频与图生视频接口，在 Studio 中显示为 Gemini Omni Flash 1.2。"],
      ["可以用照片生成视频吗？", "可以。选择「图生视频」，上传起始图片并描述动作；还可添加结束图片实现首尾帧过渡。"],
      ["视频最长可以生成多久？", "文生视频与单图生视频支持 3–15 秒；提供尾帧时最长 10 秒，默认时长为 8 秒。"],
      ["支持哪些分辨率和画幅？", "支持 360p、720p、1080p 与 4K，画幅支持 16:9 或 9:16，默认分辨率为 720p。"],
      ["包含音频吗？", "包含原生音频。1.2 接口在 DreamFace 中默认附带音频，不单独提供音频开关。"]
    ]
  },
  "zh-TW": {
    pageTitle: "Gemini Omni Flash 1.2 AI 影片生成器 | DreamFace",
    pageDescription: "使用 Gemini Omni Flash 1.2 透過文字或圖片生成具原生音訊的 AI 影片。比較 360p 至 4K 解析度、3–15 秒長度與目前點數預估。",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "用文字或起始圖片，快速打造全新場景。",
    heroSubtitle: "生成內建原生音訊的 AI 短片。可選 360p 至 4K、設定 3–15 秒長度，並可加上選用尾幀引導圖片動畫的收尾畫面。",
    ctaText: "文字生成影片",
    ctaImage: "讓圖片動起來",
    featureCards: [
      ["文字或圖片起步", "以文字描述場景，或上傳起始影格並說明動作方向。"],
      ["選用尾幀引導", "加入結束圖片引導最終構圖；含尾幀的片段最長為 10 秒。"],
      ["原生音訊同步", "內建原生音訊，可在提示詞中描述語音、音效或環境氛圍。"]
    ],
    creditsTitle: "設定與預估點數",
    creditsDescription: "以下預估以 8 秒片段為準。文字生成影片與圖片生成影片採用相同的解析度計費，原生音訊與輸入圖片不另收費。",
    tableResolution: "解析度",
    tableDuration: "長度",
    tableCredits: "預估點數",
    durationEightSeconds: "8 秒",
    reviewedNote: "實際費用請以 Studio 中「生成」旁的即時顯示為準。",
    compareCreditPacks: "比較點數方案",
    workflowTitle: "依你的素材選擇合適的工作流程",
    t2vCardTitle: "文字生成影片起點",
    t2vCta: "開啟此提示詞",
    i2vCardTitle: "圖片生成影片起點",
    i2vCardBody: "使用清晰照片並描述單純動作。商品圖建議先以緩慢鏡頭移動並保持商品置中；生成影格可能改變細節，請檢查標籤、臉部與細小文字。",
    i2vCta: "探索附來源的影片範例",
    faqTitle: "Gemini Omni 常見問題",
    keyFaqs: [
      ["什麼是 Gemini Omni 1.2 Flash？", "Gemini Omni 1.2 Flash 是 Google 的多模態影片模型，可生成 360p 至 4K、最長 15 秒且含原生音訊的橫直式短片。DreamFace 目前提供其文生與圖生影片工作流程。"],
      ["DreamFace 使用哪個版本？", "工作區採用 Gemini Omni Flash 1.2 的文生影片與圖生影片端點，在 Studio 中標示為 Gemini Omni Flash 1.2。"],
      ["可以從照片生成影片嗎？", "可以。選擇圖片生成影片，上傳起始圖並描述動態，也可選擇加入尾幀圖片。"],
      ["影片最長可達幾秒？", "文生影片與單一起始圖支援 3–15 秒；提供尾幀時上限為 10 秒，預設 8 秒。"],
      ["提供哪些解析度與比例？", "可選 360p、720p、1080p 或 4K，搭配 16:9 或 9:16 比例，預設為 720p。"],
      ["是否包含音訊？", "此工作流程預設包含原生音訊，不另設獨立音訊開關。"]
    ]
  },
  "pt-BR": {
    pageTitle: "Gerador de Vídeo IA Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Crie vídeos com o Gemini Omni Flash 1.2 a partir de texto ou imagem. Compare resoluções de 360p a 4K, áudio nativo, duração de 3–15s e créditos.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Crie uma nova cena a partir de palavras ou de uma imagem inicial.",
    heroSubtitle: "Gere vídeos curtos de IA com áudio nativo. Escolha de 360p a 4K, defina 3–15 segundos e use um quadro final opcional para guiar o desfecho.",
    ctaText: "Criar com texto",
    ctaImage: "Animar uma imagem",
    featureCards: [
      ["Texto ou imagem", "Comece com uma cena escrita ou envie um quadro inicial descrevendo o movimento."],
      ["Quadro final opcional", "Adicione uma imagem final para guiar a composição. Clipes com quadro final têm limite de 10 segundos."],
      ["Áudio nativo", "O áudio já está incluído. Descreva falas, efeitos sonoros ou ambiente no prompt."]
    ],
    creditsTitle: "Configurações e créditos estimados",
    creditsDescription: "Estimativas para um clipe de 8 segundos. Texto para vídeo e imagem para vídeo usam o mesmo cálculo por resolução; áudio nativo e imagens não têm taxa extra.",
    tableResolution: "Resolução",
    tableDuration: "Duração",
    tableCredits: "Créditos estimados",
    durationEightSeconds: "8 segundos",
    reviewedNote: "A cotação ao lado de Gerar no Studio é sempre a mais atual.",
    compareCreditPacks: "Comparar pacotes de créditos",
    workflowTitle: "Escolha o fluxo ideal para sua entrada",
    t2vCardTitle: "Ponto de partida: texto para vídeo",
    t2vCta: "Abrir este prompt",
    i2vCardTitle: "Ponto de partida: imagem para vídeo",
    i2vCardBody: "Use uma foto nítida e descreva um movimento simples. Para produtos, comece com câmera lenta mantendo o item centralizado e revise rótulos, rostos e textos finos.",
    i2vCta: "Explorar exemplos com fonte",
    faqTitle: "Perguntas sobre o Gemini Omni",
    keyFaqs: [
      ["O que é o Gemini Omni 1.2 Flash?", "É o modelo multimodal do Google para criação e edição de vídeo com áudio nativo, até 15 segundos, em 360p a 4K. O DreamFace oferece os fluxos de texto e imagem para vídeo, com quadro final opcional."],
      ["Qual versão o DreamFace utiliza?", "O espaço de vídeo usa os endpoints Gemini Omni Flash 1.2 de texto para vídeo e imagem para vídeo."],
      ["Posso gerar a partir de uma foto?", "Sim. Escolha Imagem para Vídeo, envie a foto inicial e descreva o movimento, com opção de imagem final."],
      ["Qual é a duração máxima?", "De 3 a 15 segundos para texto ou imagem inicial; até 10 segundos quando há imagem final. O padrão é 8 segundos."],
      ["Quais resoluções e formatos existem?", "360p, 720p, 1080p ou 4K, em 16:9 ou 9:16. A resolução padrão é 720p."],
      ["O áudio está incluído?", "Sim, o áudio nativo já vem integrado sem botão separado no DreamFace."]
    ]
  },
  ru: {
    pageTitle: "ИИ-генератор видео Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Создавайте видео в Gemini Omni Flash 1.2 из текста или изображения. Сравните 360p–4K, встроенный звук, длительность 3–15 сек и расход кредитов.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Создайте новую сцену из текста или стартового кадра.",
    heroSubtitle: "Генерируйте короткие ИИ-видео со встроенным звуком. Выбирайте от 360p до 4K, длительность 3–15 секунд и при желании задавайте финальный кадр.",
    ctaText: "Создать из текста",
    ctaImage: "Оживить изображение",
    featureCards: [
      ["Текст или изображение", "Начните с текстового описания или загрузите стартовый кадр и опишите движение."],
      ["Финальный кадр по желанию", "Добавьте конечное изображение для контроля финала. Ролики с финальным кадром ограничены 10 секундами."],
      ["Встроенный звук", "Звук включён автоматически. Укажите речь, эффекты или атмосферу прямо в промпте."]
    ],
    creditsTitle: "Настройки и ориентировочные кредиты",
    creditsDescription: "Оценка указана для ролика длиной 8 секунд. Для текста и изображения действует единый расчёт по разрешению; звук и референсы не оплачиваются отдельно.",
    tableResolution: "Разрешение",
    tableDuration: "Длительность",
    tableCredits: "Оценка кредитов",
    durationEightSeconds: "8 секунд",
    reviewedNote: "Актуальная стоимость всегда показана рядом с кнопкой «Создать» в Studio.",
    compareCreditPacks: "Сравнить пакеты кредитов",
    workflowTitle: "Выберите сценарий под ваши исходники",
    t2vCardTitle: "Старт: текст в видео",
    t2vCta: "Открыть этот промпт",
    i2vCardTitle: "Старт: изображение в видео",
    i2vCardBody: "Используйте чёткое фото и опишите простое движение. Для товара начните с плавного движения камеры по центру и проверьте надписи, лица и мелкие детали.",
    i2vCta: "Смотреть примеры с источниками",
    faqTitle: "Вопросы о Gemini Omni",
    keyFaqs: [
      ["Что такое Gemini Omni 1.2 Flash?", "Мультимодальная модель Google для создания видео со встроенным звуком до 15 секунд в разрешении от 360p до 4K. В DreamFace доступны режимы текст-в-видео и изображение-в-видео."],
      ["Какая версия используется в DreamFace?", "Используются эндпоинты Gemini Omni Flash 1.2 для генерации из текста и изображения."],
      ["Можно ли создать видео из фото?", "Да. Выберите «Изображение в видео», загрузите стартовый кадр, опишите движение и при желании добавьте финальный кадр."],
      ["Какова максимальная длительность?", "От 3 до 15 секунд; при указании финального кадра — до 10 секунд. По умолчанию 8 секунд."],
      ["Какие разрешения и форматы доступны?", "360p, 720p, 1080p или 4K, соотношение сторон 16:9 или 9:16. По умолчанию 720p."],
      ["Включён ли звук?", "Да, нативный звук генерируется автоматически вместе с видео."]
    ]
  },
  vi: {
    pageTitle: "Trình Tạo Video AI Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Tạo video Gemini Omni Flash 1.2 từ văn bản hoặc hình ảnh. So sánh 360p đến 4K, âm thanh gốc, thời lượng 3–15 giây và ước tính credit.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Tạo cảnh quay mới từ lời mô tả hoặc ảnh mở đầu.",
    heroSubtitle: "Tạo video AI ngắn có âm thanh gốc. Chọn từ 360p đến 4K, thời lượng 3–15 giây và thêm khung hình cuối tùy chọn để dẫn hướng kết thúc.",
    ctaText: "Tạo từ văn bản",
    ctaImage: "Tạo chuyển động cho ảnh",
    featureCards: [
      ["Văn bản hoặc hình ảnh", "Bắt đầu bằng mô tả cảnh hoặc tải lên ảnh đầu và mô tả chuyển động."],
      ["Khung hình cuối tùy chọn", "Thêm ảnh cuối để định hướng bố cục kết thúc. Clip có ảnh cuối tối đa 10 giây."],
      ["Âm thanh gốc", "Đã tích hợp âm thanh. Hãy mô tả lời thoại, hiệu ứng hoặc không gian trong prompt."]
    ],
    creditsTitle: "Cài đặt và ước tính credit",
    creditsDescription: "Ước tính áp dụng cho clip 8 giây. Tạo từ văn bản và từ ảnh dùng chung mức tính theo độ phân giải; âm thanh gốc và ảnh đầu vào không tính thêm phí.",
    tableResolution: "Độ phân giải",
    tableDuration: "Thời lượng",
    tableCredits: "Credit ước tính",
    durationEightSeconds: "8 giây",
    reviewedNote: "Mức giá hiển thị cạnh nút Tạo trong Studio là mức mới nhất.",
    compareCreditPacks: "So sánh các gói credit",
    workflowTitle: "Chọn quy trình phù hợp với đầu vào của bạn",
    t2vCardTitle: "Gợi ý bắt đầu: Văn bản sang video",
    t2vCta: "Mở prompt này",
    i2vCardTitle: "Gợi ý bắt đầu: Ảnh sang video",
    i2vCardBody: "Dùng ảnh rõ nét và mô tả chuyển động đơn giản. Với ảnh sản phẩm, hãy bắt đầu bằng góc máy chậm giữ sản phẩm ở giữa và kiểm tra kỹ nhãn, khuôn mặt, chữ nhỏ.",
    i2vCta: "Xem các ví dụ video có nguồn",
    faqTitle: "Câu hỏi về Gemini Omni",
    keyFaqs: [
      ["Gemini Omni 1.2 Flash là gì?", "Là mô hình đa phương thức của Google để tạo video có âm thanh gốc dài tới 15 giây từ 360p đến 4K. DreamFace hỗ trợ luồng văn bản sang video và ảnh sang video."],
      ["DreamFace dùng phiên bản nào?", "Không gian video dùng endpoint Gemini Omni Flash 1.2 text-to-video và image-to-video."],
      ["Tôi có thể tạo từ ảnh không?", "Có. Chọn Ảnh sang Video, tải ảnh đầu, mô tả chuyển động và tùy chọn thêm ảnh cuối."],
      ["Video dài tối đa bao lâu?", "3–15 giây cho văn bản hoặc một ảnh đầu; tối đa 10 giây khi có ảnh cuối. Mặc định 8 giây."],
      ["Có những độ phân giải và tỷ lệ nào?", "360p, 720p, 1080p hoặc 4K với tỷ lệ 16:9 hoặc 9:16. Mặc định 720p."],
      ["Có đi kèm âm thanh không?", "Có, âm thanh gốc được tạo sẵn cùng video trong quy trình này."]
    ]
  },
  de: {
    pageTitle: "Gemini Omni Flash 1.2 KI-Videogenerator | DreamFace",
    pageDescription: "Erstelle Gemini Omni Flash 1.2 Videos aus Text oder Bild. Vergleiche 360p bis 4K, natives Audio, 3–15 Sekunden Dauer und aktuelle Credits.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Erstelle eine neue Szene aus Worten oder einem Startbild.",
    heroSubtitle: "Generiere kurze KI-Videos mit nativem Audio. Wähle 360p bis 4K, 3–15 Sekunden Laufzeit und optional ein Endbild zur Steuerung des Finales.",
    ctaText: "Aus Text erstellen",
    ctaImage: "Bild animieren",
    featureCards: [
      ["Text oder Bild", "Starte mit einer geschriebenen Szene oder lade ein Startbild hoch und beschreibe die Bewegung."],
      ["Optionales Endbild", "Füge ein Endbild für die Zielkomposition hinzu. Clips mit Endbild sind auf 10 Sekunden begrenzt."],
      ["Natives Audio", "Audio ist enthalten. Beschreibe Sprache, Soundeffekte oder Atmosphäre direkt im Prompt."]
    ],
    creditsTitle: "Einstellungen und geschätzte Credits",
    creditsDescription: "Diese Schätzungen gelten für einen 8-Sekunden-Clip. Text-zu-Video und Bild-zu-Video nutzen dieselbe Auflösungs-Staffel ohne Aufpreis für Audio.",
    tableResolution: "Auflösung",
    tableDuration: "Dauer",
    tableCredits: "Geschätzte Credits",
    durationEightSeconds: "8 Sekunden",
    reviewedNote: "Der angezeigte Wert neben „Generieren“ im Studio ist stets aktuell.",
    compareCreditPacks: "Credit-Pakete vergleichen",
    workflowTitle: "Wähle den Workflow für dein Ausgangsmaterial",
    t2vCardTitle: "Startpunkt Text-zu-Video",
    t2vCta: "Diesen Prompt öffnen",
    i2vCardTitle: "Startpunkt Bild-zu-Video",
    i2vCardBody: "Nutze ein klares Foto und beschreibe eine einfache Bewegung. Bei Produktbildern hilft eine langsame Kamerafahrt; prüfe danach Etiketten, Gesichter und feinen Text.",
    i2vCta: "Beispiele mit Quellen ansehen",
    faqTitle: "Fragen zu Gemini Omni",
    keyFaqs: [
      ["Was ist Gemini Omni 1.2 Flash?", "Googles multimodales Modell für Videos mit nativem Audio bis 15 Sekunden in 360p bis 4K. DreamFace bietet Text-zu-Video und Bild-zu-Video inkl. optionalem Endbild."],
      ["Welche Version nutzt DreamFace?", "Studio verwendet die Gemini Omni Flash 1.2 Endpunkte für Text-zu-Video und Bild-zu-Video."],
      ["Kann ich aus einem Foto generieren?", "Ja. Wähle Bild-zu-Video, lade ein Startbild hoch und beschreibe die Bewegung – optional mit Endbild."],
      ["Wie lang darf das Video sein?", "3–15 Sekunden bei Text oder Startbild; maximal 10 Sekunden mit Endbild. Standard sind 8 Sekunden."],
      ["Welche Auflösungen und Formate gibt es?", "360p, 720p, 1080p oder 4K in 16:9 oder 9:16. Standard ist 720p."],
      ["Ist Audio enthalten?", "Ja, natives Audio ist direkt enthalten, ohne separaten Schalter in DreamFace."]
    ]
  },
  fr: {
    pageTitle: "Générateur Vidéo IA Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Créez des vidéos Gemini Omni Flash 1.2 depuis du texte ou une image. Comparez 360p à 4K, audio natif, durées de 3–15 s et crédits estimés.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Créez une nouvelle scène à partir de mots ou d'une image de départ.",
    heroSubtitle: "Générez de courtes vidéos IA avec audio natif. Choisissez de 360p à 4K, une durée de 3 à 15 secondes et une image de fin optionnelle.",
    ctaText: "Créer depuis du texte",
    ctaImage: "Animer une image",
    featureCards: [
      ["Texte ou image", "Démarrez avec une scène écrite ou importez une image de départ en décrivant le mouvement."],
      ["Image de fin optionnelle", "Ajoutez une image finale pour guider la composition. Les clips avec image de fin sont limités à 10 secondes."],
      ["Audio natif", "L'audio est inclus. Décrivez voix, effets sonores ou ambiance dans votre prompt."]
    ],
    creditsTitle: "Paramètres et crédits estimés",
    creditsDescription: "Estimations pour un clip de 8 secondes. Texte-vers-vidéo et image-vers-vidéo partagent le même calcul selon la résolution, sans supplément pour l'audio.",
    tableResolution: "Résolution",
    tableDuration: "Durée",
    tableCredits: "Crédits estimés",
    durationEightSeconds: "8 secondes",
    reviewedNote: "Le tarif affiché à côté de Générer dans Studio fait foi.",
    compareCreditPacks: "Comparer les packs de crédits",
    workflowTitle: "Choisissez le flux adapté à votre source",
    t2vCardTitle: "Point de départ texte-vers-vidéo",
    t2vCta: "Ouvrir ce prompt",
    i2vCardTitle: "Point de départ image-vers-vidéo",
    i2vCardBody: "Utilisez une photo nette et décrivez un mouvement simple. Pour un produit, commencez par un mouvement lent en le gardant centré, puis vérifiez étiquettes, visages et petits textes.",
    i2vCta: "Explorer les exemples sourcés",
    faqTitle: "Questions sur Gemini Omni",
    keyFaqs: [
      ["Qu'est-ce que Gemini Omni 1.2 Flash ?", "C'est le modèle multimodal de Google pour générer des vidéos avec audio natif jusqu'à 15 secondes, de 360p à 4K. DreamFace propose ses flux texte et image vers vidéo."],
      ["Quelle version DreamFace utilise-t-il ?", "L'espace vidéo utilise les endpoints Gemini Omni Flash 1.2 texte-vers-vidéo et image-vers-vidéo."],
      ["Puis-je générer depuis une photo ?", "Oui. Choisissez Image vers Vidéo, importez une image de départ, décrivez le mouvement et ajoutez éventuellement une image de fin."],
      ["Quelle est la durée maximale ?", "3 à 15 secondes ; maximum 10 secondes lorsqu'une image de fin est fournie. Durée par défaut : 8 secondes."],
      ["Quelles résolutions et formats sont disponibles ?", "360p, 720p, 1080p ou 4K, en 16:9 ou 9:16. Résolution par défaut : 720p."],
      ["L'audio est-il inclus ?", "Oui, l'audio natif est automatiquement inclus dans ce flux."]
    ]
  },
  ja: {
    pageTitle: "Gemini Omni Flash 1.2 AI動画ジェネレーター | DreamFace",
    pageDescription: "テキストや画像からGemini Omni Flash 1.2動画を生成。360p〜4K設定、ネイティブ音声、3〜15秒の長さ、クレジット目安を比較できます。",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "言葉や開始画像から、新しいシーンを創り出す。",
    heroSubtitle: "ネイティブ音声付きのショートAI動画を生成。360p〜4K解像度、3〜15秒の長さ、さらに任意の終了フレームで結末をガイドできます。",
    ctaText: "テキストから作成",
    ctaImage: "画像をアニメーション化",
    featureCards: [
      ["テキストまたは画像", "文章でシーンを描くか、開始フレームをアップロードして動きを指定できます。"],
      ["任意の終了フレーム", "終了画像を追加して最終構図をガイド。終了フレーム指定時は最大10秒です。"],
      ["ネイティブ音声", "音声が標準で含まれます。セリフや効果音、環境音をプロンプトに記述できます。"]
    ],
    creditsTitle: "設定と消費クレジット目安",
    creditsDescription: "以下は8秒クリップの目安です。テキスト動画化と画像動画化は同じ解像度基準で計算され、音声や入力画像による追加料金はありません。",
    tableResolution: "解像度",
    tableDuration: "長さ",
    tableCredits: "目安クレジット",
    durationEightSeconds: "8秒",
    reviewedNote: "Studioの「生成」横に表示される見積もりが最新です。",
    compareCreditPacks: "クレジットパックを比較",
    workflowTitle: "素材に合ったワークフローを選ぶ",
    t2vCardTitle: "テキストから動画の出発点",
    t2vCta: "このプロンプトを開く",
    i2vCardTitle: "画像から動画の出発点",
    i2vCardBody: "鮮明な写真を使い、シンプルな動きを指定しましょう。商品画像はゆっくりしたカメラ移動で中央を保ち、生成後はラベルや顔、細かい文字を確認してください。",
    i2vCta: "出典付き動画サンプルを見る",
    faqTitle: "Gemini Omni よくある質問",
    keyFaqs: [
      ["Gemini Omni 1.2 Flashとは？", "Googleのマルチモーダル動画モデルで、360p〜4K・最大15秒のネイティブ音声付き動画を生成できます。DreamFaceではテキスト・画像からの動画生成に対応しています。"],
      ["DreamFaceはどのバージョンを使用？", "StudioではGemini Omni Flash 1.2のテキスト動画化・画像動画化エンドポイントを使用しています。"],
      ["写真から生成できますか？", "はい。「画像から動画」を選び、開始画像と動きを入力します。終了画像の追加も可能です。"],
      ["動画の長さは最大何秒ですか？", "通常は3〜15秒、終了フレームを指定する場合は最大10秒です。デフォルトは8秒です。"],
      ["解像度とアスペクト比は？", "360p、720p、1080p、4Kと16:9または9:16から選択できます（標準は720p）。"],
      ["音声は含まれますか？", "はい。ネイティブ音声が標準で生成されます。"]
    ]
  },
  th: {
    pageTitle: "เครื่องมือสร้างวิดีโอ AI Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "สร้างวิดีโอ Gemini Omni Flash 1.2 จากข้อความหรือรูปภาพ เปรียบเทียบความละเอียด 360p ถึง 4K เสียงในตัว ความยาว 3–15 วินาที และเครดิต",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "สร้างฉากใหม่จากข้อความหรือภาพเริ่มต้น",
    heroSubtitle: "สร้างวิดีโอ AI สั้นพร้อมเสียงในตัว เลือกความละเอียด 360p ถึง 4K ความยาว 3–15 วินาที และเพิ่มเฟรมจบได้ตามต้องการ",
    ctaText: "สร้างจากข้อความ",
    ctaImage: "ทำให้ภาพเคลื่อนไหว",
    featureCards: [
      ["ข้อความหรือรูปภาพ", "เริ่มจากการเขียนฉาก หรืออัปโหลดภาพเริ่มต้นแล้วอธิบายการเคลื่อนไหว"],
      ["เฟรมสุดท้ายแบบเลือกได้", "เพิ่มภาพจบเพื่อกำหนดองค์ประกอบตอนท้าย คลิปที่มีเฟรมจบจำกัดไม่เกิน 10 วินาที"],
      ["เสียงในตัว", "มีเสียงมาให้พร้อม อธิบายบทพูด เอฟเฟกต์ หรือบรรยากาศในพรอมต์ได้เลย"]
    ],
    creditsTitle: "การตั้งค่าและเครดิตโดยประมาณ",
    creditsDescription: "ตัวเลขนี้ประมาณการสำหรับคลิป 8 วินาที ทั้งข้อความเป็นวิดีโอและภาพเป็นวิดีโอคิดเครดิตตามความละเอียดเท่ากัน ไม่มีค่าเสียงเพิ่ม",
    tableResolution: "ความละเอียด",
    tableDuration: "ความยาว",
    tableCredits: "เครดิตโดยประมาณ",
    durationEightSeconds: "8 วินาที",
    reviewedNote: "ตัวเลขที่แสดงข้างปุ่มสร้างใน Studio คืออัตราล่าสุด",
    compareCreditPacks: "เปรียบเทียบแพ็กเกจเครดิต",
    workflowTitle: "เลือกเวิร์กโฟลว์ให้เหมาะกับไฟล์ของคุณ",
    t2vCardTitle: "จุดเริ่มต้น: ข้อความเป็นวิดีโอ",
    t2vCta: "เปิดพรอมต์นี้",
    i2vCardTitle: "จุดเริ่มต้น: ภาพเป็นวิดีโอ",
    i2vCardBody: "ใช้ภาพที่คมชัดและอธิบายการเคลื่อนไหวแบบเรียบง่าย สำหรับภาพสินค้าให้เริ่มจากกล้องเคลื่อนช้าๆ และตรวจสอบฉลาก ใบหน้า และตัวอักษรเล็กๆ",
    i2vCta: "ดูตัวอย่างวิดีโอพร้อมแหล่งที่มา",
    faqTitle: "คำถามเกี่ยวกับ Gemini Omni",
    keyFaqs: [
      ["Gemini Omni 1.2 Flash คืออะไร?", "โมเดลมัลติโมดอลจาก Google สำหรับสร้างวิดีโอพร้อมเสียงในตัวได้นานถึง 15 วินาที ความละเอียด 360p ถึง 4K"],
      ["DreamFace ใช้เวอร์ชันไหน?", "ใช้งานเอนด์พอยต์ Gemini Omni Flash 1.2 สำหรับข้อความเป็นวิดีโอและภาพเป็นวิดีโอ"],
      ["สร้างจากรูปถ่ายได้ไหม?", "ได้ เลือกภาพเป็นวิดีโอ อัปโหลดภาพเริ่มต้น อธิบายการเคลื่อนไหว และเพิ่มภาพจบได้"],
      ["วิดีโอยาวได้สูงสุดกี่วินาที?", "3–15 วินาที หรือสูงสุด 10 วินาทีเมื่อใส่ภาพจบ ค่าเริ่มต้นคือ 8 วินาที"],
      ["มีความละเอียดและสัดส่วนใดบ้าง?", "360p, 720p, 1080p หรือ 4K ในสัดส่วน 16:9 หรือ 9:16 ค่าเริ่มต้น 720p"],
      ["มีเสียงให้ด้วยหรือไม่?", "มีเสียงในตัวให้พร้อมในเวิร์กโฟลว์นี้"]
    ]
  },
  nl: {
    pageTitle: "Gemini Omni Flash 1.2 AI-videogenerator | DreamFace",
    pageDescription: "Maak Gemini Omni Flash 1.2 video's vanuit tekst of beeld. Vergelijk 360p tot 4K, native audio, 3–15 seconden en actuele credits.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Maak een nieuwe scène vanuit woorden of een startbeeld.",
    heroSubtitle: "Genereer korte AI-video's met native audio. Kies 360p tot 4K, een duur van 3–15 seconden en optioneel een eindframe.",
    ctaText: "Maak van tekst",
    ctaImage: "Animeer een afbeelding",
    featureCards: [
      ["Tekst of afbeelding", "Start met een geschreven scène of upload een startframe en beschrijf de beweging."],
      ["Optioneel eindframe", "Voeg een eindbeeld toe voor de slotcompositie. Clips met eindframe zijn maximaal 10 seconden."],
      ["Native audio", "Audio is inbegrepen. Beschrijf spraak, geluidseffecten of sfeer direct in de prompt."]
    ],
    creditsTitle: "Instellingen en geschatte credits",
    creditsDescription: "Schattingen voor een clip van 8 seconden. Tekst-naar-video en beeld-naar-video gebruiken dezelfde resolutieberekening zonder extra kosten voor audio.",
    tableResolution: "Resolutie",
    tableDuration: "Duur",
    tableCredits: "Geschatte credits",
    durationEightSeconds: "8 seconden",
    reviewedNote: "De indicatie naast Genereren in Studio is altijd actueel.",
    compareCreditPacks: "Vergelijk creditpakketten",
    workflowTitle: "Kies de workflow die past bij je invoer",
    t2vCardTitle: "Startpunt tekst-naar-video",
    t2vCta: "Open deze prompt",
    i2vCardTitle: "Startpunt beeld-naar-video",
    i2vCardBody: "Gebruik een scherpe foto en beschrijf een eenvoudige beweging. Begin bij producten met een rustige camerabeweging en controleer labels, gezichten en fijne tekst.",
    i2vCta: "Bekijk voorbeelden met bron",
    faqTitle: "Vragen over Gemini Omni",
    keyFaqs: [
      ["Wat is Gemini Omni 1.2 Flash?", "Googles multimodale videomodel voor clips met native audio tot 15 seconden in 360p tot 4K. DreamFace biedt tekst-naar-video en beeld-naar-video."],
      ["Welke versie gebruikt DreamFace?", "Studio gebruikt de Gemini Omni Flash 1.2 endpoints voor tekst-naar-video en beeld-naar-video."],
      ["Kan ik vanuit een foto genereren?", "Ja. Kies Beeld naar Video, upload een startfoto, beschrijf de beweging en voeg optioneel een eindbeeld toe."],
      ["Hoe lang kan de video zijn?", "3–15 seconden; met eindframe maximaal 10 seconden. Standaard is 8 seconden."],
      ["Welke resoluties en formaten zijn er?", "360p, 720p, 1080p of 4K in 16:9 of 9:16. Standaard is 720p."],
      ["Is audio inbegrepen?", "Ja, native audio is standaard inbegrepen."]
    ]
  },
  he: {
    pageTitle: "מחולל הווידאו AI Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "צרו סרטוני Gemini Omni Flash 1.2 מטקסט או מתמונה. השוו 360p עד 4K, שמע מובנה, אורך 3–15 שניות והערכת קרדיטים.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "צרו סצנה חדשה ממילים או מתמונת פתיחה.",
    heroSubtitle: "צרו סרטוני AI קצרים עם שמע מובנה. בחרו 360p עד 4K, משך של 3–15 שניות ופריים סיום אופציונלי להנחיית סוף האנימציה.",
    ctaText: "צרו מטקסט",
    ctaImage: "הנפישו תמונה",
    featureCards: [
      ["טקסט או תמונה", "התחילו מתיאור כתוב או העלו תמונת פתיחה ותארו את התנועה."],
      ["פריים סיום אופציונלי", "הוסיפו תמונת סיום להנחיית הקומפוזיציה האחרונה. קליפים עם תמונת סיום מוגבלים ל-10 שניות."],
      ["שמע מובנה", "השמע כלול. תארו דיבור, אפקטים קוליים או אווירה ישירות בפרומפט."]
    ],
    creditsTitle: "הגדרות והערכת קרדיטים",
    creditsDescription: "ההערכות הן עבור קליפ של 8 שניות. טקסט לווידאו ותמונה לווידאו משתמשים באותו חישוב לפי רזולוציה ללא תשלום נוסף לשמע.",
    tableResolution: "רזולוציה",
    tableDuration: "משך",
    tableCredits: "קרדיטים משוערים",
    durationEightSeconds: "8 שניות",
    reviewedNote: "ההצעה ליד כפתור היצירה ב-Studio היא העדכנית ביותר.",
    compareCreditPacks: "השוו חבילות קרדיטים",
    workflowTitle: "בחרו את תהליך העבודה המתאים",
    t2vCardTitle: "נקודת פתיחה: טקסט לווידאו",
    t2vCta: "פתחו את הפרומפט",
    i2vCardTitle: "נקודת פתיחה: תמונה לווידאו",
    i2vCardBody: "השתמשו בתמונה ברורה ותארו תנועה פשוטה. לתמונת מוצר התחילו בתנועת מצלמה איטית ובדקו תוויות, פנים וטקסט קטן.",
    i2vCta: "גלו דוגמאות וידאו עם מקורות",
    faqTitle: "שאלות על Gemini Omni",
    keyFaqs: [
      ["מה זה Gemini Omni 1.2 Flash?", "מודל הווידאו הרב-מודאלי של Google ליצירת סרטונים עם שמע מובנה עד 15 שניות ב-360p עד 4K."],
      ["באיזו גרסה DreamFace משתמש?", "סביבת העבודה משתמשת ב-Gemini Omni Flash 1.2 עבור טקסט לווידאו ותמונה לווידאו."],
      ["אפשר ליצור מתמונה?", "כן. בחרו תמונה לווידאו, העלו תמונת פתיחה ותארו את התנועה, עם אפשרות לתמונת סיום."],
      ["מה האורך המרבי?", "3–15 שניות; עם תמונת סיום עד 10 שניות. ברירת המחדל היא 8 שניות."],
      ["אילו רזולוציות ופורמטים זמינים?", "360p, 720p, 1080p או 4K ביחס 16:9 או 9:16. ברירת המחדל 720p."],
      ["האם השמע כלול?", "כן, שמע מובנה כלול אוטומטית בתהליך זה."]
    ]
  },
  ko: {
    pageTitle: "Gemini Omni Flash 1.2 AI 영상 생성기 | DreamFace",
    pageDescription: "텍스트나 이미지로 Gemini Omni Flash 1.2 영상을 생성하세요. 360p~4K 해상도, 네이티브 오디오, 3~15초 길이와 예상 크레딧을 비교할 수 있습니다.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "글이나 시작 이미지로 새로운 장면을 만드세요.",
    heroSubtitle: "네이티브 오디오가 포함된 짧은 AI 영상을 생성하세요. 360p~4K, 3~15초 길이를 선택하고 필요하면 종료 프레임으로 결말을 안내할 수 있습니다.",
    ctaText: "텍스트로 만들기",
    ctaImage: "이미지 애니메이션",
    featureCards: [
      ["텍스트 또는 이미지", "장면을 글로 적거나 시작 이미지를 올려 움직임을 설명하세요."],
      ["선택형 종료 프레임", "종료 이미지를 추가해 마지막 구도를 지정하세요. 종료 프레임 사용 시 최대 10초입니다."],
      ["네이티브 오디오", "오디오가 기본 포함됩니다. 대사, 효과음, 분위기를 프롬프트에 적어 보세요."]
    ],
    creditsTitle: "설정 및 예상 크레딧",
    creditsDescription: "8초 클립 기준 예상치입니다. 텍스트-투-비디오와 이미지-투-비디오는 동일한 해상도 기준이 적용되며 오디오 추가 요금은 없습니다.",
    tableResolution: "해상도",
    tableDuration: "길이",
    tableCredits: "예상 크레딧",
    durationEightSeconds: "8초",
    reviewedNote: "Studio의 생성 버튼 옆 견적이 최신 기준입니다.",
    compareCreditPacks: "크레딧 팩 비교하기",
    workflowTitle: "입력에 맞는 워크플로를 선택하세요",
    t2vCardTitle: "텍스트-투-비디오 시작점",
    t2vCta: "이 프롬프트 열기",
    i2vCardTitle: "이미지-투-비디오 시작점",
    i2vCardBody: "선명한 사진을 쓰고 단순한 움직임을 설명하세요. 제품 사진은 느린 카메라 이동으로 중앙을 유지하고 라벨, 얼굴, 작은 글자를 확인하세요.",
    i2vCta: "출처가 표시된 영상 예시 보기",
    faqTitle: "Gemini Omni 자주 묻는 질문",
    keyFaqs: [
      ["Gemini Omni 1.2 Flash란?", "Google의 멀티모달 영상 모델로 360p~4K, 최대 15초의 네이티브 오디오 영상을 생성합니다. DreamFace는 텍스트/이미지 기반 생성을 지원합니다."],
      ["DreamFace는 어떤 버전을 쓰나요?", "Studio에서 Gemini Omni Flash 1.2 텍스트-투-비디오 및 이미지-투-비디오 엔드포인트를 사용합니다."],
      ["사진으로 만들 수 있나요?", "네. 이미지-투-비디오에서 시작 이미지를 올리고 움직임을 입력하면 되며 종료 이미지도 추가할 수 있습니다."],
      ["영상 길이는 최대 몇 초인가요?", "3~15초이며 종료 이미지 지정 시 최대 10초입니다. 기본값은 8초입니다."],
      ["지원 해상도와 비율은?", "360p, 720p, 1080p, 4K와 16:9 또는 9:16 비율을 지원합니다(기본 720p)."],
      ["오디오가 포함되나요?", "네, 네이티브 오디오가 기본으로 함께 생성됩니다."]
    ]
  },
  es: {
    pageTitle: "Generador de Video IA Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Crea videos con Gemini Omni Flash 1.2 desde texto o imagen. Compara 360p a 4K, audio nativo, duración de 3–15 s y créditos estimados.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Crea una nueva escena a partir de palabras o una imagen inicial.",
    heroSubtitle: "Genera videos cortos de IA con audio nativo. Elige de 360p a 4K, duración de 3–15 segundos y un fotograma final opcional para guiar el cierre.",
    ctaText: "Crear desde texto",
    ctaImage: "Animar una imagen",
    featureCards: [
      ["Texto o imagen", "Empieza con una escena escrita o sube un fotograma inicial y describe el movimiento."],
      ["Fotograma final opcional", "Añade una imagen final para guiar la composición. Los clips con imagen final tienen un límite de 10 segundos."],
      ["Audio nativo", "El audio está incluido. Describe diálogos, efectos o ambiente en el prompt."]
    ],
    creditsTitle: "Ajustes y créditos estimados",
    creditsDescription: "Estimaciones para un clip de 8 segundos. Texto a video e imagen a video usan el mismo cálculo por resolución sin cargo extra por audio.",
    tableResolution: "Resolución",
    tableDuration: "Duración",
    tableCredits: "Créditos estimados",
    durationEightSeconds: "8 segundos",
    reviewedNote: "La cifra junto a Generar en Studio es la vigente.",
    compareCreditPacks: "Comparar paquetes de créditos",
    workflowTitle: "Elige el flujo adecuado para tu material",
    t2vCardTitle: "Punto de partida: texto a video",
    t2vCta: "Abrir este prompt",
    i2vCardTitle: "Punto de partida: imagen a video",
    i2vCardBody: "Usa una foto nítida y describe un movimiento sencillo. Para productos, empieza con cámara lenta manteniendo el centro y revisa etiquetas, rostros y texto pequeño.",
    i2vCta: "Explorar ejemplos con fuente",
    faqTitle: "Preguntas sobre Gemini Omni",
    keyFaqs: [
      ["¿Qué es Gemini Omni 1.2 Flash?", "Es el modelo multimodal de Google para crear videos con audio nativo de hasta 15 segundos entre 360p y 4K. DreamFace ofrece sus flujos de texto e imagen a video."],
      ["¿Qué versión usa DreamFace?", "Studio utiliza los endpoints Gemini Omni Flash 1.2 de texto a video e imagen a video."],
      ["¿Puedo generar desde una foto?", "Sí. Elige Imagen a Video, sube una imagen inicial, describe el movimiento y añade una imagen final si deseas."],
      ["¿Cuánto puede durar el video?", "Entre 3 y 15 segundos; hasta 10 segundos si incluyes imagen final. Por defecto son 8 segundos."],
      ["¿Qué resoluciones y formatos hay?", "360p, 720p, 1080p o 4K en 16:9 o 9:16. La resolución por defecto es 720p."],
      ["¿Incluye audio?", "Sí, el audio nativo viene incluido automáticamente."]
    ]
  },
  it: {
    pageTitle: "Generatore Video IA Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "Crea video Gemini Omni Flash 1.2 da testo o immagine. Confronta 360p fino a 4K, audio nativo, durate 3–15 s e crediti stimati.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "Crea una nuova scena partendo da parole o da un'immagine iniziale.",
    heroSubtitle: "Genera brevi video IA con audio nativo. Scegli da 360p a 4K, durata 3–15 secondi e un fotogramma finale opzionale per guidare la chiusura.",
    ctaText: "Crea da testo",
    ctaImage: "Anima un'immagine",
    featureCards: [
      ["Testo o immagine", "Inizia da una scena scritta oppure carica un fotogramma iniziale e descrivi il movimento."],
      ["Fotogramma finale opzionale", "Aggiungi un'immagine finale per guidare la composizione. Le clip con immagine finale arrivano a 10 secondi."],
      ["Audio nativo", "L'audio è incluso. Descrivi dialoghi, effetti sonori o atmosfera nel prompt."]
    ],
    creditsTitle: "Impostazioni e crediti stimati",
    creditsDescription: "Stime per una clip da 8 secondi. Testo-video e immagine-video usano lo stesso calcolo per risoluzione senza costi extra per l'audio.",
    tableResolution: "Risoluzione",
    tableDuration: "Durata",
    tableCredits: "Crediti stimati",
    durationEightSeconds: "8 secondi",
    reviewedNote: "La stima accanto a Genera in Studio è sempre aggiornata.",
    compareCreditPacks: "Confronta i pacchetti di crediti",
    workflowTitle: "Scegli il flusso adatto al tuo input",
    t2vCardTitle: "Punto di partenza testo-video",
    t2vCta: "Apri questo prompt",
    i2vCardTitle: "Punto di partenza immagine-video",
    i2vCardBody: "Usa una foto nitida e descrivi un movimento semplice. Per i prodotti inizia con una camera lenta tenendoli al centro e controlla etichette, volti e testi fini.",
    i2vCta: "Esplora esempi con fonte",
    faqTitle: "Domande su Gemini Omni",
    keyFaqs: [
      ["Cos'è Gemini Omni 1.2 Flash?", "Il modello multimodale di Google per creare video con audio nativo fino a 15 secondi da 360p a 4K. DreamFace offre i flussi testo-video e immagine-video."],
      ["Quale versione usa DreamFace?", "Studio usa gli endpoint Gemini Omni Flash 1.2 testo-video e immagine-video."],
      ["Posso generare da una foto?", "Sì. Scegli Immagine-video, carica una foto iniziale, descrivi il movimento e aggiungi opzionalmente un'immagine finale."],
      ["Quanto può durare il video?", "3–15 secondi; massimo 10 secondi con immagine finale. Predefinito: 8 secondi."],
      ["Quali risoluzioni e formati sono disponibili?", "360p, 720p, 1080p o 4K in 16:9 o 9:16. Predefinita: 720p."],
      ["L'audio è incluso?", "Sì, l'audio nativo è incluso automaticamente."]
    ]
  },
  ar: {
    pageTitle: "مولّد الفيديو بالذكاء الاصطناعي Gemini Omni Flash 1.2 | DreamFace",
    pageDescription: "أنشئ فيديوهات Gemini Omni Flash 1.2 من النص أو الصورة. قارن الدقة من 360p إلى 4K والصوت الأصلي ومدة 3–15 ثانية وتقدير الرصيد.",
    heroEyebrow: "Gemini Omni Flash 1.2",
    heroTitle: "أنشئ مشهداً جديداً من الكلمات أو من صورة بداية.",
    heroSubtitle: "ولّد فيديوهات قصيرة بالذكاء الاصطناعي مع صوت أصلي. اختر من 360p إلى 4K ومدة 3–15 ثانية مع خيار إضافة إطار نهاية لتوجيه ختام الحركة.",
    ctaText: "أنشئ من النص",
    ctaImage: "حرّك صورة",
    featureCards: [
      ["نص أو صورة", "ابدأ بمشهد مكتوب أو ارفع صورة بداية واشرح الحركة المطلوبة."],
      ["إطار نهاية اختياري", "أضف صورة نهاية لتوجيه التكوين الختامي. الحد الأقصى مع صورة النهاية هو 10 ثوانٍ."],
      ["صوت أصلي مدمج", "الصوت مضمّن تلقائياً. صف الكلام أو المؤثرات الصوتية أو الأجواء داخل الوصف."]
    ],
    creditsTitle: "الإعدادات وتقدير الرصيد",
    creditsDescription: "التقديرات لمقطع مدته 8 ثوانٍ. يعتمد النص إلى فيديو والصورة إلى فيديو على نفس حساب الدقة دون رسوم إضافية للصوت.",
    tableResolution: "الدقة",
    tableDuration: "المدة",
    tableCredits: "الرصيد التقديري",
    durationEightSeconds: "8 ثوانٍ",
    reviewedNote: "السعر الظاهر بجانب زر التوليد في Studio هو الأحدث دائماً.",
    compareCreditPacks: "قارن باقات الرصيد",
    workflowTitle: "اختر سير العمل المناسب لمحتواك",
    t2vCardTitle: "نقطة بداية: النص إلى فيديو",
    t2vCta: "افتح هذا الوصف",
    i2vCardTitle: "نقطة بداية: الصورة إلى فيديو",
    i2vCardBody: "استخدم صورة واضحة وصف حركة بسيطة. للمنتجات ابدأ بحركة كاميرا بطيئة مع إبقاء المنتج في المنتصف ومراجعة الملصقات والوجوه والنصوص الدقيقة.",
    i2vCta: "استكشف أمثلة الفيديو الموثقة",
    faqTitle: "أسئلة حول Gemini Omni",
    keyFaqs: [
      ["ما هو Gemini Omni 1.2 Flash؟", "نموذج متعدد الوسائط من Google لإنشاء فيديوهات بصوت أصلي حتى 15 ثانية وبدقة 360p إلى 4K."],
      ["أي إصدار يستخدمه DreamFace؟", "يستخدم Studio نقاط نهاية Gemini Omni Flash 1.2 للنص إلى فيديو والصورة إلى فيديو."],
      ["هل يمكنني التوليد من صورة؟", "نعم، اختر الصورة إلى فيديو وارفع صورة البداية وصف الحركة مع خيار إضافة صورة نهاية."],
      ["ما أقصى مدة للفيديو؟", "من 3 إلى 15 ثانية، وبحد أقصى 10 ثوانٍ عند إضافة صورة نهاية. الافتراضي 8 ثوانٍ."],
      ["ما الدقات والنسب المتاحة؟", "360p و720p و1080p و4K بنسبتي 16:9 أو 9:16، والدقة الافتراضية 720p."],
      ["هل الصوت مضمّن؟", "نعم، الصوت الأصلي مدمج تلقائياً في هذا المسار."]
    ]
  }
};

export function getGeminiOmniCopy(rawLocale?: string | null): { locale: Locale; copy: GeminiOmniCopy } {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  if (locale === "en") return { locale, copy: EN };
  const t = TRANSLATIONS[locale];
  if (!t) return { locale, copy: EN };
  return { locale, copy: { ...EN, ...t } };
}
