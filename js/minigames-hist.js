/**
 * ISTORIJA 6 — Mini-igre za svih 14 lekcija (1-1 .. 7-2)
 */
window.MiniGames = (function () {
  var _games = {};

  function mountMatchGame(container, cfg) {
    var score = 0, items = cfg.items.slice();
    function render() {
      var cards = items.map(function (it, idx) {
        var btns = cfg.cats.map(function (cat) {
          var cls = it.done ? (it.pick === cat.id ? (cat.id === it.cat ? 'mg-ok' : 'mg-bad') : '') : '';
          return '<button class="btn btn-sm ' + (it.done && cat.id === it.cat ? 'btn-primary' : 'btn-soft') + ' ' + cls + '" data-idx="' + idx + '" data-cat="' + cat.id + '">' + cat.label + '</button>';
        }).join('');
        return '<div class="mg-row" style="background:#fff;border:1.5px solid var(--border);border-radius:14px;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="font-weight:800;flex:1 1 220px;">' + it.text + '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + btns + '</div></div>';
      }).join('');
      container.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
        '<strong>Погодака: ' + score + ' / ' + items.length + '</strong>' +
        '<button class="btn btn-soft btn-sm" id="mg-reset">🔄 Понови игру</button></div>' +
        '<div style="display:grid;gap:8px;">' + cards + '</div>';
      container.querySelector('#mg-reset').addEventListener('click', function () {
        score = 0; items.forEach(function (x) { x.done = false; x.pick = null; }); render();
      });
      container.querySelectorAll('button[data-cat]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = Number(b.dataset.idx), it = items[idx];
          if (it.done) return;
          it.done = true; it.pick = b.dataset.cat;
          if (b.dataset.cat === it.cat) { score++; if (window.Celebrate) window.Celebrate.celebrateAnswer('Тачно! ⭐', 'Браво историчару!', score === items.length); }
          else if (window.Celebrate) window.Celebrate.playGentleHintTone();
          render();
        });
      });
      if (window.Translit) window.Translit.applyToNode(container);
    }
    render();
    return function () {};
  }

  _games['game-1-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ep', label: '⏳ Епохе (476–1492)' }, { id: 'fe', label: '👑 Феудални сталежи' }],
      items: [
        { text: '476. пад Западног римског царства (почетак средњег века)', cat: 'ep' },
        { text: 'Властела, свештенство, сељаштво и грађанство', cat: 'fe' },
        { text: 'Натурална привреда (размена робе за робу)', cat: 'fe' },
        { text: '1492. откриће Америке (крај средњег века)', cat: 'ep' }
      ]
    });
  };
  _games['game-1-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'pi', label: '📜 Писани извор' }, { id: 'ma', label: '🏺 Материјални' }, { id: 'na', label: '🔍 Помоћна наука' }],
      items: [
        { text: 'Повеље, летописи, житија и Темнићки натпис', cat: 'pi' },
        { text: 'Манастири, тврђаве, оружје и грнчарија', cat: 'ma' },
        { text: 'Нумизматика (новац), Сфрагистика (печати), Хералдика (грб)', cat: 'na' },
        { text: 'Дипломатика — наука о старим повељама', cat: 'na' }
      ]
    });
  };
  _games['game-1-3'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'sr', label: '🏰 Средњи век (476–1492)' }, { id: 'nv', label: '⛵ Рани нови век (1492–1769)' }],
      items: [
        { text: 'Повеље, житија и летописи + натурални феудални односи', cat: 'sr' },
        { text: 'Штампане новине, мемоари, путописи и писма', cat: 'nv' },
        { text: 'Мануфактура, грађанство, компас и Ватова парна машина (1769)', cat: 'nv' },
        { text: 'Простор Стари свет (Европа, Медитеран, Блиски исток) + феуди', cat: 'sr' }
      ]
    });
  };
  _games['game-2-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'se', label: '🐎 Сеоба народа' }, { id: 'vi', label: '✝️ Византија & Раскол' }],
      items: [
        { text: '375. продор Хуна кроз Врата народа (и Атила 451.)', cat: 'se' },
        { text: '330. Константинопољ · Јустинијан (Св. Софија) · Ираклије (теме)', cat: 'vi' },
        { text: '1014. Василије II поразио Самуила на Беласици', cat: 'vi' },
        { text: '1054. Велики раскол на Православну и Католичку цркву', cat: 'vi' }
      ]
    });
  };
  _games['game-2-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'fr', label: '👑 Франачка' }, { id: 'ar', label: '🌙 Арабљани / Ислам' }, { id: 'fe', label: '🛡️ Феудализам' }],
      items: [
        { text: 'Карло Мартел 732, Пипин Мали 751, Карло Велики 800, Верден 843.', cat: 'fr' },
        { text: 'Мухамед, Хиџра 622, Куран, грчка ватра код Цариграда', cat: 'ar' },
        { text: 'Сиузерен (краљ) → Сениор (даје феуд) → Вазал → Кмет', cat: 'fe' },
        { text: 'Авицена и ширење арапских бројева са нулом', cat: 'ar' }
      ]
    });
  };
  _games['game-3-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'st', label: '🌲 Стари Словени' }, { id: 'sr', label: '🛡️ Рашка / Дукља' }],
      items: [
        { text: 'Прапостојбина Висла–Дњепар–Карпати · Перун бог грома', cat: 'st' },
        { text: 'Константин Порфирогенит „О управљању царством“', cat: 'sr' },
        { text: 'Кнез Властимир (IX в.) и кнез Часлав (X в.) у Рашкој', cat: 'sr' },
        { text: 'Кнез Јован Владимир и први краљ Михаило (1077) у Дукљи', cat: 'sr' }
      ]
    });
  };
  _games['game-3-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'cm', label: '📜 863. Ћирило и Методије' }, { id: 'uk', label: '✍️ Ученици & Мирослављево' }],
      items: [
        { text: 'Мисија у Великој Моравској на позив кнеза Растислава', cat: 'cm' },
        { text: 'Саставили прво писмо — ГЛАГОЉИЦУ', cat: 'cm' },
        { text: 'Климент и Наум у Охриду састављају ЋИРИЛИЦУ', cat: 'uk' },
        { text: 'Мирослављево јеванђеље (XII век) — бисер српске књиге', cat: 'uk' }
      ]
    });
  };
  _games['game-4-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'mon', label: '👑 Монархије 962–1453' }, { id: 'krs', label: '⚔️ Крсташки ратови' }],
      items: [
        { text: '1215. Велика повеља слобода (Magna Carta) — Јован без Земље', cat: 'mon' },
        { text: 'Јованка Орлеанка (1429) и Стогодишњи рат · Отон I (962)', cat: 'mon' },
        { text: '1095. Клермон (папа Урбан II) → 1099. Јерусалим · 1187. Саладин', cat: 'krs' },
        { text: '1204. Четврти крсташки рат осваја хришћански Цариград!', cat: 'krs' }
      ]
    });
  };
  _games['game-4-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'gr', label: '⚒️ Град & Еснафи' }, { id: 'un', label: '🎓 Наука & Архитектура' }],
      items: [
        { text: 'Донжон кула, комуне, еснафи (шегрт→калфа→мајстор) и банке', cat: 'gr' },
        { text: 'Универзитети: Цариград 425, Болоња XI в., Париз, Оксфорд', cat: 'un' },
        { text: 'Романика (полукружни мрачни) vs Готика (шиљати + витражи)', cat: 'un' },
        { text: 'Јохан Гутенберг (XV в.) — штампарска преса', cat: 'un' }
      ]
    });
  };
  _games['game-5-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'nem', label: '🦅 Немања / Сава' }, { id: 'kr', label: '👑 Краљевина / Царство' }],
      items: [
        { text: 'Стефан Немања 1166, Студеница, Хиландар 1198.', cat: 'nem' },
        { text: 'Стефан Првовенчани 1217. и Свети Сава аутокефалност 1219. (Жича)', cat: 'nem' },
        { text: 'Урош I (Саси), Драгутин (Београд 1284), Милутин (Грачаница), Велбужд 1330.', cat: 'kr' },
        { text: 'Цар Душан 1346. (Скопље), Законик 1349. и 1354.', cat: 'kr' }
      ]
    });
  };
  _games['game-5-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'kos', label: '⚔️ Марица & Косово' }, { id: 'des', label: '🏰 Деспотовина & Пад' }, { id: 'bd', label: '🛡️ Босна & Дубровник' }],
      items: [
        { text: '1371. Маричка битка & смрт цара Уроша · 1389. Косовска битка', cat: 'kos' },
        { text: 'Деспот Стефан (Београд 1402, Манасија) · Ђурађ (Смедерево 1430–1459)', cat: 'des' },
        { text: 'Бан Кулин, Твртко I (крунисан 1377. у Милешеви), стећци', cat: 'bd' },
        { text: 'Три већа Дубровника, караванска трговина и Дубровачки архив', cat: 'bd' }
      ]
    });
  };
  _games['game-6-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'otk', label: '⛵ Географска открића' }, { id: 'ren', label: '🎨 Ренесанса & Наука' }],
      items: [
        { text: 'Колумбо 1492, Васко да Гама 1498, Магелан 1519–1522', cat: 'otk' },
        { text: 'Компас, астролаб, дурбин, каравела и конквистадори (Кортес/Пизаро)', cat: 'otk' },
        { text: 'Леонардо (Мона Лиза), Микеланђело (Давид), Шекспир (Хамлет)', cat: 'ren' },
        { text: 'Никола Коперник — хелиоцентрична теорија (Сунце у центру)', cat: 'ren' }
      ]
    });
  };
  _games['game-6-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'ref', label: '📜 Реформација / Апсолутизам' }, { id: 'osm', label: '🌙 Османско царство' }],
      items: [
        { text: 'Мартин Лутер 1517. (95 теза) · Хенри VIII · Луј XIV Краљ Сунце', cat: 'ref' },
        { text: 'Петар I Велики и Катарина Велика (династија Романов)', cat: 'ref' },
        { text: 'Сулејман Величанствени: Београд 1521, Мохач 1526, Беч 1529.', cat: 'osm' },
        { text: 'Спахије (тимар), јаничари (девширма/данак у крви), харач', cat: 'osm' }
      ]
    });
  };
  _games['game-7-1'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'tur', label: '⛪ Пећка пат. & Положај' }, { id: 'otp', label: '🔥 Хајдуци / Ускоци / Банат' }],
      items: [
        { text: '1557. обнова Пећке патријаршије (Мехмед-паша и Макарије Соколовић)', cat: 'tur' },
        { text: 'Власи (катуни, филурија), војнуци, мартолоси и дербенџије', cat: 'tur' },
        { text: '1594. Банатски устанак & спаљивање моштију Св. Саве на Врачару', cat: 'otp' },
        { text: 'Хајдуци (јатак, харамбаша) & Ускоци (Сењ, Пераст)', cat: 'otp' }
      ]
    });
  };
  _games['game-7-2'] = function (el) {
    return mountMatchGame(el, {
      cats: [{ id: 'se1', label: '🐎 1690 / Карловци 1708' }, { id: 'vk', label: '🛡️ Војна крајина / Млечани' }],
      items: [
        { text: '1690. Прва Велика сеоба (Арсеније III Црнојевић) & Леополдове Привилегије', cat: 'se1' },
        { text: '1708. Карловачка митрополија · 1739. Друга сеоба (Арсеније IV)', cat: 'se1' },
        { text: '1579. Војна крајина (Карловац) и Влашки статути 1630.', cat: 'vk' },
        { text: 'Морлаци у Далмацији, манастири Крупа, Крка, Драговић и Савина', cat: 'vk' }
      ]
    });
  };

  return {
    registerMiniGames: function (m) { Object.assign(_games, m); },
    mountMiniGame: function (el, id) {
      if (_games[id]) return _games[id](el);
      el.innerHTML = '<div style="padding:14px;">Мини-игра у припреми.</div>';
      return function () {};
    }
  };
})();
