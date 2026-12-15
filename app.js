(function () {
  "use strict";

  var MASTERY_KEY = "studyHub.mastery.v1";
  var UI_KEY = "studyHub.ui.v1";

  var KIND_META = {
    definition: { label: "Определение / База", icon: "📘" },
    theorem: { label: "Теорема / Закон", icon: "📐" },
    intuition: { label: "Как это работает", icon: "💡" },
    trap: { label: "Ловушка на экзамене", icon: "⚠️" },
    algorithm: { label: "Алгоритм решения", icon: "⚙️" },
    proof: { label: "Доказательство", icon: "🧩" },
    task: { label: "Задача", icon: "📝" }
  };

  var CATEGORY_META = [
    { id: "lecture", label: "Лекции", icon: "📘", badge: "Лекция" },
    { id: "seminar", label: "Семинары", icon: "✏️", badge: "Семинар" },
    { id: "homework", label: "Домашки (ДЗ)", icon: "🏠", badge: "Домашка (ДЗ)" }
  ];

  function getNoteCategory(note) {
    if (note && (note.category === "lecture" || note.category === "seminar" || note.category === "homework")) {
      return note.category;
    }
    return "lecture";
  }

  function getCategoryInfo(catId) {
    return CATEGORY_META.find(function (c) { return c.id === catId; }) || CATEGORY_META[0];
  }

  function loadJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    } catch (_) {}
  }

  var subjects = Array.isArray(window.STUDY_SUBJECTS) ? window.STUDY_SUBJECTS : [];
  var notes = Array.isArray(window.STUDY_NOTES) ? window.STUDY_NOTES : [];
  var glossary = Array.isArray(window.STUDY_GLOSSARY) ? window.STUDY_GLOSSARY : [];

  var glossaryById = {};
  var glossaryMatchers = [];
  glossary.forEach(function (g) {
    glossaryById[g.id] = g;
    var forms = [g.term].concat(g.aliases || []);
    forms.forEach(function (f) {
      if (f && f.trim().length >= 3) {
        glossaryMatchers.push({ phrase: f.trim(), id: g.id });
      }
    });
  });
  glossaryMatchers.sort(function (a, b) {
    return b.phrase.length - a.phrase.length;
  });

  var glossaryRegex = null;
  var phraseToId = {};
  if (glossaryMatchers.length > 0) {
    glossaryMatchers.forEach(function (m) {
      phraseToId[m.phrase.toLowerCase()] = m.id;
    });
    var pattern = glossaryMatchers.map(function (m) { return escapeRegExp(m.phrase); }).join("|");
    glossaryRegex = new RegExp("(^|[^A-Za-zА-Яа-яЁё0-9_])(" + pattern + ")(?![A-Za-zА-Яа-яЁё0-9_])", "gi");
  }

  // Подсветка терминов только в обычном тексте, не трогая LaTeX ($...$, $$...$$), <code>...</code> и HTML-теги
  function linkGlossaryTerms(htmlStr) {
    if (!glossaryRegex || !htmlStr) return String(htmlStr || "");
    var tokens = String(htmlStr).split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|<code\b[^>]*>[\s\S]*?<\/code>|<[^>]+>)/gi);
    var usedOnSegment = 0;

    return tokens.map(function (tok) {
      if (!tok) return "";
      if (tok.startsWith("$") || tok.startsWith("\\(") || tok.startsWith("\\[") || tok.startsWith("<")) {
        return tok;
      }
      return tok.replace(glossaryRegex, function (full, prefix, matched) {
        if (usedOnSegment > 12) return full;
        var tid = phraseToId[matched.toLowerCase()];
        if (!tid) return full;
        usedOnSegment += 1;
        return (
          prefix +
          "<button type=\"button\" class=\"glossary-term\" data-term-id=\"" +
          escapeHtml(tid) +
          "\">" +
          matched +
          "</button>"
        );
      });
    }).join("");
  }

  // Безопасный парсер инлайн-Markdown (**жирный**, *курсив*, `код`), сохраняющий формулы KaTeX
  function stashMathAndCode(raw) {
    var stash = [];
    var protectedText = String(raw || "").replace(
      /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|`[^`\n]+`)/g,
      function (match) {
        var idx = stash.length;
        if (match.charAt(0) === "`") {
          stash.push("<code>" + escapeHtml(match.slice(1, -1)) + "</code>");
        } else {
          stash.push(match);
        }
        return "\u0000STASH" + idx + "\u0000";
      }
    );
    return { text: protectedText, stash: stash };
  }

  function restoreStash(text, stash) {
    return text.replace(/\u0000STASH(\d+)\u0000/g, function (_, idx) {
      return stash[Number(idx)] || "";
    });
  }

  function formatInlineMarkdown(escapedLine) {
    return escapedLine
      .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, "$1<em>$2</em>");
  }

  // Форматирование заголовков и TOC (с поддержкой $...$, `code`, **bold**, без кнопок внутри ссылок/заголовков)
  function formatTitleHtml(text) {
    var s = stashMathAndCode(text);
    var out = formatInlineMarkdown(escapeHtml(s.text));
    return restoreStash(out, s.stash);
  }

  // Полное форматирование текста карточек: списки (- и 1.), **жирный**, *курсив*, `код`, KaTeX и термины глоссария
  function renderMarkdownBlocks(rawText) {
    var s = stashMathAndCode(rawText);
    var lines = s.text.split(/\r?\n/);
    var htmlParts = [];
    var paraLines = [];
    var listType = null; // "ul" | "ol"
    var listItems = [];

    function flushPara() {
      if (paraLines.length > 0) {
        htmlParts.push("<p class=\"md-p\">" + paraLines.join("<br>") + "</p>");
        paraLines = [];
      }
    }

    function flushList() {
      if (!listType || listItems.length === 0) return;
      var itemsHtml = listItems.map(function (it) {
        var valAttr = listType === "ol" && it.num ? " value=\"" + it.num + "\"" : "";
        var subHtml = it.sub && it.sub.length
          ? "<ul class=\"md-sublist\">" + it.sub.map(function (sb) { return "<li>" + sb + "</li>"; }).join("") + "</ul>"
          : "";
        return "<li" + valAttr + ">" + it.html + subHtml + "</li>";
      }).join("");
      htmlParts.push("<" + listType + " class=\"md-list\">" + itemsHtml + "</" + listType + ">");
      listType = null;
      listItems = [];
    }

    lines.forEach(function (line) {
      var trimmed = line.trim();
      if (!trimmed) {
        flushPara();
        flushList();
        return;
      }

      var subBullet = listType === "ol" && listItems.length > 0 && /^\s{2,}-\s+(.*)$/.exec(line);
      if (subBullet) {
        listItems[listItems.length - 1].sub.push(formatInlineMarkdown(escapeHtml(subBullet[1])));
        return;
      }

      var ulMatch = /^\s*-\s+(.*)$/.exec(line);
      if (ulMatch) {
        flushPara();
        if (listType && listType !== "ul") flushList();
        listType = "ul";
        listItems.push({ html: formatInlineMarkdown(escapeHtml(ulMatch[1])), sub: [] });
        return;
      }

      var olMatch = /^\s*(\d+)\.\s+(.*)$/.exec(line);
      if (olMatch) {
        flushPara();
        if (listType && listType !== "ol") flushList();
        listType = "ol";
        listItems.push({
          num: olMatch[1],
          html: formatInlineMarkdown(escapeHtml(olMatch[2])),
          sub: []
        });
        return;
      }

      flushList();
      paraLines.push(formatInlineMarkdown(escapeHtml(line)));
    });

    flushPara();
    flushList();

    return restoreStash(htmlParts.join(""), s.stash);
  }

  function formatRichText(text) {
    return linkGlossaryTerms(renderMarkdownBlocks(text));
  }

  var uiState = Object.assign(
    {
      mode: "notes",
      activeSubject: subjects[0] ? subjects[0].id : "",
      activeNoteId: "",
      searchQuery: "",
      searchScope: "all",
      filterWeakOnly: false,
      cheatMode: false,
      viewMode: "auto",
      leftOpen: true,
      rightOpen: true
    },
    loadJson(UI_KEY, {})
  );

  var mastery = loadJson(MASTERY_KEY, {});

  function persistUi() {
    saveJson(UI_KEY, uiState);
  }

  function getSubjectById(id) {
    return subjects.find(function (s) { return s.id === id; }) || null;
  }

  if (uiState.mode !== "notes" && uiState.mode !== "reference" && uiState.mode !== "practice") {
    uiState.mode = "notes";
  }

  if (!getSubjectById(uiState.activeSubject)) {
    uiState.activeSubject = subjects[0] ? subjects[0].id : "";
    uiState.activeNoteId = "";
  }

  function getNotesForSubject(subjectId) {
    return notes.filter(function (n) { return n.subjectId === subjectId; });
  }

  function getActiveNote() {
    if (uiState.activeNoteId) {
      var found = notes.find(function (n) {
        return n.id === uiState.activeNoteId && n.subjectId === uiState.activeSubject;
      });
      if (found) return found;
    }
    var subjNotes = getNotesForSubject(uiState.activeSubject);
    return subjNotes[0] || null;
  }

  // Элементы DOM
  var workspaceEl = document.getElementById("workspace");
  var subjectBarEl = document.getElementById("subject-bar");
  var libraryContentEl = document.getElementById("library-content");
  var tocContentEl = document.getElementById("toc-content");
  var viewRootEl = document.getElementById("view-root");
  var contentToolbarEl = document.getElementById("content-toolbar");
  var masteryStatsEl = document.getElementById("mastery-stats");
  var searchInputEl = document.getElementById("search-input");
  var searchScopeEl = document.getElementById("search-scope");
  var clearSearchBtn = document.getElementById("btn-clear-search");
  var cheatBtn = document.getElementById("btn-cheat-mode");
  var filterWeakBtn = document.getElementById("btn-filter-weak");
  var libPanelEl = document.getElementById("library-panel");
  var tocPanelEl = document.getElementById("toc-panel");
  var toggleLibBtn = document.getElementById("btn-toggle-library");
  var toggleTocBtn = document.getElementById("btn-toggle-toc");

  // Popover глоссария
  var popoverEl = document.getElementById("glossary-popover");
  var gpTitle = document.getElementById("gp-title");
  var gpDef = document.getElementById("gp-def");
  var gpFormula = document.getElementById("gp-formula");
  var gpMeta = document.getElementById("gp-meta");
  var gpClose = document.getElementById("gp-close");
  var supportsNativePopover = Object.hasOwn(HTMLElement.prototype, "popover");

  function hideGlossaryPopover() {
    if (!popoverEl) return;
    if (supportsNativePopover && popoverEl.matches(":popover-open")) {
      popoverEl.hidePopover();
    } else {
      popoverEl.classList.remove(":popover-open");
      popoverEl.hidden = true;
    }
  }

  function showGlossaryPopover(termId, anchorEl) {
    var entry = glossaryById[termId];
    if (!entry || !popoverEl) return;

    gpTitle.textContent = entry.term;
    gpDef.innerHTML = entry.definition;
    if (entry.formula) {
      gpFormula.hidden = false;
      gpFormula.innerHTML = entry.formula;
    } else {
      gpFormula.hidden = true;
      gpFormula.innerHTML = "";
    }
    var subj = getSubjectById(entry.subjectId);
    gpMeta.textContent = subj ? "Предмет: " + subj.name : "";

    if (supportsNativePopover) {
      if (!popoverEl.matches(":popover-open")) {
        popoverEl.showPopover();
      }
    } else {
      popoverEl.hidden = false;
      popoverEl.classList.add(":popover-open");
    }

    var rect = anchorEl.getBoundingClientRect();
    var popRect = popoverEl.getBoundingClientRect();
    var left = Math.min(Math.max(12, rect.left), window.innerWidth - popRect.width - 12);
    var top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popRect.height - 8);
    }
    popoverEl.style.left = left + "px";
    popoverEl.style.top = top + "px";
    renderMath(popoverEl);
  }

  if (gpClose) {
    gpClose.addEventListener("click", hideGlossaryPopover);
  }

  document.addEventListener("click", function (e) {
    var termBtn = e.target.closest(".glossary-term");
    if (termBtn) {
      e.preventDefault();
      showGlossaryPopover(termBtn.getAttribute("data-term-id"), termBtn);
      return;
    }
    if (!supportsNativePopover && popoverEl && popoverEl.classList.contains(":popover-open")) {
      if (!e.target.closest("#glossary-popover")) {
        hideGlossaryPopover();
      }
    }
  });

  function applyLayoutFlags() {
    var isNotesMode = uiState.mode === "notes";
    var showLeft = isNotesMode && Boolean(uiState.leftOpen);
    var showRight = isNotesMode && Boolean(uiState.rightOpen);

    document.documentElement.setAttribute("data-view-mode", uiState.viewMode);
    document.documentElement.setAttribute("data-mode", uiState.mode);
    document.body.classList.toggle("cheat-mode", Boolean(uiState.cheatMode));
    cheatBtn.setAttribute("aria-pressed", String(Boolean(uiState.cheatMode)));
    filterWeakBtn.setAttribute("aria-pressed", String(Boolean(uiState.filterWeakOnly)));

    libPanelEl.hidden = !showLeft;
    tocPanelEl.hidden = !showRight;
    libPanelEl.classList.toggle("is-collapsed", !showLeft);
    tocPanelEl.classList.toggle("is-collapsed", !showRight);
    workspaceEl.classList.toggle("is-left-collapsed", !showLeft);
    workspaceEl.classList.toggle("is-right-collapsed", !showRight);
    workspaceEl.classList.toggle("workspace--single", !isNotesMode);

    toggleLibBtn.hidden = !isNotesMode;
    toggleLibBtn.disabled = !isNotesMode;
    toggleLibBtn.setAttribute("aria-expanded", String(showLeft));

    toggleTocBtn.hidden = !isNotesMode;
    toggleTocBtn.disabled = !isNotesMode;
    toggleTocBtn.setAttribute("aria-expanded", String(showRight));

    if (contentToolbarEl) {
      contentToolbarEl.hidden = !isNotesMode;
    }

    document.querySelectorAll(".seg-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-view") === uiState.viewMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      var active = btn.getAttribute("data-mode") === uiState.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderSubjectsBar() {
    subjectBarEl.innerHTML = "";
    subjects.forEach(function (subj) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "subject-pill" + (subj.id === uiState.activeSubject ? " is-active" : "");
      var readyCount = getNotesForSubject(subj.id).length;
      btn.innerHTML =
        "<span>" + escapeHtml(subj.name) + "</span>" +
        "<span class=\"subject-count\">" + readyCount + "</span>";
      btn.addEventListener("click", function () {
        uiState.activeSubject = subj.id;
        var subjNotes = getNotesForSubject(subj.id);
        uiState.activeNoteId = subjNotes[0] ? subjNotes[0].id : "";
        persistUi();
        renderAll();
      });
      subjectBarEl.appendChild(btn);
    });
  }

  function renderLibrarySidebar() {
    libraryContentEl.innerHTML = "";

    var subjNotes = getNotesForSubject(uiState.activeSubject);
    if (subjNotes.length === 0) {
      var p = document.createElement("p");
      p.className = "lib-item-sub lib-empty-msg";
      p.textContent = "Пока нет материалов для этого предмета.";
      libraryContentEl.appendChild(p);
      return;
    }

    var activeNote = getActiveNote();
    CATEGORY_META.forEach(function (cat) {
      var groupNotes = subjNotes.filter(function (n) {
        return getNoteCategory(n) === cat.id;
      });
      if (groupNotes.length === 0) return;

      var lbl = document.createElement("div");
      lbl.className = "lib-section-label";
      lbl.innerHTML =
        "<span aria-hidden=\"true\">" + cat.icon + "</span> " +
        "<span>" + escapeHtml(cat.label) + "</span>" +
        "<span class=\"lib-section-count\">" + groupNotes.length + "</span>";
      libraryContentEl.appendChild(lbl);

      groupNotes.forEach(function (n) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lib-item" + (activeNote && activeNote.id === n.id ? " is-active" : "");
        var count = n.cards ? n.cards.length : 0;
        var isTaskNote = cat.id !== "lecture" || (count > 0 && n.cards.every(function (c) { return c.kind === "task"; }));
        btn.innerHTML =
          "<span>" + formatTitleHtml(n.title) + "</span>" +
          "<span class=\"lib-item-sub\">" + (isTaskNote ? "Задач: " : "Карточек: ") + count + "</span>";
        btn.addEventListener("click", function () {
          uiState.mode = "notes";
          uiState.activeNoteId = n.id;
          persistUi();
          renderAll();
        });
        libraryContentEl.appendChild(btn);
      });
    });

    renderMath(libraryContentEl);
  }

  function updateMasteryStats(cards) {
    var counts = { red: 0, yellow: 0, green: 0, unmarked: 0 };
    (cards || []).forEach(function (c) {
      var lv = mastery[c.id];
      if (lv === "red" || lv === "yellow" || lv === "green") counts[lv] += 1;
      else counts.unmarked += 1;
    });
    masteryStatsEl.innerHTML =
      "<span class=\"stat-chip\">🔴 Не понял: <strong>" + counts.red + "</strong></span>" +
      "<span class=\"stat-chip\">🟡 Путаюсь: <strong>" + counts.yellow + "</strong></span>" +
      "<span class=\"stat-chip\">🟢 Уверенно: <strong>" + counts.green + "</strong></span>" +
      "<span class=\"stat-chip\">⚪ Без отметки: <strong>" + counts.unmarked + "</strong></span>";
  }

  function renderToc(cards) {
    tocContentEl.innerHTML = "";
    if (!cards || cards.length === 0) {
      tocContentEl.innerHTML = "<p class=\"lib-item-sub\">Открой конспект, чтобы видеть список карточек.</p>";
      return;
    }
    var ul = document.createElement("ul");
    ul.className = "toc-list";
    cards.forEach(function (c, idx) {
      var li = document.createElement("li");
      var lv = mastery[c.id] || "";
      var dotCls = lv ? " toc-dot--" + lv : "";
      li.innerHTML =
        "<a class=\"toc-link\" href=\"#" + escapeHtml(c.id) + "\">" +
        "<span class=\"toc-dot" + dotCls + "\" aria-hidden=\"true\"></span>" +
        "<span>" + (idx + 1) + ". " + formatTitleHtml(c.title) + "</span>" +
        "</a>";
      ul.appendChild(li);
    });
    tocContentEl.appendChild(ul);
    renderMath(tocContentEl);
  }

  function buildStepsBlock(steps, labelText, startCollapsed, options) {
    var opts = options || {};
    var wrap = document.createElement("div");
    var revealed = opts.revealAll ? steps.length : 0;
    var skeletonOnly = false;

    var controls = document.createElement("div");
    controls.className = "steps-controls";
    var btnNext = document.createElement("button");
    btnNext.type = "button";
    btnNext.className = "step-btn";
    var btnAll = document.createElement("button");
    btnAll.type = "button";
    btnAll.className = "step-btn";
    var btnReset = document.createElement("button");
    btnReset.type = "button";
    btnReset.className = "step-btn";
    btnReset.textContent = "Скрыть шаги";

    controls.appendChild(btnNext);
    controls.appendChild(btnAll);
    controls.appendChild(btnReset);

    var btnSkeleton = null;
    if (opts.allowSkeletonToggle) {
      btnSkeleton = document.createElement("button");
      btnSkeleton.type = "button";
      btnSkeleton.className = "step-btn step-btn--skeleton";
      btnSkeleton.setAttribute("aria-pressed", "false");
      btnSkeleton.title = "Скрыть пояснения «Почему», чтобы видеть чистый скелет доказательства (клик по шагу откроет его обоснование)";
      btnSkeleton.textContent = "Скрыть «Почему»";
      controls.appendChild(btnSkeleton);
    }

    var list = document.createElement("div");
    list.className = "steps-list";

    var itemEls = steps.map(function (st, idx) {
      var item = document.createElement("div");
      item.className = "step-item";
      item.innerHTML =
        "<div class=\"step-action\">Шаг " + (idx + 1) + ". " + formatRichText(st.action) + "</div>" +
        "<div class=\"step-why\"><strong>Почему:</strong> " + formatRichText(st.why) + "</div>";
      if (opts.allowSkeletonToggle) {
        item.addEventListener("click", function (e) {
          if (!skeletonOnly) return;
          if (e.target.closest("button, a")) return;
          if (window.getSelection && window.getSelection().toString()) return;
          item.classList.toggle("is-why-open");
        });
      }
      list.appendChild(item);
      return item;
    });

    function sync() {
      itemEls.forEach(function (el, idx) {
        el.hidden = idx >= revealed;
      });
      if (revealed >= steps.length) {
        btnNext.textContent = "Все шаги открыты (" + steps.length + "/" + steps.length + ")";
        btnNext.disabled = true;
      } else {
        btnNext.textContent = "Показать шаг " + (revealed + 1) + " из " + steps.length;
        btnNext.disabled = false;
      }
      btnAll.textContent = "Показать все шаги";
      btnAll.disabled = revealed >= steps.length;
      btnReset.disabled = revealed === 0;
      if (btnSkeleton) {
        list.classList.toggle("is-skeleton", skeletonOnly);
        btnSkeleton.setAttribute("aria-pressed", String(skeletonOnly));
        btnSkeleton.textContent = skeletonOnly ? "Показать «Почему»" : "Скрыть «Почему»";
      }
    }

    btnNext.addEventListener("click", function () {
      if (revealed < steps.length) revealed += 1;
      sync();
    });
    btnAll.addEventListener("click", function () {
      revealed = steps.length;
      sync();
    });
    btnReset.addEventListener("click", function () {
      revealed = 0;
      itemEls.forEach(function (el) { el.classList.remove("is-why-open"); });
      sync();
    });
    if (btnSkeleton) {
      btnSkeleton.addEventListener("click", function () {
        skeletonOnly = !skeletonOnly;
        if (!skeletonOnly) {
          itemEls.forEach(function (el) { el.classList.remove("is-why-open"); });
        } else if (revealed === 0) {
          revealed = steps.length;
        }
        sync();
      });
    }

    sync();

    var ideaBox = null;
    if (opts.proofIdea) {
      ideaBox = document.createElement("div");
      ideaBox.className = "proof-idea-box";
      ideaBox.innerHTML =
        "<span class=\"proof-idea-label\">💡 Идея доказательства:</span> " +
        formatRichText(opts.proofIdea);
    }

    if (startCollapsed) {
      var det = document.createElement("details");
      det.className = "spoiler";
      var sum = document.createElement("summary");
      sum.textContent = labelText;
      var body = document.createElement("div");
      body.className = "spoiler-body";
      if (ideaBox) body.appendChild(ideaBox);
      body.appendChild(controls);
      body.appendChild(list);
      det.appendChild(sum);
      det.appendChild(body);
      wrap.appendChild(det);
    } else {
      if (ideaBox) wrap.appendChild(ideaBox);
      if (!opts.revealAll) wrap.appendChild(controls);
      wrap.appendChild(list);
    }
    return wrap;
  }

  function renderStudyCard(card, note) {
    var art = document.createElement("article");
    art.className = "study-card";
    art.id = card.id;
    art.setAttribute("data-kind", card.kind || "definition");

    var meta = KIND_META[card.kind] || KIND_META.definition;

    var head = document.createElement("div");
    head.className = "card-head";

    var titleWrap = document.createElement("div");
    titleWrap.className = "card-title-wrap";
    var tagLabel = meta.label + (card.difficulty ? " • " + card.difficulty : "");
    var examBadgeHtml = card.examRef
      ? "<span class=\"exam-ref-badge\"><span aria-hidden=\"true\">🎯</span><span>" + formatTitleHtml(card.examRef) + "</span></span>"
      : "";
    titleWrap.innerHTML =
      "<div class=\"card-badges\">" +
      "<span class=\"kind-tag\"><span aria-hidden=\"true\">" + meta.icon + "</span><span>" + escapeHtml(tagLabel) + "</span></span>" +
      examBadgeHtml +
      "</div>" +
      "<h2 class=\"card-title\">" + formatTitleHtml(card.title) + "</h2>";

    var tl = document.createElement("div");
    tl.className = "traffic-light";
    tl.setAttribute("role", "group");
    tl.setAttribute("aria-label", "Оценка понимания");
    [
      { level: "red", icon: "🔴", label: "Не понял" },
      { level: "yellow", icon: "🟡", label: "Путаюсь" },
      { level: "green", icon: "🟢", label: "Уверенно" }
    ].forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tl-btn";
      b.setAttribute("data-level", opt.level);
      b.setAttribute("aria-pressed", String(mastery[card.id] === opt.level));
      b.innerHTML = "<span aria-hidden=\"true\">" + opt.icon + "</span><span>" + opt.label + "</span>";
      b.addEventListener("click", function () {
        if (mastery[card.id] === opt.level) delete mastery[card.id];
        else mastery[card.id] = opt.level;
        saveJson(MASTERY_KEY, mastery);
        renderAll();
      });
      tl.appendChild(b);
    });

    head.appendChild(titleWrap);
    head.appendChild(tl);
    art.appendChild(head);

    // Карточка задачи (для семинаров и ДЗ) с 3-ступенчатыми подсказками и пошаговым разбором
    if (card.kind === "task" || (!card.formal && card.condition)) {
      if (card.source) {
        var srcWrap = document.createElement("div");
        srcWrap.className = "source-badges";
        srcWrap.innerHTML = "<span class=\"source-badge\">Источник: " + escapeHtml(card.source) + "</span>";
        art.appendChild(srcWrap);
      }

      var condLayer = document.createElement("section");
      condLayer.className = "card-layer layer-formal";
      condLayer.innerHTML =
        "<div class=\"layer-label\">Условие</div>" +
        "<div>" + formatRichText(card.condition || "") + "</div>";
      art.appendChild(condLayer);

      if (card.intuition) {
        var taskIntu = document.createElement("section");
        taskIntu.className = "card-layer layer-intuition";
        taskIntu.innerHTML =
          "<div class=\"layer-label\">💡 Идея и как к этому подойти</div>" +
          "<div class=\"intuition-body\">" + formatRichText(card.intuition) + "</div>";
        art.appendChild(taskIntu);
      }

      if (card.visual && window.STUDY_VISUALS) {
        var visLayer = document.createElement("section");
        visLayer.className = "card-layer layer-visual";
        visLayer.innerHTML = "<div class=\"layer-label\">Иллюстрация</div>";
        visLayer.appendChild(window.STUDY_VISUALS.renderVisualBlock(card.visual));
        art.appendChild(visLayer);
      }

      var hintBar = document.createElement("div");
      hintBar.className = "practice-hints";

      var stageOut = document.createElement("div");
      var b1 = document.createElement("button");
      var b2 = document.createElement("button");
      var b3 = document.createElement("button");
      var bHide = document.createElement("button");
      b1.type = b2.type = b3.type = bHide.type = "button";
      b1.className = b2.className = b3.className = bHide.className = "step-btn";
      b1.textContent = "Подсказка 1 (с чего начать)";
      b2.textContent = "Подсказка 2 (формула / метод)";
      b3.textContent = "Полное пошаговое решение";
      bHide.textContent = "Скрыть";
      bHide.hidden = true;

      var unlocked = 0;
      function renderTaskStages() {
        stageOut.innerHTML = "";
        bHide.hidden = unlocked === 0;
        if (unlocked >= 1 && card.hint1) {
          var h1 = document.createElement("div");
          h1.className = "hint-box";
          h1.innerHTML = "<strong>Подсказка 1:</strong> " + formatRichText(card.hint1);
          stageOut.appendChild(h1);
        }
        if (unlocked >= 2 && card.hint2) {
          var h2box = document.createElement("div");
          h2box.className = "hint-box";
          h2box.innerHTML = "<strong>Подсказка 2:</strong> " + formatRichText(card.hint2);
          stageOut.appendChild(h2box);
        }
        if (unlocked >= 3) {
          var sol = document.createElement("section");
          sol.className = "card-layer layer-example";
          var stepsHtml = (card.steps || []).map(function (st, i) {
            return (
              "<div class=\"step-item\">" +
              "<div class=\"step-action\">Шаг " + (i + 1) + ". " + formatRichText(st.action) + "</div>" +
              "<div class=\"step-why\"><strong>Почему:</strong> " + formatRichText(st.why) + "</div>" +
              "</div>"
            );
          }).join("");
          sol.innerHTML =
            "<div class=\"layer-label\">Полное пошаговое решение</div>" +
            "<div class=\"steps-list\">" + stepsHtml + "</div>" +
            (card.answer ? "<p class=\"task-answer\"><strong>Ответ:</strong> " + formatRichText(card.answer) + "</p>" : "");
          stageOut.appendChild(sol);
        }
        renderMath(stageOut);
      }

      b1.addEventListener("click", function () { unlocked = Math.max(unlocked, 1); renderTaskStages(); });
      b2.addEventListener("click", function () { unlocked = Math.max(unlocked, 2); renderTaskStages(); });
      b3.addEventListener("click", function () { unlocked = 3; renderTaskStages(); });
      bHide.addEventListener("click", function () { unlocked = 0; renderTaskStages(); });

      if (card.hint1) hintBar.appendChild(b1);
      if (card.hint2) hintBar.appendChild(b2);
      hintBar.appendChild(b3);
      hintBar.appendChild(bHide);
      art.appendChild(hintBar);
      art.appendChild(stageOut);

      if (Array.isArray(card.traps) && card.traps.length > 0) {
        var taskTraps = document.createElement("section");
        taskTraps.className = "card-layer layer-traps";
        var taskTrapsHtml = card.traps.map(function (t) {
          if (typeof t === "string") return "<div class=\"trap-entry\">" + formatRichText(t) + "</div>";
          return (
            "<div class=\"trap-entry\">" +
            (t.title ? "<strong>" + formatTitleHtml(t.title) + ":</strong> " : "") +
            formatRichText(t.detail || t.text || "") +
            "</div>"
          );
        }).join("");
        taskTraps.innerHTML = "<div class=\"layer-label\">Ловушки и частые ошибки</div>" + taskTrapsHtml;
        art.appendChild(taskTraps);
      }

      return art;
    }

    // Поле card.prereqs в старых файлах намеренно игнорируется (блок «На чём это стоит» убран).

    // Слой 1: Понятное объяснение (главный визуальный центр карточки)
    if (card.intuition) {
      var l2 = document.createElement("section");
      l2.className = "card-layer layer-intuition";
      l2.innerHTML = "<div class=\"layer-label\">💡 Понятное объяснение</div><div class=\"intuition-body\">" + formatRichText(card.intuition) + "</div>";
      art.appendChild(l2);
    }

    // Слой 3: Visual
    if (card.visual && window.STUDY_VISUALS) {
      var l3 = document.createElement("section");
      l3.className = "card-layer layer-visual";
      l3.innerHTML = "<div class=\"layer-label\">Иллюстрация</div>";
      l3.appendChild(window.STUDY_VISUALS.renderVisualBlock(card.visual));
      art.appendChild(l3);
    }

    // Слой 4: Formal + Symbol Legend
    var l4 = document.createElement("section");
    l4.className = "card-layer layer-formal";
    var legendHtml = (card.symbolLegend || []).map(function (item) {
      return (
        "<div class=\"legend-row\">" +
        "<dt class=\"legend-sym\">" + escapeHtml(item.symbol) + "</dt>" +
        "<dd class=\"legend-mean\">" + formatRichText(item.meaning) + "</dd>" +
        "</div>"
      );
    }).join("");
    l4.innerHTML =
      "<div class=\"layer-label\">Строгая формулировка и легенда</div>" +
      "<div>" + formatRichText(card.formal) + "</div>" +
      (legendHtml ? "<dl class=\"legend-list\">" + legendHtml + "</dl>" : "");

    if (Array.isArray(card.proofSteps) && card.proofSteps.length > 0) {
      l4.appendChild(
        buildStepsBlock(card.proofSteps, "Доказательство (пошагово)", true, {
          allowSkeletonToggle: true,
          proofIdea: card.proofIdea || ""
        })
      );
    }
    art.appendChild(l4);

    // Слой 5: Worked Example + Action/Why steps
    if (card.workedExample || (card.steps && card.steps.length > 0)) {
      var l5 = document.createElement("section");
      l5.className = "card-layer layer-example";
      var exTitle = (card.workedExample && card.workedExample.title) || "Разбор на конкретных числах";
      var exProb = typeof card.workedExample === "string"
        ? card.workedExample
        : (card.workedExample && card.workedExample.problem) || "";
      l5.innerHTML =
        "<div class=\"layer-label\">" + formatTitleHtml(exTitle) + "</div>" +
        "<div>" + formatRichText(exProb) + "</div>";
      if (Array.isArray(card.steps) && card.steps.length > 0) {
        l5.appendChild(buildStepsBlock(card.steps, "Пошаговый разбор", false, { revealAll: true }));
      }
      if (card.workedExample && card.workedExample.answer) {
        var ans = document.createElement("p");
        ans.innerHTML = "<strong>Итоговый ответ:</strong> " + formatRichText(card.workedExample.answer);
        l5.appendChild(ans);
      }
      art.appendChild(l5);
    }

    // Слой 6: Traps + SelfCheck
    if (Array.isArray(card.traps) && card.traps.length > 0) {
      var l6t = document.createElement("section");
      l6t.className = "card-layer layer-traps";
      var trapsHtml = card.traps.map(function (t) {
        if (typeof t === "string") return "<div class=\"trap-entry\">" + formatRichText(t) + "</div>";
        return (
          "<div class=\"trap-entry\">" +
          (t.title ? "<strong>" + formatTitleHtml(t.title) + ":</strong> " : "") +
          formatRichText(t.detail || t.text || "") +
          "</div>"
        );
      }).join("");
      l6t.innerHTML = "<div class=\"layer-label\">Ловушки и частые ошибки</div>" + trapsHtml;
      art.appendChild(l6t);
    }

    if (card.selfCheck && card.selfCheck.question) {
      var l6s = document.createElement("section");
      l6s.className = "card-layer layer-selfcheck";
      l6s.innerHTML =
        "<div class=\"layer-label\">Микро-проверка</div>" +
        "<div>" + formatRichText(card.selfCheck.question) + "</div>" +
        "<details class=\"spoiler\"><summary>Показать ответ для самопроверки</summary>" +
        "<div class=\"spoiler-body\"><p>" + formatRichText(card.selfCheck.answer) + "</p></div></details>";
      art.appendChild(l6s);
    }

    return art;
  }

  function cardMatchesQuery(card, note, q) {
    var hay = [
      note.title,
      card.title,
      card.examRef,
      card.proofIdea,
      card.intuition,
      card.formal,
      card.condition,
      card.hint1,
      card.hint2,
      card.answer,
      card.source,
      card.workedExample && card.workedExample.problem,
      (card.traps || []).map(function (t) { return typeof t === "string" ? t : (t.title + " " + t.detail); }).join(" ")
    ].join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function renderNotesView() {
    var q = uiState.searchQuery.trim().toLowerCase();
    var activeNote = getActiveNote();

    // Глобальный поиск или поиск по предмету, если пользователь ввёл запрос
    if (q && uiState.searchScope !== "note") {
      var targetNotes = uiState.searchScope === "subject"
        ? getNotesForSubject(uiState.activeSubject)
        : notes;

      var matchedPairs = [];
      targetNotes.forEach(function (n) {
        (n.cards || []).forEach(function (c) {
          if (cardMatchesQuery(c, n, q)) {
            if (!uiState.filterWeakOnly || mastery[c.id] === "red" || mastery[c.id] === "yellow") {
              matchedPairs.push({ note: n, card: c });
            }
          }
        });
      });

      viewRootEl.innerHTML =
        "<header class=\"note-header\"><h1>Результаты поиска: «" + escapeHtml(uiState.searchQuery) + "»</h1>" +
        "<p class=\"note-summary\">Найдено карточек: " + matchedPairs.length + "</p></header>";

      updateMasteryStats(matchedPairs.map(function (p) { return p.card; }));
      renderToc(matchedPairs.map(function (p) { return p.card; }));

      if (matchedPairs.length === 0) {
        var emptySearch = document.createElement("div");
        emptySearch.className = "panel-card";
        emptySearch.innerHTML = "<p>По запросу ничего не найдено среди загруженных материалов. Попробуй изменить запрос или область поиска.</p>";
        viewRootEl.appendChild(emptySearch);
      } else {
        matchedPairs.forEach(function (p) {
          viewRootEl.appendChild(renderStudyCard(p.card, p.note));
        });
      }
      renderMath(viewRootEl);
      return;
    }

    if (!activeNote) {
      var subj = getSubjectById(uiState.activeSubject);
      updateMasteryStats([]);
      renderToc([]);
      viewRootEl.innerHTML = "";

      var dash = document.createElement("div");
      dash.className = "note-header";
      dash.innerHTML =
        "<h1>" + escapeHtml(subj ? subj.fullName : "Study Hub") + "</h1>" +
        "<p class=\"note-summary\">" + escapeHtml(subj ? subj.description : "") + "</p>" +
        (subj && subj.lecturer ? "<div class=\"source-badges\"><span class=\"source-badge\">Лектор: " + escapeHtml(subj.lecturer) + "</span></div>" : "");
      viewRootEl.appendChild(dash);

      var card = document.createElement("section");
      card.className = "panel-card";
      card.innerHTML =
        "<h2>Материалы по этому предмету ещё не добавлены</h2>" +
        "<p>Разобранные лекции, семинары и домашки появятся в библиотеке слева по мере добавления.</p>";
      viewRootEl.appendChild(card);
      return;
    }

    var allCards = activeNote.cards || [];
    updateMasteryStats(allCards);

    var visibleCards = allCards.filter(function (c) {
      if (uiState.filterWeakOnly && mastery[c.id] !== "red" && mastery[c.id] !== "yellow") {
        return false;
      }
      if (q && !cardMatchesQuery(c, activeNote, q)) {
        return false;
      }
      return true;
    });

    renderToc(visibleCards);
    viewRootEl.innerHTML = "";

    var hdr = document.createElement("header");
    hdr.className = "note-header";
    var catInfo = getCategoryInfo(getNoteCategory(activeNote));
    var catBadge = "<span class=\"source-badge category-badge category-badge--" + catInfo.id + "\">" + catInfo.icon + " " + escapeHtml(catInfo.badge) + "</span>";
    var srcHtml = (activeNote.sources || []).map(function (s) {
      return "<span class=\"source-badge\">Источник: " + escapeHtml(s) + "</span>";
    }).join("");
    hdr.innerHTML =
      "<h1>" + formatTitleHtml(activeNote.title) + "</h1>" +
      "<p class=\"note-summary\">" + formatTitleHtml(activeNote.summary || "") + "</p>" +
      "<div class=\"source-badges\">" + catBadge + srcHtml + "</div>";
    viewRootEl.appendChild(hdr);

    if (visibleCards.length === 0) {
      var noCards = document.createElement("div");
      noCards.className = "panel-card";
      noCards.innerHTML = "<p>Нет карточек, подходящих под фильтр «Только 🔴 и 🟡» или поисковый запрос.</p>";
      viewRootEl.appendChild(noCards);
    } else {
      visibleCards.forEach(function (c) {
        viewRootEl.appendChild(renderStudyCard(c, activeNote));
      });
    }

    renderMath(viewRootEl);
  }

  function renderReferenceView() {
    var q = uiState.searchQuery.trim().toLowerCase();
    var isGlobalSearch = Boolean(q) && uiState.searchScope === "all";
    var subj = getSubjectById(uiState.activeSubject);
    viewRootEl.innerHTML =
      "<header class=\"note-header\">" +
      "<h1>Справочник" + (!isGlobalSearch && subj ? " — " + escapeHtml(subj.name) : "") + "</h1>" +
      "<p class=\"note-summary\">Свод определений, теорем, алгоритмов и терминов" +
      (isGlobalSearch ? " по всему сайту" : (subj ? " по предмету «" + escapeHtml(subj.fullName) + "»" : "")) +
      ".</p></header>";

    var refCards = [];
    notes.forEach(function (n) {
      if (!isGlobalSearch && n.subjectId !== uiState.activeSubject) return;
      (n.cards || []).forEach(function (c) {
        if (c.kind === "definition" || c.kind === "theorem" || c.kind === "algorithm") {
          if (!q || cardMatchesQuery(c, n, q)) {
            refCards.push({ note: n, card: c });
          }
        }
      });
    });

    if (refCards.length > 0) {
      refCards.forEach(function (p) {
        var box = document.createElement("article");
        box.className = "study-card";
        box.id = p.card.id;
        box.setAttribute("data-kind", p.card.kind);
        var meta = KIND_META[p.card.kind] || KIND_META.definition;
        box.innerHTML =
          "<div class=\"card-head\"><div class=\"card-title-wrap\">" +
          "<span class=\"kind-tag\">" + meta.icon + " " + escapeHtml(meta.label) + " • " + formatTitleHtml(p.note.title) + "</span>" +
          "<h2 class=\"card-title\">" + formatTitleHtml(p.card.title) + "</h2></div></div>" +
          "<div class=\"card-layer layer-formal\">" + formatRichText(p.card.formal) + "</div>";
        viewRootEl.appendChild(box);
      });
    } else if (!q) {
      var noRef = document.createElement("div");
      noRef.className = "panel-card";
      noRef.innerHTML =
        "<h2>Карточки определений и теорем ещё не добавлены</h2>" +
        "<p>Когда по предмету <strong>" + escapeHtml(subj ? subj.name : "") + "</strong> появятся разобранные лекции, все их определения, теоремы и алгоритмы соберутся здесь автоматически.</p>";
      viewRootEl.appendChild(noRef);
    }

    var termsSection = document.createElement("section");
    termsSection.className = "panel-card";
    termsSection.innerHTML = "<h2>Глоссарий терминов" + (!isGlobalSearch && subj ? " (" + escapeHtml(subj.name) + ")" : "") + "</h2>";
    var filteredTerms = glossary.filter(function (g) {
      if (!isGlobalSearch && g.subjectId !== uiState.activeSubject) return false;
      if (!q) return true;
      return (g.term + " " + g.definition).toLowerCase().indexOf(q) !== -1;
    });

    if (filteredTerms.length === 0) {
      termsSection.innerHTML += "<p class=\"lib-item-sub\">" +
        (q ? "По запросу терминов не найдено." : "Термины по этому предмету ещё не добавлены.") +
        "</p>";
    } else {
      filteredTerms.forEach(function (g) {
        var item = document.createElement("div");
        item.className = "card-layer layer-prereqs";
        var s = getSubjectById(g.subjectId);
        item.innerHTML =
          "<div class=\"layer-label\">" + escapeHtml(g.term) + (s ? " (" + escapeHtml(s.name) + ")" : "") + "</div>" +
          "<p>" + g.definition + "</p>" +
          (g.formula ? "<div class=\"gp-formula\">" + g.formula + "</div>" : "");
        termsSection.appendChild(item);
      });
    }
    viewRootEl.appendChild(termsSection);
    renderMath(viewRootEl);
  }

  function renderAll() {
    applyLayoutFlags();
    renderSubjectsBar();

    if (uiState.mode === "notes") {
      renderLibrarySidebar();
      renderNotesView();
    } else if (uiState.mode === "reference") {
      renderReferenceView();
    } else if (uiState.mode === "practice" && window.STUDY_PRACTICE) {
      window.STUDY_PRACTICE.renderPracticeView(viewRootEl, {
        activeSubject: uiState.activeSubject,
        searchQuery: uiState.searchQuery.trim(),
        searchScope: uiState.searchScope,
        getSubjectById: getSubjectById,
        escapeHtml: escapeHtml,
        formatTitleHtml: formatTitleHtml,
        formatRichText: formatRichText,
        renderMath: renderMath
      });
      renderMath(viewRootEl);
    }
  }

  // Слушатели верхней панели
  document.querySelectorAll(".mode-tab").forEach(function (btn) {
    btn.addEventListener("click", function () {
      uiState.mode = btn.getAttribute("data-mode");
      persistUi();
      renderAll();
    });
  });

  document.querySelectorAll(".seg-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      uiState.viewMode = btn.getAttribute("data-view");
      persistUi();
      applyLayoutFlags();
    });
  });

  cheatBtn.addEventListener("click", function () {
    uiState.cheatMode = !uiState.cheatMode;
    persistUi();
    applyLayoutFlags();
  });

  filterWeakBtn.addEventListener("click", function () {
    uiState.filterWeakOnly = !uiState.filterWeakOnly;
    persistUi();
    renderAll();
  });

  toggleLibBtn.addEventListener("click", function () {
    if (uiState.mode !== "notes") return;
    uiState.leftOpen = !uiState.leftOpen;
    persistUi();
    applyLayoutFlags();
  });

  toggleTocBtn.addEventListener("click", function () {
    if (uiState.mode !== "notes") return;
    uiState.rightOpen = !uiState.rightOpen;
    persistUi();
    applyLayoutFlags();
  });

  document.querySelectorAll("[data-close-sidebar]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var side = btn.getAttribute("data-close-sidebar");
      if (side === "left") uiState.leftOpen = false;
      if (side === "right") uiState.rightOpen = false;
      persistUi();
      applyLayoutFlags();
    });
  });

  searchInputEl.value = uiState.searchQuery;
  searchScopeEl.value = uiState.searchScope;
  clearSearchBtn.hidden = !uiState.searchQuery;

  searchInputEl.addEventListener("input", function () {
    uiState.searchQuery = searchInputEl.value;
    clearSearchBtn.hidden = !uiState.searchQuery;
    persistUi();
    renderAll();
  });

  searchScopeEl.addEventListener("change", function () {
    uiState.searchScope = searchScopeEl.value;
    persistUi();
    renderAll();
  });

  clearSearchBtn.addEventListener("click", function () {
    uiState.searchQuery = "";
    searchInputEl.value = "";
    clearSearchBtn.hidden = true;
    persistUi();
    renderAll();
  });

  document.getElementById("brand-home").addEventListener("click", function (e) {
    e.preventDefault();
    uiState.mode = "notes";
    persistUi();
    renderAll();
  });

  /* ===== Тема: 🌙 Тёмная / ☀️ Бумага ===== */
  var THEME_KEY = "study-hub-theme";

  function applyTheme(theme) {
    var paper = theme === "paper";
    if (paper) {
      document.documentElement.setAttribute("data-theme", "paper");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", paper ? "#F6F4EE" : "#10131b");
    var btn = document.getElementById("btn-theme");
    var label = document.getElementById("theme-label");
    if (label) label.textContent = paper ? "☀️ Бумага" : "🌙 Тёмная";
    if (btn) btn.setAttribute("aria-pressed", paper ? "true" : "false");
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    applyTheme(saved === "paper" ? "paper" : "dark");
    var btn = document.getElementById("btn-theme");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "paper" ? "dark" : "paper";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    });
  }

  initTheme();
  document.addEventListener("DOMContentLoaded", renderAll);
  if (document.readyState !== "loading") {
    renderAll();
  }
})();
