import type { Locale } from "../../i18n/routing";

export type VideoTranslationCopy = {
  backToApps: string;
  badge: string;
  title: string;
  learnMore: string;
  step1Label: string;
  step2Label: string;
  uploadTitle: string;
  uploadHint: string;
  uploadSourceSpeechNote: string;
  uploadChange: string;
  uploadRemove: string;
  uploadChecking: string;
  uploadVerified: string;
  uploadSignInToVerify: string;
  uploadInvalidType: string;
  uploadTooLarge: string;
  uploadDurationRange: string;
  popularLanguagesLabel: string;
  allLanguagesLabel: string;
  languageSearchPlaceholder: string;
  languageNoMatch: string;
  advancedToggle: string;
  advancedHint: string;
  dialogueLabel: string;
  dialogueHint: string;
  dialogueOptions: { off: string; low: string; medium: string; high: string };
  scriptModeLabel: string;
  scriptModeAuto: string;
  scriptModeGlossary: string;
  scriptModeSrt: string;
  glossaryHint: string;
  glossarySourcePlaceholder: string;
  glossaryTargetPlaceholder: string;
  glossaryAdd: string;
  glossaryRemove: string;
  srtHint: string;
  srtUploadBtn: string;
  srtChangeBtn: string;
  srtRemoveBtn: string;
  srtReady: string;
  audioFormatLabel: string;
  sampleRateLabel: string;
  oggOpusNote: string;
  submitButton: string;
  submittingButton: string;
  creditsUnit: string;
  priceBasisNote: string;
  tabWorkspace: string;
  tabHistory: string;
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  howStep1Title: string;
  howStep1Desc: string;
  howStep2Title: string;
  howStep2Desc: string;
  howStep3Title: string;
  howStep3Desc: string;
  originalPreviewLabel: string;
  compareDubbed: string;
  compareOriginal: string;
  statusQueued: string;
  statusRunning: string;
  statusCompleted: string;
  statusFailed: string;
  deliverablesTitle: string;
  downloadVideo: string;
  downloadAudio: string;
  downloadTargetSrt: string;
  downloadSourceSrt: string;
  translateAnother: string;
  openInProjects: string;
  emptyHistoryTitle: string;
  emptyHistoryHint: string;
  loadingOutputs: string;
};

