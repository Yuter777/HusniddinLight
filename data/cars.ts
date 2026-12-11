import type { L10n } from '../content/site'
import type { ServiceId } from './services'

/**
 * MASHINA MODELLARI
 *
 * Yangi model qo‘shish = shu ro‘yxatga bitta obyekt qo‘shish.
 * Sahifa avtomatik yaratiladi: /fara-remont/<slug> va /ru/remont-far/<slug>,
 * sitemap.xml, bosh sahifadagi kartochka va footer havolalari ham shu yerdan olinadi.
 *
 * Rasm: public/images/cars/ ichiga qo‘ying (kichik harf, probelsiz, masalan chevrolet-spark-fara.webp),
 * width/height — rasmning haqiqiy o‘lchami (piksel).
 */
export interface Car {
  slug: string
  brand: string
  /** Qisqa nom: sarlavha va kartochkalarda */
  model: string
  /** To‘liq nom: "Chevrolet Spark" */
  fullName: string
  image: { src: string; width: number; height: number; alt: L10n }
  /** Shu modelga mos xizmatlar (birinchisi — eng muhimi) */
  services: ServiceId[]
  /** <title> — oxiriga " | DALNIY.UZ" avtomatik qo‘shiladi (jami 60 belgigacha) */
  seoTitle: L10n
  /** meta description — 155 belgigacha */
  seoDescription: L10n
  h1: L10n
  /** 2–3 abzas: shu mashinaga xos matn */
  text: L10n<string[]>
}

