const directory = [
  {
    id: 'marzipan', name: 'Кондитерська «Марципан»', price: 600, rating: 4.9, reviews: 128,
    district: 'Центр', specialties: ['Бісквітні', 'Мусові'], nutFree: true,
    dates: [21, 22, 25, 28, 6, 7, 19], december: [2, 7, 12],
    booked: ['2026-11-04', '2026-11-17', '2026-11-20', '2026-11-23'],
    occasions: ['День народження', 'Річниця', 'Весілля', 'Дитяче свято'],
    about: 'Готуємо авторські торти з натуральних інгредієнтів понад 6 років. Спеціалізуємося на весільних та дитячих тортах.',
  },
  {
    id: 'solodka-olia', name: '«Солодка Оля»', price: 550, rating: 4.8, reviews: 94,
    district: 'Поділ', specialties: ['Шоколадні', 'Бісквітні'], nutFree: false,
    dates: [22, 24, 26], december: [1, 8, 15],
    occasions: ['День народження', 'Дитяче свято'],
    about: 'Печу шоколадні торти на сімейні свята. Готую ганаш із темного шоколаду та добираю начинку до вашого смаку.',
  },
  {
    id: 'torty-vid-anny', name: '«Торти від Анни»', price: 700, rating: 5.0, reviews: 67,
    district: 'Оболонь', specialties: ['Вершкові', 'Весільні'], nutFree: true,
    dates: [21, 25, 29], december: [4, 11, 18],
    occasions: ['Весілля', 'Річниця'],
    about: 'Створюю весільні торти зі свіжими ягодами й ніжним вершковим кремом. Для декору використовую квіти з цукрової пасти.',
  },
  {
    id: 'vanilne-nebo', name: '«Ванільне небо»', price: 650, rating: 4.8, reviews: 112,
    district: 'Печерськ', specialties: ['Бісквітні', 'Карамельні'], nutFree: true,
    dates: [25, 26, 28], december: [3, 10, 17],
    occasions: ['День народження', 'Річниця'],
    about: 'Готуємо ванільні бісквіти з домашньою солоною карамеллю. Прикрашаємо торти карамельним мереживом.',
  },
  {
    id: 'cream-coffee', name: '«Крем і кава»', price: 500, rating: 4.7, reviews: 53,
    district: 'Солом’янка', specialties: ['Кавові', 'Тірамісу'], nutFree: false,
    dates: [23, 25, 27], december: [5, 12],
    occasions: ['Річниця', 'Корпоратив'],
    about: 'Поєднуємо бісквіт з еспресо, кремом із маскарпоне та какао. Готуємо також десерти з кавою без кофеїну.',
  },
  {
    id: 'dessert-studio', name: '«Десертна майстерня»', price: 800, rating: 4.9, reviews: 81,
    district: 'Печерськ', specialties: ['Мусові', 'Ягідні'], nutFree: true,
    dates: [21, 23, 28], december: [6, 13],
    occasions: ['День народження', 'Річниця'],
    about: 'Робимо мусові торти із сезонним ягідним конфі. Для кожного замовлення підбираємо відтінок дзеркальної глазурі.',
  },
  {
    id: 'honey-poppy', name: '«Мед і мак»', price: 600, rating: 4.8, reviews: 42,
    district: 'Позняки', specialties: ['Медівники', 'Маківники'], nutFree: true,
    dates: [24, 26, 30], december: [2, 9],
    occasions: ['Сімейне свято', 'День народження'],
    about: 'Випікаємо тонкі коржі на липовому меду. Улюблені рецепти майстерні — медівник зі сметанним кремом і маківник із вишнею.',
  },
  {
    id: 'magic-biscuit', name: '«Чарівний бісквіт»', price: 750, rating: 4.9, reviews: 63,
    district: 'Поділ', specialties: ['Бісквітні', 'Цитрусові'], nutFree: false,
    dates: [22, 27, 29], december: [3, 10],
    occasions: ['Весілля', 'Корпоратив'],
    about: 'Наш фірмовий торт поєднує лимонний курд, повітряний бісквіт і меренгу. Готуємо й багатоярусні торти для великих свят.',
  },
  {
    id: 'pistachio', name: '«Фісташка»', price: 780, rating: 4.9, reviews: 57,
    district: 'Лук’янівка', specialties: ['Горіхові', 'Ягідні'], nutFree: false,
    dates: [23, 27, 30], december: [5, 8],
    occasions: ['Річниця', 'Весілля'],
    about: 'Готуємо власну фісташкову пасту та поєднуємо її з малиновим конфі й крем-сиром.',
  },
  {
    id: 'coconut', name: '«Кокосова хмарка»', price: 580, rating: 4.7, reviews: 39,
    district: 'Оболонь', specialties: ['Кокосові', 'Вершкові'], nutFree: false,
    dates: [24, 25, 29], december: [4, 12],
    occasions: ['Дитяче свято', 'День народження'],
    about: 'Спеціалізуємося на кокосових тортах із легким кремом і цукерками ручної роботи.',
  },
  {
    id: 'cherry', name: '«Вишня в шоколаді»', price: 620, rating: 4.8, reviews: 76,
    district: 'Нивки', specialties: ['Шоколадні', 'Ягідні'], nutFree: true,
    dates: [21, 26, 29], december: [6, 11],
    occasions: ['День народження', 'Корпоратив'],
    about: 'Випікаємо шоколадні коржі, додаємо соковиту вишню та збиті вершки. Декоруємо торти шоколадною стружкою.',
  },
  {
    id: 'violet', name: '«Бузок»', price: 810, rating: 5.0, reviews: 36,
    district: 'Печерськ', specialties: ['Весільні', 'Квіткові'], nutFree: true,
    dates: [26, 28, 29], december: [3, 10],
    occasions: ['Весілля', 'Річниця'],
    about: 'Робимо святкові торти з плавними переходами кольору, квітами з крему й лохиною.',
  },
  {
    id: 'mango', name: '«Манго і маракуя»', price: 730, rating: 4.8, reviews: 48,
    district: 'Дарниця', specialties: ['Мусові', 'Фруктові'], nutFree: true,
    dates: [23, 27, 28], december: [1, 6],
    occasions: ['День народження', 'Випускний'],
    about: 'Працюємо з пюре манго й маракуї. Поєднуємо тропічні смаки з ванільним мусом і тонкою глазур’ю.',
  },
  {
    id: 'bento', name: '«Бенто від Лізи»', price: 690, rating: 4.9, reviews: 32,
    district: 'Центр', specialties: ['Бенто', 'Вінтажні'], nutFree: false,
    dates: [22, 24, 30], december: [6, 14],
    occasions: ['Побачення', 'Річниця', 'День народження'],
    about: 'Печу торти у формі серця. Додаю до декору вишні, кремові виточки й персональні написи.',
  },
  {
    id: 'orange', name: '«Цедра»', price: 640, rating: 4.7, reviews: 29,
    district: 'Голосіїв', specialties: ['Цитрусові', 'Вершкові'], nutFree: false,
    dates: [], december: [],
    occasions: ['День народження', 'Річниця'],
    about: 'Готуємо торти з апельсиновим курдом, свіжими цитрусами та розмарином. Усі дати на найближчий час уже зайняті.',
  },
];

export const bakers = directory.map(({ dates: november, december, ...baker }, index) => {
  // The first three entries are the suggested dates shown on the profile.
  const dates = [
    ...november.map((day) => `2026-11-${String(day).padStart(2, '0')}`),
    ...december.map((day) => `2026-12-${String(day).padStart(2, '0')}`),
  ];
  return {
    ...baker,
    dates,
    shortName: baker.name.replace(/^Кондитерська /, ''),
    featured: index < 4,
    ratingLabel: baker.rating.toFixed(1).replace('.', ','),
  };
});

export const popularBakers = bakers.filter((baker) => baker.featured);

export function withFilters(path, query, changes = {}) {
  const params = new URLSearchParams(query);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }
  return params.size ? `${path}?${params}` : path;
}
