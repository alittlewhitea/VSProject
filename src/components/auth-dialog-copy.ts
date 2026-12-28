import type { Locale } from "../i18n/routing";

const keys = ["title", "subtitle", "google", "or", "email", "continue", "inbox", "sent", "resend", "change", "waiting", "blocked", "redirect", "error", "success", "return", "close", "invalid", "code", "verify", "invalidCode", "expiredCode", "codeRateLimited", "deliveryUnconfirmed", "loginDescription"] as const;
const translations: Record<Locale, string[]> = {
  en: ["Welcome to DreamFace", "Sign up and generate for free", "Continue with Google", "OR", "Email", "Send code", "Check your inbox", "We sent a 6-digit code to {email}. It expires in 10 minutes.", "Resend code", "Use a different email", "Waiting for sign-in…", "Your browser blocked the Google sign-in window.", "Continue Google sign-in", "Sign-in could not be completed. Please try again.", "You're signed in", "Continue", "Close", "Enter a valid email address.", "Verification code", "Verify and sign in", "That code is incorrect. Check the email and try again.", "This code has expired or already been used. Request a new one.", "Too many attempts. Request a new code and try again.", "We couldn’t confirm delivery. If a code arrives, you can still enter it.", "Continue with Google or get a sign-in code by email."],
  "zh-CN": ["欢迎来到 DreamFace", "注册即可免费生成", "使用 Google 账号继续", "或", "邮箱", "发送验证码", "请查收邮件", "已向 {email} 发送 6 位验证码，10 分钟内有效。", "重新发送验证码", "更换邮箱", "等待登录完成…", "浏览器拦截了 Google 登录窗口。", "继续 Google 登录", "登录未能完成，请重试。", "登录成功", "继续", "关闭", "请输入有效的邮箱地址。", "邮箱验证码", "验证并登录", "验证码不正确，请核对邮件后重试。", "验证码已过期或已使用，请重新获取。", "尝试次数过多，请重新获取验证码后再试。", "暂时无法确认邮件是否送达。收到验证码后仍可输入验证。", "使用 Google 账号登录，或通过邮箱接收验证码。"],
  "zh-TW": ["歡迎來到 DreamFace", "註冊即可免費生成", "使用 Google 帳戶繼續", "或", "電子郵件", "傳送驗證碼", "請查收郵件", "已向 {email} 寄送 6 位驗證碼，10 分鐘內有效。", "重新寄送驗證碼", "更換電子郵件", "等待登入完成…", "瀏覽器封鎖了 Google 登入視窗。", "繼續 Google 登入", "無法完成登入，請重試。", "登入成功", "繼續", "關閉", "請輸入有效的電子郵件地址。", "電子郵件驗證碼", "驗證並登入", "驗證碼不正確，請確認郵件後重試。", "驗證碼已過期或已使用，請重新取得。", "嘗試次數過多，請重新取得驗證碼。", "暫時無法確認郵件是否送達。若收到驗證碼，仍可輸入驗證。", "使用 Google 帳戶登入，或透過電子郵件接收驗證碼。"],
  "pt-BR": ["Boas-vindas ao DreamFace", "Cadastre-se e gere grátis", "Continuar com Google", "OU", "E-mail", "Enviar código", "Confira sua caixa de entrada", "Enviamos um código de 6 dígitos para {email}. Ele expira em 10 minutos.", "Reenviar código", "Usar outro e-mail", "Aguardando login…", "Seu navegador bloqueou a janela do Google.", "Continuar com Google", "Não foi possível entrar. Tente novamente.", "Você entrou", "Continuar", "Fechar", "Digite um e-mail válido.", "Código de verificação", "Verificar e entrar", "O código está incorreto. Confira seu e-mail e tente novamente.", "O código expirou ou já foi usado. Solicite outro.", "Muitas tentativas. Solicite um novo código e tente novamente.", "Não foi possível confirmar a entrega. Se o código chegar, você ainda pode digitá-lo.", "Continue com o Google ou receba um código por e-mail."],
  ru: ["Добро пожаловать в DreamFace", "Зарегистрируйтесь и создавайте бесплатно", "Продолжить с Google", "ИЛИ", "Электронная почта", "Отправить код", "Проверьте почту", "Мы отправили шестизначный код на {email}. Он действует 10 минут.", "Отправить код повторно", "Другой адрес", "Ожидание входа…", "Браузер заблокировал окно входа Google.", "Продолжить вход через Google", "Не удалось войти. Повторите попытку.", "Вы вошли", "Продолжить", "Закрыть", "Введите действительный адрес почты.", "Код подтверждения", "Подтвердить и войти", "Неверный код. Проверьте письмо и попробуйте снова.", "Код просрочен или уже использован. Запросите новый.", "Слишком много попыток. Запросите новый код.", "Не удалось подтвердить доставку. Если код придёт, его можно ввести.", "Войдите через Google или получите код по электронной почте."],
  vi: ["Chào mừng đến với DreamFace", "Đăng ký và tạo miễn phí", "Tiếp tục với Google", "HOẶC", "Email", "Gửi mã", "Kiểm tra hộp thư", "Chúng tôi đã gửi mã 6 chữ số đến {email}. Mã có hiệu lực trong 10 phút.", "Gửi lại mã", "Dùng email khác", "Đang chờ đăng nhập…", "Trình duyệt đã chặn cửa sổ Google.", "Tiếp tục đăng nhập Google", "Không thể đăng nhập. Vui lòng thử lại.", "Đã đăng nhập", "Tiếp tục", "Đóng", "Nhập địa chỉ email hợp lệ.", "Mã xác minh", "Xác minh và đăng nhập", "Mã không đúng. Hãy kiểm tra email rồi thử lại.", "Mã đã hết hạn hoặc đã được dùng. Hãy yêu cầu mã mới.", "Bạn đã thử quá nhiều lần. Hãy yêu cầu mã mới.", "Chưa thể xác nhận email đã đến. Bạn vẫn có thể nhập mã nếu nhận được.", "Tiếp tục với Google hoặc nhận mã đăng nhập qua email."],
  de: ["Willkommen bei DreamFace", "Registrieren und kostenlos generieren", "Mit Google fortfahren", "ODER", "E-Mail", "Code senden", "Posteingang prüfen", "Wir haben einen 6-stelligen Code an {email} gesendet. Er ist 10 Minuten gültig.", "Code erneut senden", "Andere E-Mail verwenden", "Warte auf Anmeldung…", "Dein Browser hat das Google-Fenster blockiert.", "Google-Anmeldung fortsetzen", "Anmeldung fehlgeschlagen. Bitte erneut versuchen.", "Du bist angemeldet", "Weiter", "Schließen", "Gib eine gültige E-Mail-Adresse ein.", "Bestätigungscode", "Bestätigen und anmelden", "Der Code ist falsch. Prüfe deine E-Mail und versuche es erneut.", "Der Code ist abgelaufen oder wurde bereits verwendet. Fordere einen neuen an.", "Zu viele Versuche. Fordere einen neuen Code an.", "Die Zustellung konnte nicht bestätigt werden. Falls der Code ankommt, kannst du ihn weiterhin eingeben.", "Melde dich mit Google oder einem Code per E-Mail an."],
  fr: ["Bienvenue sur DreamFace", "Inscrivez-vous et générez gratuitement", "Continuer avec Google", "OU", "E-mail", "Envoyer le code", "Consultez votre messagerie", "Un code à 6 chiffres a été envoyé à {email}. Il expire dans 10 minutes.", "Renvoyer le code", "Utiliser un autre e-mail", "En attente de connexion…", "Votre navigateur a bloqué la fenêtre Google.", "Poursuivre avec Google", "Connexion impossible. Veuillez réessayer.", "Vous êtes connecté", "Continuer", "Fermer", "Saisissez une adresse e-mail valide.", "Code de vérification", "Vérifier et se connecter", "Le code est incorrect. Vérifiez votre e-mail et réessayez.", "Le code a expiré ou a déjà été utilisé. Demandez-en un nouveau.", "Trop de tentatives. Demandez un nouveau code.", "L’envoi n’a pas pu être confirmé. Vous pouvez saisir le code s’il arrive.", "Connectez-vous avec Google ou recevez un code par e-mail."],
  ja: ["DreamFace へようこそ", "登録して無料で生成", "Google で続行", "または", "メールアドレス", "コードを送信", "メールをご確認ください", "{email} に6桁のコードを送信しました。コードは10分間有効です。", "コードを再送信", "別のメールを使用", "ログインを待っています…", "ブラウザが Google のログイン画面をブロックしました。", "Google ログインを続行", "ログインできませんでした。もう一度お試しください。", "ログインしました", "続行", "閉じる", "有効なメールアドレスを入力してください。", "認証コード", "認証してログイン", "コードが正しくありません。メールを確認してもう一度お試しください。", "コードの有効期限が切れているか、使用済みです。新しいコードを取得してください。", "試行回数が多すぎます。新しいコードを取得してください。", "メールの配信を確認できませんでした。コードが届いた場合はそのまま入力できます。", "Google で続行するか、メールでログインコードを受け取ります。"],
  th: ["ยินดีต้อนรับสู่ DreamFace", "สมัครและสร้างได้ฟรี", "ดำเนินการต่อด้วย Google", "หรือ", "อีเมล", "ส่งรหัส", "ตรวจสอบกล่องจดหมาย", "เราส่งรหัส 6 หลักไปยัง {email} แล้ว รหัสจะหมดอายุใน 10 นาที", "ส่งรหัสอีกครั้ง", "ใช้อีเมลอื่น", "กำลังรอเข้าสู่ระบบ…", "เบราว์เซอร์บล็อกหน้าต่าง Google", "เข้าสู่ระบบด้วย Google ต่อ", "เข้าสู่ระบบไม่สำเร็จ โปรดลองอีกครั้ง", "เข้าสู่ระบบแล้ว", "ดำเนินการต่อ", "ปิด", "กรุณาป้อนอีเมลที่ถูกต้อง", "รหัสยืนยัน", "ยืนยันและเข้าสู่ระบบ", "รหัสไม่ถูกต้อง โปรดตรวจสอบอีเมลแล้วลองอีกครั้ง", "รหัสหมดอายุหรือถูกใช้แล้ว โปรดขอรหัสใหม่", "ลองหลายครั้งเกินไป โปรดขอรหัสใหม่", "ยืนยันการส่งอีเมลไม่ได้ หากได้รับรหัสยังสามารถกรอกได้", "เข้าสู่ระบบด้วย Google หรือรับรหัสทางอีเมล"],
  nl: ["Welkom bij DreamFace", "Meld je aan en genereer gratis", "Doorgaan met Google", "OF", "E-mail", "Code sturen", "Controleer je inbox", "We hebben een code van 6 cijfers naar {email} gestuurd. Deze verloopt na 10 minuten.", "Code opnieuw sturen", "Ander e-mailadres gebruiken", "Wachten op aanmelden…", "Je browser heeft het Google-venster geblokkeerd.", "Doorgaan met Google", "Aanmelden is mislukt. Probeer het opnieuw.", "Je bent aangemeld", "Doorgaan", "Sluiten", "Vul een geldig e-mailadres in.", "Verificatiecode", "Verifiëren en aanmelden", "De code is onjuist. Controleer je e-mail en probeer het opnieuw.", "De code is verlopen of al gebruikt. Vraag een nieuwe aan.", "Te veel pogingen. Vraag een nieuwe code aan.", "De bezorging kon niet worden bevestigd. Als de code aankomt, kun je die nog invoeren.", "Meld je aan met Google of ontvang een code per e-mail."],
  he: ["ברוכים הבאים ל-DreamFace", "הירשמו וצרו בחינם", "המשך עם Google", "או", "אימייל", "שליחת קוד", "בדקו את תיבת הדואר", "שלחנו קוד בן 6 ספרות אל {email}. תוקפו 10 דקות.", "שליחת קוד מחדש", "שימוש באימייל אחר", "ממתינים לכניסה…", "הדפדפן חסם את חלון הכניסה של Google.", "המשך כניסה עם Google", "הכניסה נכשלה. נסו שוב.", "נכנסתם בהצלחה", "המשך", "סגירה", "הזינו כתובת אימייל תקינה.", "קוד אימות", "אימות וכניסה", "הקוד שגוי. בדקו את האימייל ונסו שוב.", "תוקף הקוד פג או שכבר נעשה בו שימוש. בקשו קוד חדש.", "יותר מדי ניסיונות. בקשו קוד חדש.", "לא הצלחנו לאשר את המסירה. אם הקוד יגיע, עדיין תוכלו להזין אותו.", "אפשר להיכנס באמצעות Google או לקבל קוד באימייל."],
  ko: ["DreamFace에 오신 것을 환영합니다", "가입하고 무료로 생성하세요", "Google로 계속하기", "또는", "이메일", "코드 보내기", "받은편지함을 확인하세요", "{email}로 6자리 코드를 보냈습니다. 10분 동안 유효합니다.", "코드 다시 보내기", "다른 이메일 사용", "로그인 대기 중…", "브라우저가 Google 로그인 창을 차단했습니다.", "Google 로그인 계속", "로그인하지 못했습니다. 다시 시도하세요.", "로그인되었습니다", "계속", "닫기", "유효한 이메일 주소를 입력하세요.", "인증 코드", "인증하고 로그인", "코드가 올바르지 않습니다. 이메일을 확인하고 다시 시도하세요.", "코드가 만료되었거나 이미 사용되었습니다. 새 코드를 요청하세요.", "시도 횟수가 너무 많습니다. 새 코드를 요청하세요.", "메일이 도착했는지 확인할 수 없습니다. 코드를 받으면 입력할 수 있습니다.", "Google로 로그인하거나 이메일로 로그인 코드를 받으세요."],
  es: ["Te damos la bienvenida a DreamFace", "Regístrate y genera gratis", "Continuar con Google", "O", "Correo electrónico", "Enviar código", "Revisa tu correo", "Enviamos un código de 6 dígitos a {email}. Caduca en 10 minutos.", "Reenviar código", "Usar otro correo", "Esperando el inicio de sesión…", "Tu navegador bloqueó la ventana de Google.", "Continuar con Google", "No se pudo iniciar sesión. Inténtalo de nuevo.", "Has iniciado sesión", "Continuar", "Cerrar", "Introduce un correo electrónico válido.", "Código de verificación", "Verificar e iniciar sesión", "El código es incorrecto. Revisa tu correo e inténtalo de nuevo.", "El código ha caducado o ya se ha usado. Solicita uno nuevo.", "Demasiados intentos. Solicita un código nuevo.", "No pudimos confirmar la entrega. Si recibes el código, puedes introducirlo.", "Continúa con Google o recibe un código por correo electrónico."],
  it: ["Benvenuto su DreamFace", "Registrati e genera gratis", "Continua con Google", "OPPURE", "Email", "Invia codice", "Controlla la posta", "Abbiamo inviato un codice di 6 cifre a {email}. Scade tra 10 minuti.", "Invia di nuovo il codice", "Usa un'altra email", "In attesa dell'accesso…", "Il browser ha bloccato la finestra Google.", "Continua con Google", "Accesso non riuscito. Riprova.", "Accesso effettuato", "Continua", "Chiudi", "Inserisci un indirizzo email valido.", "Codice di verifica", "Verifica e accedi", "Il codice è errato. Controlla l’email e riprova.", "Il codice è scaduto o è già stato usato. Richiedine uno nuovo.", "Troppi tentativi. Richiedi un nuovo codice.", "Non abbiamo potuto confermare la consegna. Se ricevi il codice, puoi ancora inserirlo.", "Continua con Google o ricevi un codice di accesso via email."],
  ar: ["مرحبًا بك في DreamFace", "سجّل وأنشئ مجانًا", "المتابعة باستخدام Google", "أو", "البريد الإلكتروني", "إرسال الرمز", "تحقق من بريدك", "أرسلنا رمزًا من 6 أرقام إلى {email}. تنتهي صلاحيته خلال 10 دقائق.", "إعادة إرسال الرمز", "استخدام بريد آخر", "بانتظار تسجيل الدخول…", "حظر المتصفح نافذة تسجيل الدخول إلى Google.", "متابعة الدخول باستخدام Google", "تعذر تسجيل الدخول. حاول مرة أخرى.", "تم تسجيل الدخول", "متابعة", "إغلاق", "أدخل عنوان بريد إلكتروني صالحًا.", "رمز التحقق", "التحقق وتسجيل الدخول", "الرمز غير صحيح. تحقّق من بريدك وحاول مرة أخرى.", "انتهت صلاحية الرمز أو سبق استخدامه. اطلب رمزًا جديدًا.", "محاولات كثيرة جدًا. اطلب رمزًا جديدًا.", "تعذّر تأكيد التسليم. إذا وصلك الرمز، لا يزال بإمكانك إدخاله.", "تابع باستخدام Google أو احصل على رمز الدخول عبر البريد الإلكتروني."]
};