export const cars: Car[] = [
  {
    slug: 'spark',
    brand: 'Chevrolet',
    model: 'Spark',
    fullName: 'Chevrolet Spark',
    image: {
      src: '/images/cars/chevrolet-spark-fara.webp',
      width: 1200,
      height: 1200,
      alt: { uz: 'Chevrolet Spark farasi', ru: 'Фара Chevrolet Spark' },
    },
    services: ['polish', 'repair', 'led', 'adjust'],
    seoTitle: {
      uz: 'Spark fara remonti va LED linza — Toshkent',
      ru: 'Ремонт фар Spark и установка LED линз в Ташкенте',
    },
    seoDescription: {
      uz: 'Chevrolet Spark fara remonti: polirovka, terlashni yo‘qotish, singan quloqchani tiklash va bi-LED linza qo‘yish. Sergeli avtobozori, Toshkent.',
      ru: 'Ремонт фар Chevrolet Spark: полировка, устранение запотевания, ремонт креплений и установка Bi-LED линз. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Chevrolet Spark fara remonti va LED linza qo‘yish',
      ru: 'Ремонт фар Chevrolet Spark и установка LED линз',
    },
    text: {
      uz: [
        'Chevrolet Spark — Toshkent ko‘chalarida eng ko‘p uchraydigan mashinalardan biri. Uning faralari ixcham, oynasi esa plastikdan (polikarbonat) qilingan, shuning uchun yillar o‘tib quyosh va changdan xiralashadi.',
        'Spark faralarida ko‘pincha uchta muammo uchraydi: oyna sarg‘ayib, nur kuchsizlanadi; ichiga namlik kirib, fara terlaydi; kichik zarbadan keyin mahkamlash quloqchasi (kreplenie) sinadi. Fara qimirlab tursa, nur ham joyida turmaydi.',
        'Sarg‘aygan farani polirovka bilan tiniq holga qaytarish mumkin, terlagan farani esa ochib, quritib, qayta germetiklash kerak. Kechasi ko‘p yuradiganlar uchun Spark faraga bi-LED linza qo‘yish ham mumkin — yaqin nur aniq chiziq bilan tushadi va to‘g‘ri sozlansa, qarshidagilarni qamashtirmaydi.',
      ],
      ru: [
        'Chevrolet Spark — одна из самых распространённых машин в Ташкенте. Фары у него компактные, а «стекло» пластиковое (поликарбонат), поэтому от солнца и пыли оно со временем мутнеет.',
        'Чаще всего с фарами Spark бывает три проблемы: пластик желтеет и свет становится слабым, внутрь попадает влага и фара потеет, а после небольшого удара ломаются крепления (ушки). Если фара болтается, свет тоже «гуляет».',
        'Пожелтевшую фару можно вернуть к прозрачности полировкой, а запотевшую — вскрыть, просушить и заново загерметизировать. Тем, кто много ездит ночью, подойдёт установка Bi-LED линз в фары Spark: ближний свет ложится чёткой линией и при правильной регулировке не слепит встречных.',
      ],
    },
  },

  {
    slug: 'cobalt',
    brand: 'Chevrolet',
    model: 'Cobalt',
    fullName: 'Chevrolet Cobalt',
    image: {
      src: '/images/cars/chevrolet-cobalt-fara.webp',
      width: 1000,
      height: 1000,
      alt: { uz: 'Chevrolet Cobalt farasi', ru: 'Фара Chevrolet Cobalt' },
    },
    services: ['led', 'polish', 'adjust', 'repair'],
    seoTitle: {
      uz: 'Cobalt fara remonti va bi-LED linza — Toshkent',
      ru: 'Ремонт фар Cobalt и Bi-LED линзы в Ташкенте',
    },
    seoDescription: {
      uz: 'Cobalt faraga bi-LED linza qo‘yish, polirovka va nurni sozlash — kechasi yo‘l yaxshi ko‘rinsin. Sergeli avtobozori, Toshkent.',
      ru: 'Установка Bi-LED линз в фары Cobalt, полировка и регулировка света — чтобы ночью было видно дорогу. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Cobalt faraga bi-LED linza qo‘yish va fara remonti',
      ru: 'Установка Bi-LED линз и ремонт фар Cobalt',
    },
    text: {
      uz: [
        'Chevrolet Cobalt Toshkentda ham taksi, ham oilaviy mashina sifatida juda ko‘p ishlatiladi. U kechasi ham ko‘p yuradi, shuning uchun faralarning holati bu mashina uchun ayniqsa muhim.',
        'Cobalt’ning zavod faralari oddiy galogen reflektorli. Ko‘p haydovchilar yaqin nur kechasi yetarli emasligini, ayniqsa yomg‘irda yo‘l yaxshi ko‘rinmasligini aytadi. Yillar o‘tib oyna ham xiralashadi, quyosh va yuvish vositalaridan sarg‘ayadi.',
        'Yorug‘likni yaxshilashning to‘g‘ri yo‘li — Cobalt faraga bi-LED linza o‘rnatish va keyin nurni sozlash. Oddiy «let» lampochkani reflektorga qo‘yish esa nurni tarqatib, qarshidagi haydovchilarni qamashtiradi. Fara xiralashgan bo‘lsa, avval polirovka qilish kerak.',
      ],
      ru: [
        'Chevrolet Cobalt в Ташкенте ездит и в такси, и в семьях. Машина много бывает в дороге и ночью, поэтому состояние фар для неё особенно важно.',
        'Штатные фары Cobalt — обычные галогеновые с отражателем. Многие водители говорят, что ближнего света ночью не хватает, особенно в дождь. Со временем пластик ещё и мутнеет, желтеет от солнца и автохимии.',
        'Правильный способ улучшить свет — установить в фары Cobalt Bi-LED линзы и после этого отрегулировать луч. Простая светодиодная лампа в отражателе рассеивает свет и слепит встречных. Если фара помутнела, начинать стоит с полировки.',
      ],
    },
  },

  {
    slug: 'nexia-3',
    brand: 'Chevrolet',
    model: 'Nexia 3',
    fullName: 'Chevrolet Nexia 3',
    image: {
      src: '/images/cars/chevrolet-nexia-3-fara.webp',
      width: 800,
      height: 414,
      alt: { uz: 'Chevrolet Nexia 3 farasi', ru: 'Фара Chevrolet Nexia 3' },
    },
    services: ['repair', 'polish', 'led', 'adjust'],
    seoTitle: {
      uz: 'Nexia 3 fara remonti va linza qo‘yish — Toshkent',
      ru: 'Ремонт фар Nexia 3 и установка линз в Ташкенте',
    },
    seoDescription: {
      uz: 'Nexia 3 fara remonti: terlash, xiralik, korpusdagi yoriqlar. Ichini tozalash, germetiklash va linza qo‘yish. Sergeli avtobozori, Toshkent.',
      ru: 'Ремонт фар Nexia 3: запотевание, муть, трещины корпуса. Чистка изнутри, герметизация и установка линз. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Nexia 3 fara remonti va linza qo‘yish',
      ru: 'Ремонт фар Nexia 3 и установка линз',
    },
    text: {
      uz: [
        'Chevrolet Nexia 3 (Ravon R3 nomi bilan ham tanilgan) — shahar ichida ko‘p yuradigan ommabop sedan. Faralari katta va plastik oynali, shuning uchun vaqt o‘tib ustki qatlami xiralashadi.',
        'Nexia 3 faralarida tez-tez uchraydigan holatlar: oyna sarg‘ayishi, ichkarida chang va namlik to‘planishi, korpusdagi mayda yoriqlar orqali suv kirishi. Fara uzoq vaqt terlab yursa, reflektorning yaltiroq qatlami ham buziladi.',
        'Bunday holatda farani ochib, ichini tozalash, yoriqlarni yopish va qayta germetiklash yordam beradi. Nur yetishmasa, Nexia 3 faraga linza qo‘yish va keyin nurni sozlash mumkin.',
      ],
      ru: [
        'Chevrolet Nexia 3 (она же Ravon R3) — популярный седан, который много ездит по городу. Фары у неё крупные, с пластиковым стеклом, поэтому со временем верхний слой мутнеет.',
        'Типичные случаи с фарами Nexia 3: желтеет стекло, внутри собираются пыль и конденсат, через мелкие трещины в корпусе попадает вода. Если фара долго потеет, портится и зеркальный слой отражателя.',
        'Помогает вскрытие фары, чистка изнутри, заделка трещин и новая герметизация. Если света не хватает, в фары Nexia 3 можно установить линзы и затем отрегулировать свет.',
      ],
    },
  },

  {
    slug: 'gentra',
    brand: 'Chevrolet',
    model: 'Gentra',
    fullName: 'Chevrolet Gentra',
    image: {
      src: '/images/cars/chevrolet-gentra-fara.webp',
      width: 1000,
      height: 541,
      alt: { uz: 'Chevrolet Gentra farasi', ru: 'Фара Chevrolet Gentra' },
    },
    services: ['polish', 'glass', 'led', 'repair'],
    seoTitle: {
      uz: 'Gentra fara remonti, polirovka, linza — Toshkent',
      ru: 'Ремонт и полировка фар Gentra в Ташкенте',
    },
    seoDescription: {
      uz: 'Gentra fara polirovka, steklo almashtirish va bi-LED linza qo‘yish. Xira va yorilgan faralarni tiklaymiz. Sergeli avtobozori, Toshkent.',
      ru: 'Полировка фар Gentra, замена стекла и установка Bi-LED линз. Восстанавливаем мутные и треснувшие фары. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Gentra fara remonti, polirovka va linza qo‘yish',
      ru: 'Ремонт и полировка фар Gentra, установка линз',
    },
    text: {
      uz: [
        'Chevrolet Gentra (Ravon Gentra) — Lacetti asosida yaratilgan va O‘zbekistonda juda ko‘p sotilgan sedan. Ko‘p Gentra’lar har kuni uzoq masofa yuradi, faralar esa doim quyosh, chang va qum ostida.',
        'Vaqt o‘tib oyna xiralashadi va sarg‘ayadi, nur tarqoq bo‘lib qoladi. Trassada tosh tegishidan oynada chuqur tirnalish yoki yoriq paydo bo‘ladi, mahkamlash joylari ham bo‘shashadi.',
        'Oynasi butun bo‘lsa, polirovka yetarli. Yorilgan bo‘lsa, Gentra fara steklosini almashtirish yoki farani remont qilish kerak. Kechasi yaxshiroq ko‘rish uchun Gentra faraga bi-LED linza qo‘yish ham mumkin.',
      ],
      ru: [
        'Chevrolet Gentra (Ravon Gentra) — седан на базе Lacetti, один из самых продаваемых в Узбекистане. Многие Gentra каждый день проезжают большие расстояния, а фары постоянно под солнцем, пылью и песком.',
        'Со временем стекло мутнеет и желтеет, свет становится рассеянным. От камней на трассе появляются глубокие царапины и трещины, разбалтываются крепления.',
        'Если стекло целое, достаточно полировки. Если треснуло — нужна замена стекла фары Gentra или ремонт. Для лучшей видимости ночью в фары Gentra можно поставить Bi-LED линзы.',
      ],
    },
  },

  {
    slug: 'lacetti',
    brand: 'Chevrolet',
    model: 'Lacetti',
    fullName: 'Chevrolet Lacetti',
    image: {
      src: '/images/cars/chevrolet-lacetti-fara.webp',
      width: 800,
      height: 526,
      alt: { uz: 'Chevrolet Lacetti faralari', ru: 'Фары Chevrolet Lacetti' },
    },
    services: ['repair', 'polish', 'led', 'trade'],
    seoTitle: {
      uz: 'Lacetti fara remonti va linza qo‘yish — Toshkent',
      ru: 'Ремонт фар Lacetti и установка линз в Ташкенте',
    },
    seoDescription: {
      uz: 'Eski Lacetti faralarini tiklash: polirovka, quloqchalar remonti, germetiklash va linza qo‘yish. Sergeli avtobozori, Toshkent.',
      ru: 'Восстановление старых фар Lacetti: полировка, ремонт креплений, герметизация и установка линз. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Lacetti fara remonti va linza qo‘yish',
      ru: 'Ремонт фар Lacetti и установка линз',
    },
    text: {
      uz: [
        'Chevrolet Lacetti yo‘llarimizda ko‘p yillardan beri yuradi. Ko‘p Lacetti’larning faralari zavoddan chiqqanidan beri almashtirilmagan, shuning uchun ularda yosh bilan bog‘liq barcha muammolar ko‘rinadi.',
        'Eng ko‘p uchraydiganlari: kuchli sarg‘aygan va xiralashgan oyna, eskirgan germetik orqali namlik kirishi, kuygan reflektor va singan mahkamlash quloqchalari.',
        'Eski Lacetti farasini ko‘pincha tiklab olsa bo‘ladi: polirovka, quloqchalarni tiklash, qayta germetiklash. Reflektor qattiq kuygan bo‘lsa, Lacetti faraga linza qo‘yish yaxshi yechim — yaqin nur endi reflektorga bog‘liq bo‘lmaydi.',
      ],
      ru: [
        'Chevrolet Lacetti ездит по нашим дорогам уже много лет. У многих машин фары стоят ещё заводские, поэтому на них видны все возрастные проблемы.',
        'Чаще всего это сильно пожелтевшее и мутное стекло, влага через старый герметик, выгоревший отражатель и сломанные крепления.',
        'Старую фару Lacetti часто можно восстановить: полировка, ремонт креплений, новая герметизация. Если отражатель сильно выгорел, хорошее решение — линзы в фары Lacetti: ближний свет больше не зависит от отражателя.',
      ],
    },
  },

  {
    slug: 'malibu',
    brand: 'Chevrolet',
    model: 'Malibu',
    fullName: 'Chevrolet Malibu',
    image: {
      src: '/images/cars/chevrolet-malibu-fara.webp',
      width: 964,
      height: 574,
      alt: { uz: 'Chevrolet Malibu farasi', ru: 'Фара Chevrolet Malibu' },
    },
    services: ['glass', 'repair', 'polish', 'adjust'],
    seoTitle: {
      uz: 'Malibu fara remonti va steklo — Toshkent',
      ru: 'Ремонт фар Malibu и замена стекла в Ташкенте',
    },
    seoDescription: {
      uz: 'Malibu fara remonti va steklo almashtirish — qimmat farani yangisiga almashtirishdan oldin. Sergeli avtobozori, Toshkent.',
      ru: 'Ремонт фар Malibu и замена стекла — прежде чем покупать дорогую новую фару. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Malibu fara remonti va steklo almashtirish',
      ru: 'Ремонт фар Malibu и замена стекла',
    },
    text: {
      uz: [
        'Chevrolet Malibu — biznes klassdagi sedan, uning faralari Spark yoki Cobalt’nikiga qaraganda ancha murakkab va qimmat. Shuning uchun shikastlangan farani darrov yangisiga almashtirishdan oldin remont imkoniyatini ko‘rib chiqish foydali.',
        'Malibu faralarida uchraydigan holatlar: oyna xiralashishi, tosh tegib yorilishi, ichkariga namlik kirishi, avariyadan keyin quloqchalar sinishi.',
        'Ko‘p hollarda farani to‘liq almashtirmasdan muammoni hal qilsa bo‘ladi: Malibu fara steklosini almashtirish, polirovka qilish yoki singan joylarini tiklash. Aniq yechimni farani ko‘rgandan keyin aytamiz.',
      ],
      ru: [
        'Chevrolet Malibu — седан бизнес-класса, и его фары заметно сложнее и дороже, чем у Spark или Cobalt. Поэтому прежде чем менять повреждённую фару на новую, стоит рассмотреть ремонт.',
        'Типичные случаи с фарами Malibu: помутневшее стекло, трещины от камней, влага внутри, сломанные после ДТП крепления.',
        'Часто проблему можно решить без покупки новой фары: заменить стекло фары Malibu, отполировать или восстановить сломанные места. Точное решение скажем после осмотра.',
      ],
    },
  },

  {
    slug: 'tracker',
    brand: 'Chevrolet',
    model: 'Tracker',
    fullName: 'Chevrolet Tracker',
    image: {
      src: '/images/cars/chevrolet-tracker-fara.webp',
      width: 1000,
      height: 512,
      alt: { uz: 'Chevrolet Tracker farasi', ru: 'Фара Chevrolet Tracker' },
    },
    services: ['glass', 'repair', 'polish', 'adjust'],
    seoTitle: {
      uz: 'Tracker fara remonti va steklo — Toshkent',
      ru: 'Ремонт фар Chevrolet Tracker в Ташкенте',
    },
    seoDescription: {
      uz: 'Chevrolet Tracker fara steklosini almashtirish, polirovka va remont: yoriq, tirnalish va terlashni bartaraf qilamiz. Sergeli avtobozori, Toshkent.',
      ru: 'Замена стекла фары Chevrolet Tracker, полировка и ремонт: трещины, царапины, запотевание. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Chevrolet Tracker fara remonti va steklo almashtirish',
      ru: 'Ремонт фар Chevrolet Tracker и замена стекла',
    },
    text: {
      uz: [
        'Chevrolet Tracker — zamonaviy krossover, uning faralari murakkab tuzilgan va arzon emas. Shuning uchun ularni ehtiyot qilish va shikastlanganda avval remont imkoniyatini ko‘rish muhim.',
        'Krossover yo‘lda ko‘proq tosh va changga duch keladi: oynada tirnalish va yoriqlar paydo bo‘ladi, mayda yoriqdan kirgan namlik esa ichkarida terlash hosil qiladi.',
        'Yoriq yoki chuqur tirnalish bo‘lsa, Tracker fara steklosini almashtirish butun farani almashtirishdan arzonroq yo‘l bo‘lishi mumkin. Xiralashgan oynani polirovka bilan tiklaymiz, avariyadan keyin singan quloqchalarni esa ta’mirlaymiz.',
      ],
      ru: [
        'Chevrolet Tracker — современный кроссовер, фары у него сложной конструкции и недешёвые. Поэтому их стоит беречь, а при повреждении сначала рассмотреть ремонт.',
        'Кроссовер чаще ловит камни и пыль: на стекле появляются царапины и трещины, а через микротрещины внутрь попадает влага, и фара потеет.',
        'При трещине или глубоких царапинах замена стекла фары Tracker может обойтись дешевле покупки новой фары. Помутневшее стекло восстанавливаем полировкой, сломанные после ДТП крепления — ремонтируем.',
      ],
    },
  },

  {
    slug: 'damas',
    brand: 'Chevrolet',
    model: 'Damas',
    fullName: 'Chevrolet Damas',
    image: {
      src: '/images/cars/chevrolet-damas-fara.webp',
      width: 1000,
      height: 595,
      alt: { uz: 'Chevrolet Damas faralari', ru: 'Фары Chevrolet Damas' },
    },
    services: ['polish', 'repair', 'adjust', 'trade'],
    seoTitle: {
      uz: 'Damas fara remonti va polirovka — Toshkent',
      ru: 'Ремонт и полировка фар Damas в Ташкенте',
    },
    seoDescription: {
      uz: 'Damas fara remonti, polirovka va nurni sozlash. Tiklab bo‘lmasa, yangi yoki ishlatilgan fara topishda yordam beramiz. Sergeli avtobozori, Toshkent.',
      ru: 'Ремонт, полировка и регулировка фар Damas. Если фару не восстановить — поможем подобрать новую или б/у. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Damas fara remonti va polirovka',
      ru: 'Ремонт и полировка фар Damas',
    },
    text: {
      uz: [
        'Damas — ish mashinasi: har kuni yuk va yo‘lovchi tashiydi, ertalabdan kechgacha yo‘lda. Uning faralari oddiy tuzilgan, lekin ular ham vaqt o‘tib eskiradi.',
        'Damas faralarida tez-tez uchraydigan holatlar: xira va sarg‘aygan oyna, korpusga suv kirishi, eskirgan ulagich va simlar tufayli chiroqning o‘chib-yonishi.',
        'Damas egasi uchun asosiy narsa — tejamli va ishonchli yechim. Farani tozalash, polirovka qilish, namlikni chiqarib qayta yopish va nurni to‘g‘ri sozlash kechasi ishlashni ancha xavfsiz qiladi. Fara tiklab bo‘lmasa, ishlatilgan yoki yangi farani topishda yordam beramiz.',
      ],
      ru: [
        'Damas — рабочая машина: каждый день возит грузы и пассажиров, с утра до вечера в дороге. Фары у него простые, но и они со временем изнашиваются.',
        'Частые проблемы с фарами Damas: мутное и пожелтевшее стекло, вода внутри корпуса, мигание света из-за старых разъёмов и проводки.',
        'Для владельца Damas главное — экономное и надёжное решение. Чистка, полировка, сушка с повторной герметизацией и правильная регулировка заметно повышают безопасность ночью. Если фару не восстановить, поможем подобрать б/у или новую.',
      ],
    },
  },

  {
    slug: 'epica',
    brand: 'Chevrolet',
    model: 'Epica',
    fullName: 'Chevrolet Epica',
    image: {
      src: '/images/cars/chevrolet-epica-fara.webp',
      width: 1000,
      height: 707,
      alt: { uz: 'Chevrolet Epica farasi', ru: 'Фара Chevrolet Epica' },
    },
    services: ['repair', 'polish', 'led', 'trade'],
    seoTitle: {
      uz: 'Epica fara remonti va linza qo‘yish — Toshkent',
      ru: 'Ремонт фар Chevrolet Epica в Ташкенте',
    },
    seoDescription: {
      uz: 'Chevrolet Epica fara remonti: yangi fara topish qiyin, shuning uchun borini tiklaymiz. Polirovka, germetiklash, linza. Sergeli avtobozori, Toshkent.',
      ru: 'Ремонт фар Chevrolet Epica: новые найти сложно, поэтому восстанавливаем родные. Полировка, герметизация, линзы. Ташкент, Сергели.',
    },
    h1: {
      uz: 'Epica fara remonti va linza qo‘yish',
      ru: 'Ремонт фар Chevrolet Epica и установка линз',
    },
    text: {
      uz: [
        'Chevrolet Epica ancha yillardan beri ishlab chiqarilmaydi, shuning uchun uning yangi farasini topish ko‘pincha qiyin va qimmat. Shu sababli Epica egalari uchun bor farani tiklash ko‘pincha eng to‘g‘ri yo‘l.',
        'Yillar davomida Epica faralarida oyna xiralashadi, germetik qurib, ichkariga namlik kira boshlaydi, reflektor kuyadi. Ba’zan bitta fara singan bo‘ladi va xuddi shunday ikkinchisini topish qiyinlashadi.',
        'Farani ochib, ichini tozalaymiz, singan joylarini tiklaymiz va qayta germetiklaymiz. Nurni yaxshilash uchun Epica faraga linza qo‘yish mumkin. Boshqa fara kerak bo‘lsa, ishlatilganini topishda yordam beramiz.',
      ],
      ru: [
        'Chevrolet Epica уже много лет не выпускается, поэтому новые фары для неё найти сложно и дорого. Для владельцев Epica восстановление своей фары часто оказывается самым разумным вариантом.',
        'С годами на фарах Epica мутнеет стекло, высыхает герметик и внутрь попадает влага, выгорает отражатель. Бывает, что одна фара разбита, а такую же вторую найти непросто.',
        'Мы вскрываем фару, чистим изнутри, восстанавливаем сломанное и заново герметизируем. Чтобы улучшить свет, в фары Epica можно установить линзы. Если нужна другая фара, поможем найти б/у.',
      ],
    },
  },

  {
    slug: 'kia-k3',
    brand: 'Kia',
    model: 'Kia K3',
    fullName: 'Kia K3',
    image: {
      src: '/images/cars/kia-k3-fara.webp',
      width: 1200,
      height: 746,
      alt: { uz: 'Kia K3 faralari', ru: 'Фары Kia K3' },
    },
    services: ['glass', 'repair', 'polish', 'adjust'],
    seoTitle: {
      uz: 'Kia K3 fara remonti va steklo — Toshkent',
      ru: 'Ремонт фар Kia K3 и замена стекла в Ташкенте',
    },
    seoDescription: {
      uz: 'Kia K3 fara steklosini almashtirish, quloqchalar remonti va germetiklash — butun farani almashtirmasdan. Sergeli avtobozori, Toshkent.',
      ru: 'Замена стекла фары Kia K3, ремонт креплений и герметизация — без покупки новой фары. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Kia K3 fara remonti va steklo almashtirish',
      ru: 'Ремонт фар Kia K3 и замена стекла',
    },
    text: {
      uz: [
        'Kia K3 — Toshkentda tobora ko‘p uchrayotgan zamonaviy sedan. Faralari murakkab tuzilgan: ko‘p versiyalarida LED kunduzgi chiroqlar va bir nechta modul bor, shuning uchun yangi fara arzon emas.',
        'Kia K3 faralarida uchraydigan holatlar: tosh tegib oyna yorilishi, oyna ichkaridan terlashi, avariyadan keyin mahkamlash quloqchalari sinishi.',
        'Ko‘p hollarda butun farani almashtirish shart emas: Kia K3 fara steklosini almashtirish, singan quloqchani tiklash yoki namlikni chiqarib, qayta germetiklash yetarli. Farani ko‘rib, eng tejamli yo‘lni aytamiz.',
      ],
      ru: [
        'Kia K3 — современный седан, который в Ташкенте встречается всё чаще. Фары у него сложные: во многих версиях есть светодиодные ходовые огни и несколько модулей, поэтому новая фара стоит недёшево.',
        'Типичные случаи с фарами Kia K3: трещины на стекле от камней, конденсат внутри, сломанные после ДТП крепления.',
        'Часто менять всю фару не нужно: достаточно заменить стекло фары Kia K3, отремонтировать крепления или просушить и заново загерметизировать. Осмотрим фару и предложим самый экономный вариант.',
      ],
    },
  },

  {
    slug: 'toyota-camry',
    brand: 'Toyota',
    model: 'Toyota Camry',
    fullName: 'Toyota Camry',
    image: {
      src: '/images/cars/toyota-camry-fara.webp',
      width: 800,
      height: 573,
      alt: { uz: 'Toyota Camry farasi', ru: 'Фара Toyota Camry' },
    },
    services: ['polish', 'glass', 'repair', 'led'],
    seoTitle: {
      uz: 'Camry fara remonti va polirovka — Toshkent',
      ru: 'Ремонт и полировка фар Toyota Camry в Ташкенте',
    },
    seoDescription: {
      uz: 'Toyota Camry fara polirovka, steklo almashtirish va remont — original farani saqlab qolamiz. Sergeli avtobozori, Toshkent.',
      ru: 'Полировка фар Toyota Camry, замена стекла и ремонт — сохраняем оригинальную фару. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Toyota Camry fara remonti va polirovka',
      ru: 'Ремонт и полировка фар Toyota Camry',
    },
    text: {
      uz: [
        'Toyota Camry — qimmat va obro‘li mashina, uning original faralari ham arzon emas. Shuning uchun Camry farasi shikastlansa, avval remont imkoniyatini ko‘rib chiqish mantiqli.',
        'Camry faralarida ko‘p uchraydigan holatlar: oynaning sarg‘ayishi va xiralashishi, mayda yoriqlar, ichkarida namlik va eskirgan germetik. Xira fara mashinaning umumiy ko‘rinishini ham buzadi.',
        'Polirovka Camry faralariga tiniqlikni qaytaradi, oyna yorilgan bo‘lsa — Camry fara steklosini almashtirsa bo‘ladi. Nur kuchsiz yoki tarqoq bo‘lsa, linza va sozlash bo‘yicha maslahat beramiz.',
      ],
      ru: [
        'Toyota Camry — дорогой и статусный автомобиль, и оригинальные фары у неё тоже недешёвые. Поэтому при повреждении фары Camry логично сначала рассмотреть ремонт.',
        'Частые проблемы с фарами Camry: пожелтевшее и мутное стекло, мелкие трещины, влага внутри и старый герметик. Мутные фары портят и общий вид машины.',
        'Полировка возвращает фарам Camry прозрачность, а треснувшее стекло можно заменить. Если свет слабый или рассеянный — подскажем по линзам и регулировке.',
      ],
    },
  },

  {
    slug: 'bmw',
    brand: 'BMW',
    model: 'BMW',
    fullName: 'BMW',
    image: {
      src: '/images/cars/bmw-fara.webp',
      width: 427,
      height: 320,
      alt: { uz: 'BMW faralari', ru: 'Фары BMW' },
    },
    services: ['glass', 'polish', 'repair', 'adjust'],
    seoTitle: {
      uz: 'BMW fara remonti va steklo — Toshkent',
      ru: 'Ремонт фар BMW и замена стекла в Ташкенте',
    },
    seoDescription: {
      uz: 'BMW fara steklosini almashtirish, polirovka va remont: sarg‘aygan, ko‘chgan yoki yorilgan oynani tiklaymiz. Sergeli avtobozori, Toshkent.',
      ru: 'Замена стекла фар BMW, полировка и ремонт: пожелтевшее, отслоившееся или треснувшее стекло. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'BMW fara remonti va steklo almashtirish',
      ru: 'Ремонт фар BMW и замена стекла',
    },
    text: {
      uz: [
        'BMW faralari — murakkab optika: ksenon yoki LED, «angel eyes» halqalari, ko‘p modellarida burilish va sozlash mexanizmlari. Yangi original fara juda qimmat, shuning uchun BMW fara remonti ko‘pincha eng oqilona yo‘l.',
        'Eski BMW’larda eng ko‘p uchraydigan muammo — oynaning sarg‘ayishi va xiralashishi, eskirgan germetik sababli oynaning ko‘chishi va ichkariga namlik kirishi. Tosh tegib yorilgan oyna ham tez-tez uchraydi.',
        'Bunday hollarda BMW fara steklosini almashtirish yoki polirovka qilish yetarli — korpus va optika esa o‘zinikicha qoladi. Avariyadan keyin singan quloqchalarni ham tiklaymiz.',
      ],
      ru: [
        'Фары BMW — сложная оптика: ксенон или LED, «ангельские глазки», во многих моделях — механизмы поворота и корректор. Новая оригинальная фара стоит очень дорого, поэтому ремонт фар BMW часто самый разумный путь.',
        'На BMW постарше чаще всего желтеет и мутнеет стекло, из-за старого герметика оно отходит, и внутрь попадает влага. Нередки и трещины от камней.',
        'В таких случаях достаточно замены стекла фары BMW или полировки — корпус и оптика остаются родными. После ДТП восстанавливаем и сломанные крепления.',
      ],
    },
  },

  {
    slug: 'mercedes',
    brand: 'Mercedes-Benz',
    model: 'Mercedes',
    fullName: 'Mercedes-Benz',
    image: {
      src: '/images/cars/mercedes-benz-fara.webp',
      width: 480,
      height: 320,
      alt: { uz: 'Mercedes-Benz farasi', ru: 'Фара Mercedes-Benz' },
    },
    services: ['glass', 'polish', 'repair', 'adjust'],
    seoTitle: {
      uz: 'Mercedes fara remonti va steklo — Toshkent',
      ru: 'Ремонт фар Mercedes и замена стекла в Ташкенте',
    },
    seoDescription: {
      uz: 'Mercedes-Benz fara steklosini almashtirish, polirovka va germetiklash — original optika saqlanadi. Sergeli avtobozori, Toshkent.',
      ru: 'Замена стекла фар Mercedes-Benz, полировка и герметизация — оригинальная оптика сохраняется. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Mercedes fara remonti va steklo almashtirish',
      ru: 'Ремонт фар Mercedes и замена стекла',
    },
    text: {
      uz: [
        'Mercedes-Benz faralari ham murakkab va qimmat: ko‘p modellarida ksenon yoki LED optika, sozlash mexanizmlari va elektronika bor. Butun farani yangisiga almashtirish katta xarajat.',
        'Mercedes faralarida uchraydigan holatlar: oynaning sarg‘ayishi va xiralashishi, chuqur tirnalishlar, yoriqlar, germetik eskirib, ichkariga suv kirishi.',
        'Ko‘p hollarda Mercedes fara steklosini almashtirish, polirovka va qayta germetiklash farani yaxshi holatga qaytaradi — original korpus va optika esa saqlanib qoladi. Farani ko‘rib, aniq variantni aytamiz.',
      ],
      ru: [
        'Фары Mercedes-Benz тоже сложные и дорогие: во многих моделях ксенон или LED, корректоры и электроника. Менять фару целиком — большие расходы.',
        'Типичные проблемы фар Mercedes: пожелтевшее и мутное стекло, глубокие царапины и трещины, вода внутри из-за старого герметика.',
        'Часто замена стекла фары Mercedes, полировка и новая герметизация возвращают фаре нормальный вид, а родной корпус и оптика сохраняются. Посмотрим фару и скажем точный вариант.',
      ],
    },
  },
]

export function findCar(slug: string): Car | undefined {
  return cars.find((c) => c.slug === slug)
}
