import type { Locale } from "../../i18n/routing";

export type StudioChromeCopy = {
  createSection: string;
  workspaceSection: string;
  guestPrompt: string;
  mobileTopUp: string;
  shortfallTipBoth: (balance: string) => string;
  shortfallTipImage: (balance: string, count: number) => string;
};

const STUDIO_CHROME_COPY: Record<Locale, StudioChromeCopy> = {
  en: {
    createSection: "Create",
    workspaceSection: "Workspace",
    guestPrompt: "Sign in for free starter credits",
    mobileTopUp: "Top up",
    shortfallTipBoth: (b) => `Tip: Your ${b} credits can already run Meta Muse Image 2 (3 cr) or HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Tip: Your ${b} credits can already generate up to ${n} image(s) with Meta Muse Image 2 (3 cr each).`
  },
  "zh-CN": {
    createSection: "创作工作台",
    workspaceSection: "我的空间",
    guestPrompt: "登录领取新人免费体验积分",
    mobileTopUp: "充值",
    shortfallTipBoth: (b) => `提示：你当前的 ${b} 积分已可直接体验 Meta Muse Image 2（3 积分）或 HappyWan 480p（15 积分）。`,
    shortfallTipImage: (b, n) => `提示：你当前的 ${b} 积分已可用 Meta Muse Image 2 生成最多 ${n} 张图片（3 积分/张）。`
  },
  "zh-TW": {
    createSection: "創作工作台",
    workspaceSection: "我的空間",
    guestPrompt: "登入領取新人免費體驗點數",
    mobileTopUp: "儲值",
    shortfallTipBoth: (b) => `提示：你目前的 ${b} 點數已可直接體驗 Meta Muse Image 2（3 點數）或 HappyWan 480p（15 點數）。`,
    shortfallTipImage: (b, n) => `提示：你目前的 ${b} 點數已可用 Meta Muse Image 2 生成最多 ${n} 張圖片（3 點數/張）。`
  },
  es: {
    createSection: "Crear",
    workspaceSection: "Espacio",
    guestPrompt: "Inicia sesión para créditos gratis",
    mobileTopUp: "Recargar",
    shortfallTipBoth: (b) => `Consejo: Con tus ${b} créditos ya puedes usar Meta Muse Image 2 (3 cr) o HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Consejo: Con tus ${b} créditos ya puedes generar hasta ${n} imagen(es) con Meta Muse Image 2 (3 cr c/u).`
  },
  fr: {
    createSection: "Créer",
    workspaceSection: "Espace",
    guestPrompt: "Connectez-vous pour vos crédits offerts",
    mobileTopUp: "Crédits",
    shortfallTipBoth: (b) => `Astuce : Vos ${b} crédits suffisent déjà pour Meta Muse Image 2 (3 cr) ou HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Astuce : Vos ${b} crédits permettent déjà jusqu’à ${n} image(s) avec Meta Muse Image 2 (3 cr/img).`
  },
  de: {
    createSection: "Erstellen",
    workspaceSection: "Bereich",
    guestPrompt: "Anmelden für kostenlose Start-Credits",
    mobileTopUp: "Aufladen",
    shortfallTipBoth: (b) => `Tipp: Deine ${b} Credits reichen schon für Meta Muse Image 2 (3 Cr) oder HappyWan 480p (15 Cr).`,
    shortfallTipImage: (b, n) => `Tipp: Deine ${b} Credits reichen schon für bis zu ${n} Bild(er) mit Meta Muse Image 2 (3 Cr/Bild).`
  },
  "pt-BR": {
    createSection: "Criar",
    workspaceSection: "Espaço",
    guestPrompt: "Entre para ganhar créditos iniciais",
    mobileTopUp: "Recarregar",
    shortfallTipBoth: (b) => `Dica: Seus ${b} créditos já permitem usar Meta Muse Image 2 (3 cr) ou HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Dica: Seus ${b} créditos já geram até ${n} imagem(ns) no Meta Muse Image 2 (3 cr cada).`
  },
  ru: {
    createSection: "Создание",
    workspaceSection: "Пространство",
    guestPrompt: "Войдите и получите стартовые кредиты",
    mobileTopUp: "Пополнить",
    shortfallTipBoth: (b) => `Совет: Ваших ${b} кредитов уже хватит на Meta Muse Image 2 (3 кр) или HappyWan 480p (15 кр).`,
    shortfallTipImage: (b, n) => `Совет: Ваших ${b} кредитов уже хватит до ${n} изображ. в Meta Muse Image 2 (по 3 кр).`
  },
  ja: {
    createSection: "作成",
    workspaceSection: "ワークスペース",
    guestPrompt: "ログインで無料クレジットを獲得",
    mobileTopUp: "チャージ",
    shortfallTipBoth: (b) => `ヒント：現在の ${b} クレジットで Meta Muse Image 2（3cr）や HappyWan 480p（15cr）を利用できます。`,
    shortfallTipImage: (b, n) => `ヒント：現在の ${b} クレジットで Meta Muse Image 2 を最大 ${n} 枚生成できます（3cr/枚）。`
  },
  ko: {
    createSection: "만들기",
    workspaceSection: "워크스페이스",
    guestPrompt: "로그인하고 무료 체험 크레딧 받기",
    mobileTopUp: "충전",
    shortfallTipBoth: (b) => `팁: 보유한 ${b} 크레딧으로 Meta Muse Image 2(3cr) 또는 HappyWan 480p(15cr)를 바로 실행할 수 있습니다.`,
    shortfallTipImage: (b, n) => `팁: 보유한 ${b} 크레딧으로 Meta Muse Image 2 이미지를 최대 ${n}장 생성할 수 있습니다(장당 3cr).`
  },
  ar: {
    createSection: "إنشاء",
    workspaceSection: "مساحة العمل",
    guestPrompt: "سجّل الدخول للحصول على رصيد مجاني",
    mobileTopUp: "شحن",
    shortfallTipBoth: (b) => `نصيحة: رصيدك الحالي (${b}) يكفي لتشغيل Meta Muse Image 2 (3 رصيد) أو HappyWan 480p (15 رصيد).`,
    shortfallTipImage: (b, n) => `نصيحة: رصيدك الحالي (${b}) يكفي لإنشاء حتى ${n} صورة عبر Meta Muse Image 2 (3 رصيد للصورة).`
  },
  it: {
    createSection: "Crea",
    workspaceSection: "Spazio",
    guestPrompt: "Accedi per ottenere crediti gratuiti",
    mobileTopUp: "Ricarica",
    shortfallTipBoth: (b) => `Suggerimento: I tuoi ${b} crediti bastano già per Meta Muse Image 2 (3 cr) o HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Suggerimento: I tuoi ${b} crediti bastano già per fino a ${n} immagine/i con Meta Muse Image 2 (3 cr/img).`
  },
  nl: {
    createSection: "Maken",
    workspaceSection: "Werkruimte",
    guestPrompt: "Log in voor gratis startcredits",
    mobileTopUp: "Opwaarderen",
    shortfallTipBoth: (b) => `Tip: Met je ${b} credits kun je al Meta Muse Image 2 (3 cr) of HappyWan 480p (15 cr) gebruiken.`,
    shortfallTipImage: (b, n) => `Tip: Met je ${b} credits kun je al tot ${n} afbeelding(en) maken met Meta Muse Image 2 (3 cr/stuk).`
  },
  vi: {
    createSection: "Sáng tạo",
    workspaceSection: "Không gian",
    guestPrompt: "Đăng nhập nhận tín dụng miễn phí",
    mobileTopUp: "Nạp thêm",
    shortfallTipBoth: (b) => `Mẹo: ${b} tín dụng hiện có đã đủ dùng Meta Muse Image 2 (3 cr) hoặc HappyWan 480p (15 cr).`,
    shortfallTipImage: (b, n) => `Mẹo: ${b} tín dụng hiện có đã đủ tạo tối đa ${n} ảnh với Meta Muse Image 2 (3 cr/ảnh).`
  },
  th: {
    createSection: "สร้างสรรค์",
    workspaceSection: "พื้นที่ทำงาน",
    guestPrompt: "เข้าสู่ระบบรับเครดิตเริ่มต้นฟรี",
    mobileTopUp: "เติมเครดิต",
    shortfallTipBoth: (b) => `เคล็ดลับ: เครดิต ${b} ที่มีใช้สร้าง Meta Muse Image 2 (3 เครดิต) หรือ HappyWan 480p (15 เครดิต) ได้เลย`,
    shortfallTipImage: (b, n) => `เคล็ดลับ: เครดิต ${b} ที่มีใช้สร้างภาพ Meta Muse Image 2 ได้สูงสุด ${n} ภาพ (ภาพละ 3 เครดิต)`
  },
  he: {
    createSection: "יצירה",
    workspaceSection: "סביבת עבודה",
    guestPrompt: "התחברו לקבלת קרדיטים בחינם",
    mobileTopUp: "טעינה",
    shortfallTipBoth: (b) => `טיפ: ${b} הקרדיטים שלך כבר מספיקים ל-Meta Muse Image 2 (3 קרדיט) או HappyWan 480p (15 קרדיט).`,
    shortfallTipImage: (b, n) => `טיפ: ${b} הקרדיטים שלך כבר מספיקים לעד ${n} תמונות ב-Meta Muse Image 2 (3 קרדיט לתמונה).`
  }
};

export function studioChromeCopy(locale: Locale): StudioChromeCopy {
  return STUDIO_CHROME_COPY[locale] || STUDIO_CHROME_COPY.en;
}