const completionErrors: Record<Locale, [string, string, string]> = {
  en: ["This sign-in link has expired. Request a new link.", "This sign-in link has already been used. Request a new link.", "Your browser could not save the sign-in session. Open the link in your main browser and try again."],
  "zh-CN": ["登录链接已过期，请重新获取链接。", "此登录链接已使用，请重新获取链接。", "浏览器未能保存登录状态，请在常用浏览器中打开链接重试。"],
  "zh-TW": ["登入連結已過期，請重新取得連結。", "此登入連結已使用，請重新取得連結。", "瀏覽器未能儲存登入狀態，請在常用瀏覽器中開啟連結重試。"],
  "pt-BR": ["Este link expirou. Solicite um novo link.", "Este link já foi usado. Solicite um novo link.", "Seu navegador não salvou a sessão. Abra o link no navegador principal e tente novamente."],
  ru: ["Срок действия ссылки истёк. Запросите новую.", "Эта ссылка уже использована. Запросите новую.", "Браузер не сохранил сеанс. Откройте ссылку в основном браузере и повторите попытку."],
  vi: ["Liên kết đăng nhập đã hết hạn. Hãy yêu cầu liên kết mới.", "Liên kết này đã được sử dụng. Hãy yêu cầu liên kết mới.", "Trình duyệt không lưu được phiên đăng nhập. Hãy mở liên kết trong trình duyệt chính và thử lại."],
  de: ["Dieser Anmeldelink ist abgelaufen. Fordere einen neuen an.", "Dieser Anmeldelink wurde bereits verwendet. Fordere einen neuen an.", "Dein Browser konnte die Sitzung nicht speichern. Öffne den Link im Hauptbrowser und versuche es erneut."],
  fr: ["Ce lien a expiré. Demandez un nouveau lien.", "Ce lien a déjà été utilisé. Demandez un nouveau lien.", "Votre navigateur n’a pas enregistré la session. Ouvrez le lien dans votre navigateur principal et réessayez."],
  ja: ["ログインリンクの有効期限が切れています。新しいリンクを取得してください。", "このログインリンクは使用済みです。新しいリンクを取得してください。", "ログイン状態を保存できませんでした。普段お使いのブラウザでリンクを開き、もう一度お試しください。"],
  th: ["ลิงก์เข้าสู่ระบบหมดอายุแล้ว โปรดขอลิงก์ใหม่", "ลิงก์นี้ถูกใช้แล้ว โปรดขอลิงก์ใหม่", "เบราว์เซอร์บันทึกเซสชันไม่ได้ โปรดเปิดลิงก์ในเบราว์เซอร์หลักแล้วลองอีกครั้ง"],
  nl: ["Deze inloglink is verlopen. Vraag een nieuwe aan.", "Deze inloglink is al gebruikt. Vraag een nieuwe aan.", "Je browser kon de sessie niet opslaan. Open de link in je hoofdbrowser en probeer opnieuw."],
  he: ["תוקף קישור ההתחברות פג. יש לבקש קישור חדש.", "כבר נעשה שימוש בקישור הזה. יש לבקש קישור חדש.", "הדפדפן לא הצליח לשמור את ההתחברות. יש לפתוח את הקישור בדפדפן הראשי ולנסות שוב."],
  ko: ["로그인 링크가 만료되었습니다. 새 링크를 요청하세요.", "이미 사용한 로그인 링크입니다. 새 링크를 요청하세요.", "브라우저가 로그인 상태를 저장하지 못했습니다. 기본 브라우저에서 링크를 열고 다시 시도하세요."],
  es: ["Este enlace ha caducado. Solicita uno nuevo.", "Este enlace ya se ha utilizado. Solicita uno nuevo.", "Tu navegador no pudo guardar la sesión. Abre el enlace en tu navegador principal e inténtalo de nuevo."],
  it: ["Questo link è scaduto. Richiedine uno nuovo.", "Questo link è già stato utilizzato. Richiedine uno nuovo.", "Il browser non ha salvato la sessione. Apri il link nel browser principale e riprova."],
  ar: ["انتهت صلاحية رابط الدخول. اطلب رابطًا جديدًا.", "تم استخدام هذا الرابط بالفعل. اطلب رابطًا جديدًا.", "تعذر على المتصفح حفظ جلسة الدخول. افتح الرابط في متصفحك الرئيسي وحاول مجددًا."]
};

