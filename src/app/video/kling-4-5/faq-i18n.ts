import type { Locale } from "../../../i18n/routing";

export type Kling45FaqItem = readonly [string, string];

function enFaqs(draft3sCredits: number, hd3sCredits: number): readonly Kling45FaqItem[] {
  return [
    [
      "What makes Kling 4.5 Preview different from older AI video models?",
      "Kling 4.5 Preview generates 3 to 45 seconds of continuous or multi-shot video in a single pass, follows physical cause-and-effect sequences, renders native two-channel stereo music/foley/dialogue across 26+ languages, supports up to 16,000-token storyboard prompts, and offers a fast 480p Draft Mode that upgrades to 1080p."
    ],
    [
      "Does Kling 4.5 Preview generate native audio, music, and multilingual dialogue?",
      "Yes. Kling 4.5 Preview generates two-channel stereo sound including melodies, accompaniment, vocals, ambient sound, action-synced foley (footsteps, impacts), and lip-synced dialogue across 26+ languages—plus regional accents such as American/British/Indian English, Kanto/Kansai Japanese, Latin American/Castilian/Argentinian Spanish, Brazilian Portuguese, Cantonese, Sichuanese, and Shanghainese."
    ],
    [
      "What is 480p Draft Mode, and can I download the 480p MP4 directly?",
      "Yes! 480p Draft Mode outputs a complete, playable, directly downloadable MP4 video (with audio) at nearly one-fourth the cost of 1080p ($0.066/s vs $0.246/s). You can download the 480p video immediately, or upgrade that exact same take to 1080p later."
    ],
    [
      "Do I need a monthly VIP subscription to get 1080p on DreamFace?",
      "No. While subscription platforms gate 1080p behind paid VIP tiers, DreamFace lets every account generate 1080p directly or upgrade any 480p Draft to 1080p in 1 click using one-time pay-as-you-go credits that never expire."
    ],
    [
      "How does 1-click Draft-to-1080p upgrade work and how long do I have?",
      "Every completed 480p Draft stores a secure server-side draft token valid for 14 days. Click “Upgrade to 1080p” in Recent Results or Projects, and DreamFace calls fal.ai’s official kling/v4.5-preview/draft-to-video endpoint to render the exact same composition, cuts, and motion in full 1080p."
    ],
    [
      "How is Draft-to-1080p billed?",
      `Draft generation and 1080p conversion are billed separately. For example, a 3-second 480p Draft costs only ${draft3sCredits} credits on DreamFace; if you upgrade that winning clip to 1080p within 14 days, the 1080p conversion costs ${hd3sCredits} credits ($0.246/s API rate). Rejected test takes never cost HD rates.`
    ],
    [
      "Why is 3-second 480p Draft only 20 credits on DreamFace?",
      `DreamFace subsidizes the default 3-second 480p Draft tier at ${draft3sCredits} credits (and prices 4s/5s 480p Drafts at cost) so creators can test physics, framing, and stereo dialogue risk-free before upgrading winners to 1080p.`
    ],
    [
      "How long can a Kling 4.5 Preview prompt and video be?",
      "Videos can be configured from 3 to 45 seconds in 1-second increments (continuous take or multi-shot storyboard). Prompts support up to 16,000 tokens (ASCII/52,000 + non-ASCII/22,000 ≤ 1) so you can script shot order, camera cuts, dialogue, and sound cues in one pass."
    ],
    [
      "How do Start Frame and End Frame work in Image to Video?",
      "Upload a start frame (≥300px/side, ≤30 MB, aspect ratio 2:5 to 5:2) to animate it—even without a prompt for single-frame I2V. Add an optional end frame to lock where the clip finishes (a prompt referencing @image_1 and @image_2 is required when an end frame is used)."
    ],
    [
      "How does 9-image Reference to Video work on DreamFace?",
      "DreamFace exposes Kling 4.5 Preview’s full Reference-to-Video endpoint: upload 1 to 9 images of characters, outfits, products, and sets and cite them as @Image1–@Image9 in your prompt. Kling 4.5 composites them into a cohesive opening frame and animates 3–45s continuously."
    ],
    [
      "What happens after the 14-day Draft upgrade window closes?",
      "Your 480p MP4 video stays saved and downloadable in DreamFace Projects, while the 1-click Draft-to-1080p button automatically hides once the 14-day conversion window expires."
    ],
    [
      "What happens if a generation or 1080p upgrade fails?",
      "Every job on DreamFace is protected by automatic settlement: if fal.ai or the model fails to complete a 480p Draft or 1080p upgrade, reserved credits are automatically refunded back to your balance."
    ]
  ];
}

