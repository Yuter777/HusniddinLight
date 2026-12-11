import { business } from '../content/business'
import { cars } from './cars'
import type { FaqItem } from './services'

const carList = cars.map((c) => c.fullName).join(', ')
const phone = business.phoneDisplay

/**
 * Bosh sahifadagi «Ko‘p beriladigan savollar».
 * Narx, muddat va kafolat bo‘yicha aniq raqamlar yo‘q — ular content/facts.ts → openQuestions da.
 */
export const homeFaq: FaqItem[] = [
  // TODO: egasi tasdiqlasin — narxlar (yoki "…dan boshlab") qo‘shilsa, javob aniqroq bo‘ladi
  {
    q: { uz: 'Fara remonti narxi qancha turadi?', ru: 'Сколько стоит ремонт фар?' },
    a: {
      uz: `Narx mashina modeliga, faraning holatiga va qanday ish kerakligiga bog‘liq. Aniq narxni aytishimiz uchun faraning rasmini Telegram’ga yuboring yoki qo‘ng‘iroq qiling: ${phone}.`,
      ru: `Цена зависит от модели машины, состояния фары и того, какая работа нужна. Чтобы назвать точную стоимость, пришлите фото фары в Telegram или позвоните: ${phone}.`,
    },
  },
  // TODO: egasi tasdiqlasin — har bir xizmatning odatiy muddati
  {
    q: { uz: 'Ish qancha vaqt oladi?', ru: 'Сколько времени занимает работа?' },
    a: {
      uz: 'Ish turiga bog‘liq. Polirovka yoki nurni sozlash odatda linza qo‘yish yoki farani ochib ta’mirlashdan tezroq bitadi. Aniq vaqtni farani ko‘rgandan keyin aytamiz.',
      ru: 'Зависит от вида работ. Полировка или регулировка обычно занимают меньше времени, чем установка линз или ремонт со вскрытием фары. Точное время скажем после осмотра.',
    },
  },
  // TODO: egasi tasdiqlasin — kafolat bormi, qancha muddat
  {
    q: { uz: 'Ishga kafolat berasizlarmi?', ru: 'Даёте ли вы гарантию?' },
    a: {
      uz: 'Kafolat shartlari xizmat turiga qarab farq qiladi. Batafsil ma’lumotni qo‘ng‘iroq qilib yoki Telegram orqali so‘rang.',
      ru: 'Условия гарантии зависят от вида работ. Подробности уточните по телефону или в Telegram.',
    },
  },
  // TODO: egasi tasdiqlasin — oldindan yozilish shartmi
  {
    q: { uz: 'Oldindan yozilish kerakmi?', ru: 'Нужно ли записываться заранее?' },
    a: {
      uz: `Kelishdan oldin qo‘ng‘iroq qilib qo‘ysangiz yaxshi — usta qachon bo‘sh ekanini aytadi va kutib qolmaysiz. Biz ${business.hours.label.uz.toLowerCase()} ishlaymiz.`,
      ru: `Лучше позвонить перед приездом — мастер скажет, когда свободен, и вам не придётся ждать. Мы работаем: ${business.hours.label.ru.toLowerCase()}.`,
    },
  },
  {
    q: {
      uz: 'Qaysi mashinalarning faralari bilan ishlaysiz?',
      ru: 'С фарами каких машин вы работаете?',
    },
    a: {
      uz: `${carList}. Modelingiz ro‘yxatda bo‘lmasa, qo‘ng‘iroq qilib so‘rang.`,
      ru: `${carList}. Если вашей модели нет в списке, позвоните и уточните.`,
    },
  },
  // TODO: egasi tasdiqlasin — qonun talablari haqida rasmiy pozitsiya
  {
    q: {
      uz: 'Faraga LED yoki linza qo‘yish mumkinmi, ko‘zni qamashtirmaydimi?',
      ru: 'Можно ли ставить LED и линзы, не будут ли они слепить?',
    },
    a: {
      uz: 'Qamashtirish lampochkaning o‘zidan emas, nur qanday tarqalishidan bo‘ladi. Galogen uchun yasalgan reflektorga oddiy LED («let») lampochka qo‘yilsa, nur tarqalib ketadi va qarshidagilarning ko‘zini qamashtiradi. Linza (bi-LED modul) esa nurni aniq chiziq bilan pastga yo‘naltiradi; o‘rnatilgandan keyin nur albatta sozlanishi kerak. Rasmiy talablar bo‘yicha savolingiz bo‘lsa, qo‘ng‘iroq qilib so‘rang.',
      ru: 'Слепит не сама лампа, а то, как распределяется свет. Если поставить обычную LED-лампу в отражатель, рассчитанный на галоген, свет рассеивается и слепит встречных. Линза (Bi-LED модуль) направляет свет вниз с чёткой границей; после установки свет обязательно нужно отрегулировать. По официальным требованиям уточните по телефону.',
    },
  },
  // TODO: egasi tasdiqlasin — polirovkadan keyin qanday himoya qoplamasi ishlatiladi
  {
    q: {
      uz: 'Polirovka qilingan fara yana sarg‘ayadimi?',
      ru: 'Пожелтеет ли фара снова после полировки?',
    },
    a: {
      uz: 'Plastik oyna quyosh nuridan sarg‘ayadi, shuning uchun vaqt o‘tib bu jarayon qaytadan boshlanishi mumkin. Polirovkadan keyin himoya qatlami surtilsa, u sekinlashadi. Natija qancha saqlanishi quyosh, yuvish vositalari va mashina qayerda turishiga bog‘liq.',
      ru: 'Пластиковое стекло желтеет от солнца, поэтому со временем процесс может начаться снова. Защитное покрытие после полировки его замедляет. Сколько продержится результат, зависит от солнца, автохимии и того, где стоит машина.',
    },
  },
  {
    q: { uz: 'Qayerda joylashgansiz?', ru: 'Где вы находитесь?' },
    a: {
      uz: `Toshkent, ${business.address.uz.district}, ${business.address.uz.place}. Ish vaqti: ${business.hours.label.uz.toLowerCase()}. Aniq joyni «Manzil» bo‘limidagi xaritada ko‘rishingiz mumkin.`,
      ru: `Ташкент, ${business.address.ru.district}, ${business.address.ru.place}. Время работы: ${business.hours.label.ru.toLowerCase()}. Точное место — на карте в разделе «Адрес».`,
    },
  },
  {
    q: {
      uz: 'Ishlatilgan faralarni sotib olasizlarmi?',
      ru: 'Покупаете ли вы б/у фары?',
    },
    a: {
      uz: 'Ha. Faraning rasmini va mashina modelini Telegram’ga yuboring — holatiga qarab narx aytamiz. Yangi va ishlatilgan faralarni sotamiz ham.',
      ru: 'Да. Пришлите фото фары и модель машины в Telegram — по состоянию назовём цену. Также продаём новые и б/у фары.',
    },
  },
  {
    q: {
      uz: 'Terlagan (namlik kirgan) farani tuzatsa bo‘ladimi?',
      ru: 'Можно ли починить запотевшую фару?',
    },
    a: {
      uz: 'Ha. Namlik odatda eskirgan germetik, korpusdagi yoriq yoki yo‘qolgan qopqoq orqali kiradi. Farani ochib, quritamiz, sababini topamiz va qayta germetiklaymiz. Faqat quritib qo‘yish yetmaydi — sabab qolsa, namlik qaytadi.',
      ru: 'Да. Влага обычно попадает через старый герметик, трещину в корпусе или потерянную крышку. Вскрываем фару, сушим, находим причину и заново герметизируем. Просто просушить мало — если причина останется, влага вернётся.',
    },
  },
]