const starterBadges: Record<Locale, string> = {
  en: "Free starter credits for eligible Google & Gmail sign-ups",
  "zh-CN": "使用 Google 或 Gmail 邮箱登录即享新账号免费体验积分",
  "zh-TW": "使用 Google 或 Gmail 信箱登入即享新帳號免費體驗積分",
  "pt-BR": "Créditos iniciais grátis ao entrar com Google ou Gmail",
  ru: "Бесплатные стартовые кредиты при входе через Google или Gmail",
  vi: "Tín dụng khởi đầu miễn phí khi đăng nhập bằng Google hoặc Gmail",
  de: "Kostenlose Start-Credits bei Anmeldung mit Google oder Gmail",
  fr: "Crédits de démarrage gratuits avec Google ou Gmail",
  ja: "Google または Gmail ログインで新規無料スタータークレジットを進呈",
  th: "เครดิตเริ่มต้นฟรีเมื่อเข้าสู่ระบบด้วย Google หรือ Gmail",
  nl: "Gratis startcredits bij inloggen met Google of Gmail",
  he: "קרדיטים התחלתיים בחינם בהתחברות עם Google או Gmail",
  ko: "Google 또는 Gmail 로그인 시 신규 무료 스타터 크레딧 제공",
  es: "Créditos iniciales gratis al iniciar sesión con Google o Gmail",
  it: "Crediti iniziali gratuiti accedendo con Google o Gmail",
  ar: "رصيد بداية مجاني عند تسجيل الدخول عبر Google أو Gmail"
};

