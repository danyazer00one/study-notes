(function () {
  "use strict";

  var PRACTICE_STORAGE_KEY = "studyHub.practice.v1";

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

  function renderPracticeView(container, ctx) {
    var allTasks = Array.isArray(window.PRACTICE_BANK) ? window.PRACTICE_BANK : [];
    var state = loadPracticeState();

    var isGlobalSearch = Boolean(ctx.searchQuery) && ctx.searchScope === "all";

    var filtered = allTasks.filter(function (task) {
      if (task.category === "seminar" || task.category === "homework") {
        return false;
      }
      if (!isGlobalSearch && ctx.activeSubject && task.subjectId !== ctx.activeSubject) {
        return false;
      }
      if (ctx.searchQuery) {
        var q = ctx.searchQuery.toLowerCase();
        var hay = [task.title, task.groupTitle, task.condition, task.source, task.answer, task.examType]
          .join(" ")
          .toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    container.innerHTML = "";

    var header = document.createElement("header");
    header.className = "note-header";
    var subj = ctx.getSubjectById(ctx.activeSubject);
    header.innerHTML =
      "<h1>Контрольные и экзамены" + (!isGlobalSearch && subj ? " — " + ctx.escapeHtml(subj.name) : "") + "</h1>" +
      "<p class=\"note-summary\">Реальные контрольные работы, рубежки и экзаменационные варианты с 3-ступенчатыми подсказками и полным разбором. Разборы семинаров и домашек находятся в библиотеке во вкладке «Конспекты».</p>";
    container.appendChild(header);

    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.className = "panel-card";
      if (ctx.searchQuery) {
        empty.innerHTML =
          "<h2>По запросу задач не найдено</h2>" +
          "<p>Попробуй изменить поисковый запрос или переключить область поиска.</p>";
      } else {
        empty.innerHTML =
          "<h2>Контрольные по этому предмету ещё не добавлены</h2>" +
          "<p>Для предмета <strong>" + ctx.escapeHtml(subj ? subj.fullName : "") + "</strong> " +
          "контрольные работы, рубежки и экзаменационные варианты появятся здесь, когда мы их разберём. Семинары и домашки смотри в левой панели «Библиотека».</p>";
      }
      container.appendChild(empty);
      return;
    }

    var groups = {};
    filtered.forEach(function (t) {
      var g = t.groupTitle || "Задачи";
      if (!groups[g]) groups[g] = [];
      groups[g].push(t);
    });

    Object.keys(groups).forEach(function (groupTitle) {
      var sec = document.createElement("section");
      var h2 = document.createElement("h2");
      h2.innerHTML = ctx.formatTitleHtml ? ctx.formatTitleHtml(groupTitle) : ctx.escapeHtml(groupTitle);
      sec.appendChild(h2);

      groups[groupTitle].forEach(function (task) {
        var card = document.createElement("article");
        card.className = "study-card";
        card.setAttribute("data-kind", "algorithm");

        var head = document.createElement("div");
        head.className = "card-head";

        var titleWrap = document.createElement("div");
        titleWrap.className = "card-title-wrap";

        var tag = document.createElement("span");
        tag.className = "kind-tag";
        var tagPrefix = task.examType || "Задача";
        tag.textContent = tagPrefix + (task.difficulty ? " • " + task.difficulty : "");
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
        doneBtn.textContent = isSolved ? "✓ Решено" : "Отметить решённой";
        doneBtn.addEventListener("click", function () {
          var next = doneBtn.getAttribute("aria-pressed") !== "true";
          state[task.id] = next ? "solved" : "";
          savePracticeState(state);
          doneBtn.setAttribute("aria-pressed", String(next));
          doneBtn.textContent = next ? "✓ Решено" : "Отметить решённой";
        });

        head.appendChild(titleWrap);
        head.appendChild(doneBtn);
        card.appendChild(head);

        if (task.source) {
          var src = document.createElement("div");
          src.className = "source-badges";
          src.innerHTML = "<span class=\"source-badge\">Источник: " + ctx.escapeHtml(task.source) + "</span>";
          card.appendChild(src);
        }

        var cond = document.createElement("div");
        cond.className = "card-layer layer-formal";
        cond.innerHTML = "<div class=\"layer-label\">Условие</div><div>" + ctx.formatRichText(task.condition || "") + "</div>";
        card.appendChild(cond);

        var hintBar = document.createElement("div");
        hintBar.className = "practice-hints";

        var stageOut = document.createElement("div");
        var b1 = document.createElement("button");
        var b2 = document.createElement("button");
        var b3 = document.createElement("button");
        b1.type = b2.type = b3.type = "button";
        b1.className = b2.className = b3.className = "step-btn";
        b1.textContent = "Подсказка 1 (с чего начать)";
        b2.textContent = "Подсказка 2 (формула / метод)";
        b3.textContent = "Полное пошаговое решение";

        var unlocked = 0;
        function renderStages() {
          stageOut.innerHTML = "";
          if (unlocked >= 1 && task.hint1) {
            var h1 = document.createElement("div");
            h1.className = "hint-box";
            h1.innerHTML = "<strong>Подсказка 1:</strong> " + ctx.formatRichText(task.hint1);
            stageOut.appendChild(h1);
          }
          if (unlocked >= 2 && task.hint2) {
            var h2box = document.createElement("div");
            h2box.className = "hint-box";
            h2box.innerHTML = "<strong>Подсказка 2:</strong> " + ctx.formatRichText(task.hint2);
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
              "<div class=\"layer-label\">Полное решение</div>" +
              "<div class=\"steps-list\">" + stepsHtml + "</div>" +
              (task.answer ? "<p><strong>Ответ:</strong> " + ctx.formatRichText(task.answer) + "</p>" : "");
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