const EN: VideoTranslationCopy = {
  backToApps: "All Apps",
  badge: "Seed Audio 1.5 · 30 Languages",
  title: "AI Video Translator",
  learnMore: "Model guide",
  step1Label: "Video",
  step2Label: "Target language",
  uploadTitle: "Upload MP4 or MOV video",
  uploadHint: "4s – 6 min · Up to 200 MB",
  uploadSourceSpeechNote: "Chinese or English speech input",
  uploadChange: "Replace",
  uploadRemove: "Remove",
  uploadChecking: "Verifying video...",
  uploadVerified: "Ready",
  uploadSignInToVerify: "Sign in to translate",
  uploadInvalidType: "Please upload an MP4 or MOV video file.",
  uploadTooLarge: "Video exceeds the 200 MB upload limit.",
  uploadDurationRange: "Choose a video between 4 seconds and 6 minutes (360s) long.",
  popularLanguagesLabel: "Popular",
  allLanguagesLabel: "All 30 languages",
  languageSearchPlaceholder: "Search 30 languages (e.g. Spanish, ja, 日语)...",
  languageNoMatch: "No matching language",
  advancedToggle: "Advanced options",
  advancedHint: "Voice, glossary, SRT, audio",
  dialogueLabel: "Dialogue enhancement",
  dialogueHint: "Sharpens dubbed speech and reduces background noise.",
  dialogueOptions: { off: "Off", low: "Low", medium: "Medium", high: "High" },
  scriptModeLabel: "Translation control",
  scriptModeAuto: "Auto translate",
  scriptModeGlossary: "Glossary terms",
  scriptModeSrt: "Custom SRT",
  glossaryHint: "Lock brand names or product terms so they translate your way.",
  glossarySourcePlaceholder: "Original term (e.g. DreamFace)",
  glossaryTargetPlaceholder: "Translate as...",
  glossaryAdd: "+ Add term",
  glossaryRemove: "Remove",
  srtHint: "Upload a UTF-8 .srt file in the target language to skip machine translation (each cue ≤ 15s).",
  srtUploadBtn: "Upload .srt subtitle file",
  srtChangeBtn: "Replace .srt",
  srtRemoveBtn: "Clear",
  srtReady: "SRT ready",
  audioFormatLabel: "Audio track format",
  sampleRateLabel: "Sample rate",
  oggOpusNote: "OGG Opus uses 48,000 Hz automatically.",
  submitButton: "Translate & Dub Video",
  submittingButton: "Starting translation...",
  creditsUnit: "credits",
  priceBasisNote: "Billed by video length · Transparent quote before you run",
  tabWorkspace: "Translator",
  tabHistory: "My Translations",
  howItWorksTitle: "Dub any video into 30 languages in 3 steps",
  howItWorksSubtitle:
    "Keep the speaker's original voice timbre and pacing — no manual timeline editing or prompt writing.",
  howStep1Title: "1. Drop your video",
  howStep1Desc: "Upload any MP4 or MOV clip (4s to 6 min) with Chinese or English speech.",
  howStep2Title: "2. Pick a language",
  howStep2Desc: "Choose from 30 target languages including Spanish, Japanese, Korean, French, Arabic & Hindi.",
  howStep3Title: "3. Export everything",
  howStep3Desc: "Download the dubbed video, separate audio track, plus target & source SRT subtitles.",
  originalPreviewLabel: "Source video preview",
  compareDubbed: "Dubbed",
  compareOriginal: "Original",
  statusQueued: "Queued — preparing Seed Audio 1.5...",
  statusRunning: "Translating speech, matching voice & syncing video...",
  statusCompleted: "Translation complete! Preview and download your files below.",
  statusFailed: "Translation failed. Any unused credits were automatically refunded.",
  deliverablesTitle: "Downloads included",
  downloadVideo: "Dubbed Video",
  downloadAudio: "Audio Track",
  downloadTargetSrt: "Target Subtitles (.srt)",
  downloadSourceSrt: "Source Subtitles (.srt)",
  translateAnother: "Translate to another language",
  openInProjects: "Open in Projects",
  emptyHistoryTitle: "Your translated videos will appear here",
  emptyHistoryHint: "Upload a video on the left and pick a target language to start your first dub.",
  loadingOutputs: "Loading audio & subtitle links..."
};

