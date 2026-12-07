window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "mathan-10",
  subjectId: "mathan",
  number: 10,
  title: "Лекция 10 (25.11). Критерий Коши, разновидности пределов, композиция, 2-й замечательный предел и $o$-символика",
  summary:
    "Критерий Коши существования предела функции и функция Дирихле, 24 разновидности пределов и целая часть, теорема о пределе композиции и контрпример без проколотости, полное доказательство второго замечательного предела и его 4 следствий, а также о-малое, эквивалентные функции и запрет замены в суммах/разностях.",
  tags: [
    "критерий Коши",
    "функция Дирихле",
    "односторонние пределы",
    "композиция функций",
    "замена переменной",
    "второй замечательный предел",
    "о-малое",
    "эквивалентные функции"
  ],
  sources: [
    "Матан/Конспекты_по_лекциям/10_Предел_функции_2_Композиция_О_символика_Эквивалентности.md",
    "Матан/25_11/Lec-11(Предел функции III).pdf",
    "friend-notes/analysis-11.js.download"
  ],
  cards: [
    {
      id: "mathan-10-c1",
      kind: "theorem",
      title: "Теорема 2.2: Критерий Коши существования предела функции и функция Дирихле",
      prereqs: [
        { text: "Определение предела функции по Коши ($\\varepsilon$–$\\delta$).", termId: "limit-func" },
        { text: "Критерий Коши сходимости числовой последовательности (фундаментальность $\\iff$ конечный предел).", termId: "limit-seq" }
      ],
      intuition:
        "Чтобы проверить предел по определению, нужно заранее угадать само число $A$. Критерий Коши позволяет узнать, существует ли конечный предел, вообще не зная $A$: достаточно проверить, что при сближении аргументов $x, y$ к точке $a$ значения функции $f(x)$ и $f(y)$ «сбиваются в кучу» и отличаются друг от друга меньше чем на любое заданное $\\varepsilon > 0$. Это же даёт мгновенный способ доказывать отсутствие предела — например, для функции Дирихле.",
      visual: {
        type: "svg",
        caption: "Идея критерия Коши: любые две точки $x, y \\in \\dot{B}_\\delta(a)$ дают близкие значения $|f(x) - f(y)| < \\varepsilon$ без упоминания самого предела $A$",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Схема критерия Коши существования предела функции">
  <rect x="8" y="8" width="524" height="189" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: условие Коши выполнено -->
  <rect x="20" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="142" y="42" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Условие Коши выполнено</text>
  <line x1="40" y1="148" x2="244" y2="148" stroke="#475569" stroke-width="1.2"/>
  <rect x="108" y="54" width="68" height="94" fill="rgba(96, 165, 250, 0.12)" stroke="#60A5FA" stroke-dasharray="3 3"/>
  <path d="M48,132 Q100,112 142,96 T236,68" fill="none" stroke="#E5E7EB" stroke-width="2"/>
  <circle cx="122" cy="103" r="4" fill="#34D399"/>
  <circle cx="162" cy="89" r="4" fill="#34D399"/>
  <line x1="122" y1="103" x2="122" y2="148" stroke="#60A5FA" stroke-width="1" stroke-dasharray="2 2"/>
  <line x1="162" y1="89" x2="162" y2="148" stroke="#60A5FA" stroke-width="1" stroke-dasharray="2 2"/>
  <text x="122" y="162" fill="#93C5FD" font-size="10.5" text-anchor="middle">x</text>
  <text x="142" y="162" fill="#FCD34D" font-size="10.5" text-anchor="middle">a</text>
  <text x="162" y="162" fill="#93C5FD" font-size="10.5" text-anchor="middle">y</text>
  <text x="142" y="177" fill="#6EE7B7" font-size="10.5" text-anchor="middle">|f(x) − f(y)| &lt; ε ⇒ ∃ предел A</text>

  <!-- Правая панель: функция Дирихле -->
  <rect x="276" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3"/>
  <text x="398" y="42" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">Функция Дирихле D(x)</text>
  <line x1="296" y1="148" x2="500" y2="148" stroke="#475569" stroke-width="1.2"/>
  <line x1="306" y1="76" x2="490" y2="76" stroke="#60A5FA" stroke-width="2" stroke-dasharray="2 6"/>
  <line x1="306" y1="136" x2="490" y2="136" stroke="#F59E0B" stroke-width="2" stroke-dasharray="2 6"/>
  <circle cx="384" cy="76" r="4" fill="#60A5FA"/>
  <circle cx="412" cy="136" r="4" fill="#F59E0B"/>
  <line x1="398" y1="76" x2="398" y2="136" stroke="#F87171" stroke-width="1.8"/>
  <text x="412" y="110" fill="#FCA5A5" font-size="10.5" font-weight="600">|1 − 0| = 1</text>
  <text x="302" y="80" fill="#93C5FD" font-size="10" text-anchor="end">1</text>
  <text x="302" y="140" fill="#FCD34D" font-size="10" text-anchor="end">0</text>
  <text x="398" y="177" fill="#FCA5A5" font-size="10.5" text-anchor="middle">В любой Ḃ_δ(a) есть x∈ℚ и y∉ℚ</text>
</svg>`
      },
      formal:
        "**Теорема 2.2 (Критерий Коши).** Пусть $f: \\dot{W}(a) \\to \\mathbb{R}$. Тогда:\n" +
        "$$\\Big( \\exists \\lim_{x \\to a} f(x) \\in \\mathbb{R} \\Big) \\iff \\Big( \\forall \\varepsilon > 0 \\; \\exists \\delta = \\delta(\\varepsilon) > 0 \\; \\forall x, y \\in \\dot{B}_\\delta(a): \\; |f(x) - f(y)| < \\varepsilon \\Big)$$\n" +
        "Краткая запись условия Коши: $\\lim_{x, y \\to a} |f(x) - f(y)| = 0$.",
      symbolLegend: [
        { symbol: "$x, y \\in \\dot{B}_\\delta(a)$", meaning: "любая пара аргументов из одной и той же проколотой $\\delta$-окрестности точки $a$" },
        { symbol: "$\\mathcal{D}(x)$", meaning: "функция Дирихле: $1$ при $x \\in \\mathbb{Q}$ и $0$ при $x \\in \\mathbb{R} \\setminus \\mathbb{Q}$" }
      ],
      proofSteps: [
        {
          action: "**Необходимость ($\\implies$):** пусть $\\lim_{x \\to a} f(x) = A \\in \\mathbb{R}$ и $\\varepsilon > 0$. Найдём $\\delta > 0$: $\\forall z \\in \\dot{B}_\\delta(a) \\implies |f(z) - A| < \\frac{\\varepsilon}{2}$.",
          why: "Тогда для любых $x, y \\in \\dot{B}_\\delta(a)$ по неравенству треугольника $|f(x) - f(y)| = |(f(x) - A) + (A - f(y))| \\le |f(x) - A| + |f(y) - A| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon$."
        },
        {
          action: "**Достаточность ($\\impliedby$), шаг 1:** строим строго убывающую последовательность радиусов $\\delta_1 > \\delta_2 > \\dots > 0$ ($\\dot{B}_{\\delta_1}(a) \\subseteq \\dot{W}(a)$), такую что для каждого $n \\in \\mathbb{N}$: $\\forall x, y \\in \\dot{B}_{\\delta_n}(a) \\implies |f(x) - f(y)| < \\frac{1}{n}$. Из каждой $\\dot{B}_{\\delta_n}(a)$ выбираем по одной точке $x_n$.",
          why: "При переходе от $n-1$ к $n$ уменьшение радиуса сохраняет неравенство, поэтому всегда можно выбрать $\\delta_n < \\delta_{n-1}$. Стремление $\\delta_n \\to 0$ здесь даже не требуется."
        },
        {
          action: "**Шаг 2 (сходимость $\\{f(x_n)\\}$):** для произвольного $\\varepsilon > 0$ по аксиоме Архимеда берём $N \\in \\mathbb{N}$ с $\\frac{1}{N} < \\varepsilon$. Тогда для любых $n, m \\ge N$ имеем $\\delta_n \\le \\delta_N$ и $\\delta_m \\le \\delta_N$, откуда $x_n, x_m \\in \\dot{B}_{\\delta_N}(a)$ и $|f(x_n) - f(x_m)| < \\frac{1}{N} < \\varepsilon$.",
          why: "Числовая последовательность $\\{f(x_n)\\}$ фундаментальна, значит по критерию Коши для последовательностей существует конечный предел $\\lim_{n \\to \\infty} f(x_n) = A \\in \\mathbb{R}$."
        },
        {
          action: "**Шаг 3 ($f(x) \\to A$):** для $\\varepsilon > 0$ берём $N_1$ (при всех $n \\ge N_1$ верно $|f(x_n) - A| < \\frac{\\varepsilon}{2}$) и $N_2$ ($\\frac{1}{N_2} < \\frac{\\varepsilon}{2}$). Полагаем $N = \\max\\{N_1, N_2\\}$ (если в определении предела последовательности писать строгое $n > N_1$, берут $N = \\max\\{N_1 + 1, N_2\\}$).",
          why: "Для любого $x \\in \\dot{B}_{\\delta_N}(a)$ обе точки $x$ и $x_N$ лежат в $\\dot{B}_{\\delta_N}(a)$, поэтому $|f(x) - A| \\le |f(x) - f(x_N)| + |f(x_N) - A| < \\frac{1}{N} + \\frac{\\varepsilon}{2} < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon$."
        }
      ],
      workedExample: {
        title: "Доказательство отсутствия предела функции Дирихле $\\mathcal{D}(x)$ в любой точке $a \\in \\mathbb{R}$",
        problem: "Показать через критерий Коши, что $\\lim_{x \\to a} \\mathcal{D}(x)$ не существует ни для какого $a \\in \\mathbb{R}$.",
        answer: "При $\\varepsilon_0 = 1$ в любой $\\dot{B}_\\delta(a)$ найдутся $x \\in \\mathbb{Q}$ и $y \\notin \\mathbb{Q}$ с $|\\mathcal{D}(x) - \\mathcal{D}(y)| = 1 \\ge \\varepsilon_0$."
      },
      steps: [
        {
          action: "Фиксируем произвольную точку $a \\in \\mathbb{R}$ и допуск $\\varepsilon_0 = 1$ (или $\\varepsilon_0 = 0.5$).",
          why: "Чтобы нарушить условие Коши, достаточно предъявить одно конкретное $\\varepsilon_0 > 0$, для которого оценка ломается при любом $\\delta > 0$."
        },
        {
          action: "Для любого $\\delta > 0$ выбираем в проколотой окрестности $\\dot{B}_\\delta(a)$ одно рациональное число $x \\in \\mathbb{Q}$ и одно иррациональное число $y \\in \\mathbb{R} \\setminus \\mathbb{Q}$.",
          why: "Оба множества $\\mathbb{Q}$ и $\\mathbb{R} \\setminus \\mathbb{Q}$ всюду плотны в $\\mathbb{R}$, поэтому любой непустой интервал $(a, a + \\delta)$ содержит и рациональные, и иррациональные точки."
        },
        {
          action: "Считаем разность значений: $|\\mathcal{D}(x) - \\mathcal{D}(y)| = |1 - 0| = 1 \\ge \\varepsilon_0$.",
          why: "Условие Коши нарушено — конечного предела не существует. Бесконечных пределов тоже нет, поскольку $0 \\le \\mathcal{D}(x) \\le 1$."
        }
      ],
      traps: [
        {
          title: "Путать в доказательстве сходимость $x_n$ и сходимость $f(x_n)$",
          detail: "В достаточности мы строим $\\delta_n$ так, что $f(x_n)$ оказывается фундаментальной, а сами аргументы $x_n$ вообще не обязаны сходиться к $a$ (радиусы $\\delta_n$ лишь убывают, но могут не стремиться к $0$)."
        },
        {
          title: "Думать, что критерий Коши проверяет бесконечные пределы",
          detail: "Критерий Коши равносилен существованию именно КОНЕЧНОГО предела $A \\in \\mathbb{R}$. Если $f(x) \\to +\\infty$, разности $|f(x) - f(y)|$ могут быть сколь угодно большими."
        }
      ],
      selfCheck: {
        question: "Запишите отрицание условия Коши с помощью кванторов.",
        answer: "$\\exists \\varepsilon > 0\\; \\forall \\delta > 0\\; \\exists x, y \\in \\dot{B}_\\delta(a):\\; |f(x) - f(y)| \\ge \\varepsilon$."
      }
    },
    {
      id: "mathan-10-c2",
      kind: "definition",
      title: "24 разновидности пределов (I–VI), целая часть $[x]$ и объединение сторон",
      prereqs: [
        { text: "Базовое определение конечного предела в точке $a \\in \\mathbb{R}$.", termId: "limit-func" },
        { text: "Понятие окрестности и проколотой окрестности.", termId: "neighborhood" }
      ],
      intuition:
        "Чтобы не зубрить 24 разных определения предела по отдельности, достаточно увидеть конструктор $6 \\times 4$. Первая половинка отвечает за то, «куда идёт $x$» (6 баз: точка $a$, справа $a+0$, слева $a-0$, $+\\infty$, $-\\infty$, $\\infty$ без знака), а вторая — за то, «куда уходит $f(x)$» (4 варианта: конечное $A$, $+\\infty$, $-\\infty$, $\\infty$). Двусторонний предел существует тогда и только тогда, когда оба односторонних существуют и совпадают.",
      visual: {
        type: "svg",
        caption: "Конструктор $6 \\times 4 = 24$ определений предела: 6 условий на аргумент $x$ комбинируются с 4 условиями на значение $f(x)$",
        content: `<svg viewBox="0 0 540 230" width="540" height="230" role="img" aria-label="Схема-конструктор 24 разновидностей предела функции">
  <rect x="8" y="8" width="524" height="214" rx="10" fill="#0d111a" stroke="#262e40"/>
  <text x="270" y="30" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">∀ε &gt; 0  ∃δ &gt; 0  ∀x ∈ [левый блок]  ⇒  [правый блок]</text>

  <!-- Левая колонка: 6 баз для x -->
  <rect x="22" y="42" width="236" height="168" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="140" y="62" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">6 баз для аргумента x</text>
  <text x="34" y="84" fill="#E5E7EB" font-size="11">I.   x → a        :  0 &lt; |x − a| &lt; δ</text>
  <text x="34" y="104" fill="#E5E7EB" font-size="11">II.  x → a + 0   :  a &lt; x &lt; a + δ</text>
  <text x="34" y="124" fill="#E5E7EB" font-size="11">III. x → a − 0   :  a − δ &lt; x &lt; a</text>
  <text x="34" y="144" fill="#E5E7EB" font-size="11">IV.  x → +∞     :  x &gt; δ</text>
  <text x="34" y="164" fill="#E5E7EB" font-size="11">V.   x → −∞     :  x &lt; −δ</text>
  <text x="34" y="184" fill="#E5E7EB" font-size="11">VI.  x → ∞      :  |x| &gt; δ</text>

  <!-- Стрелка между блоками -->
  <text x="270" y="132" fill="#F59E0B" font-size="18" font-weight="700" text-anchor="middle">⇒</text>

  <!-- Правая колонка: 4 ответа для f(x) -->
  <rect x="282" y="42" width="236" height="168" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="400" y="62" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">4 условия на значение f(x)</text>
  <text x="296" y="92" fill="#E5E7EB" font-size="11.5">.1  → A ∈ ℝ   :  |f(x) − A| &lt; ε</text>
  <text x="296" y="122" fill="#E5E7EB" font-size="11.5">.2  → +∞      :  f(x) &gt; ε</text>
  <text x="296" y="152" fill="#E5E7EB" font-size="11.5">.3  → −∞      :  f(x) &lt; −ε</text>
  <text x="296" y="182" fill="#E5E7EB" font-size="11.5">.4  → ∞       :  |f(x)| &gt; ε</text>
</svg>`
      },
      formal:
        "**Общая схема 24 определений:** $\\forall \\varepsilon > 0\\; \\exists \\delta > 0\\; \\forall x \\in E_\\delta:\\; P_\\varepsilon(f(x))$, где $E_\\delta$ — одна из 6 баз (I: $0<|x-a|<\\delta$; II: $a<x<a+\\delta$; III: $a-\\delta<x<a$; IV: $x>\\delta$; V: $x<-\\delta$; VI: $|x|>\\delta$), а $P_\\varepsilon$ — одно из 4 условий ($|f(x)-A|<\\varepsilon$, $f(x)>\\varepsilon$, $f(x)<-\\varepsilon$, $|f(x)|>\\varepsilon$).\n" +
        "**Целая часть (антье):** $[x] := \\max\\{p \\in \\mathbb{Z} : p \\le x\\}$. Основное неравенство: $[x] \\le x < [x] + 1$ (откуда $[x] > x - 1$).\n" +
        "**Связь двусторонних и односторонних пределов** (для любого $L \\in \\mathbb{R} \\cup \\{+\\infty, -\\infty, \\infty\\}$):\n" +
        "$$\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a+0} f(x) = \\lim_{x \\to a-0} f(x) = L$$\n" +
        "$$\\lim_{x \\to \\infty} f(x) = L \\iff \\lim_{x \\to +\\infty} f(x) = \\lim_{x \\to -\\infty} f(x) = L$$\n" +
        "Для всех **конечных** пределов типов I–VI сохраняются свойства $1^\\circ$–$8^\\circ$, теорема Гейне и критерий Коши.",
      symbolLegend: [
        { symbol: "$x \\to a + 0$, $x \\to a - 0$", meaning: "правосторонний ($x > a$) и левосторонний ($x < a$) подходы к точке $a$" },
        { symbol: "$x \\to \\infty$", meaning: "бесконечность без знака: оба хвоста $|x| > \\delta$ (внимание: в рукописи с доски могла быть описка $|x| < c$ — правильно $|x| > c$!)" },
        { symbol: "$[x]$", meaning: "целая часть числа $x$ (наибольшее целое $\\le x$, например $[-0.2] = -1$)" }
      ],
      workedExample: {
        title: "Проверка $\\lim_{x \\to \\infty}(-x^2) = -\\infty$ и пределов целой части $[x]$",
        problem:
          "Доказать по определению: 1) $\\lim_{x \\to \\infty} (-x^2) = -\\infty$ (тип VI.3); 2) для целого $a \\in \\mathbb{Z}$ $\\lim_{x \\to a-0} [x] = a - 1$ (тип III.1); 3) $\\lim_{x \\to +\\infty} [x] = +\\infty$ (тип IV.2).",
        answer: "1) $\\delta(\\varepsilon) = \\sqrt{\\varepsilon}$; 2) $\\delta = 1$; 3) $\\delta(\\varepsilon) = \\varepsilon + 1$."
      },
      steps: [
        {
          action: "Для $\\lim_{x \\to \\infty}(-x^2) = -\\infty$ фиксируем $\\varepsilon > 0$. Решаем неравенство $-x^2 < -\\varepsilon$: умножаем на $-1$ (знак меняется) $\\iff x^2 > \\varepsilon \\iff |x| > \\sqrt{\\varepsilon}$.",
          why: "Полагаем $\\delta(\\varepsilon) = \\sqrt{\\varepsilon} > 0$. Тогда для всех $|x| > \\delta$ (на обоих хвостах!) выполнено $-x^2 < -\\varepsilon$."
        },
        {
          action: "Для $\\lim_{x \\to a-0} [x] = a - 1$ ($a \\in \\mathbb{Z}$) фиксируем $\\varepsilon > 0$ и берём $\\delta = 1$. При $a - 1 < x < a$ имеем $[x] = a - 1$.",
          why: "Тогда $|[x] - (a - 1)| = |0| = 0 < \\varepsilon$ для всех $x \\in (a - 1, a)$."
        },
        {
          action: "Для $\\lim_{x \\to +\\infty} [x] = +\\infty$ фиксируем $\\varepsilon > 0$. Из $x < [x] + 1$ получаем $[x] > x - 1$. Полагаем $\\delta(\\varepsilon) = \\varepsilon + 1$.",
          why: "Тогда при любом $x > \\delta = \\varepsilon + 1$ имеем $[x] > x - 1 > (\\varepsilon + 1) - 1 = \\varepsilon$, что и требуется по типу IV.2."
        }
      ],
      traps: [
        {
          title: "Путать $\\lim_{x \\to \\infty} f(x)$ с $\\lim_{x \\to +\\infty} f(x)$",
          detail: "Бесконечность без знака $\\infty$ требует проверки ОБА хвоста ($+\\infty$ и $-\\infty$). Например, у $[x]$ при $x \\to +\\infty$ предел $+\\infty$, при $x \\to -\\infty$ предел $-\\infty$, поэтому $\\lim_{x \\to \\infty} [x] = \\infty$ (без знака!), но ни $+\\infty$, ни $-\\infty$ пределом при $x \\to \\infty$ не являются."
        },
        {
          title: "Считать $[-0.2] = 0$",
          detail: "Целая часть — наибольшее целое, НЕ превосходящее $x$, то есть округление всегда ВЛЕВО на числовой прямой: $[-0.2] = -1$, потому что $-1 \\le -0.2 < 0$."
        }
      ],
      selfCheck: {
        question: "Чему равны $\\lim_{x \\to 3+0} [x]$ и $\\lim_{x \\to 3-0} [x]$, и существует ли двусторонний $\\lim_{x \\to 3} [x]$?",
        answer: "Справа (на $(3, 4)$) $[x] = 3 \\to 3$; слева (на $(2, 3)$) $[x] = 2 \\to 2$. Так как $3 \\ne 2$, двустороннего предела при $x \\to 3$ не существует."
      }
    },
    {
      id: "mathan-10-c3",
      kind: "theorem",
      title: "Теорема 3.1: Предел композиции (замена переменной) и контрпример без $f(x) \\ne b$",
      prereqs: [
        { text: "Определение композиции отображений $(g \\circ f)(x) = g(f(x))$.", termId: "limit-func" },
        { text: "Критерий Коши (Теорема 2.2) и функции $x^2\\cos(1/x)$, $|\\operatorname{sign} y|$ из Лекции 9.", termId: "neighborhood" }
      ],
      intuition:
        "Замена переменной $y = f(x)$ в пределе $\\lim_{x \\to a} g(f(x))$ выглядит естественной: если внутри $f(x) \\to b$, хочется заменить всё внутреннее на $y$ и перейти к $\\lim_{y \\to b} g(y)$. Но есть критический нюанс: предел внешней функции $g(y)$ при $y \\to b$ НЕ смотрит на значение $g(b)$ в самом центре $b$. Если внутренняя функция $f(x)$ бесконечно много раз «наступает» ровно на точку $b$ рядом с $a$, композиция начинает хватать чужое значение $g(b)$, и предел может разрушиться. Поэтому теорема требует $f(x) \\ne b$ в проколотой окрестности $a$.",
      visual: {
        type: "svg",
        caption: "Цепочка отображений в Теореме 3.1: $f$ обязана переводить $\\dot{B}_\\gamma(a)$ в проколотую $\\dot{B}_\\delta(b)$ (не попадая в точку $b$!)",
        content: `<svg viewBox="0 0 540 175" width="540" height="175" role="img" aria-label="Схема теоремы о пределе композиции функций">
  <rect x="8" y="8" width="524" height="159" rx="10" fill="#0d111a" stroke="#262e40"/>
  <defs>
    <marker id="m10c3-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="m10c3-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#34D399"/>
    </marker>
  </defs>

  <!-- Блок 1 -->
  <rect x="22" y="34" width="136" height="76" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="90" y="58" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">x ∈ Ḃ_γ(a)</text>
  <text x="90" y="80" fill="#9CA3AF" font-size="10.5" text-anchor="middle">0 &lt; |x − a| &lt; γ</text>
  <text x="90" y="98" fill="#9CA3AF" font-size="10.5" text-anchor="middle">x → a</text>

  <!-- Стрелка f -->
  <line x1="158" y1="72" x2="198" y2="72" stroke="#60A5FA" stroke-width="2" marker-end="url(#m10c3-a)"/>
  <text x="178" y="62" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">f</text>

  <!-- Блок 2 -->
  <rect x="204" y="34" width="136" height="76" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="272" y="58" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">y = f(x) ∈ Ḃ_δ(b)</text>
  <text x="272" y="80" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">ОБЯЗАТЕЛЬНО y ≠ b!</text>
  <text x="272" y="98" fill="#9CA3AF" font-size="10.5" text-anchor="middle">0 &lt; |f(x) − b| &lt; δ</text>

  <!-- Стрелка g -->
  <line x1="340" y1="72" x2="380" y2="72" stroke="#34D399" stroke-width="2" marker-end="url(#m10c3-g)"/>
  <text x="360" y="62" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">g</text>

  <!-- Блок 3 -->
  <rect x="386" y="34" width="132" height="76" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.4"/>
  <text x="452" y="58" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">g(f(x)) ∈ B_ε(A)</text>
  <text x="452" y="80" fill="#9CA3AF" font-size="10.5" text-anchor="middle">|g(f(x)) − A| &lt; ε</text>
  <text x="452" y="98" fill="#9CA3AF" font-size="10.5" text-anchor="middle">g(f(x)) → A</text>

  <!-- Нижняя сноска -->
  <text x="270" y="142" fill="#9CA3AF" font-size="11" text-anchor="middle">Порядок подбора в доказательстве идёт справа налево: ε ──▶ δ(ε) ──▶ γ(δ)</text>
</svg>`
      },
      formal:
        "**Теорема 3.1 (О пределе композиции / замене переменной).** Пусть $a, b, A \\in \\mathbb{R}$, $\\dot{U}(a)$ и $\\dot{V}(b)$ — проколотые окрестности. Если:\n" +
        "1. $g: \\dot{V}(b) \\to \\mathbb{R}$ и $\\lim_{y \\to b} g(y) = A$;\n" +
        "2. $f: \\dot{U}(a) \\to \\dot{V}(b)$ (в частности, **$f(x) \\ne b$** при $x \\in \\dot{U}(a)$) и $\\lim_{x \\to a} f(x) = b$,\n\n" +
        "то существует предел сложной функции и он равен:\n" +
        "$$\\lim_{x \\to a} (g \\circ f)(x) = \\lim_{y \\to b} g(y) = A$$\n" +
        "*(Теорема переносится и на остальные типы пределов, например при $x \\to +\\infty$, $n = [x] \\to +\\infty$.)*",
      symbolLegend: [
        { symbol: "$g \\circ f$", meaning: "композиция функций: $(g \\circ f)(x) = g(f(x))$" },
        { symbol: "$f: \\dot{U}(a) \\to \\dot{V}(b)$", meaning: "образ проколотой окрестности $a$ лежит в проколотой окрестности $b$, то есть $f(x) \\ne b$" },
        { symbol: "$\\gamma = \\gamma(\\delta(\\varepsilon))$", meaning: "радиус вокруг $a$, подобранный по $\\delta$, который в свою очередь подобран по $\\varepsilon$" }
      ],
      proofSteps: [
        {
          action: "Фиксируем произвольное $\\varepsilon > 0$. Из $\\lim_{y \\to b} g(y) = A$ выбираем $\\delta = \\delta(\\varepsilon) > 0$ так, чтобы $\\dot{B}_\\delta(b) \\subseteq \\dot{V}(b)$ и $\\forall y \\in \\dot{B}_\\delta(b): |g(y) - A| < \\varepsilon$.",
          why: "Сначала определяем, насколько близко к $b$ должен подойти промежуточный аргумент $y$, чтобы внешняя функция $g(y)$ попала в $B_\\varepsilon(A)$."
        },
        {
          action: "Теперь из $\\lim_{x \\to a} f(x) = b$ для найденного $\\delta > 0$ (в роли «$\\varepsilon'$») выбираем $\\gamma = \\gamma(\\delta) > 0$ так, чтобы $\\dot{B}_\\gamma(a) \\subseteq \\dot{U}(a)$ и $\\forall x \\in \\dot{B}_\\gamma(a): |f(x) - b| < \\delta$.",
          why: "Это гарантирует, что $f(x)$ попадает в обычную окрестность $B_\\delta(b)$."
        },
        {
          action: "Используем условие $f: \\dot{U}(a) \\to \\dot{V}(b)$: так как $x \\in \\dot{B}_\\gamma(a) \\subseteq \\dot{U}(a)$, имеем $f(x) \\in \\dot{V}(b) = V(b) \\setminus \\{b\\}$, следовательно $f(x) \\ne b$.",
          why: "Вместе с $|f(x) - b| < \\delta$ это даёт $0 < |f(x) - b| < \\delta$, то есть $f(x) \\in \\dot{B}_\\delta(b)$."
        },
        {
          action: "Подставляем $y = f(x) \\in \\dot{B}_\\delta(b)$ в оценку первого шага: $\\forall x \\in \\dot{B}_\\gamma(a) \\implies |g(f(x)) - A| < \\varepsilon$.",
          why: "Мы нашли $\\gamma = \\gamma(\\varepsilon) > 0$ для любого $\\varepsilon > 0$, значит $\\lim_{x \\to a} g(f(x)) = A$."
        }
      ],
      workedExample: {
        title: "Пример $\\lim_{x \\to 0} \\frac{\\sin(px)}{x} = p$ и контрпример без $f(x) \\ne b$",
        problem:
          "1) Вычислить $\\lim_{x \\to 0} \\frac{\\sin(px)}{x}$ для $p \\in \\mathbb{R}$.\n" +
          "2) Показать, что для $f(x) = x^2 \\cos(1/x) \\to 0$ и $g(y) = |\\operatorname{sign} y| \\to 1$ ($y \\to 0$) предел $\\lim_{x \\to 0} g(f(x))$ НЕ существует.",
        answer: "1) $p$; 2) вдоль $x_n = \\frac{1}{\\frac{\\pi}{2}+\\pi n}$ имеем $g(f(x_n))=0$, а вдоль $y_n = \\frac{1}{2\\pi n}$ имеем $g(f(y_n))=1$."
      },
      steps: [
        {
          action: "При $p = 0$ дробь $\\frac{\\sin 0}{x} = 0 \\to 0 = p$. При $p \\ne 0$ пишем $\\frac{\\sin(px)}{x} = p \\cdot \\frac{\\sin(px)}{px}$ и делаем замену $y = f(x) = px$.",
          why: "При $x \\to 0$ имеем $y = px \\to 0$, и так как $p \\ne 0$, при всех $x \\ne 0$ выполнено $y = px \\ne 0$ ($f: \\mathbb{R}\\setminus\\{0\\} \\to \\mathbb{R}\\setminus\\{0\\}$). По Теореме 3.1 и первому замечательному пределу получаем $p \\cdot \\lim_{y \\to 0} \\frac{\\sin y}{y} = p \\cdot 1 = p$."
        },
        {
          action: "Для контрпримера берём $x_n = \\frac{1}{\\frac{\\pi}{2} + \\pi n} \\to 0$ и $y_n = \\frac{1}{2\\pi n} \\to 0$. В точках $x_n$ косинус равен $0$, поэтому $f(x_n) = 0$ и $g(f(x_n)) = |\\operatorname{sign} 0| = 0$.",
          why: "В любой сколь угодно малой $\\dot{B}_\\delta(0)$ попадаются нули функции $f$, то есть условие $f(x) \\ne 0$ нарушено."
        },
        {
          action: "В точках $y_n$ косинус равен $1$, поэтому $f(y_n) = y_n^2 > 0$ и $g(f(y_n)) = |\\operatorname{sign}(y_n^2)| = 1$. При $\\varepsilon_0 = 1$ имеем $|g(f(x_n)) - g(f(y_n))| = |0 - 1| = 1 \\ge \\varepsilon_0$.",
          why: "Условие Коши нарушено, значит $\\lim_{x \\to 0} g(f(x))$ не существует. *(Примечание к `Lec-10`, стр. 13: в последней строке доказательства Теоремы 3.1 в печатном тексте была мелкая опечатка $|(g\\circ f)(x)|$ вместо $|(g\\circ f)(x) - A|$.)*"
        }
      ],
      traps: [
        {
          title: "Забыть проверить условие $f(x) \\ne b$ при замене переменной",
          detail: "Если внешняя функция $g(y)$ непрерывна в $b$ (то есть $g(b) = A$), то условие $f(x) \\ne b$ можно снять. Но в общем случае (как с $|\\operatorname{sign} y|$) его пропуск приводит к ложному ответу."
        },
        {
          title: "«Вычёркивать» $\\sin$ без леммы об эквивалентных или замены переменной",
          detail: "Писать сразу $\\lim \\frac{\\sin px}{x} = \\lim \\frac{px}{x}$ без обоснования — типичная ошибка оформления на экзамене."
        }
      ],
      selfCheck: {
        question: "Если в контрпримере выше переопределить $g(0) = 1$ (сделать $g(y) \\equiv 1$ везде), будет ли существовать $\\lim_{x \\to 0} g(f(x))$?",
        answer: "Да, тогда $g(f(x)) \\equiv 1$ для всех $x \\ne 0$, и предел равен $1$, потому что $g$ стала непрерывной в нуле ($g(0) = \\lim_{y \\to 0} g(y) = 1$)."
      }
    },
    {
      id: "mathan-10-c4",
      kind: "proof",
      title: "Теорема 3.2: Второй замечательный предел $\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$ и 4 следствия",
      prereqs: [
        { text: "Определение числа $e := \\lim_{n \\to \\infty}\\left(1 + \\frac{1}{n}\\right)^n$ для натуральных $n \\in \\mathbb{N}$.", termId: "limit-seq" },
        { text: "Теорема о зажатой функции ($6^\\circ$), свойства целой части $[x]$ и замена переменной (Теорема 3.1).", termId: "second-remarkable" }
      ],
      intuition:
        "Определение числа $e$ даёт предел только по натуральным шагам $n = 1, 2, 3, \\dots$. Второй замечательный предел утверждает гораздо больше: вещественный аргумент $x \\in \\mathbb{R}$ может уходить и в $+\\infty$, и в $-\\infty$, проходя через все дроби и иррациональные числа, а выражение $\\left(1 + \\frac{1}{x}\\right)^x$ всё равно стремится к $e$. Из него в четыре строчки выводятся главные пределы для $\\ln(1+x)$, $e^x - 1$ и $(1+x)^\\alpha - 1$.",
      visual: {
        type: "svg",
        caption: "Двухэтапное доказательство второго замечательного предела: зажатие целой частью $[x]$ на $+\\infty$ и отражение $y = -x$ на $-\\infty$",
        content: `<svg viewBox="0 0 540 195" width="540" height="195" role="img" aria-label="Схема доказательства второго замечательного предела для +∞ и −∞">
  <rect x="8" y="8" width="524" height="179" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая ветка: x -> +infty -->
  <rect x="20" y="22" width="244" height="110" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="142" y="44" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">1. Случай x → +∞ (x &gt; 1)</text>
  <text x="142" y="68" fill="#E5E7EB" font-size="11" text-anchor="middle">[x] ≤ x &lt; [x] + 1</text>
  <text x="142" y="92" fill="#93C5FD" font-size="10.5" text-anchor="middle">(1 + 1/([x]+1))^[x] &lt; (1 + 1/x)^x</text>
  <text x="142" y="112" fill="#93C5FD" font-size="10.5" text-anchor="middle">&lt; (1 + 1/[x])^([x]+1)  ──▶  e</text>

  <!-- Правая ветка: x -> -infty -->
  <rect x="276" y="22" width="244" height="110" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="398" y="44" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">2. Случай x → −∞ (y = −x → +∞)</text>
  <text x="398" y="68" fill="#E5E7EB" font-size="11" text-anchor="middle">(1 − 1/y)^(−y) = (y/(y−1))^y</text>
  <text x="398" y="92" fill="#FCD34D" font-size="10.5" text-anchor="middle">= (1 + 1/(y−1))^(y−1) · (1 + 1/(y−1))</text>
  <text x="398" y="112" fill="#6EE7B7" font-size="10.5" text-anchor="middle">Замена t = y − 1 → +∞  ──▶  e · 1 = e</text>

  <!-- Нижний объединяющий блок -->
  <rect x="96" y="144" width="348" height="32" rx="7" fill="#1c2231" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="270" y="164" fill="#93C5FD" font-size="11.5" font-weight="600" text-anchor="middle">3. Объединение: δ = max{δ₁, δ₂} ⇒ lim_{x → ∞} (1 + 1/x)^x = e</text>
</svg>`
      },
      formal:
        "**Теорема 3.2 (Второй замечательный предел):**\n" +
        "$$\\lim_{x \\to \\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$$\n" +
        "**Утверждение 3.5 (Четыре следствия при $x \\to 0$, $\\alpha \\in \\mathbb{R}$):**\n" +
        "- **а)** $\\lim_{x \\to 0} (1 + x)^{1/x} = e$\n" +
        "- **б)** $\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1$\n" +
        "- **в)** $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$\n" +
        "- **г)** $\\lim_{x \\to 0} \\frac{(1 + x)^\\alpha - 1}{x} = \\alpha$\n" +
        "*(Переходы, отмеченные `(!)` в доказательствах б)–г), опираются на непрерывность $\\ln x$ и $e^x$, строго доказываемую в Лекции 11.)*",
      symbolLegend: [
        { symbol: "$x \\to \\infty$", meaning: "вещественный аргумент уходит в бесконечность по модулю ($x \\to +\\infty$ и $x \\to -\\infty$)" },
        { symbol: "$\\alpha \\in \\mathbb{R}$", meaning: "произвольный вещественный показатель степени (включая дроби, корни и отрицательные числа)" }
      ],
      proofSteps: [
        {
          action: "**Случай $x \\to +\\infty$:** для $x > 1$ из $[x] \\le x < [x] + 1$ получаем $\\frac{1}{[x]+1} < \\frac{1}{x} \\le \\frac{1}{[x]}$. Уменьшая основание ($>1$) и показатель слева, увеличивая справа: $\\left(1 + \\frac{1}{[x]+1}\\right)^{[x]} < \\left(1 + \\frac{1}{x}\\right)^x < \\left(1 + \\frac{1}{[x]}\\right)^{[x]+1}$.",
          why: "Делая замену $n = [x] \\to +\\infty$ ($n \\in \\mathbb{N}$, проверено: для любого $N$ при $x > N + 1$ имеем $[x] > x - 1 > N$), находим пределы краёв: $\\left(1+\\frac{1}{n}\\right)^{n+1} = \\left(1+\\frac{1}{n}\\right)^n\\left(1+\\frac{1}{n}\\right) \\to e \\cdot 1 = e$ и $\\left(1+\\frac{1}{n+1}\\right)^n = \\left(1+\\frac{1}{n+1}\\right)^{n+1}\\left(1+\\frac{1}{n+1}\\right)^{-1} \\to e \\cdot 1 = e$. По зажатой функции предел на $+\\infty$ равен $e$."
        },
        {
          action: "**Случай $x \\to -\\infty$:** делаем замену $y = -x \\to +\\infty$ ($y > 1$). Преобразуем степень: $\\left(1 - \\frac{1}{y}\\right)^{-y} = \\left(\\frac{y-1}{y}\\right)^{-y} = \\left(\\frac{y}{y-1}\\right)^y = \\left(1 + \\frac{1}{y-1}\\right)^y$.",
          why: "Разделяем показатель $y = (y-1) + 1$ и делаем замену $t = y - 1 \\to +\\infty$: $\\left(1 + \\frac{1}{t}\\right)^t \\cdot \\left(1 + \\frac{1}{t}\\right) \\to e \\cdot 1 = e$ по уже доказанному первому случаю."
        },
        {
          action: "**Объединение ($x \\to \\infty$):** для $\\varepsilon > 0$ берём $\\delta_1$ (из $+\\infty$) и $\\delta_2$ (из $-\\infty$) и полагаем $\\delta = \\max\\{\\delta_1, \\delta_2\\}$.",
          why: "Тогда при $|x| > \\delta$ выполняется либо $x > \\delta_1$, либо $x < -\\delta_2$, и в обоих случаях $\\left|(1+1/x)^x - e\\right| < \\varepsilon$."
        },
        {
          action: "**Следствия а)–г):** а) замена $y = 1/x \\to \\infty$; б) $\\frac{\\ln(1+x)}{x} = \\ln\\left((1+x)^{1/x}\\right) \\stackrel{(!)}{\\to} \\ln e = 1$; в) замена $y = e^x - 1 \\stackrel{(!)}{\\to} 0$ ($y \\ne 0$, $x = \\ln(1+y)$) даёт $\\frac{y}{\\ln(1+y)} \\to 1$; г) при $\\alpha \\ne 0$ пишем $\\frac{(1+x)^\\alpha - 1}{x} = \\frac{e^{\\alpha\\ln(1+x)} - 1}{\\alpha\\ln(1+x)} \\cdot \\alpha \\frac{\\ln(1+x)}{x} \\to 1 \\cdot \\alpha = \\alpha$.",
          why: "В п. а) проколотая окрестность нуля переходит сразу в оба хвоста $\\pm\\infty$, поэтому здесь принципиально нужен именно предел при $x \\to \\infty$ без знака!"
        }
      ],
      workedExample: {
        title: "Вычисление $\\lim_{x \\to 0} \\frac{\\sqrt[3]{1 + 2x} - 1}{x}$ через следствие г)",
        problem: "Вычислить $\\lim_{x \\to 0} \\frac{\\sqrt[3]{1 + 2x} - 1}{x}$ с помощью Утверждения 3.5 г) и замены переменной.",
        answer: "$\\frac{2}{3}$."
      },
      steps: [
        {
          action: "Переписываем корень как степень: $\\sqrt[3]{1 + 2x} = (1 + 2x)^{1/3}$, то есть показатель $\\alpha = \\frac{1}{3}$, а под степенью стоит $1 + 2x$.",
          why: "Чтобы применить формулу $\\lim_{y \\to 0} \\frac{(1+y)^\\alpha - 1}{y} = \\alpha$, в знаменателе должно стоять то же $2x$, что и внутри скобки."
        },
        {
          action: "Домножаем числитель и знаменатель на $2$: $\\frac{(1 + 2x)^{1/3} - 1}{x} = 2 \\cdot \\frac{(1 + 2x)^{1/3} - 1}{2x}$.",
          why: "Делаем замену $y = 2x$: при $x \\to 0$ имеем $y \\to 0$ и $y \\ne 0$ при $x \\ne 0$."
        },
        {
          action: "Переходим к пределу: $2 \\cdot \\lim_{y \\to 0} \\frac{(1 + y)^{1/3} - 1}{y} = 2 \\cdot \\frac{1}{3} = \\frac{2}{3}$.",
          why: "Применили Теорему 3.1 о замене переменной и Утверждение 3.5 г) при $\\alpha = 1/3$."
        }
      ],
      traps: [
        {
          title: "Путать определение числа $e$ и второй замечательный предел",
          detail: "В определении числа $e = \\lim_{n \\to \\infty}(1 + 1/n)^n$ аргумент $n$ пробегает только $\\mathbb{N}$. Второй замечательный предел работает для всех $x \\in \\mathbb{R}$ при $x \\to \\infty$ (включая отрицательный хвост!)."
        },
        {
          title: "Забывать отдельный случай $\\alpha = 0$ в доказательстве следствия г)",
          detail: "В доказательстве г) мы делим на $\\alpha\\ln(1+x)$, что законно только при $\\alpha \\ne 0$. Случай $\\alpha = 0$ нужно закрыть отдельно: $(1+x)^0 - 1 = 0 \\to 0 = \\alpha$."
        }
      ],
      selfCheck: {
        question: "Почему для вывода $\\lim_{x \\to 0} (1 + x)^{1/x} = e$ недостаточно знать предел $\\lim_{x \\to +\\infty} (1 + 1/x)^x = e$?",
        answer: "Потому что при $x \\to 0 - 0$ (слева от нуля) величина $y = 1/x$ уходит в $-\\infty$, а не в $+\\infty$. Нужен полный предел при $x \\to \\infty$ (на обоих хвостах)."
      }
    },
    {
      id: "mathan-10-c5",
      kind: "definition",
      title: "Символ «о-малое» ($o(g(x))$) и эквивалентные функции ($f \\sim g$)",
      prereqs: [
        { text: "Четыре следствия второго замечательного предела и первый замечательный предел.", termId: "second-remarkable" },
        { text: "Понятие бесконечно малой функции при $x \\to a$.", termId: "infinitesimal" }
      ],
      intuition:
        "Когда две функции одновременно стремятся к $0$ (или к $\\infty$), нам важно сравнить их «скорости». Запись $f(x) = o(g(x))$ означает, что $f(x)$ бесконечно мельче (пренебрежимо мала) по сравнению с $g(x)$ — как $x^2 = 0.0001$ на фоне $x = 0.01$ при $x = 0.01$. Запись $f(x) \\sim g(x)$ означает, что в пределе они ведут себя одинаково (их отношение стремится к $1$). Главное помнить: знак `$=$` в $f(x) = o(g(x))$ односторонний и означает принадлежность классу функций, а не точное равенство.",
      visual: {
        type: "svg",
        caption: "Иерархия степеней в терминах $o$-малого меняется на противоположную при смене базы предела ($x \\to 0$ vs $x \\to \\infty$)",
        content: `<svg viewBox="0 0 540 185" width="540" height="185" role="img" aria-label="Сравнение степеней через о-малое при x к 0 и x к бесконечности">
  <rect x="8" y="8" width="524" height="169" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Верхняя панель: x -> 0 -->
  <rect x="22" y="22" width="496" height="62" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="38" y="44" fill="#93C5FD" font-size="12" font-weight="700">При x → 0 (высокая степень — мельче!):</text>
  <text x="38" y="68" fill="#E5E7EB" font-size="12">x³ = o(x²),   x² = o(x),   x·√|x| = o(x)     (при x = 0.01:  x³ = 10⁻⁶ ≪ x² = 10⁻⁴ ≪ x = 10⁻²)</text>

  <!-- Нижняя панель: x -> infty -->
  <rect x="22" y="98" width="496" height="62" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="38" y="120" fill="#FCD34D" font-size="12" font-weight="700">При x → ∞ (низкая степень — мельче!):</text>
  <text x="38" y="144" fill="#E5E7EB" font-size="12">1 = o(x),   x = o(x²),   x² = o(x³)     (при x = 100:  x = 10² ≪ x² = 10⁴ ≪ x³ = 10⁶)</text>
</svg>`
      },
      formal:
        "Пусть $g(x) \\ne 0$ в некоторой проколотой окрестности $\\dot{U}(a)$.\n" +
        "1. **Определение ($o$-малое):** $f(x) = o(g(x))$ при $x \\to a$, если $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = 0$.\n" +
        "   Эквивалентная запись без деления: $f(x) = \\alpha(x) \\cdot g(x)$, где $\\lim_{x \\to a} \\alpha(x) = 0$.\n" +
        "2. **Определение (эквивалентность):** $f(x) \\sim g(x)$ при $x \\to a$, если $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = 1$.\n" +
        "3. **Таблица базовых эквивалентностей при $x \\to 0$:**\n" +
        "   - $\\sin x \\sim x$\n" +
        "   - $\\ln(1 + x) \\sim x$\n" +
        "   - $e^x - 1 \\sim x$\n" +
        "   - $(1 + x)^\\alpha - 1 \\sim \\alpha x$ (при $\\alpha \\ne 0$); также $(1 + x)^\\alpha \\sim 1 + \\alpha x$ (при любом $\\alpha \\in \\mathbb{R}$, так как обе части $\\to 1$).",
      symbolLegend: [
        { symbol: "$f(x) = o(g(x))$", meaning: "$f$ бесконечно мала по сравнению с $g$ при указанной базе $x \\to a$" },
        { symbol: "$f(x) \\sim g(x)$", meaning: "функции эквивалентны при $x \\to a$ (предел их отношения равен $1$)" }
      ],
      workedExample: {
        title: "Проверка $o$-малого и демонстрация несимметричности записи $o(x)$",
        problem:
          "Проверить при $x \\to 0$, что $x^2 = o(x)$ и $x\\sqrt{|x|} = o(x)$, и объяснить, почему нельзя писать $o(x) = x^2$.",
        answer: "Обе функции имеют вид $\\alpha(x) \\cdot x$ с $\\alpha(x) \\to 0$, но $x^2 \\ne x\\sqrt{|x|}$, поэтому $o(x)$ — это целый класс функций, а не одна формула."
      },
      steps: [
        {
          action: "Для $f_1(x) = x^2$ выносим $x$: $x^2 = x \\cdot x$. Множитель $\\alpha_1(x) = x \\to 0$ при $x \\to 0$.",
          why: "По эквивалентной форме определения это доказывает $x^2 = o(x)$ при $x \\to 0$."
        },
        {
          action: "Для $f_2(x) = x\\sqrt{|x|}$ выносим $x$: $x\\sqrt{|x|} = \\sqrt{|x|} \\cdot x$. Множитель $\\alpha_2(x) = \\sqrt{|x|} \\to 0$ при $x \\to 0$.",
          why: "Следовательно, $x\\sqrt{|x|} = o(x)$ при $x \\to 0$."
        },
        {
          action: "Сравниваем: если бы знак `$=$` был симметричным, из $x^2 = o(x)$ и $x\\sqrt{|x|} = o(x)$ следовало бы $x^2 = x\\sqrt{|x|}$, что неверно (например, при $x = 4$: $16 \\ne 8$).",
          why: "Запись $f = o(g)$ читается строго слева направо: «$f$ принадлежит классу $o(g)$»."
        }
      ],
      traps: [
        {
          title: "Забывать указывать базу предела ($x \\to 0$ или $x \\to \\infty$)",
          detail: "Выражение «$x^2 = o(x)$» без указания базы бессмысленно: при $x \\to 0$ это правда, а при $x \\to \\infty$ всё наоборот ($x = o(x^2)$)."
        },
        {
          title: "Писать $(1 + x)^\\alpha - 1 \\sim \\alpha x$ при $\\alpha = 0$",
          detail: "При $\\alpha = 0$ справа стоит тождественный ноль, а делить на $g(x) \\equiv 0$ в определении эквивалентности запрещено."
        }
      ],
      selfCheck: {
        question: "Верно ли, что $x^3 + 5x^2 = o(x)$ при $x \\to 0$?",
        answer: "Да: $\\frac{x^3 + 5x^2}{x} = x^2 + 5x \\to 0$ при $x \\to 0$."
      }
    },
    {
      id: "mathan-10-c6",
      kind: "theorem",
      title: "Лемма о замене на эквивалентную в произведениях/частных и запрет в суммах",
      prereqs: [
        { text: "Определение эквивалентности $f(x) \\sim g(x)$ при $x \\to a$.", termId: "equiv-funcs" },
        { text: "Таблица базовых эквивалентностей при $x \\to 0$.", termId: "little-o" }
      ],
      intuition:
        "Лемма о замене на эквивалентную — главный ускоритель счёта пределов: любой множитель или делитель под знаком предела можно заменить на более простую эквивалентную функцию (например, $\\sin(x^2)$ на $x^2$). Но эта «волшебная палочка» работает ТОЛЬКО для произведений и частных! В суммах и разностях главные части могут взаимно уничтожиться (как в $x - \\sin x$), и тогда весь ответ зависит от отброшенных мелких хвостов.",
      visual: {
        type: "svg",
        caption: "Правило безопасности эквивалентностей: зелёный свет в произведениях/частных, красный свет в суммах и разностях",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Разрешённые и запрещённые замены на эквивалентные функции">
  <rect x="8" y="8" width="524" height="174" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: МОЖНО -->
  <rect x="20" y="22" width="244" height="146" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="142" y="46" fill="#6EE7B7" font-size="12.5" font-weight="700" text-anchor="middle">МОЖНО (× и ÷)</text>
  <text x="142" y="74" fill="#E5E7EB" font-size="11.5" text-anchor="middle">f(x) ~ g(x)  ⇒</text>
  <text x="142" y="98" fill="#6EE7B7" font-size="11.5" text-anchor="middle">lim f(x)·h(x) = lim g(x)·h(x)</text>
  <text x="142" y="120" fill="#6EE7B7" font-size="11.5" text-anchor="middle">lim f(x)/h(x) = lim g(x)/h(x)</text>
  <text x="142" y="150" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Пример: sin(px)/x → px/x = p</text>

  <!-- Правая панель: НЕЛЬЗЯ -->
  <rect x="276" y="22" width="244" height="146" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.5"/>
  <text x="398" y="46" fill="#FCA5A5" font-size="12.5" font-weight="700" text-anchor="middle">ЗАПРЕЩЕНО (+ и −)</text>
  <text x="398" y="74" fill="#E5E7EB" font-size="11.5" text-anchor="middle">lim (x − sin x) / x³  (x → 0)</text>
  <text x="398" y="100" fill="#FCA5A5" font-size="11" text-anchor="middle">Ложная замена: (x − x)/x³ = 0 ✗</text>
  <text x="398" y="124" fill="#6EE7B7" font-size="11" text-anchor="middle">Настоящий ответ: 1/6 ✓</text>
  <text x="398" y="150" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Нужны асимптотики (Лекция 11)!</text>
</svg>`
      },
      formal:
        "**Лемма (О замене эквивалентного множителя).** Если $f(x) \\sim g(x)$ при $x \\to a$, то для любой функции $h(x)$:\n" +
        "$$\\lim_{x \\to a} f(x) h(x) = \\lim_{x \\to a} g(x) h(x)$$\n" +
        "(при условии, что хотя бы один из этих пределов существует — конечный или бесконечный). Аналогично при замене делителя (если знаменатель не равен $0$ в $\\dot{U}(a)$).\n" +
        "**Запрет:** в суммах и разностях $f(x) \\pm h(x)$ заменять слагаемые на эквивалентные в общем случае **нельзя**.",
      symbolLegend: [
        { symbol: "$f(x)h(x) = \\frac{f(x)}{g(x)} g(x)h(x)$", meaning: "ключевое тождество доказательства леммы: множитель $\\frac{f}{g} \\to 1$" }
      ],
      proofSteps: [
        {
          action: "Пусть существует предел $\\lim_{x \\to a} g(x) h(x) = L$. Поскольку $f \\sim g$, в некоторой $\\dot{U}(a)$ выполнено $g(x) \\ne 0$, поэтому домножим и разделим на $g(x)$: $f(x) h(x) = \\frac{f(x)}{g(x)} \\cdot g(x) h(x)$.",
          why: "Первый множитель $\\frac{f(x)}{g(x)} \\to 1$ по определению эквивалентности."
        },
        {
          action: "Для конечного $L$ по арифметике пределов $8^\\circ$: $\\lim_{x \\to a} f(x) h(x) = 1 \\cdot L = L$. (Для бесконечного $L$ отношение $\\frac{f}{g} \\in (\\frac{1}{2}, \\frac{3}{2})$ вблизи $a$, что сохраняет знак и уход в $\\pm\\infty$ или $\\infty$.)",
          why: "Обратное направление (если существует $\\lim f h$) доказывается так же, используя $g h = \\frac{g}{f} \\cdot f h$ и $\\frac{g}{f} \\to 1$."
        }
      ],
      workedExample: {
        title: "Разбор предела $L = \\lim_{x \\to 0} \\frac{\\ln(\\cos x)}{\\sin(x^2)}$",
        problem: "Вычислить $L = \\lim_{x \\to 0} \\frac{\\ln(\\cos x)}{\\sin(x^2)}$, приведя числитель к виду $\\ln(1 + u)$.",
        answer: "$L = -\\frac{1}{2}$."
      },
      steps: [
        {
          action: "Вблизи $x = 0$ имеем $\\cos x > 0$, поэтому записываем $\\cos x = (\\cos^2 x)^{1/2} = (1 - \\sin^2 x)^{1/2}$ и выносим степень из-под логарифма: $\\ln(\\cos x) = \\frac{1}{2} \\ln(1 - \\sin^2 x)$.",
          why: "У нас нет табличной эквивалентности для $\\ln(\\cos x)$, но есть $\\ln(1 + y) \\sim y$ при $y \\to 0$."
        },
        {
          action: "В числителе делаем замену $y = -\\sin^2 x$: при $x \\to 0$ имеем $y \\to 0$ и $y \\ne 0$ в малой $\\dot{B}_\\delta(0)$, поэтому $\\ln(1 - \\sin^2 x) \\sim -\\sin^2 x$.",
          why: "Далее $\\frac{-\\sin^2 x}{-x^2} = \\left(\\frac{\\sin x}{x}\\right)^2 \\to 1^2 = 1$, значит $-\\sin^2 x \\sim -x^2$."
        },
        {
          action: "В знаменателе при $x \\to 0$ имеем $x^2 \\to 0$ и $x^2 > 0$, поэтому $\\sin(x^2) \\sim x^2$.",
          why: "Теперь у нас чистое частное — применяем лемму о замене целиком числителя и знаменателя."
        },
        {
          action: "Подставляем эквивалентные: $L = \\lim_{x \\to 0} \\frac{1}{2} \\cdot \\frac{-x^2}{x^2} = -\\frac{1}{2}$.",
          why: "Внутри разности $1 - \\sin^2 x$ мы замену НЕ делали — мы заменили весь логарифм целиком как множитель."
        }
      ],
      traps: [
        {
          title: "Заменять $\\sin x$ на $x$ в $\\frac{x - \\sin x}{x^3}$ или $\\sqrt{x^2 + x}$ на $x$ в разности $\\sqrt{x^2 + x} - x$",
          detail: "В обоих случаях в числителе стоит разность! Официальный контрпример Чистякова (п. 4.10): при $x \\to +\\infty$ верно $\\sqrt{x^2 + x} \\sim x$, но $\\lim_{x \\to +\\infty}(\\sqrt{x^2 + x} - x) = \\lim_{x \\to +\\infty} \\frac{x}{\\sqrt{x^2 + x} + x} = \\frac{1}{2} \\ne 0 = \\lim_{x \\to +\\infty}(x - x)$."
        },
        {
          title: "Заменять $\\cos x$ на $1$ в числителе $\\frac{\\ln(\\cos x)}{\\sin(x^2)}$",
          detail: "Подставлять $\\cos x \\sim 1$ внутрь логарифма нельзя — получится $\\ln 1 = 0$ и ложный ответ $0$ вместо $-\\frac{1}{2}$."
        }
      ],
      selfCheck: {
        question: "Можно ли при $x \\to 0$ вычислить $\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\ln(1 + 5x)}$ через замену на эквивалентные? Чему он равен?",
        answer: "Да, здесь чистое частное: $e^{3x} - 1 \\sim 3x$ и $\\ln(1 + 5x) \\sim 5x$, поэтому предел равен $\\lim_{x \\to 0} \\frac{3x}{5x} = \\frac{3}{5}$."
      }
    }
  ]
});
