(function () {
  "use strict";

  var PRACTICE_STORAGE_KEY = "studyHub.practice.v1";

  // Состояние фильтров, случайного билета и таймера хранится строго раздельно по каждому subjectId
  var uiBySubject = {};
  var DEFAULT_TIMER_SECONDS = 60 * 60;
  var activeTimerInterval = null;

  function stopActiveTimer() {
    if (activeTimerInterval !== null) {
      clearInterval(activeTimerInterval);
      activeTimerInterval = null;
    }
  }

  function formatTimer(sec) {
    var s = Math.max(0, Math.floor(sec));
    var mm = Math.floor(s / 60);
    var ss = s % 60;
    return (mm < 10 ? "0" : "") + mm + ":" + (ss < 10 ? "0" : "") + ss;
  }

  function getSubjectUi(subjectId) {
    var key = subjectId || "__none__";
    if (!uiBySubject[key]) {
      uiBySubject[key] = {
        activeTag: "all",
        unsolvedOnly: false,
        ticketIds: null,
        timerSeconds: DEFAULT_TIMER_SECONDS,
        timerRunning: false
      };
    }
    return uiBySubject[key];
  }

  function resetSubjectTimer(subjUi) {
    stopActiveTimer();
    subjUi.timerSeconds = DEFAULT_TIMER_SECONDS;
    subjUi.timerRunning = false;
  }

  function loadPracticeState() {
    try {
      return JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function savePracticeState(state) {
    try {
      localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function isProofTask(task) {
    if (!task) return false;
    if (task.isProof === true) return true;
    var exam = String(task.examType || "").toLowerCase();
    if (exam.indexOf("билет теории") !== -1 || exam.indexOf("доказатель") !== -1) {
      return true;
    }
    if (Array.isArray(task.tags)) {
      for (var i = 0; i < task.tags.length; i++) {
        var tg = String(task.tags[i] || "").toLowerCase();
        if (tg === "билет теории" || tg === "билеты теории" || tg === "доказательство" || tg === "теория") {
          return true;
        }
      }
    }
    return false;
  }

  function getTaskExamCategory(task) {
    if (!task) return "";
    var explicit = String(task.examType || "").trim();
    if (explicit) return explicit;
    if (isProofTask(task)) return "Билет теории";
    return "";
  }

  function taskMatchesExamCategory(task, targetCategory) {
    var cat = getTaskExamCategory(task);
    if (!cat) return false;
    return cat.toLowerCase() === String(targetCategory || "").toLowerCase();
  }

  function getTaskTags(task) {
    var list = [];
    var seen = {};
    function add(raw) {
      var s = String(raw || "").trim();
      if (!s) return;
      var low = s.toLowerCase();
      if (seen[low]) return;
      seen[low] = true;
      list.push(s);
    }
    if (task.examType) add(task.examType);
    if (Array.isArray(task.tags)) {
      task.tags.forEach(add);
    }
    if (isProofTask(task) && !seen["билет теории"]) {
      add("Билет теории");
    }
    return list;
  }

  function shuffleCopy(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickPrioritized(pool, count, state) {
    var unsolved = shuffleCopy(pool.filter(function (t) { return state[t.id] !== "solved"; }));
    var solved = shuffleCopy(pool.filter(function (t) { return state[t.id] === "solved"; }));
    return unsolved.concat(solved).slice(0, count);
  }

  function pickOneFromPool(pool, usedIds, state) {
    var avail = pool.filter(function (t) { return !usedIds[t.id]; });
    if (avail.length === 0) return null;
    var chosen = pickPrioritized(avail, 1, state)[0] || null;
    if (chosen) usedIds[chosen.id] = true;
    return chosen;
  }

  function buildMathanTicket(subjectTasks, state) {
    var used = {};
    var picked = [];
    var targetCount = Math.min(5, subjectTasks.length);

    function take(primaryPool, fallbackPool) {
      var item = pickOneFromPool(primaryPool, used, state);
      if (!item && fallbackPool) {
        item = pickOneFromPool(fallbackPool, used, state);
      }
      if (item) picked.push(item);
    }

    var allProofs = subjectTasks.filter(isProofTask);
    var allProblems = subjectTasks.filter(function (t) { return !isProofTask(t); });

    // Слот 1: большая теорема с доказательством (В.1–34)
    var slot1 = subjectTasks.filter(function (t) {
      return isProofTask(t) && getTaskExamCategory(t).toLowerCase() === "билет теории";
    });
    take(slot1, allProofs);

    // Слот 2: короткое доказательство № 2 (прошлый билет или Кудрявцев-док-во)
    var slot2 = subjectTasks.filter(function (t) {
      return String(t.id || "").indexOf("mathan-past-p2-") === 0;
    });
    var slot2Fallback = allProofs.filter(function (t) {
      var cat = getTaskExamCategory(t).toLowerCase();
      return cat === "прошлый билет" || cat === "кудрявцев";
    });
    take(slot2, slot2Fallback.length ? slot2Fallback : allProofs);

    // Слот 3: предел функции № 3
    var slot3 = subjectTasks.filter(function (t) {
      return String(t.id || "").indexOf("mathan-past-p3-") === 0;
    });
    take(slot3, allProblems);

    // Слот 4: формулировка / определение + область определения (№ 4–5)
    var slot4 = subjectTasks.filter(function (t) {
      return String(t.id || "").indexOf("mathan-past-p45-") === 0;
    });
    take(slot4, allProofs);

    // Слот 5: практика Кудрявцев / КР-2
    var slot5 = allProblems.filter(function (t) {
      var cat = getTaskExamCategory(t).toLowerCase();
      return cat === "кудрявцев" || cat === "контроль-2";
    });
    take(slot5, allProblems);

    while (picked.length < targetCount) {
      var extra = pickOneFromPool(subjectTasks, used, state);
      if (!extra) break;
      picked.push(extra);
    }
    return picked;
  }

  function buildDiscreteTicket(subjectTasks, state) {
    var used = {};
    var picked = [];
    var targetCount = Math.min(5, subjectTasks.length);

    var proofs = subjectTasks.filter(isProofTask);
    var problems = subjectTasks.filter(function (t) { return !isProofTask(t); });

    // Слот 1: теория / доказательство (если есть)
    if (proofs.length > 0) {
      var th = pickOneFromPool(proofs, used, state);
      if (th) picked.push(th);
    }

    // Слоты 2–5: практика строго из разных тематических групп (groupTitle)
    var byGroup = {};
    problems.forEach(function (t) {
      var g = t.groupTitle || "Задачи";
      if (!byGroup[g]) byGroup[g] = [];
      byGroup[g].push(t);
    });
    var groupNames = shuffleCopy(Object.keys(byGroup));
    for (var i = 0; i < groupNames.length && picked.length < targetCount; i++) {
      var item = pickOneFromPool(byGroup[groupNames[i]], used, state);
      if (item) picked.push(item);
    }

    // Fallback: добираем оставшиеся слоты из доступного пула subjectTasks
    while (picked.length < targetCount) {
      var extra = pickOneFromPool(problems, used, state) || pickOneFromPool(subjectTasks, used, state);
      if (!extra) break;
      picked.push(extra);
    }
    return picked;
  }

  function generateRandomTicket(subjectTasks, state, prevIds, subjectId) {
    if (!subjectTasks || subjectTasks.length === 0) return [];

    // Дополнительная страховка: строгий отбор только по активному subjectId
    var scopedTasks = subjectId
      ? subjectTasks.filter(function (t) { return t.subjectId === subjectId; })
      : subjectTasks.slice();
    if (scopedTasks.length === 0) return [];

    var proofs = scopedTasks.filter(isProofTask);
    var problems = scopedTasks.filter(function (t) { return !isProofTask(t); });

    function buildOnce() {
      var picked = [];
      if (subjectId === "mathan") {
        picked = buildMathanTicket(scopedTasks, state);
      } else if (subjectId === "discrete") {
        picked = buildDiscreteTicket(scopedTasks, state);
      } else if (proofs.length > 0 && problems.length > 0) {
        picked = picked.concat(pickPrioritized(proofs, 1, state));
        picked = picked.concat(pickPrioritized(problems, 2, state));
      } else {
        picked = pickPrioritized(scopedTasks, Math.min(3, scopedTasks.length), state);
      }
      return picked.map(function (t) { return t.id; });
    }

    var ids = buildOnce();
    if (prevIds && prevIds.length === ids.length && scopedTasks.length > ids.length) {
      var prevKey = prevIds.slice().sort().join("|");
      for (var attempt = 0; attempt < 5; attempt++) {
        if (ids.slice().sort().join("|") !== prevKey) break;
        ids = buildOnce();
      }
    }
    return ids;
  }

  function getChecklistItems(subjectId) {
    if (subjectId === "mathan") {
      return [
        "Указаны область определения $f$ (например, $f: \\dot{W}(a) \\to \\mathbb{R}$, $f: (a - \\delta_0, a) \\to \\mathbb{R}$) и вложение $\\dot{B}_\\delta(a) \\subseteq \\dot{W}(a)$ внутри $\\exists \\delta > 0$.",
        "Проверены точка выколотости над $\\dot{B}_\\delta(a)$, индекс $\\delta$ (не $\\varepsilon$!), знак $\\subseteq$ (не $\\in$) и непустота пересечения окрестностей.",
        "На $(M_0, +\\infty)$ взято $M = \\max\\{M_0, M_1, M_2\\}$; чётко различены $x \\to +\\infty$ и $x \\to \\infty$.",
        "В пределах с $o(x^m)$ выполнено почленное деление $\\frac{o(x^m)}{x^m} \\to 0$ и явно вынесены ненулевые множители (например, $\\cos x \\to 1$)."
      ];
    }
    if (subjectId === "discrete") {
      return [
        "В уравнениях с множествами проверено условие разрешимости без $X$ (если $AB \\ne \\emptyset$, ответ $0$, а не $2^k$).",
        "В порядке проверены изолированные элементы (одновременно $\\min$ и $\\max$) и отличие минимального от наименьшего.",
        "В коде Прюфера: длина $|P(T)| = n - 2$ (вершин на 2 больше!), $\\max \\deg = \\max(\\text{кратность}) + 1$.",
        "В планарных графах: $n - m + f = 1 + k$ (для $k$ компонент), число внутренних граней равно $f - 1$."
      ];
    }
    return [
      "Проверены все условия теорем, ОДЗ и граничные случаи.",
      "Проверены знаки, кванторы и сделана подстановка/проверка ответа."
    ];
  }

  function matchesSearch(task, query) {
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [
      task.title,
      task.groupTitle,
      task.condition,
      task.source,
      task.answer,
      task.examType,
      Array.isArray(task.tags) ? task.tags.join(" ") : ""
    ].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderPracticeView(container, ctx) {
    // Гарантированно останавливаем прошлый интервал таймера при любом перерендере/смене предмета
    stopActiveTimer();

    var allTasks = Array.isArray(window.PRACTICE_BANK) ? window.PRACTICE_BANK : [];
    var state = loadPracticeState();

    var isGlobalSearch = Boolean(ctx.searchQuery) && ctx.searchScope === "all";
    var activeSubjectId = ctx.activeSubject || "";
    var subjUi = getSubjectUi(activeSubjectId);

    // Строго отбираем задачи только активного предмета (без утечки других предметов)
    var subjectTasks = allTasks.filter(function (task) {
      if (task.category === "seminar" || task.category === "homework") {
        return false;
      }
      return Boolean(activeSubjectId) && task.subjectId === activeSubjectId;
    });

    // Собираем доступные чип-фильтры только по крупным категориям examType (мелкие tags остаются внутри карточек и в поиске)
    var availableCategories = [];
    var categoryCounts = {};
    var categorySeen = {};
    subjectTasks.forEach(function (t) {
      var cat = getTaskExamCategory(t);
      if (!cat) return;
      var low = cat.toLowerCase();
      if (!categorySeen[low]) {
        categorySeen[low] = cat;
        availableCategories.push(cat);
        categoryCounts[low] = 0;
      }
      categoryCounts[low] += 1;
    });

    // Если при смене предмета или изменении банка активной категории нет в текущем предмете — сброс
    if (subjUi.activeTag !== "all" && !categorySeen[subjUi.activeTag.toLowerCase()]) {
      subjUi.activeTag = "all";
    }

    // Проверяем валидность случайного билета строго в пределах subjectTasks
    var subjectById = {};
    subjectTasks.forEach(function (t) { subjectById[t.id] = t; });
    if (Array.isArray(subjUi.ticketIds)) {
      var validTicket = subjUi.ticketIds.filter(function (id) { return Boolean(subjectById[id]); });
      subjUi.ticketIds = validTicket.length > 0 ? validTicket : null;
    }

    var isTicketMode = !isGlobalSearch && Array.isArray(subjUi.ticketIds) && subjUi.ticketIds.length > 0;

    var filtered;
    if (isGlobalSearch) {
      filtered = allTasks.filter(function (task) {
        if (task.category === "seminar" || task.category === "homework") return false;
        return matchesSearch(task, ctx.searchQuery);
      });
    } else if (isTicketMode) {
      filtered = subjUi.ticketIds
        .map(function (id) { return subjectById[id]; })
        .filter(function (t) { return Boolean(t) && matchesSearch(t, ctx.searchQuery); });
    } else {
      filtered = subjectTasks.filter(function (task) {
        if (subjUi.unsolvedOnly && state[task.id] === "solved") return false;
        if (subjUi.activeTag !== "all" && !taskMatchesExamCategory(task, subjUi.activeTag)) return false;
        if (!matchesSearch(task, ctx.searchQuery)) return false;
        return true;
      });
    }

    container.innerHTML = "";

    var header = document.createElement("header");
    header.className = "note-header";
    var subj = ctx.getSubjectById(activeSubjectId);
    header.innerHTML =
      "<h1>Контрольные и экзамены" + (!isGlobalSearch && subj ? " — " + ctx.escapeHtml(subj.name) : "") + "</h1>" +
      "<p class=\"note-summary\">Реальные контрольные работы, задачи из задачников, билеты теории и варианты прошлых лет с 3-ступенчатыми подсказками и полным разбором. Разборы семинаров и домашек находятся в библиотеке во вкладке «Конспекты».</p>";
    container.appendChild(header);

    // Счётчик, чип-фильтры и кнопка «Случайный билет» — строго в рамках активного subjectId
    var progressTextEl = null;
    var progressFillEl = null;

    function updateProgressBar() {
      if (!progressTextEl || !progressFillEl) return;
      var total = subjectTasks.length;
      var solvedCount = subjectTasks.filter(function (t) { return state[t.id] === "solved"; }).length;
      var pct = total > 0 ? Math.round((solvedCount / total) * 100) : 0;
      progressTextEl.innerHTML =
        "<strong>Решено: " + solvedCount + " / " + total + "</strong>" +
        (total > 0 ? " <span class=\"practice-progress-pct\">(" + pct + "%)</span>" : "");
      progressFillEl.style.width = pct + "%";
    }

    if (!isGlobalSearch && subjectTasks.length > 0) {
      var toolbar = document.createElement("section");
      toolbar.className = "practice-toolbar";
      toolbar.setAttribute("aria-label", "Фильтры и генератор билета");

      var topRow = document.createElement("div");
      topRow.className = "practice-toolbar-top";

      var progWrap = document.createElement("div");
      progWrap.className = "practice-progress";
      progressTextEl = document.createElement("div");
      progressTextEl.className = "practice-progress-text";
      var bar = document.createElement("div");
      bar.className = "practice-progress-bar";
      progressFillEl = document.createElement("div");
      progressFillEl.className = "practice-progress-fill";
      bar.appendChild(progressFillEl);
      progWrap.appendChild(progressTextEl);
      progWrap.appendChild(bar);
      updateProgressBar();

      var actions = document.createElement("div");
      actions.className = "practice-actions";

      var ticketBtn = document.createElement("button");
      ticketBtn.type = "button";
      ticketBtn.className = "pill-btn practice-ticket-btn";
      ticketBtn.setAttribute("aria-pressed", String(isTicketMode));
      ticketBtn.textContent = isTicketMode ? "🔄 Другой билет" : "🎲 Случайный билет";
      ticketBtn.title = "Собрать случайный мини-билет по предмету «" + (subj ? subj.name : "") + "» (теория + задачи)";
      ticketBtn.addEventListener("click", function () {
        resetSubjectTimer(subjUi);
        subjUi.ticketIds = generateRandomTicket(subjectTasks, state, subjUi.ticketIds, activeSubjectId);
        renderPracticeView(container, ctx);
        ctx.renderMath(container);
      });
      actions.appendChild(ticketBtn);

      if (isTicketMode) {
        var exitTicketBtn = document.createElement("button");
        exitTicketBtn.type = "button";
        exitTicketBtn.className = "pill-btn";
        exitTicketBtn.textContent = "✕ Все задачи";
        exitTicketBtn.addEventListener("click", function () {
          resetSubjectTimer(subjUi);
          subjUi.ticketIds = null;
          renderPracticeView(container, ctx);
          ctx.renderMath(container);
        });
        actions.appendChild(exitTicketBtn);
      }

      topRow.appendChild(progWrap);
      topRow.appendChild(actions);
      toolbar.appendChild(topRow);

      // Чип-фильтры (строго по задачам текущего subjectId)
      var chipsRow = document.createElement("div");
      chipsRow.className = "practice-chips";
      chipsRow.setAttribute("role", "group");
      chipsRow.setAttribute("aria-label", "Фильтры по типу заданий");

      function makeChip(label, count, isActive, extraClass, onClick) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "practice-chip" + (extraClass ? " " + extraClass : "") + (isActive ? " is-active" : "");
        btn.setAttribute("aria-pressed", String(isActive));
        btn.innerHTML =
          "<span>" + ctx.escapeHtml(label) + "</span>" +
          "<span class=\"practice-chip-count\">" + count + "</span>";
        btn.addEventListener("click", onClick);
        return btn;
      }

      chipsRow.appendChild(
        makeChip("Все", subjectTasks.length, !isTicketMode && subjUi.activeTag === "all" && !subjUi.unsolvedOnly, "", function () {
          resetSubjectTimer(subjUi);
          subjUi.ticketIds = null;
          subjUi.activeTag = "all";
          subjUi.unsolvedOnly = false;
          renderPracticeView(container, ctx);
          ctx.renderMath(container);
        })
      );

      var unsolvedCount = subjectTasks.filter(function (t) { return state[t.id] !== "solved"; }).length;
      chipsRow.appendChild(
        makeChip("Нерешённые", unsolvedCount, !isTicketMode && subjUi.unsolvedOnly, "practice-chip--unsolved", function () {
          resetSubjectTimer(subjUi);
          subjUi.ticketIds = null;
          subjUi.unsolvedOnly = !subjUi.unsolvedOnly;
          renderPracticeView(container, ctx);
          ctx.renderMath(container);
        })
      );

      availableCategories.forEach(function (cat) {
        var low = cat.toLowerCase();
        var active = !isTicketMode && subjUi.activeTag.toLowerCase() === low;
        chipsRow.appendChild(
          makeChip(cat, categoryCounts[low] || 0, active, "", function () {
            resetSubjectTimer(subjUi);
            subjUi.ticketIds = null;
            subjUi.activeTag = active ? "all" : cat;
            renderPracticeView(container, ctx);
            ctx.renderMath(container);
          })
        );
      });

      toolbar.appendChild(chipsRow);
      container.appendChild(toolbar);
    }

    if (isTicketMode) {
      var ticketProofs = filtered.filter(isProofTask).length;
      var ticketProbs = filtered.length - ticketProofs;
      var ticketParts = [];
      if (ticketProofs > 0) ticketParts.push("теория/доказательства: " + ticketProofs);
      if (ticketProbs > 0) ticketParts.push("практика: " + ticketProbs);

      var banner = document.createElement("div");
      banner.className = "practice-ticket-banner";

      var bannerTop = document.createElement("div");
      bannerTop.className = "practice-ticket-top";

      var ticketInfo = document.createElement("div");
      ticketInfo.className = "practice-ticket-info";
      ticketInfo.innerHTML =
        "<strong>🎲 Случайный билет — " + ctx.escapeHtml(subj ? subj.name : "") + "</strong>" +
        "<span class=\"practice-ticket-meta\">" +
        (ticketParts.length ? ticketParts.join(" • ") : "задач: " + filtered.length) +
        " • Решай с чистого листа, не открывая подсказки сразу</span>";

      var timerWrap = document.createElement("div");
      timerWrap.className = "practice-timer";

      var timerReadout = document.createElement("span");
      timerReadout.className = "practice-timer-readout";
      timerReadout.setAttribute("aria-live", "off");

      var timerToggleBtn = document.createElement("button");
      timerToggleBtn.type = "button";
      timerToggleBtn.className = "pill-btn practice-timer-btn";

      var timerResetBtn = document.createElement("button");
      timerResetBtn.type = "button";
      timerResetBtn.className = "pill-btn practice-timer-btn";
      timerResetBtn.textContent = "↺ Сброс";

      function syncTimerUi() {
        var isWarning = subjUi.timerSeconds <= 5 * 60;
        timerReadout.textContent = "⏱ " + formatTimer(subjUi.timerSeconds);
        timerReadout.classList.toggle("is-warning", isWarning);
        if (subjUi.timerSeconds <= 0) {
          timerToggleBtn.textContent = "Время вышло";
          timerToggleBtn.disabled = true;
        } else {
          timerToggleBtn.disabled = false;
          timerToggleBtn.textContent = subjUi.timerRunning ? "⏸ Пауза" : "▶ Старт";
        }
      }

      function startTimerLoop() {
        stopActiveTimer();
        if (subjUi.timerSeconds <= 0) {
          subjUi.timerRunning = false;
          syncTimerUi();
          return;
        }
        subjUi.timerRunning = true;
        syncTimerUi();
        activeTimerInterval = setInterval(function () {
          // Если пользователь ушёл с вкладки «Контрольные» или переключил вид — очищаем интервал
          if (!document.body.contains(timerReadout)) {
            stopActiveTimer();
            subjUi.timerRunning = false;
            return;
          }
          if (subjUi.timerSeconds > 0) {
            subjUi.timerSeconds -= 1;
          }
          if (subjUi.timerSeconds <= 0) {
            subjUi.timerSeconds = 0;
            subjUi.timerRunning = false;
            stopActiveTimer();
          }
          syncTimerUi();
        }, 1000);
      }

      timerToggleBtn.addEventListener("click", function () {
        if (subjUi.timerRunning) {
          stopActiveTimer();
          subjUi.timerRunning = false;
          syncTimerUi();
        } else {
          startTimerLoop();
        }
      });

      timerResetBtn.addEventListener("click", function () {
        resetSubjectTimer(subjUi);
        syncTimerUi();
      });

      syncTimerUi();
      if (subjUi.timerRunning && subjUi.timerSeconds > 0) {
        startTimerLoop();
      }

      timerWrap.appendChild(timerReadout);
      timerWrap.appendChild(timerToggleBtn);
      timerWrap.appendChild(timerResetBtn);

      bannerTop.appendChild(ticketInfo);
      bannerTop.appendChild(timerWrap);
      banner.appendChild(bannerTop);

      var checkItems = getChecklistItems(activeSubjectId);
      if (checkItems.length > 0) {
        var checklist = document.createElement("details");
        checklist.className = "practice-ticket-checklist";
        var summary = document.createElement("summary");
        summary.textContent = "✓ Чек-лист самопроверки перед сдачей бланка";
        checklist.appendChild(summary);
        var ul = document.createElement("ul");
        checkItems.forEach(function (txt) {
          var li = document.createElement("li");
          li.innerHTML = ctx.formatRichText(txt);
          ul.appendChild(li);
        });
        checklist.appendChild(ul);
        banner.appendChild(checklist);
      }

      container.appendChild(banner);
    }

    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.className = "panel-card";
      if (ctx.searchQuery) {
        empty.innerHTML =
          "<h2>По запросу задач не найдено</h2>" +
          "<p>Попробуй изменить поисковый запрос или переключить область поиска.</p>";
      } else if (subjectTasks.length > 0) {
        empty.innerHTML =
          "<h2>По выбранному фильтру задач нет</h2>" +
          "<p>Все задачи в этой категории уже отмечены решёнными или не подходят под фильтр. Нажми «Все», чтобы вернуть полный список.</p>";
      } else {
        empty.innerHTML =
          "<h2>Контрольные по этому предмету ещё не добавлены</h2>" +
          "<p>Для предмета <strong>" + ctx.escapeHtml(subj ? subj.fullName : "") + "</strong> " +
          "контрольные работы, задачи из задачников, билеты теории и экзаменационные варианты появятся здесь после заливки батчей. Семинары и домашки смотри в левой панели «Библиотека».</p>";
      }
      container.appendChild(empty);
      return;
    }

    var groups = {};
    if (isTicketMode) {
      groups["Ваш экзаменационный билет"] = filtered;
    } else {
      filtered.forEach(function (t) {
        var g = t.groupTitle || "Задачи";
        if (!groups[g]) groups[g] = [];
        groups[g].push(t);
      });
    }

    Object.keys(groups).forEach(function (groupTitle) {
      var sec = document.createElement("section");
      var h2 = document.createElement("h2");
      h2.innerHTML = ctx.formatTitleHtml ? ctx.formatTitleHtml(groupTitle) : ctx.escapeHtml(groupTitle);
      sec.appendChild(h2);

      groups[groupTitle].forEach(function (task) {
        var proofMode = isProofTask(task);
        var card = document.createElement("article");
        card.className = "study-card";
        card.setAttribute("data-kind", proofMode ? "proof" : "algorithm");

        var head = document.createElement("div");
        head.className = "card-head";

        var titleWrap = document.createElement("div");
        titleWrap.className = "card-title-wrap";

        var tag = document.createElement("span");
        tag.className = "kind-tag";
        var tagPrefix = task.examType || (proofMode ? "Билет теории" : "Задача");
        tag.textContent = (proofMode ? "🧩 " : "⚙️ ") + tagPrefix + (task.difficulty ? " • " + task.difficulty : "");
        titleWrap.appendChild(tag);

        var h3 = document.createElement("h3");
        h3.className = "card-title";
        h3.innerHTML = ctx.formatTitleHtml ? ctx.formatTitleHtml(task.title) : ctx.escapeHtml(task.title);
        titleWrap.appendChild(h3);

        var doneBtn = document.createElement("button");
        doneBtn.type = "button";
        doneBtn.className = "pill-btn";
        var isSolved = state[task.id] === "solved";
        doneBtn.setAttribute("aria-pressed", String(isSolved));
        doneBtn.textContent = isSolved ? "✓ Решено" : (proofMode ? "Отметить выученным" : "Отметить решённой");
        doneBtn.addEventListener("click", function () {
          var next = doneBtn.getAttribute("aria-pressed") !== "true";
          state[task.id] = next ? "solved" : "";
          savePracticeState(state);
          doneBtn.setAttribute("aria-pressed", String(next));
          doneBtn.textContent = next ? "✓ Решено" : (proofMode ? "Отметить выученным" : "Отметить решённой");
          updateProgressBar();
          if (!isGlobalSearch && !isTicketMode && subjUi.unsolvedOnly && next) {
            renderPracticeView(container, ctx);
            ctx.renderMath(container);
          }
        });

        head.appendChild(titleWrap);
        head.appendChild(doneBtn);
        card.appendChild(head);

        var taskTags = getTaskTags(task);
        if (task.source || taskTags.length > 0) {
          var metaBadges = document.createElement("div");
          metaBadges.className = "source-badges";
          var badgesHtml = "";
          if (task.source) {
            badgesHtml += "<span class=\"source-badge\">Источник: " + ctx.escapeHtml(task.source) + "</span>";
          }
          taskTags.forEach(function (tg) {
            if (task.examType && tg.toLowerCase() === String(task.examType).toLowerCase()) return;
            badgesHtml += "<span class=\"source-badge practice-tag-badge\">#" + ctx.escapeHtml(tg) + "</span>";
          });
          if (badgesHtml) {
            metaBadges.innerHTML = badgesHtml;
            card.appendChild(metaBadges);
          }
        }

        var cond = document.createElement("div");
        cond.className = "card-layer layer-formal";
        cond.innerHTML =
          "<div class=\"layer-label\">" + (proofMode ? "Формулировка теоремы / вопроса" : "Условие") + "</div>" +
          "<div>" + ctx.formatRichText(task.condition || "") + "</div>";
        card.appendChild(cond);

        var hintBar = document.createElement("div");
        hintBar.className = "practice-hints";

        var stageOut = document.createElement("div");
        var b1 = document.createElement("button");
        var b2 = document.createElement("button");
        var b3 = document.createElement("button");
        b1.type = b2.type = b3.type = "button";
        b1.className = b2.className = b3.className = "step-btn";
        b1.textContent = proofMode ? "1. Идея доказательства" : "Подсказка 1 (с чего начать)";
        b2.textContent = proofMode ? "2. Ключевые леммы / схема" : "Подсказка 2 (формула / метод)";
        b3.textContent = proofMode ? "3. Полное доказательство шаг за шагом" : "Полное пошаговое решение";

        if (!task.hint1) b1.disabled = true;
        if (!task.hint2) b2.disabled = true;

        var unlocked = 0;
        function renderStages() {
          stageOut.innerHTML = "";
          if (unlocked >= 1 && task.hint1) {
            var h1 = document.createElement("div");
            h1.className = "hint-box";
            h1.innerHTML =
              "<strong>" + (proofMode ? "Идея доказательства:" : "Подсказка 1:") + "</strong> " +
              ctx.formatRichText(task.hint1);
            stageOut.appendChild(h1);
          }
          if (unlocked >= 2 && task.hint2) {
            var h2box = document.createElement("div");
            h2box.className = "hint-box";
            h2box.innerHTML =
              "<strong>" + (proofMode ? "Ключевые леммы и схема:" : "Подсказка 2:") + "</strong> " +
              ctx.formatRichText(task.hint2);
            stageOut.appendChild(h2box);
          }
          if (unlocked >= 3) {
            var sol = document.createElement("div");
            sol.className = "card-layer layer-example";
            var stepsHtml = (task.steps || []).map(function (st, i) {
              return (
                "<div class=\"step-item\">" +
                "<div class=\"step-action\">Шаг " + (i + 1) + ". " + ctx.formatRichText(st.action) + "</div>" +
                "<div class=\"step-why\">Почему: " + ctx.formatRichText(st.why) + "</div>" +
                "</div>"
              );
            }).join("");
            sol.innerHTML =
              "<div class=\"layer-label\">" + (proofMode ? "Полное доказательство" : "Полное решение") + "</div>" +
              "<div class=\"steps-list\">" + stepsHtml + "</div>" +
              (task.answer
                ? "<p class=\"task-answer\"><strong>" + (proofMode ? "Итог / вывод:" : "Ответ:") + "</strong> " + ctx.formatRichText(task.answer) + "</p>"
                : "");
            stageOut.appendChild(sol);
          }
          ctx.renderMath(stageOut);
        }

        b1.addEventListener("click", function () { unlocked = Math.max(unlocked, 1); renderStages(); });
        b2.addEventListener("click", function () { unlocked = Math.max(unlocked, 2); renderStages(); });
        b3.addEventListener("click", function () { unlocked = 3; renderStages(); });

        hintBar.appendChild(b1);
        hintBar.appendChild(b2);
        hintBar.appendChild(b3);
        card.appendChild(hintBar);
        card.appendChild(stageOut);

        sec.appendChild(card);
      });

      container.appendChild(sec);
    });
  }

  window.STUDY_PRACTICE = {
    renderPracticeView: renderPracticeView
  };
})();