const ZH_CN: VideoTranslationCopy = {
  backToApps: "返回应用中心",
  badge: "Seed Audio 1.5 · 支持 30 种语言",
  title: "AI 视频翻译配音",
  learnMore: "模型介绍",
  step1Label: "原视频",
  step2Label: "目标语言",
  uploadTitle: "上传 MP4 / MOV 视频",
  uploadHint: "4 秒 – 6 分钟 · 最大 200 MB",
  uploadSourceSpeechNote: "支持中文或英文原声输入",
  uploadChange: "更换",
  uploadRemove: "清除",
  uploadChecking: "正在校验视频...",
  uploadVerified: "已就绪",
  uploadSignInToVerify: "登录后可翻译",
  uploadInvalidType: "请上传 MP4 或 MOV 格式的视频文件。",
  uploadTooLarge: "视频超过 200 MB 上限，请压缩后再上传。",
  uploadDurationRange: "请上传 4 秒至 6 分钟（360 秒）以内的视频。",
  popularLanguagesLabel: "常用语言",
  allLanguagesLabel: "全部 30 种语言",
  languageSearchPlaceholder: "搜索语言（如 日语 / Spanish / ja）...",
  languageNoMatch: "未找到匹配语言",
  advancedToggle: "高级选项",
  advancedHint: "人声增强 / 术语表 / 字幕",
  dialogueLabel: "人声增强",
  dialogueHint: "提升配音人声清晰度、降低背景干扰。",
  dialogueOptions: { off: "关闭", low: "轻度", medium: "中等", high: "强力" },
  scriptModeLabel: "翻译方式",
  scriptModeAuto: "自动翻译",
  scriptModeGlossary: "术语表锁定",
  scriptModeSrt: "自定义 SRT 字幕",
  glossaryHint: "固定品牌名、专有名词的译法（与自定义字幕互斥）。",
  glossarySourcePlaceholder: "原文词条（如 DreamFace）",
  glossaryTargetPlaceholder: "指定译文...",
  glossaryAdd: "+ 添加术语",
  glossaryRemove: "删除",
  srtHint: "上传目标语言的 UTF-8 .srt 字幕文件，可跳过机翻直接按字幕配音（每条字幕 ≤ 15 秒）。",
  srtUploadBtn: "上传 .srt 字幕文件",
  srtChangeBtn: "更换 .srt",
  srtRemoveBtn: "清除",
  srtReady: "字幕已就绪",
  audioFormatLabel: "独立音轨格式",
  sampleRateLabel: "采样率",
  oggOpusNote: "OGG Opus 格式自动锁定 48,000 Hz。",
  submitButton: "一键翻译配音",
  submittingButton: "正在提交任务...",
  creditsUnit: "积分",
  priceBasisNote: "按视频实际时长透明计费，生成前展示精确积分",
  tabWorkspace: "翻译工作台",
  tabHistory: "我的翻译记录",
  howItWorksTitle: "3 步把中/英文视频译制成 30 国语言",
  howItWorksSubtitle: "保留原说话人音色与节奏，无需剪辑对轨、无需手写任何提示词。",
  howStep1Title: "1. 上传原视频",
  howStep1Desc: "拖入 4 秒到 6 分钟的 MP4/MOV 视频（支持中/英文语音）。",
  howStep2Title: "2. 点选目标语言",
  howStep2Desc: "一键选择西语、英语、中文、日语、韩语、法语、德语、阿语等 30 种语言。",
  howStep3Title: "3. 打包导出全套素材",
  howStep3Desc: "一次生成即可下载译制视频、独立配音音轨，以及源语言 + 目标语言 SRT 字幕。",
  originalPreviewLabel: "原视频预览",
  compareDubbed: "译制版",
  compareOriginal: "原视频",
  statusQueued: "已排队，正在启动 Seed Audio 1.5...",
  statusRunning: "正在翻译语音、克隆原声色并合成译制视频...",
  statusCompleted: "翻译配音完成！可直接对比播放并下载视频、音轨与 SRT 字幕。",
  statusFailed: "翻译失败，积分已按规则自动退回。",
  deliverablesTitle: "本次可下载交付物",
  downloadVideo: "译制视频",
  downloadAudio: "独立音轨",
  downloadTargetSrt: "目标语言字幕 (.srt)",
  downloadSourceSrt: "原语言字幕 (.srt)",
  translateAnother: "保留原视频，再译一种语言",
  openInProjects: "在项目中查看",
  emptyHistoryTitle: "你的视频翻译作品会显示在这里",
  emptyHistoryHint: "在左侧上传视频并挑选目标语言，点击一键翻译配音即可开始。",
  loadingOutputs: "正在加载音轨与字幕下载链接..."
};

const ZH_TW: VideoTranslationCopy = {
  ...ZH_CN,
  backToApps: "返回應用中心",
  badge: "Seed Audio 1.5 · 支援 30 種語言",
  title: "AI 影片翻譯配音",
  learnMore: "模型介紹",
  step1Label: "原影片",
  step2Label: "目標語言",
  uploadTitle: "上傳 MP4 / MOV 影片",
  uploadHint: "4 秒 – 6 分鐘 · 最大 200 MB",
  uploadSourceSpeechNote: "支援中文或英文原聲輸入",
  uploadChange: "更換",
  uploadChecking: "正在驗證影片...",
  uploadVerified: "已就緒",
  uploadSignInToVerify: "登入後可翻譯",
  languageSearchPlaceholder: "搜尋語言（如 日語 / Spanish / ja）...",
  languageNoMatch: "找不到相符語言",
  advancedToggle: "進階選項",
  advancedHint: "人聲增強 / 術語表 / 字幕",
  submitButton: "一鍵翻譯配音",
  tabWorkspace: "翻譯工作台",
  tabHistory: "我的翻譯紀錄",
  howItWorksTitle: "3 步將中/英文影片譯製成 30 國語言",
  howItWorksSubtitle: "保留原說話人音色與節奏，無需剪輯對軌、無需撰寫任何提示詞。",
  deliverablesTitle: "本次可下載檔案",
  downloadVideo: "譯製影片",
  downloadAudio: "獨立音軌",
  downloadTargetSrt: "目標語言字幕 (.srt)",
  downloadSourceSrt: "原語言字幕 (.srt)",
  translateAnother: "保留原影片，再譯一種語言",
  openInProjects: "在專案中查看"
};

export function videoTranslationCopy(locale: Locale): VideoTranslationCopy {
  if (locale === "zh-CN") return ZH_CN;
  if (locale === "zh-TW") return ZH_TW;
  return EN;
}
