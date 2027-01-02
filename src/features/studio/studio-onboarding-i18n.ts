import type { Locale } from "../../i18n/routing";

export type StudioOnboardingCopy = {
  guestBadge: string;
  guestText: string;
  guestCta: string;
  guestDismiss: string;
  authBadge: string;
  authPetTitle: string;
  authPetSubtitle: string;
  welcomeBadgeWithCredits: string;
  welcomeBadgeDefault: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeCardInstantImageTitle: string;
  welcomeCardInstantImageDesc: string;
  welcomeCardInstantImageBadge: string;
  welcomeCardInstantVideoTitle: string;
  welcomeCardInstantVideoDesc: string;
  welcomeCardInstantVideoBadge: string;
  welcomeCardPetTitle: string;
  welcomeCardPetDesc: string;
  welcomeCardPetBadge: string;
  welcomeCardI2VTitle: string;
  welcomeCardI2VDesc: string;
  welcomeCardAvatarTitle: string;
  welcomeCardAvatarDesc: string;
  welcomeSkip: string;
  welcomeClose: string;
};

const EN: StudioOnboardingCopy = {
  guestBadge: "FREE START",
  guestText: "Sign in with Google or Gmail to unlock starter credits and save your creations.",
  guestCta: "Sign in free",
  guestDismiss: "Dismiss",
  authBadge: "Free starter credits for eligible Google & Gmail sign-ups",
  authPetTitle: "Sign in to animate your pet",
  authPetSubtitle: "We will start generating your pet video automatically right after sign-in.",
  welcomeBadgeWithCredits: "{credits} credits ready",
  welcomeBadgeDefault: "Welcome to DreamFace Studio",
  welcomeTitle: "Create your first result in 10 seconds",
  welcomeSubtitle: "Start immediately with a pre-filled prompt (no upload needed) or animate your own photo.",
  welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 credits",
  welcomeCardInstantImageDesc: "No upload needed · Pre-filled editorial poster prompt ready for 1-click generation",
  welcomeCardInstantImageBadge: "1-CLICK",
  welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3s Draft (20 cr)",
  welcomeCardInstantVideoDesc: "No upload needed · Download 480p Draft directly or 1-click upgrade to 1080p within 14 days",
  welcomeCardInstantVideoBadge: "NEW",
  welcomeCardPetTitle: "Pet Sing & Dance",
  welcomeCardPetDesc: "Upload 1 pet photo · Pick a style · Instant singing & dancing video",
  welcomeCardPetBadge: "HOT",
  welcomeCardI2VTitle: "Image to Video",
  welcomeCardI2VDesc: "Animate any portrait, product, or scene with native synced audio",
  welcomeCardAvatarTitle: "Talking Avatar",
  welcomeCardAvatarDesc: "Turn any photo into a realistic speaking presenter in seconds",
  welcomeSkip: "Explore Studio on my own",
  welcomeClose: "Close"
};

const ZH_CN: StudioOnboardingCopy = {
  guestBadge: "新人体验",
  guestText: "使用 Google 或 Gmail 登录即可领取新人体验积分并云端保存作品。",
  guestCta: "免费登录",
  guestDismiss: "关闭提示",
  authBadge: "使用 Google 或 Gmail 邮箱登录即享新账号免费体验积分",
  authPetTitle: "登录后立即生成宠物视频",
  authPetSubtitle: "完成登录后将自动接续上传并开始生成，无需重新选择。",
  welcomeBadgeWithCredits: "已有 {credits} 积分可用",
  welcomeBadgeDefault: "欢迎来到 DreamFace Studio",
  welcomeTitle: "10 秒出第一张作品，选一个直接开玩",
  welcomeSubtitle: "无需找图或写提示词，可一键生成体验，也可以上传自己的照片制作视频。",
  welcomeCardInstantImageTitle: "Meta Muse Image 2 · 仅 3 积分出大片",
  welcomeCardInstantImageDesc: "无需上传照片 · 已预填精选商业海报提示词，点进去直接生成",
  welcomeCardInstantImageBadge: "一键体验",
  welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3 秒草稿仅 20 积分",
  welcomeCardInstantVideoDesc: "无需上传照片 · 480p 草稿可直接下载，满意后 14 天内可一键升级 1080p 高清",
  welcomeCardInstantVideoBadge: "上新",
  welcomeCardPetTitle: "宠物唱歌跳舞",
  welcomeCardPetDesc: "上传 1 张宠物照 · 选 16 套热舞/唱歌模板 · 视频直出原声",
  welcomeCardPetBadge: "热门",
  welcomeCardI2VTitle: "图生视频",
  welcomeCardI2VDesc: "上传任意图片，一键生成带同步音效的高清动态视频",
  welcomeCardAvatarTitle: "AI 数字人开口",
  welcomeCardAvatarDesc: "单张人像配合文案或配音，快速生成自然口播视频",
  welcomeSkip: "我自己先随便逛逛",
  welcomeClose: "关闭"
};

