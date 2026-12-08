window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "mathan-12",
  subjectId: "mathan",
  category: "lecture",
  number: 12,
  title: "Лекция 12 (09.12). Непрерывные функции: локальные и глобальные свойства, разрывы и равномерная непрерывность",
  summary:
    "Односторонняя непрерывность и класс C[a,b], зависимость δ(a, ε) на примере x², локальные свойства непрерывных функций (ограниченность, сохранение знака, операции и композиция), классификация точек разрыва (устранимый, 1-го и 2-го рода), теоремы Больцано–Коши, Больцано–Дарбу, Вейерштрасса, образ отрезка f([a,b]) = [m, M], равномерная непрерывность и теорема Кантора.",
  tags: [
    "односторонняя непрерывность",
    "локальные свойства",
    "сохранение знака",
    "точки разрыва",
    "разрыв первого и второго рода",
    "Больцано–Коши",
    "свойство Дарбу",
    "теорема Вейерштрасса",
    "равномерная непрерывность",
    "теорема Кантора"
  ],
  sources: [
    "09-12-lec/Снимок экрана 2026-12-08 182910.png — 183033.png (1. Непрерывные функции I: локальные свойства, стр. 1–4)",
    "09-12-lec/Снимок экрана 2026-12-08 183148.png — 183221.png (2. Непрерывные функции II: глобальные свойства, стр. 1–4)"
  ],
  cards: [
    {
      id: "mathan-12-c1",
      kind: "definition",
      title: "Односторонняя непрерывность (слева и справа), класс $C[a,b]$ и зависимость $\\delta(a, \\varepsilon)$",
      prereqs: [
        { text: "Определение непрерывности функции $f$ в точке $a \\in X$ на языке $\\varepsilon$–$\\delta$ и класс $C(X)$ (Лекция 11).", termId: "continuous-func" },
        { text: "Понятие окрестности $B_\\delta(a) = (a - \\delta, a + \\delta)$ и односторонних пределов $f(a-0)$, $f(a+0)$.", termId: "neighborhood" }
      ],
      intuition:
        "Когда мы проверяем непрерывность в обычной внутренней точке $a$, к ней можно подходить и слева, и справа. Но у отрезка $[a, b]$ есть границы: к левому концу $a$ можно подойти только справа, а к правому концу $b$ — только слева (за пределами $[a,b]$ функции просто нет). Поэтому вводят одностороннюю непрерывность — по «половинкам» окрестности $(a-\\delta, a]$ и $[a, a+\\delta)$. А прямой $\\varepsilon$–$\\delta$ разбор для $y = x^2$ впервые ярко показывает важный феномен: для одной и той же точности $\\varepsilon$ ширина шага $\\delta(a, \\varepsilon)$ зависит от того, в какой точке $a$ мы стоим — чем круче график, тем мельче приходится брать $\\delta$.",
      visual: {
        type: "svg",
        caption: "Односторонние полуокрестности в точке $a$ (слева) и определение класса $C[a,b]$ на отрезке с граничными условиями (справа)",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Схема односторонней непрерывности и класса C[a,b]">
  <rect x="6" y="6" width="528" height="193" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: непрерывность слева и справа в точке a -->
  <rect x="16" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="140" y="36" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">Непрерывность слева и справа</text>

  <!-- Ось x -->
  <line x1="34" y1="126" x2="246" y2="126" stroke="#4B5563" stroke-width="1.4"/>
  <!-- Левая полуокрестность (a-δ, a] -->
  <line x1="68" y1="126" x2="140" y2="126" stroke="#60A5FA" stroke-width="4.5"/>
  <circle cx="68" cy="126" r="4" fill="#161b26" stroke="#60A5FA" stroke-width="2"/>
  <!-- Правая полуокрестность [a, a+δ) -->
  <line x1="140" y1="126" x2="212" y2="126" stroke="#34D399" stroke-width="4.5"/>
  <circle cx="212" cy="126" r="4" fill="#161b26" stroke="#34D399" stroke-width="2"/>
  <!-- Точка a -->
  <circle cx="140" cy="126" r="5" fill="#F59E0B"/>
  <text x="140" y="146" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">a</text>
  <text x="68" y="146" fill="#93C5FD" font-size="10.5" text-anchor="middle">a−δ</text>
  <text x="212" y="146" fill="#6EE7B7" font-size="10.5" text-anchor="middle">a+δ</text>

  <!-- Подписи сверху -->
  <rect x="28" y="54" width="102" height="44" rx="6" fill="#10131b" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="79" y="72" fill="#93C5FD" font-size="10.5" font-weight="600" text-anchor="middle">слева: (a−δ, a]</text>
  <text x="79" y="88" fill="#E5E7EB" font-size="10.5" text-anchor="middle">f(a−0) = f(a)</text>

  <rect x="150" y="54" width="102" height="44" rx="6" fill="#10131b" stroke="#34D399" stroke-width="1.2"/>
  <text x="201" y="72" fill="#6EE7B7" font-size="10.5" font-weight="600" text-anchor="middle">справа: [a, a+δ)</text>
  <text x="201" y="88" fill="#E5E7EB" font-size="10.5" text-anchor="middle">f(a+0) = f(a)</text>

  <text x="140" y="174" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Обе сразу ⇔ непрерывна в точке a</text>

  <!-- Правая панель: класс C[a,b] -->
  <rect x="276" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="400" y="36" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">Класс C[a, b] на отрезке</text>

  <!-- График непрерывной кривой на [a,b] -->
  <line x1="296" y1="142" x2="508" y2="142" stroke="#4B5563" stroke-width="1.4"/>
  <line x1="322" y1="142" x2="478" y2="142" stroke="#34D399" stroke-width="3.5"/>
  <path d="M322,114 C355,66 405,126 435,76 C452,58 468,72 478,84" fill="none" stroke="#60A5FA" stroke-width="2.5"/>
  <!-- Пунктиры к концам -->
  <line x1="322" y1="114" x2="322" y2="142" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="478" y1="84" x2="478" y2="142" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <circle cx="322" cy="114" r="4.5" fill="#F59E0B"/>
  <circle cx="478" cy="84" r="4.5" fill="#F59E0B"/>
  <circle cx="322" cy="142" r="4" fill="#F59E0B"/>
  <circle cx="478" cy="142" r="4" fill="#F59E0B"/>

  <text x="322" y="158" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">a</text>
  <text x="478" y="158" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">b</text>
  <text x="322" y="176" fill="#9CA3AF" font-size="10" text-anchor="middle">f(a+0)=f(a)</text>
  <text x="478" y="176" fill="#9CA3AF" font-size="10" text-anchor="middle">f(b−0)=f(b)</text>
  <text x="400" y="158" fill="#6EE7B7" font-size="10.5" text-anchor="middle">f ∈ C(a, b)</text>
</svg>`
      },
      formal:
        "**Определение 1.5 (односторонняя непрерывность).** Пусть $X = U(a) \\subset \\mathbb{R}$ ($a \\in X$).\n" +
        "- Функция $f$ **непрерывна слева** в точке $a$, если $\\lim_{x \\to a-0} f(x) = f(a)$, что равносильно:\n" +
        "$$\\forall \\varepsilon > 0\\; \\exists \\delta > 0\\; \\forall x \\in (a - \\delta, a]:\\; |f(x) - f(a)| < \\varepsilon$$\n" +
        "- Функция $f$ **непрерывна справа** в точке $a$, если $\\lim_{x \\to a+0} f(x) = f(a)$, что равносильно:\n" +
        "$$\\forall \\varepsilon > 0\\; \\exists \\delta > 0\\; \\forall x \\in [a, a + \\delta):\\; |f(x) - f(a)| < \\varepsilon$$\n" +
        "- **Критерий:** $f: U(a) \\to \\mathbb{R}$ непрерывна в точке $a \\iff f$ непрерывна слева в $a$ и непрерывна справа в $a$.\n\n" +
        "**Классы непрерывных функций на промежутках:**\n" +
        "- На интервале $(a, b)$: $C(a, b) = \\left\\{ f: (a, b) \\to \\mathbb{R} \\mid \\lim_{y \\to x} f(y) = f(x)\\; \\forall x \\in (a, b) \\right\\}$.\n" +
        "- На отрезке $[a, b]$ ($a < b$): $C[a, b] = \\left\\{ f: [a, b] \\to \\mathbb{R} \\mid f \\in C(a, b),\\; f(a+0) = f(a) \\text{ и } f(b-0) = f(b) \\right\\}$.",
      symbolLegend: [
        { symbol: "$f(a - 0)$", meaning: "предел слева $\\lim_{x \\to a - 0} f(x)$" },
        { symbol: "$f(a + 0)$", meaning: "предел справа $\\lim_{x \\to a + 0} f(x)$" },
        { symbol: "$C[a, b]$", meaning: "множество всех функций, непрерывных на отрезке $[a, b]$ (внутри — двусторонне, в $a$ — справа, в $b$ — слева)" },
        { symbol: "$\\delta(a, \\varepsilon)$", meaning: "радиус окрестности точки $a$, который в общем случае зависит и от $\\varepsilon$, и от самой точки $a$" }
      ],
      workedExample: {
        title: "Прямой $\\varepsilon$–$\\delta$ вывод непрерывности $y = x^2$ (Пример 1.4, п. 5) и числовой тест",
        problem:
          "Доказать напрямую по определению ($\\varepsilon$–$\\delta$), что $f(x) = x^2 \\in C(\\mathbb{R})$, и вычислить $\\delta(a, \\varepsilon)$ при $\\varepsilon = 0{,}1$ в точках $a = 1$ и $a = 10$.",
        answer:
          "$\\delta(a, \\varepsilon) = \\sqrt{a^2 + \\varepsilon} - |a| = \\dfrac{\\varepsilon}{\\sqrt{a^2 + \\varepsilon} + |a|}$. При $\\varepsilon = 0{,}1$: $\\delta(1; 0{,}1) \\approx 0{,}0488$, а $\\delta(10; 0{,}1) \\approx 0{,}0050$ (почти в $10$ раз меньше!)."
      },
      steps: [
        {
          action: "Оцениваем $|f(x) - f(a)| = |x^2 - a^2| = |x - a| \\cdot |x + a|$. Внутри второго модуля добавляем и вычитаем $a$: $|x + a| = |(x - a) + 2a| \\le |x - a| + 2|a|$.",
          why: "Используем формулу разности квадратов и неравенство треугольника $|u + v| \\le |u| + |v|$, чтобы всё выражение зависело только от $|x - a|$ и фиксированной точки $a$."
        },
        {
          action: "При $|x - a| < \\delta$ получаем $|x^2 - a^2| \\le |x - a|(|x - a| + 2|a|) < \\delta(\\delta + 2|a|)$. Приравниваем правую часть к $\\varepsilon$: $\\delta^2 + 2|a|\\delta - \\varepsilon = 0$.",
          why: "Если мы подберём $\\delta > 0$ так, чтобы $\\delta(\\delta + 2|a|) = \\varepsilon$, то строгое неравенство $|x^2 - a^2| < \\varepsilon$ выполнится автоматически."
        },
        {
          action: "Решаем квадратное уравнение относительно $\\delta$: $D/4 = |a|^2 + \\varepsilon = a^2 + \\varepsilon > 0$. Берём положительный корень $\\delta = -|a| + \\sqrt{a^2 + \\varepsilon} = \\sqrt{a^2 + \\varepsilon} - |a|$.",
          why: "Второй корень $-|a| - \\sqrt{a^2 + \\varepsilon} < 0$ не подходит, так как по определению $\\delta > 0$."
        },
        {
          action: "Преобразуем $\\delta$ умножением на сопряжённое: $\\delta = \\dfrac{(\\sqrt{a^2 + \\varepsilon} - |a|)(\\sqrt{a^2 + \\varepsilon} + |a|)}{\\sqrt{a^2 + \\varepsilon} + |a|} = \\dfrac{a^2 + \\varepsilon - a^2}{\\sqrt{a^2 + \\varepsilon} + |a|} = \\dfrac{\\varepsilon}{\\sqrt{a^2 + \\varepsilon} + |a|}$.",
          why: "В этой дроби сразу видно поведение $\\delta(a, \\varepsilon)$: числитель фиксирован ($\\varepsilon$), а знаменатель растёт вместе с $|a|$, значит $\\delta \\to 0$ при $|a| \\to \\infty$."
        },
        {
          action: "Подставляем числа при $\\varepsilon = 0{,}1$: для $a = 1$ имеем $\\delta = \\dfrac{0{,}1}{\\sqrt{1{,}1} + 1} \\approx \\dfrac{0{,}1}{2{,}0488} \\approx 0{,}0488$; для $a = 10$ имеем $\\delta = \\dfrac{0{,}1}{\\sqrt{100{,}1} + 10} \\approx \\dfrac{0{,}1}{20{,}005} \\approx 0{,}0050$.",
          why: "Числовой тест подтверждает: единого $\\delta$ для всех $a \\in \\mathbb{R}$ у $y = x^2$ нет (в отличие от $y = \\sin x$, где всегда хватает $\\delta = \\varepsilon$)."
        }
      ],
      traps: [
        {
          title: "Требовать двустороннюю непрерывность на концах отрезка $[a, b]$",
          detail: "В точке $a$ для функции $f \\in C[a,b]$ предел слева $f(a-0)$ не существует, потому что слева от $a$ функция не определена. На концах $a$ и $b$ проверяют только $f(a+0) = f(a)$ и $f(b-0) = f(b)$."
        },
        {
          title: "Забыть включить саму точку $a$ в полуокрестность",
          detail: "В определении непрерывности слева пишут $x \\in (a - \\delta, a]$ (квадратная скобка в $a$), а справа — $x \\in [a, a + \\delta)$. В самой точке $x = a$ неравенство $|f(a) - f(a)| = 0 < \\varepsilon$ выполняется автоматически."
        }
      ],
      selfCheck: {
        question: "Функция $f(x) = [x]$ (целая часть числа) в точке $a = 2$ непрерывна слева, справа или с обеих сторон?",
        answer: "Только справа! При $x \\in [2, 3)$ имеем $[x] = 2 = f(2)$, поэтому $f(2+0) = 2 = f(2)$. А при $x \\in [1, 2)$ имеем $[x] = 1$, поэтому $f(2-0) = 1 \\ne 2 = f(2)$ — слева непрерывности нет."
      }
    },

    {
      id: "mathan-12-c2",
      kind: "theorem",
      title: "Локальные свойства непрерывных функций ($1^\\circ$–$4^\\circ$): ограниченность, знак, операции и композиция",
      prereqs: [
        { text: "Определение непрерывности функции в точке $a$: $\\forall \\varepsilon > 0\\; \\exists \\delta > 0\\; \\forall x \\in B_\\delta(a): |f(x) - f(a)| < \\varepsilon$.", termId: "continuous-func" },
        { text: "Арифметические свойства пределов и теорема о пределе сложной функции (Лекции 9–10).", termId: "limit-func" }
      ],
      intuition:
        "Локальные свойства — это всё, что можно гарантировать о функции, заглянув лишь в крошечную окрестность $B_\\delta(a)$ одной точки $a$. Если $f$ непрерывна в $a$, она не может мгновенно «улететь в бесконечность» рядом с $a$ (локальная ограниченность) и не может мгновенно «перепрыгнуть через ноль», если в самой точке $f(a) \\ne 0$ (сохранение знака). А свойства $3^\\circ$ и $4^\\circ$ работают как конструктор: из пары базовых непрерывных кирпичиков ($c, x, \\sin x, \\cos x, \\ln x$) мы мгновенно собираем непрерывность любых многочленов, дробей и сложных композиций без новых $\\varepsilon$–$\\delta$ выкладок.",
      visual: {
        type: "svg",
        caption: "Слева — локальная ограниченность ($\\varepsilon = 1 \\implies |f(x)| < 1 + |f(a)|$); справа — сохранение знака ($\\varepsilon = \\frac{1}{2}|f(a)|$ удерживает график выше нуля)",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Визуализация локальной ограниченности и сохранения знака">
  <rect x="6" y="6" width="528" height="193" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: 1° Локальная ограниченность -->
  <rect x="16" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="140" y="35" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">1° Локальная ограниченность (ε = 1)</text>
  <!-- Коридор ε=1 -->
  <rect x="86" y="56" width="108" height="62" fill="#60A5FA" fill-opacity="0.14" stroke="#60A5FA" stroke-width="1" stroke-dasharray="4 3"/>
  <line x1="32" y1="154" x2="248" y2="154" stroke="#4B5563" stroke-width="1.3"/>
  <line x1="46" y1="46" x2="46" y2="162" stroke="#4B5563" stroke-width="1.3"/>
  <!-- Кривая -->
  <path d="M56,112 C88,108 110,92 140,87 C168,82 184,72 224,60" fill="none" stroke="#34D399" stroke-width="2.4"/>
  <circle cx="140" cy="87" r="4" fill="#F59E0B"/>
  <line x1="140" y1="87" x2="140" y2="154" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="140" y="169" fill="#FCD34D" font-size="11" text-anchor="middle">a</text>
  <text x="86" y="169" fill="#93C5FD" font-size="10" text-anchor="middle">a−δ</text>
  <text x="194" y="169" fill="#93C5FD" font-size="10" text-anchor="middle">a+δ</text>
  <text x="200" y="62" fill="#93C5FD" font-size="9.5">f(a)+1</text>
  <text x="200" y="118" fill="#93C5FD" font-size="9.5">f(a)−1</text>
  <text x="140" y="183" fill="#9CA3AF" font-size="10" text-anchor="middle">|f(x)| &lt; 1 + |f(a)| =: c</text>

  <!-- Правая панель: 2° Сохранение знака -->
  <rect x="276" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="400" y="35" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">2° Сохранение знака (ε = ½|f(a)|)</text>
  <!-- Ось x (y = 0) -->
  <line x1="292" y1="146" x2="508" y2="146" stroke="#F87171" stroke-width="1.6"/>
  <text x="502" y="141" fill="#FCA5A5" font-size="9.5" text-anchor="end">y = 0</text>
  <line x1="306" y1="46" x2="306" y2="162" stroke="#4B5563" stroke-width="1.3"/>
  <!-- Коридор [½f(a), 3/2 f(a)] -->
  <rect x="348" y="64" width="104" height="54" fill="#34D399" fill-opacity="0.16" stroke="#34D399" stroke-width="1.2" stroke-dasharray="4 3"/>
  <!-- Зазор до нуля -->
  <line x1="336" y1="118" x2="336" y2="146" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="331" y="135" fill="#FCD34D" font-size="9.5" text-anchor="end">½f(a)&gt;0</text>
  <!-- Кривая -->
  <path d="M316,136 C340,126 365,104 400,91 C432,80 458,74 494,96" fill="none" stroke="#60A5FA" stroke-width="2.4"/>
  <circle cx="400" cy="91" r="4" fill="#F59E0B"/>
  <line x1="400" y1="91" x2="400" y2="146" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="400" y="162" fill="#FCD34D" font-size="11" text-anchor="middle">a</text>
  <text x="348" y="162" fill="#6EE7B7" font-size="10" text-anchor="middle">a−δ</text>
  <text x="452" y="162" fill="#6EE7B7" font-size="10" text-anchor="middle">a+δ</text>
  <text x="400" y="183" fill="#9CA3AF" font-size="10" text-anchor="middle">Внутри Bδ(a) график не дотянется до 0</text>
</svg>`
      },
      formal:
        "**Локальные свойства.** Пусть функции $f, \\varphi: U(a) \\to \\mathbb{R}$ непрерывны в точке $a$. Тогда:\n" +
        "- **$1^\\circ$ (локальная ограниченность):** $\\exists c > 0\\; \\exists \\delta > 0\\; \\forall x \\in B_\\delta(a):\\; |f(x)| \\le c$.\n" +
        "- **$2^\\circ$ (сохранение знака):** если $f(a) > 0$, то $\\exists \\delta > 0\\; \\forall x \\in B_\\delta(a):\\; f(x) > 0$; если $f(a) < 0$, то $\\exists \\delta > 0\\; \\forall x \\in B_\\delta(a):\\; f(x) < 0$ *(в конспекте лекции кратко записано $f(a) \\gtrless 0 \\implies f(x) \\gtrless 0$)*.\n" +
        "- **$3^\\circ$ (арифметические операции):** в точке $a$ непрерывны сумма $f + \\varphi$, произведение $f \\cdot \\varphi$ и частное $\\dfrac{f}{\\varphi}$ (если $\\varphi(a) \\ne 0$).\n" +
        "- **$4^\\circ$ (непрерывность композиции):** если $f: U(a) \\to V(b)$ непрерывна в точке $a$, а $g: V(b) \\to \\mathbb{R}$ непрерывна в точке $b := f(a) \\in \\mathbb{R}$, то композиция $(g \\circ f)(x) = g(f(x))$ непрерывна в точке $a$.",
      symbolLegend: [
        { symbol: "$U(a)$", meaning: "некоторая окрестность точки $a$, в которой определены $f$ и $\\varphi$" },
        { symbol: "$B_\\delta(a)$", meaning: "симметричная $\\delta$-окрестность $(a - \\delta, a + \\delta) \\subset U(a)$" },
        { symbol: "$g \\circ f$", meaning: "композиция (сложная функция): $(g \\circ f)(x) = g\\big(f(x)\\big)$" }
      ],
      proofSteps: [
        {
          action: "Доказательство $1^\\circ$: выбираем конкретное $\\varepsilon = 1$. Находим $\\delta > 0$ такое, что $B_\\delta(a) \\subset U(a)$ и $|f(x) - f(a)| < 1$ для всех $x \\in B_\\delta(a)$. Тогда $|f(x)| = |(f(x) - f(a)) + f(a)| \\le |f(x) - f(a)| + |f(a)| < 1 + |f(a)| =: c$.",
          why: "Применили определение непрерывности при $\\varepsilon = 1$ и неравенство треугольника $|u + v| \\le |u| + |v|$. Число $c = 1 + |f(a)| > 0$ не зависит от $x$."
        },
        {
          action: "Доказательство $2^\\circ$: так как $f(a) \\ne 0$, полагаем $\\varepsilon = \\dfrac{1}{2}|f(a)| > 0$. По непрерывности найдётся $\\delta > 0$, что для всех $x \\in B_\\delta(a)$ верно $|f(x) - f(a)| < \\varepsilon$, то есть $f(a) - \\varepsilon < f(x) < f(a) + \\varepsilon$.",
          why: "Раскрыли неравенство с модулем $|t - t_0| < \\varepsilon \\iff t_0 - \\varepsilon < t < t_0 + \\varepsilon$."
        },
        {
          action: "Разбираем два знака в $2^\\circ$: если $f(a) > 0$, то $|f(a)| = f(a)$, откуда $f(x) > f(a) - \\frac{1}{2}f(a) = \\frac{1}{2}f(a) > 0$. Если $f(a) < 0$, то $|f(a)| = -f(a)$, значит $\\varepsilon = -\\frac{1}{2}f(a)$, откуда $f(x) < f(a) + \\left(-\\frac{1}{2}f(a)\\right) = \\frac{1}{2}f(a) < 0$.",
          why: "Внимание на знак модуля при $f(a) < 0$: именно из-за $|f(a)| = -f(a)$ сумма $f(a) + \\varepsilon$ превращается в $f(a) - \\frac{1}{2}f(a) = \\frac{1}{2}f(a)$, что строго меньше нуля."
        },
        {
          action: "Доказательство $3^\\circ$: для суммы $\\lim_{x \\to a}(f + \\varphi)(x) = \\lim_{x \\to a} f(x) + \\lim_{x \\to a} \\varphi(x) = f(a) + \\varphi(a) = (f + \\varphi)(a)$. Для произведения $\\lim_{x \\to a}(f \\cdot \\varphi)(x) = \\lim_{x \\to a} f(x) \\cdot \\lim_{x \\to a} \\varphi(x) = f(a)\\varphi(a)$. Для частного при $\\varphi(a) \\ne 0$ по $2^\\circ$ найдётся $B_\\delta(a)$, где $\\varphi(x) \\ne 0$, и $\\lim_{x \\to a} \\frac{f(x)}{\\varphi(x)} = \\frac{\\lim f(x)}{\\lim \\varphi(x)} = \\frac{f(a)}{\\varphi(a)}$.",
          why: "Опираемся на арифметические теоремы о пределе функции. Свойство $2^\\circ$ гарантирует, что знаменатель $\\varphi(x)$ не обнулится вблизи $a$."
        },
        {
          action: "Доказательство $4^\\circ$: по теореме о пределе сложной функции $\\lim_{x \\to a} (g \\circ f)(x) = \\lim_{x \\to a} g(f(x)) = \\lim_{y \\to b} g(y) = g(b) = g(f(a)) = (g \\circ f)(a)$.",
          why: "Здесь даже не нужно требовать $f(x) \\ne b$ в проколотой окрестности, потому что $g$ непрерывна в $b$ (можно также доказать напрямую через $\\varepsilon$–$\\delta$: для $\\varepsilon$ берём $\\gamma$ для $g$, а для $\\gamma$ берём $\\delta$ для $f$)."
        }
      ],
      workedExample: {
        title: "Разбор Примера 1.6: где непрерывна сложная функция $f(x) = \\sin^3\\big(\\ln^2(|\\cos x|)\\big)$?",
        problem:
          "Найти область непрерывности функций: 1) многочлена $P(x) = \\sum_{i=0}^n a_i x^i$; 2) рациональной функции $R(x) = \\dfrac{P(x)}{Q(x)}$; 3) $f(x) = \\sin^3\\big(\\ln^2(|\\cos x|)\\big)$.",
        answer:
          "1) $P \\in C(\\mathbb{R})$; 2) $R$ непрерывна во всех $a \\in \\mathbb{R}$ с $Q(a) \\ne 0$; 3) $f$ непрерывна на $\\mathbb{R} \\setminus \\left\\{ \\dfrac{\\pi}{2} + \\pi k \\mid k \\in \\mathbb{Z} \\right\\}$."
      },
      steps: [
        {
          action: "Многочлен $P(x) = a_0 + a_1 x + \\dots + a_n x^n$ построен из констант $a_i \\in C(\\mathbb{R})$ и $x \\in C(\\mathbb{R})$ конечным числом умножений и сложений. Значит по $3^\\circ$ имеем $P \\in C(\\mathbb{R})$.",
          why: "Степень $x^i = x \\cdot x \\cdots x$ непрерывна как произведение $i$ непрерывных функций, а сумма непрерывных функций непрерывна."
        },
        {
          action: "Рациональная функция $R(x) = \\dfrac{P(x)}{Q(x)}$ — частное двух многочленов из $C(\\mathbb{R})$. По $3^\\circ$ она непрерывна в каждой точке $a$, где знаменатель $Q(a) \\ne 0$.",
          why: "В точках $Q(a) = 0$ функция не определена, а в остальных точках деление на ненулевую непрерывную функцию сохраняет непрерывность."
        },
        {
          action: "Раскладываем $f(x) = \\sin^3(\\ln^2(|\\cos x|))$ в цепочку композиций изнутри наружу: $u_1 = \\cos x \\in C(\\mathbb{R}) \\to u_2 = |u_1| \\in C(\\mathbb{R}) \\to u_3 = \\ln(u_2)$ (определена и непрерывна при $u_2 > 0$) $\\to u_4 = u_3^2 \\to u_5 = \\sin(u_4) \\to u_6 = u_5^3$.",
          why: "Каждое звено цепочки непрерывно на своей области определения; единственное ограничение возникает в $\\ln(|\\cos x|)$, который требует $|\\cos x| > 0$."
        },
        {
          action: "Решаем условие $|\\cos x| > 0 \\iff \\cos x \\ne 0 \\iff x \\ne \\dfrac{\\pi}{2} + \\pi k,\\; k \\in \\mathbb{Z}$.",
          why: "Во всех остальных точках определены все звенья композиции, поэтому по $4^\\circ$ функция $f$ непрерывна на $\\mathbb{R} \\setminus \\{\\frac{\\pi}{2} + \\pi k \\mid k \\in \\mathbb{Z}\\}$."
        }
      ],
      traps: [
        {
          title: "Забыть условие $f(a) \\ne 0$ в свойстве сохранения знака",
          detail: "Если $f(a) = 0$, свойство $2^\\circ$ не работает: например, $f(x) = x$ в точке $a = 0$ равна нулю, а в любой окрестности $(-\\delta, \\delta)$ принимает и положительные, и отрицательные значения."
        },
        {
          title: "Путать локальную ограниченность с глобальной",
          detail: "Функция $f(x) = \\frac{1}{x}$ непрерывна в каждой точке $a > 0$, поэтому она локально ограничена возле любой точки $a > 0$, но на всём интервале $(0, +\\infty)$ она НЕ ограничена!"
        }
      ],
      selfCheck: {
        question: "Почему в доказательстве $2^\\circ$ при $f(a) < 0$ нельзя написать $f(x) < f(a) + \\frac{1}{2}f(a) = \\frac{3}{2}f(a)$?",
        answer: "Потому что при $f(a) < 0$ число $\\frac{1}{2}f(a)$ отрицательно, а $\\varepsilon$ обязано быть строго положительным! Нужно брать $\\varepsilon = \\frac{1}{2}|f(a)| = -\\frac{1}{2}f(a) > 0$, тогда верхняя граница $f(a) + \\varepsilon = f(a) - \\frac{1}{2}f(a) = \\frac{1}{2}f(a) < 0$."
      }
    },

    {
      id: "mathan-12-c3",
      kind: "definition",
      title: "Точки разрыва и их классификация (устранимый, 1-го рода и 2-го рода)",
      prereqs: [
        { text: "Односторонние пределы $f(a-0)$ и $f(a+0)$ и критерий непрерывности в точке.", termId: "one-sided-continuity" },
        { text: "Понятие изолированной и предельной точки множества $X$ (Лекция 11).", termId: "isolated-point" }
      ],
      intuition:
        "Если в точке $a \\in X$ непрерывность сломалась, важно понять, КАК именно она сломалась. Есть ровно три сценария: 1) график спокойно шёл с обеих сторон к одной высоте $A$, но саму точку $a$ «выбили» в другое место — это устранимый разрыв, его можно починить, переопределив одно значение $f(a) := A$; 2) слева и справа график пришёл к конечным, но разным высотам — это конечный скачок (разрыв 1-го рода); 3) хотя бы с одной стороны функция вообще не имеет конечного предела (улетает в $\\pm\\infty$ как $\\frac{1}{x}$, или бешено осциллирует как $\\sin\\frac{1}{x}$) — это разрыв 2-го рода.",
      visual: {
        type: "svg",
        caption: "Три типа точек разрыва: устранимый (слева), скачок 1-го рода (в центре) и разрыв 2-го рода (справа)",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Классификация точек разрыва: устранимый, 1-го рода, 2-го рода">
  <rect x="6" y="6" width="528" height="193" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Панель 1: Устранимый разрыв |sign x| -->
  <rect x="14" y="16" width="164" height="173" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="96" y="35" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Устранимый (1-й род)</text>
  <line x1="26" y1="130" x2="166" y2="130" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="96" y1="50" x2="96" y2="144" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="34" y1="78" x2="92" y2="78" stroke="#60A5FA" stroke-width="2.6"/>
  <line x1="100" y1="78" x2="158" y2="78" stroke="#60A5FA" stroke-width="2.6"/>
  <circle cx="96" cy="78" r="4" fill="#161b26" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="96" cy="130" r="4.2" fill="#F87171"/>
  <text x="96" y="161" fill="#E5E7EB" font-size="10.5" text-anchor="middle">f(x) = |sign x|</text>
  <text x="96" y="177" fill="#9CA3AF" font-size="9.5" text-anchor="middle">f(0−)=f(0+)=1 ≠ f(0)=0</text>

  <!-- Панель 2: Скачок 1-го рода sign x -->
  <rect x="188" y="16" width="164" height="173" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="270" y="35" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">Скачок (1-й род)</text>
  <line x1="200" y1="102" x2="340" y2="102" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="270" y1="50" x2="270" y2="148" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="208" y1="132" x2="266" y2="132" stroke="#F59E0B" stroke-width="2.6"/>
  <line x1="274" y1="72" x2="332" y2="72" stroke="#F59E0B" stroke-width="2.6"/>
  <circle cx="270" cy="132" r="4" fill="#161b26" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="270" cy="72" r="4" fill="#161b26" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="270" cy="102" r="4.2" fill="#34D399"/>
  <text x="270" y="161" fill="#E5E7EB" font-size="10.5" text-anchor="middle">f(x) = sign x</text>
  <text x="270" y="177" fill="#9CA3AF" font-size="9.5" text-anchor="middle">f(0−)=−1 ≠ f(0+)=1</text>

  <!-- Панель 3: Разрыв 2-го рода 1/x -->
  <rect x="362" y="16" width="164" height="173" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.2"/>
  <text x="444" y="35" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Разрыв 2-го рода</text>
  <line x1="374" y1="102" x2="514" y2="102" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="444" y1="50" x2="444" y2="148" stroke="#F87171" stroke-width="1.1" stroke-dasharray="3 3"/>
  <!-- Гипербола 1/x -->
  <path d="M380,109 Q428,112 438,144" fill="none" stroke="#F87171" stroke-width="2.4"/>
  <path d="M450,56 Q460,90 508,95" fill="none" stroke="#F87171" stroke-width="2.4"/>
  <circle cx="444" cy="102" r="3.8" fill="#F87171"/>
  <text x="444" y="161" fill="#E5E7EB" font-size="10.5" text-anchor="middle">1/x или sin(1/x)</text>
  <text x="444" y="177" fill="#9CA3AF" font-size="9.5" text-anchor="middle">нет конечного предела</text>
</svg>`
      },
      formal:
        "**Определение 1.8 (точка разрыва).** Точка $a \\in X$ называется **точкой разрыва** функции $f: X \\to \\mathbb{R}$, если $f$ не является непрерывной в точке $a$:\n" +
        "$$\\exists \\varepsilon > 0\\; \\forall \\delta > 0\\; \\exists x \\in X \\cap (a - \\delta, a + \\delta):\\; |f(x) - f(a)| \\ge \\varepsilon$$\n" +
        "**Замечание 1.9:** любая точка разрыва $a \\in X$ является **предельной точкой** множества $X$ *(поскольку $|f(x) - f(a)| \\ge \\varepsilon > 0$ влечёт $f(x) \\ne f(a)$, значит $x \\ne a$, и в каждой проколотой окрестности $\\dot B_\\delta(a)$ есть точка из $X$)*.\n\n" +
        "**Определение 1.10 (устранимый разрыв).** Точка разрыва $a \\in X$ называется точкой **устранимого разрыва**, если существует конечный предел $\\lim_{x \\to a} f(x) = A \\in \\mathbb{R}$, но $A \\ne f(a)$. Переопределённая функция\n" +
        "$$\\tilde{f}(x) \\stackrel{\\text{def}}{=} \\begin{cases} f(x), & x \\in X \\setminus \\{a\\}, \\\\ A, & x = a \\end{cases}$$\n" +
        "уже непрерывна в точке $a$.\n\n" +
        "**Определение 1.11 (классификация).** Точка разрыва $a \\in X$ называется:\n" +
        "- **точкой разрыва первого рода**, если существуют оба конечных односторонних предела $f(a-0) \\in \\mathbb{R}$ и $f(a+0) \\in \\mathbb{R}$, причём $f(a-0) \\ne f(a)$ или $f(a+0) \\ne f(a)$ *(если область $X \\cap B_\\delta(a)$ лежит только слева или только справа от $a$, требование относится лишь к соответствующему пределу)*;\n" +
        "- **точкой разрыва второго рода**, если хотя бы один из односторонних пределов $f(a-0), f(a+0)$ не существует (в $\\mathbb{R}$, то есть отсутствует или равен $\\pm\\infty$).",
      symbolLegend: [
        { symbol: "$\\tilde{f}(x)$", meaning: "доопределённая (исправленная) в точке $a$ функция, устраняющая разрыв" },
        { symbol: "$\\operatorname{sign} x$", meaning: "знак числа: $1$ при $x>0$, $0$ при $x=0$, $-1$ при $x<0$" },
        { symbol: "$[x],\\; \\{x\\}$", meaning: "целая часть числа (наибольшее целое $\\le x$) и дробная часть $\\{x\\} := x - [x]$" }
      ],
      workedExample: {
        title: "Классификация всех примеров с лекции (Примеры 1.7 и 1.12)",
        problem:
          "Найти и классифицировать точки разрыва функций: 1) $\\operatorname{sign} x$; 2) $|\\operatorname{sign} x|$; 3) $[x]$ и $\\{x\\}$; 4) $\\dfrac{1}{x}$ и $\\sin\\dfrac{1}{x}$ (доопределённые нулём при $x = 0$).",
        answer:
          "1) $x=0$ — разрыв 1-го рода (неустранимый скачок); 2) $x=0$ — устранимый разрыв (частный случай 1-го рода); 3) $x \\in \\mathbb{Z}$ — разрывы 1-го рода (непрерывны справа, но не слева); 4) $x=0$ — разрыв 2-го рода."
      },
      steps: [
        {
          action: "Для $f(x) = \\operatorname{sign} x$: при $a > 0$ в малой окрестности $f(x) \\equiv 1$, при $a < 0$ имеем $f(x) \\equiv -1$ — там функция постоянна, значит непрерывна. В $a = 0$: $f(0-0) = -1$, $f(0+0) = 1$, $f(0) = 0$.",
          why: "Оба односторонних предела конечны и существуют, но не равны друг другу (и не равны $f(0)$). По Опр. 1.11 это точка разрыва 1-го рода (неустранимый скачок величины $1 - (-1) = 2$)."
        },
        {
          action: "Для $f(x) = |\\operatorname{sign} x|$ (равна $1$ при $x \\ne 0$ и $0$ при $x = 0$): считаем $f(0-0) = 1$ и $f(0+0) = 1$, значит $\\lim_{x \\to 0} f(x) = 1 \\ne 0 = f(0)$.",
          why: "Конечный двусторонний предел существует, но не совпадает со значением $f(0)$. По Опр. 1.10 это устранимый разрыв (и он же является разрывом 1-го рода): положив $f(0) := 1$, получаем непрерывную константу $1$."
        },
        {
          action: "Для $[x]$ и $\\{x\\} = x - [x]$ в любой целой точке $a = k \\in \\mathbb{Z}$: справа при $x \\in [k, k+1)$ имеем $[x] = k$, поэтому $[k+0] = k = [k]$ и $\\{k+0\\} = 0 = \\{k\\}$. Слева при $x \\in [k-1, k)$ имеем $[x] = k - 1$, поэтому $[k-0] = k - 1 \\ne k$ и $\\{k-0\\} = k - (k-1) = 1 \\ne 0$.",
          why: "Оба односторонних предела конечны, значит все $k \\in \\mathbb{Z}$ — точки разрыва 1-го рода (причём функции непрерывны справа, но не слева)."
        },
        {
          action: "Для $\\frac{1}{x}$ при $x \\to 0$: $\\lim_{x \\to 0+0} \\frac{1}{x} = +\\infty \\notin \\mathbb{R}$ и $\\lim_{x \\to 0-0} \\frac{1}{x} = -\\infty \\notin \\mathbb{R}$. Для $\\sin\\frac{1}{x}$ и $\\cos\\frac{1}{x}$ при $x \\to 0\\pm 0$ пределов вообще нет (значения бесконечно часто пробегают весь отрезок $[-1, 1]$).",
          why: "Конечные односторонние пределы не существуют, следовательно $x = 0$ — точка разрыва 2-го рода."
        }
      ],
      traps: [
        {
          title: "Думать, что устранимый разрыв — это «не 1-й род»",
          detail: "В определениях 1.10 и 1.11 нашего курса устранимый разрыв входит в 1-й род (ведь оба конечных предела $f(a-0) = f(a+0) = A \\in \\mathbb{R}$ существуют, просто $A \\ne f(a)$). На экзамене уточняй: «1-го рода (устранимый)» или «1-го рода (скачок / неустранимый)»."
        },
        {
          title: "Считать разрыв 2-го рода синонимом «уходит в $\\pm\\infty$»",
          detail: "Функция $\\sin\\frac{1}{x}$ ограничена ($|\\sin\\frac{1}{x}| \\le 1$), в бесконечность не уходит, но в нуле всё равно имеет разрыв 2-го рода, потому что пределы $f(0-0)$ и $f(0+0)$ не существуют из-за колебаний."
        }
      ],
      selfCheck: {
        question: "Может ли изолированная точка $a \\in X$ быть точкой разрыва функции $f: X \\to \\mathbb{R}$?",
        answer: "Нет! По Замечанию 1.9 любая точка разрыва обязана быть предельной точкой множества $X$. В изолированной точке любая функция непрерывна автоматически."
      }
    },

    {
      id: "mathan-12-c4",
      kind: "theorem",
      title: "Теоремы Больцано–Коши (о нуле) и Больцано–Дарбу (о промежуточных значениях)",
      prereqs: [
        { text: "Определение класса $C[a, b]$ функций, непрерывных на отрезке $[a, b]$.", termId: "one-sided-continuity" },
        { text: "Лемма о вложенных отрезках Кантора (из теории последовательностей) и предельный переход в неравенствах.", termId: "limit-seq" }
      ],
      intuition:
        "Переходим к глобальным свойствам — тем, которые зависят от поведения функции сразу на всей области определения. Представь непрерывную дорогу на отрезке $[a, b]$, которая начинается ниже уровня моря ($f(a) < 0$), а заканчивается выше ($f(b) > 0$). Не отрывая карандаша от бумаги, невозможно перебраться с минуса на плюс, не пересекая ось $y = 0$ хотя бы в одной точке $c \\in (a, b)$ — это теорема Больцано–Коши. Более того, доказательство (метод деления отрезка пополам) — это сразу и реальный компьютерный алгоритм поиска корня! А теорема Больцано–Дарбу обобщает эту идею на любую горизонтальную высоту $y = A$ между $f(a)$ и $f(b)$.",
      visual: {
        type: "svg",
        caption: "Слева — метод дихотомии Больцано (вложенные отрезки $[a,b] \\supset [a_1,b_1] \\supset [a_2,b_2] \\to c$); справа — свойство Дарбу (пересечение с любой прямой $y = A$)",
        content: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Схема теорем Больцано–Коши и Больцано–Дарбу">
  <rect x="6" y="6" width="528" height="198" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: Больцано–Коши (деление пополам) -->
  <rect x="16" y="16" width="248" height="178" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="140" y="35" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">Больцано–Коши: дихотомия</text>
  <!-- Ось x -->
  <line x1="28" y1="108" x2="250" y2="108" stroke="#6B7280" stroke-width="1.3"/>
  <!-- Кривая -->
  <path d="M40,148 C90,142 126,120 156,108 C186,96 212,68 238,56" fill="none" stroke="#60A5FA" stroke-width="2.5"/>
  <!-- Концы a и b -->
  <circle cx="40" cy="148" r="3.8" fill="#F87171"/>
  <circle cx="238" cy="56" r="3.8" fill="#34D399"/>
  <text x="40" y="164" fill="#FCA5A5" font-size="10" text-anchor="middle">f(a)&lt;0</text>
  <text x="234" y="49" fill="#6EE7B7" font-size="10" text-anchor="middle">f(b)&gt;0</text>
  <!-- Корень c -->
  <circle cx="156" cy="108" r="4.5" fill="#F59E0B"/>
  <text x="156" y="124" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">c</text>
  <!-- Вложенные отрезки снизу -->
  <line x1="40" y1="173" x2="238" y2="173" stroke="#60A5FA" stroke-width="2.5"/>
  <line x1="139" y1="181" x2="238" y2="181" stroke="#34D399" stroke-width="2.5"/>
  <line x1="139" y1="188" x2="188" y2="188" stroke="#F59E0B" stroke-width="2.5"/>
  <text x="86" y="185" fill="#9CA3AF" font-size="9.5" text-anchor="middle">[a,b]⊃[a₁,b₁]⊃…</text>

  <!-- Правая панель: Больцано–Дарбу -->
  <rect x="276" y="16" width="248" height="178" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="400" y="35" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Больцано–Дарбу: любое A</text>
  <line x1="292" y1="158" x2="508" y2="158" stroke="#4B5563" stroke-width="1.3"/>
  <line x1="306" y1="48" x2="306" y2="164" stroke="#4B5563" stroke-width="1.3"/>
  <!-- Горизонталь y = A -->
  <line x1="306" y1="100" x2="502" y2="100" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="299" y="103" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="end">A</text>
  <!-- Кривая -->
  <path d="M324,140 C362,124 388,82 422,96 C452,108 468,72 492,62" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <circle cx="324" cy="140" r="3.8" fill="#60A5FA"/>
  <circle cx="492" cy="62" r="3.8" fill="#60A5FA"/>
  <!-- Точка α -->
  <circle cx="378" cy="100" r="4.5" fill="#F59E0B"/>
  <line x1="378" y1="100" x2="378" y2="158" stroke="#F59E0B" stroke-width="1.1" stroke-dasharray="3 3"/>
  <text x="324" y="172" fill="#93C5FD" font-size="10.5" text-anchor="middle">a</text>
  <text x="378" y="172" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">α</text>
  <text x="492" y="172" fill="#93C5FD" font-size="10.5" text-anchor="middle">b</text>
  <text x="400" y="187" fill="#9CA3AF" font-size="10" text-anchor="middle">g(x) = f(x) − A меняет знак</text>
</svg>`
      },
      formal:
        "**Теорема 2.1 (Больцано–Коши об обращении в нуль).** Непрерывная на отрезке $[a, b]$ функция, принимающая на его концах значения разных знаков, в некоторой точке интервала $(a, b)$ обращается в нуль:\n" +
        "$$f \\in C[a, b] \\land f(a) \\cdot f(b) < 0 \\implies \\exists c \\in (a, b):\\; f(c) = 0$$\n\n" +
        "**Теорема 2.4 (Больцано–Дарбу о промежуточных значениях).** Если $f \\in C[a, b]$, то для любого числа $A$, лежащего между $f(a)$ и $f(b)$ (то есть $\\min\\{f(a), f(b)\\} \\le A \\le \\max\\{f(a), f(b)\\}$), существует точка $\\alpha \\in [a, b]$ такая, что $f(\\alpha) = A$.\n\n" +
        "**Замечание 2.5 (свойство Дарбу):** непрерывная на отрезке (а также интервале или полуинтервале) функция принимает все промежуточные значения между любыми двумя своими значениями:\n" +
        "$$\\big[\\min\\{f(a), f(b)\\},\\; \\max\\{f(a), f(b)\\}\\big] \\subset f([a, b])$$",
      symbolLegend: [
        { symbol: "$f(a) \\cdot f(b) < 0$", meaning: "компактная запись условия «$f(a)$ и $f(b)$ имеют противоположные знаки»" },
        { symbol: "$[a_n, b_n]$", meaning: "вложенный отрезок на $n$-м шаге дихотомии длины $b_n - a_n = \\frac{b - a}{2^n}$" },
        { symbol: "$f([a, b])$", meaning: "образ отрезка $[a, b]$ — множество всех значений $f(x)$ при $x \\in [a, b]$" }
      ],
      proofSteps: [
        {
          action: "Теорема 2.1 (шаг 1): считаем $f(a) < 0$ и $f(b) > 0$ (иначе заменяем $f$ на $-f$, у которой нули те же). Делим $[a, b]$ пополам точкой $c = \\frac{a + b}{2}$. Если $f(c) = 0$ — корень найден, теорема доказана.",
          why: "Знак $-f$ просто переворачивает график, не меняя точек пересечения с осью $x$."
        },
        {
          action: "Если $f(c) \\ne 0$, смотрим на тождество $0 > f(a)f(b) = \\dfrac{\\big(f(a)f(c)\\big) \\cdot \\big(f(c)f(b)\\big)}{(f(c))^2}$. Так как $(f(c))^2 > 0$, ровно одно из произведений в числителе отрицательно: либо $f(a)f(c) < 0$ (при $f(c) > 0$), либо $f(c)f(b) < 0$ (при $f(c) < 0$).",
          why: "Выбираем ту половину ($[a, c]$ или $[c, b]$), на концах которой сохраняется смена знака: слева минус, справа плюс. Обозначаем её $[a_1, b_1]$, её длина $b_1 - a_1 = \\frac{1}{2}(b - a)$."
        },
        {
          action: "Повторяем деление пополам. Если на каком-то шаге попадём в $f(c) = 0$ — готово. Иначе получаем систему вложенных отрезков $[a_n, b_n] \\supset [a_{n+1}, b_{n+1}]$ с $f(a_n) < 0$, $f(b_n) > 0$ и $b_n - a_n = \\dfrac{b - a}{2^n} \\to 0$.",
          why: "По лемме о вложенных отрезках существует единственная общая точка $c \\in [a_n, b_n]$ ($\\forall n$), причём $\\lim_{n \\to \\infty} a_n = \\lim_{n \\to \\infty} b_n = c$."
        },
        {
          action: "Так как $f \\in C[a,b]$, она непрерывна в точке $c$, значит $f(c) = f(\\lim a_n) = \\lim f(a_n) \\le 0$ (из $f(a_n) < 0$) и $f(c) = f(\\lim b_n) = \\lim f(b_n) \\ge 0$ (из $f(b_n) > 0$). Из $f(c) \\le 0$ и $f(c) \\ge 0$ следует $f(c) = 0$.",
          why: "При предельном переходе строгое неравенство становится нестрогим! А так как $f(a) \\ne 0$ и $f(b) \\ne 0$, точка $c$ лежит строго внутри $(a, b)$."
        },
        {
          action: "Доказательство Теоремы 2.4 (Больцано–Дарбу): считаем $f(a) \\le f(b)$ (иначе берём $-f$). Если $A = f(a)$ или $A = f(b)$, берём $\\alpha = a$ или $b$. При $f(a) < A < f(b)$ вводим $g(x) := f(x) - A$. Тогда $g \\in C[a, b]$, $g(a) = f(a) - A < 0$, $g(b) = f(b) - A > 0$.",
          why: "Применяем Теорему 2.1 к $g$: существует $\\alpha \\in (a, b)$ с $g(\\alpha) = 0$, то есть $f(\\alpha) - A = 0 \\iff f(\\alpha) = A$."
        }
      ],
      workedExample: {
        title: "Применения теоремы Больцано–Коши (Пример 2.3): корень $\\sqrt[n]{x}$ и уравнение $\\log_2 x = x - 2$",
        problem:
          "1) Доказать, что для любого $x > 0$ и $n \\in \\mathbb{N}$ существует $y > 0$ такой, что $y^n = x$.\n" +
          "2) Показать, что уравнение $\\log_2 x = x - 2$ ($x > 0$) помимо корня $x = 4 = 2^2$ (проверяемого прямой подстановкой) имеет ещё один корень на $\\left(\\frac{1}{4}, \\frac{1}{2}\\right)$.",
        answer:
          "1) $f(t) = t^n - x$ меняет знак на $[0, x+1]$, значит $\\exists y \\in (0, x+1): y^n = x$. 2) $f(x) = x - 2 - \\log_2 x$ даёт $f(1/4) = +\\frac{1}{4} > 0$ и $f(1/2) = -\\frac{1}{2} < 0$, значит есть корень на $(1/4, 1/2)$."
      },
      steps: [
        {
          action: "Задача 1: фиксируем $x > 0$ и рассматриваем многочлен $f(t) = t^n - x$ на отрезке $[0, x + 1]$. Как многочлен, $f \\in C(\\mathbb{R}) \\implies f \\in C[0, x+1]$.",
          why: "Чтобы применить Больцано–Коши, нужно предъявить конкретный отрезок $[a, b]$ со сменой знака на концах."
        },
        {
          action: "Считаем на концах: $f(0) = 0^n - x = -x < 0$. На правом конце $f(x+1) = (x+1)^n - x$. Так как $x + 1 > 1$ и $n \\ge 1$, верно $(x+1)^n \\ge x + 1$, поэтому $f(x+1) \\ge (x + 1) - x = 1 > 0$.",
          why: "Получили $f(0) < 0$ и $f(x+1) > 0$. По Теореме 2.1 существует $y \\in (0, x+1)$ такой, что $f(y) = y^n - x = 0$, то есть $y^n = x$ (это и есть $\\sqrt[n]{x}$)."
        },
        {
          action: "Задача 2: переносим всё в одну сторону и вводим $f(x) = x - 2 - \\log_2 x$. На $(0, +\\infty)$ функции $x - 2$ и $\\log_2 x$ непрерывны, значит $f \\in C\\left[\\frac{1}{4}, \\frac{1}{2}\\right]$.",
          why: "Проверяем $x = 4$: $\\log_2 4 = 2$ и $4 - 2 = 2$, корень подходит. Теперь ищем второй корень через смену знака $f(x)$."
        },
        {
          action: "Подставляем $x = \\frac{1}{4} = 2^{-2}$: $\\log_2(2^{-2}) = -2$, откуда $f\\left(\\frac{1}{4}\\right) = \\frac{1}{4} - 2 - (-2) = \\frac{1}{4} - 2 + 2 = +\\frac{1}{4} > 0$.",
          why: "Вычисляем логарифм аккуратно со всеми знаками: вычитание $-2$ превращается в $+2$, и двойки взаимно уничтожаются: $-2 + 2 = 0$."
        },
        {
          action: "Подставляем $x = \\frac{1}{2} = 2^{-1}$: $\\log_2(2^{-1}) = -1$, откуда $f\\left(\\frac{1}{2}\\right) = \\frac{1}{2} - 2 - (-1) = \\frac{1}{2} - 2 + 1 = \\frac{1}{2} - 1 = -\\frac{1}{2} < 0$.",
          why: "Так как $f(1/4) \\cdot f(1/2) = \\frac{1}{4} \\cdot (-\\frac{1}{2}) < 0$ и $f \\in C[1/4, 1/2]$, по Теореме 2.1 существует корень $x_0 \\in \\left(\\frac{1}{4}, \\frac{1}{2}\\right)$. Тем же приёмом доказывается п. 2 Примера 2.3 (многочлен нечётной степени $P(x) = \\sum_{i=0}^{2n-1} a_i x^i$): при больших $|x|$ знак определяет старший член $a_{2n-1} x^{2n-1}$, поэтому при больших $x > 0$ и $x < 0$ знаки $P(x)$ противоположны, и корень гарантирован."
        }
      ],
      traps: [
        {
          title: "Забыть проверить непрерывность на ВСЁМ отрезке $[a, b]$ (Замечание 2.2)",
          detail: "Для $f(x) = \\frac{1}{2} + \\operatorname{sign} x$ на $[-1, 1]$ имеем $f(-1) = -\\frac{1}{2} < 0$ и $f(1) = \\frac{3}{2} > 0$, но в $x = 0$ есть разрыв ($f(0) = \\frac{1}{2}$), и функция нигде не равна $0$!"
        },
        {
          title: "Применять теорему на несвязном множестве с «дыркой»",
          detail: "Если $X = [0, 1] \\cup [2, 3]$, $f(x) = 1$ на $[0,1]$ и $f(x) = -1$ на $[2,3]$, то $f \\in C(X)$ (непрерывна в каждой точке $X$!), принимает $+1$ и $-1$, но нулей не имеет, потому что область — не отрезок."
        }
      ],
      selfCheck: {
        question: "Гарантирует ли теорема Больцано–Коши, что корень $c \\in (a, b)$ единственный?",
        answer: "Нет! Она гарантирует существование ХОТЯ БЫ одного корня. Например, $f(x) = \\sin x$ на $[-1, 7]$ меняет знак, но пересекает ось $x$ трижды ($0, \\pi, 2\\pi$). Для единственности нужна дополнительная строгая монотонность."
      }
    },

    {
      id: "mathan-12-c5",
      kind: "theorem",
      title: "Ограниченность, теорема Вейерштрасса (о $\\min$ и $\\max$ на $[a,b]$) и следствие $f([a,b]) = [m, M]$",
      prereqs: [
        { text: "Понятия супремума $\\sup$ и инфимума $\\inf$ ограниченного множества.", termId: "supremum" },
        { text: "Локальная ограниченность непрерывной функции (Свойство $1^\\circ$) и теорема Больцано–Дарбу.", termId: "bolzano-cauchy" }
      ],
      intuition:
        "Обычная непрерывная функция может улетать в бесконечность (как $1/x$ на $(0, 1)$) или бесконечно приближаться к потолку, но так его и не коснуться (как $f(x) = x$ на интервале $(0, 1)$: супремум равен $1$, а максимума нет). Но стоит запереть непрерывную функцию на замкнутом конечном отрезке $[a, b]$ — и происходит чудо: она гарантированно не улетит в бесконечность (ограничена) и обязательно достигнет своей самой нижней и самой верхней точки прямо на этом отрезке! А если объединить это со свойством Дарбу, то образ отрезка $f([a,b])$ — это всегда снова замкнутый отрезок $[m, M]$.",
      visual: {
        type: "svg",
        caption: "Слева — конечное покрытие отрезка $[a, b]$ локальными $\\delta$-интервалами; справа — Следствие 2.10: образ отрезка $f([a,b])$ есть отрезок $[m, M]$",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Схема теоремы Вейерштрасса и образа отрезка [m, M]">
  <rect x="6" y="6" width="528" height="193" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: конечное покрытие -->
  <rect x="16" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="140" y="35" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">1) Конечное покрытие [a, b]</text>
  <!-- Отрезок [a,b] -->
  <line x1="42" y1="112" x2="238" y2="112" stroke="#E5E7EB" stroke-width="3"/>
  <circle cx="42" cy="112" r="4" fill="#F59E0B"/>
  <circle cx="238" cy="112" r="4" fill="#F59E0B"/>
  <text x="42" y="130" fill="#FCD34D" font-size="11" text-anchor="middle">a</text>
  <text x="238" y="130" fill="#FCD34D" font-size="11" text-anchor="middle">b</text>
  <!-- 4 покрывающих интервала -->
  <rect x="30" y="76" width="68" height="20" rx="10" fill="#60A5FA" fill-opacity="0.22" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="64" y="90" fill="#93C5FD" font-size="9.5" text-anchor="middle">c(x₁)</text>
  <rect x="82" y="54" width="64" height="20" rx="10" fill="#34D399" fill-opacity="0.22" stroke="#34D399" stroke-width="1.3"/>
  <text x="114" y="68" fill="#6EE7B7" font-size="9.5" text-anchor="middle">c(x₂)</text>
  <rect x="132" y="76" width="66" height="20" rx="10" fill="#F59E0B" fill-opacity="0.22" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="165" y="90" fill="#FCD34D" font-size="9.5" text-anchor="middle">c(x₃)</text>
  <rect x="184" y="54" width="66" height="20" rx="10" fill="#A78BFA" fill-opacity="0.22" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="217" y="68" fill="#C4B5FD" font-size="9.5" text-anchor="middle">c(x₄)</text>
  <text x="140" y="156" fill="#E5E7EB" font-size="10.5" text-anchor="middle">Из всех зон выбираем максимум:</text>
  <text x="140" y="174" fill="#6EE7B7" font-size="11" font-weight="600" text-anchor="middle">K = max{c(x₁), …, c(xₙ)}</text>

  <!-- Правая панель: образ [m, M] -->
  <rect x="276" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="400" y="35" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">2) Достижение min, max и f([a,b])</text>
  <line x1="296" y1="154" x2="508" y2="154" stroke="#4B5563" stroke-width="1.3"/>
  <line x1="312" y1="48" x2="312" y2="160" stroke="#4B5563" stroke-width="1.3"/>
  <!-- Отрезок [m, M] на оси y -->
  <line x1="312" y1="62" x2="312" y2="132" stroke="#F59E0B" stroke-width="4.5"/>
  <text x="303" y="66" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="end">M</text>
  <text x="303" y="136" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="end">m</text>
  <!-- Горизонтали m и M -->
  <line x1="312" y1="62" x2="494" y2="62" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="312" y1="132" x2="494" y2="132" stroke="#F59E0B" stroke-width="1" stroke-dasharray="3 3"/>
  <!-- Кривая с min в x1 и max в x2 -->
  <path d="M332,96 C352,138 378,136 392,120 C414,94 432,58 452,62 C472,66 482,88 492,100" fill="none" stroke="#60A5FA" stroke-width="2.5"/>
  <circle cx="366" cy="132" r="4.2" fill="#34D399"/>
  <circle cx="448" cy="62" r="4.2" fill="#F87171"/>
  <line x1="366" y1="132" x2="366" y2="154" stroke="#34D399" stroke-width="1" stroke-dasharray="2 2"/>
  <line x1="448" y1="62" x2="448" y2="154" stroke="#F87171" stroke-width="1" stroke-dasharray="2 2"/>
  <text x="366" y="168" fill="#6EE7B7" font-size="10.5" text-anchor="middle">x₁</text>
  <text x="448" y="168" fill="#FCA5A5" font-size="10.5" text-anchor="middle">x₂</text>
  <text x="408" y="183" fill="#9CA3AF" font-size="10" text-anchor="middle">f([a, b]) = [m, M]</text>
</svg>`
      },
      formal:
        "**Определение 2.6 (ограниченность).** Функция $f: X \\to \\mathbb{R}$ **ограничена** (сверху / снизу) на $X$, если $\\exists K \\in \\mathbb{R}\\; \\forall x \\in X: |f(x)| \\le K$ (соответственно $f(x) \\le K$ / $f(x) \\ge K$). Если $M = \\sup_{x \\in X} f(x) \\in f(X)$, то есть $\\exists x_0 \\in X: f(x_0) = M$, то $f(x_0) = \\max_{x \\in X} f(x)$ — **глобальный максимум** (и для нижней грани: если $m = \\inf_{x \\in X} f(x) = f(x_1)$, то $f(x_1) = \\min_{x \\in X} f(x)$ — **глобальный минимум**).\n\n" +
        "**Теорема 2.8 (Вейерштрасс).** Если $f \\in C[a, b]$, то:\n" +
        "1. $f$ **ограничена** на $[a, b]$;\n" +
        "2. $f$ **принимает** на $[a, b]$ свои минимальное и максимальное значения:\n" +
        "$$\\exists x_1, x_2 \\in [a, b]\\; \\forall x \\in [a, b]:\\; f(x_1) \\le f(x) \\le f(x_2)$$\n" +
        "*(Замечание 2.9: это теорема «чистого существования» — она гарантирует наличие $x_1, x_2$, но не даёт способа их вычисления; алгоритмы поиска даст дифференциальное исчисление.)*\n\n" +
        "**Следствие 2.10.** Если $f \\in C[a, b]$, то $f([a, b]) = [m, M]$, где $m = \\min_{x \\in [a, b]} f(x)$ и $M = \\max_{x \\in [a, b]} f(x)$.",
      symbolLegend: [
        { symbol: "$M = \\sup_{x \\in X} f(x)$", meaning: "точная верхняя грань значений $f$ (может не достигаться)" },
        { symbol: "$\\max_{x \\in X} f(x)$", meaning: "супремум, который реально достигается в некоторой точке $x_2 \\in X$" },
        { symbol: "$B_{\\delta(x)}(x)$", meaning: "локальная окрестность точки $x$, в которой $|f(y)| \\le c(x)$" }
      ],
      proofSteps: [
        {
          action: "Теорема 2.8, часть 1 (ограниченность): для каждой точки $x \\in [a, b]$ по локальной ограниченности ($1^\\circ$) найдутся $c(x) > 0$ и $\\delta(x) > 0$, что $|f(y)| \\le c(x)$ для всех $y \\in [a, b] \\cap B_{\\delta(x)}(x)$.",
          why: "Интервалы $\\{B_{\\delta(x)}(x) : x \\in [a, b]\\}$ покрывают весь отрезок $[a, b]$, так как каждая точка $x$ лежит в своём $B_{\\delta(x)}(x)$."
        },
        {
          action: "По лемме о конечном покрытии (Гейне–Бореля) из этого покрытия можно выбрать конечное число интервалов: $\\exists x_1, \\dots, x_N \\in [a, b]$ такие, что $[a, b] \\subset \\bigcup_{i=1}^N B_{\\delta(x_i)}(x_i)$.",
          why: "Теперь для любого $x \\in [a, b]$ найдётся номер $i \\in \\{1, \\dots, N\\}$, такой что $x \\in B_{\\delta(x_i)}(x_i)$, а значит $|f(x)| \\le c(x_i) \\le \\max\\{c(x_1), \\dots, c(x_N)\\} =: K$. Максимум конечного набора чисел всегда конечен!"
        },
        {
          action: "Теорема 2.8, часть 2 (достижение максимума): раз $f$ ограничена на $[a, b]$, существует конечный $M = \\sup_{x \\in [a, b]} f(x) \\in \\mathbb{R}$, причём $f(x) \\le M$ для всех $x \\in [a, b]$. Предположим от противного, что максимум НЕ достигается, то есть $\\forall x \\in [a, b]: f(x) < M$.",
          why: "Тогда разность $M - f(x)$ строго больше нуля во всех точках $[a, b]$, и можно без деления на ноль ввести функцию $g(x) = \\dfrac{1}{M - f(x)} > 0$."
        },
        {
          action: "По локальным свойствам ($3^\\circ$) функция $g \\in C[a, b]$, поэтому по уже доказанной части 1 она ограничена сверху: $\\exists K > 0\\; \\forall x \\in [a, b]: 0 < \\dfrac{1}{M - f(x)} \\le K$. Переворачиваем неравенство (обе части положительны): $M - f(x) \\ge \\dfrac{1}{K}$, откуда $f(x) \\le M - \\dfrac{1}{K}$.",
          why: "Берём $\\sup$ по $x \\in [a, b]$: получаем $M = \\sup f(x) \\le M - \\dfrac{1}{K}$, что противоречит $\\dfrac{1}{K} > 0$! Значит, $\\exists x_2 \\in [a, b]: f(x_2) = M$."
        },
        {
          action: "Достижение минимума: применяем доказанное к функции $-f \\in C[a, b]$ (или строим $h(x) = \\frac{1}{f(x) - m}$ при $m = \\inf f(x)$). Максимум $-f$ в точке $x_1$ равен $-m$, откуда $f(x_1) = m = \\min_{x \\in [a, b]} f(x)$.",
          why: "Для Следствия 2.10: включение $f([a,b]) \\subset [m, M]$ выполнено, так как $m \\le f(x) \\le M$ для всех $x \\in [a,b]$. Обратное включение $[m, M] \\subset f([a,b])$: для любого $y \\in [m, M]$ имеем $f(x_1) \\le y \\le f(x_2)$, поэтому по теореме Больцано–Дарбу на отрезке между $x_1$ и $x_2$ найдётся $x \\in [a,b]$ с $f(x) = y$."
        }
      ],
      workedExample: {
        title: "Разбор Примера 2.7: где есть $\\sup/\\inf$, а где достигаются $\\max/\\min$?",
        problem:
          "Проверить ограниченность, $\\sup$, $\\inf$, $\\max$ и $\\min$ для функций: 1) $f_1(x) = \\dfrac{1}{1+x^2}$ на $\\mathbb{R}$; 2) $f_2(x) = -\\dfrac{1}{x}$ на $(0, +\\infty)$; 3) $f_3(x) = e^x$ на $\\mathbb{R}$; 4) $f_4(x) = x^3$ на $\\mathbb{R}$ и на $[-2, 3]$.",
        answer:
          "1) Ограничена ($0 < f_1 \\le 1$): $\\max = 1$ (в $x=0$), $\\inf = 0$, но $\\min$ нет; 2) ограничена сверху ($<0$, $\\sup=0$, $\\max$ нет), не ограничена снизу; 3) ограничена снизу ($>0$, $\\inf=0$, $\\min$ нет), не ограничена сверху; 4) на $\\mathbb{R}$ не ограничена, а на $[-2, 3]$ достигает $\\min = -8$ и $\\max = 27$."
      },
      steps: [
        {
          action: "Для $f_1(x) = \\dfrac{1}{1 + x^2}$ на $\\mathbb{R}$: знаменатель $1 + x^2 \\ge 1 > 0$, поэтому $0 < \\dfrac{1}{1 + x^2} \\le 1$. При $x = 0$ получаем $f_1(0) = 1$, значит $\\max = \\sup = 1$. При $x \\to \\infty$ дробь $\\to 0$, но равенство $\\frac{1}{1+x^2} = 0$ невозможно.",
          why: "Здесь $\\inf f_1 = 0$, но $0 \\notin f_1(\\mathbb{R})$, поэтому минимума нет — на бесконечной прямой $\\mathbb{R}$ теорема Вейерштрасса не обязана работать."
        },
        {
          action: "Для $f_2(x) = -\\dfrac{1}{x}$ на $(0, +\\infty)$: все значения строго отрицательны ($f_2(x) < 0$), при $x \\to +\\infty$ стремится к $0$ (значит $\\sup = 0$, $\\max$ нет), а при $x \\to 0+0$ улетает в $-\\infty$ (снизу не ограничена).",
          why: "Интервал $(0, +\\infty)$ не является замкнутым отрезком: в $0$ нет границы и справа уход на $+\\infty$."
        },
        {
          action: "Для $f_3(x) = e^x$ на $\\mathbb{R}$: $e^x > 0$ всегда, при $x \\to -\\infty$ имеем $e^x \\to 0$ ($\\inf = 0$, $\\min$ нет), а при $x \\to +\\infty$ имеем $e^x \\to +\\infty$ (сверху не ограничена).",
          why: "Показывает одностороннюю ограниченность (только снизу)."
        },
        {
          action: "Для $f_4(x) = x^3$: на $\\mathbb{R}$ не ограничена ни сверху, ни снизу, но на любом замкнутом отрезке $[-2, 3]$ непрерывна, поэтому по Теореме 2.8 ограничена и достигает $\\min = (-2)^3 = -8$ и $\\max = 3^3 = 27$, а образ $f_4([-2, 3]) = [-8, 27]$.",
          why: "Именно компактность (замкнутость и ограниченность) отрезка $[a, b]$ включает теорему Вейерштрасса."
        }
      ],
      traps: [
        {
          title: "Применять теорему Вейерштрасса к интервалу $(a, b)$",
          detail: "На открытом интервале $(0, 1)$ непрерывная функция $f(x) = \\frac{1}{x}$ не ограничена, а $f(x) = x$ ограничена, но не достигает ни минимума, ни максимума! Концы $a$ и $b$ ОБЯЗАТЕЛЬНО должны входить в область."
        },
        {
          title: "Путать $\\sup f(X)$ и $\\max f(X)$",
          detail: "У любого ограниченного сверху множества $\\sup$ существует всегда, а $\\max$ — только если найдётся точка $x_0 \\in X$, где $f(x_0) = \\sup$. Теорема Вейерштрасса доказывает именно то, что $\\sup$ и $\\inf$ достигаются."
        }
      ],
      selfCheck: {
        question: "Зачем в доказательстве части 2 теоремы Вейерштрасса мы строили вспомогательную функцию $g(x) = \\frac{1}{M - f(x)}$?",
        answer: "Если предположить, что $f(x) < M$ везде, то $M - f(x) > 0$, и $g(x)$ оказывается непрерывной на $[a, b]$, а значит ограниченной сверху числом $K > 0$. Переворот дроби $g(x) \\le K$ даёт $f(x) \\le M - \\frac{1}{K}$, что тут же противоречит тому, что $M$ — НАИМЕНЬШАЯ верхняя грань ($\\sup$)."
      }
    },

    {
      id: "mathan-12-c6",
      kind: "definition",
      title: "Равномерная непрерывность и теорема Кантора",
      prereqs: [
        { text: "Обычная непрерывность на $X$ и зависимость $\\delta(a, \\varepsilon)$ (Карточка 1).", termId: "one-sided-continuity" },
        { text: "Теорема Вейерштрасса и свойства класса $C[a, b]$.", termId: "weierstrass-theorem" }
      ],
      intuition:
        "При обычной непрерывности ты сначала выбираешь точку $a$, и только потом подбираешь для неё шаг $\\delta(a, \\varepsilon)$ — в одном месте графика он может быть большим, а там, где график взлетает почти вертикально (как у $x^2$ при больших $x$ или у $1/x$ возле нуля), шаг $\\delta$ приходится сжимать всё сильнее и сильнее. Равномерная непрерывность требует большего: для заданной точности $\\varepsilon$ должно существовать ОДНО универсальное $\\delta(\\varepsilon)$, которое работает сразу во всех точках множества $X$ одновременно! Если график можно накрыть «окошком» $2\\delta \\times 2\\varepsilon$ в любой точке без пробития крыши и пола — функция равномерно непрерывна.",
      visual: {
        type: "svg",
        caption: "Слева — $\\sin x$ (одно окно $\\delta = \\varepsilon$ работает везде); справа — $x^2$ на $\\mathbb{R}$ (чем правее точка, тем круче график — фиксированное $\\delta$ пробивает коридор $\\varepsilon$)",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Сравнение равномерной непрерывности sin x и отсутствия равномерной непрерывности у x^2">
  <rect x="6" y="6" width="528" height="193" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: sin x (равномерно непрерывна) -->
  <rect x="16" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.2"/>
  <text x="140" y="35" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">y = sin x на ℝ: одно δ для всех x</text>
  <line x1="28" y1="110" x2="250" y2="110" stroke="#4B5563" stroke-width="1.2"/>
  <!-- Волна синуса -->
  <path d="M32,110 Q60,58 88,110 T144,110 T200,110 T246,96" fill="none" stroke="#34D399" stroke-width="2.4"/>
  <!-- Два одинаковых окошка 2δ x 2ε -->
  <rect x="74" y="92" width="28" height="36" fill="#60A5FA" fill-opacity="0.18" stroke="#60A5FA" stroke-width="1.3"/>
  <rect x="186" y="92" width="28" height="36" fill="#60A5FA" fill-opacity="0.18" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="140" y="156" fill="#E5E7EB" font-size="10.5" text-anchor="middle">|sin x₁ − sin x₂| ≤ |x₁ − x₂| &lt; ε</text>
  <text x="140" y="174" fill="#6EE7B7" font-size="10.5" font-weight="600" text-anchor="middle">δ(ε) = ε не зависит от x</text>

  <!-- Правая панель: x^2 (НЕ равномерно непрерывна на R) -->
  <rect x="276" y="16" width="248" height="173" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.2"/>
  <text x="400" y="35" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">y = x² на ℝ: рост крутизны ломает δ</text>
  <line x1="292" y1="146" x2="508" y2="146" stroke="#4B5563" stroke-width="1.2"/>
  <line x1="312" y1="48" x2="312" y2="154" stroke="#4B5563" stroke-width="1.2"/>
  <!-- Парабола -->
  <path d="M312,146 Q388,144 432,112 T482,48" fill="none" stroke="#F59E0B" stroke-width="2.5"/>
  <!-- Окошко вблизи 0 (влезает) -->
  <rect x="334" y="130" width="28" height="24" fill="#34D399" fill-opacity="0.18" stroke="#34D399" stroke-width="1.3"/>
  <!-- Такое же окошко справа (кривая пробивает потолок!) -->
  <rect x="444" y="76" width="28" height="24" fill="#F87171" fill-opacity="0.22" stroke="#F87171" stroke-width="1.4"/>
  <text x="412" y="168" fill="#E5E7EB" font-size="10" text-anchor="middle">xₙ = √(n+1), yₙ = √n → xₙ−yₙ → 0</text>
  <text x="412" y="182" fill="#FCA5A5" font-size="10" font-weight="600" text-anchor="middle">но |f(xₙ) − f(yₙ)| = 1 (не &lt; ε!)</text>
</svg>`
      },
      formal:
        "**Определение 2.11 (равномерная непрерывность).** Функция $f: X \\to \\mathbb{R}$ называется **равномерно непрерывной на $X \\subset \\mathbb{R}$**, если:\n" +
        "$$\\forall \\varepsilon > 0\\; \\exists \\delta = \\delta(\\varepsilon) > 0\\; \\forall x_1, x_2 \\in X,\\; |x_1 - x_2| < \\delta:\\; |f(x_1) - f(x_2)| < \\varepsilon$$\n\n" +
        "**Замечание 2.12:**\n" +
        "1. Если $f$ равномерно непрерывна на $X$, то $f \\in C(X)$ *(фиксируем $x_2 = a \\in X$ — получаем обычную непрерывность в каждой точке $a$)*, но обратное неверно.\n" +
        "2. **Отрицание** ($f$ **не** равномерно непрерывна на $X$):\n" +
        "$$\\exists \\varepsilon > 0\\; \\forall \\delta > 0\\; \\exists x_1, x_2 \\in X,\\; |x_1 - x_2| < \\delta:\\; |f(x_1) - f(x_2)| \\ge \\varepsilon$$\n" +
        "*(На практике достаточно предъявить две последовательности $x_n, y_n \\in X$, для которых $|x_n - y_n| \\to 0$, но $|f(x_n) - f(y_n)| \\ge \\varepsilon_0 > 0$.)*\n\n" +
        "**Теорема 2.14 (Кантор).** Если $f \\in C[a, b]$, то $f$ **равномерно непрерывна** на $[a, b]$ *(в данной лекции приведена без доказательства)*.",
      symbolLegend: [
        { symbol: "$\\delta = \\delta(\\varepsilon)$", meaning: "единый радиус, зависящий ТОЛЬКО от $\\varepsilon$, но не от выбора точек $x_1, x_2 \\in X$" },
        { symbol: "$x_n, y_n \\in X$", meaning: "пара сближающихся последовательностей ($x_n - y_n \\to 0$) для опровержения равномерной непрерывности" }
      ],
      workedExample: {
        title: "Разбор Примера 2.13: доказательство для $\\sin x$ и опровержение для $x^2$, $\\frac{1}{x}$ и $\\sin\\frac{1}{x}$",
        problem:
          "1) Доказать равномерную непрерывность $f(x) = \\sin x$ на $\\mathbb{R}$.\n" +
          "2) Доказать, что $f(x) = x^2$ на $\\mathbb{R}$ и $g(x) = \\sin\\dfrac{1}{x}$ на $(0, 1)$ НЕ являются равномерно непрерывными.",
        answer:
          "1) $\\delta(\\varepsilon) = \\varepsilon$ работает для любых $x_1, x_2 \\in \\mathbb{R}$. 2) Для $x^2$: $x_n = \\sqrt{n+1},\\; y_n = \\sqrt{n}$ дают $x_n - y_n \\to 0$, но $f(x_n) - f(y_n) = 1$. Для $\\sin\\frac{1}{x}$: $x_n = \\frac{1}{\\pi/2 + 2\\pi n},\\; y_n = \\frac{1}{-\\pi/2 + 2\\pi n}$ дают $x_n - y_n \\to 0$, но $|g(x_n) - g(y_n)| = 2$."
      },
      steps: [
        {
          action: "Для $\\sin x$ на $\\mathbb{R}$: по формуле разности синусов и оценкам $|\\cos u| \\le 1$, $|\\sin t| \\le |t|$ имеем $|\\sin x_1 - \\sin x_2| = \\left|2 \\sin\\frac{x_1 - x_2}{2} \\cos\\frac{x_1 + x_2}{2}\\right| \\le 2\\left|\\sin\\frac{x_1 - x_2}{2}\\right| \\le 2\\left|\\frac{x_1 - x_2}{2}\\right| = |x_1 - x_2|$.",
          why: "Выбираем $\\delta(\\varepsilon) := \\varepsilon$ (не зависит от $x_1, x_2$!). Тогда $|x_1 - x_2| < \\delta \\implies |\\sin x_1 - \\sin x_2| \\le |x_1 - x_2| < \\varepsilon$. Тем же неравенством $|f(x_1) - f(x_2)| \\le |x_1 - x_2|$ с $\\delta(\\varepsilon) = \\varepsilon$ доказывается равномерная непрерывность $x$ и $\\cos x$."
        },
        {
          action: "Для $x^2$ на $\\mathbb{R}$: фиксируем $\\varepsilon = 1$ и берём $x_n = \\sqrt{n + 1}$, $y_n = \\sqrt{n}$. Умножаем разность на сопряжённое: $x_n - y_n = \\dfrac{(\\sqrt{n+1} - \\sqrt{n})(\\sqrt{n+1} + \\sqrt{n})}{\\sqrt{n+1} + \\sqrt{n}} = \\dfrac{(n + 1) - n}{\\sqrt{n+1} + \\sqrt{n}} = \\dfrac{1}{\\sqrt{n+1} + \\sqrt{n}} \\to 0$.",
          why: "Значит для любого $\\delta > 0$ найдётся номер $n_0$, при котором $|x_{n_0} - y_{n_0}| < \\delta$."
        },
        {
          action: "Считаем разность значений $x^2$: $|f(x_{n_0}) - f(y_{n_0})| = |(\\sqrt{n_0 + 1})^2 - (\\sqrt{n_0})^2| = |(n_0 + 1) - n_0| = 1 \\ge \\varepsilon$.",
          why: "Выполнено отрицание из Замечания 2.12 — значит $x^2$ не равномерно непрерывна на $\\mathbb{R}$. Тем же приёмом опровергается $\\sin(x^2)$ на $\\mathbb{R}$ (берём $x_n = \\sqrt{\\frac{\\pi}{2} + 2\\pi n}$ и $y_n = \\sqrt{2\\pi n}$: разность $\\to 0$, а $|\\sin(x_n^2) - \\sin(y_n^2)| = |1 - 0| = 1$)."
        },
        {
          action: "Для $g(x) = \\sin\\frac{1}{x}$ на $(0, 1)$: берём точки максимума и минимума $x_n = \\dfrac{1}{\\frac{\\pi}{2} + 2\\pi n}$ и $y_n = \\dfrac{1}{-\\frac{\\pi}{2} + 2\\pi n}$ (при $n \\ge 1$ обе лежат в $(0, 1)$). Обе последовательности $\\to 0$, значит $x_n - y_n \\to 0$.",
          why: "При этом $\\sin\\frac{1}{x_n} = \\sin\\left(\\frac{\\pi}{2} + 2\\pi n\\right) = 1$, а $\\sin\\frac{1}{y_n} = \\sin\\left(-\\frac{\\pi}{2} + 2\\pi n\\right) = -1$, поэтому $|g(x_n) - g(y_n)| = |1 - (-1)| = 2$ (при $\\varepsilon = 2$ условие нарушается для любого $\\delta > 0$)."
        },
        {
          action: "Функции $\\frac{1}{x}$ на $(0, 1)$ и $\\ln x$ на $(0, +\\infty)$ или $(0, 1)$ также не равномерно непрерывны: у нуля они не ограничены (например, для $\\frac{1}{x}$ точки $x_n = \\frac{1}{n}$ и $y_n = \\frac{1}{n+1}$ сближаются к нулю, но $\\left|\\frac{1}{x_n} - \\frac{1}{y_n}\\right| = |(n+1) - n| = 1$).",
          why: "На конечном интервале $(a, b)$ равномерно непрерывная функция обязана быть ограниченной, поэтому неограниченность возле $0$ сразу ломает равномерную непрерывность."
        }
      ],
      traps: [
        {
          title: "Думать, что ограниченность + непрерывность на $(0, 1)$ дают равномерную непрерывность",
          detail: "Контрпример $\\sin\\frac{1}{x}$ на $(0, 1)$ бьёт прямо в эту ловушку: функция непрерывна на $(0, 1)$ и ограничена ($|\\sin\\frac{1}{x}| \\le 1$), но НЕ равномерно непрерывна из-за бесконечно частых колебаний возле $0$."
        },
        {
          title: "Путать $x^2$ на $\\mathbb{R}$ и $x^2$ на отрезке $[-10, 10]$",
          detail: "На всей прямой $\\mathbb{R}$ функция $x^2$ НЕ равномерно непрерывна, а на любом замкнутом отрезке $[a, b]$ (даже $[-1000, 1000]$) она РАВНОМЕРНО непрерывна по теореме Кантора!"
        }
      ],
      selfCheck: {
        question: "Является ли функция $f(x) = \\ln x$ равномерно непрерывной на отрезке $[1, 100]$? А на интервале $(0, 1)$?",
        answer: "На отрезке $[1, 100]$ — ДА (по теореме Кантора, так как $\\ln x \\in C[1, 100]$). На интервале $(0, 1)$ — НЕТ (при приближении к $0$ график уходит вертикально вниз в $-\\infty$, единого $\\delta(\\varepsilon)$ не существует)."
      }
    }
  ]
});
