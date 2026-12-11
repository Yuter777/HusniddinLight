import type { L10n } from '../content/site'
import { SERVICE_SLUGS } from './routes'

export type ServiceId = 'repair' | 'led' | 'polish' | 'glass' | 'adjust' | 'trade'
export type ServiceIcon = 'wrench' | 'lens' | 'sparkle' | 'glass' | 'target' | 'swap'

export interface FaqItem {
  q: L10n
  a: L10n
}

export interface Service {
  id: ServiceId
  /** URL qismi: /xizmatlar/<uz> va /ru/uslugi/<ru> */
  slug: L10n
  icon: ServiceIcon
  /** Qisqa nom (menyu, kartochka) */
  name: L10n
  /** Kartochkadagi bitta jumla */
  short: L10n
  /** <title> — oxiriga " | DALNIY.UZ" avtomatik qo‘shiladi (jami 60 belgigacha) */
  seoTitle: L10n
  /** meta description — 155 belgigacha */
  seoDescription: L10n
  h1: L10n
  lead: L10n<string[]>
  /** «Qachon kerak bo‘ladi» ro‘yxati */
  problems: L10n<string[]>
  /** «Ish qanday bajariladi» — umumiy tavsif. TODO: egasi tasdiqlasin (content/facts.ts → openQuestions) */
  steps: L10n<string[]>
  /** Sahifada solishtirish slayderi */
  compare?: 'polish' | 'led'
  faq: FaqItem[]
  related: ServiceId[]
}