function zhCnFaqs(draft3sCredits: number, hd3sCredits: number): readonly Kling45FaqItem[] {
  return [
    [
      "Kling 4.5 Preview 相比传统 AI 视频模型有哪些核心突破？",
      "Kling 4.5 Preview 支持单次直出 3–45 秒连续长镜头或多镜叙事，精准遵循物理因果链条，内置双声道立体声音乐/拟音与 26+ 语种口音对白，支持高达 16,000 Token 的分镜脚本，并提供可原样升级 1080p 的 480p 草稿模式。"
    ],
    [
      "Kling 4.5 Preview 支持原生立体声音频、配乐和多语言对白吗？",
      "支持。它原生生成双声道立体声（旋律、伴奏、人声、环境声与脚步/碰撞等动作拟音），并支持中、英、日、韩、西、法、德、葡、阿等 26+ 语种对白与口型同步，甚至支持同镜头内多语切换，以及美/英/印式英语、关东/关西日语、粤语、川渝、沪语、闽南语等区域口音。"
    ],
    [
      "什么是 480p Draft 草稿模式？生成的 480p 视频可以直接下载吗？",
      "可以直接下载！480p 草稿生成的就是带音频、可播放、可下载的完整 MP4 视频，单秒成本不到 1080p 的 1/3（$0.066/秒 vs $0.246/秒）。满足需求直接下载即可，想出高清终版再一键升级。"
    ],
    [
      "在 DreamFace 生成或升级 1080p 需要开通包月 VIP 吗？",
      "不需要！相比把 1080p 锁在月费 VIP 里的平台，DreamFace 采用一次性按量积分包，零订阅、积分永不过期，任何账号都可以直出 1080p 或一键把 480p 草稿升级为 1080p。"
    ],
    [
      "一键「草稿升级 1080p」是怎么运作的？有效期多久？",
      "每条完成的 480p 草稿会在服务端安全保留 14 天有效的升级凭证。你在「最近生成」或「项目」页面点击绿色「升级 1080p」按钮，DreamFace 会直接调用官方 draft-to-video 接口，在不重抽的前提下原样精绘出 1080p 高清成片。"
    ],
    [
      "草稿升级 1080p 是如何计费的？",
      `草稿生成与 1080p 升级分开计费。例如默认 3 秒 480p 草稿在 DreamFace 仅需 ${draft3sCredits} 积分；若满意并在 14 天内升级 1080p，升级费用为 ${hd3sCredits} 积分（按 $0.246/秒 1080p 费率计费）。不满意的试错草稿完全不用付高清费。`
    ],
    [
      "为什么 DreamFace 的 3 秒 480p 草稿只要 20 积分？",
      `DreamFace 特别补贴了默认的 3 秒 480p 草稿体验档（仅 ${draft3sCredits} 积分），同时 4 秒（40 积分）与 5 秒（50 积分）草稿按成本价开放，让你极低门槛验证运镜与立体声对白，挑中最佳镜头再升 1080p。`
    ],
    [
      "单条视频最长多少秒？提示词可以写多长？",
      "支持 3–45 秒按 1 秒步进任意选择（一镜到底或多镜头叙事）。提示词最高支持 16,000 Token 分镜脚本（字符预算：英文/52,000 + 非英文/22,000 ≤ 1），可在一条提示词里完整写清镜头顺序、运镜、对白与音效。"
    ],
    [
      "图生视频的首帧和尾帧怎么用？",
      "上传首帧图（单边 ≥300px、≤30 MB、比例 2:5 至 5:2）即可驱动画面动起来，单首帧甚至可以免填提示词；同时上传首帧 + 尾帧时，填写提示词并用 @image_1 / @image_2 描述过渡动作即可精准控镜。"
    ],
    [
      "DreamFace 的 9 图参考生视频怎么用？",
      "DreamFace 完整开放 Kling 4.5 Reference-to-Video 接口：上传 1–9 张角色、服装、商品与场景参考图，在提示词中用 @Image1–@Image9 引用，模型会先合成统一首帧，再生成 3–45 秒高一致性视频。"
    ],
    [
      "超过 14 天草稿过期后会怎样？",
      "超过 14 天后，你之前生成的 480p 视频仍然保存在 DreamFace 项目历史中可随时观看与下载，仅升级 1080p 按钮会自动隐藏。"
    ],
    [
      "如果生成或升级 1080p 失败会扣积分吗？",
      "不会。无论是 480p 草稿还是 1080p 升级任务，只要上游模型或网络异常导致失败，系统都会自动将预扣积分全额退回账户余额。"
    ]
  ];
}

