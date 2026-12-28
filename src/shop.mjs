export const SHOP = {
  bookUrl: "https://booksy.com/pl-pl/224874_royal-barbershop-kazimierz_barber-shop_8820_krakow",
  address: "Józefa Dietla 25, 31-070 Kraków (Kazimierz)",
  mapUrl: "https://maps.app.goo.gl/NYCiD62c4r9pYgvq6",
  siteUrl: "https://royalturkishbarber.pl",
  name: "Royal Turkish Barber",
  booksyName: "Royal Barbershop (Kazimierz)",
  street: "Józefa Dietla 25",
  postalCode: "31-070",
  geo: { lat: 50.0504638, lng: 19.9400379 },
  rating: "5.0",
  reviews: "260+",
  currency: "zł",
  hours: [
    ["10:00", "21:00"],
    ["10:00", "21:00"],
    ["10:00", "21:00"],
    ["10:00", "21:00"],
    ["10:00", "21:00"],
    ["10:00", "21:00"],
    ["11:00", "16:00"]
  ],
  services: [
    { pl: "Strzyżenie męskie", en: "Men's haircut", tr: "Erkek saç kesimi", uk: "Чоловіча стрижка", ru: "Мужская стрижка", note: { en: "Clipper and scissor cut", pl: "Strzyżenie maszynką i nożyczkami", tr: "Makine ve makasla kesim", uk: "Стрижка машинкою та ножицями", ru: "Стрижка машинкой и ножницами" }, min: 45, price: 80, img: "textured-crop", top: true },
    { pl: "Strzyżenie włosów + brody", en: "Haircut + beard", tr: "Saç + sakal kesimi", uk: "Стрижка + борода", ru: "Стрижка + борода", note: { en: "Combo: hair, beard and wax hair removal", pl: "Combo: włosy, broda i depilacja woskiem", tr: "Kombo: saç, sakal ve ağda", uk: "Комбо: волосся, борода та воскова депіляція", ru: "Комбо: волосы, борода и восковая депиляция" }, min: 60, price: 130, img: "mullet-beard", top: true, tag: { en: "Combo", pl: "Combo", tr: "Kombo", uk: "Комбо", ru: "Комбо" } },
    { pl: "Royal VIP", en: "Royal VIP", tr: "Royal VIP", uk: "Royal VIP", ru: "Royal VIP", note: { en: "The full Royal treatment", pl: "Pełne doświadczenie Royal", tr: "Tam Royal deneyimi", uk: "Повний ритуал Royal", ru: "Полный ритуал Royal" }, min: 75, price: 150, img: "barber-styling", top: true },
    { pl: "Strzyżenie brody", en: "Beard trim", tr: "Sakal düzeltme", uk: "Підстригання бороди", ru: "Стрижка бороды", note: { en: "Shape and line-up", pl: "Kształt i kontur", tr: "Form ve hat", uk: "Форма та контур", ru: "Форма и контур" }, min: 30, price: 70 },
    { pl: "Strzyżenie długich włosów", en: "Long hair cut", tr: "Uzun saç kesimi", uk: "Стрижка довгого волосся", ru: "Стрижка длинных волос", note: { en: "Scissor cut", pl: "Strzyżenie nożyczkami", tr: "Makasla kesim", uk: "Стрижка ножицями", ru: "Стрижка ножницами" }, min: 45, price: 110 },
    { pl: "Strzyżenie dziecięce", en: "Kids haircut", tr: "Çocuk saç kesimi", uk: "Дитяча стрижка", ru: "Детская стрижка", min: 30, price: 70, group: "kids" },
    { pl: "Strzyżenie Tata + Dziecko", en: "Dad + kid", tr: "Baba + çocuk kesimi", uk: "Тато + дитина", ru: "Папа + ребёнок", note: { en: "Two haircuts, back to back", pl: "Dwa strzyżenia, jedno po drugim", tr: "İki saç kesimi, arka arkaya", uk: "Дві стрижки одна за одною", ru: "Две стрижки подряд" }, min: 65, price: 140, group: "kids" }
  ],
  junior: [
    { pl: "Strzyżenie męskie", en: "Men's haircut", tr: "Erkek saç kesimi", uk: "Чоловіча стрижка", ru: "Мужская стрижка", min: 45, price: 50 },
    { pl: "Strzyżenie brody", en: "Beard trim", tr: "Sakal düzeltme", uk: "Підстригання бороди", ru: "Стрижка бороды", min: 30, price: 40 }
  ],
  team: [
    { name: { en: "Russell", pl: "Russell", tr: "Russell", uk: "Russell", ru: "Russell" }, role: { en: "Barber · Polish and English", pl: "Barber · polski i angielski", tr: "Berber · Lehçe ve İngilizce", uk: "Барбер · польська та англійська", ru: "Барбер · польский и английский" } },
    { name: { en: "Ayhem", pl: "Ayhem", tr: "Ayhem", uk: "Ayhem", ru: "Ayhem" }, role: { en: "Barber · Polish and English", pl: "Barber · polski i angielski", tr: "Berber · Lehçe ve İngilizce", uk: "Барбер · польська та англійська", ru: "Барбер · польский и английский" } },
    { name: { en: "Junior barber", pl: "Młodszy barber", tr: "Genç berber", uk: "Молодший барбер", ru: "Младший барбер" }, role: { en: "Lower prices, same standards", pl: "Niższe ceny, te same standardy", tr: "Uygun fiyatlar, aynı standartlar", uk: "Нижчі ціни, ті самі стандарти", ru: "Цены ниже, стандарты те же" } }
  ],
  gallery: [
    { img: "textured-crop", cap: { en: "Textured crop, low fade", pl: "Textured crop, niski fade", tr: "Textured crop, düşük geçiş", uk: "Textured crop, низький фейд", ru: "Textured crop, низкий фейд" } },
    { img: "messy-fringe", cap: { en: "Messy fringe, taper fade", pl: "Messy fringe, taper fade", tr: "Dağınık fringe, taper geçiş", uk: "Messy fringe, тейпер-фейд", ru: "Messy fringe, тейпер-фейд" } },
    { img: "classic-taper", cap: { en: "Classic taper, soft top", pl: "Klasyczny taper, miękki top", tr: "Klasik taper, yumuşak üst", uk: "Класичний тейпер, м’який топ", ru: "Классический тейпер, мягкий верх" } },
    { img: "french-crop", cap: { en: "French crop, mid fade", pl: "French crop, średni fade", tr: "French crop, orta geçiş", uk: "French crop, середній фейд", ru: "French crop, средний фейд" } },
    { img: "mullet-beard", cap: { en: "Textured mullet, taper fade", pl: "Teksturowany mullet, taper fade", tr: "Dokulu mullet, taper geçiş", uk: "Текстурований малет, тейпер-фейд", ru: "Текстурный маллет, тейпер-фейд" } },
    { img: "barber-styling", cap: { en: "Finishing touch", pl: "Ostatni szlif", tr: "Son dokunuş", uk: "Фінальний штрих", ru: "Финальный штрих" } }
  ]
};