const legalCopy: Record<Locale, [string, string, string, string]> = {
  en: ["By continuing, you agree to our", "Terms of Use", "Privacy Policy", "Refund Policy"],
  "zh-CN": ["继续即表示你同意我们的", "使用条款", "隐私政策", "退款政策"],
  "zh-TW": ["繼續即表示你同意我們的", "使用條款", "隱私政策", "退款政策"],
  "pt-BR": ["Ao continuar, você concorda com nossos", "Termos de Uso", "Política de Privacidade", "Política de Reembolso"],
  ru: ["Продолжая, вы соглашаетесь с", "Условиями использования", "Политикой конфиденциальности", "Политикой возврата"],
  vi: ["Khi tiếp tục, bạn đồng ý với", "Điều khoản sử dụng", "Chính sách bảo mật", "Chính sách hoàn tiền"],
  de: ["Mit dem Fortfahren stimmst du unseren zu:", "Nutzungsbedingungen", "Datenschutzerklärung", "Rückerstattungsrichtlinie"],
  fr: ["En continuant, vous acceptez nos", "Conditions d’utilisation", "Politique de confidentialité", "Politique de remboursement"],
  ja: ["続行することで以下に同意します：", "利用規約", "プライバシーポリシー", "返金ポリシー"],
  th: ["เมื่อดำเนินการต่อ ถือว่าคุณยอมรับ", "ข้อกำหนดการใช้งาน", "นโยบายความเป็นส่วนตัว", "นโยบายการคืนเงิน"],
  nl: ["Door verder te gaan ga je akkoord met onze", "Gebruiksvoorwaarden", "Privacybeleid", "Terugbetalingsbeleid"],
  he: ["בהמשך השימוש הנך מסכים/ה ל:", "תנאי השימוש", "מדיניות הפרטיות", "מדיניות החזרים"],
  ko: ["계속 진행하면 다음에 동의하게 됩니다:", "이용약관", "개인정보 처리방침", "환불 정책"],
  es: ["Al continuar, aceptas nuestros", "Términos de uso", "Política de privacidad", "Política de reembolsos"],
  it: ["Continuando accetti i nostri", "Termini di utilizzo", "Informativa sulla privacy", "Politica di rimborso"],
  ar: ["بالمتابعة فإنك توافق على", "شروط الاستخدام", "سياسة الخصوصية", "سياسة الاسترداد"]
};

