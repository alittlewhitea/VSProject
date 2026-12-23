export type MuseVideo2FaqItem = readonly [question: string, answer: string];

export function buildMuseFaqSetA(
  entryCredits4s: number
): Record<"en" | "zh-CN" | "zh-TW" | "ja" | "ko" | "es" | "fr" | "de", readonly MuseVideo2FaqItem[]> {
  return {
    en: [
      [
        "What is Muse Video 2?",
        "Muse Video 2 is a video generation model from Meta that renders clips with synchronized audio. It is suited for short-form video, ads, and storyboards: it generates from text, reference images, and reference audio, and can edit or extend existing clips. Up to 20 reference images keep characters and subjects consistent across shots."
      ],
      [
        "How much does Muse Video 2 cost?",
        `Muse Video 2’s list rate is $0.08/second for Video Output (720p) and $0.08/second for Video Input, with a 50% OFF promotion ($0.04/second) running through January 1, 2027 UTC. On DreamFace, the default 720p 4-second clip is priced at cost (${entryCredits4s} credits right now; 48 credits list) with no subscription required.`
      ],
      [
        "What resolutions, clip lengths, and aspect ratios does Muse Video 2 support?",
        "Muse Video 2 generates video at 720p, supports 4–30 second clips, covers the 16:9, 9:16, 1:1, 4:3, 3:4, and 21:9 aspect ratios, and produces a matching audio track."
      ],
      [
        "What inputs and outputs does Muse Video 2 support?",
        "Muse Video 2 accepts text, images, video, and audio as input and returns video. Inside DreamFace Studio, the three live fal.ai workflows cover Text to Video, Image to Video (first frame), and Reference to Video with up to 20 reference images and up to 5 reference audio clips."
      ],
      [
        "Which providers serve Muse Video 2?",
        "Muse Video 2 is developed by Meta and is served by 1 provider on OpenRouter: Meta. It is also hosted on fal.ai via the meta/muse-video-2/* endpoints and ready to use without coding inside DreamFace Studio."
      ],
      [
        "When was Muse Video 2 released?",
        "Muse Video 2 was released on December 16, 2026 alongside Meta’s Muse Image 2 announcement."
      ],
      [
        "How do I reference images and voices in Muse Video 2 Reference to Video?",
        "Upload up to 20 reference images (characters, products, places, or first frames) and up to 5 voice or music clips (the first 30 seconds of each audio clip are used). Cite them directly in your prompt as @Image1, @Image2, ... and @Audio1, @Audio2, ... and wrap spoken lines in quotes with the speaker."
      ],
      [
        "What are the official fal.ai endpoints for Muse Video 2?",
        "DreamFace connects directly to meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video, and meta/muse-video-2/reference-to-video on fal.ai."
      ],
      [
        "How does Muse Video 2 compare with HappyWan on DreamFace?",
        "Muse Video 2 excels at Meta’s synchronized acting/dialogue, film emulation, and 20-image + 5-audio storyboard consistency at 720p (4–30s). HappyWan stretches up to 45s in a single pass with up to 70 multimodal assets (including video clips), 480p/720p/1080p options, and 50% OFF through Jan 14, 2027. Both are live side by side in DreamFace Studio."
      ],
      [
        "Can I use Muse Video 2 without coding or an API key?",
        "Yes. Open DreamFace Studio in your browser, select Meta Muse Video 2 in Text to Video, Image to Video, or Reference Video, upload your images or audio visually, and generate immediately with automatic credit refunds if any job fails."
      ]
    ],
    "zh-CN": [
      [
        "什么是 Muse Video 2？",
        "Muse Video 2 是 Meta 推出的原生音画同步视频生成模型，非常适用于短视频、品牌广告与分镜制作。它支持基于文字、参考图片与参考音频生成视频，也具备编辑与续写能力，并可通过最多 20 张参考图跨镜头保持人物与主体高度一致。"
      ],
      [
        "Muse Video 2 的价格是多少？",
        `Muse Video 2 官方基准定价为视频输出（720p）$0.08/秒、视频输入 $0.08/秒；2027 年 1 月 1 日 UTC 前 fal.ai 提供限时 5 折（$0.04/秒）。在 DreamFace 工作台，默认最低档 720p 4 秒按成本价让利（当前 5 折仅需 ${entryCredits4s} 积分，原价 48 积分，免订阅按次计费）。`
      ],
      [
        "Muse Video 2 支持哪些分辨率、时长与画幅比例？",
        "Muse Video 2 输出 720p 分辨率视频，支持 4–30 秒连续时长，覆盖 16:9、9:16、1:1、4:3、3:4 与 21:9 六种画幅比例，并原生生成与画面匹配的同步音轨。"
      ],
      [
        "Muse Video 2 支持哪些输入与输出？",
        "Muse Video 2 支持文本、图片、视频与音频作为输入，输出带同步音轨的视频。在 DreamFace Studio 中已完整接入 fal.ai 三大工作流：文生视频、图生视频（首帧驱动）以及参考生视频（最多 20 张参考图 + 5 条参考音频）。"
      ],
      [
        "有哪些服务商提供 Muse Video 2？",
        "Muse Video 2 由 Meta 研发，在 OpenRouter 上由 1 家服务商提供：Meta。同时已通过 fal.ai 官方接口（meta/muse-video-2/*）托管上线，并可在 DreamFace Studio 浏览器工作台免代码直接使用。"
      ],
      [
        "Muse Video 2 是什么时候发布的？",
        "Muse Video 2 于 2026 年 12 月 16 日随 Meta 研究团队的 Muse Video 2 & Image 2 博客正式发布。"
      ],
      [
        "如何在参考生视频中引用图片和音频素材？",
        "最多可上传 20 张参考图（角色、商品、场景或首帧）和 5 段人声/音乐音频（每段自动取前 30 秒），在提示词中直接写 @Image1、@Image2 与 @Audio1 等标签，并用双引号标明角色台词即可。"
      ],
      [
        "Muse Video 2 在 fal.ai 的官方接口 ID 是什么？",
        "DreamFace 直连 fal.ai 的三个官方端点：meta/muse-video-2/text-to-video、meta/muse-video-2/image-to-video 以及 meta/muse-video-2/reference-to-video。"
      ],
      [
        "Muse Video 2 和 HappyWan 应该怎么选？",
        "Muse Video 2 擅长 720p 原生对白表演、16mm 胶片与定格风格、以及 20 图 + 5 音频的广告分镜一致性（4–30 秒）；HappyWan 支持最长 45 秒单次直出、70 组全模态参考与 480p–1080p，且 2027 年 1 月 14 日前享 5 折。两者在 DreamFace 工作台均可一键切换对比。"
      ],
      [
        "不会写代码或没有 API Key 能用 Muse Video 2 吗？",
        "完全可以。直接打开 DreamFace Studio 选中 Meta Muse Video 2，拖放上传图片或音频即可生成，免订阅、积分永不过期，生成失败自动全额退回。"
      ]
    ],
    "zh-TW": [
      [
        "什麼是 Muse Video 2？",
        "Muse Video 2 是 Meta 推出的原生影音同步影片生成模型，特別適合短影音、商業廣告與分鏡製作。它能從文字、參考圖片與參考音訊生成影片，並透過最多 20 張參考圖跨鏡頭維持角色與主體一致。"
      ],
      [
        "Muse Video 2 的費用是多少？",
        `Muse Video 2 官方基準定價為 720p 影片輸出 $0.08/秒、影片輸入 $0.08/秒；2027 年 1 月 1 日 UTC 前享限時 5 折（$0.04/秒）。在 DreamFace 工作台，預設最低檔 720p 4 秒以成本價回饋（目前 5 折僅需 ${entryCredits4s} 點數，原價 48 點數，免訂閱按次計費）。`
      ],
      [
        "Muse Video 2 支援哪些解析度、長度與畫幅比例？",
        "Muse Video 2 輸出 720p 解析度，支援 4–30 秒連續長度，涵蓋 16:9、9:16、1:1、4:3、3:4 與 21:9 六種畫幅，並原生生成匹配音軌。"
      ],
      [
        "Muse Video 2 支援哪些輸入與輸出？",
        "Muse Video 2 接受文字、圖片、影片與音訊輸入並輸出影片。在 DreamFace Studio 已接入文生影片、圖生影片與參考生影片（最多 20 張圖 + 5 條音訊）。"
      ],
      [
        "哪些服務商提供 Muse Video 2？",
        "由 Meta 開發，在 OpenRouter 上由 1 家供應商提供：Meta；同時上架 fal.ai（meta/muse-video-2/*）並可在 DreamFace Studio 直接免程式碼使用。"
      ],
      [
        "Muse Video 2 什麼時候發布？",
        "Muse Video 2 於 2026 年 12 月 16 日隨 Meta 官方研究部落格正式發布。"
      ],
      [
        "如何在參考生影片中標註圖片與音訊？",
        "上傳最多 20 張參考圖與 5 條音訊（每條取前 30 秒），在提示詞中使用 @Image1、@Image2 與 @Audio1 標註，並用引號寫出角色台詞即可。"
      ],
      [
        "Muse Video 2 在 fal.ai 的官方端點 ID 是什麼？",
        "包含 meta/muse-video-2/text-to-video、meta/muse-video-2/image-to-video 與 meta/muse-video-2/reference-to-video 三大端點。"
      ],
      [
        "Muse Video 2 與 HappyWan 該怎麼選？",
        "Muse Video 2 強項在於 Meta 的同步表演對白、膠片風格與 20 圖 + 5 音訊分鏡一致（4–30 秒 720p）；HappyWan 支援單次 45 秒、70 組全模態參考與 480p–1080p，且至 2027 年 1 月 14 日享 5 折。兩者在 DreamFace 皆可自由切換。"
      ],
      [
        "不會寫程式也能使用 Muse Video 2 嗎？",
        "可以。開啟瀏覽器進入 DreamFace Studio 選擇 Meta Muse Video 2 即可視覺化上傳素材並生成，失敗自動退點。"
      ]
    ],
    ja: [
      [
        "Muse Video 2 とは何ですか？",
        "Muse Video 2 は Meta が開発した音声同期対応の動画生成モデルです。ショート動画、広告、ストーリーボードに最適で、テキスト・参照画像・参照音声から動画を生成でき、最大20枚の参照画像でキャラクターや被写体の一貫性を保てます。"
      ],
      [
        "Muse Video 2 の料金はいくらですか？",
        `Muse Video 2 の基準価格は動画出力（720p）$0.08/秒、動画入力 $0.08/秒です。DreamFace では標準の 720p・4秒を原価水準の ${entryCredits4s} クレジットからサブスク不要で利用できます。`
      ],
      [
        "対応する解像度・長さ・アスペクト比は？",
        "解像度は 720p、長さは 4〜30 秒、アスペクト比は 16:9・9:16・1:1・4:3・3:4・21:9 に対応し、映像に同期した音声トラックも同時生成します。"
      ],
      [
        "対応する入力と出力は何ですか？",
        "テキスト、画像、動画、音声を入力として受け取り、音声付き動画を出力します。DreamFace Studio では T2V、I2V、最大20画像＋5音声の R2V に対応しています。"
      ],
      [
        "Muse Video 2 を提供しているプロバイダーは？",
        "OpenRouter では Meta の 1 プロバイダーが提供しており、fal.ai（meta/muse-video-2/*）および DreamFace Studio でも利用可能です。"
      ],
      [
        "Muse Video 2 はいつリリースされましたか？",
        "2026年12月16日に Meta Research より正式リリースされました。"
      ],
      [
        "リファレンス動画で画像・音声をどう指定しますか？",
        "最大20枚の画像と最大5件の音声（各先頭30秒）をアップロードし、プロンプト内で @Image1・@Image2・@Audio1 のように参照してセリフを引用符で囲みます。"
      ],
      [
        "fal.ai の公式エンドポイントは？",
        "meta/muse-video-2/text-to-video、meta/muse-video-2/image-to-video、meta/muse-video-2/reference-to-video の 3 つです。"
      ],
      [
        "HappyWan との違いは何ですか？",
        "Muse Video 2 は Meta による自然な演技・対話同期と20画像＋5音声のコンテ一貫性（720p・4〜30秒）が強みです。HappyWan は最大45秒・70素材・最大1080pに対応し、2027年1月14日まで50% OFF です。"
      ],
      [
        "コード不要で Muse Video 2 を使えますか？",
        "はい。DreamFace Studio をブラウザで開き Meta Muse Video 2 を選択するだけで、API キー不要・失敗時自動返金で利用できます。"
      ]
    ],
    ko: [
      [
        "Muse Video 2란 무엇인가요?",
        "Muse Video 2는 Meta가 개발한 오디오 동기화 AI 영상 생성 모델입니다. 숏폼, 광고, 스토리보드에 적합하며 텍스트·참조 이미지·참조 오디오로 영상을 생성하고 최대 20장의 참조 이미지로 캐릭터와 피사체의 일관성을 유지합니다."
      ],
      [
        "Muse Video 2 비용은 얼마인가요?",
        `Muse Video 2는 720p 영상 출력 초당 $0.08, 영상 입력 초당 $0.08입니다. DreamFace에서는 기본 720p 4초 클립을 원가 수준인 ${entryCredits4s}크레딧으로 구독 없이 이용할 수 있습니다.`
      ],
      [
        "지원 해상도, 길이, 화면 비율은 어떻게 되나요?",
        "720p 해상도, 4~30초 길이, 16:9·9:16·1:1·4:3·3:4·21:9 화면 비율을 지원하며 화면에 맞는 오디오 트랙을 함께 생성합니다."
      ],
      [
        "어떤 입력과 출력을 지원하나요?",
        "텍스트, 이미지, 영상, 오디오를 입력으로 받아 영상을 출력합니다. DreamFace Studio에서는 T2V, I2V, 최대 20개 이미지 + 5개 오디오 R2V를 지원합니다."
      ],
      [
        "Muse Video 2를 제공하는 공급자는 어디인가요?",
        "OpenRouter에서는 Meta 1곳에서 제공하며, fal.ai(meta/muse-video-2/*)와 DreamFace Studio에서도 바로 사용할 수 있습니다."
      ],
      [
        "Muse Video 2는 언제 출시되었나요?",
        "2026년 12월 16일에 Meta Research에서 공식 출시했습니다."
      ],
      [
        "레퍼런스 모드에서 이미지와 오디오는 어떻게 지정하나요?",
        "최대 20장의 이미지와 최대 5개의 오디오(각 첫 30초 사용)를 업로드한 뒤 프롬프트에 @Image1, @Image2, @Audio1로 지정하고 대사를 따옴표로 작성합니다."
      ],
      [
        "공식 fal.ai 엔드포인트는 무엇인가요?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video, meta/muse-video-2/reference-to-video입니다."
      ],
      [
        "HappyWan과 어떻게 다른가요?",
        "Muse Video 2는 720p 4~30초의 자연스러운 대사·연기 동기화와 20개 이미지+5개 오디오 일관성에 강하고, HappyWan은 최대 45초·70개 레퍼런스·1080p 및 2027년 1월 14일까지 50% 할인이 강점입니다."
      ],
      [
        "코딩 없이 Muse Video 2를 쓸 수 있나요?",
        "네. DreamFace Studio에서 Meta Muse Video 2를 선택해 이미지나 오디오를 올리고 클릭 한 번으로 생성할 수 있습니다."
      ]
    ],
    es: [
      [
        "¿Qué es Muse Video 2?",
        "Muse Video 2 es un modelo de generación de video de Meta que produce clips con audio sincronizado. Es ideal para videos cortos, anuncios y storyboards: genera desde texto, imágenes y audio de referencia, y admite hasta 20 imágenes para mantener la consistencia de personajes y objetos."
      ],
      [
        "¿Cuánto cuesta Muse Video 2?",
        `Muse Video 2 cuesta $0.08/segundo en salida de video (720p) y $0.08/segundo en entrada de video. En DreamFace el nivel base de 720p y 4 segundos cuesta ${entryCredits4s} créditos (precio de costo, sin suscripción).`
      ],
      [
        "¿Qué resoluciones, duraciones y relaciones de aspecto admite?",
        "Genera video en 720p, clips de 4 a 30 segundos, relaciones de aspecto 16:9, 9:16, 1:1, 4:3, 3:4 y 21:9, y una pista de audio sincronizada."
      ],
      [
        "¿Qué entradas y salidas admite Muse Video 2?",
        "Acepta texto, imágenes, video y audio como entrada y devuelve video. En DreamFace Studio incluye Text to Video, Image to Video y Reference to Video (hasta 20 imágenes y 5 audios)."
      ],
      [
        "¿Qué proveedores ofrecen Muse Video 2?",
        "En OpenRouter lo ofrece 1 proveedor: Meta. También está alojado en fal.ai (meta/muse-video-2/*) y disponible directamente en DreamFace Studio."
      ],
      [
        "¿Cuándo se lanzó Muse Video 2?",
        "Muse Video 2 se lanzó el 16 de diciembre de 2026."
      ],
      [
        "¿Cómo referenciar imágenes y audios en el prompt?",
        "Sube hasta 20 imágenes y 5 clips de audio (primeros 30s de cada uno) y cítalos como @Image1, @Image2 y @Audio1 en el prompt, poniendo los diálogos entre comillas."
      ],
      [
        "¿Cuáles son los endpoints oficiales en fal.ai?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video y meta/muse-video-2/reference-to-video."
      ],
      [
        "¿En qué se diferencia Muse Video 2 de HappyWan?",
        "Muse Video 2 brilla en diálogos sincronizados, estética de cine y consistencia con 20 imágenes + 5 audios (720p, 4–30s). HappyWan llega a 45s, 70 referencias y 1080p con 50% OFF hasta el 14 de enero de 2027."
      ],
      [
        "¿Puedo usar Muse Video 2 sin programar?",
        "Sí. Abre DreamFace Studio en tu navegador, elige Meta Muse Video 2, sube tus archivos y genera al instante con reembolso automático si falla."
      ]
    ],
    fr: [
      [
        "Qu’est-ce que Muse Video 2 ?",
        "Muse Video 2 est un modèle de génération vidéo de Meta avec audio synchronisé. Adapté aux formats courts, publicités et storyboards, il génère depuis du texte, des images et de l’audio de référence, avec jusqu’à 20 images pour garder personnages et sujets cohérents."
      ],
      [
        "Combien coûte Muse Video 2 ?",
        `Muse Video 2 coûte 0,08 $/seconde en sortie vidéo (720p) et 0,08 $/seconde en entrée vidéo. Sur DreamFace, le format par défaut 720p 4 secondes est proposé à prix coûtant (${entryCredits4s} crédits, sans abonnement).`
      ],
      [
        "Quelles résolutions, durées et formats d’image sont pris en charge ?",
        "Muse Video 2 génère en 720p, sur 4 à 30 secondes, aux ratios 16:9, 9:16, 1:1, 4:3, 3:4 et 21:9, avec piste audio synchronisée."
      ],
      [
        "Quelles entrées et sorties Muse Video 2 prend-il en charge ?",
        "Il accepte texte, images, vidéo et audio en entrée et retourne une vidéo. DreamFace Studio intègre Text to Video, Image to Video et Reference to Video (jusqu’à 20 images et 5 audios)."
      ],
      [
        "Quels fournisseurs proposent Muse Video 2 ?",
        "Sur OpenRouter, Muse Video 2 est fourni par 1 prestataire : Meta. Il est aussi hébergé sur fal.ai (meta/muse-video-2/*) et prêt à l’emploi dans DreamFace Studio."
      ],
      [
        "Quand Muse Video 2 est-il sorti ?",
        "Muse Video 2 est sorti le 16 décembre 2026."
      ],
      [
        "Comment référencer des images et de l’audio dans le prompt ?",
        "Importez jusqu’à 20 images et 5 extraits audio (30 premières secondes chacun), puis citez-les via @Image1, @Image2 et @Audio1 dans le prompt avec les dialogues entre guillemets."
      ],
      [
        "Quels sont les endpoints fal.ai officiels ?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video et meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 vs HappyWan sur DreamFace ?",
        "Muse Video 2 excelle en dialogues synchronisés, rendu pellicule et cohérence 20 images + 5 audios (720p, 4–30s). HappyWan monte jusqu’à 45s, 70 références et 1080p avec -50 % jusqu’au 14 janvier 2027."
      ],
      [
        "Puis-je utiliser Muse Video 2 sans coder ?",
        "Oui. Ouvrez DreamFace Studio dans votre navigateur, sélectionnez Meta Muse Video 2 et générez directement sans clé API."
      ]
    ],
    de: [
      [
        "Was ist Muse Video 2?",
        "Muse Video 2 ist ein Videogenerierungsmodell von Meta mit synchronisiertem Audio. Es eignet sich ideal für Kurzvideos, Werbung und Storyboards, generiert aus Text, Referenzbildern und Audio und hält Charaktere mit bis zu 20 Referenzbildern konsistent."
      ],
      [
        "Was kostet Muse Video 2?",
        `Muse Video 2 kostet $0.08/Sekunde für Video-Output (720p) und $0.08/Sekunde für Video-Input. In DreamFace ist der Standard-Clip (720p, 4s) zum Selbstkostenpreis (${entryCredits4s} Credits, ohne Abo) verfügbar.`
      ],
      [
        "Welche Auflösungen, Längen und Seitenverhältnisse werden unterstützt?",
        "720p Auflösung, 4–30 Sekunden Cliplänge, Seitenverhältnisse 16:9, 9:16, 1:1, 4:3, 3:4 und 21:9 inklusive passender Tonspur."
      ],
      [
        "Welche Ein- und Ausgaben unterstützt Muse Video 2?",
        "Muse Video 2 akzeptiert Text, Bilder, Video und Audio als Eingabe und liefert Video aus. DreamFace Studio bietet Text-to-Video, Image-to-Video und Reference-to-Video (bis zu 20 Bilder + 5 Audios)."
      ],
      [
        "Welche Anbieter stellen Muse Video 2 bereit?",
        "Auf OpenRouter wird Muse Video 2 von 1 Anbieter bereitgestellt: Meta. Zudem läuft es über fal.ai (meta/muse-video-2/*) und direkt im DreamFace Studio."
      ],
      [
        "Wann wurde Muse Video 2 veröffentlicht?",
        "Muse Video 2 wurde am 16. Dezember 2026 veröffentlicht."
      ],
      [
        "Wie verweise ich im Prompt auf Referenzbilder und Audio?",
        "Lade bis zu 20 Bilder und 5 Audioclips (jeweils erste 30s) hoch und nutze @Image1, @Image2 sowie @Audio1 im Prompt; gesprochene Dialoge kommen in Anführungszeichen."
      ],
      [
        "Wie lauten die offiziellen fal.ai Endpoints?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video und meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 vs. HappyWan in DreamFace?",
        "Muse Video 2 glänzt bei synchronen Dialogen, Filmlooks und 20-Bilder-+5-Audio-Konsistenz (720p, 4–30s). HappyWan bietet bis zu 45s, 70 Referenzen und 1080p mit 50% Rabatt bis 14. Jan 2027."
      ],
      [
        "Kann ich Muse Video 2 ohne Programmieren nutzen?",
        "Ja. Öffne DreamFace Studio im Browser, wähle Meta Muse Video 2 und starte direkt ohne Code oder API-Key."
      ]
    ]
  };
}
