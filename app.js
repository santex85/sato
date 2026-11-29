/* Sato AI Studio — сайт студии (A053). Без трекеров, без cookie, без сторонних скриптов. */
"use strict";

// Все тексты сайта. Статический HTML содержит английский текст, этот словарь его заменяет.
const I18N = {
// EN
"en": {
  "meta_title": "Sato AI Studio — an AI guest assistant for hotels on Koh Samui",
  "meta_desc": "Sato AI Studio, Koh Samui: an AI assistant that answers your guests in WhatsApp, LINE and on your website, in English, Thai and Russian.",
  "nav_demo": "Try the demo",
  "hero_kicker": "AI studio on Koh Samui",
  "hero_title": "Your guests write at night. We answer.",
  "hero_sub": "An AI assistant for your hotel: it answers guests in WhatsApp, LINE and on your website, in English, Thai and Russian.",
  "hero_demo": "Try the demo",
  "hero_wa": "Write on WhatsApp",
  "chat_hi": "Hi! I'm Sato, the AI assistant of Sato AI Studio. Ask me anything about the studio, in any language, and see how I could answer for your hotel, restaurant or business.",
  "chat_ph": "Type your question",
  "chat_send": "Send",
  "chat_note": "AI assistant. Your question is processed by AI services; we do not save the chat.",
  "chat_label": "Your question",
  "chip1": "What do you do?",
  "chip2": "How much does it cost?",
  "chip3": "Can you do this for my restaurant?",
  "chat_err": "Sorry, I can't answer right now. Please write to us in WhatsApp or LINE.",
  "m_title": "The short version",
  "m1_v": "≈ 2 s",
  "m1_t": "typical time for our live demo to answer a question",
  "m1_s": "Measured 29.11.2026: median 1.8 s over 12 questions",
  "m2_v": "EN · TH · RU",
  "m2_t": "The guest writes in their own language and gets the answer in it",
  "m2_s": "Languages of the guest assistant",
  "m3_v": "14 days",
  "m3_t": "Pilot: 2,900 ฿ with set-up. If it does not suit you, we refund in full",
  "m3_s": "Our terms, see How it works",
  "m4_v": "AI + people",
  "m4_t": "AI writes, people confirm: a person always handles booking and payment",
  "m4_s": "Our rule, see privacy policy, section 4",
  "m_note": "For the technically curious: 511 automated tests of the guest bot pass (run 29.11.2026). We publish quality figures only when they are measured the same way every time; the next set comes from our new test with simulated visitors.",
  "how_title": "How it works",
  "st1_t": "Free check",
  "st1_d": "We look at your website and channels the way a guest does and send a short list of what we found.",
  "st2_t": "Demo on your own data",
  "st2_d": "Before you pay anything, you try an assistant that answers from your own website.",
  "st3_t": "14-day pilot",
  "st3_d": "2,900 ฿ with set-up included. If it does not suit you, we refund in full.",
  "how_after": "After that, 2,900 ฿ per month.",
  "svc_title": "What we do",
  "det_btn": "Details",
  "close_btn": "Close",
  "cta_contact": "Write to us",
  "sv1_t": "Guest assistant",
  "sv1_p": "Pilot 14 days: 2,900 ฿, then 2,900 ฿ per month",
  "sv1_s": "Answers guests in WhatsApp, LINE and on your website, day and night, and hands your team a ready request.",
  "sv1_d": "One stream for WhatsApp, LINE, website chat and booking emails. The assistant answers guests at any hour from your website, passes a ready request to your staff, and sends guests pre-arrival messages: directions, check-in time, transfers, extras.",
  "sv2_t": "Website fixes",
  "sv2_p": "3,000–8,000 ฿ one-off",
  "sv2_s": "Speed, mobile layout, working booking buttons, security. A fixed price agreed in advance.",
  "sv2_d": "Speed, mobile layout, working booking and contact buttons, secure connection, cleaning up hacked pages, protecting your email domain from fake messages. One-off fixes or monthly care with a short report.",
  "sv3_t": "Website care",
  "sv3_p": "2,000–4,000 ฿ per month",
  "sv3_s": "Updates, backups, security checks and small changes, with a short report.",
  "sv3_d": "Monthly care for your website: updates, backups, security checks and small changes, with a short report every month. It also includes monitoring and the cookie-consent notice.",
  "sv4_t": "Hotel website",
  "sv4_p": "15,000 ฿; with direct booking 25,000 ฿",
  "sv4_s": "A fast website in English and Russian with a booking button, so more guests book with you directly.",
  "sv4_d": "A fast website in English and Russian (Thai on request) with a booking button connected to your booking system or WhatsApp and LINE, so more guests book with you directly instead of through OTAs.",
  "sv5_t": "Content with AI",
  "sv5_p": "from 5,900 ฿ per month",
  "sv5_s": "Posts and replies to reviews, written with AI and checked by a person.",
  "sv5_d": "Posts for Instagram and Facebook from your own photos, captions in English, Russian and Thai, a monthly plan and replies to Google reviews, written with AI and checked by a person.",
  "sv6_t": "IT department by subscription",
  "sv6_p": "from 7,900 ฿ per month",
  "sv6_s": "Remote support for your staff instead of hiring an IT manager.",
  "sv6_d": "Instead of hiring an IT manager: remote support for your staff (email, Wi-Fi, computers, access, PMS and channel manager), automations and a monthly report. The larger plans add the guest assistant and a link to your PMS.",
  "sv7_t": "Custom assistants and agents",
  "sv7_p": "from 15,000 ฿ one-off set-up; price after a conversation",
  "sv7_s": "AI agents and personal assistants for your own tasks, built to order.",
  "sv7_d": "We build AI agents for your business tasks and personal assistants for owners and teams, plus automated pipelines that produce code and content: posts, descriptions, reports.",
  "about_title": "Honestly about us",
  "about_d": "We are a small studio on Koh Samui. Our founder is Alexander, a developer. Sato is the studio's AI assistant: it prepares demos and first replies, and always says it is an AI. We have no big case studies yet, so the 14-day pilot risks nothing for you: if it does not suit you, the payment is refunded in full.",
  "faq_title": "Questions and answers",
  "faq1_q": "Is this an AI?",
  "faq1_a": "Yes. The assistant is an AI and says so. It answers from the information about your hotel that you give us.",
  "faq2_q": "What happens to guest data?",
  "faq2_a": "Chat logs of the assistants we run for businesses are deleted automatically after 7 days, and a phone number is kept only as a one-way hash. We do not sell data and do not use it for advertising. Details are in the",
  "faq_privacy": "privacy policy",
  "faq3_q": "How much does it cost?",
  "faq3_a": "The guest assistant starts with a 14-day pilot for 2,900 ฿ with set-up included, then 2,900 ฿ per month. Prices of the other services are in the cards above.",
  "faq4_q": "What if it does not suit us?",
  "faq4_a": "Tell us during the 14-day pilot and we refund the payment in full.",
  "faq5_q": "Which languages?",
  "faq5_a": "English, Thai and Russian. The assistant replies in the language the guest writes in.",
  "faq6_q": "Who confirms a booking?",
  "faq6_a": "A person from your team. The assistant does not confirm bookings, availability, prices for dates or payments: it passes a ready request to your staff.",
  "contact_title": "Contact us",
  "contact_d": "Send us your website address — you'll get a free check and a demo on your own data within two working days.",
  "c_wa": "WhatsApp",
  "c_line": "LINE",
  "c_mail": "Email",
  "foot_ai": "Replies in the demo chat are written by AI.",
  "foot_privacy": "Privacy policy",
  "foot_ver": "Site version 1.0 · built 29.11.2026"
},
// RU
"ru": {
  "meta_title": "Sato AI Studio — ИИ-ассистент для гостей отелей на Самуи",
  "meta_desc": "Sato AI Studio, Самуи: ИИ-ассистент отвечает вашим гостям в WhatsApp, LINE и на сайте на английском, тайском и русском.",
  "nav_demo": "Попробовать демо",
  "hero_kicker": "ИИ-студия на Самуи",
  "hero_title": "Ваши гости пишут ночью. Мы отвечаем.",
  "hero_sub": "ИИ-ассистент для вашего отеля: отвечает гостям в WhatsApp, LINE и на сайте на английском, тайском и русском.",
  "hero_demo": "Попробовать демо",
  "hero_wa": "Написать в WhatsApp",
  "chat_hi": "Здравствуйте! Я Sato, ИИ-ассистент Sato AI Studio. Спросите меня о студии на любом языке и посмотрите, как я мог бы отвечать за ваш отель, ресторан или бизнес.",
  "chat_ph": "Напишите вопрос",
  "chat_send": "Отправить",
  "chat_note": "ИИ-ассистент. Ваш вопрос обрабатывают сервисы ИИ; чат мы не сохраняем.",
  "chat_label": "Ваш вопрос",
  "chip1": "Чем вы занимаетесь?",
  "chip2": "Сколько это стоит?",
  "chip3": "Можете сделать такое для моего ресторана?",
  "chat_err": "Сейчас не могу ответить. Напишите нам в WhatsApp или LINE.",
  "m_title": "Коротко",
  "m1_v": "≈ 2 с",
  "m1_t": "обычное время ответа нашего живого демо на вопрос",
  "m1_s": "Замер 29.11.2026: медиана 1,8 с на 12 вопросах",
  "m2_v": "EN · TH · RU",
  "m2_t": "Гость пишет на своём языке и получает ответ на нём",
  "m2_s": "Языки гостевого ассистента",
  "m3_v": "14 дней",
  "m3_t": "Пилот: 2 900 ฿ с настройкой. Если не подойдёт, вернём деньги полностью",
  "m3_s": "Наши условия, см. «Как это работает»",
  "m4_v": "ИИ + люди",
  "m4_t": "ИИ пишет, люди подтверждают: бронь и оплату всегда ведёт человек",
  "m4_s": "Наше правило, см. политику конфиденциальности, раздел 4",
  "m_note": "Для технически любопытных: 511 автотестов гостевого бота проходят (запуск 29.11.2026). Показатели качества публикуем, только когда они измерены одним и тем же способом; следующие дадим по новому тесту с имитацией посетителей.",
  "how_title": "Как это работает",
  "st1_t": "Бесплатная проверка",
  "st1_d": "Смотрим ваш сайт и каналы глазами гостя и присылаем короткий список находок.",
  "st2_t": "Демо на ваших данных",
  "st2_d": "До любой оплаты вы пробуете ассистента, который отвечает по вашему же сайту.",
  "st3_t": "Пилот 14 дней",
  "st3_d": "2\u00a0900\u00a0฿ с настройкой. Не подошло — вернём деньги полностью.",
  "how_after": "Дальше 2\u00a0900\u00a0฿ в месяц.",
  "svc_title": "Что мы делаем",
  "det_btn": "Подробнее",
  "close_btn": "Закрыть",
  "cta_contact": "Написать нам",
  "sv1_t": "Гостевой ассистент",
  "sv1_p": "Пилот 14 дней: 2\u00a0900\u00a0฿, дальше 2\u00a0900\u00a0฿ в месяц",
  "sv1_s": "Отвечает гостям в WhatsApp, LINE и на сайте днём и ночью и передаёт команде готовую заявку.",
  "sv1_d": "Один поток для WhatsApp, LINE, чата сайта и писем о бронировании. Ассистент отвечает гостям в любое время по вашему сайту, передаёт сотрудникам готовую заявку и отправляет гостям сообщения до заезда: как добраться, время заезда, трансфер, допуслуги.",
  "sv2_t": "Исправление сайта",
  "sv2_p": "3\u00a0000–8\u00a0000\u00a0฿ разово",
  "sv2_s": "Скорость, мобильная версия, рабочие кнопки брони, безопасность. Фиксированная цена заранее.",
  "sv2_d": "Скорость, мобильная версия, рабочие кнопки брони и связи, защищённое соединение, очистка взломанных страниц, защита почтового домена от поддельных писем. Разовые исправления или ежемесячный уход с коротким отчётом.",
  "sv3_t": "Уход за сайтом",
  "sv3_p": "2\u00a0000–4\u00a0000\u00a0฿ в месяц",
  "sv3_s": "Обновления, резервные копии, проверки безопасности и мелкие правки, с коротким отчётом.",
  "sv3_d": "Ежемесячный уход за сайтом: обновления, резервные копии, проверки безопасности и мелкие правки, с коротким отчётом каждый месяц. Сюда же входят мониторинг и уведомление о cookie.",
  "sv4_t": "Сайт отеля",
  "sv4_p": "15\u00a0000\u00a0฿; с прямой бронью 25\u00a0000\u00a0฿",
  "sv4_s": "Быстрый сайт на английском и русском с кнопкой брони: больше гостей бронируют напрямую.",
  "sv4_d": "Быстрый сайт на английском и русском (тайский по желанию) с кнопкой брони, подключённой к вашей системе бронирования или WhatsApp и LINE: больше гостей бронируют напрямую, а не через OTA.",
  "sv5_t": "Контент с ИИ",
  "sv5_p": "от 5\u00a0900\u00a0฿ в месяц",
  "sv5_s": "Посты и ответы на отзывы: пишем с помощью ИИ, проверяет человек.",
  "sv5_d": "Посты для Instagram и Facebook на ваших фото, тексты на английском, русском и тайском, план на месяц и ответы на отзывы Google: пишем с помощью ИИ, проверяет человек.",
  "sv6_t": "ИТ-отдел по подписке",
  "sv6_p": "от 7\u00a0900\u00a0฿ в месяц",
  "sv6_s": "Удалённая поддержка персонала вместо найма IT-менеджера.",
  "sv6_d": "Вместо найма IT-менеджера: удалённая поддержка персонала (почта, Wi-Fi, компьютеры, доступы, PMS и менеджер каналов), автоматизации и отчёт раз в месяц. В старших пакетах — ассистент для гостей и связь с вашей PMS.",
  "sv7_t": "Индивидуальные ассистенты и агенты",
  "sv7_p": "от 15\u00a0000\u00a0฿ разовой настройки; цена после разговора",
  "sv7_s": "ИИ-агенты и персональные помощники под ваши задачи, на заказ.",
  "sv7_d": "Разрабатываем ИИ-агентов под задачи бизнеса и персональных помощников для владельцев и команд, а также автоматические конвейеры производства кода и контента: посты, описания, отчёты.",
  "about_title": "Честно про нас",
  "about_d": "Мы маленькая студия на Самуи. Основатель Александр, разработчик. Sato — ИИ-помощник студии, он готовит демо и первые ответы и всегда говорит, что он ИИ. Громких кейсов пока нет, поэтому пилот на 14 дней ничем не рискует: если не подойдёт, вернём платёж полностью.",
  "faq_title": "Вопросы и ответы",
  "faq1_q": "Это ИИ?",
  "faq1_a": "Да. Ассистент — ИИ и говорит об этом сам. Он отвечает по информации о вашем отеле, которую вы нам даёте.",
  "faq2_q": "Что с данными гостей?",
  "faq2_a": "Журналы чатов ассистентов, которых мы ведём для бизнеса, удаляются сами через 7 дней, а номер телефона хранится только в виде необратимого хеша. Мы не продаём данные и не используем их для рекламы. Подробности — в",
  "faq_privacy": "политике конфиденциальности",
  "faq3_q": "Сколько стоит?",
  "faq3_a": "Гостевой ассистент начинается с пилота на 14 дней за 2\u00a0900\u00a0฿ с настройкой, дальше 2\u00a0900\u00a0฿ в месяц. Цены остальных услуг — в карточках выше.",
  "faq4_q": "А если не подойдёт?",
  "faq4_a": "Скажите нам в течение 14-дневного пилота — вернём оплату полностью.",
  "faq5_q": "Какие языки?",
  "faq5_a": "Английский, тайский и русский. Ассистент отвечает на языке, на котором пишет гость.",
  "faq6_q": "Кто подтверждает бронь?",
  "faq6_a": "Человек из вашей команды. Ассистент не подтверждает бронь, наличие мест, цены на даты и оплату: он передаёт сотрудникам готовую заявку.",
  "contact_title": "Связаться с нами",
  "contact_d": "Пришлите адрес вашего сайта — бесплатная проверка и демо на ваших данных в течение двух рабочих дней.",
  "c_wa": "WhatsApp",
  "c_line": "LINE",
  "c_mail": "Почта",
  "foot_ai": "Ответы чата-демо пишет ИИ.",
  "foot_privacy": "Политика конфиденциальности",
  "foot_ver": "Версия сайта 1.0 · сборка 29.11.2026"
},
// TH: заполнит Сато через Typhoon. Пока копия EN; тайский оставлен только там, где английский исходник не менялся с одобренного текущего сайта.
"th": {
  "meta_title": "Sato AI Studio — an AI guest assistant for hotels on Koh Samui",
  "meta_desc": "Sato AI Studio, Koh Samui: an AI assistant that answers your guests in WhatsApp, LINE and on your website, in English, Thai and Russian.",
  "nav_demo": "Try the demo",
  "hero_kicker": "AI studio on Koh Samui",
  "hero_title": "Your guests write at night. We answer.",
  "hero_sub": "An AI assistant for your hotel: it answers guests in WhatsApp, LINE and on your website, in English, Thai and Russian.",
  "hero_demo": "Try the demo",
  "hero_wa": "Write on WhatsApp",
  "chat_hi": "สวัสดีครับ ผมเป็นผู้ช่วย AI ของ Sato AI Studio ถามอะไรก็ได้เกี่ยวกับสตูดิโอ ไม่ว่าจะเป็นภาษาใด และดูว่าผมสามารถตอบคำถามให้โรงแรม ร้านอาหาร หรือธุรกิจของคุณได้อย่างไร",
  "chat_ph": "พิมพ์คำถามของคุณมาได้เลย",
  "chat_send": "ส่ง",
  "chat_note": "ผู้ช่วย AI คำถามของคุณจะถูกประมวลผลโดยบริการ AI และเราไม่ได้เก็บบันทึกการสนทนาไว้",
  "chat_label": "Your question",
  "chip1": "คุณทำอะไรอยู่ครับ",
  "chip2": "ค่าใช้จ่ายเท่าไหร่ครับ",
  "chip3": "คุณทำเรื่องนี้ให้ร้านอาหารของผมได้ไหมครับ?",
  "chat_err": "ขออภัยครับ ตอนนี้ตอบไม่ได้ กรุณาติดต่อเราทาง WhatsApp หรือ LINE",
  "m_title": "The short version",
  "m1_v": "≈ 2 s",
  "m1_t": "typical time for our live demo to answer a question",
  "m1_s": "Measured 29.11.2026: median 1.8 s over 12 questions",
  "m2_v": "EN · TH · RU",
  "m2_t": "The guest writes in their own language and gets the answer in it",
  "m2_s": "Languages of the guest assistant",
  "m3_v": "14 days",
  "m3_t": "Pilot: 2,900 ฿ with set-up. If it does not suit you, we refund in full",
  "m3_s": "Our terms, see How it works",
  "m4_v": "AI + people",
  "m4_t": "AI writes, people confirm: a person always handles booking and payment",
  "m4_s": "Our rule, see privacy policy, section 4",
  "m_note": "For the technically curious: 511 automated tests of the guest bot pass (run 29.11.2026). We publish quality figures only when they are measured the same way every time; the next set comes from our new test with simulated visitors.",
  "how_title": "How it works",
  "st1_t": "Free check",
  "st1_d": "เราตรวจสอบเว็บไซต์และช่องทางของคุณในมุมมองของแขกผู้มาเยือน และส่งรายการสั้น ๆ ของสิ่งที่เราพบกลับไปให้คุณ",
  "st2_t": "Demo on your own data",
  "st2_d": "ก่อนที่คุณจะจ่ายเงินใดๆ ลองใช้ผู้ช่วย AI ที่ตอบคำถามจากเว็บไซต์ของคุณเองก่อน",
  "st3_t": "14-day pilot",
  "st3_d": "2,900 ฿ with set-up included. If it does not suit you, we refund in full.",
  "how_after": "After that, 2,900 ฿ per month.",
  "svc_title": "What we do",
  "det_btn": "รายละเอียด",
  "close_btn": "ปิด",
  "cta_contact": "Write to us",
  "sv1_t": "Guest assistant",
  "sv1_p": "Pilot 14 days: 2,900 ฿, then 2,900 ฿ per month",
  "sv1_s": "Answers guests in WhatsApp, LINE and on your website, day and night, and hands your team a ready request.",
  "sv1_d": "หนึ่งช่องทางสำหรับ WhatsApp, LINE, แชทเว็บไซต์ และอีเมลจองห้องพัก ผู้ช่วย AI ตอบคำถามแขกได้ทุกช่วงเวลาจากเว็บไซต์ของคุณ ส่งคำขอที่พร้อมใช้งานให้ทีมงานคุณ และส่งข้อความแจ้งเตือนก่อนการมาถึงให้แขก เช่น วิธีเดินทาง เวลาเช็คอิน การรับส่งระหว่างสนามบิน และบริการเสริม",
  "sv2_t": "Website fixes",
  "sv2_p": "3,000–8,000 ฿ one-off",
  "sv2_s": "Speed, mobile layout, working booking buttons, security. A fixed price agreed in advance.",
  "sv2_d": "ความเร็ว, รูปแบบที่ใช้งานได้บนมือถือ, ปุ่มจองและติดต่อที่ใช้งานได้จริง, การเชื่อมต่อที่ปลอดภัย, ทำความสะอาดหน้าเว็บที่ถูกแฮก, ป้องกันโดเมนอีเมลของคุณจากข้อความปลอมแปลง แก้ไขครั้งเดียวหรือดูแลรายเดือนพร้อมรายงานสั้น ๆ",
  "sv3_t": "Website care",
  "sv3_p": "2,000–4,000 ฿ per month",
  "sv3_s": "Updates, backups, security checks and small changes, with a short report.",
  "sv3_d": "Monthly care for your website: updates, backups, security checks and small changes, with a short report every month. It also includes monitoring and the cookie-consent notice.",
  "sv4_t": "Hotel website",
  "sv4_p": "15,000 ฿; with direct booking 25,000 ฿",
  "sv4_s": "A fast website in English and Russian with a booking button, so more guests book with you directly.",
  "sv4_d": "เว็บไซต์ความเร็วสูงที่รองรับภาษาอังกฤษและรัสเซีย (ภาษาไทยตามคำขอ) มีปุ่มจองที่เชื่อมต่อกับระบบจองของคุณ หรือช่องทางอย่าง WhatsApp และ LINE เพื่อให้ผู้เข้าพักมากขึ้นจองโดยตรงกับคุณแทนการจองผ่าน OTA",
  "sv5_t": "Content with AI",
  "sv5_p": "from 5,900 ฿ per month",
  "sv5_s": "Posts and replies to reviews, written with AI and checked by a person.",
  "sv5_d": "โพสต์สำหรับ Instagram และ Facebook จากภาพถ่ายของคุณเอง พร้อมคำบรรยายเป็นภาษาอังกฤษ รัสเซีย และไทย แผนรายเดือน และการตอบรีวิวบน Google โดยเขียนด้วย AI แล้วตรวจสอบโดยมนุษย์",
  "sv6_t": "IT department by subscription",
  "sv6_p": "from 7,900 ฿ per month",
  "sv6_s": "Remote support for your staff instead of hiring an IT manager.",
  "sv6_d": "แทนการจ้างผู้จัดการด้านไอที: บริการสนับสนุนจากระยะไกลสำหรับพนักงานของคุณ (อีเมล ไวไฟ เครื่องคอมพิวเตอร์ การเข้าถึง PMS และตัวจัดการช่องทางการขาย) ระบบอัตโนมัติ และรายงานรายเดือน แผนที่ใหญ่ขึ้นจะเพิ่มผู้ช่วยแขกและลิงก์เชื่อมต่อกับ PMS ของคุณ",
  "sv7_t": "Custom assistants and agents",
  "sv7_p": "from 15,000 ฿ one-off set-up; price after a conversation",
  "sv7_s": "AI agents and personal assistants for your own tasks, built to order.",
  "sv7_d": "เราสร้างเอเย่นต์ปัญญาประดิษฐ์สำหรับงานธุรกิจของคุณ และผู้ช่วยส่วนตัวสำหรับเจ้าของกิจการและทีมงาน พร้อมด้วยระบบท่ออัตโนมัติที่ผลิตโค้ดและเนื้อหา เช่น โพสต์ คำอธิบาย และรายงาน",
  "about_title": "Honestly about us",
  "about_d": "We are a small studio on Koh Samui. Our founder is Alexander, a developer. Sato is the studio's AI assistant: it prepares demos and first replies, and always says it is an AI. We have no big case studies yet, so the 14-day pilot risks nothing for you: if it does not suit you, the payment is refunded in full.",
  "faq_title": "Questions and answers",
  "faq1_q": "Is this an AI?",
  "faq1_a": "Yes. The assistant is an AI and says so. It answers from the information about your hotel that you give us.",
  "faq2_q": "What happens to guest data?",
  "faq2_a": "Chat logs of the assistants we run for businesses are deleted automatically after 7 days, and a phone number is kept only as a one-way hash. We do not sell data and do not use it for advertising. Details are in the",
  "faq_privacy": "privacy policy",
  "faq3_q": "How much does it cost?",
  "faq3_a": "The guest assistant starts with a 14-day pilot for 2,900 ฿ with set-up included, then 2,900 ฿ per month. Prices of the other services are in the cards above.",
  "faq4_q": "What if it does not suit us?",
  "faq4_a": "Tell us during the 14-day pilot and we refund the payment in full.",
  "faq5_q": "Which languages?",
  "faq5_a": "English, Thai and Russian. The assistant replies in the language the guest writes in.",
  "faq6_q": "Who confirms a booking?",
  "faq6_a": "A person from your team. The assistant does not confirm bookings, availability, prices for dates or payments: it passes a ready request to your staff.",
  "contact_title": "Contact us",
  "contact_d": "ส่งที่อยู่เว็บไซต์ของคุณมาให้เรา — คุณจะได้รับการตรวจสอบฟรีและดูตัวอย่างข้อมูลของคุณเองภายในสองวันทำการ",
  "c_wa": "WhatsApp",
  "c_line": "LINE",
  "c_mail": "Email",
  "foot_ai": "Replies in the demo chat are written by AI.",
  "foot_privacy": "Privacy policy",
  "foot_ver": "Site version 1.0 · built 29.11.2026"
}
};