const marketingOptInCopy: Record<Locale, string> = {
  en: "I agree to receive marketing emails from DreamFace, including product updates and offers. I understand that I can unsubscribe at any time.",
  "zh-CN": "我同意接收来自 DreamFace 的营销邮件，包括产品更新和优惠信息。我了解我可以随时退订。",
  "zh-TW": "我同意接收來自 DreamFace 的行銷郵件，包括產品更新與優惠資訊。我了解我可以隨時取消訂閱。",
  "pt-BR": "Concordo em receber e-mails de marketing da DreamFace, incluindo atualizações de produtos e ofertas. Entendo que posso cancelar a inscrição a qualquer momento.",
  ru: "Я соглашаюсь получать маркетинговые письма от DreamFace, включая обновления продукта и предложения. Я понимаю, что могу отписаться в любое время.",
  vi: "Tôi đồng ý nhận email tiếp thị từ DreamFace, bao gồm cập nhật sản phẩm và ưu đãi. Tôi hiểu rằng mình có thể hủy đăng ký bất cứ lúc nào.",
  de: "Ich stimme zu, Marketing-E-Mails von DreamFace zu erhalten, einschließlich Produktupdates und Angebote. Mir ist bekannt, dass ich mich jederzeit abmelden kann.",
  fr: "J’accepte de recevoir des e-mails marketing de DreamFace, y compris des mises à jour produits et des offres. Je comprends que je peux me désinscrire à tout moment.",
  ja: "DreamFaceからの製品アップデートやお得な情報を含むマーケティングメールの受信に同意します。いつでも配信停止できることを理解しています。",
  th: "ฉันตกลงรับอีเมลการตลาดจาก DreamFace รวมถึงการอัปเดตผลิตภัณฑ์และข้อเสนอต่างๆ โดยฉันเข้าใจว่าสามารถยกเลิกการรับข่าวสารได้ทุกเมื่อ",
  nl: "Ik ga ermee akkoord om marketinge-mails van DreamFace te ontvangen, inclusief productupdates en aanbiedingen. Ik begrijp dat ik me op elk moment kan afmelden.",
  he: "אני מסכים/ה לקבל הודעות אימייל שיווקיות מ-DreamFace, כולל עדכוני מוצר והצעות. אני מבין/ה שניתן לבטל את המנוי בכל עת.",
  ko: "제품 업데이트 및 프로모션 혜택을 포함한 DreamFace의 마케팅 이메일 수신에 동의합니다. 언제든지 수신을 거부할 수 있음을 이해합니다.",
  es: "Acepto recibir correos electrónicos de marketing de DreamFace, incluidas actualizaciones de productos y ofertas. Entiendo que puedo cancelar la suscripción en cualquier momento.",
  it: "Accetto di ricevere email di marketing da DreamFace, inclusi aggiornamenti di prodotto e offerte. Comprendo di potermi disiscrivere in qualsiasi momento.",
  ar: "أوافق على تلقي رسائل البريد الإلكتروني التسويقية من DreamFace، بما في ذلك تحديثات المنتجات والعروض. وأتفهم أنه يمكنني إلغاء الاشتراك في أي وقت."
};

