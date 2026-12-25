import type { Locale } from "../i18n/routing";

type Messages = Record<string, string>;

export const studioFalErrorMessages: Partial<Record<Locale, Messages>> = {
  en: {
    "studio.error.referenceSubjectNotVisible": "We could not find a clearly visible subject in the reference image. Please use a clearer image with the face or subject visible and try again.",
    "studio.error.imageTooLarge": "The reference image dimensions are too large. Please use an image within 4096×4096px and try again."
  },
  "zh-CN": {
    "studio.error.referenceSubjectNotVisible": "参考图中没有识别到清晰可见的主体。请换一张脸部或主体更清楚的图片后再试。",
    "studio.error.imageTooLarge": "参考图片像素尺寸过大，请使用 4096×4096 像素以内的图片后重试。"
  },
  "zh-TW": {
    "studio.error.imageTooLarge": "參考圖片像素尺寸過大，請使用 4096×4096 像素以內的圖片後重試。"
  },
  "pt-BR": {
    "studio.error.referenceSubjectNotVisible": "Não encontramos um assunto claramente visível na imagem de referência. Use uma imagem mais nítida, com o rosto ou assunto visível, e tente novamente.",
    "studio.error.imageTooLarge": "As dimensões da imagem de referência são muito grandes. Use uma imagem de até 4096×4096px e tente novamente."
  },
  ru: {
    "studio.error.referenceSubjectNotVisible": "Не удалось найти чётко видимый объект на референсном изображении. Используйте более ясное изображение с видимым лицом или объектом и попробуйте снова.",
    "studio.error.imageTooLarge": "Размеры референсного изображения слишком велики. Используйте изображение не больше 4096×4096 пикселей и попробуйте снова."
  },
  vi: {
    "studio.error.referenceSubjectNotVisible": "Không tìm thấy chủ thể rõ ràng trong ảnh tham chiếu. Hãy dùng ảnh rõ hơn, có khuôn mặt hoặc chủ thể dễ nhìn, rồi thử lại.",
    "studio.error.imageTooLarge": "Kích thước ảnh tham chiếu quá lớn. Hãy dùng ảnh trong giới hạn 4096×4096px rồi thử lại."
  },
  de: {
    "studio.error.referenceSubjectNotVisible": "Im Referenzbild wurde kein klar erkennbares Motiv gefunden. Bitte verwende ein klareres Bild mit sichtbarem Gesicht oder Motiv und versuche es erneut.",
    "studio.error.imageTooLarge": "Die Abmessungen des Referenzbildes sind zu groß. Bitte verwende ein Bild mit maximal 4096×4096px und versuche es erneut."
  },
  fr: {
    "studio.error.referenceSubjectNotVisible": "Aucun sujet clairement visible n'a été détecté dans l'image de référence. Utilisez une image plus nette avec le visage ou le sujet visible, puis réessayez.",
    "studio.error.imageTooLarge": "Les dimensions de l'image de référence sont trop grandes. Utilisez une image d'au maximum 4096×4096px et réessayez."
  },
  ja: {
    "studio.error.imageTooLarge": "参照画像の解像度が大きすぎます。4096×4096px以内の画像を使用して再試行してください。"
  },
  th: {
    "studio.error.imageTooLarge": "ขนาดพิกเซลของภาพอ้างอิงใหญ่เกินไป โปรดใช้ภาพที่มีขนาดไม่เกิน 4096×4096px แล้วลองอีกครั้ง"
  },
  nl: {
    "studio.error.imageTooLarge": "De afmetingen van de referentieafbeelding zijn te groot. Gebruik een afbeelding van maximaal 4096×4096px en probeer het opnieuw."
  },
  he: {
    "studio.error.imageTooLarge": "ממדי תמונת הייחוס גדולים מדי. השתמש בתמונה בגודל של עד 4096×4096 פיקסלים ונסה שוב."
  },
  ko: {
    "studio.error.imageTooLarge": "참고 이미지의 해상도가 너무 큽니다. 4096×4096px 이내의 이미지를 사용하여 다시 시도해 주세요."
  },
  es: {
    "studio.error.imageTooLarge": "Las dimensiones de la imagen de referencia son demasiado grandes. Usa una imagen de hasta 4096×4096px e inténtalo de nuevo."
  },
  it: {
    "studio.error.imageTooLarge": "Le dimensioni dell'immagine di riferimento sono troppo grandi. Usa un'immagine fino a 4096×4096px e riprova."
  },
  ar: {
    "studio.error.imageTooLarge": "أبعاد الصورة المرجعية كبيرة جدًا. يرجى استخدام صورة بحد أقصى 4096×4096 بكسل والمحاولة مرة أخرى."
  }
};