export const services: Service[] = [
  {
    id: 'repair',
    slug: SERVICE_SLUGS.repair,
    icon: 'wrench',
    name: { uz: 'Fara remonti', ru: 'Ремонт фар' },
    short: {
      uz: 'Singan, yorilgan, terlagan yoki ishlamay qolgan farani tiklaymiz.',
      ru: 'Восстанавливаем разбитые, треснувшие, запотевшие и неработающие фары.',
    },
    seoTitle: {
      uz: 'Fara remonti Toshkentda: singan, terlagan fara',
      ru: 'Ремонт фар в Ташкенте: трещины, запотевание',
    },
    seoDescription: {
      uz: 'Singan, yorilgan va namlik kirgan faralarni ta’mirlaymiz: kreplenie, korpus, germetik. Sergeli avtobozori, Toshkent. Tel: +998 94 320 11 61.',
      ru: 'Ремонтируем разбитые, треснувшие и запотевшие фары: крепления, корпус, герметизация. Ташкент, Сергелийский авторынок. +998 94 320 11 61.',
    },
    h1: {
      uz: 'Fara remonti — singan, yorilgan va terlagan faralarni tiklash',
      ru: 'Ремонт фар: трещины, сломанные крепления, запотевание',
    },
    lead: {
      uz: [
        'Fara shikastlansa, uni darrov yangisiga almashtirish shart emas. Ko‘p hollarda singan quloqchani (kreplenie) tiklash, yoriqni yopish yoki ichidagi namlikni chiqarib, farani qayta germetiklash yetarli bo‘ladi.',
        'Fara remonti odatda yangi fara olishdan arzonroq tushadi, original korpus va optika esa o‘z joyida qoladi. Farani ko‘rib, uni tiklash mumkinmi yoki almashtirish kerakmi — ochiq aytamiz.',
      ],
      ru: [
        'Если фара повреждена, это ещё не значит, что её нужно менять. Часто достаточно восстановить сломанное крепление (ушко), заделать трещину или вскрыть фару, просушить и заново загерметизировать.',
        'Ремонт фары обычно обходится дешевле новой, а родной корпус и оптика остаются на месте. Посмотрим фару и честно скажем, можно ли её восстановить или лучше заменить.',
      ],
    },
    problems: {
      uz: [
        'Mahkamlash quloqchalari (kreplenie) singan, fara joyida qimirlaydi',
        'Korpus yoki oyna yorilgan',
        'Ichiga namlik kirgan, fara terlaydi',
        'Ichida chang va kir to‘plangan, nur xira',
        'Ulagich (raz’yom) yoki sim kuyib, chiroq ishlamay qolgan',
        'Avariyadan keyin fara shikastlangan',
      ],
      ru: [
        'Сломаны крепления (ушки), фара болтается',
        'Треснул корпус или стекло',
        'Внутрь попала влага, фара потеет',
        'Внутри пыль и грязь, свет тусклый',
        'Сгорел разъём или проводка, фара не горит',
        'Фара повреждена после ДТП',
      ],
    },
    steps: {
      uz: [
        'Farani ko‘rib chiqamiz va nima qilish kerakligini tushuntiramiz',
        'Kerak bo‘lsa, farani ochib, ichini tozalaymiz',
        'Singan quloqchalarni tiklaymiz, yoriqlarni yopamiz',
        'Namlik kirmasligi uchun qayta germetiklaymiz',
        'Farani joyiga qo‘yib, nurni tekshiramiz',
      ],
      ru: [
        'Осматриваем фару и объясняем, что нужно сделать',
        'При необходимости вскрываем фару и чистим изнутри',
        'Восстанавливаем крепления, заделываем трещины',
        'Заново герметизируем, чтобы влага не попадала внутрь',
        'Ставим фару на место и проверяем свет',
      ],
    },
    faq: [
      {
        q: {
          uz: 'Terlagan farani o‘zim quritib olsam bo‘ladimi?',
          ru: 'Можно ли просто просушить запотевшую фару?',
        },
        a: {
          uz: 'Vaqtincha bo‘ladi, lekin namlik qayerdan kirayotgani topilmasa, u yana qaytadi. Odatda sabab — eskirgan germetik, korpusdagi yoriq yoki yo‘qolgan qopqoq. Farani ochib, quritib, sababini bartaraf qilib, qayta yopish kerak.',
          ru: 'Временно — да, но если не найти, откуда попадает влага, она вернётся. Обычно причина в старом герметике, трещине в корпусе или потерянной крышке. Фару нужно вскрыть, просушить, устранить причину и заново загерметизировать.',
        },
      },
      {
        q: {
          uz: 'Singan farani tuzatsa bo‘ladimi yoki yangisini olish kerakmi?',
          ru: 'Разбитую фару можно отремонтировать или нужно покупать новую?',
        },
        a: {
          uz: 'Ko‘p hollarda tuzatsa bo‘ladi: singan quloqchalar tiklanadi, yoriqlar yopiladi, steklo alohida almashtiriladi. Agar korpus juda qattiq singan bo‘lsa, yangi yoki ishlatilgan fara topishda yordam beramiz.',
          ru: 'Чаще всего можно отремонтировать: восстановить крепления, заделать трещины, отдельно заменить стекло. Если корпус разбит слишком сильно, поможем подобрать новую или б/у фару.',
        },
      },
    ],
    related: ['glass', 'polish', 'adjust'],
  },

  {
    id: 'led',
    slug: SERVICE_SLUGS.led,
    icon: 'lens',
    name: { uz: 'LED va bi-LED linza qo‘yish', ru: 'Установка LED и Bi-LED линз' },
    short: {
      uz: 'Faraga linza o‘rnatamiz — kechasi yo‘lni yaxshiroq ko‘rasiz.',
      ru: 'Ставим линзы в фары, чтобы ночью дорогу было видно лучше.',
    },
    seoTitle: {
      uz: 'LED va bi-LED linza qo‘yish — Toshkent',
      ru: 'Установка Bi-LED линз в фары — Ташкент',
    },
    seoDescription: {
      uz: 'Faraga LED va bi-LED linza qo‘yish: aniq nur chizig‘i va qarshidagilarni qamashtirmaydigan sozlash. Spark, Cobalt, Gentra va boshqalar. Toshkent.',
      ru: 'Установка LED и Bi-LED линз в фары: чёткая граница света и регулировка без ослепления встречных. Spark, Cobalt, Gentra и другие. Ташкент.',
    },
    h1: {
      uz: 'Faraga LED va bi-LED linza qo‘yish',
      ru: 'Установка LED и Bi-LED линз в фары',
    },
    lead: {
      uz: [
        'Zavod faralarining ko‘pchiligi galogen lampochka uchun yasalgan reflektorli faralar. Ularga oddiy LED lampochka («let») qo‘yilsa, nur yo‘lga emas, har tomonga tarqaladi: yo‘l baribir yaxshi ko‘rinmaydi, qarshidan kelayotganlarning esa ko‘zi qamashadi.',
        'Linza (bi-LED modul) nurni aniq chiziq bilan yo‘lga yo‘naltiradi: yaqin nur — pastga, uzoq nur — uzoqqa. To‘g‘ri o‘rnatilib, sozlangan linza kechasi haydashni ancha qulay qiladi.',
      ],
      ru: [
        'Большинство штатных фар — отражательные, рассчитанные на галогеновую лампу. Если поставить в них обычную светодиодную лампу, свет рассеивается во все стороны: дорогу всё равно видно плохо, а встречных водителей слепит.',
        'Линза (Bi-LED модуль) направляет свет на дорогу с чёткой границей: ближний — вниз, дальний — вдаль. Правильно установленная и отрегулированная линза делает ночную езду заметно комфортнее.',
      ],
    },
    problems: {
      uz: [
        'Kechasi yaqin nur yo‘lni yaxshi yoritmaydi',
        'Galogen lampochka sarg‘ish va xira nur beradi',
        'Oddiy LED lampochka qo‘yilgan, qarshidagilar chiroq ko‘rsatadi',
        'Yomg‘ir va tumanda yo‘l chizig‘i ko‘rinmaydi',
      ],
      ru: [
        'Ночью ближний свет плохо освещает дорогу',
        'Галогеновая лампа даёт жёлтый тусклый свет',
        'Стоят обычные LED-лампы, и встречные моргают дальним',
        'В дождь и туман не видно разметку',
      ],
    },
    steps: {
      uz: [
        'Mashina va fara turiga mos linza tanlaymiz',
        'Farani ochib, linzani ichiga mahkam o‘rnatamiz',
        'Farani qayta germetiklab yopamiz',
        'Nur chizig‘i to‘g‘ri tushishi uchun sozlaymiz',
      ],
      ru: [
        'Подбираем линзу под машину и тип фары',
        'Вскрываем фару и надёжно устанавливаем линзу',
        'Заново герметизируем фару',
        'Регулируем, чтобы граница света ложилась правильно',
      ],
    },
    compare: 'led',
    faq: [
      {
        q: {
          uz: 'Linza qarshidagi haydovchining ko‘zini qamashtirmaydimi?',
          ru: 'Линзы не слепят встречных?',
        },
        a: {
          uz: 'To‘g‘ri o‘rnatilgan va sozlangan linza qamashtirmaydi: u yaqin nurni aniq chiziq bilan pastga yo‘naltiradi. Ko‘zni qamashtirish ko‘pincha galogen reflektorga oddiy LED lampochka qo‘yilganda yoki nur noto‘g‘ri sozlanganda bo‘ladi.',
          ru: 'Правильно установленная и отрегулированная линза не слепит: она направляет ближний свет вниз с чёткой границей. Слепят обычно светодиодные лампы в галогеновом отражателе или неправильно настроенный свет.',
        },
      },
      {
        q: {
          uz: '«Let» lampochka bilan linzaning farqi nima?',
          ru: 'Чем LED-лампа отличается от линзы?',
        },
        a: {
          uz: 'LED («let») lampochka — bu faqat lampochka: u zavod reflektoriga qo‘yiladi va nur reflektor qanday yasalgan bo‘lsa, shunday tarqaladi. Linza — alohida optik modul: u nurni o‘zi yig‘ib, yo‘lga to‘g‘ri yo‘naltiradi. Shuning uchun natija ham, narx ham farq qiladi.',
          ru: 'LED-лампа — это просто лампа: её ставят в штатный отражатель, и свет распределяется так, как позволяет отражатель. Линза — отдельный оптический модуль: она сама собирает свет и направляет его на дорогу. Поэтому отличаются и результат, и цена.',
        },
      },
    ],
    related: ['adjust', 'polish', 'repair'],
  },

  {
    id: 'polish',
    slug: SERVICE_SLUGS.polish,
    icon: 'sparkle',
    name: { uz: 'Fara tozalash va polirovka', ru: 'Полировка фар' },
    short: {
      uz: 'Xira va sarg‘aygan faralarga tiniqlikni qaytaramiz.',
      ru: 'Возвращаем прозрачность мутным и пожелтевшим фарам.',
    },
    seoTitle: {
      uz: 'Fara polirovka — xira va sarg‘aygan faralar',
      ru: 'Полировка фар в Ташкенте — мутные и жёлтые фары',
    },
    seoDescription: {
      uz: 'Sarg‘aygan va xira faralarni tozalash va polirovka qilish — oyna tiniq, nur kuchliroq bo‘ladi. Sergeli avtobozori, Toshkent. Tel: +998 94 320 11 61.',
      ru: 'Полировка пожелтевших и мутных фар: стекло снова прозрачное, свет ярче. Сергелийский авторынок, Ташкент. Тел.: +998 94 320 11 61.',
    },
    h1: {
      uz: 'Fara tozalash va polirovka — xira, sarg‘aygan faralar uchun',
      ru: 'Полировка фар: убираем муть и желтизну',
    },
    lead: {
      uz: [
        'Ko‘pchilik zamonaviy faralarning oynasi aslida shisha emas, polikarbonat plastikdan qilingan. Quyosh, qum, chang va yuvish vositalari ta’sirida uning ustki qatlami vaqt o‘tib xiralashadi va sarg‘ayadi.',
        'Xira oyna nurning bir qismini o‘tkazmaydi va tarqatib yuboradi — kechasi yo‘l yomonroq ko‘rinadi, mashina esa eskiroq ko‘rinadi. Polirovka shikastlangan ustki qatlamni olib tashlab, oynaga tiniqlikni qaytaradi.',
      ],
      ru: [
        'У большинства современных фар «стекло» на самом деле не стеклянное, а из поликарбоната. От солнца, песка, пыли и автохимии его верхний слой со временем мутнеет и желтеет.',
        'Мутное стекло задерживает и рассеивает часть света — ночью дорогу видно хуже, а машина выглядит старше. Полировка снимает повреждённый верхний слой и возвращает стеклу прозрачность.',
      ],
    },
    problems: {
      uz: [
        'Fara sarg‘ayib qolgan',
        'Oyna xiralashgan, mayda tirnalishlar ko‘p',
        'Kechasi nur kuchsiz va tarqoq',
        'Mashinani sotishdan oldin ko‘rinishini yangilash kerak',
      ],
      ru: [
        'Фары пожелтели',
        'Стекло мутное, много мелких царапин',
        'Ночью свет слабый и рассеянный',
        'Нужно освежить вид машины перед продажей',
      ],
    },
    steps: {
      uz: [
        'Fara atrofidagi bo‘yoqni yopib, himoyalaymiz',
        'Shikastlangan ustki qatlamni bosqichma-bosqich jilvirlab olamiz',
        'Polirovka qilib, oynaga tiniqlikni qaytaramiz',
        'Natijani yorug‘da tekshiramiz',
      ],
      ru: [
        'Заклеиваем краску вокруг фары',
        'Поэтапно снимаем повреждённый верхний слой',
        'Полируем до прозрачности',
        'Проверяем результат на свету',
      ],
    },
    compare: 'polish',
    faq: [
      {
        q: {
          uz: 'Fara ichkaridan xira bo‘lsa, polirovka yordam beradimi?',
          ru: 'Поможет ли полировка, если фара мутная изнутри?',
        },
        a: {
          uz: 'Yo‘q, polirovka faqat oynaning tashqi yuzasiga ta’sir qiladi. Agar xiralik ichkarida bo‘lsa (namlik izlari, chang, kuygan reflektor), farani ochib tozalash kerak — bu fara remonti.',
          ru: 'Нет, полировка работает только с внешней поверхностью стекла. Если муть внутри (следы влаги, пыль, выгоревший отражатель), фару нужно вскрывать и чистить — это уже ремонт фары.',
        },
      },
      {
        q: {
          uz: 'Polirovka uchun farani yechish kerakmi?',
          ru: 'Нужно ли снимать фару для полировки?',
        },
        a: {
          uz: 'Odatda yo‘q — ko‘p mashinalarda fara joyida turgan holda polirovka qilinadi. Fara faqat ichini tozalash kerak bo‘lsa yechiladi.',
          ru: 'Обычно нет — на большинстве машин фары полируют прямо на месте. Снимать нужно, только если требуется чистка изнутри.',
        },
      },
    ],
    related: ['repair', 'glass', 'led'],
  },

  {
    id: 'glass',
    slug: SERVICE_SLUGS.glass,
    icon: 'glass',
    name: { uz: 'Fara steklosini almashtirish', ru: 'Замена стекла фары' },
    short: {
      uz: 'Yorilgan yoki chuqur tirnalgan oyna (steklo) o‘rniga yangisini qo‘yamiz.',
      ru: 'Меняем треснувшее или сильно поцарапанное стекло фары.',
    },
    seoTitle: {
      uz: 'Fara steklo almashtirish — Toshkent',
      ru: 'Замена стекла фары в Ташкенте',
    },
    seoDescription: {
      uz: 'Yorilgan, teshilgan yoki chuqur tirnalgan fara steklosini almashtirish — butun farani olishdan arzonroq. BMW, Mercedes, Camry, Malibu va boshqalar.',
      ru: 'Замена треснувшего или сильно поцарапанного стекла фары — дешевле, чем покупать новую фару. BMW, Mercedes, Camry, Malibu и другие. Ташкент.',
    },
    h1: {
      uz: 'Fara oynasini (steklo) almashtirish',
      ru: 'Замена стекла фары',
    },
    lead: {
      uz: [
        'Ko‘p hollarda faraning faqat tashqi oynasi (steklo) shikastlanadi: tosh tegib yoriladi, teshiladi yoki polirovka bilan ketmaydigan darajada chuqur tirnaladi. Korpus va ichki optika esa butun qoladi.',
        'Bunday holatda butun farani almashtirish shart emas — eski stekloni ehtiyotkorlik bilan olib, yangisini germetik bilan o‘rnatish yetarli. Ayniqsa BMW, Mercedes, Toyota Camry kabi qimmat faralar uchun bu sezilarli tejash.',
      ],
      ru: [
        'Часто повреждается только наружное стекло фары: трескается от камня, пробивается или покрывается царапинами, которые не убрать полировкой. Корпус и внутренняя оптика при этом целые.',
        'В таком случае менять фару целиком не нужно — достаточно аккуратно снять старое стекло и установить новое на герметик. Особенно это выгодно для дорогих фар: BMW, Mercedes, Toyota Camry.',
      ],
    },
    problems: {
      uz: [
        'Oyna tosh tegib yorilgan yoki teshilgan',
        'Polirovka bilan ketmaydigan chuqur tirnalishlar',
        'Eski germetik qurib, oyna ko‘chib ketgan',
        'Yoriqdan suv kirib, fara terlaydi',
      ],
      ru: [
        'Стекло треснуло или пробито камнем',
        'Глубокие царапины, которые не уходят при полировке',
        'Старый герметик высох, стекло отходит',
        'Через трещину попадает вода, фара потеет',
      ],
    },
    steps: {
      uz: [
        'Mashina modeli bo‘yicha mos steklo topamiz',
        'Farani isitib, eski oyna va germetikni ajratamiz',
        'Ichini changdan tozalaymiz',
        'Yangi stekloni yangi germetik bilan o‘rnatamiz',
      ],
      ru: [
        'Подбираем стекло под модель машины',
        'Прогреваем фару, снимаем старое стекло и герметик',
        'Чистим фару изнутри от пыли',
        'Ставим новое стекло на новый герметик',
      ],
    },
    faq: [
      {
        q: {
          uz: 'Har qanday mashinaga steklo topiladimi?',
          ru: 'Стекло найдётся для любой машины?',
        },
        a: {
          uz: 'Bu mashina modeli va ishlab chiqarilgan yiliga bog‘liq. Modelingiz va yilini Telegram’ga yozib yuboring — mos steklo bor-yo‘qligini aniqlab aytamiz.',
          ru: 'Это зависит от модели и года выпуска. Напишите модель и год в Telegram — уточним, есть ли подходящее стекло.',
        },
      },
      {
        q: {
          uz: 'Steklo almashtirilgandan keyin fara terlamaydimi?',
          ru: 'Не будет ли фара потеть после замены стекла?',
        },
        a: {
          uz: 'Yangi steklo yangi germetik bilan o‘rnatiladi, shuning uchun namlik kirmasligi kerak. Agar fara oldin ham terlagan bo‘lsa, ishdan oldin uning sababini ham tekshiramiz.',
          ru: 'Новое стекло ставится на новый герметик, поэтому влага попадать не должна. Если фара потела и раньше, перед работой проверим и причину.',
        },
      },
    ],
    related: ['polish', 'repair', 'trade'],
  },

  {
    id: 'adjust',
    slug: SERVICE_SLUGS.adjust,
    icon: 'target',
    name: { uz: 'Fara sozlash', ru: 'Регулировка фар' },
    short: {
      uz: 'Nur yo‘lga to‘g‘ri tushsin va qarshidagilarni qamashtirmasin.',
      ru: 'Свет освещает дорогу и не слепит встречных.',
    },
    seoTitle: {
      uz: 'Fara sozlash — nur yo‘nalishini to‘g‘rilash',
      ru: 'Регулировка света фар в Ташкенте',
    },
    seoDescription: {
      uz: 'Fara nurini sozlash: qarshidagilarni qamashtirmasin, yo‘lni yaxshi yoritsin. Linza yoki fara almashtirilgandan keyin albatta kerak. Toshkent, Sergeli.',
      ru: 'Регулировка света фар: дорога освещена, встречные не ослеплены. Обязательно после установки линз или замены фары. Ташкент, Сергели.',
    },
    h1: {
      uz: 'Fara sozlash — nur yo‘nalishini to‘g‘rilash',
      ru: 'Регулировка фар — правильное направление света',
    },
    lead: {
      uz: [
        'Eng yaxshi fara ham noto‘g‘ri sozlansa, foydasi kam: nur juda baland bo‘lsa, qarshidan kelayotganlarni qamashtiradi, juda past bo‘lsa — yo‘lning uzog‘i ko‘rinmaydi.',
        'Nur yo‘nalishi linza yoki fara almashtirilgandan keyin, avariyadan so‘ng yoki osma (xodovoy) ta’miridan keyin o‘zgaradi. Ba’zan ikkala fara har xil balandlikka tushadi. Sozlash bularning barchasini to‘g‘rilaydi.',
      ],
      ru: [
        'Даже лучшая фара мало полезна, если она неправильно настроена: слишком высокий свет слепит встречных, слишком низкий — не даёт видеть дорогу вдали.',
        'Направление света сбивается после установки линз или замены фары, после ДТП или ремонта ходовой. Бывает, что две фары светят на разную высоту. Регулировка всё это исправляет.',
      ],
    },
    problems: {
      uz: [
        'Qarshidan kelayotganlar chiroq ko‘rsatadi',
        'Nur juda pastga tushadi, uzoq ko‘rinmaydi',
        'Ikki fara har xil balandlikka uradi',
        'Linza yoki fara yaqinda almashtirilgan',
      ],
      ru: [
        'Встречные моргают фарами',
        'Свет бьёт слишком низко, вдаль не видно',
        'Фары светят на разную высоту',
        'Недавно меняли фару или ставили линзы',
      ],
    },
    steps: {
      uz: [
        'Nur hozir qayerga tushayotganini tekshiramiz',
        'Sozlash vintlari orqali balandlik va yo‘nalishni to‘g‘rilaymiz',
        'Ikkala farani bir xil holatga keltiramiz',
      ],
      ru: [
        'Проверяем, куда сейчас светят фары',
        'Регулировочными винтами выставляем высоту и направление',
        'Выравниваем обе фары',
      ],
    },
    faq: [
      {
        q: {
          uz: 'Fara sozlash qachon kerak bo‘ladi?',
          ru: 'Когда нужна регулировка фар?',
        },
        a: {
          uz: 'Linza yoki yangi fara qo‘yilgandan keyin, avariyadan so‘ng, osma ta’miridan keyin va qarshidagi haydovchilar tez-tez chiroq ko‘rsata boshlasa.',
          ru: 'После установки линз или новой фары, после ДТП или ремонта ходовой, а также если встречные водители часто моргают вам фарами.',
        },
      },
    ],
    related: ['led', 'repair', 'polish'],
  },

  {
    id: 'trade',
    slug: SERVICE_SLUGS.trade,
    icon: 'swap',
    name: { uz: 'Fara sotish va sotib olish', ru: 'Продажа и скупка фар' },
    short: {
      uz: 'Yangi va ishlatilgan faralar sotamiz, eski faralaringizni sotib olamiz.',
      ru: 'Продаём новые и б/у фары, покупаем ваши старые.',
    },
    seoTitle: {
      uz: 'Fara sotish va sotib olish — Toshkent',
      ru: 'Купить или продать фару в Ташкенте',
    },
    seoDescription: {
      uz: 'Yangi va ishlatilgan faralar sotamiz, eski faralaringizni sotib olamiz. Model va yilini yozing — bor variantlarni aytamiz. Sergeli avtobozori, Toshkent.',
      ru: 'Продаём новые и б/у фары, выкупаем ваши старые. Напишите модель и год — подскажем варианты. Сергелийский авторынок, Ташкент.',
    },
    h1: {
      uz: 'Fara sotish va sotib olish — yangi va ishlatilgan',
      ru: 'Продажа и скупка фар — новые и б/у',
    },
    lead: {
      uz: [
        'Ba’zan farani tiklab bo‘lmaydi yoki tiklash foydasiz bo‘ladi. Bunday hollarda mashinangizga mos yangi yoki ishlatilgan fara topishda yordam beramiz.',
        'Agar sizda keraksiz fara qolgan bo‘lsa — masalan, mashinani sotgansiz yoki faralarni almashtirgansiz — uni sotib olamiz. Narx faraning holatiga qarab kelishiladi.',
      ],
      ru: [
        'Иногда фару не восстановить или ремонт не имеет смысла. Тогда поможем подобрать новую или б/у фару под вашу машину.',
        'Если у вас осталась ненужная фара — например, продали машину или поменяли фары, — мы её купим. Цена зависит от состояния.',
      ],
    },
    problems: {
      uz: [
        'Fara tiklab bo‘lmaydigan darajada singan',
        'Bitta fara yo‘qolgan yoki o‘g‘irlangan',
        'Mashinani sotdingiz, eski faralar ortib qoldi',
        'Ishlatilgan faralarni sotmoqchisiz',
      ],
      ru: [
        'Фара разбита так, что не восстановить',
        'Одна фара утеряна или украдена',
        'Продали машину, остались старые фары',
        'Хотите продать б/у фары',
      ],
    },
    steps: {
      uz: [
        'Mashina modeli va yilini yoki faraning rasmini yuboring',
        'Bor variantlar va narxni aytamiz',
        'Kelishsak, Sergeli avtobozorida uchrashamiz',
      ],
      ru: [
        'Пришлите модель и год машины или фото фары',
        'Скажем, какие есть варианты и сколько стоит',
        'Договорились — встречаемся на Сергелийском авторынке',
      ],
    },
    faq: [
      {
        q: {
          uz: 'Farani sotish uchun nima qilish kerak?',
          ru: 'Что нужно, чтобы продать фару?',
        },
        a: {
          uz: 'Faraning rasmini va mashina modelini Telegram’ga yuboring. Holatiga qarab narxni aytamiz va qachon kelishingiz mumkinligini kelishib olamiz.',
          ru: 'Пришлите в Telegram фото фары и модель машины. По состоянию назовём цену и договоримся, когда приехать.',
        },
      },
    ],
    related: ['repair', 'glass', 'polish'],
  },
]

export function findServiceBySlug(slug: string, locale: keyof L10n): Service | undefined {
  return services.find((s) => s.slug[locale] === slug)
}

export function getService(id: ServiceId): Service {
  const s = services.find((x) => x.id === id)
  if (!s) throw new Error(`Unknown service: ${id}`)
  return s
}
