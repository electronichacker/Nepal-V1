/* ============================================================
   NEPAL GRID // data.js  —  real data + content (Census 2021,
   Wikimedia Commons photos, public facts). Sources in footer.
   ============================================================ */
const NP = {

  meta: {
    nameNe: "नेपाल",
    nameEn: "NEPAL",
    tagline: "THE ROOF OF THE WORLD",
    welcomeNe: "संसारलाई नेपालको स्वागत छ",
    welcomeEn: "WELCOME TO NEPAL — FROM THE ROOF OF THE WORLD",
    bsYear: "२०८३"
  },

  heroStats: [
    ["AREA", "147,516", "km²"],
    ["POPULATION", "29,164,578", "Census 2021"],
    ["8,000M PEAKS", "8", "of the world's 14"],
    ["LANGUAGES", "124", "142 ethnic groups"],
    ["UNESCO SITES", "10", "8 cultural · 2 natural"]
  ],

  /* narration played in a deep male voice (Web Speech API) */
  narration: [
    "Welcome... to Nepal. The roof of the world.",
    "Here, eight of the planet's fourteen highest mountains rise into the sky, crowned by Sagarmatha, Mount Everest, at eight thousand, eight hundred and forty-eight metres.",
    "Nepal is a federal democratic republic, home to more than twenty-nine million people, speaking one hundred and twenty-four languages, across one hundred and forty-two ethnic groups.",
    "In Kathmandu, ancient temples and neon nights share the same street, and the great Boudhanath stupa watches over the valley like a beacon.",
    "In Lumbini, the Buddha was born. In Chitwan, rhinos and tigers walk the jungle. In Mustang, a walled desert kingdom hides behind the Himalaya.",
    "From the tea hills of Ilam to the sacred lakes of Rara and Gosainkunda, Nepal is ancient soul, and future mind.",
    "This is Nepal. From the roof of the world, we welcome you. Jai Nepal!"
  ],

  provinces: [
    { name: "Koshi",        ne: "कोशी",        capital: "Biratnagar",   pop: 4961412, area: 25905 },
    { name: "Madhesh",      ne: "मधेश",        capital: "Janakpur",     pop: 6114600, area: 9661 },
    { name: "Bagmati",      ne: "बागमती",      capital: "Hetauda",      pop: 6116866, area: 20300 },
    { name: "Gandaki",      ne: "गण्डकी",      capital: "Pokhara",      pop: 2466427, area: 21504 },
    { name: "Lumbini",      ne: "लुम्बिनी",    capital: "Deukhuri",     pop: 5122078, area: 22288 },
    { name: "Karnali",      ne: "कर्णाली",     capital: "Birendranagar",pop: 1688412, area: 27984 },
    { name: "Sudurpashchim",ne: "सुदूरपश्चिम",  capital: "Godawari",     pop: 2694783, area: 19999 }
  ],

  peaks: [
    { name: "Mount Everest", ne: "सगरमाथा",   m: 8848.86, world: 1  },
    { name: "Kangchenjunga", ne: "कञ्चनजङ्घा", m: 8586,    world: 3  },
    { name: "Lhotse",        ne: "ल्होत्से",   m: 8516,    world: 4  },
    { name: "Makalu",        ne: "मकालु",      m: 8485,    world: 5  },
    { name: "Cho Oyu",       ne: "चो ओयु",     m: 8188,    world: 6  },
    { name: "Dhaulagiri I",  ne: "धौलागिरी",   m: 8167,    world: 7  },
    { name: "Manaslu",       ne: "मनास्लु",    m: 8163,    world: 8  },
    { name: "Annapurna I",   ne: "अन्नपूर्ण",   m: 8091,    world: 10 }
  ],

  religions: [
    { name: "Hindu",     pct: 81.19, color: "#ff2e7e" },
    { name: "Buddhist",  pct: 8.21,  color: "#ffc857" },
    { name: "Islam",     pct: 5.09,  color: "#19e3ff" },
    { name: "Kirat",     pct: 3.17,  color: "#2bffb0" },
    { name: "Christian", pct: 1.76,  color: "#9d6bff" },
    { name: "Others",    pct: 0.58,  color: "#5d6f92" }
  ],

  dashTiles: [
    ["AREA", "147,516", "km² · 93rd largest"],
    ["POPULATION", "29,164,578", "Census 2021 · NSO"],
    ["PROVINCES", "7", "77 districts · 753 local units"],
    ["LANGUAGES", "124", "142 ethnic groups"],
    ["EIGHT-THOUSANDERS", "8", "of the world's 14"],
    ["UNESCO SITES", "10", "8 cultural · 2 natural"],
    ["POP. DENSITY", "198", "people per km²"],
    ["LITERACY", "76.3%", "Census 2021"]
  ],

  dashFacts: [
    ["Official name", "Federal Democratic Republic of Nepal · संघीय लोकतान्त्रिक गणतन्त्र नेपाल"],
    ["Capital", "Kathmandu (काठमाडौं) — valley population ≈ 3 million"],
    ["Government", "Federal parliamentary republic"],
    ["President", "Ram Chandra Paudel (since 2023)"],
    ["Prime Minister", "Balendra Shah (since 2026)"],
    ["Currency", "Nepalese Rupee (NPR) · रु"],
    ["Time zone", "Nepal Standard Time · UTC+05:45"],
    ["Calling code / TLD", "+977 / .np"],
    ["Highest point", "Mount Everest (Sagarmatha) · 8,848.86 m"],
    ["Lowest point", "≈ 59 m (Kechana Kawal, Jhapa)"],
    ["Elevation range", "≈ 8,790 m — one of the greatest on Earth"],
    ["Unification", "1768 — Prithvi Narayan Shah"],
    ["Republic", "28 May 2008"],
    ["Constitution", "20 September 2015"],
    ["GDP (nominal)", "≈ US$ 43 billion · ≈ US$ 1,450 per capita (2024 est.)"],
    ["Life expectancy", "≈ 70 years"],
    ["Borders", "India (south, east, west) · China / Tibet (north)"],
    ["National symbols", "Flag: unique double-pennant · Bird: Danphe · Flower: Lali Gurans"]
  ],

  regions: [
    {
      id: "ktm", img: "boudhanath.jpg", tag: "CAPITAL · HERITAGE",
      ne: "काठमाडौं उपत्यका", en: "KATHMANDU VALLEY",
      desc: "The cultural heart of Nepal — a valley bowl ringed by green hills, packed with seven UNESCO monument zones, Malla-era durbar squares and the living faith of Swayambhunath, Boudhanath and Pashupatinath. Altitude ≈ 1,400 m.",
      long: "Once a lake, now the nation's capital region: Kathmandu, Lalitpur (Patan) and Bhaktapur sit within a few kilometres of each other. Newar craftsmanship — carved windows, pagoda temples, metalwork — defines the old city, while the modern valley is a neon-lit grid of cafés, tech startups and trekking agencies. Nagarkot and Chandragiri offer sunrise views over the Himalaya.",
      facts: ["7 UNESCO sites", "≈ 1,400 m altitude", "Newar heritage", "Tribhuvan Int'l Airport"]
    },
    {
      id: "pkr", img: "phewa.jpg", tag: "LAKES · ANNAPURNA",
      ne: "पोखरा र अन्नपूर्ण", en: "POKHARA & ANNAPURNA",
      desc: "Nepal's lake city: Phewa Tal mirrors the Annapurna massif while the trailheads of the Annapurna Circuit and Annapurna Base Camp begin just outside town.",
      long: "Pokhara is the gateway to the Annapurna region — over 7,000 metres of vertical relief between the lakeside (≈ 820 m) and Annapurna I (8,091 m). Paragliding from Sarangkot, boating on Phewa, Davis Falls and Gupteshwor Cave are the classics; the Annapurna Conservation Area is the most trekked circuit in the country.",
      facts: ["Phewa Lake", "Annapurna I 8,091 m", "Annapurna Circuit", "Paragliding capital"]
    },
    {
      id: "evr", img: "everest.jpg", tag: "ROOF OF THE WORLD",
      ne: "सगरमाथा क्षेत्र", en: "EVEREST · KHUMBU",
      desc: "Home of Sagarmatha (8,848.86 m) and the Sherpa people. Sagarmatha National Park is a UNESCO World Heritage Site and the classic route to Everest Base Camp.",
      long: "Khumbu is the high Himalaya at its most iconic: Everest, Lhotse, Makalu, Cho Oyu, Ama Dablam and Pumori crowd the skyline. Sherpa villages like Namche Bazaar, Tengboche monastery and the Tengboche–Pangboche trail define the culture of the region. The park was inscribed by UNESCO in 1979.",
      facts: ["Everest 8,848.86 m", "UNESCO 1979", "Sherpa culture", "Everest Base Camp"]
    },
    {
      id: "lmb", img: "lumbini.jpg", tag: "BIRTHPLACE OF THE BUDDHA",
      ne: "लुम्बिनी", en: "LUMBINI",
      desc: "The birthplace of Siddhartha Gautama — the Buddha — in 563 BCE. The Maya Devi Temple and the Ashoka pillar mark the sacred garden, a UNESCO site since 1997.",
      long: "Lumbini lies in the Terai plains of Lumbini Province, near the Indian border. The sacred garden holds the Maya Devi Temple (marking the exact birthplace), the Ashoka Pillar (249 BCE) and the Puskarini pond where the infant prince was bathed. The wider Lumbini Development Zone contains monasteries built by Buddhist communities from around the world.",
      facts: ["Buddha's birthplace · 563 BCE", "UNESCO 1997", "Ashoka pillar", "Rupandehi · Terai"]
    },
    {
      id: "ctw", img: "chitwan.jpg", tag: "JUNGLE · WILDLIFE",
      ne: "चितवन", en: "CHITWAN",
      desc: "Nepal's first national park (1973) and a UNESCO Natural World Heritage Site: Sal forest and grassland sheltering greater one-horned rhinos, Bengal tigers and gharial crocodiles.",
      long: "Chitwan National Park protects the last major population of greater one-horned rhinoceros in Nepal and one of the highest tiger densities in Asia. Canoe trips on the Rapti river, jeep safaris, elephant-back (now restricted) and Tharu cultural shows in Sauraha are the standard way in. The park was inscribed by UNESCO in 1984.",
      facts: ["UNESCO 1984", "One-horned rhino", "Bengal tiger", "Terai lowlands"]
    },
    {
      id: "msg", img: "kagbeni.jpg", tag: "FORBIDDEN KINGDOM",
      ne: "मुस्ताङ", en: "MUSTANG",
      desc: "A high-altitude rain-shadow desert on the old salt route to Tibet. Upper Mustang hides Lo Manthang, the walled capital of a former Buddhist kingdom.",
      long: "Mustang sits north of the Annapurnas and Dhaulagiri, in the rain shadow that keeps the landscape dry, ochre and otherworldly. The Kali Gandaki cuts the deepest gorge in the world between the two 8,000-ers. Lo Manthang's earthen walls, Tiji festival and cave monasteries feel closer to Tibet than to Kathmandu.",
      facts: ["Rain-shadow desert", "Lo Manthang walled city", "Kali Gandaki gorge", "Old Tibet salt route"]
    },
    {
      id: "rar", img: "rara.jpg", tag: "WILD WEST · LAKES",
      ne: "रारा र कर्णाली", en: "RARA & KARNALI",
      desc: "Rara is Nepal's largest lake (≈ 10.8 km²) at 2,990 m, wrapped in blue pine and fir inside Rara National Park — the wild, sparsely populated west.",
      long: "Karnali is Nepal's largest province by area and its most remote. Rara Lake, inside Rara National Park, is famous for its changing colours and the Rara Lake trek. The province also holds Shey Phoksundo — Nepal's deepest lake — in Dolpo, the land of the snow leopard and the ancient Bon tradition.",
      facts: ["Largest lake · 10.8 km²", "2,990 m altitude", "Rara National Park", "Karnali Province"]
    },
    {
      id: "ilm", img: "ilam.jpg", tag: "TEA · EASTERN HILLS",
      ne: "इलाम र पूर्वी पहाड", en: "ILAM & EASTERN HILLS",
      desc: "Rolling tea gardens, misty cardamom hills and Kanchenjunga views of the east. Ilam is Nepal's tea capital, famous for Kanyam and Antu.",
      long: "The eastern hills of Koshi Province rise from the Terai to the Kanchenjunga massif (8,586 m). Ilam's tea estates — first planted in the 1860s — produce Nepal's orthodox tea, while Kanyam, Fikkal and Antu offer tea-garden walks and views of the third-highest mountain on Earth. Koshi Tappu Wildlife Reserve lies in the plains below.",
      facts: ["Tea capital", "Kanchenjunga 8,586 m", "Kanyam & Antu", "Koshi Province"]
    }
  ],

  gallery: [
    { img: "everest.jpg",          cat: "mountains", ne: "सगरमाथा",        en: "Mount Everest",          cap: "8,848.86 m — the highest point on Earth, seen from Gokyo Ri.", credit: "Rdevany · CC BY-SA 3.0" },
    { img: "annapurna.jpg",        cat: "mountains", ne: "अन्नपूर्ण",        en: "Annapurna Massif",       cap: "Annapurna I (8,091 m) and its neighbours from the air.", credit: "Solundir · CC BY-SA 3.0" },
    { img: "manaslu.jpg",          cat: "mountains", ne: "मनास्लु",          en: "Manaslu",                cap: "Sunrise on Manaslu, the 'Mountain of the Spirit' (8,163 m).", credit: "Ben Tubby · CC BY 2.0" },
    { img: "dhaulagiri.jpg",       cat: "mountains", ne: "धौलागिरी",        en: "Dhaulagiri",             cap: "Dhaulagiri I (8,167 m), the 'White Mountain', from a flight.", credit: "Sergey Ashmarin · CC BY-SA 3.0" },
    { img: "ama-dablam.jpg",       cat: "mountains", ne: "आमा दब्लम",       en: "Ama Dablam",             cap: "The iconic 'Mother's Necklace' above the Khumbu valley.", credit: "Vyacheslav Argenberg · CC BY 4.0" },
    { img: "langtang.jpg",         cat: "mountains", ne: "लाङटाङ",          en: "Langtang Night",         cap: "Star trails over Langtang National Park.", credit: "Q-lieb-in · CC BY-SA 4.0" },
    { img: "kathmandu-durbar.jpg", cat: "heritage",  ne: "काठमाडौं दरबार क्षेत्र", en: "Kathmandu Durbar Square", cap: "Malla-era temples and palaces at the heart of the old city.", credit: "Gerd Eichmann · CC BY-SA 4.0" },
    { img: "boudhanath.jpg",       cat: "heritage",  ne: "बौद्धनाथ",        en: "Boudhanath Stupa",       cap: "One of the largest Buddhist stupas in the world.", credit: "Sunuwargr · CC BY-SA 4.0" },
    { img: "swayambhunath.jpg",    cat: "heritage",  ne: "स्वयम्भूनाथ",     en: "Swayambhunath",          cap: "The 'Monkey Temple' watching over the Kathmandu Valley.", credit: "Nabin K. Sapkota · CC BY-SA 4.0" },
    { img: "pashupatinath.jpg",    cat: "heritage",  ne: "पशुपतिनाथ",       en: "Pashupatinath Temple",   cap: "Sacred Shiva temple on the banks of the Bagmati river.", credit: "Bijay Chaurasia · CC BY-SA 4.0" },
    { img: "bhaktapur.jpg",        cat: "heritage",  ne: "भक्तपुर दरबार क्षेत्र", en: "Bhaktapur Durbar Square", cap: "The medieval city of devotees — brick, wood and stone.", credit: "Bikram Pratap Singh · CC BY-SA 3.0" },
    { img: "patan.jpg",            cat: "heritage",  ne: "पाटन दरबार क्षेत्र", en: "Patan Durbar Square",    cap: "Lalitpur — the city of fine arts.", credit: "Zulufive · CC0" },
    { img: "lumbini.jpg",          cat: "heritage",  ne: "लुम्बिनी",        en: "Lumbini",                cap: "Birthplace of Siddhartha Gautama, the Buddha.", credit: "Bibek Raj Pandeya · CC BY-SA 4.0" },
    { img: "janakpur.jpg",         cat: "heritage",  ne: "जनकपुर",          en: "Janaki Mandir",          cap: "The pink temple of Goddess Sita in the Mithila heartland.", credit: "Abhishek Dutta · CC BY-SA 3.0" },
    { img: "lo-manthang.jpg",      cat: "heritage",  ne: "लो मान्थाङ",      en: "Lo Manthang",            cap: "The walled capital of the old Kingdom of Mustang.", credit: "Megaurab09 · CC BY-SA 4.0" },
    { img: "phewa.jpg",            cat: "nature",    ne: "फेवा ताल",        en: "Phewa Lake",             cap: "Boats on Phewa Tal with the Annapurnas behind.", credit: "Jmhullot · CC BY-SA 3.0" },
    { img: "rara.jpg",             cat: "nature",    ne: "रारा ताल",        en: "Rara Lake",              cap: "Nepal's largest lake, deep in Karnali.", credit: "Aadesh Baniya · CC BY-SA 4.0" },
    { img: "tilicho.jpg",          cat: "nature",    ne: "तिलिचो ताल",      en: "Tilicho Lake",           cap: "One of the highest lakes on Earth, at 4,919 m.", credit: "Solundir · CC BY-SA 4.0" },
    { img: "gosaikunda.jpg",       cat: "nature",    ne: "गोसाइँकुण्ड",     en: "Gosaikunda",             cap: "Sacred alpine lake of Lord Shiva, 4,380 m.", credit: "Saroj Pandey · CC BY-SA 4.0" },
    { img: "chitwan.jpg",          cat: "nature",    ne: "चितवन",           en: "Chitwan National Park",  cap: "Subtropical jungle of the Terai — rhino and tiger country.", credit: "Vadim Tolbatov · CC BY-SA 4.0" },
    { img: "ilam.jpg",             cat: "nature",    ne: "इलाम",            en: "Ilam Tea Gardens",       cap: "Lush green tea hills of eastern Nepal.", credit: "Saroj Pandey · CC BY-SA 4.0" },
    { img: "kagbeni.jpg",          cat: "nature",    ne: "कागबेनी",         en: "Kagbeni, Mustang",       cap: "A windswept village at the gateway to Upper Mustang.", credit: "Saddam19 · CC BY-SA 4.0" },
    { img: "nagarkot.jpg",         cat: "nature",    ne: "नगरकोट",          en: "Nagarkot",               cap: "Sunrise over the Himalayan range from Nagarkot.", credit: "松岡明芳 · CC BY-SA 4.0" },
    { img: "kathmandu-valley.jpg", cat: "cities",    ne: "काठमाडौं उपत्यका", en: "Kathmandu Valley",       cap: "The valley from orbit — a bowl of light between the hills.", credit: "ISS Expedition 25 · Public domain" },
    { img: "pokhara.jpg",          cat: "cities",    ne: "पोखरा",           en: "Pokhara Valley",         cap: "The lake city beneath the Annapurna range.", credit: "Utsab Raj Giri · CC BY-SA 4.0" },
    { img: "bandipur.jpg",         cat: "cities",    ne: "बन्दीपुर",         en: "Bandipur",               cap: "A preserved Newar hill town on the old India–Tibet trade route.", credit: "Moonbeaver · CC BY-SA 4.0" }
  ],

  festivals: [
    { ne: "दशैं", en: "Dashain", when: "Sep – Oct", desc: "The longest and most important festival — 15 days honouring goddess Durga, with tika, jamara and bamboo swings." },
    { ne: "तिहार", en: "Tihar", when: "Oct – Nov", desc: "Festival of lights: oil lamps, rangoli, Bhai Tika, and the worship of crows, dogs and cows." },
    { ne: "छठ", en: "Chhath", when: "Oct – Nov", desc: "The Terai's great sun festival — devotees offer arghya to Surya at dawn and dusk on riverbanks." },
    { ne: "ल्होसार", en: "Losar", when: "Dec – Feb", desc: "New Year of the Sherpa, Tamang, Gurung and Tibetan Buddhist communities." },
    { ne: "इन्द्र जात्रा", en: "Indra Jatra", when: "Sep", desc: "Kathmandu's week-long Newar festival with masked dances and the living goddess Kumari's chariot procession." },
    { ne: "होली", en: "Holi", when: "Mar", desc: "Festival of colours welcoming spring, celebrated across the hills and the Terai." },
    { ne: "बुद्ध जयन्ती", en: "Buddha Jayanti", when: "May", desc: "Birth, enlightenment and passing of the Buddha — celebrated at Lumbini and Boudhanath." },
    { ne: "महाशिवरात्रि", en: "Maha Shivaratri", when: "Feb – Mar", desc: "The night of Lord Shiva — thousands of pilgrims gather at Pashupatinath." }
  ],

  foods: [
    ["म:म:", "Momo", "Steamed dumplings — Nepal's unofficial national snack."],
    ["दाल भात", "Dal Bhat", "Rice, lentil soup, curry and pickles — the daily staple, often with refills."],
    ["सेल रोटी", "Sel Roti", "Ring-shaped festive bread of rice batter, made for Tihar and Dashain."],
    ["थुक्पा", "Thukpa", "Himalayan noodle soup of Tibetan origin, warming at altitude."],
    ["नेवारी खाजा", "Newari Khaja", "Chatamari, bara, yomari and more from the Kathmandu Valley."],
    ["ढिँडो", "Dhindo", "Millet or maize porridge eaten with gundruk and butter."],
    ["गुन्द्रुक", "Gundruk", "Fermented leafy greens — tangy, dried and beloved."],
    ["जुजु धौ", "Juju Dhau", "Bhaktapur's 'king curd' — thick, sweet buffalo-milk yoghurt."]
  ],

  heritage: [
    ["Kathmandu Durbar Square", "Cultural", "Malla palaces and temples in the old city"],
    ["Patan Durbar Square", "Cultural", "Lalitpur's Newar art and architecture"],
    ["Bhaktapur Durbar Square", "Cultural", "Medieval brick-and-wood city square"],
    ["Swayambhunath", "Cultural", "Ancient Buddhist stupa on a hill above the valley"],
    ["Boudhanath", "Cultural", "Great stupa and centre of Tibetan Buddhism"],
    ["Pashupatinath", "Cultural", "Hindu temple complex on the Bagmati"],
    ["Changu Narayan", "Cultural", "Oldest Hindu temple in the Kathmandu Valley"],
    ["Lumbini", "Cultural", "Birthplace of the Lord Buddha"],
    ["Sagarmatha National Park", "Natural", "Everest region — inscribed 1979"],
    ["Chitwan National Park", "Natural", "Terai wildlife sanctuary — inscribed 1984"]
  ],

  peoples: ["Chhetri", "Brahmin", "Magar", "Tharu", "Tamang", "Newar", "Kami", "Muslim", "Yadav", "Rai", "Gurung", "Limbu", "Sherpa", "Teli", "Koiri", "Dalit"],

  symbols: [
    ["NATIONAL FLAG", "The world's only non-quadrilateral national flag — two stacked pennants with the moon and sun."],
    ["NATIONAL BIRD", "Danphe — the Himalayan monal, with iridescent green, blue and copper plumage."],
    ["NATIONAL FLOWER", "Lali Gurans — the crimson rhododendron that blooms across the hills in spring."],
    ["NATIONAL ANIMAL", "Cow — revered and protected in Nepali law and culture."]
  ],

  didYouKnow: [
    "Nepal has never been colonised by any foreign power.",
    "The Buddha was born in Lumbini in 563 BCE.",
    "8 of the world's 14 peaks above 8,000 m are in Nepal.",
    "Nepal Standard Time is UTC+05:45 — a rare 45-minute offset.",
    "The flag is the only national flag in the world that is not a quadrilateral.",
    "Within ~150 km you can travel from 59 m in the Terai to 8,848.86 m at Everest.",
    "Gurkhas and Sherpas are among Nepal's best-known contributions to the world.",
    "Sagarmatha is the Nepali name of Everest; Tibetans call it Chomolungma."
  ]
};