const LANGS = ["en", "ru", "th"];
const dict = () => I18N[document.documentElement.lang] || I18N.en;

function setLang(l) {
  if (!I18N[l]) l = "en";
  const d = I18N[l];
  document.documentElement.lang = l;
  document.querySelectorAll("[data-k]").forEach((e) => { const v = d[e.dataset.k]; if (v) e.textContent = v; });
  document.querySelectorAll("[data-ph]").forEach((e) => { const v = d[e.dataset.ph]; if (v) e.placeholder = v; });
  document.querySelectorAll("[data-al]").forEach((e) => { const v = d[e.dataset.al]; if (v) e.setAttribute("aria-label", v); });
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.l === l)));
  document.title = d.meta_title;
  const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute("content", d.meta_desc);
  try { localStorage.setItem("lang", l); } catch (e) { /* хранилище недоступно: язык просто не запомнится */ }
}
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.l)));

let start = "";
try { start = new URLSearchParams(location.search).get("lang") || ""; } catch (e) { start = ""; }   // ссылка вида ?lang=th
if (!I18N[start]) {
  try { start = localStorage.getItem("lang") || ""; } catch (e) { start = ""; }
}
if (!I18N[start]) {
  const n = (navigator.language || "en").slice(0, 2).toLowerCase();
  start = LANGS.indexOf(n) >= 0 ? n : "en";
}
setLang(start);

