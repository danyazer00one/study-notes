/**
 * Дискретная математика — Лекция 1: Отображения (инъекция, сюръекция, биекция),
 * равномощность множеств, счётность Z, N×N, Q, несчётность R и теорема Кантора о булеане.
 * Источники: дискретка/Конспекты_по_лекциям/01_Отображения_и_Мощности_множеств.md,
 * Множества_3_1 (1).pdf, Множества_3_2 (1).pdf, Задачник 1 часть (2019), exam_2025 (слоты 3, 10).
 */
window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "discrete-01",
  subjectId: "discrete",
  category: "lecture",
  number: 1,
  title: "Лекция 1. Отображения, равномощность, счётные множества, континуум и теорема Кантора",
  summary:
    "Функциональные отношения и типы отображений (инъекция, сюръекция, биекция), формулы подсчёта отображений, инъекций, биекций и бинарных отношений; равномощность множеств как отношение эквивалентности и базовые биекции ([a, b] ~ [c, d], ℕ ~ ℤ); счётность ℕ × ℕ (змейка и аналитическая биекция f(x, y) = 2ˣ⁻¹(2y − 1)); теорема Кантора–Бернштейна–Шрёдера, счётность ℚ и 6 свойств счётных множеств; диагональный метод Кантора, несчётность ℝ и континуум; теорема Кантора |2ᴹ| > |M| и шкала мощностей.",
  tags: [
    "отображения",
    "инъекция",
    "сюръекция",
    "биекция",
    "равномощность",
    "счётные множества",
    "Кантор–Бернштейн",
    "диагональный метод",
    "континуум",
    "теорема Кантора"
  ],
  sources: [
    "дискретка/Конспекты_по_лекциям/01_Отображения_и_Мощности_множеств.md",
    "дискретка/Множества_3_1 (1).pdf",
    "дискретка/Множества_3_2 (1).pdf",
    "дискретка/учебники/Задачник 1 часть (2019).pdf",
    "exam-prep/inbox/discrete/exam_2025 (слоты 3, 10)"
  ],
  cards: [
    {
      id: "discrete-01-c1",
      kind: "definition",
      title: "Функциональные отношения, инъекция, сюръекция, биекция и формулы подсчёта",
      intuition:
        "Обычное бинарное отношение между множествами $A$ и $B$ позволяет рисовать стрелки как угодно: из одного элемента $A$ может не выходить ни одной стрелки, а из другого — сразу три. Чтобы отношение стало **функцией (отображением)** $f: A \\to B$, нужно жёсткое правило рассадки: из **каждого** элемента области определения $A$ должна выходить **ровно одна** стрелка в $B$. Никто из $A$ не остаётся без пары (всюду определённость), и никто не сидит сразу на двух стульях (однозначность). А вот к элементам множества $B$ базовое определение функции никаких претензий не предъявляет: в один элемент $B$ может прийти несколько стрелок или вообще ни одной.\n\n" +
        "Три главных свойства отображений как раз и регулируют то, что происходит на правом берегу $B$. **Инъекция** запрещает столкновения: в каждый элемент $B$ входит не более одной стрелки, поэтому разные входы всегда дают разные выходы (следовательно, в конечном случае $|A| \\le |B|$). **Сюръекция** запрещает пустующие элементы в $B$: в каждый $y \\in B$ входит хотя бы одна стрелка, то есть образ покрывает всё $B$ (следовательно, $|A| \\ge |B|$). **Биекция** объединяет оба требования — в каждый $y \\in B$ входит ровно одна стрелка, поэтому все стрелки можно развернуть назад и получить обратную биекцию $f^{-1}: B \\to A$. На экзамене (слот № 3) эти определения мгновенно превращаются в четыре базовые формулы подсчёта: для отображений каждый из $|A|$ элементов независимо выбирает цель из $|B|$ вариантов ($|B|^{|A|}$), а для инъекций цели не повторяются ($A_{|B|}^{|A|} = P_{|B|}^{|A|}$).",
      visual: {
        type: "svg",
        caption: "Слайды 1–5 `Множества_3_1 (1).pdf`: четыре типа стрелочных диаграмм и экзаменационная таблица подсчёта ($|A| = m, |B| = n$)",
        content: `<svg viewBox="0 0 540 236" width="540" height="236" role="img" aria-label="Сравнение инъекции, сюръекции, биекции и не-функции со сводкой формул подсчёта">
  <rect x="2" y="2" width="536" height="232" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Панель 1: Инъекция -->
  <rect x="10" y="10" width="124" height="156" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="72" y="28" fill="#60A5FA" font-size="11" font-weight="700" text-anchor="middle">Инъекция</text>
  <text x="72" y="42" fill="#9CA3AF" font-size="9.5" text-anchor="middle">разные → разные</text>
  <ellipse cx="38" cy="96" rx="16" ry="40" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <ellipse cx="106" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <circle cx="38" cy="78" r="3.5" fill="#E5E7EB"/>
  <circle cx="38" cy="112" r="3.5" fill="#E5E7EB"/>
  <circle cx="106" cy="70" r="3.5" fill="#60A5FA"/>
  <circle cx="106" cy="96" r="3.5" fill="#60A5FA"/>
  <circle cx="106" cy="122" r="3.5" fill="#7B8498"/>
  <line x1="42" y1="78" x2="101" y2="70" stroke="#60A5FA" stroke-width="1.6"/>
  <line x1="42" y1="112" x2="101" y2="96" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="72" y="156" fill="#93C5FD" font-size="9.5" font-weight="700" text-anchor="middle">|A| ≤ |B|</text>

  <!-- Панель 2: Сюръекция -->
  <rect x="142" y="10" width="124" height="156" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="204" y="28" fill="#F59E0B" font-size="11" font-weight="700" text-anchor="middle">Сюръекция</text>
  <text x="204" y="42" fill="#9CA3AF" font-size="9.5" text-anchor="middle">всё B покрыто</text>
  <ellipse cx="170" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <ellipse cx="238" cy="96" rx="16" ry="38" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <circle cx="170" cy="70" r="3.5" fill="#E5E7EB"/>
  <circle cx="170" cy="96" r="3.5" fill="#E5E7EB"/>
  <circle cx="170" cy="122" r="3.5" fill="#E5E7EB"/>
  <circle cx="238" cy="80" r="3.5" fill="#F59E0B"/>
  <circle cx="238" cy="112" r="3.5" fill="#F59E0B"/>
  <line x1="174" y1="70" x2="233" y2="80" stroke="#F59E0B" stroke-width="1.6"/>
  <line x1="174" y1="96" x2="233" y2="80" stroke="#F59E0B" stroke-width="1.6"/>
  <line x1="174" y1="122" x2="233" y2="112" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="204" y="156" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">|A| ≥ |B|</text>

  <!-- Панель 3: Биекция -->
  <rect x="274" y="10" width="124" height="156" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="336" y="28" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">Биекция (1-к-1)</text>
  <text x="336" y="42" fill="#9CA3AF" font-size="9.5" text-anchor="middle">есть обратная f⁻¹</text>
  <ellipse cx="302" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <ellipse cx="370" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <circle cx="302" cy="70" r="3.5" fill="#E5E7EB"/>
  <circle cx="302" cy="96" r="3.5" fill="#E5E7EB"/>
  <circle cx="302" cy="122" r="3.5" fill="#E5E7EB"/>
  <circle cx="370" cy="70" r="3.5" fill="#34D399"/>
  <circle cx="370" cy="96" r="3.5" fill="#34D399"/>
  <circle cx="370" cy="122" r="3.5" fill="#34D399"/>
  <line x1="306" y1="70" x2="365" y2="96" stroke="#34D399" stroke-width="1.6"/>
  <line x1="306" y1="96" x2="365" y2="70" stroke="#34D399" stroke-width="1.6"/>
  <line x1="306" y1="122" x2="365" y2="122" stroke="#34D399" stroke-width="1.6"/>
  <text x="336" y="156" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">|A| = |B|</text>

  <!-- Панель 4: НЕ функция -->
  <rect x="406" y="10" width="124" height="156" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.2"/>
  <text x="468" y="28" fill="#F87171" font-size="11" font-weight="700" text-anchor="middle">Не функция!</text>
  <text x="468" y="42" fill="#9CA3AF" font-size="9.5" text-anchor="middle">2 стрелки / пропуск</text>
  <ellipse cx="434" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <ellipse cx="502" cy="96" rx="16" ry="44" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <circle cx="434" cy="72" r="3.5" fill="#F87171"/>
  <circle cx="434" cy="116" r="3.5" fill="#7B8498"/>
  <circle cx="502" cy="70" r="3.5" fill="#E5E7EB"/>
  <circle cx="502" cy="96" r="3.5" fill="#E5E7EB"/>
  <circle cx="502" cy="122" r="3.5" fill="#E5E7EB"/>
  <line x1="438" y1="72" x2="497" y2="70" stroke="#F87171" stroke-width="1.6"/>
  <line x1="438" y1="72" x2="497" y2="96" stroke="#F87171" stroke-width="1.6"/>
  <text x="468" y="156" fill="#FCA5A5" font-size="9.5" font-weight="700" text-anchor="middle">нарушен ∃! y</text>

  <!-- Нижняя плашка: 4 формулы подсчёта для |A|=m, |B|=n -->
  <rect x="10" y="174" width="520" height="52" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="270" y="193" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">Экзаменационные формулы подсчёта (|A| = m, |B| = n)</text>
  <text x="74" y="214" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle">Все f: nᵐ</text>
  <text x="206" y="214" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">Инъекции: Aₙᵐ (m ≤ n)</text>
  <text x="342" y="214" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Биекции: n! (m = n)</text>
  <text x="466" y="214" fill="#A78BFA" font-size="10" font-weight="700" text-anchor="middle">Отношения: 2ᵐⁿ</text>
</svg>`
      },
      formal:
        "1. **Функциональное отношение (функция / отображение):** отношение $f \\subseteq A \\times B$ называется функцией $f: A \\to B$, если\n" +
        "$$\\forall x \\in A \\; \\exists! y \\in B : (x, y) \\in f \\quad (\\text{пишут } y = f(x)).$$\n" +
        "Множество всех отображений из $A$ в $B$ обозначают $B^A$ (кардинальная степень).\n" +
        "2. **Инъекция (разнозначность):**\n" +
        "$$\\forall x_1, x_2 \\in A : \\bigl(x_1 \\ne x_2 \\Rightarrow f(x_1) \\ne f(x_2)\\bigr) \\iff \\bigl(f(x_1) = f(x_2) \\Rightarrow x_1 = x_2\\bigr).$$\n" +
        "3. **Сюръекция (отображение «на»):**\n" +
        "$$\\forall y \\in B \\; \\exists x \\in A : f(x) = y \\iff f[A] = B.$$\n" +
        "4. **Биекция (взаимно однозначное соответствие):** отображение, являющееся одновременно инъекцией и сюръекцией. Для биекции $f: A \\to B$ существует единственная обратная биекция $f^{-1}: B \\to A$, такая что $f^{-1}(f(x)) = x$ и $f(f^{-1}(y)) = y$.\n" +
        "5. **Формулы подсчёта для конечных множеств $|A| = m$, $|B| = n$:**\n" +
        "$$|B^A| = n^m, \\qquad N_{\\text{инъекц}} = A_n^m = \\frac{n!}{(n - m)!} \\;(m \\le n), \\qquad N_{\\text{биекц}} = n! \\;(m = n), \\qquad |2^{A \\times B}| = 2^{mn}.$$",
      symbolLegend: [
        { symbol: "$f: A \\to B$", meaning: "отображение из области определения $A$ в множество прибытия $B$" },
        { symbol: "$\\exists! y$", meaning: "квантор «существует и притом единственный элемент $y$»" },
        { symbol: "$f[A]$", meaning: "образ множества $A$ (множество всех фактически достигнутых значений $y = f(x)$)" },
        { symbol: "$B^A$", meaning: "множество всех функций из $A$ в $B$; его мощность равна $|B|^{|A|}$" },
        { symbol: "$A_n^m$", meaning: "число размещений без повторений из $n$ по $m$ (в лекциях также обозначают $P_n^m$)" }
      ],
      workedExample: {
        title: "Разбор экзаменационного слота № 3: отображения и отношения между $A$ и $B$",
        problem:
          "Даны конечные множества $|A| = 3$ и $|B| = 5$. Найдите: а) число всех отображений $f: A \\to B$; б) число инъекций $A \\to B$; в) число сюръекций $A \\to B$; г) число бинарных отношений между $A$ и $B$.",
        answer: "а) $125$; б) $60$; в) $0$; г) $32\\,768$."
      },
      steps: [
        {
          action: "Пункт (а): для каждого из $m = 3$ элементов $A$ независимо выбираем образ из $n = 5$ элементов $B$: $|B^A| = n^m = 5^3 = 5 \\cdot 5 \\cdot 5 = 125$.",
          why: "В основании степени всегда стоит мощность множества прибытия $|B|$ (сколько вариантов выбора), а в показателе — мощность области определения $|A|$ (сколько раз делаем выбор)."
        },
        {
          action: "Пункт (б): так как $m = 3 \\le 5 = n$, инъекции существуют. Первому элементу $A$ доступно $5$ образов, второму — $4$ оставшихся, третьему — $3$: $A_5^3 = 5 \\cdot 4 \\cdot 3 = 60$.",
          why: "Инъекция запрещает повторный выбор одного и того же $y \\in B$, поэтому вместо $5 \\cdot 5 \\cdot 5$ перемножаем убывающие факторы."
        },
        {
          action: "Пункт (в): сравниваем мощности: $|A| = 3 < 5 = |B|$. Покрыть $5$ элементов, имея всего $3$ стрелки, невозможно, значит число сюръекций равно $0$.",
          why: "Для существования сюръекции $f: A \\to B$ необходимо условие $|A| \\ge |B|$: из $3$ элементов $A$ выходит ровно $3$ стрелки, поэтому $|f[A]| \\le 3 < 5$."
        },
        {
          action: "Пункт (г): бинарное отношение между $A$ и $B$ — это произвольное подмножество $R \\subseteq A \\times B$. Поскольку $|A \\times B| = 3 \\cdot 5 = 15$, число подмножеств равно $2^{15} = 32\\,768$.",
          why: "Бинарное отношение не обязано быть функцией: каждую из $15$ упорядоченных пар $(a, b)$ можно независимо включить или не включить в $R$."
        }
      ],
      traps: [
        {
          title: "Перепутать основание и показатель в $n^m = |B|^{|A|}$",
          detail: "Самая частая потеря балла в слоте № 3: написать $3^5 = 243$ вместо $5^3 = 125$. Проверяй на крайнем случае $|A| = 1, |B| = 5$: один элемент $A$ можно отправить в любой из $5$ элементов $B$ ($5^1 = 5$ функций, а не $1^5 = 1$)."
        },
        {
          title: "Перепутать условие для инъекции ($|A| \\le |B|$) и сюръекции ($|A| \\ge |B|$)",
          detail: "В слоте № 2 `exam_2025` регулярно дают ложное утверждение «существует сюръекция из $A$ в $B$ $\\Rightarrow |A| \\le |B|$». Помни: стрелки выходят из $A$ по одной; чтобы *накрыть* всё $B$, стрелок должно быть не меньше, чем целей ($|A| \\ge |B|$)."
        }
      ],
      selfCheck: {
        question: "Сколько существует инъекций и сколько отображений из множества $|A| = 4$ в множество $|B| = 3$?",
        answer: "Отображений $|B|^{|A|} = 3^4 = 81$. Инъекций — $0$, так как $|A| = 4 > 3 = |B|$ и по принципу Дирихле минимум два элемента $A$ попадут в один элемент $B$."
      }
    },
    {
      id: "discrete-01-c2",
      kind: "theorem",
      title: "Равномощность множеств ($A \\sim B$) как эквивалентность и базовые биекции $[a, b] \\sim [c, d]$, $\\mathbb{N} \\sim \\mathbb{Z}$",
      intuition:
        "Для конечных множеств мы сравниваем размеры, просто пересчитывая элементы до конца. Но с бесконечными множествами счёт никогда не заканчивается, поэтому Георг Кантор заменил пересчёт на принцип древнего пастуха: не считай овец — сопоставляй каждой овце ровно один камень в мешке. Если между двумя множествами $A$ и $B$ удалось построить **биекцию** (взаимно однозначное соответствие), то у каждого элемента $A$ есть единственный партнёр в $B$, а значит множества имеют одинаковый размер — они **равномощны** ($A \\sim B$).\n\n" +
        "Чтобы понятие «размера» (кардинального числа, или мощности $|A|$) работало корректно и разбивало все множества на чёткие классы одного размера, отношение равномощности $\\sim$ обязано быть **отношением эквивалентности**: рефлексивным (через тождественное отображение), симметричным (через обратную биекцию) и транзитивным (через композицию двух биекций). Как только мы переходим к бесконечности, привычное школьное правило «часть строго меньше целого» ломается: короткий отрезок $[0, 1]$ равномощен километровому отрезку $[0, 1000]$, а натуральные числа $\\mathbb{N}$ равномощны всем целым $\\mathbb{Z}$, хотя $\\mathbb{N}$ лежит строго внутри $\\mathbb{Z}$ и содержит «вдвое меньше» чисел на первый взгляд.",
      visual: {
        type: "svg",
        caption: "Слайды 6–8 `Множества_3_1 (1).pdf` и `Множества_3_2 (1).pdf`: центральная проекция $[a, b] \\sim [c, d]$ и двусторонняя «гребёнка» биекции $\\mathbb{N} \\leftrightarrow \\mathbb{Z}$",
        content: `<svg viewBox="0 0 540 220" width="540" height="220" role="img" aria-label="Биекция отрезков центральной проекцией и таблица биекции между N и Z">
  <rect x="2" y="2" width="536" height="216" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Левая панель: центральная проекция [a, b] ~ [c, d] -->
  <rect x="10" y="10" width="234" height="200" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="127" y="28" fill="#60A5FA" font-size="11" font-weight="700" text-anchor="middle">Отрезки [a, b] ~ [c, d]</text>

  <!-- Точка O -->
  <circle cx="127" cy="48" r="4" fill="#F59E0B"/>
  <text x="139" y="52" fill="#FCD34D" font-size="10.5" font-weight="700">O</text>

  <!-- Лучи проекции -->
  <line x1="127" y1="48" x2="34" y2="164" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="127" y1="48" x2="220" y2="164" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="127" y1="48" x2="158" y2="164" stroke="#34D399" stroke-width="1.5"/>

  <!-- Отрезок [a, b] -->
  <line x1="80" y1="106" x2="174" y2="106" stroke="#60A5FA" stroke-width="3"/>
  <circle cx="80" cy="106" r="3.5" fill="#60A5FA"/>
  <circle cx="174" cy="106" r="3.5" fill="#60A5FA"/>
  <circle cx="142" cy="106" r="3.8" fill="#34D399"/>
  <text x="68" y="110" fill="#93C5FD" font-size="10.5" font-weight="700">a</text>
  <text x="182" y="110" fill="#93C5FD" font-size="10.5" font-weight="700">b</text>
  <text x="148" y="99" fill="#6EE7B7" font-size="10" font-weight="700">x</text>

  <!-- Отрезок [c, d] -->
  <line x1="34" y1="164" x2="220" y2="164" stroke="#A78BFA" stroke-width="3"/>
  <circle cx="34" cy="164" r="3.5" fill="#A78BFA"/>
  <circle cx="220" cy="164" r="3.5" fill="#A78BFA"/>
  <circle cx="158" cy="164" r="3.8" fill="#34D399"/>
  <text x="24" y="168" fill="#E5E7EB" font-size="10.5" font-weight="700">c</text>
  <text x="226" y="168" fill="#E5E7EB" font-size="10.5" font-weight="700">d</text>
  <text x="166" y="180" fill="#6EE7B7" font-size="10" font-weight="700">f(x)</text>

  <text x="127" y="199" fill="#9CA3AF" font-size="9.5" text-anchor="middle">f(x) = c + (d − c)/(b − a) · (x − a)</text>

  <!-- Правая панель: биекция N ~ Z -->
  <rect x="254" y="10" width="276" height="200" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="392" y="28" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">Биекция ℕ ↔ ℤ (чётные / нечётные)</text>

  <!-- Строка N -->
  <text x="274" y="64" fill="#93C5FD" font-size="11" font-weight="700">ℕ:</text>
  <rect x="294" y="47" width="32" height="24" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="310" y="63" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="332" y="47" width="32" height="24" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="348" y="63" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="370" y="47" width="32" height="24" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="386" y="63" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <rect x="408" y="47" width="32" height="24" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="424" y="63" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="446" y="47" width="32" height="24" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="462" y="63" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="484" y="47" width="36" height="24" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="502" y="63" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">2k</text>

  <!-- Вертикальные двусторонние стрелки -->
  <line x1="310" y1="73" x2="310" y2="107" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="348" y1="73" x2="348" y2="107" stroke="#34D399" stroke-width="1.5"/>
  <line x1="386" y1="73" x2="386" y2="107" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="424" y1="73" x2="424" y2="107" stroke="#34D399" stroke-width="1.5"/>
  <line x1="462" y1="73" x2="462" y2="107" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="502" y1="73" x2="502" y2="107" stroke="#34D399" stroke-width="1.5"/>

  <!-- Строка Z -->
  <text x="274" y="126" fill="#FCD34D" font-size="11" font-weight="700">ℤ:</text>
  <rect x="294" y="109" width="32" height="24" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="310" y="125" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">0</text>
  <rect x="332" y="109" width="32" height="24" rx="5" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="348" y="125" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="370" y="109" width="32" height="24" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="386" y="125" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">−1</text>
  <rect x="408" y="109" width="32" height="24" rx="5" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="424" y="125" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="446" y="109" width="32" height="24" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="462" y="125" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">−2</text>
  <rect x="484" y="109" width="36" height="24" rx="5" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="502" y="125" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">k</text>

  <!-- Пояснение ветвей -->
  <rect x="266" y="146" width="252" height="52" rx="6" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="392" y="164" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">Чётные x → x/2 (все положительные: 1, 2, 3, …)</text>
  <text x="392" y="180" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Нечётные x → (1 − x)/2 (ноль и отр.: 0, −1, −2, …)</text>
  <text x="392" y="193" fill="#9CA3AF" font-size="9" text-anchor="middle">Обратная: f⁻¹(y) = 2y (y &gt; 0) и f⁻¹(y) = 1 − 2y (y ≤ 0)</text>
</svg>`
      },
      formal:
        "1. **Равномощность множеств:** множества $A$ и $B$ называются равномощными ($A \\sim B$), если существует биекция $f: A \\to B$.\n" +
        "2. **Теорема:** отношение равномощности $\\sim$ на семействе подмножеств универсума $2^U$ является отношением эквивалентности (рефлексивно, симметрично, транзитивно).\n" +
        "3. **Кардинальное число (мощность $|A|$):** характеристика класса равномощных множеств.\n" +
        "$$|A| = |B| \\iff \\exists \\text{ биекция } A \\to B; \\qquad |A| \\le |B| \\iff \\exists \\text{ инъекция } A \\to B;$$\n" +
        "$$|A| < |B| \\iff (|A| \\le |B|) \\land (|A| \\ne |B|).$$\n" +
        "4. **Базовые биекции:**\n" +
        "$$[a, b] \\sim [c, d]: \\quad f(x) = c + \\frac{d - c}{b - a}(x - a);$$\n" +
        "$$\\mathbb{N} \\sim \\mathbb{Z}: \\quad f(x) = \\begin{cases} \\dfrac{x}{2}, & x \\text{ чётно}, \\\\[4pt] \\dfrac{1 - x}{2}, & x \\text{ нечётно}; \\end{cases} \\qquad f^{-1}(y) = \\begin{cases} 2y, & y > 0, \\\\[4pt] 1 - 2y, & y \\le 0. \\end{cases}$$",
      symbolLegend: [
        { symbol: "$A \\sim B$", meaning: "множества $A$ и $B$ равномощны (существует биекция $f: A \\to B$)" },
        { symbol: "$\\mathrm{id}_A$", meaning: "тождественное отображение $\\mathrm{id}_A(x) = x$ на множестве $A$" },
        { symbol: "$g \\circ f$", meaning: "композиция отображений: $(g \\circ f)(x) = g(f(x))$" },
        { symbol: "$|A|$", meaning: "мощность (кардинальное число) множества $A$" }
      ],
      workedExample: {
        title: "Числовая проверка биекции $\\mathbb{N} \\leftrightarrow \\mathbb{Z}$ в обе стороны",
        problem:
          "Для биекции $f: \\mathbb{N} \\to \\mathbb{Z}$ со слайда 7 найдите образы $f(6)$, $f(7)$ и прообразы $f^{-1}(3)$, $f^{-1}(-3)$, $f^{-1}(0)$, затем проверьте равенства $f^{-1}(f(7)) = 7$ и $f(f^{-1}(-3)) = -3$.",
        answer: "$f(6) = 3$, $f(7) = -3$, $f^{-1}(3) = 6$, $f^{-1}(-3) = 7$, $f^{-1}(0) = 1$; обе проверки сходятся."
      },
      steps: [
        {
          action: "Вычисляем $f(6)$: число $6$ чётно, поэтому применяем первую ветку $f(6) = \\dfrac{6}{2} = 3$.",
          why: "Чётные натуральные числа $2, 4, 6, \\dots$ переходят в положительные целые $1, 2, 3, \\dots$"
        },
        {
          action: "Вычисляем $f(7)$: число $7$ нечётно, поэтому применяем вторую ветку $f(7) = \\dfrac{1 - 7}{2} = \\dfrac{-6}{2} = -3$.",
          why: "Нечётные натуральные числа $1, 3, 5, 7, \\dots$ переходят в $0, -1, -2, -3, \\dots$"
        },
        {
          action: "Вычисляем обратную функцию $f^{-1}$: для $y = 3 > 0$ получаем $f^{-1}(3) = 2 \\cdot 3 = 6$; для $y = -3 \\le 0$ получаем $f^{-1}(-3) = 1 - 2 \\cdot (-3) = 1 + 6 = 7$; для $y = 0 \\le 0$ получаем $f^{-1}(0) = 1 - 0 = 1$.",
          why: "Положительные целые возвращаются в чётные натуральные ($2y$), а ноль и отрицательные — в нечётные ($1 - 2y$)."
        },
        {
          action: "Проверяем композицию: $f^{-1}(f(7)) = f^{-1}(-3) = 7$ и $f(f^{-1}(-3)) = f(7) = -3$.",
          why: "Выполнение $f^{-1} \\circ f = \\mathrm{id}_{\\mathbb{N}}$ и $f \\circ f^{-1} = \\mathrm{id}_{\\mathbb{Z}}$ на обеих ветках (чётных/нечётных) полностью доказывает, что $f$ — биекция."
        }
      ],
      proofSteps: [
        {
          action: "**Рефлексивность ($A \\sim A$):** задаём тождественное отображение $\\mathrm{id}_A: A \\to A$ формулой $\\mathrm{id}_A(x) = x$. Если $\\mathrm{id}_A(x_1) = \\mathrm{id}_A(x_2)$, то сразу $x_1 = x_2$ (инъекция), и каждый $y \\in A$ имеет прообраз $x = y$ (сюръекция).",
          why: "Построена конкретная биекция из $A$ в $A$."
        },
        {
          action: "**Симметричность ($A \\sim B \\Rightarrow B \\sim A$):** если существует биекция $f: A \\to B$, то для каждого $y \\in B$ существует единственный $x \\in A$ с $f(x) = y$. Задаём $f^{-1}(y) = x$: это отображение $B \\to A$ инъективно и сюръективно.",
          why: "Обратное отображение к биекции всегда существует и само является биекцией."
        },
        {
          action: "**Транзитивность ($A \\sim B \\land B \\sim C \\Rightarrow A \\sim C$):** пусть $f: A \\to B$ и $g: B \\to C$ — биекции. Рассмотрим композицию $h = g \\circ f: A \\to C$, $h(x) = g(f(x))$. Инъективность: $g(f(x_1)) = g(f(x_2)) \\Rightarrow f(x_1) = f(x_2)$ (инъективность $g$) $\\Rightarrow x_1 = x_2$ (инъективность $f$). Сюръективность: для любого $z \\in C$ найдётся $y \\in B$ с $g(y) = z$, а для $y$ найдётся $x \\in A$ с $f(x) = y$, откуда $h(x) = g(f(x)) = z$.",
          why: "Композиция двух биекций является биекцией, значит $A \\sim C$."
        }
      ],
      traps: [
        {
          title: "Строгое подмножество $A \\subset B$ НЕ гарантирует $|A| < |B|$",
          detail: "Классическая придирка на экзамене: «если $A \\subset B$ и $A \\ne B$, верно ли, что $|A| < |B|$?» Для конечных множеств — да, для бесконечных — **нет**: $\\mathbb{N} \\subset \\mathbb{Z}$ строго, но $|\\mathbb{N}| = |\\mathbb{Z}|$. Именно это свойство (равномощность собственному подмножеству) и отличает бесконечные множества от конечных."
        },
        {
          title: "Забыть ноль в $\\mathbb{N} \\sim \\mathbb{Z}$",
          detail: "Если написать $f(2k) = k$ и $f(2k-1) = -k$, то число $0 \\in \\mathbb{Z}$ выпадет из образа, и сюръекция сломается. Проверяй значение $f(1)$: в канонической формуле $f(1) = (1 - 1)/2 = 0$."
        }
      ],
      selfCheck: {
        question: "Построй явную биекцию между отрезком $[2, 5]$ и отрезком $[-1, 11]$. Куда перейдёт середина отрезка $x = 3.5$?",
        answer: "$f(x) = -1 + \\dfrac{11 - (-1)}{5 - 2}(x - 2) = -1 + 4(x - 2) = 4x - 9$. При $x = 3.5$ получаем $f(3.5) = 14 - 9 = 5$ (как раз середина $[-1, 11]$)."
      }
    },
    {
      id: "discrete-01-c3",
      kind: "proof",
      title: "Счётность $\\mathbb{N} \\times \\mathbb{N}$: диагональная «змейка» и аналитическая биекция $f(x, y) = 2^{x-1}(2y - 1)$",
      intuition:
        "На первый взгляд кажется, что бесконечная двумерная таблица пар натуральных чисел $\\mathbb{N} \\times \\mathbb{N}$ «в бесконечность раз больше», чем одна строка $\\mathbb{N}$. Если попытаться нумеровать её построчно — $(1,1), (1,2), (1,3), \\dots$ — мы никогда не доберёмся даже до второй строки, потому что первая уже бесконечна. Кантор обошёл эту ловушку гениально просто: он пошёл по **конечным диагоналям**, где сумма координат $x + y$ постоянна. На диагонали $x + y = 2$ всего одна пара $(1, 1)$, на $x + y = 3$ — две пары, на $x + y = 4$ — три пары, и так любая пара $(x, y)$ получает свой конечный порядковый номер.\n\n" +
        "Но «змейка» — это геометрическая картина, а на письменном экзамене Кира Владимировна обожает **аналитическое доказательство** через формулу $f(x, y) = 2^{x-1}(2y - 1)$. Почему она работает безупречно? Потому что каждое натуральное число $n \\in \\mathbb{N}$ по основной теореме арифметики единственным способом распадается на **«чётную часть»** (максимальную степень двойки $2^{x-1}$, где $x - 1 \\ge 0$) и **«нечётный хвост»** ($2y - 1$). Например, $24 = 8 \\cdot 3 = 2^3 \\cdot (2 \\cdot 2 - 1)$ однозначно кодирует пару $(x, y) = (4, 2)$. Две разные пары не могут дать одно число, потому что степени двойки нельзя «подменить» нечётным множителем.",
      visual: {
        type: "svg",
        caption: "Слайды 8–10 `Множества_3_2 (1).pdf`: диагональная «змейка» Кантора на $\\mathbb{N} \\times \\mathbb{N}$ и разложение $n = 2^{x-1}(2y - 1)$ на примере $n = 24$",
        content: `<svg viewBox="0 0 540 226" width="540" height="226" role="img" aria-label="Диагональный обход таблицы N на N и аналитическое разложение числа 24 в биекции 2^(x-1)(2y-1)">
  <rect x="2" y="2" width="536" height="222" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Левая панель: таблица N x N со змейкой -->
  <rect x="10" y="10" width="268" height="206" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="144" y="28" fill="#60A5FA" font-size="11" font-weight="700" text-anchor="middle">1) «Змейка» Кантора по диагоналям</text>

  <!-- Сетка 3x3 ячеек -->
  <rect x="26" y="42" width="66" height="36" rx="5" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="59" y="57" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(1, 1)</text>
  <text x="59" y="72" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">№ 1</text>

  <rect x="108" y="42" width="66" height="36" rx="5" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="141" y="57" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(1, 2)</text>
  <text x="141" y="72" fill="#93C5FD" font-size="9.5" font-weight="700" text-anchor="middle">№ 2</text>

  <rect x="190" y="42" width="66" height="36" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="223" y="57" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(1, 3)</text>
  <text x="223" y="72" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">№ 6</text>

  <rect x="26" y="96" width="66" height="36" rx="5" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="59" y="111" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(2, 1)</text>
  <text x="59" y="126" fill="#93C5FD" font-size="9.5" font-weight="700" text-anchor="middle">№ 3</text>

  <rect x="108" y="96" width="66" height="36" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="141" y="111" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(2, 2)</text>
  <text x="141" y="126" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">№ 5</text>

  <rect x="190" y="96" width="66" height="36" rx="5" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="223" y="111" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(2, 3)</text>
  <text x="223" y="126" fill="#9CA3AF" font-size="9.5" text-anchor="middle">№ 7</text>

  <rect x="26" y="150" width="66" height="36" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="59" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(3, 1)</text>
  <text x="59" y="180" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">№ 4</text>

  <rect x="108" y="150" width="66" height="36" rx="5" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="141" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(3, 2)</text>
  <text x="141" y="180" fill="#9CA3AF" font-size="9.5" text-anchor="middle">№ 8</text>

  <rect x="190" y="150" width="66" height="36" rx="5" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="223" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">(3, 3)</text>
  <text x="223" y="180" fill="#9CA3AF" font-size="9.5" text-anchor="middle">…</text>

  <!-- Линии пути змейки -->
  <line x1="92" y1="60" x2="108" y2="60" stroke="#34D399" stroke-width="1.6"/>
  <line x1="120" y1="78" x2="78" y2="96" stroke="#60A5FA" stroke-width="1.6"/>
  <line x1="59" y1="132" x2="59" y2="150" stroke="#F59E0B" stroke-width="1.6"/>
  <line x1="84" y1="150" x2="116" y2="132" stroke="#F59E0B" stroke-width="1.6"/>
  <line x1="166" y1="96" x2="198" y2="78" stroke="#F59E0B" stroke-width="1.6"/>

  <text x="144" y="206" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Каждая диагональ x + y = c конечна</text>

  <!-- Правая панель: аналитическая биекция f(x, y) = 2^(x-1)(2y - 1) -->
  <rect x="288" y="10" width="242" height="206" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="409" y="28" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">2) Аналитическая биекция (экзамен)</text>

  <rect x="306" y="40" width="206" height="32" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="409" y="60" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">f(x, y) = 2ˣ⁻¹ · (2y − 1)</text>

  <!-- Пример n = 24 -->
  <rect x="364" y="84" width="90" height="26" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="409" y="101" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">n = 24</text>

  <line x1="392" y1="110" x2="354" y2="134" stroke="#60A5FA" stroke-width="1.5"/>
  <line x1="426" y1="110" x2="464" y2="134" stroke="#F59E0B" stroke-width="1.5"/>

  <rect x="302" y="134" width="102" height="44" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="353" y="152" fill="#93C5FD" font-size="10" font-weight="700" text-anchor="middle">Степень 2: 2³</text>
  <text x="353" y="168" fill="#E5E7EB" font-size="10" text-anchor="middle">x − 1 = 3 ⇒ x = 4</text>

  <rect x="414" y="134" width="104" height="44" rx="6" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="466" y="152" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Нечётная часть: 3</text>
  <text x="466" y="168" fill="#E5E7EB" font-size="10" text-anchor="middle">2y − 1 = 3 ⇒ y = 2</text>

  <text x="409" y="200" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">Единственный прообраз: (4, 2)</text>
</svg>`
      },
      formal:
        "**Теорема:** декартово произведение $\\mathbb{N} \\times \\mathbb{N}$ равномощно множеству натуральных чисел $\\mathbb{N}$ ($\\mathbb{N} \\times \\mathbb{N} \\sim \\mathbb{N}$).\n" +
        "**Явная биекция** $f: \\mathbb{N} \\times \\mathbb{N} \\to \\mathbb{N}$:\n" +
        "$$f(x, y) = 2^{x - 1}(2y - 1), \\qquad x, y \\in \\mathbb{N}.$$\n" +
        "Проверка: каждое натуральное число $n \\in \\mathbb{N}$ однозначно записывается в виде $n = 2^k \\cdot m$, где $k \\in \\mathbb{Z}_{\\ge 0}$ и $m$ нечётно; тогда единственным прообразом служит пара $x = k + 1$, $y = \\dfrac{m + 1}{2}$.",
      symbolLegend: [
        { symbol: "$\\mathbb{N} \\times \\mathbb{N}$", meaning: "множество всех упорядоченных пар натуральных чисел $(x, y)$, где $x, y \\in \\{1, 2, 3, \\dots\\}$" },
        { symbol: "$2^{x-1}$", meaning: "максимальная степень двойки, делящая $n$ (при $x = 1$ получаем $2^0 = 1$, то есть нечётное $n$)" },
        { symbol: "$2y - 1$", meaning: "произвольное нечётное натуральное число ($y = 1 \\mapsto 1$, $y = 2 \\mapsto 3$, $y = 3 \\mapsto 5$, ...)" }
      ],
      workedExample: {
        title: "Восстановление прообразов по формуле $f(x, y) = 2^{x-1}(2y - 1)$",
        problem:
          "Найдите образы $f(1, 5)$ и $f(4, 2)$, а также найдите единственные прообразы $(x, y) \\in \\mathbb{N} \\times \\mathbb{N}$ для чисел $n_1 = 9$ и $n_2 = 40$.",
        answer: "$f(1, 5) = 9$; $f(4, 2) = 24$; $f^{-1}(9) = (1, 5)$; $f^{-1}(40) = (4, 3)$."
      },
      steps: [
        {
          action: "Считаем образы: $f(1, 5) = 2^{1-1}(2 \\cdot 5 - 1) = 2^0 \\cdot 9 = 1 \\cdot 9 = 9$; $f(4, 2) = 2^{4-1}(2 \\cdot 2 - 1) = 2^3 \\cdot 3 = 8 \\cdot 3 = 24$.",
          why: "Прямая подстановка в формулу $f(x, y) = 2^{x-1}(2y - 1)$."
        },
        {
          action: "Ищем прообраз для $n_1 = 9$: число $9$ нечётно, значит двойка входит в нулевой степени: $9 = 2^0 \\cdot 9$. Приравниваем $x - 1 = 0 \\implies x = 1$ и $2y - 1 = 9 \\implies 2y = 10 \\implies y = 5$. Прообраз: $(1, 5)$.",
          why: "Для любого нечётного $n$ всегда получается $x = 1$ и $y = (n + 1)/2$."
        },
        {
          action: "Ищем прообраз для $n_2 = 40$: делим $40$ на $2$, пока оно чётно: $40 = 2 \\cdot 20 = 2^2 \\cdot 10 = 2^3 \\cdot 5$. Число $5$ нечётно, поэтому $k = 3$, $m = 5$.",
          why: "Выделили максимальную степень двойки $2^3 = 8$ и нечётный множитель $m = 5$."
        },
        {
          action: "Находим координаты: $x = k + 1 = 3 + 1 = 4$, $y = \\dfrac{m + 1}{2} = \\dfrac{5 + 1}{2} = 3$. Проверка: $f(4, 3) = 2^{4-1}(2 \\cdot 3 - 1) = 8 \\cdot 5 = 40$.",
          why: "Обратная подстановка подтверждает, что $(4, 3)$ — искомый прообраз числа $40$."
        }
      ],
      proofSteps: [
        {
          action: "**Часть 1. Инъективность:** пусть $f(x_1, y_1) = f(x_2, y_2)$, то есть $2^{x_1 - 1}(2y_1 - 1) = 2^{x_2 - 1}(2y_2 - 1)$.",
          why: "По определению инъекции нужно вывести $(x_1, y_1) = (x_2, y_2)$."
        },
        {
          action: "Предположим от противного, что $x_1 \\ne x_2$. Без ограничения общности пусть $x_1 > x_2$, тогда $x_1 - x_2 \\ge 1$. Разделим обе части равенства на $2^{x_2 - 1} > 0$: $2^{x_1 - x_2}(2y_1 - 1) = 2y_2 - 1$.",
          why: "При делении на $2^{x_2 - 1}$ используем свойство степеней $\\dfrac{2^{x_1 - 1}}{2^{x_2 - 1}} = 2^{(x_1 - 1) - (x_2 - 1)} = 2^{x_1 - x_2}$."
        },
        {
          action: "Слева стоит множитель $2^{x_1 - x_2}$ с показателем $\\ge 1$, значит левая часть чётна. Справа стоит $2y_2 - 1$ — нечётное число. Противоречие, следовательно $x_1 = x_2$.",
          why: "Чётное целое число не может равняться нечётному."
        },
        {
          action: "Подставляем $x_1 = x_2$ в исходное равенство и сокращаем на ненулевой множитель $2^{x_1 - 1}$: $2y_1 - 1 = 2y_2 - 1 \\implies 2y_1 = 2y_2 \\implies y_1 = y_2$. Значит, $(x_1, y_1) = (x_2, y_2)$, инъекция доказана.",
          why: "Мы последовательно получили равенство первых, а затем и вторых координат."
        },
        {
          action: "**Часть 2. Сюръективность:** возьмём произвольное $n \\in \\mathbb{N}$. Вынесем из $n$ максимальную степень двойки: $n = 2^k \\cdot m$, где $k \\ge 0$ целое, а $m \\in \\mathbb{N}$ нечётно (если $n$ нечётно, то $k = 0$ и $m = n$).",
          why: "Каждое натуральное число можно делить на $2$ конечное число раз до получения нечётного частного $m$."
        },
        {
          action: "Положим $x = k + 1 \\in \\mathbb{N}$ и $y = \\dfrac{m + 1}{2} \\in \\mathbb{N}$ (так как $m$ нечётно, $m + 1$ чётно и $\\ge 2$). Тогда $f(x, y) = 2^{(k+1)-1}\\left(2 \\cdot \\dfrac{m + 1}{2} - 1\\right) = 2^k \\cdot (m + 1 - 1) = 2^k \\cdot m = n$.",
          why: "Для каждого $n \\in \\mathbb{N}$ предъявлен прообраз $(x, y) \\in \\mathbb{N} \\times \\mathbb{N}$. Значит $f$ — биекция, и $\\mathbb{N} \\times \\mathbb{N} \\sim \\mathbb{N}$."
        }
      ],
      traps: [
        {
          title: "Написать $2^x(2y - 1)$ вместо $2^{x-1}(2y - 1)$",
          detail: "Если поставить показатель $x$ при $x \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}$, то $2^x$ всегда будет чётным ($\\ge 2$), и ни одно нечётное число ($1, 3, 5, \\dots$) не получит прообраза — сюръекция сломается! Показатель $x - 1$ даёт $2^0 = 1$ при $x = 1$."
        },
        {
          title: "Забыть проверить, что $x, y \\in \\mathbb{N}$ при доказательстве сюръективности",
          detail: "На экзамене обязательно поясни одной строкой: $k \\ge 0 \\implies x = k + 1 \\ge 1$ (натуральное), и $m \\ge 1$ нечётно $\\implies m + 1$ чётно и $\\ge 2 \\implies y = (m + 1)/2 \\in \\mathbb{N}$."
        }
      ],
      selfCheck: {
        question: "Какая пара $(x, y) \\in \\mathbb{N} \\times \\mathbb{N}$ переходит в число $n = 48$ при отображении $f(x, y) = 2^{x-1}(2y - 1)$?",
        answer: "$48 = 16 \\cdot 3 = 2^4 \\cdot 3$, значит $x - 1 = 4 \\implies x = 5$ и $2y - 1 = 3 \\implies y = 2$. Ответ: $(5, 2)$."
      }
    },
    {
      id: "discrete-01-c4",
      kind: "theorem",
      title: "Теорема Кантора–Бернштейна–Шрёдера, счётность $\\mathbb{Q}$ и 6 свойств счётных множеств",
      intuition:
        "Придумывать явную формулу биекции для каждого нового множества — работа тяжёлая: попробуй с ходу написать красивую биекцию между натуральными числами $\\mathbb{N}$ и всеми рациональными дробями $\\mathbb{Q}$ (где дроби ещё и сокращаются: $\\frac{1}{2} = \\frac{2}{4} = \\frac{3}{6}$). На помощь приходит **теорема Кантора–Бернштейна–Шрёдера**: чтобы доказать равномощность $A \\sim B$, вовсе не обязательно строить биекцию напрямую — достаточно предъявить всего лишь **две инъекции в разные стороны** ($f: A \\to B$ и $g: B \\to A$), то есть зажать мощности с двух сторон: $|A| \\le |B|$ и $|B| \\le |A|$.\n\n" +
        "Для рациональных чисел $\\mathbb{Q}$ эта стратегия работает за три строки. С одной стороны, $\\mathbb{N}$ само лежит внутри $\\mathbb{Q}$, значит $|\\mathbb{N}| \\le |\\mathbb{Q}|$. С другой стороны, каждую дробь $x \\in \\mathbb{Q}$ мы записываем единственным образом в несократимом виде $\\frac{m}{n}$ ($m \\in \\mathbb{Z}, n \\in \\mathbb{N}, \\gcd(|m|, n) = 1$) и отправляем в пару $(m, n) \\in \\mathbb{Z} \\times \\mathbb{N}$. Это честная инъекция, а раз $\\mathbb{Z} \\sim \\mathbb{N}$ и $\\mathbb{N} \\times \\mathbb{N} \\sim \\mathbb{N}$, получаем $|\\mathbb{Q}| \\le |\\mathbb{N}|$, и мощности схлопываются: $|\\mathbb{Q}| = \\aleph_0$. Шесть свойств счётных множеств показывают, что $\\aleph_0$ — это самая маленькая бесконечность и очень «устойчивый» уровень: добавление конечного множества, счётное объединение счётных множеств и конечное декартово произведение $\\mathbb{N}^k$ не выводят за пределы $\\aleph_0$.",
      visual: {
        type: "svg",
        caption: "Слайды 11–16 `Множества_3_2 (1).pdf`: схема «двух инъекций» для доказательства $\\mathbb{N} \\sim \\mathbb{Q}$ и сводка 6 свойств счётных множеств",
        content: `<svg viewBox="0 0 540 232" width="540" height="232" role="img" aria-label="Схема теоремы Кантора-Бернштейна для доказательства счётности Q и шесть свойств счётных множеств">
  <rect x="2" y="2" width="536" height="228" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Верхний блок: Две инъекции для N ~ Q -->
  <rect x="10" y="10" width="520" height="106" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="270" y="28" fill="#F59E0B" font-size="11" font-weight="700" text-anchor="middle">Теорема Кантора–Бернштейна: |ℕ| ≤ |ℚ| и |ℚ| ≤ |ℕ| ⇒ |ℚ| = ℵ₀</text>

  <!-- Коробка N -->
  <rect x="24" y="42" width="110" height="40" rx="6" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="79" y="60" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">ℕ</text>
  <text x="79" y="74" fill="#93C5FD" font-size="9.5" text-anchor="middle">|ℕ| = ℵ₀</text>

  <!-- Коробка Q -->
  <rect x="206" y="42" width="128" height="40" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="270" y="60" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">ℚ (m/n несокр.)</text>
  <text x="270" y="74" fill="#FCD34D" font-size="9.5" text-anchor="middle">gcd(|m|, n) = 1</text>

  <!-- Коробка Z x N -->
  <rect x="406" y="42" width="110" height="40" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="461" y="60" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">ℤ × ℕ ~ ℕ</text>
  <text x="461" y="74" fill="#6EE7B7" font-size="9.5" text-anchor="middle">|ℤ × ℕ| = ℵ₀</text>

  <!-- Стрелки инъекций -->
  <line x1="134" y1="62" x2="202" y2="62" stroke="#60A5FA" stroke-width="1.8"/>
  <polygon points="204,62 196,58 196,66" fill="#60A5FA"/>
  <text x="169" y="54" fill="#93C5FD" font-size="9.5" font-weight="700" text-anchor="middle">f(n) = n</text>
  <text x="169" y="77" fill="#9CA3AF" font-size="9" text-anchor="middle">инъекция</text>

  <line x1="334" y1="62" x2="402" y2="62" stroke="#34D399" stroke-width="1.8"/>
  <polygon points="404,62 396,58 396,66" fill="#34D399"/>
  <text x="369" y="54" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">g(m/n)=(m,n)</text>
  <text x="369" y="77" fill="#9CA3AF" font-size="9" text-anchor="middle">инъекция</text>

  <text x="270" y="106" fill="#E5E7EB" font-size="10" text-anchor="middle">Зажали с двух сторон: ℵ₀ = |ℕ| ≤ |ℚ| ≤ |ℤ × ℕ| = |ℕ × ℕ| = ℵ₀ ⇒ ℚ счётно</text>

  <!-- Нижний блок: 6 свойств счётных множеств -->
  <rect x="10" y="124" width="520" height="98" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="270" y="142" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">6 опорных свойств счётных множеств (ℵ₀ — наименьшая бесконечность)</text>

  <rect x="20" y="150" width="244" height="62" rx="6" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="28" y="167" fill="#E5E7EB" font-size="9.8">1. Любое бесконечное содержит счётное</text>
  <text x="28" y="184" fill="#E5E7EB" font-size="9.8">2. Подмножество счётного: конечно / счётно</text>
  <text x="28" y="201" fill="#E5E7EB" font-size="9.8">3. Счётное ∪ конечное = счётное (ℵ₀ + k = ℵ₀)</text>

  <rect x="276" y="150" width="244" height="62" rx="6" fill="#1c2231" stroke="#475569" stroke-width="1.1"/>
  <text x="284" y="167" fill="#E5E7EB" font-size="9.8">4. Счётное ⋃ счётных множеств счётно</text>
  <text x="284" y="184" fill="#E5E7EB" font-size="9.8">5. Конечное произведение ℕᵏ счётно (k ∈ ℕ)</text>
  <text x="284" y="201" fill="#E5E7EB" font-size="9.8">6. Все конечные подмножества ℕ счётны</text>
</svg>`
      },
      formal:
        "1. **Теорема Кантора–Бернштейна–Шрёдера:** если существует инъекция $f: A \\to B$ и инъекция $g: B \\to A$, то $A \\sim B$:\n" +
        "$$(|A| \\le |B|) \\land (|B| \\le |A|) \\implies |A| = |B|.$$\n" +
        "2. **Счётное множество:** множество $A$ называется счётным, если $A \\sim \\mathbb{N}$. Его мощность обозначается $\\aleph_0$.\n" +
        "3. **6 свойств счётных множеств (слайды 13–16):**\n" +
        "- (Св. 1) Любое бесконечное множество $M$ содержит счётное подмножество ($|M| \\ge \\aleph_0$).\n" +
        "- (Св. 2) Любое подмножество счётного множества либо конечно, либо счётно.\n" +
        "- (Св. 3) Объединение конечного или счётного числа счётных множеств счётно: $\\left|\\bigcup_{i=1}^{\\infty} A_i\\right| = \\aleph_0$.\n" +
        "- (Св. 4) Объединение счётного и конечного множеств счётно: $|A| = \\aleph_0, |B| = k \\implies |A \\cup B| = \\aleph_0$.\n" +
        "- (Св. 5) Декартово произведение конечного числа счётных множеств счётно: $\\mathbb{N}^k \\sim \\mathbb{N}$.\n" +
        "- (Св. 6) Множество всех **конечных** подмножеств счётного множества счётно.",
      symbolLegend: [
        { symbol: "$\\aleph_0$", meaning: "«алеф-ноль» — мощность множества натуральных чисел $\\mathbb{N}$ (наименьшая бесконечная мощность)" },
        { symbol: "$\\mathbb{Q}$", meaning: "множество всех рациональных чисел $\\left\\{\\dfrac{m}{n} \\mid m \\in \\mathbb{Z}, n \\in \\mathbb{N}\\right\\}$" },
        { symbol: "$\\gcd(|m|, n) = 1$", meaning: "наибольший общий делитель $|m|$ и $n$ равен $1$ (дробь несократима)" }
      ],
      workedExample: {
        title: "Применение свойств счётных множеств на экзаменационных примерах",
        problem:
          "Определите мощности множеств: а) $A = \\mathbb{Q} \\times \\mathbb{Z} \\times \\{1, 2, 3\\}$; б) $B = \\{x \\in \\mathbb{Q} : 0 < x < 1\\}$; в) $C$ — множество всех многочленов с целыми коэффициентами.",
        answer: "а) $\\aleph_0$; б) $\\aleph_0$; в) $\\aleph_0$ (все три множества счётны)."
      },
      steps: [
        {
          action: "Для $A = \\mathbb{Q} \\times \\mathbb{Z} \\times \\{1, 2, 3\\}$: $\\mathbb{Q}$ и $\\mathbb{Z}$ счётны, а $\\{1, 2, 3\\}$ конечно и непусто. По Св. 5 произведение $\\mathbb{Q} \\times \\mathbb{Z}$ счётно, а $A$ — объединение трёх счётных копий $(\\mathbb{Q} \\times \\mathbb{Z}) \\times \\{i\\}$ ($i = 1, 2, 3$), значит $|A| = \\aleph_0$.",
          why: "Конечное декартово произведение непустых конечных и счётных множеств (при наличии хотя бы одного счётного) всегда счётно."
        },
        {
          action: "Для $B = \\mathbb{Q} \\cap (0, 1)$: с одной стороны $B \\subseteq \\mathbb{Q}$, поэтому $B$ не более чем счётно (Св. 2). С другой стороны $B$ содержит бесконечную последовательность $\\left\\{\\dfrac{1}{2}, \\dfrac{1}{3}, \\dfrac{1}{4}, \\dots\\right\\}$, значит $B$ бесконечно. Следовательно, $|B| = \\aleph_0$.",
          why: "Бесконечное подмножество счётного множества всегда счётно."
        },
        {
          action: "Для $C$: разобьём все многочлены по степеням $C = \\bigcup_{d=0}^{\\infty} P_d$, где $P_d$ — многочлены степени $\\le d$. Каждый многочлен $a_0 + a_1 x + \\dots + a_d x^d$ однозначно задаётся $(d+1)$-кой коэффициентов из $\\mathbb{Z}^{d+1}$, которая счётна (Св. 5). По Св. 3 счётное объединение счётных множеств $P_d$ счётно: $|C| = \\aleph_0$.",
          why: "Приём «разбей на счётное объединение конечных произведений» — главный рабочий инструмент для сложных счётных множеств."
        }
      ],
      proofSteps: [
        {
          action: "**Доказательство $\\mathbb{N} \\sim \\mathbb{Q}$, шаг 1:** так как $\\mathbb{N} \\subseteq \\mathbb{Q}$, отображение вложения $f: \\mathbb{N} \\to \\mathbb{Q}$, заданное формулой $f(n) = n$, является инъекцией (если $f(n_1) = f(n_2)$, то $n_1 = n_2$). Следовательно, $|\\mathbb{N}| \\le |\\mathbb{Q}|$.",
          why: "Первая инъекция даёт оценку мощности снизу."
        },
        {
          action: "**Шаг 2:** запишем каждое рациональное число $x \\in \\mathbb{Q}$ единственным образом в виде несократимой дроби $x = \\dfrac{m}{n}$, где $m \\in \\mathbb{Z}$, $n \\in \\mathbb{N}$ (знаменатель строго положителен, а для $0$ берём $\\dfrac{0}{1}$) и $\\gcd(|m|, n) = 1$.",
          why: "Без условия несократимости и положительности знаменателя число $\\frac{1}{2}$ имело бы бесконечно много записей ($\\frac{2}{4}, \\frac{-1}{-2}$), и отображение $g$ не было бы корректно определено."
        },
        {
          action: "**Шаг 3:** определим $g: \\mathbb{Q} \\to \\mathbb{Z} \\times \\mathbb{N}$ формулой $g\\left(\\dfrac{m}{n}\\right) = (m, n)$. Если $g(x_1) = g(x_2)$, то $(m_1, n_1) = (m_2, n_2)$, откуда $m_1 = m_2$, $n_1 = n_2$ и $x_1 = \\dfrac{m_1}{n_1} = \\dfrac{m_2}{n_2} = x_2$. Значит $g$ — инъекция, и $|\\mathbb{Q}| \\le |\\mathbb{Z} \\times \\mathbb{N}|$.",
          why: "Вторая инъекция вкладывает $\\mathbb{Q}$ в декартово произведение двух счётных множеств."
        },
        {
          action: "**Шаг 4:** поскольку уже доказаны биекции $\\mathbb{Z} \\sim \\mathbb{N}$ и $\\mathbb{N} \\times \\mathbb{N} \\sim \\mathbb{N}$, получаем цепочку $|\\mathbb{Q}| \\le |\\mathbb{Z} \\times \\mathbb{N}| = |\\mathbb{N} \\times \\mathbb{N}| = |\\mathbb{N}|$. Из двух неравенств $|\\mathbb{N}| \\le |\\mathbb{Q}|$ и $|\\mathbb{Q}| \\le |\\mathbb{N}|$ по теореме Кантора–Бернштейна–Шрёдера следует $|\\mathbb{Q}| = |\\mathbb{N}| = \\aleph_0$.",
          why: "Сводим сравнение к уже доказанным базовым биекциям и завершаем теоремой Кантора–Бернштейна."
        }
      ],
      traps: [
        {
          title: "Путать «все конечные подмножества $\\mathbb{N}$» и «все подмножества $\\mathbb{N}$»",
          detail: "По Свойству 6 множество всех **конечных** подмножеств $\\mathbb{N}$ счётно ($\\aleph_0$), потому что их можно разбить по размеру $k = 0, 1, 2, \\dots$ и объединить счётное число счётных слоёв. А вот множество **всех** подмножеств $2^{\\mathbb{N}}$ (включая бесконечные!) имеет мощность континуума $\\mathfrak{c} > \\aleph_0$."
        },
        {
          title: "Считать, что бесконечное произведение $\\mathbb{N}^{\\mathbb{N}}$ тоже счётно",
          detail: "Свойство 5 работает только для **конечного** числа множителей $\\mathbb{N}^k$! Множество всех бесконечных последовательностей натуральных чисел $\\mathbb{N}^{\\mathbb{N}}$ уже континуально (даже $\\{0, 1\\}^{\\mathbb{N}}$ имеет мощность $\\mathfrak{c}$)."
        }
      ],
      selfCheck: {
        question: "Почему в доказательстве $\\mathbb{N} \\sim \\mathbb{Q}$ мы обязаны требовать одновременно $n \\in \\mathbb{N}$ (положительный знаменатель) и $\\gcd(|m|, n) = 1$?",
        answer: "Чтобы представление $x = m/n$ было единственным для каждого $x \\in \\mathbb{Q}$: без этого $-1/2 = 1/(-2) = -2/4$ давали бы разные пары $(m, n)$, и формула $g(x) = (m, n)$ перестала бы задавать однозначную функцию."
      }
    },
    {
      id: "discrete-01-c5",
      kind: "proof",
      title: "Несчётность интервала $(0, 1)$ и $\\mathbb{R}$: диагональный метод Кантора и континуум $\\mathfrak{c}$",
      intuition:
        "После того как и целые $\\mathbb{Z}$, и пары $\\mathbb{N} \\times \\mathbb{N}$, и даже плотно набитые рациональные дроби $\\mathbb{Q}$ оказались счётными, возникает соблазн подумать, что вообще все бесконечные множества имеют одну и ту же мощность $\\aleph_0$. Георг Кантор доказал, что это не так: вещественных чисел на одном только интервале $(0, 1)$ **принципиально больше**, чем натуральных, — перенумеровать их в бесконечный список невозможно.\n\n" +
        "Доказательство строится от противного и называется **диагональным методом Кантора**. Предположим, что кто-то сумел выписать абсолютно все числа из $(0, 1)$ в бесконечную таблицу $f(1), f(2), f(3), \\dots$ в виде бесконечных десятичных дробей. Мы проходим прямо по главной диагонали этой таблицы ($x_{11}, x_{22}, x_{33}, \\dots$) и строим новое число $y = 0.y_1 y_2 y_3 \\dots$, намеренно **портя каждую диагональную цифру**: если на $k$-м месте у $k$-го числа стоит не `1`, ставим `1`, а если стоит `1` — ставим `2`. Полученное число $y$ железно лежит в $(0, 1)$, но не может совпасть ни с первой строкой (разные 1-е цифры), ни со второй (разные 2-е), ни с $k$-й (разные $k$-е). Значит, список никогда не будет полным! Мощность $\\mathbb{R}$ (и любого интервала/отрезка) называют **континуумом** $\\mathfrak{c} = 2^{\\aleph_0}$.",
      visual: {
        type: "svg",
        caption: "Слайды 17–18 `Множества_3_2 (1).pdf`: диагональная таблица Кантора для $(0, 1)$ и правило выбора цифр `1`/`2` (защита от хвоста `…999`)",
        content: `<svg viewBox="0 0 540 232" width="540" height="232" role="img" aria-label="Диагональный метод Кантора для доказательства несчётности интервала (0, 1)">
  <rect x="2" y="2" width="536" height="228" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Левая панель: таблица с диагональю -->
  <rect x="10" y="10" width="286" height="212" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="153" y="28" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">Предполагаемый список всех чисел (0, 1)</text>

  <!-- Строка 1 -->
  <text x="24" y="56" fill="#9CA3AF" font-size="10.5">f(1) = 0.</text>
  <rect x="86" y="41" width="26" height="22" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="99" y="56" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">x₁₁</text>
  <text x="131" y="56" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₁₂</text>
  <text x="163" y="56" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₁₃</text>
  <text x="195" y="56" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₁₄</text>
  <text x="224" y="56" fill="#9CA3AF" font-size="10.5">…</text>
  <text x="266" y="56" fill="#7B8498" font-size="9.5" text-anchor="middle">0.3714…</text>

  <!-- Строка 2 -->
  <text x="24" y="88" fill="#9CA3AF" font-size="10.5">f(2) = 0.</text>
  <text x="99" y="88" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₂₁</text>
  <rect x="118" y="73" width="26" height="22" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="131" y="88" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">x₂₂</text>
  <text x="163" y="88" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₂₃</text>
  <text x="195" y="88" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₂₄</text>
  <text x="224" y="88" fill="#9CA3AF" font-size="10.5">…</text>
  <text x="266" y="88" fill="#7B8498" font-size="9.5" text-anchor="middle">0.5102…</text>

  <!-- Строка 3 -->
  <text x="24" y="120" fill="#9CA3AF" font-size="10.5">f(3) = 0.</text>
  <text x="99" y="120" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₃₁</text>
  <text x="131" y="120" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₃₂</text>
  <rect x="150" y="105" width="26" height="22" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="163" y="120" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">x₃₃</text>
  <text x="195" y="120" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₃₄</text>
  <text x="224" y="120" fill="#9CA3AF" font-size="10.5">…</text>
  <text x="266" y="120" fill="#7B8498" font-size="9.5" text-anchor="middle">0.8491…</text>

  <!-- Строка 4 -->
  <text x="24" y="152" fill="#9CA3AF" font-size="10.5">f(4) = 0.</text>
  <text x="99" y="152" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₄₁</text>
  <text x="131" y="152" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₄₂</text>
  <text x="163" y="152" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x₄₃</text>
  <rect x="182" y="137" width="26" height="22" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="195" y="152" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">x₄₄</text>
  <text x="224" y="152" fill="#9CA3AF" font-size="10.5">…</text>
  <text x="266" y="152" fill="#7B8498" font-size="9.5" text-anchor="middle">0.1121…</text>

  <!-- Построенное число y -->
  <line x1="20" y1="170" x2="286" y2="170" stroke="#475569" stroke-width="1.1" stroke-dasharray="3 3"/>
  <text x="24" y="194" fill="#6EE7B7" font-size="10.5" font-weight="700">y = 0.</text>
  <rect x="86" y="179" width="26" height="22" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="99" y="194" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="118" y="179" width="26" height="22" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="131" y="194" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="150" y="179" width="26" height="22" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="163" y="194" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="182" y="179" width="26" height="22" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="195" y="194" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <text x="224" y="194" fill="#6EE7B7" font-size="10.5">…</text>
  <text x="266" y="194" fill="#FCA5A5" font-size="9.5" font-weight="700" text-anchor="middle">y ≠ f(k) ∀k!</text>

  <!-- Правая панель: правило и континуум -->
  <rect x="306" y="10" width="224" height="212" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="418" y="28" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">Правило «среза диагонали»</text>

  <rect x="318" y="40" width="200" height="54" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="418" y="59" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">yₖ = 1, если xₖₖ ≠ 1</text>
  <text x="418" y="77" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">yₖ = 2, если xₖₖ = 1</text>

  <rect x="318" y="104" width="200" height="48" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.1"/>
  <text x="418" y="122" fill="#FCA5A5" font-size="10" font-weight="700" text-anchor="middle">Зачем именно 1 и 2 (не 0 и 9)?</text>
  <text x="418" y="139" fill="#E5E7EB" font-size="9.3" text-anchor="middle">Нет двойной записи 0.1999… = 0.2000…</text>

  <rect x="318" y="162" width="200" height="50" rx="6" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="418" y="180" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">Континуум: 𝔠 = |ℝ| = 2^ℵ₀</text>
  <text x="418" y="198" fill="#E5E7EB" font-size="9.5" text-anchor="middle">(0, 1) ~ [a, b] ~ ℝ ~ ℝ² ~ ℝⁿ ~ ℝ^ℕ</text>
</svg>`
      },
      formal:
        "1. **Теорема Кантора (несчётность $\\mathbb{R}$):** интервал $(0, 1)$ и множество всех вещественных чисел $\\mathbb{R}$ несчётны.\n" +
        "2. **Диагональная конструкция:** для предполагаемого списка $f(k) = 0.x_{k1}x_{k2}\\dots x_{kk}\\dots$ строим число $y = 0.y_1 y_2 \\dots \\in (0, 1)$ по правилу:\n" +
        "$$y_k = \\begin{cases} 1, & \\text{если } x_{kk} \\ne 1, \\\\ 2, & \\text{если } x_{kk} = 1. \\end{cases}$$\n" +
        "3. **Континуум:** любое множество, равномощное $\\mathbb{R}$, называется **континуальным**, его мощность обозначается $\\mathfrak{c}$:\n" +
        "$$\\mathfrak{c} = |\\mathbb{R}| = |(0, 1)| = |[a, b]| = |2^{\\mathbb{N}}| = 2^{\\aleph_0} > \\aleph_0, \\qquad \\mathbb{R} \\sim \\mathbb{R} \\times \\mathbb{R} \\sim \\mathbb{R}^{\\mathbb{N}}.$$",
      symbolLegend: [
        { symbol: "$x_{kk}$", meaning: "$k$-я цифра после запятой в десятичной записи $k$-го числа списка $f(k)$" },
        { symbol: "$\\mathfrak{c}$", meaning: "мощность континуума — кардинальное число множества $\\mathbb{R}$ ($\\mathfrak{c} = 2^{\\aleph_0}$)" },
        { symbol: "$(0, 1) \\sim \\mathbb{R}$", meaning: "биекция задаётся, например, функцией $g(x) = \\operatorname{tg}\\left(\\pi x - \\dfrac{\\pi}{2}\\right)$" }
      ],
      workedExample: {
        title: "Пошаговая конструкция антидиагонального числа $y$ на первых 5 строках",
        problem:
          "Пусть первые пять чисел предполагаемого перечня $(0, 1)$ равны: $f(1) = 0.37145\\dots$, $f(2) = 0.51029\\dots$, $f(3) = 0.84912\\dots$, $f(4) = 0.11218\\dots$, $f(5) = 0.90171\\dots$. Найдите первые 5 знаков числа $y$ и объясните, почему $y \\notin \\{f(1), \\dots, f(5)\\}$.",
        answer: "$y = 0.12122\\dots$; на $k$-й позиции ($k = 1..5$) цифра $y_k$ отличается от $x_{kk}$ и не равна $0$ или $9$."
      },
      steps: [
        {
          action: "Выписываем диагональные цифры: $x_{11} = 3$, $x_{22} = 1$, $x_{33} = 9$, $x_{44} = 1$, $x_{55} = 1$.",
          why: "Из $k$-го числа берём ровно $k$-ю цифру после десятичной точки."
        },
        {
          action: "Применяем правило ($x_{kk} \\ne 1 \\Rightarrow y_k = 1$; $x_{kk} = 1 \\Rightarrow y_k = 2$): $y_1 = 1$ (т. к. $3 \\ne 1$), $y_2 = 2$ (т. к. $1 = 1$), $y_3 = 1$ (т. к. $9 \\ne 1$), $y_4 = 2$ (т. к. $1 = 1$), $y_5 = 2$ (т. к. $1 = 1$).",
          why: "В каждой позиции гарантированно получаем $y_k \\ne x_{kk}$."
        },
        {
          action: "Записываем начало числа: $y = 0.12122\\dots$. Поскольку все его цифры — только `1` и `2`, число строго между $0.111\\dots = \\frac{1}{9}$ и $0.222\\dots = \\frac{2}{9}$, то есть $y \\in (0, 1)$ и его десятичная запись единственна.",
          why: "Отсутствие цифр `0` и `9` полностью исключает неоднозначность вида $0.2000\\dots = 0.1999\\dots$"
        }
      ],
      proofSteps: [
        {
          action: "Предположим от противного, что интервал $(0, 1)$ счётен. Тогда существует биекция $f: \\mathbb{N} \\to (0, 1)$, нумерующая все числа из $(0, 1)$: $f(1), f(2), f(3), \\dots$",
          why: "По определению счётного множества его элементы можно выписать в последовательность."
        },
        {
          action: "Запишем каждое число $f(k)$ в виде бесконечной десятичной дроби $f(k) = 0.x_{k1}x_{k2}\\dots x_{kk}\\dots$ (для чисел с двумя записями фиксируем, например, запись без бесконечного хвоста из девяток).",
          why: "Любое число из интервала $(0, 1)$ имеет целую часть $0$ и бесконечную последовательность цифр после запятой."
        },
        {
          action: "Построим число $y = 0.y_1 y_2 y_3 \\dots$, полагая $y_k = 1$, если $x_{kk} \\ne 1$, и $y_k = 2$, если $x_{kk} = 1$ для каждого $k \\in \\mathbb{N}$.",
          why: "Так как все цифры $y_k \\in \\{1, 2\\}$, число $y$ строго лежит в $(0, 1)$ и не имеет альтернативной десятичной записи с периодами `(0)` или `(9)`."
        },
        {
          action: "Для любого $k \\in \\mathbb{N}$ число $y$ отличается от $f(k)$ в $k$-м разряде ($y_k \\ne x_{kk}$), следовательно $y \\ne f(k)$ ни при каком $k \\in \\mathbb{N}$.",
          why: "Две десятичные дроби, у которых одна состоит только из цифр `1` и `2`, равны тогда и только тогда, когда совпадают все их разряды."
        },
        {
          action: "Получено противоречие с тем, что $f$ — сюръекция на $(0, 1)$ (у элемента $y \\in (0, 1)$ нет прообраза). Значит $(0, 1)$ несчётен. Поскольку $(0, 1) \\subset \\mathbb{R}$, множество $\\mathbb{R}$ также несчётно (иначе по Св. 2 подмножество $(0, 1)$ было бы конечным или счётным).",
          why: "Противоречие завершает доказательство несчётности $(0, 1)$ и $\\mathbb{R}$."
        }
      ],
      traps: [
        {
          title: "Использовать в диагональном правиле цифры `0` и `9` (например, $y_k = (x_{kk} + 1) \\bmod 10$)",
          detail: "Опасная ловушка на устной защите! Если $y$ может оканчиваться на `…0000` или `…9999`, то число $0.2000\\dots$ и строка таблицы $0.1999\\dots$ различаются во всех разрядах, но **равны как вещественные числа**! Выбор цифр строго из $\\{1, 2\\}$ (как на слайде 17) полностью закрывает эту дыру."
        },
        {
          title: "Думать, что квадрат $\\mathbb{R}^2$ мощнее прямой $\\mathbb{R}$",
          detail: "Мощность плоскости $\\mathbb{R} \\times \\mathbb{R}$ равна $\\mathfrak{c} \\cdot \\mathfrak{c} = 2^{\\aleph_0} \\cdot 2^{\\aleph_0} = 2^{\\aleph_0 + \\aleph_0} = 2^{\\aleph_0} = \\mathfrak{c}$ (пару десятичных дробей можно «сплести» через одну цифру). Геометрическая размерность не увеличивает мощность!"
        }
      ],
      selfCheck: {
        question: "Если из отрезка $[0, 1]$ выкинуть все рациональные числа $\\mathbb{Q} \\cap [0, 1]$, какая мощность останется у множества иррациональных чисел на $[0, 1]$?",
        answer: "Мощность останется континуумом $\\mathfrak{c}$: если бы иррациональные числа были счётны, то объединение двух счётных множеств (рациональных и иррациональных) дало бы счётный отрезок $[0, 1]$, что противоречит несчётности $(0, 1)$."
      }
    },
    {
      id: "discrete-01-c6",
      kind: "proof",
      title: "Теорема Кантора о булеане ($|2^M| > |M|$) и шкала мощностей $\\aleph_0 < \\mathfrak{c} = |2^{\\mathbb{N}}| < |2^{\\mathbb{R}}|$",
      intuition:
        "Кажется логичным спросить: «хорошо, мы нашли две бесконечности — счётную $\\aleph_0$ и континуум $\\mathfrak{c}$. Есть ли самая большая бесконечность, выше которой прыгнуть уже нельзя?» **Теорема Кантора о булеане** отвечает категорическим «нет»: какое бы множество $M$ ты ни взял (конечное, счётное или континуальное), множество всех его подмножеств $2^M$ **всегда строго мощнее** самого $M$. Это запускает бесконечную лестницу мощностей: $|\\mathbb{N}| < |2^{\\mathbb{N}}| < |2^{2^{\\mathbb{N}}}| < \\dots$\n\n" +
        "Доказательство $|2^M| > |M|$ — абсолютный хит экзамена и прямое обобщение парадокса брадобрея (Рассела). Сначала убеждаемся, что $|M| \\le |2^M|$, просто отправив каждый элемент $x$ в одноэлементный «пакетик» $\\{x\\}$. Затем предполагаем от противного, что существует сюръекция $f: M \\to 2^M$, и строим «вредное» подмножество $Y = \\{x \\in M \\mid x \\notin f(x)\\}$ — туда попадают ровно те элементы, которые не лежат в собственном образе. Так как $f$ — сюръекция, у $Y$ обязан быть прообраз $q \\in M$ ($f(q) = Y$). Спрашиваем: лежит ли $q$ в $Y$? Если да — по определению $Y$ он не лежит в $f(q) = Y$; если нет — он не лежит в $f(q)$, а значит по определению обязан попасть в $Y$. В обе стороны мгновенный тупик! В экзаменационном слоте № 10 (`exam_2025`, 100% вариантов!) именно эта шкала $\\aleph_0 < \\mathfrak{c} = |2^{\\mathbb{N}}| < |2^{\\mathbb{R}}|$ проверяется на внимательность.",
      visual: {
        type: "svg",
        caption: "Слайды 19–20 `Множества_3_2 (1).pdf` + слот № 10 `exam_2025`: бесконечная лестница мощностей и вилка противоречия для $Y = \\{x \\in M \\mid x \\notin f(x)\\}$",
        content: `<svg viewBox="0 0 540 232" width="540" height="232" role="img" aria-label="Бесконечная лестница мощностей и логическая вилка противоречия в теореме Кантора о булеане">
  <rect x="2" y="2" width="536" height="228" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>

  <!-- Левая панель: Лестница мощностей -->
  <rect x="10" y="10" width="234" height="212" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="127" y="28" fill="#F59E0B" font-size="11" font-weight="700" text-anchor="middle">Шкала мощностей (Слот № 10)</text>

  <!-- Ступень 3: |2^R| -->
  <rect x="24" y="40" width="206" height="40" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.3"/>
  <text x="127" y="57" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Ступень 3: |2^ℝ| = 2^𝔠 (&gt; 𝔠)</text>
  <text x="127" y="72" fill="#9CA3AF" font-size="9.5" text-anchor="middle">все подмножества ℝ, функции ℝ → ℝ</text>

  <text x="127" y="94" fill="#F59E0B" font-size="10.5" font-weight="700" text-anchor="middle">▲ строго больше (&gt;)</text>

  <!-- Ступень 2: c = |2^N| -->
  <rect x="24" y="102" width="206" height="44" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="127" y="120" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Ступень 2: 𝔠 = |ℝ| = |2^ℕ|</text>
  <text x="127" y="136" fill="#E5E7EB" font-size="9.5" text-anchor="middle">(a, b), [a, b], ℝ², 2^ℤ, 2^ℚ, {0,1}^ℕ</text>

  <text x="127" y="160" fill="#F59E0B" font-size="10.5" font-weight="700" text-anchor="middle">▲ строго больше (&gt;)</text>

  <!-- Ступень 1: aleph_0 -->
  <rect x="24" y="168" width="206" height="42" rx="6" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="127" y="186" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Ступень 1: ℵ₀ = |ℕ| = |ℤ| = |ℚ|</text>
  <text x="127" y="201" fill="#E5E7EB" font-size="9.5" text-anchor="middle">ℕ × ℕ, ℤᵏ, конечные подмножества ℕ</text>

  <!-- Правая панель: Доказательство Кантора -->
  <rect x="254" y="10" width="276" height="212" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="392" y="28" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">Вилка противоречия для f(q) = Y</text>

  <rect x="268" y="40" width="248" height="34" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="392" y="61" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">Y = { x ∈ M | x ∉ f(x) } ∈ 2^M</text>

  <text x="392" y="90" fill="#9CA3AF" font-size="10" text-anchor="middle">Пусть f — сюръекция ⇒ ∃ q ∈ M : f(q) = Y</text>

  <!-- Левая ветка: q ∈ Y -->
  <rect x="268" y="100" width="118" height="72" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.2"/>
  <text x="327" y="118" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">Случай 1: q ∈ Y</text>
  <text x="327" y="135" fill="#E5E7EB" font-size="9.5" text-anchor="middle">по опр. Y ⇒ q ∉ f(q)</text>
  <text x="327" y="150" fill="#E5E7EB" font-size="9.5" text-anchor="middle">но f(q) = Y ⇒ q ∉ Y</text>
  <text x="327" y="165" fill="#F87171" font-size="9.5" font-weight="700" text-anchor="middle">Противоречие!</text>

  <!-- Правая ветка: q ∉ Y -->
  <rect x="398" y="100" width="118" height="72" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.2"/>
  <text x="457" y="118" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">Случай 2: q ∉ Y</text>
  <text x="457" y="135" fill="#E5E7EB" font-size="9.5" text-anchor="middle">т. к. f(q) = Y ⇒ q ∉ f(q)</text>
  <text x="457" y="150" fill="#E5E7EB" font-size="9.5" text-anchor="middle">по опр. Y ⇒ q ∈ Y</text>
  <text x="457" y="165" fill="#F87171" font-size="9.5" font-weight="700" text-anchor="middle">Противоречие!</text>

  <!-- Итог -->
  <rect x="268" y="182" width="248" height="30" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(52, 211, 153, 0.4)" stroke-width="1.1"/>
  <text x="392" y="201" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">Сюръекции нет ⇒ |2^M| &gt; |M| ∀M</text>
</svg>`
      },
      formal:
        "1. **Теорема Кантора о булеане:** для любого множества $M$ (конечного или бесконечного) мощность его булеана $2^M$ строго больше мощности $M$:\n" +
        "$$|2^M| > |M|.$$\n" +
        "2. **Следствие:** множества наибольшей мощности не существует — возникает бесконечная строго возрастающая шкала мощностей:\n" +
        "$$\\aleph_0 = |\\mathbb{N}| < \\mathfrak{c} = |\\mathbb{R}| = |2^{\\mathbb{N}}| < |2^{\\mathbb{R}}| < |2^{2^{\\mathbb{R}}}| < \\dots$$\n" +
        "3. **Континуум-гипотеза (CH):** утверждение о том, что не существует промежуточного кардинального числа $m$ с $\\aleph_0 < m < \\mathfrak{c}$. В стандартной аксиоматике теории множеств ZFC она **независима** (доказано Гёделем и Коэном: её нельзя ни доказать, ни опровергнуть).",
      symbolLegend: [
        { symbol: "$2^M$", meaning: "булеан множества $M$ — множество всех подмножеств $M$" },
        { symbol: "$Y = \\{x \\in M \\mid x \\notin f(x)\\}$", meaning: "«диагональное» подмножество Кантора, для которого не существует прообраза $q$" },
        { symbol: "$|2^{\\mathbb{N}}| = \\mathfrak{c}$", meaning: "множество всех подмножеств $\\mathbb{N}$ равномощно континууму (через характеристические 0-1 последовательности)" },
        { symbol: "$|2^{\\mathbb{R}}| = 2^{\\mathfrak{c}} > \\mathfrak{c}$", meaning: "мощность булеана $\\mathbb{R}$ строго больше континуума" }
      ],
      workedExample: {
        title: "Разбор экзаменационного слота № 10 (`exam_2025`): сравнение мощностей с булеанами",
        problem:
          "Для множеств $A = 2^{\\mathbb{Z}}$, $B = \\{x \\in \\mathbb{R} : 2 < x < 3\\}$, $C = 2^{B}$ определите их мощности ($\\aleph_0$, $\\mathfrak{c}$ или $> \\mathfrak{c}$) и проверьте утверждения: а) $|A| = |B|$; б) $|B| = |C|$; в) $|A| < |C|$.",
        answer: "$|A| = \\mathfrak{c}$, $|B| = \\mathfrak{c}$, $|C| = 2^{\\mathfrak{c}} > \\mathfrak{c}$; а) верно; б) ложно; в) верно."
      },
      steps: [
        {
          action: "Определяем $|A| = |2^{\\mathbb{Z}}|$: поскольку $\\mathbb{Z} \\sim \\mathbb{N}$ ($|\\mathbb{Z}| = \\aleph_0$), булеан $2^{\\mathbb{Z}}$ равномощен $2^{\\mathbb{N}}$, значит $|A| = 2^{\\aleph_0} = \\mathfrak{c}$.",
          why: "Булеан любого счётного множества имеет мощность континуума $\\mathfrak{c}$."
        },
        {
          action: "Определяем $|B|$: множество $B = (2, 3)$ — невырожденный интервал вещественных чисел (внимание: $x \\in \\mathbb{R}$, а не $\\mathbb{Z}$!). Любой интервал $(a, b) \\subset \\mathbb{R}$ равномощен $(0, 1) \\sim \\mathbb{R}$, значит $|B| = \\mathfrak{c}$.",
          why: "В слоте № 10 главная проверка — заметить, из какого множества берутся $x$ ($\\mathbb{Z}$ даёт конечное/счётное, $\\mathbb{R}$ даёт $\\mathfrak{c}$)."
        },
        {
          action: "Определяем $|C| = |2^B|$: по теореме Кантора о булеане $|2^B| > |B| = \\mathfrak{c}$, то есть $|C| = 2^{\\mathfrak{c}} > \\mathfrak{c}$.",
          why: "Взятие булеана всегда строго поднимает мощность на одну ступень вверх."
        },
        {
          action: "Сравниваем: а) $|A| = \\mathfrak{c} = |B|$ — **верно**; б) $|B| = \\mathfrak{c} < 2^{\\mathfrak{c}} = |C|$ — **ложно**; в) $|A| = \\mathfrak{c} < 2^{\\mathfrak{c}} = |C|$ — **верно**.",
          why: "Все три ответа мгновенно читаются со шкалы $\\aleph_0 < \\mathfrak{c} < 2^{\\mathfrak{c}}$."
        }
      ],
      proofSteps: [
        {
          action: "**Часть 1. Доказываем $|M| \\le |2^M|$:** определим отображение $g: M \\to 2^M$ формулой $g(x) = \\{x\\}$ (каждому элементу ставим в соответствие его одноэлементное подмножество).",
          why: "Для каждого $x \\in M$ множество $\\{x\\}$ является подмножеством $M$, то есть элементом $2^M$."
        },
        {
          action: "Если $g(x_1) = g(x_2)$, то $\\{x_1\\} = \\{x_2\\}$, откуда $x_1 = x_2$. Значит $g$ — инъекция, следовательно $|M| \\le |2^M|$.",
          why: "По определению неравенства мощностей существование инъекции $M \\to 2^M$ означает $|M| \\le |2^M|$."
        },
        {
          action: "**Часть 2. Доказываем $|M| \\ne |2^M|$ (отсутствие сюръекции $M \\to 2^M$):** предположим от противного, что существует сюръекция $f: M \\to 2^M$.",
          why: "Если нет даже сюръекции, то тем более нет биекции (всякая биекция сюръективна)."
        },
        {
          action: "Для каждого $x \\in M$ его образ $f(x)$ — это некоторое подмножество $M$, поэтому имеет смысл вопрос, верно ли $x \\in f(x)$. Определим подмножество $Y = \\{x \\in M \\mid x \\notin f(x)\\}$.",
          why: "Множество $Y$ состоит из элементов $M$, значит $Y \\subseteq M$, то есть $Y \\in 2^M$."
        },
        {
          action: "Поскольку $f: M \\to 2^M$ предполагается сюръекцией, у элемента $Y \\in 2^M$ существует прообраз $q \\in M$, такой что $f(q) = Y$.",
          why: "По определению сюръекции каждый элемент $2^M$ имеет хотя бы один прообраз в $M$."
        },
        {
          action: "Проверим, принадлежит ли $q$ множеству $Y$:\n- Если $q \\in Y$, то по определению $Y$ должно выполняться $q \\notin f(q)$; но $f(q) = Y$, значит $q \\notin Y$ — противоречие.\n- Если $q \\notin Y$, то с учётом $f(q) = Y$ получаем $q \\notin f(q)$; тогда по определению $Y$ элемент $q$ обязан войти в $Y$, то есть $q \\in Y$ — снова противоречие.",
          why: "Оба взаимоисключающих случая ведут к логическому тупику $q \\in Y \\iff q \\notin Y$."
        },
        {
          action: "Следовательно, предположение неверно: сюръекции (и биекции) $f: M \\to 2^M$ не существует, то есть $|M| \\ne |2^M|$. Вместе с $|M| \\le |2^M|$ это даёт $|2^M| > |M|$.",
          why: "Нестрогое неравенство и неравенство мощностей в сумме дают строгое неравенство $|2^M| > |M|$."
        }
      ],
      traps: [
        {
          title: "Слот № 10 `exam_2025`: проглядеть булеан $2^{(\\cdot)}$ или перепутать $\\mathbb{Z}$ и $\\mathbb{R}$",
          detail: "В билетах 2025 года два почти одинаковых варианта отличаются одной буквой: $\\{x \\in \\mathbb{Z} : x^2 < 10\\}$ — конечное множество (мощность $7$), а $\\{x \\in \\mathbb{R} : x^2 < 10\\}$ — интервал мощности $\\mathfrak{c}$; при этом $|2^{\\mathbb{N}}| = \\mathfrak{c}$, а $|2^{\\mathbb{R}}| > \\mathfrak{c}$."
        },
        {
          title: "Забыть первую часть доказательства $|M| \\le |2^M|$",
          detail: "Одного отсутствия биекции мало, чтобы написать знак строгого неравенства $|2^M| > |M|$: нужно сначала явно предъявить инъекцию $g(x) = \\{x\\}$ (доказывая $|M| \\le |2^M|$), и только потом отбросить равенство."
        }
      ],
      selfCheck: {
        question: "Что будет с доказательством теоремы Кантора для пустого множества $M = \\emptyset$?",
        answer: "Теорема верна и для $M = \\emptyset$: $|\\emptyset| = 0$, а $2^{\\emptyset} = \\{\\emptyset\\}$ имеет мощность $1 > 0$. В доказательстве сюръекция $f: \\emptyset \\to \\{\\emptyset\\}$ невозможна уже потому, что у элемента $\\emptyset \\in 2^{\\emptyset}$ нет ни одного прообраза в пустом множестве."
      }
    }
  ]
});
