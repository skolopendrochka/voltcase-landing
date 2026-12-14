import type { Rarity } from 'voltcase-ui'

export interface LootItem {
  id: string
  title: string
  rarity: Rarity
}

export interface CaseInfo {
  id: string
  title: string
  subtitle: string
  price: string
  rarity: Rarity
  badge?: string
  loot: LootItem[]
}

export const cases: CaseInfo[] = [
  {
    id: 'ion',
    title: 'Ионный контракт',
    subtitle: 'Ночной набор: спокойные цвета и один яркий акцент.',
    price: '240 кредитов',
    rarity: 'rare',
    badge: 'Старт',
    loot: [
      { id: 'ion-1', title: 'Пыльный контур', rarity: 'common' },
      { id: 'ion-2', title: 'Серый протокол', rarity: 'common' },
      { id: 'ion-3', title: 'Синий импульс', rarity: 'uncommon' },
      { id: 'ion-4', title: 'Бирюзовый след', rarity: 'uncommon' },
      { id: 'ion-5', title: 'Ночной контур', rarity: 'rare' },
      { id: 'ion-6', title: 'Фиолетовый шрам', rarity: 'rare' },
      { id: 'ion-7', title: 'Розовый неон', rarity: 'epic' },
      { id: 'ion-8', title: 'Ионная искра', rarity: 'legendary' },
    ],
  },
  {
    id: 'polar',
    title: 'Полярный архив',
    subtitle: 'Холодная палитра и более частые эпические имена.',
    price: '480 кредитов',
    rarity: 'epic',
    loot: [
      { id: 'polar-1', title: 'Снежный шум', rarity: 'common' },
      { id: 'polar-2', title: 'Ледяная кромка', rarity: 'uncommon' },
      { id: 'polar-3', title: 'Северная дуга', rarity: 'uncommon' },
      { id: 'polar-4', title: 'Полярный след', rarity: 'rare' },
      { id: 'polar-5', title: 'Синий архив', rarity: 'rare' },
      { id: 'polar-6', title: 'Аврора', rarity: 'epic' },
      { id: 'polar-7', title: 'Холодный неон', rarity: 'epic' },
      { id: 'polar-8', title: 'Белая корона', rarity: 'legendary' },
    ],
  },
  {
    id: 'gold',
    title: 'Золотой протокол',
    subtitle: 'Самый заметный кейс демо. Всё равно только картинка на экране.',
    price: '960 кредитов',
    rarity: 'legendary',
    badge: 'Витрина',
    loot: [
      { id: 'gold-1', title: 'Латунный край', rarity: 'uncommon' },
      { id: 'gold-2', title: 'Тёплый контур', rarity: 'rare' },
      { id: 'gold-3', title: 'Янтарный шрам', rarity: 'rare' },
      { id: 'gold-4', title: 'Медовый неон', rarity: 'epic' },
      { id: 'gold-5', title: 'Чернёное золото', rarity: 'epic' },
      { id: 'gold-6', title: 'Корона протокола', rarity: 'legendary' },
      { id: 'gold-7', title: 'Солнечный замок', rarity: 'legendary' },
      { id: 'gold-8', title: 'Чистый слиток', rarity: 'legendary' },
    ],
  },
]

export const steps = [
  {
    n: '01',
    title: 'Выбери кейс',
    text: 'Три витринных набора отличаются цветом и составом ленты.',
  },
  {
    n: '02',
    title: 'Запусти спин',
    text: 'Лента проезжает и останавливается на заранее выбранном предмете.',
  },
  {
    n: '03',
    title: 'Смотри редкость',
    text: 'Цвет полоски — это редкость. Предмет никуда не отправляется.',
  },
]

export const faq = [
  {
    id: 'real',
    title: 'Это настоящие кейсы?',
    content:
      'Нет. VOLTCASE — учебный интерфейс. Названия предметов выдуманы, оплаты нет, Steam и инвентарь не подключены.',
  },
  {
    id: 'money',
    title: 'Кредиты можно купить?',
    content:
      'Нет. Цены на карточках нужны, чтобы карточка выглядела как товар: с названием, ценой и кнопкой. Списать их нельзя.',
  },
  {
    id: 'stop',
    title: 'Кто решает, на чём остановится лента?',
    content:
      'Перед анимацией страница выбирает случайный предмет из ленты этого кейса и передаёт его индекс в компонент.',
  },
  {
    id: 'kit',
    title: 'Откуда взяты блоки страницы?',
    content:
      'Шапка, кнопки, поля, переключатель, карточки, аккордеон и лента приходят из библиотеки voltcase-ui.',
  },
]