const ZH_TW: StudioOnboardingCopy = {
  ...ZH_CN,
  guestBadge: "新人體驗",
  guestText: "使用 Google 或 Gmail 登入即可領取新人體驗積分並雲端儲存作品。",
  guestCta: "免費登入",
  guestDismiss: "關閉提示",
  authBadge: "使用 Google 或 Gmail 信箱登入即享新帳號免費體驗積分",
  authPetTitle: "登入後立即生成寵物影片",
  authPetSubtitle: "完成登入後將自動接續上傳並開始生成，無需重新選擇。",
  welcomeBadgeWithCredits: "已有 {credits} 積分可用",
  welcomeTitle: "10 秒出第一張作品，選一個直接開玩",
  welcomeSubtitle: "無需找圖或寫提示詞，可一鍵生成體驗，也可以上傳自己的照片製作影片。",
  welcomeCardInstantImageTitle: "Meta Muse Image 2 · 僅 3 點數出大片",
  welcomeCardInstantImageDesc: "無需上傳照片 · 已預填精選商業海報提示詞，點進去直接生成",
  welcomeCardInstantImageBadge: "一鍵體驗",
  welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3 秒草稿僅 20 點數",
  welcomeCardInstantVideoDesc: "無需上傳照片 · 480p 草稿可直接下載，滿意後 14 天內可一鍵升級 1080p 高畫質",
  welcomeCardInstantVideoBadge: "上新",
  welcomeCardPetTitle: "寵物唱歌跳舞",
  welcomeCardPetDesc: "上傳 1 張寵物照 · 選 16 套熱舞/唱歌範本 · 影片直出原聲",
  welcomeCardPetBadge: "熱門",
  welcomeCardI2VTitle: "圖生影片",
  welcomeCardI2VDesc: "上傳任意圖片，一鍵生成帶同步音效的高畫質動態影片",
  welcomeCardAvatarTitle: "AI 數位人開口",
  welcomeCardAvatarDesc: "單張人像配合文案或配音，快速生成自然口播影片",
  welcomeSkip: "我自己先逛逛",
  welcomeClose: "關閉"
};

