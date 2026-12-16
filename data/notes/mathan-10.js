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
      examRef: "Вопрос 24 • с док-вом",
      proofIdea: "«⇒» через неравенство треугольника $|f(x')-f(x'')| \\le |f(x')-A| + |f(x'')-A| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2}$; «⇐» через Гейне: берём $x_n \\to a$, получаем последовательность Коши $f(x_n) \\to A$, затем проверяем, что предел $A$ не зависит от выбора $x_n$.",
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
          action: "**Необходимость ($\\implies$, приём $\\varepsilon/2$):** пусть $\\lim_{x \\to a} f(x) = A \\in \\mathbb{R}$ и дано $\\varepsilon > 0$. В определении предела константа перед $\\varepsilon$ ($\\varepsilon/2$, $2\\varepsilon$, $100\\varepsilon$) не меняет сути, поэтому для $\\frac{\\varepsilon}{2} > 0$ найдётся $\\delta > 0$: $\\forall z \\in \\dot{B}_\\delta(a) \\implies |f(z) - A| < \\frac{\\varepsilon}{2}$.",
          why: "Тогда для любых $x, y \\in \\dot{B}_\\delta(a)$ раскладываем разность через $A$ и применяем неравенство треугольника: $|f(x) - f(y)| = |(f(x) - A) + (A - f(y))| \\le |f(x) - A| + |f(y) - A| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon$."
        },
        {
          action: "**Достаточность ($\\impliedby$), шаг 1 (путь лекции):** строим строго убывающую последовательность радиусов $\\delta_1 > \\delta_2 > \\dots > 0$ ($\\dot{B}_{\\delta_1}(a) \\subseteq \\dot{W}(a)$), такую что для каждого $n \\in \\mathbb{N}$: $\\forall x, y \\in \\dot{B}_{\\delta_n}(a) \\implies |f(x) - f(y)| < \\frac{1}{n}$. Из каждой $\\dot{B}_{\\delta_n}(a)$ выбираем по одной точке $x_n$.",
          why: "При переходе от $n-1$ к $n$ уменьшение радиуса сохраняет неравенство, поэтому всегда можно выбрать $\\delta_n < \\delta_{n-1}$. Стремление $\\delta_n \\to 0$ здесь даже не требуется."
        },
        {
          action: "**Шаг 2 (сходимость $\\{f(x_n)\\}$):** для произвольного $\\varepsilon > 0$ по аксиоме Архимеда берём $N \\in \\mathbb{N}$ с $\\frac{1}{N} < \\varepsilon$. Тогда для любых $n, m \\ge N$ имеем $\\delta_n \\le \\delta_N$ и $\\delta_m \\le \\delta_N$, откуда $x_n, x_m \\in \\dot{B}_{\\delta_N}(a)$ и $|f(x_n) - f(x_m)| < \\frac{1}{N} < \\varepsilon$.",
          why: "Числовая последовательность $\\{f(x_n)\\}$ фундаментальна, значит по критерию Коши для последовательностей существует конечный предел $\\lim_{n \\to \\infty} f(x_n) = A \\in \\mathbb{R}$."
        },
        {
          action: "**Шаг 3 ($f(x) \\to A$):** для $\\varepsilon > 0$ берём $N_1$ (при всех $n \\ge N_1$ верно $|f(x_n) - A| < \\frac{\\varepsilon}{2}$) и $N_2$ ($\\frac{1}{N_2} < \\frac{\\varepsilon}{2}$). Полагаем $N = \\max\\{N_1, N_2\\}$ (если в определении предела последовательности писать строгое $n > N_1$, берут $N = \\max\\{N_1 + 1, N_2\\}$).",
          why: "Для любого $x \\in \\dot{B}_{\\delta_N}(a)$ обе точки $x$ и $x_N$ лежат в $\\dot{B}_{\\delta_N}(a)$, поэтому $|f(x) - A| \\le |f(x) - f(x_N)| + |f(x_N) - A| < \\frac{1}{N} + \\frac{\\varepsilon}{2} < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon$."
        },
        {
          action: "**Альтернативная достаточность через Гейне и приём «перемешивания»:** если для любой $x_n \\to a$ ($x_n \\ne a$) мы показали по критерию Коши для последовательностей, что $f(x_n) \\to A$, доказательство ещё НЕ закончено — нужно доказать, что предел $A$ один и тот же для всех последовательностей.",
          why: "Предположим от противного, что для другой $x_n' \\to a$ ($x_n' \\ne a$) имеем $f(x_n') \\to B \\ne A$. Склеиваем общую последовательность $\\{x_1, x_1', x_2, x_2', \\dots\\} \\to a$: по доказанному значения $f$ на ней должны сходиться, но у неё два разных частичных предела $A$ и $B$, значит она расходится — противоречие!"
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
        },
        {
          title: "Остановиться в доказательстве через Гейне, не доказав общность предела $A$",
          detail: "Если показать только, что $f(x_n)$ сходится для каждой $x_n \\to a$, у разных последовательностей теоретически могли бы быть разные пределы $A$ и $B$. Обязательно закрывай этот шаг приёмом «перемешивания» $\\{x_1, x_1', x_2, x_2', \\dots\\}$."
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
      examRef: "Вопрос 25",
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
        },
        {
          title: "Воспринимать $f(x_0 - 0)$ или $f(5 - 0)$ как вычитание нуля",
          detail: "Запись $f(x_0 - 0)$ — это не арифметика, а условное обозначение левого предела $\\lim_{x \\to x_0 - 0} f(x)$. В частности, запись $+\\infty - 0$ (подход к $+\\infty$ слева) означает просто $+\\infty$."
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
      examRef: "Вопрос 26 • с док-вом",
      proofIdea: "Склеиваем два определения предела по цепочке $\\varepsilon \\xrightarrow{g} \\delta \\xrightarrow{f} \\gamma$: условие $f(x) \\ne b$ гарантирует, что $y = f(x)$ попадает именно в проколотую окрестность $\\dot B_\\delta(b)$.",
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
          action: "Теперь из $\\lim_{x \\to a} f(x) = b$ для найденного $\\delta > 0$ (в роли «$\\varepsilon'$») выбираем $\\gamma = \\gamma(\\delta) > 0$ так, чтобы $\\dot{B}_\\gamma(a) \\subseteq \\dot{U}(a)$ и $\\forall x \\in \\dot{B}_\\gamma(a): |f(x) - b| < \\delta$. При необходимости **уменьшаем $\\gamma$** так, чтобы $\\dot{B}_\\gamma(a)$ целиком попала в ту проколотую окрестность, где $f(x) \\ne b$.",
          why: "Склейка трёх окрестностей $\\varepsilon \\to \\delta \\to \\gamma$ требует, чтобы $f(x)$ не просто попала в $B_\\delta(b)$, но и не равнялась $b$."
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
          title: "Забыть проверить условие $f(x) \\ne b$ при замене переменной («ожидание vs реальность»)",
          detail: "Из $\\lim_{x \\to x_0} f(x) = y_0$ и $\\lim_{y \\to y_0} g(y) = A$ НЕ следует $\\lim_{x \\to x_0} g(f(x)) = A$! Простейший классический контрпример: $f(x) \\equiv 0$ ($\\lim_{x \\to 0} f(x) = 0$), а $g(y) = 1$ при $y \\ne 0$ и $g(0) = 0$ ($\\lim_{y \\to 0} g(y) = 1$). Тогда $g(f(x)) = g(0) \\equiv 0 \\to 0 \\ne 1$. Снять условие $f(x) \\ne y_0$ можно только если внешняя функция $g$ непрерывна в $y_0$ (Лекция 12)."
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
      examRef: "Вопрос 27 • с док-вом",
      proofIdea: "На $+\\infty$ зажимаем $(1+1/x)^x$ через целую часть $[x] \\le x < [x]+1$ и двух милиционеров; на $-\\infty$ отражаем $y = -x \\to +\\infty$ и сводим к $t = y - 1 \\to +\\infty$; затем склеиваем через $\\delta = \\max\\{\\delta_1, \\delta_2\\}$.",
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
      examRef: "Вопрос 28",
      title: "Символ «о-малое» ($o(g(x))$) и эквивалентные функции ($f \\sim g$)",
      prereqs: [
        { text: "Четыре следствия второго замечательного предела и первый замечательный предел.", termId: "second-remarkable" },
        { text: "Понятие бесконечно малой функции при $x \\to a$.", termId: "infinitesimal" }
      ],
      intuition:
        "Когда две функции одновременно стремятся к $0$ (или к $\\infty$), нам важно сравнить их «скорости». Запись $f(x) = o(g(x))$ означает, что $f(x)$ — это пренебрежимо малый «добавочек», стремящийся к нулю быстрее $g(x)$ (как $x^2 = 0.0001$ на фоне $x = 0.01$ при $x = 0.01$; а запись $f(x) = o(1)$ — просто синоним бесконечно малой функции). Запись $f(x) \\sim g(x)$ означает, что в пределе они ведут себя одинаково. Главное помнить: знак `$=$` в $f(x) = o(g(x))$ односторонний (принадлежность классу), а любые термины БМФ, ББФ, $O$, $o$, $\\sim$ имеют смысл ТОЛЬКО с указанием базы $x \\to a$.",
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
          detail: "Термины БМФ, ББФ, $O$, $o$, $\\sim$ без базы бессмысленны: например, $f(x) = \\frac{1}{x}$ является одновременно БМФ при $x \\to +\\infty$ и ББФ при $x \\to 0$, а $x^2 = o(x)$ верно при $x \\to 0$, но неверно при $x \\to \\infty$."
        },
        {
          title: "Определять эквивалентность $f \\sim g$ только через дробь $\\lim \\frac{f}{g} = 1$",
          detail: "Если $g(x)$ может обращаться в ноль в проколотой окрестности точки $a$, дробь $\\frac{f(x)}{g(x)}$ теряет смысл. Строгое универсальное определение без деления: $f(x) = \\lambda(x) \\cdot g(x)$, где $\\lim_{x \\to a} \\lambda(x) = 1$."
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
      examRef: "Вопрос 28 • с док-вом",
      proofIdea: "В произведении $f_1 g_1$ вставляем отношение $\\frac{f_1}{f_2} \\cdot \\frac{g_1}{g_2} \\cdot (f_2 g_2)$: первые два множителя стремятся к $1$, поэтому предел не меняется.",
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
    },
    {
      id: "mathan-10-c7",
      kind: "theorem",
      examRef: "Вопрос 35 • с док-вом (снято с сессии)",
      proofIdea: "Конечный предел $f(b-0) \\in \\mathbb{R} \\iff f$ ограничена сверху на $(a,b)$: «⇒» даёт финальная ограниченность + монотонность на левой части, «⇐» строится через $\\varepsilon$-критерий супремума $B = \\sup f$; без ограниченности сверху предел равен $+\\infty$.",
      title: "Критерий существования предела монотонной функции (аналог теоремы Вейерштрасса)",
      prereqs: [
        { text: "Односторонние пределы $f(b - 0)$ и $f(a + 0)$ (Карточка 2).", termId: "limit-func" },
        { text: "Понятие супремума $\\sup$ и теорема Вейерштрасса о пределе монотонной последовательности.", termId: "supremum" }
      ],
      intuition:
        "Если функция на интервале $(a, b)$ только растёт и никогда не поворачивает вниз, то при подходе к правому краю $b$ она не может бесконечно «болтаться» — ей остаётся либо уйти в $+\\infty$, либо упереться в свой потолок $B = \\sup_{(a, b)} f(x)$. Это точный функциональный аналог теоремы Вейерштрасса для монотонных последовательностей. И самое полезное следствие: в любой ВНУТРЕННЕЙ точке $x_0 \\in (a, b)$ у монотонной функции гарантированно существуют оба КОНЕЧНЫХ односторонних предела (уйти в $\\pm\\infty$ ей мешает само значение $f(x_0)$).",
      visual: {
        type: "svg",
        caption: "Идея доказательства предела монотонной функции: отступаем на $\\varepsilon$ от $B = \\sup f$, находим $x_\\varepsilon$, и правее $b - \\delta > x_\\varepsilon$ все значения зажаты в $(B - \\varepsilon, B]$",
        content: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Доказательство предела возрастающей функции через супремум B">
  <rect x="8" y="8" width="524" height="194" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Оси -->
  <line x1="56" y1="172" x2="496" y2="172" stroke="#475569" stroke-width="1.4"/>
  <line x1="56" y1="172" x2="56" y2="24" stroke="#475569" stroke-width="1.4"/>

  <!-- Коридор (B - ε, B] -->
  <rect x="56" y="44" width="384" height="36" fill="rgba(52, 211, 153, 0.14)"/>
  <!-- Вертикальная полоса (b - δ, b) -->
  <rect x="336" y="44" width="104" height="128" fill="rgba(96, 165, 250, 0.14)"/>

  <!-- Линии B и B - ε -->
  <line x1="56" y1="44" x2="460" y2="44" stroke="#F59E0B" stroke-width="1.6" stroke-dasharray="5 3"/>
  <line x1="56" y1="80" x2="460" y2="80" stroke="#34D399" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="48" y="48" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="end">B</text>
  <text x="48" y="84" fill="#6EE7B7" font-size="10.5" text-anchor="end">B−ε</text>

  <!-- Вертикали a, x_ε, b-δ, b -->
  <line x1="96" y1="138" x2="96" y2="172" stroke="#4b5873" stroke-width="1.1" stroke-dasharray="3 3"/>
  <line x1="286" y1="68" x2="286" y2="172" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="336" y1="44" x2="336" y2="172" stroke="#60A5FA" stroke-width="1.4" stroke-dasharray="3 3"/>
  <line x1="440" y1="26" x2="440" y2="172" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- Возрастающая кривая -->
  <path d="M96,144 C160,132 224,96 286,68 C332,54 384,48 438,45" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <circle cx="286" cy="68" r="4.2" fill="#60A5FA"/>
  <circle cx="440" cy="45" r="4.2" fill="#161b26" stroke="#F59E0B" stroke-width="2"/>

  <!-- Метки на оси x -->
  <text x="96" y="188" fill="#9CA3AF" font-size="11" text-anchor="middle">a</text>
  <text x="286" y="188" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">xε</text>
  <text x="336" y="188" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">b−δ</text>
  <text x="440" y="188" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">b</text>

  <!-- Поясняющая плашка -->
  <rect x="76" y="20" width="218" height="22" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="185" y="35" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x &gt; b−δ &gt; xε ⇒ B−ε &lt; f(xε) ≤ f(x) ≤ B</text>
</svg>`
      },
      formal:
        "**Критерий существования конечного предела монотонной функции (Вопрос 35; Зорич т. 1, стр. 138).** Пусть функция $f: (a, b) \\to \\mathbb{R}$ нестрого возрастает на $(a, b)$ (допускаются $a = -\\infty$ или $b = +\\infty$). Тогда:\n" +
        "1. **Конечный предел $f(b - 0) = \\lim_{x \\to b - 0} f(x) \\in \\mathbb{R}$ существует тогда и только тогда, когда $f$ ограничена сверху на $(a, b)$**; в этом случае\n" +
        "$$f(b - 0) = \\lim_{x \\to b - 0} f(x) = \\sup_{x \\in (a, b)} f(x) \\in \\mathbb{R}.$$\n" +
        "2. Если $f$ **не ограничена сверху** на $(a, b)$, то $\\lim_{x \\to b - 0} f(x) = +\\infty$.\n" +
        "3. Для левого конца $a$ конечный предел $f(a + 0) \\in \\mathbb{R} \\iff f$ ограничена снизу на $(a, b)$, причём $f(a + 0) = \\inf_{x \\in (a, b)} f(x)$ (без ограниченности снизу $f(a + 0) = -\\infty$). Для убывающей функции $\\sup$ и $\\inf$ (а также $+\\infty$ и $-\\infty$) меняются местами.\n\n" +
        "**Следствие:** в любой **внутренней** точке $x_0 \\in (a, b)$ у монотонной функции существуют оба **конечных** односторонних предела $f(x_0 - 0) \\in \\mathbb{R}$ и $f(x_0 + 0) \\in \\mathbb{R}$, причём для возрастающей $f$: $f(x_0 - 0) \\le f(x_0) \\le f(x_0 + 0)$.",
      symbolLegend: [
        { symbol: "$B = \\sup_{(a, b)} f(x)$", meaning: "точная верхняя грань значений функции на $(a, b)$" },
        { symbol: "$x_\\varepsilon \\in (a, b)$", meaning: "точка, в которой $f(x_\\varepsilon) > B - \\varepsilon$ (существует по определению супремума)" }
      ],
      proofSteps: [
        {
          action: "**Необходимость ($\\implies$):** пусть существует конечный предел $B = \\lim_{x \\to b - 0} f(x) \\in \\mathbb{R}$. По финальной ограниченности предела (свойство $3^\\circ$ при $\\varepsilon = 1$) найдётся $\\delta > 0$, что для всех $x \\in (b - \\delta, b)$ (при $b = +\\infty$ — для всех $x > M_0$) выполнено $|f(x)| \\le C$, в частности $f(x) \\le C$.",
          why: "Чтобы доказать ограниченность сверху на ВСЁМ $(a, b)$, нужно проконтролировать и левый участок $(a, b - \\delta]$."
        },
        {
          action: "Фиксируем любую точку $x_1 \\in (b - \\delta, b)$. Для любого $x \\in (a, b - \\delta]$ верно $x < x_1$, а значит по возрастанию функции $f(x) \\le f(x_1) \\le C$. Итого для ВСЕХ $x \\in (a, b)$ верно $f(x) \\le C$ — функция ограничена сверху.",
          why: "Монотонность автоматически «поджимает» всю левую часть интервала под значение $f(x_1)$ из правой окрестности."
        },
        {
          action: "**Достаточность ($\\impliedby$):** пусть $f$ ограничена сверху на $(a, b)$ и (для определённости) $b \\in \\mathbb{R}$. Тогда по аксиоме полноты существует конечный супремум $B = \\sup_{x \\in (a, b)} f(x) \\in \\mathbb{R}$. Фиксируем произвольное $\\varepsilon > 0$. По $\\varepsilon$-критерию супремума найдётся точка $x_\\varepsilon \\in (a, b)$, для которой $f(x_\\varepsilon) > B - \\varepsilon$.",
          why: "Число $B - \\varepsilon$ строго меньше наименьшей верхней грани $B$, поэтому оно не может быть верхней гранью всех значений $f$."
        },
        {
          action: "Выбираем $\\delta = b - x_\\varepsilon > 0$ (так что $b - \\delta = x_\\varepsilon$; при $b = +\\infty$ берём порог $M = x_\\varepsilon$). Тогда для любого $x \\in (b - \\delta, b)$ имеем $x > x_\\varepsilon$, откуда по возрастанию $f(x) \\ge f(x_\\varepsilon) > B - \\varepsilon$, а по определению супремума $f(x) \\le B < B + \\varepsilon$. Значит $|f(x) - B| < \\varepsilon$, то есть $f(b - 0) = B$.",
          why: "Получили в точности определение левого предела: $\\forall \\varepsilon > 0\\; \\exists \\delta > 0\\; \\forall x \\in (b - \\delta, b): |f(x) - B| < \\varepsilon$."
        },
        {
          action: "**Случай неограниченности сверху:** если $f$ не ограничена сверху на $(a, b)$, то для любого $E > 0$ найдётся $x_E \\in (a, b)$ такая, что $f(x_E) > E$. Берём $\\delta = b - x_E > 0$: тогда для всех $x \\in (b - \\delta, b)$ имеем $x > x_E \\implies f(x) \\ge f(x_E) > E$, значит $f(b - 0) = +\\infty$.",
          why: "Это полностью закрывает поведение монотонной функции на правом конце: либо конечный $\\sup$, либо $+\\infty$."
        },
        {
          action: "**Следствие для внутренней точки $x_0 \\in (a, b)$:** на $(a, x_0)$ функция $f$ возрастает и ограничена сверху числом $f(x_0)$ (т.к. $x < x_0 \\implies f(x) \\le f(x_0)$), а на $(x_0, b)$ ограничена снизу числом $f(x_0)$. По доказанному критерию оба предела $f(x_0 - 0)$ и $f(x_0 + 0)$ конечны, и $f(x_0 - 0) \\le f(x_0) \\le f(x_0 + 0)$. $\\blacksquare$",
          why: "Значение $f(x_0)$ служит готовым потолком слева и полом справа, запрещая уход в $\\pm\\infty$ внутри интервала."
        }
      ],
      workedExample: {
        title: "Разбор внутренней точки и концов для $f(x) = \\operatorname{arctg} x$ и $g(x) = -\\frac{1}{x}$",
        problem:
          "Найти односторонние пределы на концах и во внутренней точке $x_0 = 1$ для возрастающих функций $f(x) = \\operatorname{arctg} x$ на $(-\\infty, +\\infty)$ и $g(x) = -\\frac{1}{x}$ на $(0, +\\infty)$.",
        answer:
          "Для $\\operatorname{arctg} x$: на концах $\\pm\\frac{\\pi}{2}$ (конечны), в $x_0 = 1$ оба предела равны $\\frac{\\pi}{4}$. Для $-\\frac{1}{x}$: в левом конце $g(0+0) = -\\infty$, в правом $g(+\\infty) = 0$, а в $x_0 = 1$ оба предела конечны и равны $-1$."
      },
      steps: [
        {
          action: "Функция $f(x) = \\operatorname{arctg} x$ строго возрастает на $\\mathbb{R}$ и ограничена ($-\\frac{\\pi}{2} < \\operatorname{arctg} x < \\frac{\\pi}{2}$). По теореме существуют конечные пределы на концах: $\\lim_{x \\to +\\infty} \\operatorname{arctg} x = \\sup = \\frac{\\pi}{2}$ и $\\lim_{x \\to -\\infty} \\operatorname{arctg} x = \\inf = -\\frac{\\pi}{2}$.",
          why: "Ограниченность с обеих сторон гарантирует конечность пределов даже на $\\pm\\infty$."
        },
        {
          action: "Функция $g(x) = -\\frac{1}{x}$ строго возрастает на $(0, +\\infty)$: сверху ограничена нулём ($g(x) < 0$), снизу не ограничена. Поэтому $g(+\\infty) = \\sup = 0$, а в левом конце $g(0 + 0) = -\\infty$.",
          why: "На краях интервала $(a, b)$ предел монотонной функции может быть бесконечным, если нет ограниченности."
        },
        {
          action: "В любой внутренней точке (например, $x_0 = 1 \\in (0, +\\infty)$) для всех $x \\in (0, 1)$ имеем $g(x) \\le g(1) = -1$, а для $x > 1$ имеем $g(x) \\ge -1$, поэтому оба односторонних предела $g(1 - 0)$ и $g(1 + 0)$ обязаны быть конечными (здесь оба равны $-1$).",
          why: "Значение $g(x_0)$ служит «потолком» слева и «полом» справа, не давая функции уйти в $\\pm\\infty$ внутри интервала."
        }
      ],
      traps: [
        {
          title: "Терминологическая ловушка: «возрастание» строгое ($<$) vs нестрогое ($\\le$)",
          detail: "В разных учебниках и у разных преподавателей словом «возрастающая» называют то строго возрастающую ($x_1 < x_2 \\implies f(x_1) < f(x_2)$), то нестрого возрастающую ($f(x_1) \\le f(x_2)$). На экзамене всегда явно уточняй: «строго» или «нестрого»!"
        },
        {
          title: "Думать, что у монотонной функции пределы конечны и на концах $(a, b)$",
          detail: "Конечность обоих односторонних пределов гарантирована только во ВНУТРЕННИХ точках $x_0 \\in (a, b)$. На концах $a$ и $b$ возможны $\\pm\\infty$ (как у $-\\frac{1}{x}$ при $x \\to 0+0$ или у $\\ln x$ при $x \\to 0+0$ и $x \\to +\\infty$)."
        }
      ],
      selfCheck: {
        question: "Может ли монотонная на $(a, b)$ функция иметь разрыв второго рода во внутренней точке $x_0 \\in (a, b)$?",
        answer: "Нет! По следствию из теоремы о пределе монотонной функции в любой внутренней точке $x_0 \\in (a, b)$ существуют оба КОНЕЧНЫХ односторонних предела $f(x_0 - 0)$ и $f(x_0 + 0)$, поэтому у монотонной функции возможны только разрывы 1-го рода (скачки)."
      }
    },
    {
      id: "mathan-10-c8",
      kind: "definition",
      examRef: "Вопрос 28",
      proofIdea: "В определении предела $\\lim |f/g| = |c| > 0$ выбираем $\\varepsilon = |c|/2$: получаем двусторонний коридор $\\frac{|c|}{2}|g| < |f| < \\frac{3|c|}{2}|g|$, что сразу даёт $f = O(g)$ и $g = O(f)$.",
      title: "Символ «О-большое» ($O(g)$) и функции одного порядка ($f = O(g)$ и $g = O(f)$)",
      prereqs: [
        { text: "Символ $o$-малое и эквивалентность функций $f \\sim g$ при базе $x \\to a$ (Карточка 5).", termId: "little-o" },
        { text: "Финальная ограниченность функции в проколотой окрестности (Лекция 9).", termId: "limit-func" }
      ],
      intuition:
        "Если $f = o(g)$ означает «$f$ бесконечно мельче $g$», то $f = O(g)$ («О-большое») означает более мягкое «$f$ растёт НЕ быстрее $g$ с точностью до константы $C$» — то есть вблизи базы $x \\to a$ модуль $|f(x)|$ всегда умещается под крышей $C|g(x)|$. Когда это работает в обе стороны ($f = O(g)$ и $g = O(f)$), говорят, что функции **одного порядка** (примерно одинаковой скорости роста). Главное помнить: $O$-большое — это строго асимптотика, и спрятанная константа $C$ может сильно влиять на поведение при малых значениях аргумента.",
      visual: {
        type: "svg",
        caption: "Слева — коридор $[\\frac{|c|}{2}, \\frac{3|c|}{2}]$ в доказательстве признака функций одного порядка; справа — ловушка константы $C$ в алгоритмах $O(n^2)$ и $O(n)$",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Схема О-большого, функций одного порядка и ловушки константы C">
  <rect x="8" y="8" width="524" height="189" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: коридор [|c|/2, 3|c|/2] -->
  <rect x="20" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="142" y="40" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">lim |f/g| = |c| ≠ 0 ⇒ один порядок</text>
  <rect x="44" y="64" width="204" height="58" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(52, 211, 153, 0.4)" stroke-dasharray="4 3"/>
  <line x1="44" y1="93" x2="248" y2="93" stroke="#F59E0B" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="44" y1="146" x2="248" y2="146" stroke="#475569" stroke-width="1.2"/>
  <path d="M52,116 Q100,72 146,96 T240,91" fill="none" stroke="#34D399" stroke-width="2.3"/>
  <text x="40" y="68" fill="#6EE7B7" font-size="9.5" text-anchor="end">3|c|/2</text>
  <text x="40" y="97" fill="#FCD34D" font-size="9.5" text-anchor="end">|c|</text>
  <text x="40" y="124" fill="#6EE7B7" font-size="9.5" text-anchor="end">|c|/2</text>
  <text x="142" y="162" fill="#E5E7EB" font-size="10" text-anchor="middle">|c|/2 · |g| ≤ |f| ≤ (3|c|/2) · |g|</text>
  <text x="142" y="177" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Берём ε = |c|/2 (коридор выше нуля)</text>

  <!-- Правая панель: ловушка алгоритмов O(n^2) vs O(n) -->
  <rect x="276" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3"/>
  <text x="398" y="40" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Ловушка константы C (n → ∞)</text>
  <line x1="296" y1="150" x2="504" y2="150" stroke="#475569" stroke-width="1.2"/>
  <line x1="296" y1="150" x2="296" y2="52" stroke="#475569" stroke-width="1.2"/>
  <!-- 1000n (пологая, но высоко стартует) -->
  <line x1="296" y1="92" x2="500" y2="76" stroke="#60A5FA" stroke-width="2.2"/>
  <!-- n^2 (низко на малых n, потом обгоняет) -->
  <path d="M296,149 Q372,144 416,83 T452,52" fill="none" stroke="#F59E0B" stroke-width="2.3"/>
  <circle cx="416" cy="83" r="4.2" fill="#F87171"/>
  <text x="488" y="70" fill="#93C5FD" font-size="10" text-anchor="end">1000n = O(n)</text>
  <text x="462" y="60" fill="#FCD34D" font-size="10">n²</text>
  <text x="352" y="138" fill="#6EE7B7" font-size="9.5" text-anchor="middle">при малых n: n² &lt; 1000n</text>
  <text x="398" y="177" fill="#FCA5A5" font-size="9.5" text-anchor="middle">O-большое — строго асимптотика!</text>
</svg>`
      },
      formal:
        "**Определение ($O$-большое).** Говорят, что $f(x) = O(g(x))$ при $x \\to a$, если существуют константа $C > 0$ и проколотая окрестность $\\dot{U}(a)$ такие, что:\n" +
        "$$\\forall x \\in \\dot{U}(a):\\; |f(x)| \\le C \\cdot |g(x)|$$\n" +
        "*(В частности, $f(x) = O(1)$ означает финальную ограниченность функции $f$ вблизи $a$.)*\n\n" +
        "**Определение (функции одного порядка).** Функции $f$ и $g$ имеют **один порядок** при $x \\to a$, если одновременно $f(x) = O(g(x))$ и $g(x) = O(f(x))$ (то есть $\\exists c_1, c_2 > 0$ в $\\dot{U}(a): c_1 |g(x)| \\le |f(x)| \\le c_2 |g(x)|$).\n\n" +
        "**Достаточный признак:** если $\\lim_{x \\to a} \\dfrac{f(x)}{g(x)} = c \\in \\mathbb{R}$ и $c \\ne 0$, то $f$ и $g$ имеют один порядок при $x \\to a$. *(Обратное неверно!)*",
      symbolLegend: [
        { symbol: "$f(x) = O(g(x))$", meaning: "$|f(x)|$ не превосходит $C|g(x)|$ в некоторой проколотой окрестности базы $x \\to a$" },
        { symbol: "$C > 0$", meaning: "скрытая положительная константа, не зависящая от $x$" },
        { symbol: "$c \\ne 0$", meaning: "ненулевой конечный предел отношения $f/g$ в достаточном признаке" }
      ],
      proofSteps: [
        {
          action: "**Доказательство достаточного признака:** пусть $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = c \\ne 0$. По свойствам предела $|\\frac{f(x)}{g(x)}| \\to |c| > 0$. Берём в определении предела $\\varepsilon = \\dfrac{|c|}{2} > 0$.",
          why: "Половина расстояния от $|c|$ до нуля гарантирует, что нижняя граница коридора останется строго положительной."
        },
        {
          action: "Найдётся $\\dot{U}(a)$, где $\\left|\\left|\\frac{f(x)}{g(x)}\\right| - |c|\\right| < \\frac{|c|}{2}$, то есть $\\dfrac{|c|}{2} < \\left|\\frac{f(x)}{g(x)}\\right| < \\dfrac{3}{2}|c|$.",
          why: "Умножаем обе части двойного неравенства на $|g(x)| > 0$: получаем $\\frac{|c|}{2}|g(x)| < |f(x)| < \\frac{3}{2}|c|\\cdot |g(x)|$."
        },
        {
          action: "Из правого неравенства $|f(x)| \\le \\frac{3|c|}{2}|g(x)|$ следует $f = O(g)$ с $C_1 = \\frac{3|c|}{2}$. Из левого $|g(x)| \\le \\frac{2}{|c|}|f(x)|$ следует $g = O(f)$ с $C_2 = \\frac{2}{|c|}$.",
          why: "Выполнены оба условия $f = O(g)$ и $g = O(f)$, значит $f$ и $g$ — функции одного порядка."
        }
      ],
      workedExample: {
        title: "Контрпример к обратному утверждению: функции одного порядка без предела отношения",
        problem:
          "Показать, что $f(x) = (2 + \\sin x)\\cdot x$ и $g(x) = x$ имеют один порядок при $x \\to +\\infty$, но предел $\\lim_{x \\to +\\infty} \\frac{f(x)}{g(x)}$ не существует.",
        answer:
          "$1 \\cdot |x| \\le |f(x)| \\le 3 \\cdot |x|$, значит $f = O(g)$ и $g = O(f)$, но $\\frac{f(x)}{g(x)} = 2 + \\sin x$ колеблется между $1$ и $3$."
      },
      steps: [
        {
          action: "Оцениваем множитель $2 + \\sin x$: так как $-1 \\le \\sin x \\le 1$, прибавляем $2$ ко всем частям: $1 \\le 2 + \\sin x \\le 3$.",
          why: "Множитель всегда зажат между двумя положительными константами $1$ и $3$."
        },
        {
          action: "Умножаем на $|x|$ (при $x > 0$): $1 \\cdot |x| \\le |(2 + \\sin x)x| \\le 3 \\cdot |x|$, то есть $|f(x)| \\le 3|g(x)|$ и $|g(x)| \\le 1 \\cdot |f(x)|$.",
          why: "Это напрямую доказывает $f = O(g)$ и $g = O(f)$ — функции имеют один порядок при $x \\to +\\infty$."
        },
        {
          action: "Проверяем предел отношения: $\\dfrac{f(x)}{g(x)} = 2 + \\sin x$. При $x \\to +\\infty$ это выражение бесконечно часто принимает значения $3$ (в $\\frac{\\pi}{2} + 2\\pi n$) и $1$ (в $-\\frac{\\pi}{2} + 2\\pi n$), поэтому предела не существует.",
          why: "Признак $\\lim \\frac{f}{g} = c \\ne 0$ только ДОСТАТОЧНЫЙ, но не необходимый!"
        }
      ],
      traps: [
        {
          title: "Думать, что алгоритм $O(n)$ всегда быстрее алгоритма $O(n^2)$ на практике",
          detail: "$O$-большое — строго асимптотика при $n \\to \\infty$. Из-за скрытой константы $C$ алгоритм со временем $n^2$ на всех $n < 1000$ работает быстрее алгоритма со временем $1000n$!"
        },
        {
          title: "Считать, что у функций одного порядка обязательно существует $\\lim \\frac{f}{g} = c \\ne 0$",
          detail: "Обратное неверно: $f(x) = (2 + \\sin x)x$ и $g(x) = x$ — функции одного порядка при $x \\to +\\infty$, но предела их отношения вообще нет."
        }
      ],
      selfCheck: {
        question: "Если $f(x) = o(g(x))$ при $x \\to a$, верно ли, что $f(x) = O(g(x))$? А наоборот?",
        answer: "В прямую сторону ДА: из $\\frac{f}{g} \\to 0$ следует $|\\frac{f}{g}| < 1$ в некоторой $\\dot{U}(a)$, значит $|f| \\le 1 \\cdot |g|$. Наоборот НЕТ: $2x = O(x)$, но $2x \\ne o(x)$."
      }
    }
  ]
});