// мягкое появление блоков (не работает при prefers-reduced-motion и без IntersectionObserver)
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const els = document.querySelectorAll(".rv");
  document.documentElement.classList.add("js-rv");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
})();

// попап с полным описанием услуги
(function () {
  const dlg = document.getElementById("sd");
  if (!dlg || !dlg.showModal) return;
  function open(i) {
    const d = dict();
    document.getElementById("sdt").textContent = d["sv" + i + "_t"];
    document.getElementById("sdv").textContent = d["sv" + i + "_p"];
    document.getElementById("sdp").textContent = d["sv" + i + "_d"];
    dlg.showModal();
  }
  document.querySelectorAll("article.card[data-s]").forEach((c) => c.addEventListener("click", () => open(c.dataset.s)));
  document.getElementById("sdx").addEventListener("click", () => dlg.close());
  document.getElementById("sdc").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
})();

// счётчик посещений (A055): без cookie, без IP, без идентификации; уходят только тип события, язык и хост источника.
// Не шлём ничего, если включён Do Not Track или Global Privacy Control. Любая ошибка молча игнорируется.
/* hit:begin */
var HIT_URL = "https://sato-hotel.santex85.workers.dev/api/hit";
function hitOff() {
  try {
    return navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.msDoNotTrack === "1" || navigator.globalPrivacyControl === true;
  } catch (e) { return false; }
}
function hit(ev, ref) {
  try {
    if (hitOff()) return;
    var msg = { e: ev, lang: document.documentElement.lang || "en" };
    if (ref) msg.ref = ref;
    var body = JSON.stringify(msg);
    if (navigator.sendBeacon && navigator.sendBeacon(HIT_URL, body)) return;
    fetch(HIT_URL, { method: "POST", body: body, keepalive: true }).catch(function () {});
  } catch (e) { /* счётчик не должен ломать сайт */ }
}
function hitVisit() {
  try {
    var seen = false;
    try { seen = sessionStorage.getItem("hv") === "1"; if (!seen) sessionStorage.setItem("hv", "1"); } catch (e) { seen = false; }
    if (seen) return;
    var ref = "";
    try { if (document.referrer) { ref = new URL(document.referrer).hostname.replace(/^www\./, ""); if (ref === location.hostname) ref = ""; } } catch (e) { ref = ""; }
    hit("visit", ref);
  } catch (e) { /* молча */ }
}
/* hit:end */
hitVisit();
(function () {
  try {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (/^https:\/\/wa\.me\//.test(h)) a.addEventListener("click", function () { hit("wa"); });
      else if (/^https:\/\/line\.me\//.test(h)) a.addEventListener("click", function () { hit("line"); });
      else if (/^mailto:/.test(h)) a.addEventListener("click", function () { hit("mail"); });
    });
  } catch (e) { /* молча */ }
})();

