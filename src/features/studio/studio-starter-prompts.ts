import type { Locale } from "../../i18n/routing";

export type StarterPromptItem = {
  id: string;
  emoji: string;
  label: string;
  prompt: string;
  ratio?: string;
};

type StarterPromptsCopy = {
  tryPrefix: string;
  imageLabels: [string, string, string];
  videoLabels: [string, string, string];
};

const COPY: Record<Locale, StarterPromptsCopy> = {
  en: {
    tryPrefix: "Try 1-click prompt:",
    imageLabels: ["Luxury perfume poster", "Neon rain street", "Surfing corgi"],
    videoLabels: ["Neon Tokyo rain", "Skincare studio ad", "Golden-hour beach dog"]
  },
  "zh-CN": {
    tryPrefix: "一键试试：",
    imageLabels: ["高定香水海报", "霓虹雨夜街头", "墨镜柯基冲浪"],
    videoLabels: ["霓虹东京雨夜", "高定护肤品广告", "日落海滩小狗"]
  },
  "zh-TW": {
    tryPrefix: "一鍵試試：",
    imageLabels: ["高訂香水海報", "霓虹雨夜街頭", "墨鏡柯基衝浪"],
    videoLabels: ["霓虹東京雨夜", "高訂保養品廣告", "日落海灘小狗"]
  },
  es: {
    tryPrefix: "Prueba en 1 clic:",
    imageLabels: ["Póster de perfume", "Calle neón bajo lluvia", "Corgi surfeando"],
    videoLabels: ["Tokio neón con lluvia", "Anuncio de sérum", "Perro en playa al atardecer"]
  },
  "pt-BR": {
    tryPrefix: "Teste em 1 clique:",
    imageLabels: ["Pôster de perfume", "Rua neon na chuva", "Corgi surfando"],
    videoLabels: ["Tóquio neon na chuva", "Comercial de sérum", "Cão na praia ao pôr do sol"]
  },
  fr: {
    tryPrefix: "Essayer en 1 clic :",
    imageLabels: ["Affiche parfum luxe", "Rue néon sous la pluie", "Corgi surfeur"],
    videoLabels: ["Tokyo néon sous la pluie", "Pub soin visage", "Chien sur la plage dorée"]
  },
  de: {
    tryPrefix: "1-Klick-Prompt:",
    imageLabels: ["Luxus-Parfüm-Poster", "Neon-Regenstraße", "Surfender Corgi"],
    videoLabels: ["Neon-Tokio im Regen", "Skincare-Werbespot", "Hund am Sonnenuntergangsstrand"]
  },
  it: {
    tryPrefix: "Prova in 1 clic:",
    imageLabels: ["Poster profumo lusso", "Strada neon sotto pioggia", "Corgi sul surf"],
    videoLabels: ["Tokyo neon sotto pioggia", "Spot skincare studio", "Cane in spiaggia al tramonto"]
  },
  nl: {
    tryPrefix: "1-klik voorbeeld:",
    imageLabels: ["Luxe parfumposter", "Neon regenstraat", "Surfende corgi"],
    videoLabels: ["Neon Tokio in de regen", "Skincare studio-ad", "Hond op gouden strand"]
  },
  ru: {
    tryPrefix: "Попробуйте в 1 клик:",
    imageLabels: ["Постер духов", "Неоновая улица в дождь", "Корги на сёрфе"],
    videoLabels: ["Неоновый Токио в дождь", "Реклама косметики", "Щенок на закатном пляже"]
  },
  ja: {
    tryPrefix: "ワンクリックで試す：",
    imageLabels: ["高級香水ポスター", "雨のネオン街", "サーフィンするコーギー"],
    videoLabels: ["雨夜のネオン東京", "高級コスメ広告", "夕暮れの海辺を走る犬"]
  },
  ko: {
    tryPrefix: "원클릭 예시:",
    imageLabels: ["럭셔리 향수 포스터", "비 오는 네온 거리", "서핑하는 웰시코기"],
    videoLabels: ["비 오는 네온 도쿄", "스킨케어 스튜디오 광고", "노을 해변을 달리는 강아지"]
  },
  vi: {
    tryPrefix: "Thử nhanh 1 chạm:",
    imageLabels: ["Poster nước hoa", "Phố neon dưới mưa", "Corgi lướt sóng"],
    videoLabels: ["Tokyo neon trời mưa", "Quảng cáo mỹ phẩm", "Cún chạy trên biển hoàng hôn"]
  },
  th: {
    tryPrefix: "ลองพรอมต์คลิกเดียว:",
    imageLabels: ["โปสเตอร์น้ำหอมหรู", "ถนนนีออนกลางสายฝน", "คอร์กี้เล่นเซิร์ฟ"],
    videoLabels: ["โตเกียวนีออนกลางสายฝน", "โฆษณาสกินแคร์", "น้องหมาวิ่งริมหาดยามเย็น"]
  },
  ar: {
    tryPrefix: "جرّب بنقرة واحدة:",
    imageLabels: ["ملصق عطر فاخر", "شارع نيون ممطر", "كورجي يركب الأمواج"],
    videoLabels: ["طوكيو نيون تحت المطر", "إعلان عناية بالبشرة", "كلب على الشاطئ وقت الغروب"]
  },
  he: {
    tryPrefix: "נסו בלחיצה אחת:",
    imageLabels: ["פוסטר בושם יוקרתי", "רחוב ניאון בגשם", "קורגי גולש"],
    videoLabels: ["טוקיו בניאון וגשם", "פרסומת טיפוח בסטודיו", "כלב בחוף בשקיעה"]
  }
};

