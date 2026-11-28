/**
 * ISTORIJA 6 — Glavni raspored po BIGZ izdanju (Uros Milivojevic, Vesna Lucic, Boris Stojkovski)
 * 4 tematske celine · 15 interaktivnih delova (svih 35 BIGZ lekcija 1.1–4.9) · 4 Proveri svoje znanje testa
 * Dopunjeno: ArhiKnjiga / Alek Kavcic (Cerovac) + Novi Logos (Lopandic-Petrovic)
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_istorija6_v1',
  subjectName: 'Историја',
  gradeLabel: '6. разред',
  badge: '📗 ИСТОРИЈА 6 · ПО БИГЗ УЏБЕНИКУ (4 ТЕМЕ)',
  heroTitle: 'Историја 6 по Нађиној БИГЗ књизи — уз Нови Логос и Церовца!',
  heroDesc: 'Распоред <strong>4 тематске целине (1.1–4.9)</strong> тачно прати уџбеник <strong>БИГЗ 6</strong> (Миливојевић, Лучић, Стојковски) — уз мапе ума, оживљене слике, упоредне картоне из <strong>Новог Логоса</strong> и <strong>Церовца</strong>, речник и 4 завршна теста <em>„Провери своје знање“</em>!',
  heroImage: 'media/hist-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'ИСТОРИЈСКИ ВРЕМЕПЛОВ СА НАЂОМ 👑',
  formulaDrawerTitle: '📜 Најважније године и појмови (БИГЗ 6)',
  sidebarIcon: '📜',
  featuredChapter: 'ch3'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1', num: 1, icon: '🏺', color: '#be123c', accentClass: 'ch-crimson',
      shortTitle: 'Основи проучавања прошлости',
      title: 'Тема 1: Основи проучавања прошлости (БИГЗ 1.1–1.3 · стр. 8–25)',
      subtitle: '1.1 Основне одлике средњег века (476–1492) · 1.2 Историјски извори средњег века · 1.3 Рани нови век — појам, извори (мемоари/новине) и граница 1769.',
      image: 'media/hist-hero.jpg', hasKontrolni: true, kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['Средњи век: 476 – 1492 | Рани нови век: 1492 – 1769'],
        ['Материјални & Писани · Повеље · Мемоари & Новине']
      ]
    },
    {
      id: 'ch2', num: 2, icon: '🛡️', color: '#059669', accentClass: 'ch-emerald',
      shortTitle: 'Рани средњи век (Европа и Срби)',
      title: 'Тема 2: Европа, Средоземље и српске земље у раном средњем веку (БИГЗ 2.1–2.10 · стр. 28–85)',
      subtitle: '2.1 Сеобе · 2.2 Франачка · 2.3 Византија · 2.4 Црква (1054) · 2.5 Ислам (622) · 2.6 Феудализам · 2.7 Словени · 2.8–2.9 Срби и суседи (Властимировићи, Бодин, Вукановићи) · 2.10 Покрштавање.',
      image: 'media/hist-early-europe.jpg', hasKontrolni: true, kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['375 сеоба · 476 пад · 622 хиџра · 800 Карло · 863 мисија'],
        ['1054 раскол · 1077 Михаило · Склавиније & Перун']
      ]
    },
    {
      id: 'ch3', num: 3, icon: '👑', color: '#9f1239', accentClass: 'ch-royal', hotBadge: 'Немањићи & Косово',
      shortTitle: 'Позни средњи век и Немањићи',
      title: 'Тема 3: Европа, Средоземље и српске земље у позном средњем веку (БИГЗ 3.1–3.13 · стр. 88–175)',
      subtitle: '3.1 Феудалне државе · 3.2 Крсташи · 3.3–3.4 Живот и култура Европе · 3.5–3.7 & 3.13 Немањићи, Цар Душан и култура · 3.8–3.12 Босна (1378), Дубровник, привреда, Косово 1389, Деспотовина и пад 1459.',
      image: 'media/hist-nemanjici.jpg', hasKontrolni: true, kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['1095/1204 крсташи · 1215 Магна карта · 1217 краљ · 1219 Жича'],
        ['1346 Цар · 1349 Законик · 1378 Твртко · 1389 Косово · 1459']
      ]
    },
    {
      id: 'ch4', num: 4, icon: '⛵', color: '#0284c7', accentClass: 'ch-sky',
      shortTitle: 'Рани нови век и Срби (1492–1769)',
      title: 'Тема 4: Европа, свет и српске земље у раном новом веку — Прединдустријско доба (БИГЗ 4.1–4.9 · стр. 178–231)',
      subtitle: '4.1–4.3 Открића, градови, мануфактуре и ренесанса · 4.4–4.6 Реформација (1517), апсолутизам и Османлије (1521/1526) · 4.7–4.8 Срби под Османлијама (1557, Дуги рат 1593–1606, Банат 1594) · 4.9 Сеобе 1690/1739 и Млечани.',
      image: 'media/hist-discoveries.jpg', hasKontrolni: true, kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['1492 Колумбо · 1517 Лутер · 1521/1526 Сулејман · 1557 Пећ'],
        ['1593 Дуги рат · 1690/1739 Сеобе · 1769 Ватова парна машина']
      ]
    }
  ];

  function registerLessons(list) {
    list.forEach(function (item) {
      LESSONS.push(item);
      var ch = getChapter(item.chapterId);
      if (ch) {
        if (!ch.lessons) ch.lessons = [];
        ch.lessons.push(item);
      }
    });
  }
  function getChapter(id) { return CHAPTERS.find(function (c) { return c.id === id; }) || null; }
  function getLesson(id) { return LESSONS.find(function (l) { return l.id === id; }) || null; }
  function getChapterOfLesson(id) { var l = getLesson(id); return l ? getChapter(l.chapterId) : null; }
  function getNextLesson(id) { var i = LESSONS.findIndex(function (l) { return l.id === id; }); return (i >= 0 && i < LESSONS.length - 1) ? LESSONS[i + 1] : null; }
  function getPrevLesson(id) { var i = LESSONS.findIndex(function (l) { return l.id === id; }); return i > 0 ? LESSONS[i - 1] : null; }
  function getNextInChapter(id) {
    var cur = getLesson(id), ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    var i = ch.lessons.findIndex(function (l) { return l.id === id; });
    return (i >= 0 && i < ch.lessons.length - 1) ? ch.lessons[i + 1] : null;
  }
  function getPrevInChapter(id) {
    var cur = getLesson(id), ch = cur ? getChapter(cur.chapterId) : null;
    if (!ch || !ch.lessons) return null;
    var i = ch.lessons.findIndex(function (l) { return l.id === id; });
    return i > 0 ? ch.lessons[i - 1] : null;
  }

  return {
    CHAPTERS: CHAPTERS, ALL_LESSONS: LESSONS, registerLessons: registerLessons,
    getChapter: getChapter, getLesson: getLesson, getChapterOfLesson: getChapterOfLesson,
    getNextLesson: getNextLesson, getPrevLesson: getPrevLesson,
    getNextInChapter: getNextInChapter, getPrevInChapter: getPrevInChapter
  };
})();