// живой демо-чат: вопросы уходят в Cloudflare Worker (отель sato-demo), переписка не сохраняется
(function () {
  var API = "https://sato-hotel.santex85.workers.dev/api/chat", box = document.getElementById("msgs"), form = document.getElementById("cform"), inp = document.getElementById("cin"), btn = document.getElementById("csend"), chips = document.getElementById("chips");
  if (!box || !form) return;
  var sid = ""; try { sid = sessionStorage.getItem("sid") || ""; } catch (e) {}
  if (!/^[\w-]{8,64}$/.test(sid)) { sid = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + String(Date.now())).replace(/[^\w-]/g, "").slice(0, 40); if (sid.length < 8) sid += "00000000"; try { sessionStorage.setItem("sid", sid); } catch (e) {} }
  function add(cls, text) { var d = document.createElement("div"); d.className = "m " + cls; d.textContent = text; box.appendChild(d); box.scrollTop = box.scrollHeight; return d; }
  var busy = false, asked = false, hist = [];   // 29.11: the page keeps the conversation and sends the last turns; the server stores nothing
  function ask(q) {
    q = (q || "").trim(); if (!q || busy) return; busy = true; btn.disabled = true; chips.style.display = "none";
    if (!asked) { asked = true; hit("demo"); }
    add("g", q); inp.value = ""; var t = add("b typing", "…");
    var lang = document.documentElement.lang || "en";
    var err = function () { return (I18N[lang] || I18N.en).chat_err; };
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hotel: "sato-demo", room: "web", sid: sid, text: q, lang: lang, history: hist.slice(-8) }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) { t.className = "m b"; t.textContent = (j && j.reply) || err(); if (j && j.reply) { hist.push({ role: "user", content: q }, { role: "assistant", content: j.reply }); hist = hist.slice(-8); } })
      .catch(function () { t.className = "m b"; t.textContent = err(); })
      .then(function () { busy = false; btn.disabled = false; box.scrollTop = box.scrollHeight; });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(inp.value); });
  [].forEach.call(chips.querySelectorAll(".chip"), function (c) { c.addEventListener("click", function () { ask(dict()[c.dataset.k] || c.textContent); }); });
})();