const turnstileRequiredCopy: Record<Locale, string> = {
  en: "Please complete the verification check and try again.",
  "zh-CN": "请先完成人机验证后再重试。",
  "zh-TW": "請先完成人機驗證後再重試。",
  "pt-BR": "Conclua a verificação de segurança e tente novamente.",
  ru: "Пройдите проверку безопасности и повторите попытку.",
  vi: "Vui lòng hoàn tất bước xác minh bảo mật và thử lại.",
  de: "Bitte schließe die Sicherheitsprüfung ab und versuche es erneut.",
  fr: "Veuillez compléter la vérification de sécurité et réessayer.",
  ja: "セキュリティ認証を完了してからもう一度お試しください。",
  th: "โปรดยืนยันความปลอดภัยให้เสร็จสิ้นแล้วลองอีกครั้ง",
  nl: "Voltooi de beveiligingsverificatie en probeer het opnieuw.",
  he: "אנא השלימו את אימות האבטחה ונסו שוב.",
  ko: "보안 인증을 완료한 후 다시 시도해 주세요.",
  es: "Completa la verificación de seguridad e inténtalo de nuevo.",
  it: "Completa la verifica di sicurezza e riprova.",
  ar: "يرجى إكمال التحقق الأمني ثم المحاولة مرة أخرى."
};

export function authDialogCopy(locale: Locale) {
  const [expiredLink, usedLink, sessionMissing] = completionErrors[locale];
  const [legalPrefix, terms, privacy, refund] = legalCopy[locale] || legalCopy.en;
  return {
    ...(Object.fromEntries(keys.map((key, index) => [key, translations[locale][index]])) as Record<typeof keys[number], string>),
    starterBadge: starterBadges[locale] || starterBadges.en,
    turnstileRequired: turnstileRequiredCopy[locale] || turnstileRequiredCopy.en,
    expiredLink,
    usedLink,
    sessionMissing,
    legalPrefix,
    terms,
    privacy,
    refund,
    marketingOptIn: marketingOptInCopy[locale] || marketingOptInCopy.en
  };
}
