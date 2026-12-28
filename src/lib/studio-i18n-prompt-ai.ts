import type { Locale } from "../i18n/routing";

const english: Record<string, string> = {
  "studio.promptAI.optimize": "AI Optimize",
  "studio.promptAI.enhance": "AI Enhance",
  "studio.promptAI.restore": "Restore Original",
  "studio.promptAI.original": "Original Prompt",
  "studio.promptAI.optimizing": "Optimizing prompt…",
  "studio.promptAI.enhanced": "Optimized. You can edit the result before generating.",
  "studio.promptAI.fallback": "AI optimization was not applied. Your original prompt will be used.",
  "studio.promptAI.disabled": "AI optimization is disabled. Your original prompt will be used.",
  "studio.promptAI.login": "Sign in to optimize your prompt.",
  "studio.promptAI.restored": "Original prompt restored."
};

export const studioPromptAiMessages: Record<Locale, Record<string, string>> = {
  en: english,
  "zh-CN": {
    "studio.promptAI.optimize": "AI 智能优化",
    "studio.promptAI.enhance": "AI 智能增强",
    "studio.promptAI.restore": "恢复原文",
    "studio.promptAI.original": "原始提示词",
    "studio.promptAI.optimizing": "正在优化提示词…",
    "studio.promptAI.enhanced": "优化完成，可继续编辑后生成。",
    "studio.promptAI.fallback": "本次未应用 AI 优化，将使用原始提示词。",
    "studio.promptAI.disabled": "AI 优化已关闭，将使用原始提示词。",
    "studio.promptAI.login": "请登录后优化提示词。",
    "studio.promptAI.restored": "已恢复原始提示词。"
  },
  "zh-TW": {
    "studio.promptAI.optimize": "AI 智慧優化",
    "studio.promptAI.enhance": "AI 智慧增強",
    "studio.promptAI.restore": "恢復原文",
    "studio.promptAI.original": "原始提示詞",
    "studio.promptAI.optimizing": "正在優化提示詞…",
    "studio.promptAI.enhanced": "優化完成，可繼續編輯後生成。",
    "studio.promptAI.fallback": "本次未套用 AI 優化，將使用原始提示詞。",
    "studio.promptAI.disabled": "AI 優化已關閉，將使用原始提示詞。",
    "studio.promptAI.login": "請登入後優化提示詞。",
    "studio.promptAI.restored": "已恢復原始提示詞。"
  },
  es: {
    "studio.promptAI.optimize": "Optimizar con IA",
    "studio.promptAI.enhance": "Mejorar con IA",
    "studio.promptAI.restore": "Restaurar original",
    "studio.promptAI.original": "Prompt original",
    "studio.promptAI.optimizing": "Optimizando prompt…",
    "studio.promptAI.enhanced": "Optimizado. Puedes editar el resultado antes de generar.",
    "studio.promptAI.fallback": "No se aplicó la optimización de IA. Se usará tu prompt original.",
    "studio.promptAI.disabled": "La optimización de IA está desactivada. Se usará tu prompt original.",
    "studio.promptAI.login": "Inicia sesión para optimizar tu prompt.",
    "studio.promptAI.restored": "Prompt original restaurado."
  },
  "pt-BR": {
    "studio.promptAI.optimize": "Otimizar com IA",
    "studio.promptAI.enhance": "Aprimorar com IA",
    "studio.promptAI.restore": "Restaurar original",
    "studio.promptAI.original": "Prompt original",
    "studio.promptAI.optimizing": "Otimizando prompt…",
    "studio.promptAI.enhanced": "Otimizado. Você pode editar o resultado antes de gerar.",
    "studio.promptAI.fallback": "A otimização por IA não foi aplicada. Seu prompt original será usado.",
    "studio.promptAI.disabled": "A otimização por IA está desativada. Seu prompt original será usado.",
    "studio.promptAI.login": "Entre para otimizar seu prompt.",
    "studio.promptAI.restored": "Prompt original restaurado."
  },
  fr: {
    "studio.promptAI.optimize": "Optimiser par IA",
    "studio.promptAI.enhance": "Améliorer par IA",
    "studio.promptAI.restore": "Restaurer l’original",
    "studio.promptAI.original": "Prompt original",
    "studio.promptAI.optimizing": "Optimisation du prompt…",
    "studio.promptAI.enhanced": "Optimisé. Vous pouvez modifier le résultat avant de générer.",
    "studio.promptAI.fallback": "L’optimisation IA n’a pas été appliquée. Votre prompt original sera utilisé.",
    "studio.promptAI.disabled": "L’optimisation IA est désactivée. Votre prompt original sera utilisé.",
    "studio.promptAI.login": "Connectez-vous pour optimiser votre prompt.",
    "studio.promptAI.restored": "Prompt original restauré."
  },
  de: {
    "studio.promptAI.optimize": "Mit KI optimieren",
    "studio.promptAI.enhance": "Mit KI verbessern",
    "studio.promptAI.restore": "Original wiederherstellen",
    "studio.promptAI.original": "Original-Prompt",
    "studio.promptAI.optimizing": "Prompt wird optimiert…",
    "studio.promptAI.enhanced": "Optimiert. Du kannst das Ergebnis vor dem Generieren bearbeiten.",
    "studio.promptAI.fallback": "KI-Optimierung wurde nicht angewendet. Dein Original-Prompt wird verwendet.",
    "studio.promptAI.disabled": "KI-Optimierung ist deaktiviert. Dein Original-Prompt wird verwendet.",
    "studio.promptAI.login": "Melde dich an, um deinen Prompt zu optimieren.",
    "studio.promptAI.restored": "Original-Prompt wiederhergestellt."
  },
  it: {
    "studio.promptAI.optimize": "Ottimizza con IA",
    "studio.promptAI.enhance": "Migliora con IA",
    "studio.promptAI.restore": "Ripristina originale",
    "studio.promptAI.original": "Prompt originale",
    "studio.promptAI.optimizing": "Ottimizzazione del prompt…",
    "studio.promptAI.enhanced": "Ottimizzato. Puoi modificare il risultato prima di generare.",
    "studio.promptAI.fallback": "L’ottimizzazione IA non è stata applicata. Verrà usato il prompt originale.",
    "studio.promptAI.disabled": "L’ottimizzazione IA è disattivata. Verrà usato il prompt originale.",
    "studio.promptAI.login": "Accedi per ottimizzare il prompt.",
    "studio.promptAI.restored": "Prompt originale ripristinato."
  },
  nl: {
    "studio.promptAI.optimize": "AI-optimalisatie",
    "studio.promptAI.enhance": "Verbeteren met AI",
    "studio.promptAI.restore": "Origineel herstellen",
    "studio.promptAI.original": "Originele prompt",
    "studio.promptAI.optimizing": "Prompt optimaliseren…",
    "studio.promptAI.enhanced": "Geoptimaliseerd. Je kunt het resultaat nog bewerken vóór het genereren.",
    "studio.promptAI.fallback": "AI-optimalisatie is niet toegepast. Je originele prompt wordt gebruikt.",
    "studio.promptAI.disabled": "AI-optimalisatie staat uit. Je originele prompt wordt gebruikt.",
    "studio.promptAI.login": "Log in om je prompt te optimaliseren.",
    "studio.promptAI.restored": "Originele prompt hersteld."
  },
  ru: {
    "studio.promptAI.optimize": "Улучшить с ИИ",
    "studio.promptAI.enhance": "ИИ-усиление",
    "studio.promptAI.restore": "Вернуть оригинал",
    "studio.promptAI.original": "Исходный промпт",
    "studio.promptAI.optimizing": "Оптимизация промпта…",
    "studio.promptAI.enhanced": "Готово. Вы можете отредактировать текст перед генерацией.",
    "studio.promptAI.fallback": "ИИ-оптимизация не применена. Будет использован исходный промпт.",
    "studio.promptAI.disabled": "ИИ-оптимизация отключена. Будет использован исходный промпт.",
    "studio.promptAI.login": "Войдите, чтобы оптимизировать промпт.",
    "studio.promptAI.restored": "Исходный промпт восстановлен."
  },
  ja: {
    "studio.promptAI.optimize": "AI 最適化",
    "studio.promptAI.enhance": "AI 強化",
    "studio.promptAI.restore": "元に戻す",
    "studio.promptAI.original": "元のプロンプト",
    "studio.promptAI.optimizing": "プロンプトを最適化中…",
    "studio.promptAI.enhanced": "最適化しました。生成前に内容を編集できます。",
    "studio.promptAI.fallback": "AI 最適化は適用されませんでした。元のプロンプトを使用します。",
    "studio.promptAI.disabled": "AI 最適化はオフです。元のプロンプトを使用します。",
    "studio.promptAI.login": "プロンプトを最適化するにはログインしてください。",
    "studio.promptAI.restored": "元のプロンプトに戻しました。"
  },
  ko: {
    "studio.promptAI.optimize": "AI 최적화",
    "studio.promptAI.enhance": "AI 향상",
    "studio.promptAI.restore": "원본 복원",
    "studio.promptAI.original": "원본 프롬프트",
    "studio.promptAI.optimizing": "프롬프트 최적화 중…",
    "studio.promptAI.enhanced": "최적화 완료. 생성 전에 결과를 수정할 수 있습니다.",
    "studio.promptAI.fallback": "AI 최적화가 적용되지 않았습니다. 원본 프롬프트가 사용됩니다.",
    "studio.promptAI.disabled": "AI 최적화가 꺼져 있습니다. 원본 프롬프트가 사용됩니다.",
    "studio.promptAI.login": "프롬프트를 최적화하려면 로그인하세요.",
    "studio.promptAI.restored": "원본 프롬프트를 복원했습니다."
  },
  vi: {
    "studio.promptAI.optimize": "Tối ưu AI",
    "studio.promptAI.enhance": "Nâng cao AI",
    "studio.promptAI.restore": "Khôi phục bản gốc",
    "studio.promptAI.original": "Prompt gốc",
    "studio.promptAI.optimizing": "Đang tối ưu prompt…",
    "studio.promptAI.enhanced": "Đã tối ưu. Bạn có thể chỉnh sửa trước khi tạo.",
    "studio.promptAI.fallback": "Không áp dụng tối ưu AI. Prompt gốc của bạn sẽ được dùng.",
    "studio.promptAI.disabled": "Tối ưu AI đang tắt. Prompt gốc của bạn sẽ được dùng.",
    "studio.promptAI.login": "Đăng nhập để tối ưu prompt.",
    "studio.promptAI.restored": "Đã khôi phục prompt gốc."
  },
  th: {
    "studio.promptAI.optimize": "ปรับแต่งด้วย AI",
    "studio.promptAI.enhance": "เสริมพรอมต์ด้วย AI",
    "studio.promptAI.restore": "คืนค่าเดิม",
    "studio.promptAI.original": "พรอมต์ต้นฉบับ",
    "studio.promptAI.optimizing": "กำลังปรับแต่งพรอมต์…",
    "studio.promptAI.enhanced": "ปรับแต่งแล้ว คุณสามารถแก้ไขต่อก่อนสร้างได้",
    "studio.promptAI.fallback": "ไม่ได้ใช้การปรับแต่งด้วย AI ระบบจะใช้พรอมต์เดิมของคุณ",
    "studio.promptAI.disabled": "ปิดการปรับแต่งด้วย AI อยู่ ระบบจะใช้พรอมต์เดิมของคุณ",
    "studio.promptAI.login": "เข้าสู่ระบบเพื่อปรับแต่งพรอมต์",
    "studio.promptAI.restored": "คืนค่าพรอมต์ต้นฉบับแล้ว"
  },
  ar: {
    "studio.promptAI.optimize": "تحسين بالذكاء الاصطناعي",
    "studio.promptAI.enhance": "تعزيز بالذكاء الاصطناعي",
    "studio.promptAI.restore": "استعادة النص الأصلي",
    "studio.promptAI.original": "الوصف الأصلي",
    "studio.promptAI.optimizing": "جارٍ تحسين الوصف…",
    "studio.promptAI.enhanced": "تم التحسين. يمكنك تعديل النتيجة قبل الإنشاء.",
    "studio.promptAI.fallback": "لم يُطبَّق التحسين بالذكاء الاصطناعي. سيتم استخدام وصفك الأصلي.",
    "studio.promptAI.disabled": "التحسين بالذكاء الاصطناعي معطّل. سيتم استخدام وصفك الأصلي.",
    "studio.promptAI.login": "سجّل الدخول لتحسين الوصف.",
    "studio.promptAI.restored": "تمت استعادة الوصف الأصلي."
  },
  he: {
    "studio.promptAI.optimize": "אופטימיזציה ב-AI",
    "studio.promptAI.enhance": "שיפור ב-AI",
    "studio.promptAI.restore": "שחזור מקור",
    "studio.promptAI.original": "הנחיה מקורית",
    "studio.promptAI.optimizing": "משפרים את ההנחיה…",
    "studio.promptAI.enhanced": "שופר בהצלחה. ניתן לערוך את התוצאה לפני היצירה.",
    "studio.promptAI.fallback": "אופטימיזציית AI לא הוחלה. תיעשה שימוש בהנחיה המקורית.",
    "studio.promptAI.disabled": "אופטימיזציית AI כבויה. תיעשה שימוש בהנחיה המקורית.",
    "studio.promptAI.login": "התחברו כדי לשפר את ההנחיה.",
    "studio.promptAI.restored": "ההנחיה המקורית שוחזרה."
  }
};
