import type { Locale } from "../../../i18n/routing";

export type MuseImage2FaqItem = readonly [string, string];

const EN_FAQS = (creditsPerImage: number): readonly MuseImage2FaqItem[] => [
  [
    "What is Meta Muse Image 2?",
    "Meta Muse Image 2 is Meta AI's flagship image generation and multi-reference editing model released alongside Muse Video 2. It specializes in grounded photorealism, readable typography, and consistent multi-image edits."
  ],
  [
    "How much does Muse Image 2 cost on DreamFace?",
    `Both Text to Image and multi-reference Image to Image cost ${creditsPerImage} credits per generated image ($0.01 upstream list rate), with no extra surcharge for reference images.`
  ],
  [
    "Which aspect ratios are supported?",
    "DreamFace exposes curated presets covering Auto, 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 4:5, 5:4, and 21:9. Choosing Auto lets Muse Image 2 pick the best framing automatically; explicit ratios render at roughly 2.4 megapixels."
  ],
  [
    "How many reference images can I upload in Image to Image?",
    "Muse Image 2 Edit supports up to 10 reference images per request. You can combine a character, outfit, product, and scene or apply scoped natural-language edits while preserving the rest of the photo."
  ],
  [
    "How do I get clean text and typography on posters?",
    "Put literal headlines, labels, or sign copy inside double quotes in your prompt and describe where the lettering sits (for example, font weight, material, and lighting on the sign)."
  ],
  [
    "How does Muse Image 2 work together with Muse Video 2?",
    "Generate locked character sheets, environments, or opening frames in Muse Image 2 at 3 credits each, then click Image to Video on your result to animate it in Meta Muse Video 2 with synchronized native audio."
  ],
  [
    "What output formats and batch sizes are available?",
    "You can choose PNG (default), WebP, or JPEG output and generate 1 to 4 variations per request in Studio."
  ],
  [
    "Can I use Muse Image 2 generations commercially?",
    "Paid DreamFace generations are available for commercial creative workflows, subject to DreamFace terms and Meta's acceptable use policies."
  ]
];

const ZH_CN_FAQS = (creditsPerImage: number): readonly MuseImage2FaqItem[] => [
  [
    "什么是 Meta Muse Image 2？",
    "Meta Muse Image 2 是 Meta AI 与 Muse Video 2 同步发布的旗舰级图像生成与编辑模型，主打物理级真实光影、清晰准确的文字排版以及最多 10 张参考图的一致性编辑。"
  ],
  [
    "在 DreamFace 上使用 Muse Image 2 怎么计费？",
    `无论文生图还是图生图（包含上传多张参考图），统一为每张 ${creditsPerImage} 积分（上游官方单价 $0.01/张），不会因参考图数量额外加价。`
  ],
  [
    "支持哪些画面比例和分辨率？",
    "工作台内置了 Auto（自动）、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 等常用比例预设；指定比例时默认以约 240 万像素高质量渲染。"
  ],
  [
    "图生图编辑最多支持上传几张参考图？",
    "单次最多支持上传 10 张参考图，可用来融合角色、服饰、商品与背景，或通过自然语言只修改画面中的某个局部细节。"
  ],
  [
    "怎样让海报和图片里的文字渲染更准确？",
    "建议把需要精准拼写的标题、标牌或包装文案用英文双引号括起来，并简单描述文字所在位置、材质与光照。"
  ],
  [
    "如何配合 Muse Video 2 一起制作视频？",
    "先用 Muse Image 2 以每张 3 积分低成本生成满意的角色定妆照或首帧画面，生成完成后直接点击「图生视频」，即可一键带入 Muse Video 2 生成 4–30 秒原生音画同步视频。"
  ],
  [
    "支持哪些输出格式和批量张数？",
    "支持 PNG（默认）、WebP 和 JPEG 三种格式，单次可在高级设置中选择同时生成 1 到 4 张。"
  ],
  [
    "生成的图片可以用于商业用途吗？",
    "通过 DreamFace 付费生成的作品可用于商业创作与投放，使用时请遵守 DreamFace 服务条款及 Meta 模型使用规范。"
  ]
];

const ZH_TW_FAQS = (creditsPerImage: number): readonly MuseImage2FaqItem[] => [
  [
    "什麼是 Meta Muse Image 2？",
    "Meta Muse Image 2 是 Meta AI 與 Muse Video 2 同步推出的旗艦級圖像生成與編輯模型，主打物理級真實光影、清晰準確的文字排版以及最多 10 張參考圖的一致性編輯。"
  ],
  [
    "在 DreamFace 上使用 Muse Image 2 怎麼計費？",
    `無論文生圖或圖生圖（包含上傳多張參考圖），統一為每張 ${creditsPerImage} 點數（上游官方單價 $0.01/張），不會因參考圖數量額外加價。`
  ],
  [
    "支援哪些畫面比例與解析度？",
    "工作台內建 Auto（自動）、1:1、16:9、9:16、4:3、3:4、3:2、2:3、4:5、5:4、21:9 等常用比例預設；指定比例時預設以約 240 萬像素高品質渲染。"
  ],
  [
    "圖生圖編輯最多支援上傳幾張參考圖？",
    "單次最多支援上傳 10 張參考圖，可用來融合角色、服飾、商品與背景，或透過自然語言只修改畫面中的某個局部細節。"
  ],
  [
    "怎麼讓海報和圖片裡的文字渲染更準確？",
    "建議把需要精準拼寫的標題、標牌或包裝文案用英文雙引號括起來，並描述文字所在位置與材質光影。"
  ],
  [
    "如何搭配 Muse Video 2 製作影片？",
    "先用 Muse Image 2 以每張 3 點數快速生成滿意的角色圖或首幀畫面，生成完成後直接點擊「圖生影片」，即可一鍵帶入 Muse Video 2 生成 4–30 秒原生影音同步影片。"
  ]
];

export function getMuseImage2Faqs(locale: Locale, creditsPerImage: number): readonly MuseImage2FaqItem[] {
  if (locale === "zh-CN") return ZH_CN_FAQS(creditsPerImage);
  if (locale === "zh-TW") return ZH_TW_FAQS(creditsPerImage);
  return EN_FAQS(creditsPerImage);
}