const OVERRIDES: Partial<Record<Locale, Partial<StudioOnboardingCopy>>> = {
  ja: {
    guestBadge: "無料スタート",
    guestText: "Google または Gmail でログインして無料クレジットを受け取り、作品を保存しましょう。",
    guestCta: "無料でログイン",
    authBadge: "Google・Gmail ログインで新規無料スタータークレジット進呈",
    authPetTitle: "ログインしてペット動画を生成",
    authPetSubtitle: "ログイン後すぐに自動で動画生成を開始します。",
    welcomeBadgeWithCredits: "{credits} クレジット利用可能",
    welcomeTitle: "10秒で最初の作品を生成しましょう",
    welcomeSubtitle: "画像不要・入力済みプロンプトで今すぐ生成、または写真から動画を作成できます。",
    welcomeCardInstantImageTitle: "Meta Muse Image 2・3クレジット",
    welcomeCardInstantImageDesc: "画像不要 · 厳選プロンプト入力済みでワンクリック生成",
    welcomeCardInstantImageBadge: "1クリック",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview・3秒ドラフト 20クレジット",
    welcomeCardInstantVideoDesc: "画像不要 · 480pドラフトを直接保存、14日以内にワンクリックで1080pへ高画質化",
    welcomeCardInstantVideoBadge: "新登場",
    welcomeCardPetTitle: "ペット歌＆ダンス",
    welcomeCardPetDesc: "ペット写真を1枚アップ · 16種のスタイル · 歌って踊る動画を生成",
    welcomeCardPetBadge: "人気",
    welcomeCardI2VTitle: "画像から動画",
    welcomeCardI2VDesc: "人物や商品の写真からネイティブ音声付き動画を生成",
    welcomeCardAvatarTitle: "トーキングアバター",
    welcomeSkip: "自分で探索する",
    welcomeClose: "閉じる"
  },
  ko: {
    guestBadge: "무료 시작",
    guestText: "Google 또는 Gmail로 로그인하고 무료 크레딧을 받아 작품을 저장하세요.",
    guestCta: "무료 로그인",
    authBadge: "Google 또는 Gmail 가입 시 무료 스타터 크레딧 제공",
    authPetTitle: "로그인하고 반려동물 영상 생성",
    authPetSubtitle: "로그인 완료 즉시 자동으로 영상 생성이 시작됩니다.",
    welcomeBadgeWithCredits: "{credits} 크레딧 사용 가능",
    welcomeTitle: "10초 만에 첫 작품을 만들어 보세요",
    welcomeSubtitle: "사진 업로드 없이 미리 채워진 프롬프트로 바로 생성하거나, 내 사진으로 영상을 만드세요.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3크레딧",
    welcomeCardInstantImageDesc: "업로드 불필요 · 엄선된 포스터 프롬프트로 원클릭 생성",
    welcomeCardInstantImageBadge: "원클릭",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3초 초안 20크레딧",
    welcomeCardInstantVideoDesc: "업로드 불필요 · 480p 초안 바로 다운로드, 14일 내 1080p 원클릭 업그레이드",
    welcomeCardInstantVideoBadge: "신규",
    welcomeCardPetTitle: "반려동물 노래 & 댄스",
    welcomeCardPetDesc: "반려동물 사진 1장 업로드 · 스타일 선택 · 즉시 댄스/노래 영상 완성",
    welcomeCardPetBadge: "인기",
    welcomeCardI2VTitle: "이미지로 영상 만들기",
    welcomeCardI2VDesc: "인물·제품·풍경 사진에 자연스러운 움직임과 오디오 추가",
    welcomeCardAvatarTitle: "토킹 아바타",
    welcomeSkip: "직접 둘러보기",
    welcomeClose: "닫기"
  },
  es: {
    guestBadge: "GRATIS",
    guestText: "Inicia sesión con Google o Gmail para obtener créditos iniciales y guardar tus creaciones.",
    guestCta: "Entrar gratis",
    authBadge: "Créditos iniciales gratis con Google o Gmail",
    authPetTitle: "Inicia sesión para animar a tu mascota",
    authPetSubtitle: "Comenzaremos a generar tu video automáticamente justo después de iniciar sesión.",
    welcomeBadgeWithCredits: "{credits} créditos listos",
    welcomeTitle: "Crea tu primera obra en 10 segundos",
    welcomeSubtitle: "Empieza al instante con un prompt ya preparado (sin subir fotos) o anima tu propia imagen.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 créditos",
    welcomeCardInstantImageDesc: "Sin subir fotos · Prompt editorial listo para generar en 1 clic",
    welcomeCardInstantImageBadge: "1 CLIC",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · Borrador 3s (20 cr)",
    welcomeCardInstantVideoDesc: "Sin subir fotos · Descarga el borrador 480p o mejora a 1080p en 1 clic durante 14 días",
    welcomeCardInstantVideoBadge: "NUEVO",
    welcomeCardPetTitle: "Mascotas Cantan y Bailan",
    welcomeCardPetDesc: "Sube 1 foto de tu mascota · Elige estilo · Video cantando y bailando al instante",
    welcomeCardPetBadge: "TOP",
    welcomeCardI2VTitle: "Imagen a Video",
    welcomeCardI2VDesc: "Anima cualquier retrato, producto o escena con audio nativo sincronizado",
    welcomeCardAvatarTitle: "Avatar Hablante",
    welcomeSkip: "Explorar por mi cuenta",
    welcomeClose: "Cerrar"
  },
  fr: {
    guestBadge: "GRATUIT",
    guestText: "Connectez-vous avec Google ou Gmail pour débloquer des crédits gratuits et sauvegarder vos créations.",
    guestCta: "Connexion gratuite",
    authBadge: "Crédits de démarrage gratuits avec Google ou Gmail",
    authPetTitle: "Connectez-vous pour animer votre animal",
    authPetSubtitle: "La génération de votre vidéo démarrera automatiquement juste après la connexion.",
    welcomeBadgeWithCredits: "{credits} crédits prêts",
    welcomeTitle: "Créez votre premier rendu en 10 secondes",
    welcomeSubtitle: "Lancez instantanément un prompt prêt à l’emploi (sans upload) ou animez votre photo.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 crédits",
    welcomeCardInstantImageDesc: "Sans upload · Prompt affiche éditoriale prêt en 1 clic",
    welcomeCardInstantImageBadge: "1 CLIC",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · Brouillon 3s (20 cr)",
    welcomeCardInstantVideoDesc: "Sans upload · Téléchargez en 480p ou passez en 1080p en 1 clic pendant 14 jours",
    welcomeCardInstantVideoBadge: "NOUVEAU",
    welcomeCardPetTitle: "Animaux Chant & Danse",
    welcomeCardPetDesc: "Importez 1 photo · Choisissez un style · Vidéo musicale instantanée",
    welcomeCardPetBadge: "TOP",
    welcomeCardI2VTitle: "Image vers Vidéo",
    welcomeCardI2VDesc: "Animez tout portrait, produit ou scène avec audio natif synchronisé",
    welcomeCardAvatarTitle: "Avatar Parlant",
    welcomeSkip: "Explorer librement",
    welcomeClose: "Fermer"
  },
  de: {
    guestBadge: "GRATIS",
    guestText: "Mit Google oder Gmail anmelden, um Start-Credits freizuschalten und Werke zu speichern.",
    guestCta: "Kostenlos anmelden",
    authBadge: "Kostenlose Start-Credits mit Google oder Gmail",
    authPetTitle: "Anmelden & Haustier-Video erstellen",
    authPetSubtitle: "Dein Video wird direkt nach der Anmeldung automatisch gestartet.",
    welcomeBadgeWithCredits: "{credits} Credits bereit",
    welcomeTitle: "Erstelle dein erstes Ergebnis in 10 Sekunden",
    welcomeSubtitle: "Starte sofort mit einem fertigen Prompt (ohne Upload) oder animiere dein eigenes Foto.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 Credits",
    welcomeCardInstantImageDesc: "Kein Upload nötig · Fertiger Kampagnen-Prompt für 1-Klick-Start",
    welcomeCardInstantImageBadge: "1-KLICK",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3s Entwurf (20 Cr)",
    welcomeCardInstantVideoDesc: "Kein Upload nötig · 480p direkt laden oder in 14 Tagen per 1-Klick auf 1080p upgraden",
    welcomeCardInstantVideoBadge: "NEU",
    welcomeCardPetTitle: "Haustier Sing & Tanz",
    welcomeCardPetDesc: "1 Foto hochladen · Stil wählen · Sofortiges Sing- & Tanzvideo",
    welcomeCardPetBadge: "BELIEBT",
    welcomeCardI2VTitle: "Bild zu Video",
    welcomeCardI2VDesc: "Animiere Porträts, Produkte oder Szenen mit nativem Ton",
    welcomeCardAvatarTitle: "Sprechender Avatar",
    welcomeSkip: "Selbst erkunden",
    welcomeClose: "Schließen"
  },
  "pt-BR": {
    guestBadge: "GRÁTIS",
    guestText: "Entre com Google ou Gmail para liberar créditos iniciais e salvar suas criações.",
    guestCta: "Entrar grátis",
    authBadge: "Créditos iniciais grátis com Google ou Gmail",
    authPetTitle: "Entre para animar seu pet",
    authPetSubtitle: "Seu vídeo começará a ser gerado automaticamente logo após o login.",
    welcomeBadgeWithCredits: "{credits} créditos prontos",
    welcomeTitle: "Crie seu primeiro resultado em 10 segundos",
    welcomeSubtitle: "Comece na hora com um prompt pronto (sem upload) ou anime sua própria foto.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 créditos",
    welcomeCardInstantImageDesc: "Sem upload · Prompt editorial pronto para gerar em 1 clique",
    welcomeCardInstantImageBadge: "1 CLIQUE",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · Rascunho 3s (20 cr)",
    welcomeCardInstantVideoDesc: "Sem upload · Baixe o rascunho 480p ou atualize para 1080p em 1 clique em até 14 dias",
    welcomeCardInstantVideoBadge: "NOVO",
    welcomeCardPetTitle: "Pets Cantando e Dançando",
    welcomeCardPetDesc: "Envie 1 foto do pet · Escolha o estilo · Vídeo cantando e dançando na hora",
    welcomeCardPetBadge: "TOP",
    welcomeCardI2VTitle: "Imagem para Vídeo",
    welcomeCardI2VDesc: "Anime qualquer retrato, produto ou cena com áudio nativo sincronizado",
    welcomeCardAvatarTitle: "Avatar Falante",
    welcomeSkip: "Explorar por conta própria",
    welcomeClose: "Fechar"
  },
  ru: {
    guestBadge: "БЕСПЛАТНО",
    guestText: "Войдите через Google или Gmail, чтобы получить стартовые кредиты и сохранять проекты.",
    guestCta: "Войти бесплатно",
    authBadge: "Стартовые кредиты при входе через Google или Gmail",
    authPetTitle: "Войдите, чтобы оживить питомца",
    authPetSubtitle: "Генерация видео начнётся автоматически сразу после входа.",
    welcomeBadgeWithCredits: "Доступно {credits} кредитов",
    welcomeTitle: "Создайте первый результат за 10 секунд",
    welcomeSubtitle: "Запустите готовый промпт без загрузки фото или оживите собственный снимок.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 кредита",
    welcomeCardInstantImageDesc: "Без загрузки фото · Готовый рекламный промпт в 1 клик",
    welcomeCardInstantImageBadge: "1 КЛИК",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3с черновик (20 кр)",
    welcomeCardInstantVideoDesc: "Без загрузки фото · Скачайте 480p сразу или обновите до 1080p в 1 клик за 14 дней",
    welcomeCardInstantVideoBadge: "НОВОЕ",
    welcomeCardPetTitle: "Поющие и танцующие питомцы",
    welcomeCardPetDesc: "Загрузите 1 фото питомца · Выберите стиль · Видео с музыкой",
    welcomeCardPetBadge: "ХИТ",
    welcomeCardI2VTitle: "Изображение в видео",
    welcomeCardI2VDesc: "Оживите портрет, товар или сцену с синхронным звуком",
    welcomeCardAvatarTitle: "Говорящий аватар",
    welcomeSkip: "Осмотреться самостоятельно",
    welcomeClose: "Закрыть"
  },
  vi: {
    guestBadge: "MIỄN PHÍ",
    guestText: "Đăng nhập Google hoặc Gmail để nhận credit khởi đầu và lưu tác phẩm.",
    guestCta: "Đăng nhập miễn phí",
    welcomeBadgeWithCredits: "Sẵn sàng {credits} credit",
    welcomeTitle: "Tạo tác phẩm đầu tiên trong 10 giây",
    welcomeSubtitle: "Bắt đầu ngay bằng prompt điền sẵn (không cần tải ảnh) hoặc tạo video từ ảnh của bạn.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 credit",
    welcomeCardInstantImageDesc: "Không cần tải ảnh · Prompt poster điền sẵn, bấm 1 chạm là tạo",
    welcomeCardInstantImageBadge: "1 CHẠM",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · Bản nháp 3s (20 cr)",
    welcomeCardInstantVideoDesc: "Không cần tải ảnh · Tải ngay bản nháp 480p hoặc nâng cấp 1080p trong 14 ngày",
    welcomeCardInstantVideoBadge: "MỚI",
    welcomeCardPetTitle: "Thú Cưng Hát & Nhảy",
    welcomeCardPetDesc: "Tải 1 ảnh thú cưng · Chọn phong cách · Tạo video hát nhảy ngay",
    welcomeCardPetBadge: "HOT",
    welcomeCardI2VTitle: "Ảnh thành Video",
    welcomeCardI2VDesc: "Tạo chuyển động cho mọi bức ảnh kèm âm thanh đồng bộ",
    welcomeSkip: "Tự khám phá",
    welcomeClose: "Đóng"
  },
  th: {
    guestBadge: "เริ่มฟรี",
    guestText: "เข้าสู่ระบบด้วย Google หรือ Gmail เพื่อรับเครดิตเริ่มต้นและบันทึกผลงาน",
    guestCta: "เข้าสู่ระบบฟรี",
    welcomeBadgeWithCredits: "พร้อมใช้ {credits} เครดิต",
    welcomeTitle: "สร้างผลงานชิ้นแรกใน 10 วินาที",
    welcomeSubtitle: "เริ่มทันทีด้วยพรอมต์สำเร็จรูป (ไม่ต้องอัปโหลดภาพ) หรือทำให้ภาพของคุณเคลื่อนไหว",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 เครดิต",
    welcomeCardInstantImageDesc: "ไม่ต้องอัปโหลดภาพ · พรอมต์โปสเตอร์พร้อมกดสร้างในคลิกเดียว",
    welcomeCardInstantImageBadge: "1 คลิก",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · ร่าง 3 วิ (20 เครดิต)",
    welcomeCardInstantVideoDesc: "ไม่ต้องอัปโหลดภาพ · โหลดร่าง 480p ได้เลย หรืออัปเกรด 1080p ใน 1 คลิกภายใน 14 วัน",
    welcomeCardInstantVideoBadge: "ใหม่",
    welcomeCardPetTitle: "สัตว์เลี้ยงร้องและเต้น",
    welcomeCardPetDesc: "อัปโหลดภาพสัตว์เลี้ยง 1 ภาพ · เลือกสไตล์ · สร้างคลิปร้องเต้นทันที",
    welcomeCardPetBadge: "ฮิต",
    welcomeCardI2VTitle: "ภาพเป็นวิดีโอ",
    welcomeCardI2VDesc: "ทำให้ภาพพอร์ตเทรตหรือสินค้าเคลื่อนไหวพร้อมเสียงในตัว",
    welcomeSkip: "สำรวจเอง",
    welcomeClose: "ปิด"
  },
  nl: {
    guestBadge: "GRATIS",
    guestText: "Log in met Google of Gmail voor gratis startcredits en cloudopslag.",
    guestCta: "Gratis inloggen",
    welcomeBadgeWithCredits: "{credits} credits klaar",
    welcomeTitle: "Maak je eerste resultaat in 10 seconden",
    welcomeSubtitle: "Start direct met een kant-en-klare prompt (geen upload nodig) of animeer je eigen foto.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 credits",
    welcomeCardInstantImageDesc: "Geen upload nodig · Kant-en-klare posterprompt voor 1-klik generatie",
    welcomeCardInstantImageBadge: "1-KLIK",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · 3s concept (20 cr)",
    welcomeCardInstantVideoDesc: "Geen upload nodig · Download 480p direct of upgrade binnen 14 dagen met 1 klik naar 1080p",
    welcomeCardInstantVideoBadge: "NIEUW",
    welcomeCardPetTitle: "Huisdier Zingt & Danst",
    welcomeCardPetDesc: "Upload 1 huisdierfoto · Kies een stijl · Direct zing- & dansvideo",
    welcomeCardPetBadge: "HOT",
    welcomeCardI2VTitle: "Beeld naar Video",
    welcomeCardI2VDesc: "Animeer elk portret, product of tafereel met native audio",
    welcomeSkip: "Zelf verkennen",
    welcomeClose: "Sluiten"
  },
  it: {
    guestBadge: "GRATIS",
    guestText: "Accedi con Google o Gmail per ottenere crediti iniziali e salvare le tue creazioni.",
    guestCta: "Accedi gratis",
    welcomeBadgeWithCredits: "{credits} crediti pronti",
    welcomeTitle: "Crea il tuo primo risultato in 10 secondi",
    welcomeSubtitle: "Inizia subito con un prompt già pronto (senza caricare foto) o anima una tua immagine.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 crediti",
    welcomeCardInstantImageDesc: "Nessun upload · Prompt editoriale pronto per generare in 1 clic",
    welcomeCardInstantImageBadge: "1 CLIC",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · Bozza 3s (20 cr)",
    welcomeCardInstantVideoDesc: "Nessun upload · Scarica subito il 480p o passa a 1080p in 1 clic entro 14 giorni",
    welcomeCardInstantVideoBadge: "NUOVO",
    welcomeCardPetTitle: "Animali Cantano e Ballano",
    welcomeCardPetDesc: "Carica 1 foto · Scegli uno stile · Video musicale istantaneo",
    welcomeCardPetBadge: "TOP",
    welcomeCardI2VTitle: "Immagine in Video",
    welcomeCardI2VDesc: "Anima ritratti, prodotti o scene con audio nativo sincronizzato",
    welcomeSkip: "Esplora da solo",
    welcomeClose: "Chiudi"
  },
  ar: {
    guestBadge: "بداية مجانية",
    guestText: "سجّل الدخول عبر Google أو Gmail للحصول على رصيد البداية وحفظ إبداعاتك.",
    guestCta: "تسجيل مجاني",
    welcomeBadgeWithCredits: "{credits} رصيد جاهز",
    welcomeTitle: "أنشئ أول عمل لك خلال 10 ثوانٍ",
    welcomeSubtitle: "ابدأ فورًا بوصف جاهز (دون رفع صور) أو حرّك صورتك الخاصة.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 رصيد",
    welcomeCardInstantImageDesc: "دون رفع صور · وصف إعلاني جاهز للإنشاء بنقرة واحدة",
    welcomeCardInstantImageBadge: "نقرة واحدة",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · مسودة 3ث (20 رصيد)",
    welcomeCardInstantVideoDesc: "دون رفع صور · نزّل مسودة 480p فورًا أو رقّها إلى 1080p بنقرة واحدة خلال 14 يومًا",
    welcomeCardInstantVideoBadge: "جديد",
    welcomeCardPetTitle: "الحيوانات الأليفة تغني وترقص",
    welcomeCardPetDesc: "ارفع صورة واحدة · اختر النمط · فيديو غناء ورقص فوري",
    welcomeCardPetBadge: "رائج",
    welcomeCardI2VTitle: "صورة إلى فيديو",
    welcomeCardI2VDesc: "حرّك أي صورة أو منتج مع صوت أصلي متزامن",
    welcomeSkip: "استكشاف بنفسي",
    welcomeClose: "إغلاق"
  },
  he: {
    guestBadge: "התחלה בחינם",
    guestText: "התחברו עם Google או Gmail לקבלת קרדיטים התחלתיים ושמירת היצירות.",
    guestCta: "התחברות בחינם",
    welcomeBadgeWithCredits: "{credits} קרדיטים זמינים",
    welcomeTitle: "צרו את היצירה הראשונה תוך 10 שניות",
    welcomeSubtitle: "התחילו מיד עם הנחיה מוכנה (ללא העלאת תמונה) או הנפישו תמונה משלכם.",
    welcomeCardInstantImageTitle: "Meta Muse Image 2 · 3 קרדיטים",
    welcomeCardInstantImageDesc: "ללא העלאה · הנחיית פוסטר מוכנה ליצירה בלחיצה אחת",
    welcomeCardInstantImageBadge: "לחיצה 1",
    welcomeCardInstantVideoTitle: "Kling 4.5 Preview · טיוטת 3 שנ׳ (20 קרדיטים)",
    welcomeCardInstantVideoDesc: "ללא העלאה · הורידו 480p מיד או שדרגו ל-1080p בלחיצה אחת תוך 14 יום",
    welcomeCardInstantVideoBadge: "חדש",
    welcomeCardPetTitle: "חיות מחמד שרות ורוקדות",
    welcomeCardPetDesc: "העלו תמונה אחת · בחרו סגנון · סרטון שירה וריקוד מיידי",
    welcomeCardPetBadge: "חם",
    welcomeCardI2VTitle: "תמונה לווידאו",
    welcomeCardI2VDesc: "הנפישו כל פורטרט, מוצר או סצנה עם אודיו מובנה",
    welcomeSkip: "לחקור לבד",
    welcomeClose: "סגירה"
  }
};

const WELCOME_SEEN_PREFIX = "dreamface_welcome_seen:";

export function welcomeSeenStorageKey(userId: string) {
  return `${WELCOME_SEEN_PREFIX}${userId}`;
}

export function shouldShowWelcomeModal(input: {
  authReady: boolean;
  signedIn: boolean;
  userId: string | null;
  creditBalance: number | null;
  tasksLoaded: boolean;
  taskCount: number;
  suppressed: boolean;
  alreadySeen: boolean;
}) {
  return Boolean(
    input.authReady &&
      input.signedIn &&
      input.userId &&
      typeof input.creditBalance === "number" &&
      input.tasksLoaded &&
      input.taskCount === 0 &&
      !input.suppressed &&
      !input.alreadySeen
  );
}

export function studioOnboardingCopy(locale: Locale): StudioOnboardingCopy {
  if (locale === "zh-CN") return ZH_CN;
  if (locale === "zh-TW") return ZH_TW;
  const override = OVERRIDES[locale];
  return override ? { ...EN, ...override } : EN;
}
