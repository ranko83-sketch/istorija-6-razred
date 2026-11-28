/**
 * ISTORIJA 6 — Kompletan kurikulum (Vladimir Cerovac, ArhiKnjiga / Alek Kavcic 2024)
 * 7 tema · 14 interaktivnih lekcija · 7 kontrolnih testova
 */
window.SUBJECT_CONFIG = {
  key: 'nadja_istorija6_v1',
  subjectName: 'Историја',
  gradeLabel: '6. разред',
  badge: '👑 ИСТОРИЈА ЗА 6. РАЗРЕД · ТРИ УЏБЕНИКА',
  heroTitle: 'Откриј Средњи век, Немањиће и Нови век са Нађом!',
  heroDesc: 'Спојили смо сва три уџбеника (<strong>Церовац</strong> + <strong>Нови Логос: Лопандић–Петровић</strong> + <strong>БИГЗ 6: Миливојевић–Лучић–Стојковски</strong>): свака од <strong>14 лекција</strong> има оживљене слике, мапе ума, упоредна објашњења сва 3 програма, речник појмова и Тестове 1–7!',
  heroImage: 'media/hist-hero.jpg',
  heroVideo: 'media/hero-video.mp4',
  heroCaption: 'ИСТОРИЈСКИ ВРЕМЕПЛОВ СА НАЂОМ 👑',
  formulaDrawerTitle: '📜 Најважније године и појмови Историје 6',
  sidebarIcon: '📜',
  featuredChapter: 'ch5'
};

window.BookIndex = (function () {
  var LESSONS = [];

  var CHAPTERS = [
    {
      id: 'ch1', num: 1, icon: '🏺', color: '#be123c', accentClass: 'ch-crimson',
      shortTitle: 'Проучавање прошлости',
      title: 'Тема 1: Основи проучавања прошлости и средњег века',
      subtitle: 'Подела прошлости (476–1492), Медитеран, феудализам (4 сталежа), повеље/летописи и археолошки извори.',
      image: 'media/hist-hero.jpg', hasKontrolni: true, kontrolniKey: 'ch1',
      sidebarFormulas: [
        ['Средњи век: 476 – 1492 (1453)', 'Рани V–XI в. | Позни XII–XV в.'],
        ['Извори: Писани · Материјални · Усмени', 'Повеље = најпоузданији извор']
      ]
    },
    {
      id: 'ch2', num: 2, icon: '⚔️', color: '#b45309', accentClass: 'ch-amber',
      shortTitle: 'Европа у раном средњем веку',
      title: 'Тема 2: Сеобе, хришћанство, Византија, Франачка, Арабљани и феудализам',
      subtitle: 'Хуни 375, подела Царства 395, Раскол 1054, Јустинијан и Василије II, Карло Велики 800/843, ислам 622, сениор–вазал и кметови.',
      image: 'media/hist-early-europe.jpg', hasKontrolni: true, kontrolniKey: 'ch2',
      sidebarFormulas: [
        ['395 подела · 476 пад Рима · 1054 раскол', '800 Карло цар · 843 Верден · 1014 Беласица'],
        ['Феудализам: Сиузерен → Вазал → Кмет']
      ]
    },
    {
      id: 'ch3', num: 3, icon: '🛡️', color: '#059669', accentClass: 'ch-emerald',
      shortTitle: 'Стари Словени и прве српске земље',
      title: 'Тема 3: Сеобе Словена, прве српске кнежевине и Ћирило и Методије',
      subtitle: 'Прапостојбина и досељавање на Балкан (VI–VII век), кнез Властимир, Часлав и Јован Владимир, покрштавање и словенска писменост.',
      image: 'media/hist-slavs.jpg', hasKontrolni: true, kontrolniKey: 'ch3',
      sidebarFormulas: [
        ['863. Моравска мисија (Ћирило и Методије)', 'Глагољица → Ћирилица (Климент и Наум)']
      ]
    },
    {
      id: 'ch4', num: 4, icon: '🏰', color: '#7c3aed', accentClass: 'ch-violet',
      shortTitle: 'Европа у позном средњем веку',
      title: 'Тема 4: Монархије, крсташки ратови, градови и култура',
      subtitle: 'Велика повеља слобода 1215, Стогодишњи рат 1337–1453 (Јованка Орлеанка), 8 крсташких ратова (1095/1204), еснафи/банке, романика и готика.',
      image: 'media/hist-knights.jpg', hasKontrolni: true, kontrolniKey: 'ch4',
      sidebarFormulas: [
        ['1095 Клермон → 1099 Јерусалим → 1204 Цариград', '1215 Magna Carta · Романика vs Готика']
      ]
    },
    {
      id: 'ch5', num: 5, icon: '👑', color: '#9f1239', accentClass: 'ch-royal', hotBadge: 'Немањићи & Косово',
      shortTitle: 'Српске земље (XII–XV век)',
      title: 'Тема 5: Немањићи, Цар Душан, Косовска битка, Деспотовина и култура',
      subtitle: 'Стефан Немања 1166, Сава 1219, Милутин и Дечански, Цар Душан 1346 и Законик 1349, Марица 1371, Косово 1389, Деспот Стефан, Смедерево 1459 и Босна/Дубровник.',
      image: 'media/hist-nemanjici.jpg', hasKontrolni: true, kontrolniKey: 'ch5',
      sidebarFormulas: [
        ['1217 краљевина · 1219 аутокефалност · 1346 царство', '1371 Марица · 1389 Косово · 1459 пад Смедерева']
      ]
    },
    {
      id: 'ch6', num: 6, icon: '⛵', color: '#0284c7', accentClass: 'ch-sky',
      shortTitle: 'Рани нови век и открића',
      title: 'Тема 6: Географска открића, ренесанса, реформација и апсолутизам',
      subtitle: '1492 Колумбо, Васко да Гама 1498, Магелан 1519, хуманизам и ренесанса (Леонардо, Микеланђело), Мартин Лутер 1517, Луј XIV и Османско царство.',
      image: 'media/hist-discoveries.jpg', hasKontrolni: true, kontrolniKey: 'ch6',
      sidebarFormulas: [
        ['1492 Колумбо · 1498 Гама · 1519 Магелан', '1517 Лутер · Гутенберг ~1450 · Сулејман Величанствени']
      ]
    },
    {
      id: 'ch7', num: 7, icon: '🔥', color: '#d97706', accentClass: 'ch-gold',
      shortTitle: 'Срби под Османлијама, Аустријом и Венецијом',
      title: 'Тема 7: Раја, Пећка патријаршија, хајдуци, ускоци и Велике сеобе',
      subtitle: 'Положај раје, харач и данак у крви, обнова Пећке патријаршије 1557, Банатски устанак 1594, Велике сеобе 1690 (Арсеније III) и 1737, Војна крајина.',
      image: 'media/hist-migrations.jpg', hasKontrolni: true, kontrolniKey: 'ch7',
      sidebarFormulas: [
        ['1557 Пећка патријаршија · 1594 Врачар/Банат', '1690 I Велика сеоба · 1737 II Велика сеоба']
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