function zhTwFaqs(draft3sCredits: number, hd3sCredits: number): readonly Kling45FaqItem[] {
  return [
    [
      "Kling 4.5 Preview 相比傳統 AI 影片模型有哪些核心突破？",
      "Kling 4.5 Preview 支援單次直出 3–45 秒連續長鏡頭或多鏡敘事，精準遵循物理因果，內建雙聲道立體聲音樂/擬音與 26+ 語種口音對白，支援高達 16,000 Token 分鏡腳本，並提供可原樣升級 1080p 的 480p 草稿模式。"
    ],
    [
      "支援原生立體聲音訊、配樂與多語言對白嗎？",
      "支援。原生生成雙聲道立體聲（旋律、伴奏、人聲、環境音與動作擬音），支援 26+ 語種對白與口型同步，並支援美/英/印式英語、關東/關西日語、粵語、川渝、閩南語及多地口音。"
    ],
    [
      "什麼是 480p 草稿模式？生成後的 480p 影片可以直接下載嗎？",
      "可以直接下載！480p 草稿生成的是含音訊、可播放、可下載的完整 MP4 影片，單秒成本不到 1080p 的 1/3。滿意後可在 14 天內一鍵升級 1080p。"
    ],
    [
      "在 DreamFace 生成或升級 1080p 需要月費 VIP 嗎？",
      "不需要。DreamFace 採用一次性按量點數包，無需訂閱 VIP、點數永不過期，隨時可直出 1080p 或將草稿一鍵升級 1080p。"
    ],
    [
      "一鍵「草稿升級 1080p」怎麼運作？有效期限多久？",
      "每條完成的 480p 草稿在伺服器端保留 14 天有效升級資格。在「最近生成」或「專案」頁點擊「升級 1080p」，即會保持原構圖與動態精繪成 1080p 成片。"
    ],
    [
      "草稿升級 1080p 如何計費？",
      `草稿與 1080p 升級分開計費。3 秒 480p 草稿僅需 ${draft3sCredits} 點數；若滿意並在 14 天內升級 1080p，升級費用為 ${hd3sCredits} 點數。淘汰的試拍草稿完全無需支付高畫質費用。`
    ],
    [
      "為什麼 3 秒 480p 草稿只要 20 點數？",
      `DreamFace 將預設 3 秒 480p 草稿特惠定價為 ${draft3sCredits} 點數，4–5 秒草稿按成本價開放，讓你以最低門檻驗證運鏡與立體聲對白。`
    ],
    [
      "影片最長支援幾秒？提示詞上限多少？",
      "支援 3–45 秒按 1 秒步進自由選擇；提示詞最高支援 16,000 Token 分鏡腳本，適合一次編排多鏡順序、運鏡與對白。"
    ],
    [
      "圖生影片的首尾幀怎麼用？",
      "僅上傳首幀時可免填提示詞直接動起來；同時上傳首幀與尾幀時，在提示詞中使用 @image_1 / @image_2 描述過渡即可精準控鏡。"
    ],
    [
      "DreamFace 的 9 圖參考生影片怎麼用？",
      "上傳 1–9 張角色、道具、商品與場景參考圖，在提示詞中用 @Image1–@Image9 引用，模型會融合成統一首幀並生成 3–45 秒高一致性影片。"
    ],
    [
      "超過 14 天草稿過期會怎樣？",
      "超過 14 天後 480p 影片本身仍保留在專案中可隨時下載，僅無法再進行 1080p 轉換。"
    ],
    [
      "生成或升級失敗會扣點數嗎？",
      "不會，任何生成或 1080p 升級失敗均會由系統自動全額退還點數。"
    ]
  ];
}

export function getKling45Faqs(
  locale: Locale,
  draft3sCredits: number,
  hd3sCredits: number
): readonly Kling45FaqItem[] {
  if (locale === "zh-CN") return zhCnFaqs(draft3sCredits, hd3sCredits);
  if (locale === "zh-TW") return zhTwFaqs(draft3sCredits, hd3sCredits);
  return enFaqs(draft3sCredits, hd3sCredits);
}
