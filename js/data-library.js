/* =====================================================================
   DATA-LIBRARY.JS — PUSTAKA MODULAR BACAAN SHOLAT, SURAH & DZIKIR
   Format tuple kata: [audioKey, arab, latin, artiPerKata]
   Tag pose SVG: niat | takbir | sedekap | rukuk | itidal | sujud |
                 duduk | tasyahud | salam_kanan | salam_kiri | dzikir
   ===================================================================== */

function makeLine(id, label, pose, fullMeaning, tuples, customLatin = null) {
  const words = tuples.map(([key, arabic, latin, meaning]) => ({
    key,
    arabic,
    latin,
    meaning
  }));
  return {
    id,
    label,
    pose,
    fullArabic: words.map(w => w.arabic).join(" "),
    fullLatin: customLatin || words.map(w => w.latin).join(" "),
    fullMeaning,
    words
  };
}

function makeDistractors(tuples) {
  return tuples.map(([key, arabic, latin]) => ({ key, arabic, latin }));
}

const LIB = {
  // --- TAKBIRATUL IHRAM & TAKBIR PERPINDAHAN GERAKAN ---
  takbirIhram: makeLine("takbir_ihram", "Takbiratul Ihram", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  takbirRukuk: makeLine("takbir_rukuk", "Takbir Menuju Rukuk", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  takbirSujud1: makeLine("takbir_sujud1", "Takbir Menuju Sujud Pertama", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  takbirDuduk: makeLine("takbir_duduk", "Takbir Menuju Duduk Antara 2 Sujud", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  takbirSujud2: makeLine("takbir_sujud2", "Takbir Menuju Sujud Kedua", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  takbirTahiyat: makeLine("takbir_tahiyat", "Takbir Menuju Duduk Tahiyat Akhir", "takbir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),

  // --- 1. NIAT SHOLAT FARDHU ---
  niatSubuh: makeLine("niat_subuh", "Niat Sholat Subuh", "niat", "Aku berniat sholat fardhu Subuh dua rakaat menghadap kiblat karena Allah Ta'ala.", [
    ["ushollii", "أُصَلِّي", "Ushollii", "Aku berniat sholat"],
    ["fardhosh_shubhi", "فَرْضَ الصُّبْحِ", "fardhosh shubhi", "fardhu Subuh"],
    ["rokataini", "رَكْعَتَيْنِ", "rok'ataini", "dua rakaat"],
    ["mustaqbilal_qiblati", "مُسْتَقْبِلَ الْقِبْلَةِ", "mustaqbilal qiblati", "menghadap kiblat"],
    ["adaaan", "أَدَاءً", "adaa'an", "tepat waktu"],
    ["lillaahi_taaalaa", "لِلَّهِ تَعَالَى", "lillaahi ta'aalaa", "karena Allah Ta'ala"]
  ]),
  niatDhuhur: makeLine("niat_dhuhur", "Niat Sholat Dhuhur", "niat", "Aku berniat sholat fardhu Dhuhur empat rakaat menghadap kiblat karena Allah Ta'ala.", [
    ["ushollii", "أُصَلِّي", "Ushollii", "Aku berniat sholat"],
    ["fardhodh_dhuhri", "فَرْضَ الظُّهْرِ", "fardhodh dhuhri", "fardhu Dhuhur"],
    ["arbaa_rokaaatin", "أَرْبَعَ رَكَعَاتٍ", "arba'a roka'aatin", "empat rakaat"],
    ["mustaqbilal_qiblati", "مُسْتَقْبِلَ الْقِبْلَةِ", "mustaqbilal qiblati", "menghadap kiblat"],
    ["adaaan", "أَدَاءً", "adaa'an", "tepat waktu"],
    ["lillaahi_taaalaa", "لِلَّهِ تَعَالَى", "lillaahi ta'aalaa", "karena Allah Ta'ala"]
  ]),
  niatAshar: makeLine("niat_ashar", "Niat Sholat Ashar", "niat", "Aku berniat sholat fardhu Ashar empat rakaat menghadap kiblat karena Allah Ta'ala.", [
    ["ushollii", "أُصَلِّي", "Ushollii", "Aku berniat sholat"],
    ["fardhol_ashri", "فَرْضَ الْعَصْرِ", "fardhol 'ashri", "fardhu Ashar"],
    ["arbaa_rokaaatin", "أَرْبَعَ رَكَعَاتٍ", "arba'a roka'aatin", "empat rakaat"],
    ["mustaqbilal_qiblati", "مُسْتَقْبِلَ الْقِبْلَةِ", "mustaqbilal qiblati", "menghadap kiblat"],
    ["adaaan", "أَدَاءً", "adaa'an", "tepat waktu"],
    ["lillaahi_taaalaa", "لِلَّهِ تَعَالَى", "lillaahi ta'aalaa", "karena Allah Ta'ala"]
  ]),
  niatMaghrib: makeLine("niat_maghrib", "Niat Sholat Maghrib", "niat", "Aku berniat sholat fardhu Maghrib tiga rakaat menghadap kiblat karena Allah Ta'ala.", [
    ["ushollii", "أُصَلِّي", "Ushollii", "Aku berniat sholat"],
    ["fardhol_maghribi", "فَرْضَ الْمَغْرِبِ", "fardhol maghribi", "fardhu Maghrib"],
    ["tsalaatsa_rokaaatin", "ثَلَاثَ رَكَعَاتٍ", "tsalaatsa roka'aatin", "tiga rakaat"],
    ["mustaqbilal_qiblati", "مُسْتَقْبِلَ الْقِبْلَةِ", "mustaqbilal qiblati", "menghadap kiblat"],
    ["adaaan", "أَدَاءً", "adaa'an", "tepat waktu"],
    ["lillaahi_taaalaa", "لِلَّهِ تَعَالَى", "lillaahi ta'aalaa", "karena Allah Ta'ala"]
  ]),
  niatIsya: makeLine("niat_isya", "Niat Sholat Isya'", "niat", "Aku berniat sholat fardhu Isya' empat rakaat menghadap kiblat karena Allah Ta'ala.", [
    ["ushollii", "أُصَلِّي", "Ushollii", "Aku berniat sholat"],
    ["fardhol_isyaai", "فَرْضَ الْعِشَاءِ", "fardhol 'isyaa'i", "fardhu Isya'"],
    ["arbaa_rokaaatin", "أَرْبَعَ رَكَعَاتٍ", "arba'a roka'aatin", "empat rakaat"],
    ["mustaqbilal_qiblati", "مُسْتَقْبِلَ الْقِبْلَةِ", "mustaqbilal qiblati", "menghadap kiblat"],
    ["adaaan", "أَدَاءً", "adaa'an", "tepat waktu"],
    ["lillaahi_taaalaa", "لِلَّهِ تَعَالَى", "lillaahi ta'aalaa", "karena Allah Ta'ala"]
  ]),

  // --- 2. DOA IFTITAH (2 VERSI) ---
  iftitahKabira1: makeLine("iftitah_k1", "Iftitah • Bagian 1", "sedekap", "Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah sebanyak-banyaknya, dan Maha Suci Allah pagi dan petang.", [
    ["allaahu_akbar", "اللَّهُ أَكْبَرُ", "Allaahu akbar", "Allah Maha Besar"],
    ["kabiiraa", "كَبِيرًا", "kabiiraa", "dengan sebesar-besarnya"],
    ["walhamdu_lillaahi", "وَالْحَمْدُ لِلَّهِ", "walhamdu lillaahi", "dan segala puji bagi Allah"],
    ["katsiiraa", "كَثِيرًا", "katsiiraa", "sebanyak-banyaknya"],
    ["wasubhaanallaahi", "وَسُبْحَانَ اللَّهِ", "wa subhaanallaahi", "dan Maha Suci Allah"],
    ["bukrataw_waashiilaa", "بُكْرَةً وَأَصِيلًا", "bukrataw wa ashiilaa", "di waktu pagi dan petang"]
  ]),
  iftitahKabira2: makeLine("iftitah_k2", "Iftitah • Bagian 2", "sedekap", "Sesungguhnya aku menghadapkan wajahku kepada Dzat yang menciptakan langit dan bumi dengan lurus dan berserah diri, dan aku bukan termasuk orang musyrik.", [
    ["innii_wajjahtu", "إِنِّي وَجَّهْتُ", "Innii wajjahtu", "Sesungguhnya aku menghadapkan"],
    ["wajhiya", "وَجْهِيَ", "wajhiya", "wajahku"],
    ["lilladzii_fathara", "لِلَّذِي فَطَرَ", "lilladzii fathara", "kepada Dzat yang menciptakan"],
    ["assamaawaati_walardha", "السَّمَاوَاتِ وَالْأَرْضَ", "as-samaawaati wal ardha", "langit dan bumi"],
    ["haniifam_muslimaa", "حَنِيفًا مُسْلِمًا", "haniifam muslimaa", "dengan lurus dan berserah diri"],
    ["wamaa_ana_minal_musyrikiin", "وَمَا أَنَا مِنَ الْمُشْرِكِينَ", "wa maa ana minal musyrikiin", "dan aku bukan orang musyrik"]
  ]),
  iftitahKabira3: makeLine("iftitah_k3", "Iftitah • Bagian 3", "sedekap", "Sesungguhnya sholatku, ibadahku, hidupku, dan matiku hanyalah untuk Allah Tuhan semesta alam.", [
    ["inna_shalaatii", "إِنَّ صَلَاتِي", "Inna shalaatii", "Sesungguhnya sholatku"],
    ["wanusukii", "وَنُسُكِي", "wa nusukii", "dan ibadahku"],
    ["wamahyaaya", "وَمَحْيَايَ", "wa mahyaaya", "dan hidupku"],
    ["wamamaatii", "وَمَمَاتِي", "wa mamaatii", "dan matiku"],
    ["lillaahi", "لِلَّهِ", "lillaahi", "hanyalah untuk Allah"],
    ["rabbil_aalamiin", "رَبِّ الْعَالَمِينَ", "rabbil 'aalamiin", "Tuhan semesta alam"]
  ]),
  iftitahKabira4: makeLine("iftitah_k4", "Iftitah • Bagian 4", "sedekap", "Tiada sekutu bagi-Nya, dan demikian itulah aku diperintahkan, dan aku termasuk orang-orang yang berserah diri.", [
    ["laa_syariika_lahu", "لَا شَرِيكَ لَهُ", "Laa syariika lahu", "Tiada sekutu bagi-Nya"],
    ["wabidzaalika", "وَبِذَلِكَ", "wa bidzaalika", "dan dengan demikian"],
    ["umirtu", "أُمِرْتُ", "umirtu", "aku diperintahkan"],
    ["waana", "وَأَنَا", "wa ana", "dan aku"],
    ["minal_muslimiin", "مِنَ الْمُسْلِمِينَ", "minal muslimiin", "termasuk orang-orang Muslim"]
  ]),

  iftitahBaaid1: makeLine("iftitah_b1", "Iftitah Baa'id • Bagian 1", "sedekap", "Ya Allah, jauhkanlah antara aku dan kesalahan-kesalahanku sebagaimana Engkau menjauhkan antara timur dan barat.", [
    ["allaahumma_baaid", "اللَّهُمَّ بَاعِدْ", "Allaahumma baa'id", "Ya Allah jauhkanlah"],
    ["bainii_wabaina", "بَيْنِي وَبَيْنَ", "bainii wa baina", "antara aku dan"],
    ["khathaayaaya", "خَطَايَايَ", "khathaayaaya", "kesalahan-kesalahanku"],
    ["kamaa_baaadta", "كَمَا بَاعَدْتَ", "kamaa baa'adta", "sebagaimana Engkau menjauhkan"],
    ["bainal_masyriqi", "بَيْنَ الْمَشْرِقِ", "bainal masyriqi", "antara timur"],
    ["walmaghrib", "وَالْمَغْرِبِ", "wal maghrib", "dan barat"]
  ]),
  iftitahBaaid2: makeLine("iftitah_b2", "Iftitah Baa'id • Bagian 2", "sedekap", "Ya Allah, bersihkanlah aku dari kesalahan-kesalahan sebagaimana kain putih dibersihkan dari kotoran.", [
    ["allaahumma_naqqinii", "اللَّهُمَّ نَقِّنِي", "Allaahumma naqqinii", "Ya Allah bersihkanlah aku"],
    ["minal_khathaayaa", "مِنَ الْخَطَايَا", "minal khathaayaa", "dari kesalahan-kesalahan"],
    ["kamaa_yunaqqaa", "كَمَا يُنَقَّى", "kamaa yunaqqaa", "sebagaimana dibersihkannya"],
    ["atstsaubul_abyadhu", "الثَّوْبُ الْأَبْيَضُ", "ats-tsaubul abyadhu", "kain putih"],
    ["minad_danas", "مِنَ الدَّنَسِ", "minad danas", "dari kotoran"]
  ]),
  iftitahBaaid3: makeLine("iftitah_b3", "Iftitah Baa'id • Bagian 3", "sedekap", "Ya Allah, cucilah kesalahan-kesalahanku dengan air, salju, dan embun.", [
    ["allaahummaghsil", "اللَّهُمَّ اغْسِلْ", "Allaahummaghsil", "Ya Allah cucilah"],
    ["khathaayaaya", "خَطَايَايَ", "khathaayaaya", "kesalahan-kesalahanku"],
    ["bilmaai", "بِالْمَاءِ", "bil maa'i", "dengan air"],
    ["watstsalji", "وَالثَّلْجِ", "wats tsalji", "dan salju"],
    ["walbarad", "وَالْبَرَدِ", "wal barad", "dan embun/es"]
  ]),

  // --- 3. SURAH AL-FATIHAH ---
  fatihah1: makeLine("fatihah_1", "Al-Fatihah • Ayat 1", "sedekap", "Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang.", [
    ["bismi", "بِسْمِ", "Bismi", "Dengan nama"],
    ["allaahi", "اللَّهِ", "Allaahi", "Allah"],
    ["arrahmaani", "الرَّحْمَٰنِ", "ar-Rahmaani", "Yang Maha Pengasih"],
    ["arrahiim", "الرَّحِيمِ", "ar-Rahiim", "Yang Maha Penyayang"]
  ], "Bismillaahir rahmaanir rahiim"),
  fatihah2: makeLine("fatihah_2", "Al-Fatihah • Ayat 2", "sedekap", "Segala puji bagi Allah, Tuhan semesta alam.", [
    ["alhamdu", "الْحَمْدُ", "Alhamdu", "Segala puji"],
    ["lillaahi", "لِلَّهِ", "lillaahi", "bagi Allah"],
    ["rabbi", "رَبِّ", "rabbi", "Tuhan"],
    ["alaalamiin", "الْعَالَمِينَ", "al-'aalamiin", "semesta alam"]
  ], "Alhamdu lillaahi rabbil 'aalamiin"),
  fatihah3: makeLine("fatihah_3", "Al-Fatihah • Ayat 3", "sedekap", "Yang Maha Pengasih lagi Maha Penyayang.", [
    ["arrahmaani", "الرَّحْمَٰنِ", "Ar-Rahmaani", "Yang Maha Pengasih"],
    ["arrahiim", "الرَّحِيمِ", "ar-Rahiim", "lagi Maha Penyayang"]
  ], "Ar-Rahmaanir rahiim"),
  fatihah4: makeLine("fatihah_4", "Al-Fatihah • Ayat 4", "sedekap", "Pemilik hari pembalasan.", [
    ["maaliki", "مَالِكِ", "Maaliki", "Pemilik"],
    ["yaumi", "يَوْمِ", "yaumi", "hari"],
    ["addiin", "الدِّينِ", "ad-diin", "pembalasan"]
  ], "Maaliki yaumid diin"),
  fatihah5: makeLine("fatihah_5", "Al-Fatihah • Ayat 5", "sedekap", "Hanya kepada Engkaulah kami menyembah dan hanya kepada Engkaulah kami mohon pertolongan.", [
    ["iyyaaka", "إِيَّاكَ", "Iyyaaka", "Hanya kepada-Mu"],
    ["nabudu", "نَعْبُدُ", "na'budu", "kami menyembah"],
    ["waiyyaaka", "وَإِيَّاكَ", "wa iyyaaka", "dan hanya kepada-Mu"],
    ["nastaiin", "نَسْتَعِينُ", "nasta'iin", "kami mohon pertolongan"]
  ]),
  fatihah6: makeLine("fatihah_6", "Al-Fatihah • Ayat 6", "sedekap", "Tunjukilah kami jalan yang lurus.", [
    ["ihdinaa", "اهْدِنَا", "Ihdinaa", "Tunjukilah kami"],
    ["ashshiraatha", "الصِّرَاطَ", "ash-shiraatha", "jalan"],
    ["almustaqiim", "الْمُسْتَقِيمَ", "al-mustaqiim", "yang lurus"]
  ], "Ihdinash shiraathal mustaqiim"),
  fatihah7: makeLine("fatihah_7", "Al-Fatihah • Ayat 7", "sedekap", "(Yaitu) jalan orang-orang yang telah Engkau beri nikmat, bukan jalan mereka yang dimurkai dan bukan pula mereka yang sesat.", [
    ["shiraatha_alladziina", "صِرَاطَ الَّذِينَ", "Shiraathal ladziina", "Jalan orang-orang yang"],
    ["anamta", "أَنْعَمْتَ", "an'amta", "telah Engkau beri nikmat"],
    ["alaihim", "عَلَيْهِمْ", "'alaihim", "atas mereka"],
    ["ghairil_maghdhuubi", "غَيْرِ الْمَغْضُوبِ", "ghairil maghdhuubi", "bukan yang dimurkai"],
    ["alaihim", "عَلَيْهِمْ", "'alaihim", "atas mereka"],
    ["waladh_dhaalliin", "وَلَا الضَّالِّينَ", "wa ladh-dhaalliin", "dan bukan pula yang sesat"]
  ]),

  // --- 4. SURAH PENDEK (5 SURAH) ---
  naas1: makeLine("naas_1", "An-Naas • Ayat 1", "sedekap", "Katakanlah: Aku berlindung kepada Tuhan manusia.", [
    ["qul", "قُلْ", "Qul", "Katakanlah"],
    ["auudzu", "أَعُوذُ", "a'uudzu", "aku berlindung"],
    ["birabbi", "بِرَبِّ", "birabbi", "kepada Tuhan"],
    ["annaas", "النَّاسِ", "an-naas", "manusia"]
  ], "Qul a'uudzu birabbin naas"),
  naas2: makeLine("naas_2", "An-Naas • Ayat 2", "sedekap", "Raja manusia.", [
    ["maliki", "مَلِكِ", "Maliki", "Raja"],
    ["annaas", "النَّاسِ", "an-naas", "manusia"]
  ], "Malikin naas"),
  naas3: makeLine("naas_3", "An-Naas • Ayat 3", "sedekap", "Sembahan manusia.", [
    ["ilaahi", "إِلَٰهِ", "Ilaahi", "Sembahan"],
    ["annaas", "النَّاسِ", "an-naas", "manusia"]
  ], "Ilaahin naas"),
  naas4: makeLine("naas_4", "An-Naas • Ayat 4", "sedekap", "Dari kejahatan bisikan setan yang biasa bersembunyi.", [
    ["min_syarri", "مِنْ شَرِّ", "Min syarri", "Dari kejahatan"],
    ["alwaswaasi", "الْوَسْوَاسِ", "al-waswaasi", "bisikan (setan)"],
    ["alkhannaas", "الْخَنَّاسِ", "al-khannaas", "yang bersembunyi"]
  ], "Min syarril waswaasil khannaas"),
  naas5: makeLine("naas_5", "An-Naas • Ayat 5", "sedekap", "Yang membisikkan kejahatan ke dalam dada manusia.", [
    ["alladzii", "الَّذِي", "Alladzii", "Yang"],
    ["yuwaswisu", "يُوَسْوِسُ", "yuwaswisu", "membisikkan"],
    ["fii_shuduuri", "فِي صُدُورِ", "fii shuduuri", "ke dalam dada"],
    ["annaas", "النَّاسِ", "an-naas", "manusia"]
  ], "Alladzii yuwaswisu fii shuduurin naas"),
  naas6: makeLine("naas_6", "An-Naas • Ayat 6", "sedekap", "Dari golongan jin dan manusia.", [
    ["mina", "مِنَ", "Mina", "Dari golongan"],
    ["aljinnati", "الْجِنَّةِ", "al-jinnati", "jin"],
    ["wannaas", "وَالنَّاسِ", "wan-naas", "dan manusia"]
  ], "Minal jinnati wan-naas"),

  falaq1: makeLine("falaq_1", "Al-Falaq • Ayat 1", "sedekap", "Katakanlah: Aku berlindung kepada Tuhan yang menguasai waktu subuh.", [
    ["qul", "قُلْ", "Qul", "Katakanlah"],
    ["auudzu", "أَعُوذُ", "a'uudzu", "aku berlindung"],
    ["birabbi", "بِرَبِّ", "birabbi", "kepada Tuhan"],
    ["alfalaq", "الْفَلَقِ", "al-falaq", "waktu subuh"]
  ], "Qul a'uudzu birabbil falaq"),
  falaq2: makeLine("falaq_2", "Al-Falaq • Ayat 2", "sedekap", "Dari kejahatan makhluk yang Dia ciptakan.", [
    ["min_syarri", "مِنْ شَرِّ", "Min syarri", "Dari kejahatan"],
    ["maa", "مَا", "maa", "apa yang"],
    ["khalaq", "خَلَقَ", "khalaq", "Dia ciptakan"]
  ]),
  falaq3: makeLine("falaq_3", "Al-Falaq • Ayat 3", "sedekap", "Dan dari kejahatan malam apabila telah gelap gulita.", [
    ["wamin_syarri", "وَمِنْ شَرِّ", "Wa min syarri", "Dan dari kejahatan"],
    ["ghaasiqin", "غَاسِقٍ", "ghaasiqin", "malam"],
    ["idzaa", "إِذَا", "idzaa", "apabila"],
    ["waqab", "وَقَبَ", "waqab", "telah gelap gulita"]
  ]),
  falaq4: makeLine("falaq_4", "Al-Falaq • Ayat 4", "sedekap", "Dan dari kejahatan perempuan-perempuan penyihir yang meniup pada buhul-buhul.", [
    ["wamin_syarri", "وَمِنْ شَرِّ", "Wa min syarri", "Dan dari kejahatan"],
    ["annaffaatsaati", "النَّفَّاثَاتِ", "an-naffaatsaati", "para penyihir yang meniup"],
    ["fil_uqad", "فِي الْعُقَدِ", "fil 'uqad", "pada buhul-buhul"]
  ], "Wa min syarrin naffaatsaati fil 'uqad"),
  falaq5: makeLine("falaq_5", "Al-Falaq • Ayat 5", "sedekap", "Dan dari kejahatan orang yang dengki apabila ia dengki.", [
    ["wamin_syarri", "وَمِنْ شَرِّ", "Wa min syarri", "Dan dari kejahatan"],
    ["haasidin", "حَاسِدٍ", "haasidin", "orang yang dengki"],
    ["idzaa", "إِذَا", "idzaa", "apabila"],
    ["hasad", "حَسَدَ", "hasad", "ia dengki"]
  ]),

  ikhlas1: makeLine("ikhlas_1", "Al-Ikhlas • Ayat 1", "sedekap", "Katakanlah: Dialah Allah, Yang Maha Esa.", [
    ["qul", "قُلْ", "Qul", "Katakanlah"],
    ["huwa", "هُوَ", "huwa", "Dialah"],
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["ahad", "أَحَدٌ", "ahad", "Yang Maha Esa"]
  ]),
  ikhlas2: makeLine("ikhlas_2", "Al-Ikhlas • Ayat 2", "sedekap", "Allah tempat bergantung segala sesuatu.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["ashshamad", "الصَّمَدُ", "ash-shamad", "tempat bergantung segala sesuatu"]
  ], "Allaahush shamad"),
  ikhlas3: makeLine("ikhlas_3", "Al-Ikhlas • Ayat 3", "sedekap", "Dia tidak beranak dan tidak pula diperanakkan.", [
    ["lam", "لَمْ", "Lam", "Dia tidak"],
    ["yalid", "يَلِدْ", "yalid", "beranak"],
    ["walam", "وَلَمْ", "wa lam", "dan tidak pula"],
    ["yuulad", "يُولَدْ", "yuulad", "diperanakkan"]
  ]),
  ikhlas4: makeLine("ikhlas_4", "Al-Ikhlas • Ayat 4", "sedekap", "Dan tidak ada sesuatu pun yang setara dengan Dia.", [
    ["walam", "وَلَمْ", "Wa lam", "Dan tidak"],
    ["yakul_lahu", "يَكُنْ لَهُ", "yakul lahu", "ada bagi-Nya"],
    ["kufuwan", "كُفُوًا", "kufuwan", "yang setara"],
    ["ahad", "أَحَدٌ", "ahad", "satu pun"]
  ]),

  kautsar1: makeLine("kautsar_1", "Al-Kautsar • Ayat 1", "sedekap", "Sungguh, Kami telah memberimu nikmat yang banyak.", [
    ["innaa", "إِنَّا", "Innaa", "Sesungguhnya Kami"],
    ["athainaaka", "أَعْطَيْنَاكَ", "a'thainaaka", "telah memberimu"],
    ["alkautsar", "الْكَوْثَرَ", "al-kautsar", "nikmat yang banyak"]
  ], "Innaa a'thainaakal kautsar"),
  kautsar2: makeLine("kautsar_2", "Al-Kautsar • Ayat 2", "sedekap", "Maka laksanakanlah sholat karena Tuhanmu, dan berkurbanlah.", [
    ["fashalli", "فَصَلِّ", "Fashalli", "Maka sholatlah"],
    ["lirabbika", "لِرَبِّكَ", "lirabbika", "karena Tuhanmu"],
    ["wanhar", "وَانْحَرْ", "wanhar", "dan berkurbanlah"]
  ]),
  kautsar3: makeLine("kautsar_3", "Al-Kautsar • Ayat 3", "sedekap", "Sungguh, orang yang membencimu dialah yang terputus dari rahmat Allah.", [
    ["inna", "إِنَّ", "Inna", "Sesungguhnya"],
    ["syaaniaka", "شَانِئَكَ", "syaani'aka", "orang yang membencimu"],
    ["huwa", "هُوَ", "huwa", "dialah"],
    ["alabtar", "الْأَبْتَرُ", "al-abtar", "yang terputus (dari rahmat)"]
  ], "Inna syaani'aka huwal abtar"),

  ashr1: makeLine("ashr_1", "Al-'Ashr • Ayat 1", "sedekap", "Demi masa.", [
    ["walashr", "وَالْعَصْرِ", "Wal 'ashr", "Demi masa"]
  ]),
  ashr2: makeLine("ashr_2", "Al-'Ashr • Ayat 2", "sedekap", "Sungguh, manusia berada dalam kerugian.", [
    ["inna", "إِنَّ", "Inna", "Sesungguhnya"],
    ["alinsaana", "الْإِنْسَانَ", "al-insaana", "manusia"],
    ["lafii", "لَفِي", "lafii", "benar-benar dalam"],
    ["khusr", "خُسْرٍ", "khusr", "kerugian"]
  ], "Innal insaana lafii khusr"),
  ashr3: makeLine("ashr_3", "Al-'Ashr • Ayat 3", "sedekap", "Kecuali orang-orang yang beriman dan mengerjakan kebajikan serta saling menasihati untuk kebenaran dan kesabaran.", [
    ["illaa_alladziina", "إِلَّا الَّذِينَ", "Illal ladziina", "Kecuali orang-orang yang"],
    ["aamanuu", "آمَنُوا", "aamanuu", "beriman"],
    ["waamilush_shaalihaat", "وَعَمِلُوا الصَّالِحَاتِ", "wa 'amilush shaalihaati", "dan beramal saleh"],
    ["watawaashau_bilhaqqi", "وَتَوَاصَوْا بِالْحَقِّ", "wa tawaashau bil haqqi", "dan saling menasihati dalam kebenaran"],
    ["watawaashau_bishshabr", "وَتَوَاصَوْا بِالصَّبْرِ", "wa tawaashau bish-shabr", "dan saling menasihati dalam kesabaran"]
  ]),

  // --- 5. RUKUK ---
  rukukUtama: makeLine("rukuk_full", "Bacaan Rukuk", "rukuk", "Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya.", [
    ["subhaana", "سُبْحَانَ", "Subhaana", "Maha Suci"],
    ["rabbiyal", "رَبِّيَ", "rabbiyal", "Tuhanku"],
    ["azhiimi", "الْعَظِيمِ", "'azhiimi", "Yang Maha Agung"],
    ["wabihamdih", "وَبِحَمْدِهِ", "wa bihamdih", "dan dengan memuji-Nya"]
  ]),
  doaSunnahRukuk: makeLine("sunnah_full", "Rukuk Sunnah (Subhaanakallaahumma)", "rukuk", "Maha Suci Engkau ya Allah Tuhan kami, dan dengan memuji-Mu, ya Allah ampunilah aku.", [
    ["subhaanaka", "سُبْحَانَكَ", "Subhaanaka", "Maha Suci Engkau"],
    ["allaahumma", "اللَّهُمَّ", "Allaahumma", "ya Allah"],
    ["rabbanaa", "رَبَّنَا", "rabbanaa", "Tuhan kami"],
    ["wabihamdika", "وَبِحَمْدِكَ", "wa bihamdika", "dan dengan memuji-Mu"],
    ["allaahumma", "اللَّهُمَّ", "Allaahumma", "ya Allah"],
    ["ighfir", "اغْفِرْ", "ighfir", "ampunilah"],
    ["lii", "لِي", "lii", "aku"]
  ], "Subhaanaka Allaahumma rabbanaa wa bihamdika Allaahummaghfir lii"),

  // --- 6. I'TIDAL ---
  itidalBangkit: makeLine("itidal_bangkit", "Bangkit dari Rukuk", "itidal", "Allah Maha Mendengar orang yang memuji-Nya.", [
    ["samia", "سَمِعَ", "Sami'a", "Maha Mendengar"],
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["liman", "لِمَنْ", "liman", "kepada orang yang"],
    ["hamidah", "حَمِدَهُ", "hamidah", "memuji-Nya"]
  ], "Sami'allaahu liman hamidah"),
  itidalPendek: makeLine("itidal_pendek", "Doa I'tidal (Pendek)", "itidal", "Ya Tuhan kami, hanya bagi-Mu segala puji.", [
    ["rabbanaa", "رَبَّنَا", "Rabbanaa", "Ya Tuhan kami"],
    ["walaka", "وَلَكَ", "wa laka", "dan hanya bagi-Mu"],
    ["alhamdu", "الْحَمْدُ", "al-hamdu", "segala puji"]
  ], "Rabbanaa wa lakal hamdu"),
  itidalPanjang: makeLine("itidal_panjang", "Doa I'tidal (Panjang)", "itidal", "Ya Tuhan kami, bagi-Mu segala puji sepenuh langit, sepenuh bumi, dan sepenuh apa pun yang Engkau kehendaki sesudahnya.", [
    ["rabbanaa_lakal_hamdu", "رَبَّنَا لَكَ الْحَمْدُ", "Rabbanaa lakal hamdu", "Ya Tuhan kami bagi-Mu segala puji"],
    ["milus_samaawaati", "مِلْءُ السَّمَاوَاتِ", "mil'us samaawaati", "sepenuh langit"],
    ["wamilul_ardhi", "وَمِلْءُ الْأَرْضِ", "wa mil'ul ardhi", "dan sepenuh bumi"],
    ["wamilu_maa_syita", "وَمِلْءُ مَا شِئْتَ", "wa mil'u maa syi'ta", "dan sepenuh apa yang Engkau kehendaki"],
    ["min_syaiin_badu", "مِنْ شَيْءٍ بَعْدُ", "min syai'in ba'du", "dari sesuatu sesudahnya"]
  ]),

  // --- 7. SUJUD ---
  sujudUtama: makeLine("sujud_full", "Bacaan Sujud", "sujud", "Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya.", [
    ["subhaana", "سُبْحَانَ", "Subhaana", "Maha Suci"],
    ["rabbiyal", "رَبِّيَ", "rabbiyal", "Tuhanku"],
    ["alaa", "الْأَعْلَى", "a'laa", "Yang Maha Tinggi"],
    ["wabihamdih", "وَبِحَمْدِهِ", "wa bihamdih", "dan dengan memuji-Nya"]
  ]),
  doaSunnahSujud: makeLine("sunnah_full", "Sujud Sunnah (Subhaanakallaahumma)", "sujud", "Maha Suci Engkau ya Allah Tuhan kami, dan dengan memuji-Mu, ya Allah ampunilah aku.", [
    ["subhaanaka", "سُبْحَانَكَ", "Subhaanaka", "Maha Suci Engkau"],
    ["allaahumma", "اللَّهُمَّ", "Allaahumma", "ya Allah"],
    ["rabbanaa", "رَبَّنَا", "rabbanaa", "Tuhan kami"],
    ["wabihamdika", "وَبِحَمْدِكَ", "wa bihamdika", "dan dengan memuji-Mu"],
    ["allaahumma", "اللَّهُمَّ", "Allaahumma", "ya Allah"],
    ["ighfir", "اغْفِرْ", "ighfir", "ampunilah"],
    ["lii", "لِي", "lii", "aku"]
  ], "Subhaanaka Allaahumma rabbanaa wa bihamdika Allaahummaghfir lii"),

  // --- 8. DUDUK DI ANTARA 2 SUJUD ---
  dudukPendek: makeLine("duduk_pendek", "Duduk Antara 2 Sujud (Pendek)", "duduk", "Ya Allah ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, berilah aku petunjuk, dan berilah aku rezeki.", [
    ["allaahummaghfir_lii", "اللَّهُمَّ اغْفِرْ لِي", "Allaahummaghfir lii", "Ya Allah ampunilah aku"],
    ["warhamnii", "وَارْحَمْنِي", "warhamnii", "dan rahmatilah aku"],
    ["wajburnii", "وَاجْبُرْنِي", "wajburnii", "dan cukupkanlah aku"],
    ["wahdinii", "وَاهْدِنِي", "wahdinii", "dan berilah aku petunjuk"],
    ["warzuqnii", "وَارْزُقْنِي", "warzuqnii", "dan berilah aku rezeki"]
  ]),
  dudukPanjang: makeLine("duduk_panjang", "Duduk Antara 2 Sujud (Panjang)", "duduk", "Ya Tuhanku ampunilah aku, rahmatilah aku, cukupkanlah kekuranganku, angkatlah derajatku, berilah aku rezeki, berilah aku petunjuk, sehatkanlah aku, dan maafkanlah aku.", [
    ["rabbighfirlii", "رَبِّ اغْفِرْ لِي", "Rabbighfirlii", "Ya Tuhanku ampunilah aku"],
    ["warhamnii", "وَارْحَمْنِي", "warhamnii", "dan rahmatilah aku"],
    ["wajburnii", "وَاجْبُرْنِي", "wajburnii", "dan cukupkanlah aku"],
    ["warfanii", "وَارْفَعْنِي", "warfa'nii", "dan angkatlah derajatku"],
    ["warzuqnii", "وَارْزُقْنِي", "warzuqnii", "dan berilah aku rezeki"],
    ["wahdinii", "وَاهْدِنِي", "wahdinii", "dan berilah aku petunjuk"],
    ["waaafinii", "وَعَافِنِي", "wa 'aafinii", "dan sehatkanlah aku"],
    ["wafu_annii", "وَاعْفُ عَنِّي", "wa'fu 'annii", "dan maafkanlah aku"]
  ]),

  // --- 9. TAHIYAT AKHIR (2 VERSI + SHALAWAT) ---
  tahiyat1_a: makeLine("t1_a", "Tahiyat Akhir (V1) • Bagian 1", "tasyahud", "Segala penghormatan, sholat, dan kebaikan hanyalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tercurah kepadamu wahai Nabi.", [
    ["attahiyyaatu_lillaahi", "التَّحِيَّاتُ لِلَّهِ", "Attahiyyaatu lillaahi", "Segala penghormatan milik Allah"],
    ["washshalawaatu", "وَالصَّلَوَاتُ", "wash-shalawaatu", "dan segala sholat"],
    ["waththayyibaat", "وَالطَّيِّبَاتُ", "wath-thayyibaat", "dan segala kebaikan"],
    ["assalaamu_alaika", "السَّلَامُ عَلَيْكَ", "Assalaamu 'alaika", "Semoga keselamatan atasmu"],
    ["ayyuhan_nabiyyu", "أَيُّهَا النَّبِيُّ", "ayyuhan nabiyyu", "wahai Nabi"],
    ["warahmatullaahi_wabaraakaatuh", "وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ", "wa rahmatullaahi wa barakaatuh", "dan rahmat Allah serta berkah-Nya"]
  ]),
  tahiyat1_b: makeLine("t1_b", "Tahiyat Akhir (V1) • Bagian 2", "tasyahud", "Semoga keselamatan tercurah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi tiada Tuhan selain Allah dan aku bersaksi Muhammad adalah hamba dan utusan-Nya.", [
    ["assalaamu_alainaa", "السَّلَامُ عَلَيْنَا", "Assalaamu 'alainaa", "Semoga keselamatan atas kami"],
    ["waalaa_ibaadillaahish_shaalihiin", "وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ", "wa 'alaa 'ibaadillaahish shaalihiin", "dan hamba-hamba Allah yang saleh"],
    ["asyhadu_allaa_ilaaha", "أَشْهَدُ أَنْ لَا إِلَٰهَ", "Asyhadu allaa ilaaha", "Aku bersaksi tiada Tuhan"],
    ["illallaah", "إِلَّا اللَّهُ", "illallaah", "selain Allah"],
    ["waasyhadu_anna_muhammadan", "وَأَشْهَدُ أَنَّ مُحَمَّدًا", "wa asyhadu anna Muhammadan", "dan aku bersaksi bahwa Muhammad"],
    ["abduhu_warasuuluh", "عَبْدُهُ وَرَسُولُهُ", "'abduhu wa rasuuluh", "adalah hamba dan utusan-Nya"]
  ]),
  shalawat1_a: makeLine("sh1_a", "Shalawat Ibrahimiyah • Bagian 1", "tasyahud", "Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarga Nabi Muhammad sebagaimana Engkau melimpahkan rahmat kepada Nabi Ibrahim dan keluarga Nabi Ibrahim.", [
    ["allaahumma_shalli", "اللَّهُمَّ صَلِّ", "Allaahumma shalli", "Ya Allah limpahkanlah rahmat"],
    ["alaa_muhammad", "عَلَى مُحَمَّدٍ", "'alaa Muhammad", "kepada Muhammad"],
    ["waalaa_aali_muhammad", "وَعَلَى آلِ مُحَمَّدٍ", "wa 'alaa aali Muhammad", "dan kepada keluarga Muhammad"],
    ["kamaa_shallaita", "كَمَا صَلَّيْتَ", "kamaa shallaita", "sebagaimana Engkau memberi rahmat"],
    ["alaa_ibraahiim", "عَلَى إِبْرَاهِيمَ", "'alaa Ibraahiim", "kepada Ibrahim"],
    ["waalaa_aali_ibraahiim", "وَعَلَى آلِ إِبْرَاهِيمَ", "wa 'alaa aali Ibraahiim", "dan keluarga Ibrahim"]
  ]),
  shalawat1_b: makeLine("sh1_b", "Shalawat Ibrahimiyah • Bagian 2", "tasyahud", "Dan berkahilah Nabi Muhammad dan keluarga Nabi Muhammad sebagaimana Engkau memberkahi Nabi Ibrahim dan keluarga Nabi Ibrahim di seluruh alam, sungguh Engkau Maha Terpuji lagi Maha Mulia.", [
    ["wabaarik_alaa_muhammad", "وَبَارِكْ عَلَى مُحَمَّدٍ", "Wa baarik 'alaa Muhammad", "Dan berkahilah Muhammad"],
    ["waalaa_aali_muhammad", "وَعَلَى آلِ مُحَمَّدٍ", "wa 'alaa aali Muhammad", "dan keluarga Muhammad"],
    ["kamaa_baarakta", "كَمَا بَارَكْتَ", "kamaa baarakta", "sebagaimana Engkau memberkahi"],
    ["alaa_ibraahiim_waaalihi", "عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ", "'alaa Ibraahiim wa 'alaa aali Ibraahiim", "Ibrahim dan keluarga Ibrahim"],
    ["fil_aalamiina", "فِي الْعَالَمِينَ", "fil 'aalamiina", "di seluruh alam"],
    ["innaka_hamiidum_majiid", "إِنَّكَ حَمِيدٌ مَجِيدٌ", "innaka hamiidum majiid", "sungguh Engkau Maha Terpuji lagi Maha Mulia"]
  ]),

  tahiyat2_a: makeLine("t2_a", "Tahiyat Akhir (V2) • Bagian 1", "tasyahud", "Segala penghormatan yang penuh berkah, sholat, dan kebaikan hanyalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tercurah kepadamu wahai Nabi.", [
    ["attahiyyaatul_mubaarakaatu", "التَّحِيَّاتُ الْمُبَارَكَاتُ", "Attahiyyaatul mubaarakaatu", "Segala penghormatan yang penuh berkah"],
    ["ashshalawaatuth_thayyibaatu", "الصَّلَوَاتُ الطَّيِّبَاتُ", "ash-shalawaatuth thayyibaatu", "sholat dan kebaikan"],
    ["lillaah", "لِلَّهِ", "lillaah", "milik Allah"],
    ["assalaamu_alaika", "السَّلَامُ عَلَيْكَ", "Assalaamu 'alaika", "Semoga keselamatan atasmu"],
    ["ayyuhan_nabiyyu", "أَيُّهَا النَّبِيُّ", "ayyuhan nabiyyu", "wahai Nabi"],
    ["warahmatullaahi_wabaraakaatuh", "وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ", "wa rahmatullaahi wa barakaatuh", "dan rahmat Allah serta berkah-Nya"]
  ]),
  tahiyat2_b: makeLine("t2_b", "Tahiyat Akhir (V2) • Bagian 2", "tasyahud", "Semoga keselamatan tercurah atas kami dan atas hamba-hamba Allah yang saleh. Aku bersaksi tiada Tuhan selain Allah dan aku bersaksi Muhammad adalah utusan Allah.", [
    ["assalaamu_alainaa", "السَّلَامُ عَلَيْنَا", "Assalaamu 'alainaa", "Semoga keselamatan atas kami"],
    ["waalaa_ibaadillaahish_shaalihiin", "وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ", "wa 'alaa 'ibaadillaahish shaalihiin", "dan hamba-hamba Allah yang saleh"],
    ["asyhadu_allaa_ilaaha", "أَشْهَدُ أَنْ لَا إِلَٰهَ", "Asyhadu allaa ilaaha", "Aku bersaksi tiada Tuhan"],
    ["illallaah", "إِلَّا اللَّهُ", "illallaah", "selain Allah"],
    ["waasyhadu_anna_muhammadan", "وَأَشْهَدُ أَنَّ مُحَمَّدًا", "wa asyhadu anna Muhammadan", "dan aku bersaksi bahwa Muhammad"],
    ["rasuulullaah", "رَسُولُ اللَّهِ", "rasuulullaah", "adalah utusan Allah"]
  ]),
  shalawat2_a: makeLine("sh2_a", "Shalawat Sayyidina • Bagian 1", "tasyahud", "Ya Allah, limpahkanlah rahmat kepada junjungan kami Nabi Muhammad dan keluarganya sebagaimana Engkau melimpahkan rahmat kepada junjungan kami Nabi Ibrahim dan keluarganya.", [
    ["allaahumma_shalli", "اللَّهُمَّ صَلِّ", "Allaahumma shalli", "Ya Allah limpahkanlah rahmat"],
    ["alaa_sayyidinaa_muhammad", "عَلَى سَيِّدِنَا مُحَمَّدٍ", "'alaa sayyidinaa Muhammad", "kepada junjungan kami Muhammad"],
    ["waalaa_aali_sayyidinaa_muhammad", "وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ", "wa 'alaa aali sayyidinaa Muhammad", "dan keluarga junjungan kami Muhammad"],
    ["kamaa_shallaita", "كَمَا صَلَّيْتَ", "kamaa shallaita", "sebagaimana Engkau memberi rahmat"],
    ["alaa_sayyidinaa_ibraahiim", "عَلَى سَيِّدِنَا إِبْرَاهِيمَ", "'alaa sayyidinaa Ibraahiim", "kepada junjungan kami Ibrahim"],
    ["waalaa_aali_sayyidinaa_ibraahiim", "وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ", "wa 'alaa aali sayyidinaa Ibraahiim", "dan keluarga junjungan kami Ibrahim"]
  ]),
  shalawat2_b: makeLine("sh2_b", "Shalawat Sayyidina • Bagian 2", "tasyahud", "Dan berkahilah junjungan kami Muhammad dan keluarganya sebagaimana Engkau memberkahi junjungan kami Ibrahim dan keluarganya di seluruh alam, sungguh Engkau Maha Terpuji lagi Maha Mulia.", [
    ["wabaarik_alaa_sayyidinaa_muhammad", "وَبَارِكْ عَلَى سَيِّدِنَا مُحَمَّدٍ", "Wa baarik 'alaa sayyidinaa Muhammad", "Dan berkahilah junjungan kami Muhammad"],
    ["waalaa_aali_sayyidinaa_muhammad", "وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ", "wa 'alaa aali sayyidinaa Muhammad", "dan keluarga junjungan kami Muhammad"],
    ["kamaa_baarakta", "كَمَا بَارَكْتَ", "kamaa baarakta", "sebagaimana Engkau memberkahi"],
    ["alaa_sayyidinaa_ibraahiim_waaalihi", "عَلَى سَيِّدِنَا إِبْرَاهِيمَ وَعَلَى آلِ سَيِّدِنَا إِبْرَاهِيمَ", "'alaa sayyidinaa Ibraahiim wa 'alaa aali sayyidinaa Ibraahiim", "junjungan kami Ibrahim dan keluarganya"],
    ["fil_aalamiina", "فِي الْعَالَمِينَ", "fil 'aalamiina", "di seluruh alam"],
    ["innaka_hamiidum_majiid", "إِنَّكَ حَمِيدٌ مَجِيدٌ", "innaka hamiidum majiid", "sungguh Engkau Maha Terpuji lagi Maha Mulia"]
  ]),

  // --- 10. DOA TERHINDAR DARI FITNAH DAJJAL ---
  dajjal1: makeLine("dajjal_1", "Doa Fitnah Dajjal • Bagian 1", "tasyahud", "Ya Allah, sesungguhnya aku berlindung kepada-Mu dari siksa neraka Jahannam dan dari siksa kubur.", [
    ["allaahumma_innii", "اللَّهُمَّ إِنِّي", "Allaahumma innii", "Ya Allah sesungguhnya aku"],
    ["auudzu_bika", "أَعُوذُ بِكَ", "a'uudzu bika", "berlindung kepada-Mu"],
    ["min_adzaabi", "مِنْ عَذَابِ", "min 'adzaabi", "dari siksa"],
    ["jahannam", "جَهَنَّمَ", "jahannam", "neraka Jahannam"],
    ["wamin_adzaabil_qabr", "وَمِنْ عَذَابِ الْقَبْرِ", "wa min 'adzaabil qabr", "dan dari siksa kubur"]
  ]),
  dajjal2: makeLine("dajjal_2", "Doa Fitnah Dajjal • Bagian 2", "tasyahud", "Dan dari fitnah kehidupan dan kematian, serta dari keburukan fitnah Al-Masih Ad-Dajjal.", [
    ["wamin_fitnati", "وَمِنْ فِتْنَةِ", "Wa min fitnati", "Dan dari fitnah"],
    ["almahyaa", "الْمَحْيَا", "al-mahyaa", "kehidupan"],
    ["walmamaat", "وَالْمَمَاتِ", "wal mamaat", "dan kematian"],
    ["wamin_syarri_fitnati", "وَمِنْ شَرِّ فِتْنَةِ", "wa min syarri fitnati", "dan dari keburukan fitnah"],
    ["almasiihid_dajjaal", "الْمَسِيحِ الدَّجَّالِ", "al-masiihid dajjaal", "Al-Masih Ad-Dajjal"]
  ]),

  // --- 11. SALAM ---
  salamKanan: makeLine("salam_kanan", "Salam (Menoleh ke Kanan)", "salam_kanan", "Semoga keselamatan dan rahmat Allah tercurah atas kalian.", [
    ["assalaamu", "السَّلَامُ", "Assalaamu", "Semoga keselamatan"],
    ["alaikum", "عَلَيْكُمْ", "'alaikum", "atas kalian"],
    ["warahmatullaah", "وَرَحْمَةُ اللَّهِ", "wa rahmatullaah", "dan rahmat Allah"]
  ]),
  salamKiri: makeLine("salam_kiri", "Salam (Menoleh ke Kiri)", "salam_kiri", "Semoga keselamatan dan rahmat Allah tercurah atas kalian.", [
    ["assalaamu", "السَّلَامُ", "Assalaamu", "Semoga keselamatan"],
    ["alaikum", "عَلَيْكُمْ", "'alaikum", "atas kalian"],
    ["warahmatullaah", "وَرَحْمَةُ اللَّهِ", "wa rahmatullaah", "dan rahmat Allah"]
  ]),

  // --- 12. DZIKIR SETELAH SHOLAT ---
  dzikirIstighfar: makeLine("dz_istighfar", "Dzikir 1 • Istighfar (Dibaca 3x)", "dzikir", "Aku memohon ampun kepada Allah Yang Maha Agung.", [
    ["astaghfirullaaha", "أَسْتَغْفِرُ اللَّهَ", "Astaghfirullaaha", "Aku memohon ampun kepada Allah"],
    ["alazhiim", "الْعَظِيمَ", "al-'azhiim", "Yang Maha Agung"]
  ], "Astaghfirullaahal 'azhiim"),
  dzikirAntasSalaam: makeLine("dz_salaam", "Dzikir 2 • Allaahumma Antas Salaam", "dzikir", "Ya Allah, Engkaulah Maha Sejahtera, dari-Mu lah kesejahteraan, Maha Berkah Engkau wahai Pemilik keagungan dan kemuliaan.", [
    ["allaahumma_antas_salaam", "اللَّهُمَّ أَنْتَ السَّلَامُ", "Allaahumma antas salaam", "Ya Allah Engkaulah Maha Sejahtera"],
    ["waminkas_salaam", "وَمِنْكَ السَّلَامُ", "wa minkas salaam", "dan dari-Mu lah kesejahteraan"],
    ["tabaarakta", "تَبَارَكْتَ", "tabaarakta", "Maha Berkah Engkau"],
    ["yaa_dzal_jalaali", "يَا ذَا الْجَلَالِ", "yaa dzal jalaali", "wahai Pemilik keagungan"],
    ["walikraam", "وَالْإِكْرَامِ", "wal ikraam", "dan kemuliaan"]
  ]),
  dzikirTahlil1: makeLine("dz_tahlil1", "Tahlil • Bagian 1", "dzikir", "Tiada Tuhan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya.", [
    ["laa_ilaaha_illallaahu", "لَا إِلَٰهَ إِلَّا اللَّهُ", "Laa ilaaha illallaahu", "Tiada Tuhan selain Allah"],
    ["wahdahu", "وَحْدَهُ", "wahdahu", "semata"],
    ["laa_syariika_lahu", "لَا شَرِيكَ لَهُ", "laa syariika lahu", "tiada sekutu bagi-Nya"]
  ]),
  dzikirTahlil2: makeLine("dz_tahlil2", "Tahlil • Bagian 2", "dzikir", "Milik-Nya lah kerajaan dan segala puji, dan Dia Maha Kuasa atas segala sesuatu.", [
    ["lahul_mulku", "لَهُ الْمُلْكُ", "Lahul mulku", "Milik-Nya lah kerajaan"],
    ["walahul_hamdu", "وَلَهُ الْحَمْدُ", "wa lahul hamdu", "dan bagi-Nya segala puji"],
    ["wahuwa_alaa_kulli_syaiin", "وَهُوَ عَلَى كُلِّ شَيْءٍ", "wa huwa 'alaa kulli syai'in", "dan Dia atas segala sesuatu"],
    ["qadiir", "قَدِيرٌ", "qadiir", "Maha Kuasa"]
  ]),
  dzikirTasbih: makeLine("dz_tasbih", "Tasbih (33x)", "dzikir", "Maha Suci Allah.", [
    ["subhaana", "سُبْحَانَ", "Subhaana", "Maha Suci"],
    ["allaahi", "اللَّهِ", "Allaahi", "Allah"]
  ], "Subhaanallaah"),
  dzikirTahmid: makeLine("dz_tahmid", "Tahmid (33x)", "dzikir", "Segala puji bagi Allah.", [
    ["alhamdu", "الْحَمْدُ", "Alhamdu", "Segala puji"],
    ["lillaahi", "لِلَّهِ", "lillaahi", "bagi Allah"]
  ], "Alhamdulillaah"),
  dzikirTakbir: makeLine("dz_takbir", "Takbir (33x)", "dzikir", "Allah Maha Besar.", [
    ["allaahu", "اللَّهُ", "Allaahu", "Allah"],
    ["akbar", "أَكْبَرُ", "Akbar", "Maha Besar"]
  ]),
  dzikirAinnii: makeLine("dz_ainnii", "Doa Tolong dalam Ibadah", "dzikir", "Ya Allah, tolonglah aku untuk selalu mengingat-Mu, bersyukur kepada-Mu, dan memperbaiki ibadah kepada-Mu.", [
    ["allaahumma_ainnii", "اللَّهُمَّ أَعِنِّي", "Allaahumma a'innii", "Ya Allah tolonglah aku"],
    ["alaa_dzikrika", "عَلَى ذِكْرِكَ", "'alaa dzikrika", "untuk mengingat-Mu"],
    ["wasyukrika", "وَشُكْرِكَ", "wa syukrika", "dan bersyukur kepada-Mu"],
    ["wahusni_ibaadatik", "وَحُسْنِ عِبَادَتِكَ", "wa husni 'ibaadatik", "dan beribadah dengan baik kepada-Mu"]
  ]),
  dzikirSapuJagat: makeLine("dz_sapujagat", "Doa Kebaikan Dunia & Akhirat", "dzikir", "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.", [
    ["rabbanaa_aatinaa", "رَبَّنَا آتِنَا", "Rabbanaa aatinaa", "Ya Tuhan kami berilah kami"],
    ["fid_dunyaa_hasanah", "فِي الدُّنْيَا حَسَنَةً", "fid-dunyaa hasanah", "kebaikan di dunia"],
    ["wafil_aakhirati_hasanah", "وَفِي الْآخِرَةِ حَسَنَةً", "wa fil aakhirati hasanah", "dan kebaikan di akhirat"],
    ["waqinaa_adzaaban_naar", "وَقِنَا عَذَابَ النَّارِ", "wa qinaa 'adzaaban naar", "dan lindungilah kami dari azab neraka"]
  ])
};