export const WELCOME_MUSE_IMAGE_PROMPT =
  "Editorial luxury perfume campaign photograph of a sculpted amber glass bottle resting on wet travertine stone in warm golden morning window light, crisp shadows, water droplets, refined serif headline 'SOLARIS' centered at the top, ultra-sharp commercial studio photography, 85mm lens";

export const WELCOME_MUSE_VIDEO_PROMPT =
  "Cinematic handheld tracking shot along a rain-slicked Tokyo alleyway at night, glowing warm lanterns and cyan neon signs reflecting in puddles, steam rising from a ramen shop doorway, gentle rain falling, natural street ambience with soft rain patter and distant city hum";

const IMAGE_PROMPT_TEMPLATES = [
  {
    id: "luxury-perfume-poster",
    emoji: "✨",
    prompt: WELCOME_MUSE_IMAGE_PROMPT
  },
  {
    id: "neon-rain-street",
    emoji: "🌧️",
    prompt:
      "Cinematic 35mm night photograph of a rain-soaked cyberpunk street in Tokyo, vibrant cyan and amber neon reflections on wet asphalt, a traveler holding a clear umbrella in the midground, atmospheric mist, realistic skin and fabric detail, rich film grain"
  },
  {
    id: "surfing-corgi",
    emoji: "🐶",
    prompt:
      "Sunlit action photograph of an adorable Pembroke Welsh Corgi wearing retro tortoiseshell sunglasses, balancing happily on a teal surfboard riding a sparkling turquoise ocean wave, crisp water spray frozen mid-air, bright coastal daylight, sharp fur texture"
  }
] as const;

const VIDEO_PROMPT_TEMPLATES = [
  {
    id: "neon-tokyo-rain",
    emoji: "🎬",
    ratio: "16:9",
    prompt: WELCOME_MUSE_VIDEO_PROMPT
  },
  {
    id: "skincare-studio-ad",
    emoji: "🧴",
    ratio: "16:9",
    prompt:
      "Slow cinematic macro dolly-in around a frosted glass skincare serum bottle on a wet slate pedestal, soft golden sunlight refracting through glistening water ripples, delicate mist rising, ultra-clean luxury commercial aesthetic with subtle tranquil water sound"
  },
  {
    id: "golden-beach-dog",
    emoji: "🐾",
    ratio: "16:9",
    prompt:
      "Joyful golden retriever puppy bounding along a sunlit sandy beach at sunset, ears flapping in slow motion, splashing shallow waves glowing warm gold, low handheld tracking camera, natural ocean wave sound and happy playful barks"
  }
] as const;

export function getStarterPrompts(locale: Locale, mode: "image" | "video"): {
  tryPrefix: string;
  items: StarterPromptItem[];
} {
  const localized = COPY[locale] ?? COPY.en;
  if (mode === "image") {
    return {
      tryPrefix: localized.tryPrefix,
      items: IMAGE_PROMPT_TEMPLATES.map((item, index) => ({
        id: item.id,
        emoji: item.emoji,
        label: localized.imageLabels[index],
        prompt: item.prompt
      }))
    };
  }
  return {
    tryPrefix: localized.tryPrefix,
    items: VIDEO_PROMPT_TEMPLATES.map((item, index) => ({
      id: item.id,
      emoji: item.emoji,
      label: localized.videoLabels[index],
      prompt: item.prompt,
      ratio: item.ratio
    }))
  };
}
