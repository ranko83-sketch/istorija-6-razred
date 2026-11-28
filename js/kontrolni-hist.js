/**
 * ISTORIJA 6 — Kontrolni testovi (Testovi 1-7 sa zvanicnim kljucevima iz udzbenika!)
 */
window.Kontrolni = (function () {
  var EXAM_CONFIGS = {
    ch1: {
      title: 'Тест 1: Увод у средњи век',
      subtitle: 'Провера Теме 1 (лента времена, сталежи, натурална привреда и историјски извори — стр. 15–16).',
      tasks: [
        {
          num: 1, statement: 'Које године се званично завршава епоха средњег века Колумбовим открићем Америке (лента времена, Тест 1)?',
          step1Label: 'Корак 1: Које године је почео средњи век падом Западног римског царства?',
          step1Options: [
            { val: 'ok', text: '476. године (Одоакар свргао Ромула Августула)' },
            { val: 'bad1', text: '313. године' },
            { val: 'bad2', text: '1054. године' }
          ],
          step2Label: 'Корак 2: Који су најпоузданији писани извори за средњи век?',
          step2Options: [
            { val: 'ok', text: 'Повеље (правна документа са потписом и печатом)' },
            { val: 'bad1', text: 'Усмена предања' },
            { val: 'bad2', text: 'Само бајке' }
          ],
          answerVal: 1492, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'km'],
          fullSolutionHtml: 'Средњи век: <strong>476 – 1492. година</strong> (Колумбово откриће Америке)!',
          trick: '476 (почетак) — 1492 (крај) ≈ миленијум средњег века!'
        }
      ]
    },
    ch2: {
      title: 'Тест 2: Европа у раном средњем веку',
      subtitle: 'Провера Теме 2 (Велика сеоба, Раскол 1054, Јустинијан, Карло Велики, Хиџра 622).',
      tasks: [
        {
          num: 1, statement: 'Које године је избио Велики црквени раскол којим су се раздвојиле Православна и Римокатоличка црква?',
          step1Label: 'Корак 1: Где је било средиште православне, а где католичке цркве?',
          step1Options: [
            { val: 'ok', text: 'Православна у Цариграду (патријарх) · Католичка у Риму (папа)' },
            { val: 'bad1', text: 'У Паризу и Атини' },
            { val: 'bad2', text: 'У Меки и Медини' }
          ],
          step2Label: 'Корак 2: Који цар је 1014. на Беласици победио цара Самуила?',
          step2Options: [
            { val: 'ok', text: 'Василије II Бугароубица' },
            { val: 'bad1', text: 'Константин Велики' },
            { val: 'bad2', text: 'Отон I' }
          ],
          answerVal: 1054, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'држава'],
          fullSolutionHtml: '<strong>1054. године</strong> дошло је до Великог раскола између Истока и Запада!',
          trick: 'Запамти пар бројева: 1014 (Беласица) → 40 год. касније → 1054 (Раскол)!'
        },
        {
          num: 2, statement: 'Које године су унуци Карла Великог потписали Верденски уговор и поделили Франачко царство на три државе?',
          step1Label: 'Корак 1: Које три данашње велике европске земље су изникле из те поделе?',
          step1Options: [
            { val: 'ok', text: 'Француска, Италија и Немачка' },
            { val: 'bad1', text: 'Шпанија, Енглеска и Русија' },
            { val: 'bad2', text: 'Грчка, Турска и Пољска' }
          ],
          step2Label: 'Корак 2: Које године је сам Карло Велики крунисан за цара у Риму?',
          step2Options: [
            { val: 'ok', text: '800. године' },
            { val: 'bad1', text: '476. године' },
            { val: 'bad2', text: '1492. године' }
          ],
          answerVal: 843, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'државе'],
          fullSolutionHtml: '<strong>843. године</strong> Верденски уговор поделио је Франачку на 3 дела!',
          trick: '800 (крунисање) → 843 (Верден).'
        }
      ]
    },
    ch3: {
      title: 'Тест 3: Стари Словени и прве српске земље',
      subtitle: 'Провера Теме 3 (Моравска мисија 863, глагољица/ћирилица, Порфирогенит, Часлав, Јован Владимир).',
      tasks: [
        {
          num: 1, statement: 'Које године су Ћирило и Методије започели Моравску мисију и донели прво словенско писмо — глагољицу?',
          step1Label: 'Корак 1: Који моравски кнез их је позвао?',
          step1Options: [
            { val: 'ok', text: 'Кнез Растислав (а њихови ученици Климент и Наум касније праве ћирилицу)' },
            { val: 'bad1', text: 'Султан Мурат' },
            { val: 'bad2', text: 'Хунски краљ Атила' }
          ],
          step2Label: 'Корак 2: Који византијски цар-писац је описао долазак Срба у делу „О управљању царством“?',
          step2Options: [
            { val: 'ok', text: 'Константин VII Порфирогенит' },
            { val: 'bad1', text: 'Јустинијан I' },
            { val: 'bad2', text: 'Алексије I Комнин' }
          ],
          answerVal: 863, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'писма'],
          fullSolutionHtml: '<strong>863. године</strong> Ћирило и Методије доносе глагољицу и словенско богослужење у Моравску!',
          trick: '863 = Словенска писменост (Ћирило и Методије)!'
        }
      ]
    },
    ch4: {
      title: 'Тест 4: Европа у позном средњем веку (стр. 96)',
      subtitle: 'Провера Теме 4 (Отон I 962, Јерусалим 1099, Цариград 1204, Magna Carta 1215, Универзитет 425).',
      tasks: [
        {
          num: 1, statement: 'Које године је енглески краљ Јован без Земље под притиском барона објавио Велику повељу слобода (Magna Carta)?',
          step1Label: 'Корак 1: Шта је та повеља дугорочно изнедрила у Енглеској?',
          step1Options: [
            { val: 'ok', text: 'Ограничила краља и довела до Великог савета и Парламента (XIII в.)' },
            { val: 'bad1', text: 'Апсолутизам без икаквих закона' },
            { val: 'bad2', text: 'Оснивање Османског царства' }
          ],
          step2Label: 'Корак 2: Који ред НИЈЕ међу три крсташка реда (темплари, хоспиталци, тевтонци)?',
          step2Options: [
            { val: 'ok', text: 'Јаничари (они припадају Османлијама!)' },
            { val: 'bad1', text: 'Темплари' },
            { val: 'bad2', text: 'Тевтонци' }
          ],
          answerVal: 1215, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'редови'],
          fullSolutionHtml: 'Велика повеља слобода (Magna Carta) потписана је <strong>1215. године</strong>!',
          trick: '1215. → Повеља слобода у Енглеској!'
        },
        {
          num: 2, statement: 'Које године су крсташи у Четвртом крсташком рату освојили Цариград и срушили Византију на пола века (стр. 96)?',
          step1Label: 'Корак 1: Која италијанска поморска република их је усмерила ка Цариграду?',
          step1Options: [
            { val: 'ok', text: 'Млетачка република (Венеција)' },
            { val: 'bad1', text: 'Дубровник' },
            { val: 'bad2', text: 'Исланд' }
          ],
          step2Label: 'Корак 2: Који стил из XII в. красе шиљати лукови и витражи?',
          step2Options: [
            { val: 'ok', text: 'Готика (за разлику од масивне романике)' },
            { val: 'bad1', text: 'Клинопис' },
            { val: 'bad2', text: 'Натурална привреда' }
          ],
          answerVal: 1204, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'редови'],
          fullSolutionHtml: '<strong>1204. године</strong> крсташи су освојили Цариград и основали Латинско царство (све до 1261)!',
          trick: '1099 Јерусалим · 1204 Цариград!'
        }
      ]
    },
    ch5: {
      title: 'Тест 5: Немањићи, Царство, Косово и Деспотовина',
      subtitle: 'Провера Теме 5 (1217, 1219, 1346, 1371, 1389, 1459).',
      tasks: [
        {
          num: 1, statement: 'Које године је Србија постала царство крунисањем Цара Душана Силног у Скопљу?',
          step1Label: 'Корак 1: Који законик је Цар Душан објавио 1349. и допунио 1354.?',
          step1Options: [
            { val: 'ok', text: 'Душанов законик (на саборима у Скопљу и Серу)' },
            { val: 'bad1', text: 'Влашки статути' },
            { val: 'bad2', text: 'Верденски уговор' }
          ],
          step2Label: 'Корак 2: Ко је био први српски патријарх који га је крунисао?',
          step2Options: [
            { val: 'ok', text: 'Патријарх Јоаникије' },
            { val: 'bad1', text: 'Константин Порфирогенит' },
            { val: 'bad2', text: 'Арсеније III' }
          ],
          answerVal: 1346, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'манастира'],
          fullSolutionHtml: 'На Ускрс <strong>1346. године</strong> у Скопљу Стефан Душан крунисан је за цара Срба и Грка!',
          trick: '1345 Сер (проглас) → 1346 Скопље (круна) → 1349 (Законик).'
        },
        {
          num: 2, statement: 'Које године су вођене Косовска битка (15. јун, кнез Лазар и султан Мурат)?',
          step1Label: 'Корак 1: Ко је наследио српски престо и постао први српски деспот након Ангорске битке 1402.?',
          step1Options: [
            { val: 'ok', text: 'Деспот Стефан Лазаревић (престоница Београд, Манасија)' },
            { val: 'bad1', text: 'Краљ Милутин' },
            { val: 'bad2', text: 'Бан Кулин' }
          ],
          step2Label: 'Корак 2: Које године је пала Српска деспотовина (пад Смедерева)?',
          step2Options: [
            { val: 'ok', text: '1459. године (а Босна 1463)' },
            { val: 'bad1', text: '1219. године' },
            { val: 'bad2', text: '1708. године' }
          ],
          answerVal: 1389, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'манастира'],
          fullSolutionHtml: 'Видовдан, 15. јун <strong>1389. године</strong> — Косовска битка!',
          trick: '1371 (Марица) → 1389 (Косово) → 1459 (Смедерево).'
        }
      ]
    },
    ch6: {
      title: 'Тест 6: Европа и свет у раном новом веку (стр. 189)',
      subtitle: 'Провера Теме 6 (1492 Колумбо, 1517 Лутер, 1521 Београд, 1572 Вартоломејска ноћ, 1648 Вестфалски мир).',
      tasks: [
        {
          num: 1, statement: 'Које године је Мартин Лутер у Витенбергу окачио „95 теза“ и тиме покренуо Реформацију (стр. 189)?',
          step1Label: 'Корак 1: Шта је изазвало гнев Лутера према папи и Риму?',
          step1Options: [
            { val: 'ok', text: 'Продаја опроштајница грехова (индулгенција) и луксуз цркве' },
            { val: 'bad1', text: 'Откриће Америке' },
            { val: 'bad2', text: 'Изградња Београда' }
          ],
          step2Label: 'Корак 2: Ко је био вођа протестаната (калвиниста) у Швајцарској?',
          step2Options: [
            { val: 'ok', text: 'Жан Калвин (у Француској звани хугеноти)' },
            { val: 'bad1', text: 'Игнацио Лојола' },
            { val: 'bad2', text: 'Сулејман Величанствени' }
          ],
          answerVal: 1517, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'теза', 'бродова'],
          fullSolutionHtml: '<strong>1517. године</strong> у Витенбергу почиње Реформација с 95 теза Мартина Лутера!',
          trick: '1517 Лутер · 1555 Аугзбург · 1648 Вестфалски мир.'
        },
        {
          num: 2, statement: 'Које године је султан Сулејман Величанствени освојио Београд (пре Мохача 1526)?',
          step1Label: 'Корак 1: Како се звала влада Османског царства на челу са великим везиром?',
          step1Options: [
            { val: 'ok', text: 'Порта (султански закони: кануни и верски шеријат)' },
            { val: 'bad1', text: 'Веће умољених' },
            { val: 'bad2', text: 'Скупштина сталежа' }
          ],
          step2Label: 'Корак 2: Ко је насликао „Мона Лизу“ у доба ренесансе?',
          step2Options: [
            { val: 'ok', text: 'Леонардо да Винчи' },
            { val: 'bad1', text: 'Васко да Гама' },
            { val: 'bad2', text: 'Хенри VIII' }
          ],
          answerVal: 1521, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'век', 'бродова'],
          fullSolutionHtml: '<strong>1521. године</strong> османске трупе султана Сулејмана освајају Београд!',
          trick: '1521 (Београд) · 1526 (Мохач).'
        }
      ]
    },
    ch7: {
      title: 'Тест 7: Срби у раном новом веку (стр. 211)',
      subtitle: 'Провера Теме 7 (1557 Пећка патријаршија, 1594 Врачар, 1690 Сеоба, 1708 Карловци, 1766 укидање).',
      tasks: [
        {
          num: 1, statement: 'Које године је заслугом великог везира Мехмед-паше Соколовића обновљена Пећка патријаршија (стр. 211)?',
          step1Label: 'Корак 1: Који српски порез је плаћала сточарска влашка популација по кући, а који раја султану?',
          step1Options: [
            { val: 'ok', text: 'Власи су плаћали филурију, а раја харач (и десетак/данак у крви)' },
            { val: 'bad1', text: 'Сви су плаћали у дукатима само папи' },
            { val: 'bad2', text: 'Нико није плаћао порез' }
          ],
          step2Label: 'Корак 2: Ко је спалио мошти Светог Саве 1594. на Врачару због Банатског устанка?',
          step2Options: [
            { val: 'ok', text: 'Синан-паша' },
            { val: 'bad1', text: 'Еуген Савојски' },
            { val: 'bad2', text: 'Цар Леополд I' }
          ],
          answerVal: 1557, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'дуката', 'сеоба'],
          fullSolutionHtml: '<strong>1557. године</strong> обновљена је Пећка патријаршија са патријархом Макаријем Соколовићем (укинута 1766)!',
          trick: '1557 (обнова) → 1594 (Врачар) → 1766 (укидање).'
        },
        {
          num: 2, statement: 'Које године је патријарх Арсеније III Црнојевић предводио Прву Велику сеобу Срба у Хабзбуршку монархију (стр. 211)?',
          step1Label: 'Корак 1: Који хабзбуршки цар је издао Привилегије Србима након сеобе 1690?',
          step1Options: [
            { val: 'ok', text: 'Цар Леополд I (а 1630. Фердинанд II је издао Влашке статуте)' },
            { val: 'bad1', text: 'Краљ Луј XIV' },
            { val: 'bad2', text: 'Петар Велики' }
          ],
          step2Label: 'Корак 2: Ко је 1739. предводио Другу Велику сеобу Срба?',
          step2Options: [
            { val: 'ok', text: 'Патријарх Арсеније IV Јовановић Шакабента' },
            { val: 'bad1', text: 'Старина Новак' },
            { val: 'bad2', text: 'Бан Кулин' }
          ],
          answerVal: 1690, answerUnit: 'год.', altAnswers: [], unitChoices: ['год.', 'дуката', 'сеоба'],
          fullSolutionHtml: 'Прва Велика сеоба Срба одиграла се <strong>1690. године</strong> (а Карловачка митрополија основана је 1708)!',
          trick: 'Арсеније III → 1690. | Карловци → 1708. | Пожаревачки мир → 1718. | Арсеније IV → 1739.'
        }
      ]
    }
  };

  var _state = {};

  function renderKontrolniView(hostEl, opts) {
    var activeChKey = (opts && opts.chapterKey && EXAM_CONFIGS[opts.chapterKey]) ? opts.chapterKey : 'ch5';
    var onBackHome = (opts && opts.onBackHome) ? opts.onBackHome : function () {};
    var onGradeSaved = (opts && opts.onGradeSaved) ? opts.onGradeSaved : function () {};
    var cfg = EXAM_CONFIGS[activeChKey];

    if (!_state[activeChKey]) {
      _state[activeChKey] = cfg.tasks.map(function () { return { s1: null, s2: null, ans: '', unit: null, checked: false, ok: false }; });
    }
    var st = _state[activeChKey];

    var tabHtml = Object.keys(EXAM_CONFIGS).map(function (k) {
      return '<button class="btn ' + (k === activeChKey ? 'btn-coral' : 'btn-soft') + ' btn-sm k-tab-btn" data-k="' + k + '">' + EXAM_CONFIGS[k].title.split(':')[0] + '</button>';
    }).join('');

    var tasksHtml = cfg.tasks.map(function (t, idx) {
      var ts = st[idx];
      var s1Html = t.step1Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s1 === o.val ? 'selected' : '') + '" data-step="1" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var s2Html = t.step2Options.map(function (o) {
        return '<button class="opt-btn ' + (ts.s2 === o.val ? 'selected' : '') + '" data-step="2" data-idx="' + idx + '" data-val="' + o.val + '">' + o.text + '</button>';
      }).join('');
      var unitHtml = t.unitChoices.map(function (u) {
        var active = (ts.unit || t.unitChoices[0]) === u;
        return '<button class="opt-btn ' + (active ? 'selected' : '') + '" style="padding:8px 14px;display:inline-flex;width:auto;" data-step="u" data-idx="' + idx + '" data-val="' + u + '">' + u + '</button>';
      }).join('');

      return '<div class="quiz-card k-task-card" id="k-card-' + idx + '">' +
        '<div class="q-badge">Питање ' + t.num + ' / ' + cfg.tasks.length + '</div>' +
        '<div class="q-text">' + t.statement + '</div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step1Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s1Html + '</div></div>' +
        '<div style="margin:10px 0;"><strong style="font-size:0.9rem;color:var(--teal-dark);">' + t.step2Label + '</strong><div class="options-grid" style="margin-top:6px;">' + s2Html + '</div></div>' +
        '<div class="num-input-row" style="margin-top:12px;">' +
          '<input type="text" class="k-ans-inp" data-idx="' + idx + '" value="' + (ts.ans || '') + '" placeholder="Упиши годину..." />' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + unitHtml + '</div>' +
          '<button class="btn btn-primary btn-sm k-check-one" data-idx="' + idx + '">Провери</button>' +
        '</div>' +
        '<div class="feedback-box ' + (ts.checked ? (ts.ok ? 'show good' : 'show bad') : '') + '" id="k-fb-' + idx + '">' +
          (ts.checked ? (ts.ok ? '<strong>Браво Нађа! 🌟</strong> ' + t.fullSolutionHtml : '<strong>Погледај хронологију:</strong> ' + t.fullSolutionHtml + '<br><em>Трик: ' + t.trick + '</em>') : '') +
        '</div>' +
      '</div>';
    }).join('');

    hostEl.innerHTML =
      '<div class="lesson-toolbar"><button class="btn btn-soft btn-sm" id="k-back-home">← Назад на све области</button>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + tabHtml + '</div></div>' +
      '<section class="lesson-hero" style="margin-bottom:20px;">' +
        '<span class="hero-tag">📝 Школски тест историје</span>' +
        '<h1>' + cfg.title + '</h1>' +
        '<p>' + cfg.subtitle + '</p>' +
        '<div class="hero-cta-row"><button class="btn btn-coral" id="k-grade-all">📊 Оцени тест (1–5)</button>' +
        '<button class="btn btn-soft" id="k-reset">🔄 Поново</button></div>' +
        '<div id="k-summary" style="margin-top:14px;"></div>' +
      '</section>' +
      '<div class="kontrolni-grid">' + tasksHtml + '</div>';

    hostEl.querySelector('#k-back-home').addEventListener('click', onBackHome);
    hostEl.querySelectorAll('.k-tab-btn').forEach(function (b) {
      b.addEventListener('click', function () { renderKontrolniView(hostEl, { chapterKey: b.dataset.k, onBackHome: onBackHome, onGradeSaved: onGradeSaved }); });
    });

    hostEl.querySelectorAll('.k-task-card .opt-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.dataset.idx), step = b.dataset.step;
        if (step === '1') st[idx].s1 = b.dataset.val;
        if (step === '2') st[idx].s2 = b.dataset.val;
        if (step === 'u') st[idx].unit = b.dataset.val;
        b.parentElement.querySelectorAll('.opt-btn').forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
      });
    });

    hostEl.querySelectorAll('.k-ans-inp').forEach(function (inp) {
      inp.addEventListener('input', function () { st[Number(inp.dataset.idx)].ans = inp.value; });
    });

    function evalOne(idx, cel) {
      var t = cfg.tasks[idx], ts = st[idx];
      var raw = String(ts.ans || '').trim().replace(',', '.').replace(/[^\d.\-]/g, '');
      var num = parseFloat(raw);
      var numOk = !isNaN(num) && Math.abs(num - t.answerVal) <= 0.15;
      var uSel = ts.unit || t.unitChoices[0];
      var allOk = numOk && ts.s1 === 'ok' && ts.s2 === 'ok' && uSel === t.answerUnit;
      ts.checked = true; ts.ok = allOk;
      var fb = hostEl.querySelector('#k-fb-' + idx);
      fb.className = 'feedback-box show ' + (allOk ? 'good' : 'bad');
      fb.innerHTML = allOk
        ? '<strong>Браво Нађа! 🌟 Тачно!</strong><br>' + t.fullSolutionHtml
        : '<strong>Провери годину, догађај или ознаку:</strong><br>' + t.fullSolutionHtml + '<br><em>Трик: ' + t.trick + '</em>';
      if (cel && window.Celebrate) {
        if (allOk) window.Celebrate.celebrateAnswer('Тачан задатак ' + t.num + '! 🌟', '+20 звездица!', true);
        else window.Celebrate.playGentleHintTone();
      }
      return allOk;
    }

    hostEl.querySelectorAll('.k-check-one').forEach(function (b) {
      b.addEventListener('click', function () { evalOne(Number(b.dataset.idx), true); });
    });

    hostEl.querySelector('#k-grade-all').addEventListener('click', function () {
      var c = 0;
      cfg.tasks.forEach(function (_, idx) { if (evalOne(idx, false)) c++; });
      var grade = Math.max(1, Math.round(1 + 4 * (c / cfg.tasks.length)));
      onGradeSaved(activeChKey, grade, c, cfg.tasks.length);
      hostEl.querySelector('#k-summary').innerHTML = '<div class="feedback-box show ' + (grade >= 4 ? 'good' : 'bad') + '"><strong>Резултат: ' + c + ' / ' + cfg.tasks.length + ' · Оцена: ' + grade + '</strong></div>';
      if (grade >= 4 && window.Celebrate) window.Celebrate.showVictoryModal('БРАВО НАЂА! Оцена ' + grade + '! 🏆', 'Одлично познајеш историју 6. разреда!', onBackHome);
    });

    hostEl.querySelector('#k-reset').addEventListener('click', function () {
      delete _state[activeChKey];
      renderKontrolniView(hostEl, { chapterKey: activeChKey, onBackHome: onBackHome, onGradeSaved: onGradeSaved });
    });

    if (window.Translit) window.Translit.applyToNode(hostEl);
  }

  return { renderKontrolniView: renderKontrolniView, EXAM_CONFIGS: EXAM_CONFIGS };
})();
