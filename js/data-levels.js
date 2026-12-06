/* =====================================================================
   DATA-LEVELS.JS — 6 KATEGORI & 31 LEVEL LENGKAP SHOLATPLAY V2
   ===================================================================== */

const CATEGORIES = [
  { id: "all",    label: "Semua",              icon: "✨" },
  { id: "niat",   label: "Niat",               icon: "🤲" },
  { id: "sholat", label: "Bacaan Sholat",      icon: "🕌" },
  { id: "surah",  label: "Surah Pendek",       icon: "📖" },
  { id: "rakaat", label: "Tantangan 1 Rakaat", icon: "🏆" },
  { id: "dzikir", label: "Dzikir",             icon: "📿" }
];

const LEVELS = [
  // --- KATEGORI 1: NIAT SHOLAT FARDHU (LEVEL 1–5) ---
  {
    id: 1, category: "niat", badge: "Niat", pose: "niat",
    title: "Niat Sholat Subuh", arabicTitle: "نِيَّةُ الصُّبْحِ",
    desc: "2 rakaat • 6 kata + pengecoh",
    lines: [LIB.niatSubuh],
    distractors: makeDistractors([
      ["fardhodh_dhuhri", "فَرْضَ الظُّهْرِ", "fardhodh dhuhri"],
      ["arbaa_rokaaatin", "أَرْبَعَ رَكَعَاتٍ", "arba'a roka'aatin"]
    ])
  },
  {
    id: 2, category: "niat", badge: "Niat", pose: "niat",
    title: "Niat Sholat Dhuhur", arabicTitle: "نِيَّةُ الظُّهْرِ",
    desc: "4 rakaat • 6 kata + pengecoh",
    lines: [LIB.niatDhuhur],
    distractors: makeDistractors([
      ["fardhol_ashri", "فَرْضَ الْعَصْرِ", "fardhol 'ashri"],
      ["tsalaatsa_rokaaatin", "ثَلَاثَ رَكَعَاتٍ", "tsalaatsa roka'aatin"]
    ])
  },
  {
    id: 3, category: "niat", badge: "Niat", pose: "niat",
    title: "Niat Sholat Ashar", arabicTitle: "نِيَّةُ الْعَصْرِ",
    desc: "4 rakaat • 6 kata + pengecoh",
    lines: [LIB.niatAshar],
    distractors: makeDistractors([
      ["fardhol_maghribi", "فَرْضَ الْمَغْرِبِ", "fardhol maghribi"],
      ["rokataini", "رَكْعَتَيْنِ", "rok'ataini"]
    ])
  },
  {
    id: 4, category: "niat", badge: "Niat", pose: "niat",
    title: "Niat Sholat Maghrib", arabicTitle: "نِيَّةُ الْمَغْرِبِ",
    desc: "3 rakaat • 6 kata + pengecoh",
    lines: [LIB.niatMaghrib],
    distractors: makeDistractors([
      ["fardhol_isyaai", "فَرْضَ الْعِشَاءِ", "fardhol 'isyaa'i"],
      ["arbaa_rokaaatin", "أَرْبَعَ رَكَعَاتٍ", "arba'a roka'aatin"]
    ])
  },
  {
    id: 5, category: "niat", badge: "Niat", pose: "niat",
    title: "Niat Sholat Isya'", arabicTitle: "نِيَّةُ الْعِشَاءِ",
    desc: "4 rakaat • 6 kata + pengecoh",
    lines: [LIB.niatIsya],
    distractors: makeDistractors([
      ["fardhosh_shubhi", "فَرْضَ الصُّبْحِ", "fardhosh shubhi"],
      ["tsalaatsa_rokaaatin", "ثَلَاثَ رَكَعَاتٍ", "tsalaatsa roka'aatin"]
    ])
  },

  // --- KATEGORI 2: BACAAN SHOLAT (IFTITAH & AL-FATIHAH: LEVEL 6–8) ---
  {
    id: 6, category: "sholat", badge: "Iftitah V1", pose: "sedekap",
    allowCheckpoint: true,
    title: "Doa Iftitah (Allaahu Akbar Kabiiraa)", arabicTitle: "دُعَاءُ الْاِفْتِتَاحِ",
    desc: "4 bagian berurutan",
    lines: [LIB.iftitahKabira1, LIB.iftitahKabira2, LIB.iftitahKabira3, LIB.iftitahKabira4],
    distractors: makeDistractors([
      ["allaahumma_baaid", "اللَّهُمَّ بَاعِدْ", "Allaahumma baa'id"],
      ["khathaayaaya", "خَطَايَايَ", "khathaayaaya"],
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"]
    ])
  },
  {
    id: 7, category: "sholat", badge: "Iftitah V2", pose: "sedekap",
    allowCheckpoint: true,
    title: "Doa Iftitah (Allaahumma Baa'id)", arabicTitle: "اللَّهُمَّ بَاعِدْ",
    desc: "3 bagian berurutan",
    lines: [LIB.iftitahBaaid1, LIB.iftitahBaaid2, LIB.iftitahBaaid3],
    distractors: makeDistractors([
      ["kabiiraa", "كَبِيرًا", "kabiiraa"],
      ["rabbil_aalamiin", "رَبِّ الْعَالَمِينَ", "rabbil 'aalamiin"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"]
    ])
  },
  {
    id: 8, category: "sholat", badge: "Rukun", pose: "sedekap",
    allowCheckpoint: true,
    title: "Surah Al-Fatihah", arabicTitle: "سُورَةُ الْفَاتِحَةِ",
    desc: "7 ayat lengkap • disusun per ayat",
    lines: [LIB.fatihah1, LIB.fatihah2, LIB.fatihah3, LIB.fatihah4, LIB.fatihah5, LIB.fatihah6, LIB.fatihah7],
    distractors: makeDistractors([
      ["annaas", "النَّاسِ", "an-naas"],
      ["ahad", "أَحَدٌ", "ahad"],
      ["subhaana", "سُبْحَانَ", "Subhaana"]
    ])
  },

  // --- KATEGORI 3: SURAH PENDEK (LEVEL 9–13) ---
  {
    id: 9, category: "surah", badge: "Surah", pose: "sedekap",
    allowCheckpoint: true,
    title: "Surah An-Naas", arabicTitle: "سُورَةُ النَّاسِ",
    desc: "6 ayat • disusun per ayat",
    lines: [LIB.naas1, LIB.naas2, LIB.naas3, LIB.naas4, LIB.naas5, LIB.naas6],
    distractors: makeDistractors([
      ["alfalaq", "الْفَلَقِ", "al-falaq"],
      ["haasidin", "حَاسِدٍ", "haasidin"],
      ["ashshamad", "الصَّمَدُ", "ash-shamad"]
    ])
  },
  {
    id: 10, category: "surah", badge: "Surah", pose: "sedekap",
    allowCheckpoint: true,
    title: "Surah Al-Falaq", arabicTitle: "سُورَةُ الْفَلَقِ",
    desc: "5 ayat • disusun per ayat",
    lines: [LIB.falaq1, LIB.falaq2, LIB.falaq3, LIB.falaq4, LIB.falaq5],
    distractors: makeDistractors([
      ["annaas", "النَّاسِ", "an-naas"],
      ["alkhannaas", "الْخَنَّاسِ", "al-khannaas"],
      ["alkautsar", "الْكَوْثَرَ", "al-kautsar"]
    ])
  },
  {
    id: 11, category: "surah", badge: "Surah", pose: "sedekap",
    title: "Surah Al-Ikhlas", arabicTitle: "سُورَةُ الْإِخْلَاصِ",
    desc: "4 ayat • disusun per ayat",
    lines: [LIB.ikhlas1, LIB.ikhlas2, LIB.ikhlas3, LIB.ikhlas4],
    distractors: makeDistractors([
      ["khusr", "خُسْرٍ", "khusr"],
      ["alfalaq", "الْفَلَقِ", "al-falaq"],
      ["wanhar", "وَانْحَرْ", "wanhar"]
    ])
  },
  {
    id: 12, category: "surah", badge: "Surah", pose: "sedekap",
    title: "Surah Al-Kautsar", arabicTitle: "سُورَةُ الْكَوْثَرِ",
    desc: "3 ayat • disusun per ayat",
    lines: [LIB.kautsar1, LIB.kautsar2, LIB.kautsar3],
    distractors: makeDistractors([
      ["ahad", "أَحَدٌ", "ahad"],
      ["walashr", "وَالْعَصْرِ", "Wal 'ashr"],
      ["aamanuu", "آمَنُوا", "aamanuu"]
    ])
  },
  {
    id: 13, category: "surah", badge: "Surah", pose: "sedekap",
    title: "Surah Al-'Ashr", arabicTitle: "سُورَةُ الْعَصْرِ",
    desc: "3 ayat • disusun per ayat",
    lines: [LIB.ashr1, LIB.ashr2, LIB.ashr3],
    distractors: makeDistractors([
      ["alkautsar", "الْكَوْثَرَ", "al-kautsar"],
      ["fashalli", "فَصَلِّ", "Fashalli"],
      ["yuulad", "يُولَدْ", "yuulad"]
    ])
  },

  // --- LANJUTAN KATEGORI 2: RUKUK S/D SALAM (LEVEL 14–25) ---
  {
    id: 14, category: "sholat", badge: "Rukuk V1", pose: "rukuk",
    title: "Rukuk (Subhaana Rabbiyal 'Azhiimi)", arabicTitle: "دُعَاءُ الرُّكُوعِ",
    desc: "4 kata utama + 2 pengecoh",
    lines: [LIB.rukukUtama],
    distractors: makeDistractors([
      ["alaa", "الْأَعْلَى", "a'laa"],
      ["rabbighfirlii", "رَبِّ اغْفِرْ لِي", "Rabbighfirlii"]
    ])
  },
  {
    id: 15, category: "sholat", badge: "Rukuk V2", pose: "rukuk",
    title: "Rukuk (Subhaanakallaahumma)", arabicTitle: "سُبْحَانَكَ اللَّهُمَّ",
    desc: "Versi Sunnah • 7 kata + pengecoh",
    lines: [LIB.doaSunnahRukuk],
    distractors: makeDistractors([
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"],
      ["alaa", "الْأَعْلَى", "a'laa"]
    ])
  },
  {
    id: 16, category: "sholat", badge: "I'tidal Pendek", pose: "itidal",
    title: "I'tidal (Versi Pendek)", arabicTitle: "دُعَاءُ الْاِعْتِدَالِ",
    desc: "2 baris: Sami'allaahu & Rabbanaa wa lakal hamdu",
    lines: [LIB.itidalBangkit, LIB.itidalPendek],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"]
    ])
  },
  {
    id: 17, category: "sholat", badge: "I'tidal Panjang", pose: "itidal",
    title: "I'tidal (Versi Panjang)", arabicTitle: "مِلْءُ السَّمَاوَاتِ",
    desc: "2 baris lengkap • mil'us samaawaati...",
    lines: [LIB.itidalBangkit, LIB.itidalPanjang],
    distractors: makeDistractors([
      ["wabihamdih", "وَبِحَمْدِهِ", "wa bihamdih"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"]
    ])
  },
  {
    id: 18, category: "sholat", badge: "Sujud V1", pose: "sujud",
    title: "Sujud (Subhaana Rabbiyal A'laa)", arabicTitle: "دُعَاءُ السُّجُودِ",
    desc: "4 kata utama + 2 pengecoh",
    lines: [LIB.sujudUtama],
    distractors: makeDistractors([
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"]
    ])
  },
  {
    id: 19, category: "sholat", badge: "Sujud V2", pose: "sujud",
    title: "Sujud (Subhaanakallaahumma)", arabicTitle: "سُبْحَانَكَ اللَّهُمَّ",
    desc: "Versi Sunnah • 7 kata + pengecoh",
    lines: [LIB.doaSunnahSujud],
    distractors: makeDistractors([
      ["alaa", "الْأَعْلَى", "a'laa"],
      ["hamidah", "حَمِدَهُ", "hamidah"]
    ])
  },
  {
    id: 20, category: "sholat", badge: "Duduk Pendek", pose: "duduk",
    title: "Duduk Antara 2 Sujud (Pendek)", arabicTitle: "بَيْنَ السَّجْدَتَيْنِ",
    desc: "5 permohonan utama + pengecoh",
    lines: [LIB.dudukPendek],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["alaa", "الْأَعْلَى", "a'laa"]
    ])
  },
  {
    id: 21, category: "sholat", badge: "Duduk Panjang", pose: "duduk",
    title: "Duduk Antara 2 Sujud (Panjang)", arabicTitle: "رَبِّ اغْفِرْ لِي",
    desc: "8 permohonan lengkap + pengecoh",
    lines: [LIB.dudukPanjang],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"]
    ])
  },
  {
    id: 22, category: "sholat", badge: "Tahiyat V1", pose: "tasyahud",
    allowCheckpoint: true,
    title: "Tahiyat Akhir (Attahiyyaatu lillaah)", arabicTitle: "التَّشَهُّدُ الْأَخِيرُ",
    desc: "4 bagian lengkap + Shalawat Ibrahimiyah",
    lines: [LIB.tahiyat1_a, LIB.tahiyat1_b, LIB.shalawat1_a, LIB.shalawat1_b],
    distractors: makeDistractors([
      ["attahiyyaatul_mubaarakaatu", "التَّحِيَّاتُ الْمُبَارَكَاتُ", "Attahiyyaatul mubaarakaatu"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"],
      ["jahannam", "جَهَنَّمَ", "jahannam"]
    ])
  },
  {
    id: 23, category: "sholat", badge: "Tahiyat V2", pose: "tasyahud",
    allowCheckpoint: true,
    title: "Tahiyat Akhir (Attahiyyaatul Mubaarakaatu)", arabicTitle: "التَّحِيَّاتُ الْمُبَارَكَاتُ",
    desc: "4 bagian lengkap + Shalawat Sayyidina",
    lines: [LIB.tahiyat2_a, LIB.tahiyat2_b, LIB.shalawat2_a, LIB.shalawat2_b],
    distractors: makeDistractors([
      ["attahiyyaatu_lillaahi", "التَّحِيَّاتُ لِلَّهِ", "Attahiyyaatu lillaahi"],
      ["abduhu_warasuuluh", "عَبْدُهُ وَرَسُولُهُ", "'abduhu wa rasuuluh"],
      ["jahannam", "جَهَنَّمَ", "jahannam"]
    ])
  },
  {
    id: 24, category: "sholat", badge: "Doa Dajjal", pose: "tasyahud",
    title: "Doa Terhindar dari Fitnah Dajjal", arabicTitle: "الْاِسْتِعَاذَةُ مِنَ الدَّجَّالِ",
    desc: "2 bagian sebelum salam • perlindungan dari 4 perkara",
    lines: [LIB.dajjal1, LIB.dajjal2],
    distractors: makeDistractors([
      ["rabbighfirlii", "رَبِّ اغْفِرْ لِي", "Rabbighfirlii"],
      ["assalaamu", "السَّلَامُ", "Assalaamu"]
    ])
  },
  {
    id: 25, category: "sholat", badge: "Salam", pose: "salam_kanan",
    title: "Bacaan Salam (Kanan & Kiri)", arabicTitle: "التَّسْلِيمُ",
    desc: "2 baris: menoleh ke kanan lalu ke kiri",
    lines: [LIB.salamKanan, LIB.salamKiri],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["allaahu", "اللَّهُ", "Allaahu"]
    ])
  },

  // --- KATEGORI 4: TANTANGAN FULL SHOLAT 1 RAKAAT (LEVEL 26–27) ---
  {
    id: 26, category: "rakaat", badge: "Boss V1", pose: "takbir",
    hearts: 8, allowCheckpoint: true,
    title: "Full Sholat 1 Rakaat (Iftitah Allaahu Akbar Kabiiraa)", arabicTitle: "تَحَدِّي الرَّكْعَةِ الْكَامِلَةِ",
    desc: "Lengkap dari Takbiratul Ihram, Iftitah Kabiiraa, Al-Fatihah, Al-Ikhlas, Takbir perpindahan, Rukuk–Sujud, Tahiyat Akhir, Doa Dajjal s/d Salam!",
    lines: [
      LIB.takbirIhram,
      LIB.iftitahKabira1, LIB.iftitahKabira2, LIB.iftitahKabira3, LIB.iftitahKabira4,
      LIB.fatihah1, LIB.fatihah2, LIB.fatihah3, LIB.fatihah4, LIB.fatihah5, LIB.fatihah6, LIB.fatihah7,
      LIB.ikhlas1, LIB.ikhlas2, LIB.ikhlas3, LIB.ikhlas4,
      LIB.takbirRukuk,
      LIB.rukukUtama,
      LIB.itidalBangkit, LIB.itidalPendek,
      LIB.takbirSujud1,
      LIB.sujudUtama,
      LIB.takbirDuduk,
      LIB.dudukPanjang,
      LIB.takbirSujud2,
      LIB.sujudUtama,
      LIB.takbirTahiyat,
      LIB.tahiyat1_a, LIB.tahiyat1_b, LIB.shalawat1_a, LIB.shalawat1_b,
      LIB.dajjal1, LIB.dajjal2,
      LIB.salamKanan, LIB.salamKiri
    ],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["hamidah", "حَمِدَهُ", "hamidah"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"],
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"],
      ["alaa", "الْأَعْلَى", "a'laa"],
      ["assalaamu", "السَّلَامُ", "Assalaamu"]
    ])
  },
  {
    id: 27, category: "rakaat", badge: "Boss V2", pose: "takbir",
    hearts: 8, allowCheckpoint: true,
    title: "Full Sholat 1 Rakaat (Iftitah Allaahumma Baa'id)", arabicTitle: "تَحَدِّي الرَّكْعَةِ (اللَّهُمَّ بَاعِدْ)",
    desc: "Lengkap dari Takbiratul Ihram, Iftitah Allaahumma Baa'id, Al-Fatihah, Al-Ikhlas, Takbir perpindahan, Rukuk–Sujud, Tahiyat Akhir, Doa Dajjal s/d Salam!",
    lines: [
      LIB.takbirIhram,
      LIB.iftitahBaaid1, LIB.iftitahBaaid2, LIB.iftitahBaaid3,
      LIB.fatihah1, LIB.fatihah2, LIB.fatihah3, LIB.fatihah4, LIB.fatihah5, LIB.fatihah6, LIB.fatihah7,
      LIB.ikhlas1, LIB.ikhlas2, LIB.ikhlas3, LIB.ikhlas4,
      LIB.takbirRukuk,
      LIB.rukukUtama,
      LIB.itidalBangkit, LIB.itidalPendek,
      LIB.takbirSujud1,
      LIB.sujudUtama,
      LIB.takbirDuduk,
      LIB.dudukPendek,
      LIB.takbirSujud2,
      LIB.sujudUtama,
      LIB.takbirTahiyat,
      LIB.tahiyat1_a, LIB.tahiyat1_b, LIB.shalawat1_a, LIB.shalawat1_b,
      LIB.dajjal1, LIB.dajjal2,
      LIB.salamKanan, LIB.salamKiri
    ],
    distractors: makeDistractors([
      ["subhaana", "سُبْحَانَ", "Subhaana"],
      ["hamidah", "حَمِدَهُ", "hamidah"],
      ["warhamnii", "وَارْحَمْنِي", "warhamnii"],
      ["azhiimi", "الْعَظِيمِ", "'azhiimi"],
      ["alaa", "الْأَعْلَى", "a'laa"],
      ["assalaamu", "السَّلَامُ", "Assalaamu"]
    ])
  },

  // --- KATEGORI 5: DZIKIR SETELAH SHOLAT (LEVEL 28–31) ---
  {
    id: 28, category: "dzikir", badge: "Dzikir 1", pose: "dzikir",
    title: "Istighfar & Allaahumma Antas Salaam", arabicTitle: "الْاِسْتِغْفَارُ وَالسَّلَامُ",
    desc: "2 baris dzikir pembuka setelah salam",
    lines: [LIB.dzikirIstighfar, LIB.dzikirAntasSalaam],
    distractors: makeDistractors([
      ["qadiir", "قَدِيرٌ", "qadiir"],
      ["subhaana", "سُبْحَانَ", "Subhaana"]
    ])
  },
  {
    id: 29, category: "dzikir", badge: "Dzikir 2", pose: "dzikir",
    title: "Dzikir Tahlil Setelah Sholat", arabicTitle: "التَّهْلِيلُ",
    desc: "2 baris: Laa ilaaha illallaahu wahdahu...",
    lines: [LIB.dzikirTahlil1, LIB.dzikirTahlil2],
    distractors: makeDistractors([
      ["tabaarakta", "تَبَارَكْتَ", "tabaarakta"],
      ["walikraam", "وَالْإِكْرَامِ", "wal ikraam"]
    ])
  },
  {
    id: 30, category: "dzikir", badge: "Dzikir 3", pose: "dzikir",
    title: "Tasbih, Tahmid & Takbir (33x)", arabicTitle: "التَّسْبِيحُ وَالتَّحْمِيدُ",
    desc: "3 baris dzikir utama setelah sholat",
    lines: [LIB.dzikirTasbih, LIB.dzikirTahmid, LIB.dzikirTakbir],
    distractors: makeDistractors([
      ["alazhiim", "الْعَظِيمَ", "al-'azhiim"],
      ["qadiir", "قَدِيرٌ", "qadiir"]
    ])
  },
  {
    id: 31, category: "dzikir", badge: "Dzikir 4", pose: "dzikir",
    title: "Doa Setelah Sholat & Sapu Jagat", arabicTitle: "الدُّعَاءُ بَعْدَ الصَّلَاةِ",
    desc: "2 doa penutup dzikir setelah sholat",
    lines: [LIB.dzikirAinnii, LIB.dzikirSapuJagat],
    distractors: makeDistractors([
      ["lahul_mulku", "لَهُ الْمُلْكُ", "Lahul mulku"],
      ["jahannam", "جَهَنَّمَ", "jahannam"]
    ])
  }
];