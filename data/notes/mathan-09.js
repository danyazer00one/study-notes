window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "mathan-09",
  subjectId: "mathan",
  number: 9,
  title: "Лекция 9. Предел функции: Коши, Гейне, свойства и первый замечательный предел",
  summary:
    "Базовые понятия окрестностей и предельных точек, определение предела функции по Коши и его строгое отрицание, теорема Гейне, свойства 1°–8° (единственность, финальная ограниченность, неравенства, бесконечно малые и предел частного), а также геометрическое доказательство первого замечательного предела.",
  tags: [
    "предел функции",
    "окрестность",
    "Коши",
    "Гейне",
    "финальная ограниченность",
    "теорема о зажатой функции",
    "бесконечно малые",
    "первый замечательный предел"
  ],
  sources: [
    "Матан/Конспекты_по_лекциям/09_Предел_функции_Коши_Гейне_Замечательные_пределы.md",
    "friend-notes/analysis-10.js.download"
  ],
  cards: [
    {
      id: "mathan-09-c1",
      kind: "definition",
      title: "Окрестности, проколотая окрестность, предельная точка и образ множества",
      prereqs: [
        { text: "Открытый интервал $(c, d) = \\{x \\in \\mathbb{R} : c < x < d\\}$ и понятие модуля $|x - a|$ как расстояния между точками $x$ и $a$ на числовой прямой.", termId: "neighborhood" },
        { text: "Понятие предела числовой последовательности как функции на $\\mathbb{N}$.", termId: "limit-seq" }
      ],
      intuition:
        "Чтобы говорить о поведении функции «рядом» с точкой $a$, нам нужно строго описать само слово «рядом». Для этого вводят окрестность — открытый интервал, содержащий $a$. В пределе нас интересует только приближение к $a$, а не значение в самой точке (функция в $a$ может вообще не существовать, как $\\frac{\\sin x}{x}$ в нуле), поэтому центр выкалывают и работают с проколотой окрестностью. А чтобы к точке $a$ вообще можно было подбираться по точкам множества $X$, она должна быть предельной точкой этого множества.",
      visual: {
        type: "svg",
        caption: "Окрестность $U(a) = (c, d)$, вписанная симметричная $B_\\delta(a)$ и проколотая $\\dot{B}_\\delta(a)$ без центра $a$",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Схема окрестностей точки на числовой прямой">
  <rect x="8" y="8" width="524" height="174" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Верхняя ось: произвольная U(a) и вписанная B_delta(a) -->
  <text x="26" y="34" fill="#93C5FD" font-size="11.5" font-weight="600">1. Произвольная U(a) = (c, d) и симметричная B_δ(a) ⊂ U(a)</text>
  <line x1="34" y1="68" x2="506" y2="68" stroke="#475569" stroke-width="1.5"/>
  <polygon points="506,64 514,68 506,72" fill="#475569"/>
  <!-- Интервал (c, d) -->
  <line x1="90" y1="68" x2="460" y2="68" stroke="#60A5FA" stroke-width="4" opacity="0.45"/>
  <circle cx="90" cy="68" r="4.5" fill="#0d111a" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="460" cy="68" r="4.5" fill="#0d111a" stroke="#60A5FA" stroke-width="2"/>
  <!-- Симметричная B_delta(a) -->
  <line x1="150" y1="68" x2="310" y2="68" stroke="#34D399" stroke-width="4.5"/>
  <circle cx="150" cy="68" r="4" fill="#0d111a" stroke="#34D399" stroke-width="2"/>
  <circle cx="310" cy="68" r="4" fill="#0d111a" stroke="#34D399" stroke-width="2"/>
  <!-- Центр a -->
  <circle cx="230" cy="68" r="5" fill="#F59E0B"/>
  <text x="90" y="88" fill="#93C5FD" font-size="11" text-anchor="middle">c</text>
  <text x="150" y="88" fill="#6EE7B7" font-size="11" text-anchor="middle">a − δ</text>
  <text x="230" y="88" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">a</text>
  <text x="310" y="88" fill="#6EE7B7" font-size="11" text-anchor="middle">a + δ</text>
  <text x="460" y="88" fill="#93C5FD" font-size="11" text-anchor="middle">d</text>

  <!-- Нижняя ось: проколотая окрестность -->
  <text x="26" y="122" fill="#FCD34D" font-size="11.5" font-weight="600">2. Проколотая окрестность Ḃ_δ(a): 0 &lt; |x − a| &lt; δ (точка a выколота!)</text>
  <line x1="34" y1="152" x2="506" y2="152" stroke="#475569" stroke-width="1.5"/>
  <polygon points="506,148 514,152 506,156" fill="#475569"/>
  <line x1="150" y1="152" x2="225" y2="152" stroke="#F59E0B" stroke-width="4.5"/>
  <line x1="235" y1="152" x2="310" y2="152" stroke="#F59E0B" stroke-width="4.5"/>
  <circle cx="150" cy="152" r="4" fill="#0d111a" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="310" cy="152" r="4" fill="#0d111a" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="230" cy="152" r="5" fill="#0d111a" stroke="#F87171" stroke-width="2.2"/>
  <text x="150" y="172" fill="#FCD34D" font-size="11" text-anchor="middle">a − δ</text>
  <text x="230" y="172" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">a ∉ Ḃ_δ(a)</text>
  <text x="310" y="172" fill="#FCD34D" font-size="11" text-anchor="middle">a + δ</text>
</svg>`
      },
      formal:
        "1. **Окрестность $U(a)$ точки $a \\in \\mathbb{R}$** — любой открытый интервал $(c, d)$, содержащий $a$ ($-\\infty \\le c < a < d \\le +\\infty$). Центр $a$ не обязан быть серединой $(c, d)$.\n" +
        "2. **Симметричная $\\delta$-окрестность** ($\\delta > 0$): $B_\\delta(a) = (a - \\delta,\\; a + \\delta) = \\{x \\in \\mathbb{R} : |x - a| < \\delta\\}$. Внутри любой окрестности $U(a) = (c, d)$ содержится симметричная $B_r(a)$: достаточно выбрать конечные $c < c_0 < a < d_0 < d$ и положить $r = \\min\\{a - c_0,\\; d_0 - a\\} > 0$.\n" +
        "3. **Проколотые окрестности:** $\\dot{U}(a) := U(a) \\setminus \\{a\\}$ и $\\dot{B}_\\delta(a) = (a - \\delta, a) \\cup (a, a + \\delta) = \\{x \\in \\mathbb{R} : 0 < |x - a| < \\delta\\}$.\n" +
        "4. **Предельная точка множества $X \\subset \\mathbb{R}$:** точка $a \\in \\mathbb{R}$ называется предельной точкой $X$, если $\\forall \\delta > 0:\\; \\dot{B}_\\delta(a) \\cap X \\ne \\varnothing$ (эквивалентно: для любой $U(a)$ пересечение $U(a) \\cap X$ бесконечно).\n" +
        "5. **Образ множества** $E \\subseteq X$ при отображении $f: X \\to Y$: $f(E) := \\{f(x) : x \\in E\\} \\subseteq Y$; для любых $E_1, E_2 \\subseteq X$ верно $f(E_1 \\cup E_2) = f(E_1) \\cup f(E_2)$.",
      symbolLegend: [
        { symbol: "$U(a), V(a), W(a)$", meaning: "произвольные открытые окрестности точки $a$" },
        { symbol: "$B_\\delta(a)$", meaning: "симметричная открытая $\\delta$-окрестность $(a - \\delta, a + \\delta)$" },
        { symbol: "$\\dot{B}_\\delta(a)$", meaning: "проколотая $\\delta$-окрестность, где $0 < |x - a| < \\delta$ (точка $a$ исключена)" },
        { symbol: "$f(E)$", meaning: "образ подмножества $E \\subseteq X$ под действием функции $f$" }
      ],
      workedExample: {
        title: "Вписывание симметричной окрестности и проверка предельной точки",
        problem:
          "Дана несимметричная окрестность $U(2) = (1.5,\\; 5)$ точки $a = 2$ и множество $X = \\left\\{2 + \\frac{1}{n} : n \\in \\mathbb{N}\\right\\}$. Найти наибольший радиус $\\delta$, при котором $B_\\delta(2) \\subseteq U(2)$, и проверить, является ли $a = 2$ предельной точкой $X$.",
        answer: "$\\delta = 0.5$; точка $a = 2$ является предельной точкой $X$, хотя $2 \\notin X$."
      },
      steps: [
        {
          action: "Находим расстояния от центра $a = 2$ до левого и правого концов интервала $(1.5,\\; 5)$: $2 - 1.5 = 0.5$ и $5 - 2 = 3$.",
          why: "Чтобы симметричный интервал $(2 - \\delta,\\; 2 + \\delta)$ целиком поместился в $(1.5,\\; 5)$, нужно одновременно $2 - \\delta \\ge 1.5$ и $2 + \\delta \\le 5$."
        },
        {
          action: "Берём минимум из двух расстояний: $\\delta = \\min\\{0.5,\\; 3\\} = 0.5$. Тогда $B_{0.5}(2) = (1.5,\\; 2.5) \\subseteq (1.5,\\; 5)$.",
          why: "Если бы взяли $\\delta = 1$, то левый край $2 - 1 = 1 < 1.5$ вылез бы за пределы исходной окрестности $U(2)$."
        },
        {
          action: "Проверяем определение предельной точки для $a = 2$ и $X = \\{2 + \\frac{1}{n}\\}$: фиксируем любое $\\delta > 0$. По аксиоме Архимеда найдётся натуральное $n > \\frac{1}{\\delta}$, тогда $0 < \\frac{1}{n} < \\delta$.",
          why: "Точка $x_n = 2 + \\frac{1}{n} \\in X$ удовлетворяет $0 < |x_n - 2| = \\frac{1}{n} < \\delta$, то есть лежит в $\\dot{B}_\\delta(2) \\cap X$."
        },
        {
          action: "Делаем вывод: для любого $\\delta > 0$ пересечение $\\dot{B}_\\delta(2) \\cap X \\ne \\varnothing$, поэтому $a = 2$ — предельная точка $X$.",
          why: "Принадлежность самой точки $a$ множеству $X$ в определении предельной точки не требуется."
        }
      ],
      traps: [
        {
          title: "Считать, что предельная точка обязана принадлежать множеству $X$",
          detail: "Точка $a = 2$ не входит в $X = \\{2 + 1/n\\}$, но является его предельной точкой. Точно так же $0$ — предельная точка интервала $(0, 1)$."
        },
        {
          title: "Путать область прибытия $Y$ и образ $f(X)$",
          detail: "У функции $f: \\mathbb{R} \\to \\mathbb{R}$, $f(x) = x^2$, область прибытия — вся прямая $\\mathbb{R}$, а образ (область значений) — только луч $f(\\mathbb{R}) = [0, +\\infty)$."
        }
      ],
      selfCheck: {
        question: "Является ли $a = 3$ предельной точкой множества $X = \\{1, 2, 3, 4\\}$?",
        answer: "Нет. При $\\delta = 0.5$ проколотая окрестность $\\dot{B}_{0.5}(3) = (2.5, 3) \\cup (3, 3.5)$ не содержит ни одного элемента $X$, то есть $\\dot{B}_{0.5}(3) \\cap X = \\varnothing$."
      }
    },
    {
      id: "mathan-09-c2",
      kind: "definition",
      title: "Определение предела функции по Коши ($\\varepsilon$–$\\delta$) и его отрицание",
      prereqs: [
        { text: "Проколотая окрестность $\\dot{B}_\\delta(a)$ и образ множества $f(E)$.", termId: "neighborhood" },
        { text: "Правило построения отрицания высказываний с кванторами ($\\forall \\leftrightarrow \\exists$).", termId: "limit-func" }
      ],
      intuition:
        "Предел $\\lim_{x \\to a} f(x) = A$ — это игра «вызов–ответ». Оппонент задаёт сколь угодно узкий горизонтальный коридор $(A - \\varepsilon, A + \\varepsilon)$ вокруг числа $A$. Ты должен ответить вертикальной проколотой полоской $\\dot{B}_\\delta(a)$ вокруг $a$, такой что весь график функции над этой полоской (кроме, возможно, самой точки $x = a$) гарантированно попадает внутрь коридора. Значение $f(a)$ вообще не участвует в проверке — в точке $a$ может быть дырка или скачок.",
      visual: {
        type: "svg",
        caption: "Геометрический смысл предела по Коши: для любого коридора $B_\\varepsilon(A)$ подбирается $\\dot{B}_\\delta(a)$ так, что $f(\\dot{B}_\\delta(a)) \\subset B_\\varepsilon(A)$",
        content: `<svg viewBox="0 0 540 240" width="540" height="240" role="img" aria-label="Геометрическая схема определения предела функции по Коши">
  <rect x="8" y="8" width="524" height="224" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Коридор по y (A - eps, A + eps) -->
  <rect x="64" y="64" width="440" height="68" fill="rgba(52, 211, 153, 0.12)"/>
  <line x1="64" y1="64" x2="504" y2="64" stroke="#34D399" stroke-width="1.2" stroke-dasharray="5 3"/>
  <line x1="64" y1="132" x2="504" y2="132" stroke="#34D399" stroke-width="1.2" stroke-dasharray="5 3"/>
  <line x1="64" y1="98" x2="504" y2="98" stroke="#34D399" stroke-width="1" opacity="0.5"/>

  <!-- Полоса по x (a - delta, a + delta) -->
  <rect x="218" y="24" width="116" height="174" fill="rgba(96, 165, 250, 0.12)"/>
  <line x1="218" y1="24" x2="218" y2="198" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="5 3"/>
  <line x1="334" y1="24" x2="334" y2="198" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="5 3"/>
  <line x1="276" y1="24" x2="276" y2="198" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>

  <!-- Оси координат -->
  <line x1="64" y1="198" x2="508" y2="198" stroke="#64748B" stroke-width="1.5"/>
  <line x1="64" y1="198" x2="64" y2="22" stroke="#64748B" stroke-width="1.5"/>
  <text x="514" y="202" fill="#9CA3AF" font-size="11.5">x</text>
  <text x="54" y="26" fill="#9CA3AF" font-size="11.5" text-anchor="end">y</text>

  <!-- График функции y = f(x) -->
  <path d="M90,170 Q180,142 276,98 T470,40" fill="none" stroke="#E5E7EB" stroke-width="2.4"/>
  <!-- Выколотая точка (a, A) -->
  <circle cx="276" cy="98" r="5" fill="#0d111a" stroke="#F87171" stroke-width="2.2"/>
  <!-- Отдельное значение f(a), не влияющее на предел -->
  <circle cx="276" cy="158" r="4.5" fill="#F87171"/>
  <text x="288" y="162" fill="#FCA5A5" font-size="10.5">f(a) ≠ A — не мешает!</text>

  <!-- Подписи по оси Y -->
  <text x="56" y="68" fill="#6EE7B7" font-size="10.5" text-anchor="end">A + ε</text>
  <text x="56" y="102" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="end">A</text>
  <text x="56" y="136" fill="#6EE7B7" font-size="10.5" text-anchor="end">A − ε</text>

  <!-- Подписи по оси X -->
  <text x="218" y="214" fill="#93C5FD" font-size="10.5" text-anchor="middle">a − δ</text>
  <text x="276" y="214" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">a</text>
  <text x="334" y="214" fill="#93C5FD" font-size="10.5" text-anchor="middle">a + δ</text>

  <!-- Плашка справа -->
  <rect x="358" y="142" width="158" height="44" rx="7" fill="#161b26" stroke="#34D399" stroke-width="1"/>
  <text x="437" y="160" fill="#6EE7B7" font-size="11" font-weight="600" text-anchor="middle">Для x ∈ Ḃ_δ(a):</text>
  <text x="437" y="177" fill="#E5E7EB" font-size="11" text-anchor="middle">|f(x) − A| &lt; ε</text>
</svg>`
      },
      formal:
        "**Определение (О. Коши).** Пусть функция $f: \\dot{W}(a) \\to \\mathbb{R}$ задана в проколотой окрестности точки $a \\in \\mathbb{R}$. Число $A \\in \\mathbb{R}$ называется **пределом функции $f$ при $x \\to a$** ($\\lim_{x \\to a} f(x) = A$), если:\n" +
        "$$\\forall \\varepsilon > 0 \\quad \\exists \\delta = \\delta(\\varepsilon) > 0: \\quad \\forall x \\in \\dot{W}(a), \\; 0 < |x - a| < \\delta \\implies |f(x) - A| < \\varepsilon$$\n" +
        "**Эквивалентные формы записи** (для $\\dot{B}_\\delta(a) \\subseteq \\dot{W}(a)$):\n" +
        "- Через включение образов: $\\forall \\varepsilon > 0\\; \\exists \\delta > 0:\\; f\\big(\\dot{B}_\\delta(a)\\big) \\subset B_\\varepsilon(A)$.\n" +
        "- Через общие окрестности: $\\forall V(A)\\; \\exists \\dot{U}(a) \\subseteq \\dot{W}(a):\\; f\\big(\\dot{U}(a)\\big) \\subset V(A)$.\n" +
        "**Строгое отрицание предела** ($f(x) \\not\\to A$ при $x \\to a$):\n" +
        "$$\\exists \\varepsilon > 0 \\quad \\forall \\delta > 0 \\quad \\exists x \\in \\dot{B}_\\delta(a): \\quad |f(x) - A| \\ge \\varepsilon$$",
      symbolLegend: [
        { symbol: "$\\varepsilon > 0$", meaning: "заданная (произвольно малая) точность приближения значений $f(x)$ к $A$" },
        { symbol: "$\\delta = \\delta(\\varepsilon) > 0$", meaning: "радиус проколотой окрестности аргумента; зависит от $\\varepsilon$, но не от отдельного $x$" },
        { symbol: "$0 < |x - a| < \\delta$", meaning: "аргумент $x$ близок к $a$ на расстояние меньше $\\delta$, но $x \\ne a$" },
        { symbol: "$|f(x) - A| \\ge \\varepsilon$", meaning: "нарушение оценки в отрицании предела (нестрогий знак $\\ge$!)" }
      ],
      workedExample: {
        title: "Доказательство $\\lim_{x \\to 0} x^2 \\cos(1/x) = 0$ и несуществования $\\lim_{x \\to 0} \\operatorname{sign} x$",
        problem:
          "1) Доказать по определению Коши, что $\\lim_{x \\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right) = 0$.\n" +
          "2) Показать через отрицание определения, что $\\lim_{x \\to 0} \\operatorname{sign} x$ не существует, хотя $\\lim_{x \\to 0} |\\operatorname{sign} x| = 1$.",
        answer: "1) $\\delta(\\varepsilon) = \\min\\{\\varepsilon, 1\\}$; 2) ни одно $A \\in \\mathbb{R}$ не подходит (проверяются $A \\notin \\{-1, 1\\}$, $A = 1$, $A = -1$)."
      },
      steps: [
        {
          action: "Для $f(x) = x^2 \\cos(1/x)$ фиксируем произвольное $\\varepsilon > 0$ и оцениваем модуль отклонения от $0$: $\\left|x^2 \\cos\\frac{1}{x} - 0\\right| = x^2 \\left|\\cos\\frac{1}{x}\\right| \\le x^2$.",
          why: "Косинус любого вещественного аргумента ограничен единицей: $|\\cos(1/x)| \\le 1$, поэтому осцилляции исчезают в оценке сверху."
        },
        {
          action: "Замечаем, что при $|x| \\le 1$ выполнено $x^2 = |x| \\cdot |x| \\le 1 \\cdot |x| = |x|$. Поэтому выбираем $\\delta(\\varepsilon) = \\min\\{\\varepsilon, 1\\} > 0$.",
          why: "Минимум с единицей одновременно гарантирует и $|x| < 1$ (чтобы работало $x^2 \\le |x|$), и $|x| < \\varepsilon$. Тогда для $0 < |x| < \\delta$ имеем $|f(x)| \\le x^2 \\le |x| < \\delta \\le \\varepsilon$."
        },
        {
          action: "Для $\\operatorname{sign} x$ проверяем отрицание для каждого $A \\in \\mathbb{R}$. Если $A \\notin \\{-1, 1\\}$, берём $\\varepsilon = \\min\\{|A - 1|, |A + 1|\\} > 0$ и для любого $\\delta > 0$ точку $x = \\frac{\\delta}{2} \\in \\dot{B}_\\delta(0)$: $|\\operatorname{sign}(\\delta/2) - A| = |1 - A| \\ge \\varepsilon$.",
          why: "Оба расстояния $|A - 1|$ и $|A + 1|$ строго положительны, поэтому их минимум $\\varepsilon > 0$, а на правой точке $\\delta/2$ значение равно $1$."
        },
        {
          action: "Если $A = 1$, берём $\\varepsilon = 1$ и левую точку $x = -\\frac{\\delta}{2} \\in \\dot{B}_\\delta(0)$: $|-1 - 1| = 2 \\ge 1$. Если $A = -1$, берём $\\varepsilon = 1$ и правую точку $x = \\frac{\\delta}{2}$: $|1 - (-1)| = 2 \\ge 1$.",
          why: "Для каждого возможного $A \\in \\mathbb{R}$ выполнено отрицание предела; следовательно, $\\lim_{x \\to 0} \\operatorname{sign} x$ не существует. При этом для $|\\operatorname{sign} x|$ при всех $x \\ne 0$ значение равно $1$, поэтому $\\lim_{x \\to 0} |\\operatorname{sign} x| = 1 \\ne |\\operatorname{sign} 0| = 0$."
        }
      ],
      traps: [
        {
          title: "Подставлять $x = a$ вместо вычисления предела",
          detail: "Пример $|\\operatorname{sign} x|$ в нуле показывает, что предел ($1$) и значение в точке ($0$) могут различаться. Подстановка работает только для непрерывных функций (Лекция 11)."
        },
        {
          title: "Писать строгое неравенство $|f(x) - A| > \\varepsilon$ в отрицании предела",
          detail: "Отрицанием строгого неравенства $|f(x) - A| < \\varepsilon$ является нестрогое $|f(x) - A| \\ge \\varepsilon$. Это важно в задачах, где разность равна ровно $\\varepsilon$."
        }
      ],
      selfCheck: {
        question: "Чему достаточно положить $\\delta(\\varepsilon)$ при доказательстве $\\lim_{x \\to 0} |x| = 0$ по определению Коши?",
        answer: "$\\delta(\\varepsilon) = \\varepsilon$. Тогда из $0 < |x - 0| < \\delta$ сразу следует $\\big||x| - 0\\big| = |x| < \\delta = \\varepsilon$."
      }
    },
    {
      id: "mathan-09-c3",
      kind: "theorem",
      title: "Теорема 1.1 (Гейне) и доказательство несуществования пределов",
      prereqs: [
        { text: "Определение предела функции по Коши и его отрицание.", termId: "limit-func" },
        { text: "Определение предела числовой последовательности $\\lim_{n \\to \\infty} x_n = a$.", termId: "limit-seq" }
      ],
      intuition:
        "Теорема Гейне перекидывает мост между непрерывным миром функций и уже знакомым миром последовательностей. Если функция действительно стремится к $A$, то по какой бы «лестнице» из точек $x_n \\to a$ ($x_n \\ne a$) ты ни спускался к $a$, значения $f(x_n)$ обязаны стремиться к $A$. У теоремы Гейне два главных применения на контрольных и экзаменах: 1) чтобы доказать, что предела НЕТ, достаточно предъявить всего две последовательности $x_n \\to a$ и $y_n \\to a$ с разными пределами $f(x_n)$ и $f(y_n)$; 2) **главный методический приём Гейне** — чтобы не доказывать заново через $\\varepsilon$–$\\delta$ теорему о двух милиционерах и арифметические свойства пределов функций (сумму, разность, произведение, частное), достаточно взять произвольную $x_n \\to a$ ($x_n \\ne a$), свести всё к уже доказанным фактам для последовательностей $f(x_n)$ и вернуться обратно к пределу функции.",
      visual: {
        type: "svg",
        caption: "Идея критерия Гейне для $\\cos(1/x)$: две последовательности $x_n, y_n \\to 0$ дают разные пределы значений $+1$ и $-1$",
        content: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Схема применения теоремы Гейне к cos(1/x)">
  <rect x="8" y="8" width="524" height="194" rx="10" fill="#0d111a" stroke="#262e40"/>
  <defs>
    <marker id="m9c3-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="m9c3-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#F87171"/>
    </marker>
  </defs>

  <!-- Левый блок: x_n -->
  <rect x="24" y="26" width="188" height="66" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="118" y="48" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">x_n = 1 / (2πn) → 0</text>
  <text x="118" y="72" fill="#9CA3AF" font-size="11" text-anchor="middle">x_n ≠ 0 для всех n ∈ ℕ</text>

  <!-- Левый нижний блок: y_n -->
  <rect x="24" y="118" width="188" height="66" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.4"/>
  <text x="118" y="140" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">y_n = 1 / (π + 2πn) → 0</text>
  <text x="118" y="164" fill="#9CA3AF" font-size="11" text-anchor="middle">y_n ≠ 0 для всех n ∈ ℕ</text>

  <!-- Стрелки -->
  <line x1="212" y1="59" x2="294" y2="59" stroke="#60A5FA" stroke-width="2" marker-end="url(#m9c3-b)"/>
  <text x="253" y="50" fill="#93C5FD" font-size="10.5" text-anchor="middle">cos(1/x_n)</text>

  <line x1="212" y1="151" x2="294" y2="151" stroke="#F87171" stroke-width="2" marker-end="url(#m9c3-r)"/>
  <text x="253" y="142" fill="#FCA5A5" font-size="10.5" text-anchor="middle">cos(1/y_n)</text>

  <!-- Правые блоки: результаты -->
  <rect x="302" y="26" width="212" height="66" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.4"/>
  <text x="408" y="50" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">cos(2πn) = 1 → 1</text>
  <text x="408" y="72" fill="#9CA3AF" font-size="11" text-anchor="middle">Предел вдоль x_n равен +1</text>

  <rect x="302" y="118" width="212" height="66" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="408" y="142" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">cos(π + 2πn) = −1 → −1</text>
  <text x="408" y="164" fill="#9CA3AF" font-size="11" text-anchor="middle">Предел вдоль y_n равен −1</text>

  <!-- Противоречие -->
  <text x="408" y="109" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">1 ≠ −1 ⇒ предела нет!</text>
</svg>`
      },
      formal:
        "**Теорема 1.1 (Гейне).** Пусть $a, A \\in \\mathbb{R}$ и $f: \\dot{W}(a) \\to \\mathbb{R}$. Тогда:\n" +
        "$$\\Big( \\lim_{x \\to a} f(x) = A \\Big) \\iff \\Big( \\forall \\{x_n\\}_{n=1}^\\infty \\subset \\dot{W}(a):\\; \\lim_{n \\to \\infty} x_n = a \\implies \\lim_{n \\to \\infty} f(x_n) = A \\Big)$$\n" +
        "*(Условие $\\{x_n\\} \\subset \\dot{W}(a)$ гарантирует, что $x_n \\ne a$ для всех $n \\in \\mathbb{N}$.)*",
      symbolLegend: [
        { symbol: "$\\{x_n\\} \\subset \\dot{W}(a)$", meaning: "последовательность аргументов из области определения, не попадающих в центр $a$" },
        { symbol: "$f(x_n) \\to A$", meaning: "сходимость числовой последовательности значений функции к тому же числу $A$" }
      ],
      proofSteps: [
        {
          action: "**Необходимость ($\\implies$):** пусть $\\lim_{x \\to a} f(x) = A$ по Коши и дана любая последовательность $x_n \\in \\dot{W}(a)$, $x_n \\to a$. Фиксируем произвольное $\\varepsilon > 0$.",
          why: "Нужно доказать, что найдётся $N \\in \\mathbb{N}$, после которого $|f(x_n) - A| < \\varepsilon$."
        },
        {
          action: "**Склейка Коши $\\implies$ Гейне:** по заданному $\\varepsilon > 0$ из определения Коши берём $\\delta > 0$ ($\\dot{B}_\\delta(a) \\subseteq \\dot{W}(a)$), такое что $\\forall x \\in \\dot{B}_\\delta(a): |f(x) - A| < \\varepsilon$. Затем именно по этому $\\delta$ из определения предела последовательности $x_n \\to a$ ($x_n \\ne a$) берём номер $N \\in \\mathbb{N}$: $\\forall n \\ge N: 0 < |x_n - a| < \\delta$.",
          why: "Два определения склеиваются через общее $\\delta$: при $n \\ge N$ точка $x_n$ попадает в $\\dot{B}_\\delta(a)$, а оттуда по Коши мгновенно следует $|f(x_n) - A| < \\varepsilon$, то есть $f(x_n) \\to A$."
        },
        {
          action: "**Достаточность (Гейне $\\implies$ Коши, от противного):** пишем отрицание определения Коши: $\\exists \\varepsilon_0 > 0\\; \\forall \\delta > 0\\; \\exists x \\in \\dot{B}_\\delta(a): |f(x) - A| \\ge \\varepsilon_0$.",
          why: "Мы хотим, подставляя убывающие $\\delta$, собрать конкретную последовательность $x_n \\to a$ ($x_n \\ne a$), на которой $f(x_n) \\not\\to A$, и получить противоречие с условием Гейне."
        },
        {
          action: "Выберем $r > 0$ так, чтобы $\\dot{B}_r(a) \\subseteq \\dot{W}(a)$. Для каждого $n \\in \\mathbb{N}$ подставляем $\\delta_n = \\min\\{r, \\frac{1}{n}\\}$ и выбираем точку $x_n \\in \\dot{B}_{\\delta_n}(a)$ с условием $|f(x_n) - A| \\ge \\varepsilon_0$.",
          why: "Имеем $a - \\frac{1}{n} < x_n < a + \\frac{1}{n}$ и $x_n \\ne a$, поэтому по теореме о двух милиционерах $x_n \\to a$ ($x_n \\in \\dot{W}(a)$). Но при всех $n$ выполнено $|f(x_n) - A| \\ge \\varepsilon_0$, значит $f(x_n)$ не может стремиться к $A$ — противоречие с условием Гейне."
        }
      ],
      workedExample: {
        title: "Доказательство несуществования $\\lim_{x \\to 0} \\sin(1/x)$ через Гейне",
        problem: "Доказать, что предел $\\lim_{x \\to 0} \\sin\\left(\\frac{1}{x}\\right)$ не существует.",
        answer: "Предел не существует: вдоль $u_n = \\frac{1}{\\frac{\\pi}{2} + 2\\pi n}$ значения равны $1$, а вдоль $v_n = \\frac{1}{\\frac{3\\pi}{2} + 2\\pi n}$ равны $-1$."
      },
      steps: [
        {
          action: "Подбираем первую последовательность, попадающую в максимумы синуса ($+1$): $u_n = \\frac{1}{\\frac{\\pi}{2} + 2\\pi n}$ ($n \\in \\mathbb{N}$).",
          why: "При $n \\to \\infty$ знаменатель растёт к $+\\infty$, поэтому $u_n \\to 0$ и $u_n \\ne 0$ для всех $n$. При этом $\\sin(1/u_n) = \\sin\\left(\\frac{\\pi}{2} + 2\\pi n\\right) = 1 \\to 1$."
        },
        {
          action: "Подбираем вторую последовательность, попадающую в минимумы синуса ($-1$): $v_n = \\frac{1}{\\frac{3\\pi}{2} + 2\\pi n}$ ($n \\in \\mathbb{N}$).",
          why: "Аналогично $v_n \\to 0$, $v_n \\ne 0$, а $\\sin(1/v_n) = \\sin\\left(\\frac{3\\pi}{2} + 2\\pi n\\right) = -1 \\to -1$."
        },
        {
          action: "Сравниваем два предела: $1 \\ne -1$. По теореме Гейне предела $\\lim_{x \\to 0} \\sin(1/x)$ не существует.",
          why: "Если бы существовал конечный предел $A$, то вдоль любой допустимой последовательности значения обязаны были бы сходиться к $A$, откуда $A = 1$ и $A = -1$ одновременно — противоречие."
        }
      ],
      traps: [
        {
          title: "Брать стационарную последовательность $x_n \\equiv a$",
          detail: "В теореме Гейне строго требуется $x_n \\in \\dot{W}(a)$, то есть $x_n \\ne a$ для всех $n$. Если подставить $x_n = 0$ в $|\\operatorname{sign} x|$, получится $0$, хотя настоящий предел равен $1$."
        },
        {
          title: "Думать, что одной последовательности $x_n \\to a$ с $f(x_n) \\to A$ достаточно для существования предела",
          detail: "Для доказательства существования предела нужно проверить ВСЕ допустимые последовательности (на практике для этого используют Коши или арифметику). Одна или две последовательности годятся только для опровержения."
        }
      ],
      selfCheck: {
        question: "Какие две последовательности удобно взять, чтобы по Гейне доказать несуществование $\\lim_{x \\to 0} \\operatorname{sign} x$?",
        answer: "$x_n = \\frac{1}{n} \\to 0$ (даёт $\\operatorname{sign} x_n = 1 \\to 1$) и $y_n = -\\frac{1}{n} \\to 0$ (даёт $\\operatorname{sign} y_n = -1 \\to -1$). Так как $1 \\ne -1$, предела нет."
      }
    },
    {
      id: "mathan-09-c4",
      kind: "theorem",
      title: "Общие свойства предела ($1^\\circ$–$3^\\circ$): постоянная, единственность и финальная ограниченность",
      prereqs: [
        { text: "Определение предела функции по Коши в окрестностной записи.", termId: "limit-func" },
        { text: "Неравенство треугольника $|u + v| \\le |u| + |v|$.", termId: "neighborhood" }
      ],
      intuition:
        "Свойства $1^\\circ$–$3^\\circ$ задают «базовые гарантии» любого конечного предела. Во-первых, константа (даже если она постоянна только рядом с $a$) сходится к себе. Во-вторых, функция не может одновременно приближаться к двум разным числам $A$ и $B$: их окрестности радиуса половины зазора между ними не пересекаются. В-третьих, если у функции есть конечный предел, она не может «взрываться» вблизи $a$ — в некоторой малой проколотой окрестности её график зажат между $-C$ и $+C$.",
      visual: {
        type: "svg",
        caption: "Идея доказательства единственности предела: при $\\varepsilon = \\frac{B-A}{2}$ открытые окрестности $B_\\varepsilon(A)$ и $B_\\varepsilon(B)$ не пересекаются",
        content: `<svg viewBox="0 0 540 165" width="540" height="165" role="img" aria-label="Непересекающиеся окрестности двух предполагаемых пределов A и B">
  <rect x="8" y="8" width="524" height="149" rx="10" fill="#0d111a" stroke="#262e40"/>
  <text x="270" y="34" fill="#E5E7EB" font-size="12" font-weight="600" text-anchor="middle">Если A &lt; B, выбираем ε = (B − A) / 2 &gt; 0</text>

  <!-- Ось значений -->
  <line x1="40" y1="88" x2="500" y2="88" stroke="#475569" stroke-width="1.5"/>
  <polygon points="500,84 508,88 500,92" fill="#475569"/>

  <!-- Окрестность A -->
  <line x1="110" y1="88" x2="270" y2="88" stroke="#60A5FA" stroke-width="5"/>
  <circle cx="110" cy="88" r="4" fill="#0d111a" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="190" cy="88" r="5" fill="#60A5FA"/>

  <!-- Окрестность B -->
  <line x1="270" y1="88" x2="430" y2="88" stroke="#F59E0B" stroke-width="5"/>
  <circle cx="430" cy="88" r="4" fill="#0d111a" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="350" cy="88" r="5" fill="#F59E0B"/>

  <!-- Общая граничная точка (выколота для обоих) -->
  <circle cx="270" cy="88" r="4.5" fill="#0d111a" stroke="#F87171" stroke-width="2.2"/>

  <!-- Подписи -->
  <text x="110" y="110" fill="#93C5FD" font-size="10.5" text-anchor="middle">A − ε</text>
  <text x="190" y="72" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">A</text>
  <text x="270" y="112" fill="#FCA5A5" font-size="10.5" text-anchor="middle">A + ε = B − ε</text>
  <text x="350" y="72" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">B</text>
  <text x="430" y="110" fill="#FCD34D" font-size="10.5" text-anchor="middle">B + ε</text>

  <text x="270" y="140" fill="#9CA3AF" font-size="11" text-anchor="middle">B_ε(A) ∩ B_ε(B) = ∅ ⇒ f(x) не может попасть в оба интервала одновременно</text>
</svg>`
      },
      formal:
        "Пусть $f: \\dot{W}(a) \\to \\mathbb{R}$, $a, A, B \\in \\mathbb{R}$.\n" +
        "- **Свойство $1^\\circ$ (Предел постоянной):** если $\\exists \\dot{U}(a) \\subseteq \\dot{W}(a)$ такая, что $f(x) = A$ для всех $x \\in \\dot{U}(a)$, то $\\lim_{x \\to a} f(x) = A$.\n" +
        "- **Свойство $2^\\circ$ (Единственность):** если $\\lim_{x \\to a} f(x) = A$ и $\\lim_{x \\to a} f(x) = B$, то $A = B$.\n" +
        "- **Свойство $3^\\circ$ (Финальная ограниченность):** если существует конечный предел $\\lim_{x \\to a} f(x) = A \\in \\mathbb{R}$, то $f$ ограничена в некоторой проколотой окрестности $\\dot{U}(a)$:\n" +
        "$$\\exists \\delta > 0, \\; \\exists C > 0: \\quad \\forall x \\in \\dot{B}_\\delta(a) \\implies |f(x)| \\le C$$",
      symbolLegend: [
        { symbol: "$\\delta = \\min\\{\\delta_1, \\delta_2\\}$", meaning: "общий радиус, в котором одновременно работают обе оценки (в печатном PDF лекции была опечатка $\\min\\{\\delta_1, \\delta_1\\}$ — здесь исправлено)" },
        { symbol: "$C = \\varepsilon_0 + |A|$", meaning: "явная константа, ограничивающая $|f(x)|$ на $\\dot{B}_\\delta(a)$" }
      ],
      proofSteps: [
        {
          action: "**Доказательство $2^\\circ$ (от противного):** допустим $A \\ne B$; без потери общности $A < B$. Положим $\\varepsilon = \\frac{B - A}{2} > 0$.",
          why: "Проверяем концы открытых интервалов: $A + \\varepsilon = A + \\frac{B - A}{2} = \\frac{A + B}{2} = B - \\frac{B - A}{2} = B - \\varepsilon$. Поскольку концы не входят в открытые интервалы, $B_\\varepsilon(A) \\cap B_\\varepsilon(B) = \\varnothing$."
        },
        {
          action: "Из $f(x) \\to A$ находим $\\delta_1 > 0$: $\\forall x \\in \\dot{B}_{\\delta_1}(a) \\implies f(x) \\in B_\\varepsilon(A)$. Из $f(x) \\to B$ находим $\\delta_2 > 0$: $\\forall x \\in \\dot{B}_{\\delta_2}(a) \\implies f(x) \\in B_\\varepsilon(B)$. Берём $\\delta = \\min\\{\\delta_1, \\delta_2\\} > 0$.",
          why: "Тогда для любой точки $x \\in \\dot{B}_\\delta(a)$ (окрестность непуста!) значение $f(x)$ должно лежать в $B_\\varepsilon(A) \\cap B_\\varepsilon(B) = \\varnothing$ — противоречие. Значит, $A = B$."
        },
        {
          action: "**Доказательство $3^\\circ$:** фиксируем любое одно $\\varepsilon_0 > 0$ (например, $\\varepsilon_0 = 1$). По определению предела существует $\\delta > 0$, такое что $\\forall x \\in \\dot{B}_\\delta(a): |f(x) - A| < \\varepsilon_0$.",
          why: "Для ограниченности не нужно перебирать все $\\varepsilon$ — достаточно одной фиксированной окрестности."
        },
        {
          action: "Применяем неравенство треугольника: $|f(x)| = |(f(x) - A) + A| \\le |f(x) - A| + |A| < \\varepsilon_0 + |A|$. Полагаем $C = \\varepsilon_0 + |A|$.",
          why: "Получили $\\forall x \\in \\dot{B}_\\delta(a): |f(x)| < C$, что и доказывает финальную ограниченность."
        }
      ],
      workedExample: {
        title: "Финальная ограниченность $f(x) = x^2 \\cos(1/x) + \\sin(1/x^2)$ и отсутствие конечного предела у $\\tan x$",
        problem:
          "1) Показать, что $f(x) = x^2 \\cos\\left(\\frac{1}{x}\\right) + \\sin\\left(\\frac{1}{x^2}\\right)$ финально ограничена при $x \\to 0$ (предъявить $\\delta$ и $C$).\n" +
          "2) Используя свойство $3^\\circ$, объяснить, почему $\\lim_{x \\to \\pi/2} \\tan x$ не может быть конечным числом.",
        answer: "1) При $\\delta = 1$ годится $C = 2$; 2) $\\tan x$ не ограничен ни в одной $\\dot{B}_\\delta(\\pi/2)$."
      },
      steps: [
        {
          action: "Выбираем радиус $\\delta = 1$ и рассматриваем $0 < |x| < 1$. Тогда $x^2 < 1$, $|\\cos(1/x)| \\le 1$ и $|\\sin(1/x^2)| \\le 1$.",
          why: "Для финальной ограниченности достаточно предъявить хотя бы один радиус $\\delta > 0$ и одну общую границу $C > 0$."
        },
        {
          action: "Оцениваем модуль суммы по неравенству треугольника: $|f(x)| \\le x^2|\\cos(1/x)| + |\\sin(1/x^2)| \\le x^2 + 1 < 1 + 1 = 2$.",
          why: "Итак, на $\\dot{B}_1(0)$ выполнено $|f(x)| < 2 = C$, хотя на всей прямой $\\mathbb{R} \\setminus \\{0\\}$ слагаемое $x^2 \\cos(1/x)$ не ограничено."
        },
        {
          action: "Для $\\tan x = \\frac{\\sin x}{\\cos x}$ при $x \\to \\frac{\\pi}{2}$ знаменатель $\\cos x \\to 0$, а числитель $\\sin x \\to 1$, поэтому $|\\tan x|$ принимает сколь угодно большие значения в любой $\\dot{B}_\\delta(\\pi/2)$.",
          why: "По контрапозиции свойства $3^\\circ$: если функция не финально ограничена в точке $a$, конечного предела $\\lim_{x \\to a} f(x) \\in \\mathbb{R}$ не существует."
        }
      ],
      traps: [
        {
          title: "Думать, что из финальной ограниченности следует существование предела",
          detail: "Обратное к свойству $3^\\circ$ НЕВЕРНО! Функция $\\cos(1/x)$ ограничена единицей везде ($|\\cos(1/x)| \\le 1$), но предела при $x \\to 0$ не имеет."
        },
        {
          title: "Путать финальную ограниченность с ограниченностью на всей области определения",
          detail: "Функция $f(x) = x$ имеет предел $0$ при $x \\to 0$ и финально ограничена на $\\dot{B}_1(0)$ числом $C = 1$, но на всей прямой $\\mathbb{R}$ не ограничена."
        }
      ],
      selfCheck: {
        question: "Если $\\lim_{x \\to 2} f(x) = -5$, назовите конкретную константу $C$, для которой $|f(x)| < C$ в некоторой проколотой окрестности точки $2$.",
        answer: "Взяв $\\varepsilon_0 = 1$, получаем $C = \\varepsilon_0 + |A| = 1 + |-5| = 6$ (подойдёт любое число $C > 5$)."
      }
    },
    {
      id: "mathan-09-c5",
      kind: "theorem",
      title: "Неравенства ($4^\\circ$–$6^\\circ$), бесконечно малые ($7^\\circ$) и арифметика пределов ($8^\\circ$)",
      prereqs: [
        { text: "Единственность и финальная ограниченность предела (свойства $2^\\circ$–$3^\\circ$).", termId: "limit-func" },
        { text: "Понятие бесконечно малой функции при $x \\to a$.", termId: "infinitesimal" }
      ],
      intuition:
        "Неравенства и арифметика позволяют считать сложные пределы, не возвращаясь каждый раз к $\\varepsilon$–$\\delta$. Теорема о зажатой функции («два милиционера») зажимает трудную функцию между двумя простыми с общим пределом. Доказать и «двух милиционеров», и всю арифметику можно двумя равносильными путями: 1) **быстрый путь через Гейне** — взять произвольную $x_n \\to a$ ($x_n \\ne a$), применить уже доказанные свойства пределов числовых последовательностей к $f(x_n), g(x_n)$ и вернуться к пределу функции; 2) **прямой путь через б.м.** (как на лекции) — представить $f(x) = A + \\alpha(x)$, где $\\alpha(x) \\to 0$. Самое тонкое место — предел частного: там нужно доказать, что знаменатель не успевает подойти к нулю и величина $\\frac{1}{(B+\\beta)B}$ остаётся финально ограниченной.",
      visual: {
        type: "svg",
        caption: "Теорема о зажатой функции ($6^\\circ$): если $f(x) \\le h(x) \\le g(x)$ в $\\dot{U}(a)$ и оба края стремятся к $A$, то и $h(x) \\to A$",
        content: `<svg viewBox="0 0 540 215" width="540" height="215" role="img" aria-label="График теоремы о зажатой функции">
  <rect x="8" y="8" width="524" height="199" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Оси -->
  <line x1="56" y1="180" x2="504" y2="180" stroke="#64748B" stroke-width="1.4"/>
  <line x1="56" y1="180" x2="56" y2="24" stroke="#64748B" stroke-width="1.4"/>
  <line x1="280" y1="26" x2="280" y2="180" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="56" y1="104" x2="500" y2="104" stroke="#475569" stroke-width="1" stroke-dasharray="4 3"/>

  <!-- Верхняя функция g(x) -->
  <path d="M90,34 Q185,102 280,104 Q375,102 470,34" fill="none" stroke="#60A5FA" stroke-width="2.2"/>
  <!-- Нижняя функция f(x) -->
  <path d="M90,174 Q185,106 280,104 Q375,106 470,174" fill="none" stroke="#A78BFA" stroke-width="2.2"/>
  <!-- Зажатая функция h(x) -->
  <path d="M100,115 Q130,68 160,122 Q190,82 220,112 Q245,94 280,104 Q315,114 340,94 Q370,124 400,82 Q435,128 465,78" fill="none" stroke="#34D399" stroke-width="2.4"/>

  <!-- Точка (a, A) -->
  <circle cx="280" cy="104" r="5" fill="#F59E0B"/>
  <text x="280" y="196" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">a</text>
  <text x="46" y="108" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="end">A</text>

  <!-- Подписи кривых -->
  <text x="476" y="38" fill="#93C5FD" font-size="11" font-weight="600">g(x)</text>
  <text x="476" y="82" fill="#6EE7B7" font-size="11" font-weight="600">h(x)</text>
  <text x="476" y="176" fill="#C4B5FD" font-size="11" font-weight="600">f(x)</text>
  <text x="165" y="42" fill="#9CA3AF" font-size="11">f(x) ≤ h(x) ≤ g(x)</text>
</svg>`
      },
      formal:
        "Пусть $\\lim_{x \\to a} f(x) = A \\in \\mathbb{R}$ и $\\lim_{x \\to a} g(x) = B \\in \\mathbb{R}$.\n" +
        "- **$4^\\circ$ (Сохранение строгого неравенства):** $A < B \\implies \\exists \\dot{U}(a)\\; \\forall x \\in \\dot{U}(a):\\; f(x) < g(x)$.\n" +
        "- **$5^\\circ$ (Нестрогий предельный переход):** если $\\exists \\dot{U}(a)\\; \\forall x \\in \\dot{U}(a):\\; f(x) \\ge g(x)$, то $A \\ge B$.\n" +
        "- **$6^\\circ$ (Зажатая функция):** если $f(x) \\le h(x) \\le g(x)$ в $\\dot{U}(a)$ и $A = B$, то $\\lim_{x \\to a} h(x) = A$.\n" +
        "- **$7^\\circ$ (Бесконечно малые, $\\alpha(x) \\to 0$):** сумма б.м., произведение б.м., а также произведение б.м. на финально ограниченную функцию есть б.м. При этом $\\lim_{x \\to a} f(x) = A \\iff f(x) = A + \\alpha(x)$, где $\\alpha(x) \\to 0$. *(Важно: свойство «быть б.м.» зависит от точки $a$ — например, $\\alpha(x) = x - 1$ является б.м. при $x \\to 1$, но не является б.м. при $x \\to b$ для любого $b \\ne 1$, п. 2.6 `Lec-09`.)*\n" +
        "- **$8^\\circ$ (Арифметика):** $\\lim(f + g) = A + B$, $\\lim(f \\cdot g) = A \\cdot B$, и при $B \\ne 0$ ($g(x) \\ne 0$ в $\\dot{U}(a)$) $\\lim \\frac{f(x)}{g(x)} = \\frac{A}{B}$.",
      symbolLegend: [
        { symbol: "$\\alpha(x), \\beta(x)$", meaning: "бесконечно малые (б.м.) функции при $x \\to a$, то есть $\\lim_{x \\to a} \\alpha(x) = 0$" },
        { symbol: "$B \\ne 0$", meaning: "обязательное условие для предела частного, позволяющее отделить знаменатель от нуля" }
      ],
      proofSteps: [
        {
          action: "**Доказательство предела частного ($8^\\circ$):** записываем $f(x) = A + \\alpha(x)$ и $g(x) = B + \\beta(x)$, где $\\alpha(x) \\to 0$, $\\beta(x) \\to 0$. Считаем разность с $A/B$:",
          why: "Приводим к общему знаменателю: $\\frac{f(x)}{g(x)} - \\frac{A}{B} = \\frac{B(A + \\alpha) - A(B + \\beta)}{(B + \\beta)B} = \\frac{AB + B\\alpha - AB - A\\beta}{(B + \\beta)B} = \\frac{B\\alpha(x) - A\\beta(x)}{(B + \\beta(x))B}$."
        },
        {
          action: "Числитель $B\\alpha(x) - A\\beta(x)$ — бесконечно малая по $7^\\circ$. Чтобы вся дробь была б.м., докажем финальную ограниченность множителя $\\frac{1}{(B + \\beta(x))B}$.",
          why: "По свойству $7^\\circ$ произведение б.м. на финально ограниченную функцию является б.м."
        },
        {
          action: "Так как $B \\ne 0$, берём $\\varepsilon = \\frac{|B|}{2} > 0$. Из $\\beta(x) \\to 0$ находим $\\delta > 0$: $\\forall x \\in \\dot{B}_\\delta(a) \\implies |\\beta(x)| < \\frac{|B|}{2}$.",
          why: "Применяем обратное неравенство треугольника $|B + \\beta(x)| \\ge |B| - |\\beta(x)|$: получаем $|B + \\beta(x)| > |B| - \\frac{|B|}{2} = \\frac{|B|}{2} > 0$."
        },
        {
          action: "Оцениваем дробь на $\\dot{B}_\\delta(a)$: $\\left|\\frac{1}{(B + \\beta(x))B}\\right| = \\frac{1}{|B + \\beta(x)| \\cdot |B|} < \\frac{1}{\\frac{|B|}{2} \\cdot |B|} = \\frac{2}{|B|^2} = \\text{const}$.",
          why: "Множитель финально ограничен константой $\\frac{2}{|B|^2}$, значит произведение $(B\\alpha - A\\beta) \\cdot \\frac{1}{(B+\\beta)B} \\to 0$, откуда $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{A}{B}$."
        }
      ],
      workedExample: {
        title: "Разбор капканов неравенств и суммы на конкретных функциях",
        problem:
          "Проверить на контрпримерах: 1) почему $f(x) > g(x)$ не влечёт $A > B$; 2) почему $A \\le B$ не влечёт $f(x) \\le g(x)$; 3) почему из существования $\\lim (f + g)$ не следует существование $\\lim f$ и $\\lim g$.",
        answer: "1) $x^2 > 0$, но пределы равны $0$; 2) $x^2\\cos(1/x)$ и $0$; 3) $\\cos(1/x) + (-\\cos(1/x)) \\equiv 0$."
      },
      steps: [
        {
          action: "Берём $f(x) = x^2$ и $g(x) \\equiv 0$ при $x \\to 0$. При всех $x \\ne 0$ строго $x^2 > 0$, но $\\lim_{x \\to 0} x^2 = 0 = \\lim_{x \\to 0} 0$.",
          why: "При переходе к пределу строгое неравенство ослабляется до нестрогого $A \\ge B$ (свойство $5^\\circ$)."
        },
        {
          action: "Берём $f(x) = x^2 \\cos(1/x)$ и $g(x) \\equiv 0$. Их пределы в нуле равны $A = B = 0$ (выполнено $A \\le B$), но при $x_n = \\frac{1}{2\\pi n} \\to 0$ имеем $f(x_n) = x_n^2 > 0$.",
          why: "В свойстве $4^\\circ$ строгое $A < B$ нельзя заменить на $A \\le B$: при равных пределах $f(x)$ может бесконечно много раз оказываться больше $g(x)$."
        },
        {
          action: "Берём $f(x) = \\cos(1/x)$ и $g(x) = -\\cos(1/x)$. Их сумма $f(x) + g(x) \\equiv 0$ имеет предел $0$ при $x \\to 0$, но ни у $f$, ни у $g$ предела в нуле нет.",
          why: "Арифметика пределов $8^\\circ$ работает только в одну сторону: если существуют пределы слагаемых, существует и предел суммы."
        }
      ],
      traps: [
        {
          title: "Разбивать $\\lim(f(x) + g(x))$ на сумму пределов до проверки их существования",
          detail: "Если слагаемые по отдельности не имеют конечного предела (как $\\cos(1/x)$ и $-\\cos(1/x)$ или $\\frac{1}{x} - \\frac{1}{x}$), разбивать предел суммы запрещено."
        },
        {
          title: "Забыть двойную оговорку для предела частного ($g(x) \\ne 0$ в $\\dot{U}(a)$ И $B \\ne 0$)",
          detail: "В формулировке $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{A}{B}$ важно требовать одновременно оба условия: $g(x) \\ne 0$ в проколотой окрестности (чтобы дробь была определена) и $B \\ne 0$ (чтобы работала оценка $|B + \\beta(x)| > \\frac{|B|}{2}$ и не было деления на ноль в ответе)."
        }
      ],
      selfCheck: {
        question: "Зачем в доказательстве предела частного мы берём именно $\\varepsilon = \\frac{|B|}{2}$?",
        answer: "Чтобы по неравенству треугольника получить $|B + \\beta(x)| > |B| - \\frac{|B|}{2} = \\frac{|B|}{2} > 0$ — строго положительную нижнюю границу для знаменателя."
      }
    },
    {
      id: "mathan-09-c6",
      kind: "proof",
      title: "Теорема 2.1: Первый замечательный предел $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$",
      prereqs: [
        { text: "Теорема о зажатой функции (свойство $6^\\circ$) и арифметика пределов ($8^\\circ$).", termId: "limit-func" },
        { text: "Площадь кругового сектора радиуса $r$ с центральным углом $\\alpha$ в радианах: $S_{\\text{сект}} = \\frac{1}{2}\\alpha r^2$.", termId: "first-remarkable" }
      ],
      intuition:
        "На единичной окружности при очень маленьком угле $x$ (в радианах!) длина дуги равна $x$, а высота опущенного перпендикуляра — $\\sin x$. Когда угол сжимается к нулю, маленькая дуга почти выпрямляется в вертикальный отрезок, поэтому отношение $\\frac{\\sin x}{x}$ стремится к $1$. Строгое доказательство Чистякова зажимает площадь треугольника $OBA$ между площадями двух секторов (меньшего радиуса $\\cos x$ и большего радиуса $1$), а попутно даёт важнейшее неравенство $|\\sin x| \\le |x|$ для всех $x \\in \\mathbb{R}$.",
      visual: {
        type: "svg",
        caption: "Единичная окружность: малый сектор $OCD$ (радиус $\\cos x$) $\\subset$ треугольник $OBA$ $\\subset$ большой сектор $OBA$ (радиус $1$)",
        content: `<svg viewBox="0 0 540 245" width="540" height="245" role="img" aria-label="Геометрическое доказательство первого замечательного предела на единичной окружности">
  <rect x="8" y="8" width="524" height="229" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Центр O = (76, 205), R = 175, угол x = 36 deg: cos=0.809, sin=0.588 -->
  <!-- A = (251, 205), B = (76 + 141.6, 205 - 102.9) = (217.6, 102.1), C = (217.6, 205) -->
  <!-- Малый радиус r = 141.6: D на OB: (76 + 141.6*0.809, 205 - 141.6*0.588) = (190.6, 121.7) -->

  <!-- Большой сектор OBA -->
  <path d="M76,205 L251,205 A175,175 0 0,0 217.6,102.1 Z" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.6"/>
  <!-- Треугольник OBA -->
  <polygon points="76,205 251,205 217.6,102.1" fill="rgba(52, 211, 153, 0.16)" stroke="#34D399" stroke-width="1.8"/>
  <!-- Малый сектор OCD -->
  <path d="M76,205 L217.6,205 A141.6,141.6 0 0,0 190.6,121.7 Z" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.8"/>

  <!-- Перпендикуляр BC -->
  <line x1="217.6" y1="102.1" x2="217.6" y2="205" stroke="#E5E7EB" stroke-width="1.6" stroke-dasharray="4 3"/>
  <rect x="208.6" y="196" width="9" height="9" fill="none" stroke="#E5E7EB" stroke-width="1.1"/>

  <!-- Точки -->
  <circle cx="76" cy="205" r="3.5" fill="#E5E7EB"/>
  <circle cx="251" cy="205" r="3.5" fill="#60A5FA"/>
  <circle cx="217.6" cy="102.1" r="3.5" fill="#34D399"/>
  <circle cx="217.6" cy="205" r="3.5" fill="#F59E0B"/>
  <circle cx="190.6" cy="121.7" r="3.5" fill="#F59E0B"/>

  <!-- Метки точек -->
  <text x="64" y="218" fill="#E5E7EB" font-size="12" font-weight="700">O</text>
  <text x="258" y="218" fill="#93C5FD" font-size="12" font-weight="700">A</text>
  <text x="223" y="96" fill="#6EE7B7" font-size="12" font-weight="700">B</text>
  <text x="217.6" y="222" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">C</text>
  <text x="178" y="116" fill="#FCD34D" font-size="12" font-weight="700">D</text>
  <text x="122" y="196" fill="#E5E7EB" font-size="11.5">x</text>
  <text x="232" y="158" fill="#E5E7EB" font-size="10.5">sin x</text>
  <text x="148" y="221" fill="#9CA3AF" font-size="10.5" text-anchor="middle">cos x</text>

  <!-- Правая карточка с площадями -->
  <rect x="292" y="24" width="224" height="196" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="404" y="48" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">Сравнение площадей (0 &lt; x &lt; π/2)</text>
  <text x="306" y="78" fill="#FCD34D" font-size="11.5">1. Сектор OCD = ½ x cos²x</text>
  <text x="306" y="104" fill="#6EE7B7" font-size="11.5">2. Треуг. OBA = ½ sin x</text>
  <text x="306" y="130" fill="#93C5FD" font-size="11.5">3. Сектор OBA = ½ x</text>
  <line x1="306" y1="146" x2="502" y2="146" stroke="#262e40"/>
  <text x="404" y="170" fill="#E5E7EB" font-size="11.5" font-weight="600" text-anchor="middle">Делим на ½ x &gt; 0:</text>
  <text x="404" y="196" fill="#6EE7B7" font-size="12.5" font-weight="700" text-anchor="middle">cos²x &lt; (sin x) / x &lt; 1</text>
</svg>`
      },
      formal:
        "**Теорема 2.1 (Первый замечательный предел).** При измерении угла $x$ в радианах:\n" +
        "$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$$\n" +
        "**Попутное глобальное неравенство (используется далее в доказательстве непрерывности $\\sin x$):**\n" +
        "$$\\forall x \\in \\mathbb{R}: \\quad |\\sin x| \\le |x|$$",
      symbolLegend: [
        { symbol: "$x$", meaning: "угол в радианах (при измерении в градусах предел равен $\\frac{\\pi}{180}$, а не $1$)" },
        { symbol: "$S_{\\text{сект } OCD}$", meaning: "площадь малого сектора радиуса $|OC| = \\cos x$, равная $\\frac{1}{2} x \\cos^2 x$" }
      ],
      proofSteps: [
        {
          action: "**Шаг 1 ($0 < x < \\frac{\\pi}{2}$):** на единичной окружности ($|OA|=|OB|=1$) опускаем $BC \\perp OA$ ($|OC|=\\cos x$, $|BC|=\\sin x$) и проводим дугу $CD$ радиуса $\\cos x$. Из вложения фигур $S_{\\text{сект } OCD} < S_{\\triangle OBA} < S_{\\text{сект } OBA}$.",
          why: "Подставляем формулы площадей: $\\frac{1}{2}x\\cos^2 x < \\frac{1}{2} \\cdot 1 \\cdot \\sin x < \\frac{1}{2}x \\cdot 1^2$. Делим все три части на положительное число $\\frac{1}{2}x > 0$ и получаем $\\cos^2 x < \\frac{\\sin x}{x} < 1$."
        },
        {
          action: "**Шаг 2 ($0 < |x| < \\frac{\\pi}{2}$):** распространяем неравенство на отрицательные углы $-\\frac{\\pi}{2} < x < 0$: $\\cos^2 x < \\frac{\\sin x}{x} = \\frac{|\\sin x|}{|x|} < 1$.",
          why: "Обе функции чётные: $\\cos^2(-x) = \\cos^2 x$ и $\\frac{\\sin(-x)}{-x} = \\frac{-\\sin x}{-x} = \\frac{\\sin x}{x} > 0$, поэтому замена $x$ на $-x$ сохраняет все неравенства."
        },
        {
          action: "**Шаг 3 (глобальная оценка $|\\sin x| \\le |x|$ для всех $x \\in \\mathbb{R}$):** при $x = 0$ имеем $0 \\le 0$; при $0 < |x| \\le 1 < \\frac{\\pi}{2}$ из Шага 2 умножаем $\\frac{|\\sin x|}{|x|} < 1$ на $|x|$; при $|x| > 1$ верно $|\\sin x| \\le 1 < |x|$.",
          why: "Таким образом, $|\\sin x| \\le |x|$ доказано для всей числовой прямой $\\mathbb{R}$."
        },
        {
          action: "**Шаг 4 (предельный переход):** из $0 \\le |\\sin x| \\le |x|$ и $\\lim_{x \\to 0} |x| = 0$ по $6^\\circ$ получаем $\\lim_{x \\to 0} |\\sin x| = 0$, а из $-|\\sin x| \\le \\sin x \\le |\\sin x|$ получаем $\\lim_{x \\to 0} \\sin x = 0$.",
          why: "Тогда по арифметике пределов $\\lim_{x \\to 0} \\cos^2 x = \\lim_{x \\to 0}(1 - \\sin^2 x) = 1 - 0^2 = 1$. Применяем теорему о зажатой функции $6^\\circ$ к $\\cos^2 x < \\frac{\\sin x}{x} < 1$ на $\\dot{B}_{\\pi/2}(0)$ и получаем $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$."
        }
      ],
      workedExample: {
        title: "Числовая проверка неравенства $\\cos^2 x < \\frac{\\sin x}{x} < 1$ при $x = 0.1$ рад",
        problem: "Подставить $x = 0.1$ рад в двойное неравенство Шага 1 и сравнить три числа.",
        answer: "$0.9900 < 0.9983 < 1$ — зазор между краями уже меньше $0.01$."
      },
      steps: [
        {
          action: "Считаем левый край: $\\cos(0.1) \\approx 0.99500$, возводим в квадрат: $\\cos^2(0.1) \\approx 0.99003$.",
          why: "Это нижняя граница для отношения $\\frac{\\sin x}{x}$."
        },
        {
          action: "Считаем середину: $\\sin(0.1) \\approx 0.099833$, делим на $x = 0.1$: $\\frac{\\sin(0.1)}{0.1} \\approx 0.99833$.",
          why: "Значение попадает строго внутрь интервала $(0.99003,\\; 1)$."
        },
        {
          action: "Сравниваем: $0.99003 < 0.99833 < 1$. Чем ближе $x$ к $0$, тем плотнее $\\cos^2 x$ прижимает дробь к единице.",
          why: "Это наглядно подтверждает работу теоремы о зажатой функции."
        }
      ],
      traps: [
        {
          title: "Забыть объяснить, почему $\\lim_{x \\to 0} \\cos^2 x = 1$ без ссылки на непрерывность",
          detail: "На момент Лекции 9 непрерывность $\\cos x$ ещё не доказана! Поэтому в Шаге 4 обязательно выводим $\\sin x \\to 0$ из $|\\sin x| \\le |x|$, а уже из него $\\cos^2 x = 1 - \\sin^2 x \\to 1$ по арифметике пределов."
        },
        {
          title: "Применять $\\frac{\\sin x}{x} \\to 1$ при $x \\to \\infty$ или для угла в градусах",
          detail: "При $x \\to \\infty$ дробь $\\frac{\\sin x}{x} \\to 0$ (ограниченная на б.м. $1/x$), а не к $1$! Первый замечательный предел работает только при аргументе синуса, стремящемся к $0$."
        }
      ],
      selfCheck: {
        question: "Чему равен предел $\\lim_{x \\to \\infty} \\frac{\\sin x}{x}$ и почему это НЕ первый замечательный предел?",
        answer: "Он равен $0$, потому что $\\frac{1}{x} \\to 0$ (бесконечно малая), а $|\\sin x| \\le 1$ (ограничена); произведение б.м. на ограниченную стремится к $0$. Первый замечательный предел работает только при $x \\to 0$."
      }
    }
  ]
});
