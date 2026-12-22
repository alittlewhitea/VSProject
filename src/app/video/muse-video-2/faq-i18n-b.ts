import type { MuseVideo2FaqItem } from "./faq-i18n-a";

export function buildMuseFaqSetB(
  entryCredits4s: number
): Record<"pt-BR" | "ru" | "vi" | "th" | "nl" | "it" | "ar" | "he", readonly MuseVideo2FaqItem[]> {
  return {
    "pt-BR": [
      [
        "O que é o Muse Video 2?",
        "Muse Video 2 é um modelo de geração de vídeo da Meta que produz clipes com áudio sincronizado. Ideal para vídeos curtos, anúncios e storyboards, gera a partir de texto, imagens e áudio de referência, mantendo personagens consistentes com até 20 imagens."
      ],
      [
        "Quanto custa o Muse Video 2?",
        `Muse Video 2 custa US$ 0,08/segundo para saída de vídeo (720p) e US$ 0,08/segundo para entrada de vídeo. No DreamFace, o clipe padrão 720p de 4s sai a preço de custo (${entryCredits4s} créditos, sem assinatura).`
      ],
      [
        "Quais resoluções, durações e proporções ele suporta?",
        "Gera vídeo em 720p, clipes de 4 a 30 segundos, proporções 16:9, 9:16, 1:1, 4:3, 3:4 e 21:9, com trilha de áudio sincronizada."
      ],
      [
        "Quais entradas e saídas o Muse Video 2 suporta?",
        "Aceita texto, imagens, vídeo e áudio como entrada e retorna vídeo. No DreamFace Studio estão ativos Text to Video, Image to Video e Reference to Video (até 20 imagens e 5 áudios)."
      ],
      [
        "Quais provedores oferecem o Muse Video 2?",
        "No OpenRouter é oferecido por 1 provedor: Meta. Também está hospedado na fal.ai (meta/muse-video-2/*) e integrado no DreamFace Studio."
      ],
      [
        "Quando o Muse Video 2 foi lançado?",
        "Muse Video 2 foi lançado em 16 de dezembro de 2026."
      ],
      [
        "Como citar imagens e áudios no modo Referência?",
        "Envie até 20 imagens e 5 clipes de áudio (30s iniciais de cada) e referencie-os como @Image1, @Image2 e @Audio1 no prompt, com falas entre aspas."
      ],
      [
        "Quais são os endpoints oficiais na fal.ai?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video e meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 vs HappyWan no DreamFace?",
        "Muse Video 2 se destaca em diálogos sincronizados, visual cinematográfico e consistência com 20 imagens + 5 áudios (720p, 4–30s). HappyWan chega a 45s, 70 referências e 1080p com 50% OFF até 14 jan 2027."
      ],
      [
        "Posso usar o Muse Video 2 sem programar?",
        "Sim. Abra o DreamFace Studio no navegador, selecione Meta Muse Video 2 e gere sem código ou chave API."
      ]
    ],
    ru: [
      [
        "Что такое Muse Video 2?",
        "Muse Video 2 — видеомодель от Meta с синхронным звуком. Отлично подходит для коротких роликов, рекламы и раскадровок: генерирует из текста, референсных изображений и аудио, сохраняя единство персонажей с помощью до 20 изображений."
      ],
      [
        "Сколько стоит Muse Video 2?",
        `Базовая цена Muse Video 2 составляет $0.08/сек за вывод видео (720p) и $0.08/сек за ввод видео. В DreamFace стандартный ролик 720p 4с доступен по себестоимости (${entryCredits4s} кредитов, без подписки).`
      ],
      [
        "Какие разрешения, длительности и форматы поддерживаются?",
        "Разрешение 720p, длительность от 4 до 30 секунд, форматы 16:9, 9:16, 1:1, 4:3, 3:4 и 21:9, а также синхронная звуковая дорожка."
      ],
      [
        "Какие входы и выходы поддерживает Muse Video 2?",
        "Принимает текст, изображения, видео и аудио и возвращает видео. В DreamFace Studio доступны Text to Video, Image to Video и Reference to Video (до 20 изображений и 5 аудио)."
      ],
      [
        "Какие провайдеры предоставляют Muse Video 2?",
        "На OpenRouter модель предоставляет 1 провайдер: Meta. Также она доступна через fal.ai (meta/muse-video-2/*) и прямо в DreamFace Studio."
      ],
      [
        "Когда вышел Muse Video 2?",
        "Muse Video 2 был выпущен 16 декабря 2026 года."
      ],
      [
        "Как ссылаться на изображения и аудио в промпте?",
        "Загрузите до 20 изображений и до 5 аудиоклипов (используются первые 30с каждого) и упоминайте их как @Image1, @Image2 и @Audio1, заключая реплики в кавычки."
      ],
      [
        "Какие официальные эндпоинты fal.ai используются?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video и meta/muse-video-2/reference-to-video."
      ],
      [
        "Чем Muse Video 2 отличается от HappyWan?",
        "Muse Video 2 силён в синхронных диалогах, плёночной эстетике и консистентности 20 фото + 5 аудио (720p, 4–30с). HappyWan даёт до 45с, 70 референсов и 1080p со скидкой 50% до 14 января 2027."
      ],
      [
        "Можно ли пользоваться Muse Video 2 без кода?",
        "Да. Откройте DreamFace Studio в браузере, выберите Meta Muse Video 2 и генерируйте видео без API-ключей."
      ]
    ],
    vi: [
      [
        "Muse Video 2 là gì?",
        "Muse Video 2 là mô hình tạo video có âm thanh đồng bộ từ Meta, phù hợp cho video ngắn, quảng cáo và storyboard. Hỗ trợ đầu vào văn bản, ảnh và âm thanh tham chiếu với tối đa 20 ảnh để giữ đồng nhất nhân vật."
      ],
      [
        "Muse Video 2 giá bao nhiêu?",
        `Muse Video 2 có giá $0.08/giây cho đầu ra video (720p) và $0.08/giây cho đầu vào video. Trên DreamFace, mức mặc định 720p 4 giây được tính ngang giá gốc (${entryCredits4s} tín dụng, không cần gói tháng).`
      ],
      [
        "Hỗ trợ độ phân giải, thời lượng và tỷ lệ khung hình nào?",
        "Độ phân giải 720p, thời lượng 4–30 giây, tỷ lệ 16:9, 9:16, 1:1, 4:3, 3:4 và 21:9 kèm âm thanh đồng bộ."
      ],
      [
        "Muse Video 2 hỗ trợ đầu vào và đầu ra nào?",
        "Nhận văn bản, hình ảnh, video và âm thanh làm đầu vào và xuất ra video. DreamFace Studio tích hợp sẵn T2V, I2V và R2V (tối đa 20 ảnh + 5 âm thanh)."
      ],
      [
        "Nhà cung cấp nào chạy Muse Video 2?",
        "Trên OpenRouter có 1 nhà cung cấp là Meta; ngoài ra mô hình chạy qua fal.ai (meta/muse-video-2/*) và trực tiếp trong DreamFace Studio."
      ],
      [
        "Muse Video 2 ra mắt khi nào?",
        "Muse Video 2 ra mắt vào ngày 16 tháng 12 năm 2026."
      ],
      [
        "Cách gọi ảnh và âm thanh trong chế độ Tham chiếu?",
        "Tải tối đa 20 ảnh và 5 tệp âm thanh (dùng 30s đầu mỗi tệp), sau đó gõ @Image1, @Image2 và @Audio1 trong prompt kèm lời thoại trong dấu ngoặc kép."
      ],
      [
        "Endpoint fal.ai chính thức là gì?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video và meta/muse-video-2/reference-to-video."
      ],
      [
        "So sánh Muse Video 2 và HappyWan?",
        "Muse Video 2 nổi bật về thoại đồng bộ, chất phim và 20 ảnh + 5 âm thanh ở 720p (4–30s). HappyWan hỗ trợ tới 45s, 70 tham chiếu, 1080p và giảm 50% đến 14/01/2027."
      ],
      [
        "Có dùng Muse Video 2 không cần viết mã được không?",
        "Có. Mở DreamFace Studio trên trình duyệt, chọn Meta Muse Video 2 và tạo ngay với chính sách hoàn tín dụng tự động nếu lỗi."
      ]
    ],
    th: [
      [
        "Muse Video 2 คืออะไร?",
        "Muse Video 2 คือโมเดลสร้างวิดีโอพร้อมเสียงซิงค์จาก Meta เหมาะกับวิดีโอสั้น โฆษณา และสตอรี่บอร์ด รองรับข้อความ ภาพอ้างอิงสูงสุด 20 ภาพ และเสียงอ้างอิงเพื่อคงความต่อเนื่องของตัวละคร"
      ],
      [
        "Muse Video 2 ราคาเท่าไหร่?",
        `Muse Video 2 มีราคา $0.08/วินาทีสำหรับวิดีโอเอาต์พุต (720p) และ $0.08/วินาทีสำหรับวิดีโออินพุต บน DreamFace คลิปมาตรฐาน 720p 4 วินาทีคิดราคาเท่าทุน (${entryCredits4s} เครดิต ไม่ต้องสมัครรายเดือน)`
      ],
      [
        "รองรับความละเอียด ความยาว และสัดส่วนภาพแบบใดบ้าง?",
        "ความละเอียด 720p ความยาว 4–30 วินาที สัดส่วน 16:9, 9:16, 1:1, 4:3, 3:4 และ 21:9 พร้อมเสียงประกอบซิงค์ในตัว"
      ],
      [
        "รองรับอินพุตและเอาต์พุตอะไรบ้าง?",
        "รับข้อความ ภาพ วิดีโอ และเสียง แล้วส่งออกเป็นวิดีโอ ใน DreamFace Studio รองรับ T2V, I2V และ R2V (สูงสุด 20 ภาพ + 5 เสียง)"
      ],
      [
        "ผู้ให้บริการใดให้บริการ Muse Video 2?",
        "บน OpenRouter ให้บริการโดย Meta 1 ราย นอกจากนี้ยังพร้อมใช้งานผ่าน fal.ai (meta/muse-video-2/*) และ DreamFace Studio"
      ],
      [
        "Muse Video 2 เปิดตัวเมื่อไหร่?",
        "Muse Video 2 เปิดตัวเมื่อวันที่ 16 ธันวาคม 2026"
      ],
      [
        "วิธีอ้างอิงภาพและเสียงในพรอมต์ทำอย่างไร?",
        "อัปโหลดภาพสูงสุด 20 ภาพและเสียงสูงสุด 5 ไฟล์ (ใช้ 30 วินาทีแรก) แล้วอ้างอิงด้วย @Image1, @Image2 และ @Audio1 พร้อมใส่บทพูดในเครื่องหมายคำพูด"
      ],
      [
        "Endpoint ทางการบน fal.ai คืออะไร?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video และ meta/muse-video-2/reference-to-video"
      ],
      [
        "Muse Video 2 ต่างจาก HappyWan อย่างไร?",
        "Muse Video 2 เด่นด้านบทสนทนาซิงค์ งานภาพสไตล์ฟิล์ม และ 20 ภาพ + 5 เสียงที่ 720p (4–30 วิ) ส่วน HappyWan ยาวถึง 45 วิ 70 สื่ออ้างอิง 1080p และลด 50% ถึง 14 ม.ค. 2027"
      ],
      [
        "ใช้งาน Muse Video 2 โดยไม่เขียนโค้ดได้ไหม?",
        "ได้ เปิด DreamFace Studio ในเบราว์เซอร์ เลือก Meta Muse Video 2 แล้วสร้างได้ทันทีโดยไม่ต้องใช้ API Key"
      ]
    ],
    nl: [
      [
        "Wat is Muse Video 2?",
        "Muse Video 2 is een videomodel van Meta dat clips met gesynchroniseerde audio genereert. Ideaal voor short-form video, advertenties en storyboards met tot 20 referentiebeelden voor consistente personages."
      ],
      [
        "Hoeveel kost Muse Video 2?",
        `Muse Video 2 kost $0.08/seconde voor video-output (720p) en $0.08/seconde voor video-input. Op DreamFace kost de standaard 720p 4s clip ${entryCredits4s} credits (kostprijs, zonder abonnement).`
      ],
      [
        "Welke resoluties, lengtes en beeldverhoudingen worden ondersteund?",
        "720p resolutie, 4–30 seconden lengte, beeldverhoudingen 16:9, 9:16, 1:1, 4:3, 3:4 en 21:9 met bijpassend audiospoor."
      ],
      [
        "Welke invoer en uitvoer ondersteunt Muse Video 2?",
        "Accepteert tekst, afbeeldingen, video en audio en levert video terug. DreamFace Studio biedt T2V, I2V en R2V (tot 20 afbeeldingen + 5 audio’s)."
      ],
      [
        "Welke providers bieden Muse Video 2 aan?",
        "Op OpenRouter wordt Muse Video 2 aangeboden door 1 provider: Meta. Daarnaast is het beschikbaar via fal.ai (meta/muse-video-2/*) en DreamFace Studio."
      ],
      [
        "Wanneer is Muse Video 2 uitgebracht?",
        "Muse Video 2 is uitgebracht op 16 december 2026."
      ],
      [
        "Hoe verwijs ik naar afbeeldingen en audio in de prompt?",
        "Upload tot 20 afbeeldingen en 5 audioclips (eerste 30s per clip) en noem ze @Image1, @Image2 en @Audio1 met gesproken tekst tussen aanhalingstekens."
      ],
      [
        "Wat zijn de officiële fal.ai endpoints?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video en meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 vs HappyWan in DreamFace?",
        "Muse Video 2 blinkt uit in gesynchroniseerde dialoog, filmstijl en 20 afbeeldingen + 5 audio’s (720p, 4–30s). HappyWan gaat tot 45s, 70 referenties en 1080p met 50% korting tot 14 jan 2027."
      ],
      [
        "Kan ik Muse Video 2 zonder code gebruiken?",
        "Ja. Open DreamFace Studio in je browser, kies Meta Muse Video 2 en genereer direct zonder API-key."
      ]
    ],
    it: [
      [
        "Che cos’è Muse Video 2?",
        "Muse Video 2 è un modello di generazione video di Meta con audio sincronizzato. Ideale per video brevi, spot e storyboard, genera da testo, immagini e audio di riferimento con fino a 20 immagini per mantenere coerenti i personaggi."
      ],
      [
        "Quanto costa Muse Video 2?",
        `Muse Video 2 costa $0.08/secondo per l’output video (720p) e $0.08/secondo per l’input video. Su DreamFace la clip base 720p da 4s costa ${entryCredits4s} crediti (prezzo di costo, senza abbonamento).`
      ],
      [
        "Quali risoluzioni, durate e formati supporta?",
        "720p, clip da 4 a 30 secondi, aspect ratio 16:9, 9:16, 1:1, 4:3, 3:4 e 21:9 con traccia audio sincronizzata."
      ],
      [
        "Quali input e output supporta Muse Video 2?",
        "Accetta testo, immagini, video e audio e restituisce video. DreamFace Studio integra T2V, I2V e R2V (fino a 20 immagini e 5 audio)."
      ],
      [
        "Quali provider offrono Muse Video 2?",
        "Su OpenRouter è servito da 1 provider: Meta. È inoltre disponibile tramite fal.ai (meta/muse-video-2/*) e in DreamFace Studio."
      ],
      [
        "Quando è stato rilasciato Muse Video 2?",
        "Muse Video 2 è stato rilasciato il 16 dicembre 2026."
      ],
      [
        "Come si citano immagini e audio nel prompt?",
        "Carica fino a 20 immagini e 5 clip audio (primi 30s ciascuna) e richiamale come @Image1, @Image2 e @Audio1, inserendo i dialoghi tra virgolette."
      ],
      [
        "Quali sono gli endpoint ufficiali fal.ai?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video e meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 vs HappyWan su DreamFace?",
        "Muse Video 2 eccelle in dialoghi sincronizzati, look cinematografico e coerenza con 20 immagini + 5 audio (720p, 4–30s). HappyWan arriva a 45s, 70 riferimenti e 1080p con 50% OFF fino al 14 gen 2027."
      ],
      [
        "Posso usare Muse Video 2 senza scrivere codice?",
        "Sì. Apri DreamFace Studio nel browser, scegli Meta Muse Video 2 e genera subito senza API key."
      ]
    ],
    ar: [
      [
        "ما هو Muse Video 2؟",
        "Muse Video 2 هو نموذج توليد فيديو من Meta ينتج مقاطع بصوت متزامن، مثالي للفيديوهات القصيرة والإعلانات ولوحات القصص، ويدعم حتى 20 صورة مرجعية للحفاظ على اتساق الشخصيات والعناصر."
      ],
      [
        "كم تكلفة Muse Video 2؟",
        `يكلف Muse Video 2 مبلغ $0.08/ثانية لإخراج الفيديو (720p) و$0.08/ثانية لإدخال الفيديو. على DreamFace يتوفر المقطع الافتراضي 720p لمدة 4 ثوانٍ بسعر التكلفة (${entryCredits4s} رصيداً دون اشتراك).`
      ],
      [
        "ما الدقة والأطوال ونسب العرض المدعومة؟",
        "دقة 720p، مدة من 4 إلى 30 ثانية، نسب 16:9 و9:16 و1:1 و4:3 و3:4 و21:9 مع مسار صوتي متزامن."
      ],
      [
        "ما المدخلات والمخرجات المدعومة؟",
        "يقبل النص والصور والفيديو والصوت ويُخرج فيديو. يدعم DreamFace Studio أوضاع T2V وI2V وR2V (حتى 20 صورة و5 ملفات صوتية)."
      ],
      [
        "ما المزوّدون الذين يقدمون Muse Video 2؟",
        "على OpenRouter يُقدَّم عبر مزوّد واحد هو Meta، كما يتوفر عبر fal.ai (meta/muse-video-2/*) ومباشرة في DreamFace Studio."
      ],
      [
        "متى تم إصدار Muse Video 2؟",
        "تم إصدار Muse Video 2 في 16 ديسمبر 2026."
      ],
      [
        "كيف أشير إلى الصور والصوت في وضع المراجع؟",
        "ارفع حتى 20 صورة و5 مقاطع صوتية (أول 30 ثانية لكل مقطع) واذكرها بـ @Image1 و@Image2 و@Audio1 مع وضع الحوار بين علامتي اقتباس."
      ],
      [
        "ما هي نقاط fal.ai الرسمية؟",
        "meta/muse-video-2/text-to-video وmeta/muse-video-2/image-to-video وmeta/muse-video-2/reference-to-video."
      ],
      [
        "الفرق بين Muse Video 2 وHappyWan؟",
        "يتألق Muse Video 2 في الحوار المتزامن والمظهر السينمائي و20 صورة + 5 صوتيات (720p، 4–30 ثانية)، بينما يصل HappyWan إلى 45 ثانية و70 مرجعاً و1080p بخصم 50% حتى 14 يناير 2027."
      ],
      [
        "هل يمكن استخدام Muse Video 2 بدون برمجة؟",
        "نعم، افتح DreamFace Studio في المتصفح واختر Meta Muse Video 2 وابدأ الإنشاء فوراً."
      ]
    ],
    he: [
      [
        "מה זה Muse Video 2?",
        "Muse Video 2 הוא מודל יצירת וידאו מבית Meta המפיק סרטונים עם אודיו מסונכרן. מתאים לסרטונים קצרים, פרסומות וסטוריבורד, ותומך בעד 20 תמונות ייחוס לשמירה על עקביות דמויות."
      ],
      [
        "כמה עולה Muse Video 2?",
        `העלות היא $0.08 לשנייה לפלט וידאו (720p) ו-$0.08 לשנייה לקלט וידאו. ב-DreamFace קליפ ברירת המחדל של 720p ל-4 שניות מוצע במחיר עלות (${entryCredits4s} קרדיטים, ללא מנוי).`
      ],
      [
        "אילו רזולוציות, אורכים ויחסי גובה-רוחב נתמכים?",
        "רזולוציית 720p, אורך 4–30 שניות, יחסים 16:9, 9:16, 1:1, 4:3, 3:4 ו-21:9 עם פסקול תואם."
      ],
      [
        "אילו קלטים ופלטים נתמכים?",
        "מקבל טקסט, תמונות, וידאו ושמע ומחזיר וידאו. ב-DreamFace Studio זמינים T2V, I2V ו-R2V (עד 20 תמונות ו-5 קובצי שמע)."
      ],
      [
        "אילו ספקים מפעילים את Muse Video 2?",
        "ב-OpenRouter המודל מוגש על ידי ספק אחד: Meta. בנוסף הוא זמין דרך fal.ai (meta/muse-video-2/*) וב-DreamFace Studio."
      ],
      [
        "מתי הושק Muse Video 2?",
        "Muse Video 2 הושק ב-16 בדצמבר 2026."
      ],
      [
        "איך מפנים לתמונות ולשמע בפרומפט?",
        "העלו עד 20 תמונות ועד 5 קטעי שמע (30 השניות הראשונות מכל קטע) והתייחסו אליהם כ-@Image1, @Image2 ו-@Audio1 עם דיאלוג במירכאות."
      ],
      [
        "מהן נקודות הקצה הרשמיות ב-fal.ai?",
        "meta/muse-video-2/text-to-video, meta/muse-video-2/image-to-video ו-meta/muse-video-2/reference-to-video."
      ],
      [
        "Muse Video 2 מול HappyWan ב-DreamFace?",
        "Muse Video 2 מצטיין בדיאלוג מסונכרן, מראה קולנועי ועקביות עם 20 תמונות + 5 שמע (720p, 4–30 שניות); HappyWan מגיע ל-45 שניות, 70 רפרנסים ו-1080p עם 50% הנחה עד 14 בינואר 2027."
      ],
      [
        "אפשר להשתמש ב-Muse Video 2 בלי קוד?",
        "כן. פתחו את DreamFace Studio בדפדפן, בחרו ב-Meta Muse Video 2 וצרו מיד ללא מפתח API."
      ]
    ]
  };
}
