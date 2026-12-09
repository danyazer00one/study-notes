window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "mathan-12",
  subjectId: "mathan",
  category: "lecture",
  number: 12,
  title: "Лекция 12 (02.12). Непрерывные функции I: локальные свойства и точки разрыва",
  summary:
    "Односторонняя непрерывность (слева и справа) и класс C[a,b], зависимость δ(a, ε) на примере y = x², локальные свойства непрерывных функций (локальная ограниченность, сохранение знака, арифметические операции и композиция) и классификация точек разрыва (устранимый, 1-го и 2-го рода).",
  tags: [
    "односторонняя непрерывность",
    "класс C[a,b]",
    "локальные свойства",
    "сохранение знака",
    "композиция",
    "точки разрыва",
    "устранимый разрыв",
    "разрыв первого и второго рода"
  ],
  sources: [
    "Лекция 12 (Непрерывность I).pdf — В. В. Чистяков (02.12)",
    "09-12-lec/Снимок экрана 2026-12-08 182910.png — 183033.png (стр. 1–4)"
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
        "- **$4^\\circ$ (непрерывность композиции и переход к пределу под знаком непрерывной функции):**\n" +
        "  - Если $\\lim_{x \\to a} f(x) = b$ и внешняя функция $g$ **непрерывна** в точке $b$, то $\\lim_{x \\to a} g(f(x)) = g(b) = g\\!\\left(\\lim_{x \\to a} f(x)\\right)$ (знак предела и непрерывной функции можно менять местами, причём условие $f(x) \\ne b$ уже НЕ требуется).\n" +
        "  - **Следствие (непрерывность композиции):** если $f: U(a) \\to V(b)$ непрерывна в точке $a$, а $g: V(b) \\to \\mathbb{R}$ непрерывна в точке $b := f(a) \\in \\mathbb{R}$, то композиция $(g \\circ f)(x) = g(f(x))$ непрерывна в точке $a$.",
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
          action: "Доказательство $4^\\circ$ (переход под знаком непрерывной функции и композиция): для любого $\\varepsilon > 0$ из непрерывности $g$ в $b$ берём $\\delta > 0$: $\\forall y \\in B_\\delta(b)$ (включая $y = b$!) верно $|g(y) - g(b)| < \\varepsilon$. По этому $\\delta$ из $\\lim_{x \\to a} f(x) = b$ берём $\\gamma > 0$: $\\forall x \\in \\dot{B}_\\gamma(a) \\implies |f(x) - b| < \\delta$.",
          why: "Почему условие $f(x) \\ne b$ больше не нужно: в определении непрерывности $g$ в точке $b$ нет требования $y \\ne b$, поэтому склейка $\\varepsilon \\to \\delta \\to \\gamma$ проходит без проколотой окрестности у $b$ и сразу даёт $|g(f(x)) - g(b)| < \\varepsilon$. Если дополнительно $f$ непрерывна в $a$ ($b = f(a)$), то при $x = a$ также $|g(f(a)) - g(f(a))| = 0 < \\varepsilon$, откуда $g \\circ f$ непрерывна в $a$."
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
        "**Определение 1.11 (классификация и скачок).** Точка разрыва $a \\in X$ называется:\n" +
        "- **точкой разрыва первого рода**, если существуют оба конечных односторонних предела $f(a-0) \\in \\mathbb{R}$ и $f(a+0) \\in \\mathbb{R}$, причём $f(a-0) \\ne f(a)$ или $f(a+0) \\ne f(a)$ *(если область $X \\cap B_\\delta(a)$ лежит только слева или только справа от $a$, требование относится лишь к соответствующему пределу)*. Число $f(a + 0) - f(a - 0)$ называют **скачком** функции в точке $a$ (устранимый разрыв — частный случай 1-го рода со скачком $0$, когда $f(a-0) = f(a+0) \\ne f(a)$ или $f(a)$ не задано);\n" +
        "- **точкой разрыва второго рода**, если хотя бы один из односторонних пределов $f(a-0), f(a+0)$ не существует (в $\\mathbb{R}$, то есть отсутствует или равен $\\pm\\infty$).",
      symbolLegend: [
        { symbol: "$\\tilde{f}(x)$", meaning: "доопределённая (исправленная) в точке $a$ функция, устраняющая разрыв" },
        { symbol: "$\\operatorname{sign} x$", meaning: "знак числа: $1$ при $x>0$, $0$ при $x=0$, $-1$ при $x<0$ (полезное тождество: $x = \\operatorname{sign}(x)\\cdot |x|$)" },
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
        },
        {
          title: "Считать концы области определения (например, $x = \\pm 1$ у $\\sqrt{1 - x^2}$) точками разрыва",
          detail: "В классическом двустороннем определении разрыва функция должна быть определена в проколотой окрестности с обеих сторон от $a$; на границе $x = \\pm 1$ у $\\sqrt{1 - x^2}$ выполнена односторонняя непрерывность ($f(-1+0) = 0 = f(-1)$, $f(1-0) = 0 = f(1)$), поэтому концы области определения точками разрыва НЕ являются."
        }
      ],
      selfCheck: {
        question: "Может ли изолированная точка $a \\in X$ быть точкой разрыва функции $f: X \\to \\mathbb{R}$?",
        answer: "Нет! По Замечанию 1.9 любая точка разрыва обязана быть предельной точкой множества $X$. В изолированной точке любая функция непрерывна автоматически."
      }
    },

    {
      id: "mathan-12-c4",
      kind: "intuition",
      title: "Конструктор контрпримеров (Дирихле, $x^k D(x)$, функция Римана) и разрывы монотонных функций",
      prereqs: [
        { text: "Классификация точек разрыва: устранимый, 1-го и 2-го рода (Карточка 3).", termId: "discontinuity-point" },
        { text: "Теорема о пределе монотонной функции (Лекция 10) и счётность множества $\\mathbb{Q}$.", termId: "monotone-func-limit" }
      ],
      intuition:
        "На экзамене преподаватели обожают просить: «Приведи функцию, непрерывную ровно в одной точке / в двух точках / во всех иррациональных точках». Для этого не нужно изобретать велосипед — есть универсальный конструктор на базе функции Дирихле $D(x)$ и функции Римана $R(x)$. Умножая $D(x)$ на любой многочлен или $\\sin x$, мы «склеиваем» верхнюю и нижнюю ветки ровно в нулях этого множителя! А у монотонных функций разрывы устроены максимально аккуратно: они бывают только 1-го рода (без устранимых), и их множество всегда не более чем счётно.",
      visual: {
        type: "svg",
        caption: "Слева — склейка двух веток у $x \\cdot D(x)$ ровно в нуле; справа — непересекающиеся интервалы скачков $(f(x_i-0), f(x_i+0))$ на оси $Oy$ для монотонной функции",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Конструктор x·D(x) и доказательство счётности разрывов монотонной функции">
  <rect x="8" y="8" width="524" height="189" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: x * D(x) -->
  <rect x="20" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="142" y="40" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">x · D(x): непрерывна только в 0</text>
  <line x1="36" y1="112" x2="248" y2="112" stroke="#475569" stroke-width="1.2"/>
  <line x1="142" y1="52" x2="142" y2="162" stroke="#475569" stroke-width="1.2"/>
  <!-- Пунктир y = x (на Q) и y = 0 (на R\Q) -->
  <line x1="56" y1="154" x2="228" y2="70" stroke="#60A5FA" stroke-width="2.2" stroke-dasharray="3 5"/>
  <line x1="56" y1="112" x2="228" y2="112" stroke="#34D399" stroke-width="2.2" stroke-dasharray="3 5"/>
  <circle cx="142" cy="112" r="4.8" fill="#F59E0B"/>
  <text x="232" y="68" fill="#93C5FD" font-size="9.5">y=x (x∈ℚ)</text>
  <text x="232" y="106" fill="#6EE7B7" font-size="9.5">0 (x∉ℚ)</text>
  <text x="142" y="177" fill="#FCD34D" font-size="10" text-anchor="middle">|x·D(x)| ≤ |x| → 0 в точке x = 0</text>

  <!-- Правая панель: счётность разрывов монотонной функции -->
  <rect x="276" y="20" width="244" height="165" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="398" y="40" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Монотонная f: скачки не пересекаются</text>
  <line x1="304" y1="154" x2="504" y2="154" stroke="#475569" stroke-width="1.2"/>
  <line x1="316" y1="52" x2="316" y2="160" stroke="#475569" stroke-width="1.2"/>
  <!-- Три куска возрастающей функции с 2 скачками -->
  <path d="M324,146 L372,134" fill="none" stroke="#60A5FA" stroke-width="2.3"/>
  <path d="M372,108 L434,96" fill="none" stroke="#60A5FA" stroke-width="2.3"/>
  <path d="M434,68 L496,58" fill="none" stroke="#60A5FA" stroke-width="2.3"/>
  <!-- Непересекающиеся интервалы на оси Oy -->
  <rect x="311" y="108" width="10" height="26" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <rect x="311" y="68" width="10" height="28" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <circle cx="316" cy="121" r="2.8" fill="#F59E0B"/>
  <circle cx="316" cy="82" r="2.8" fill="#34D399"/>
  <text x="307" y="124" fill="#FCD34D" font-size="9.5" text-anchor="end">q₁</text>
  <text x="307" y="85" fill="#6EE7B7" font-size="9.5" text-anchor="end">q₂</text>
  <text x="398" y="177" fill="#9CA3AF" font-size="9.5" text-anchor="middle">В каждом скачке есть qᵢ ∈ ℚ ⇒ счётно!</text>
</svg>`
      },
      formal:
        "**1. Конструктор на базе функции Дирихле $D(x)$** ($1$ при $x \\in \\mathbb{Q}$, $0$ при $x \\notin \\mathbb{Q}$):\n" +
        "- $D(x)$ разрывна во всех точках $\\mathbb{R}$ (разрыв 2-го рода).\n" +
        "- $f(x) = g(x) \\cdot D(x)$ (где $g \\in C(\\mathbb{R})$) непрерывна в точности в тех точках, где $g(x) = 0$: например, $x \\cdot D(x)$ — ровно в $0$; $(x^2 - 1)D(x)$ — ровно в $\\pm 1$; $\\sin x \\cdot D(x)$ — в счётном множестве $\\{\\pi k\\}$; а $x^2 \\cdot D(x)$ в $0$ даже дифференцируема ($f'(0) = 0$).\n\n" +
        "**2. Функция Римана $R(x)$:**\n" +
        "$$R(x) = \\begin{cases} \\frac{1}{q}, & x = \\frac{p}{q} \\in \\mathbb{Q} \\text{ (несократимая дробь, } q \\in \\mathbb{N}\\text{)}, \\\\ 0, & x \\in \\mathbb{R} \\setminus \\mathbb{Q} \\end{cases}$$\n" +
        "$R(x)$ **разрывна в каждой рациональной точке** (устранимый разрыв, так как $\\lim_{x \\to a} R(x) = 0 \\ne \\frac{1}{q}$) и **непрерывна в каждой иррациональной точке**!\n\n" +
        "**3. Теорема (о разрывах монотонной функции):** у монотонной на промежутке функции:\n" +
        "- все точки разрыва — **только I рода** и **не могут быть устранимыми**;\n" +
        "- множество всех точек разрыва **не более чем счётно**.\n" +
        "*(Бонус: для любого счётного множества $\\{x_k\\}_{k=1}^\\infty$ — даже всех $\\mathbb{Q}$ — монотонная функция $f(x) = \\sum_{x_k \\le x} \\frac{1}{2^k}$ разрывна ровно в точках $x_k$ со скачком $\\frac{1}{2^k}$.)*",
      symbolLegend: [
        { symbol: "$D(x)$", meaning: "функция Дирихле ($1$ на $\\mathbb{Q}$, $0$ на $\\mathbb{R} \\setminus \\mathbb{Q}$)" },
        { symbol: "$R(x)$", meaning: "функция Римана ($1/q$ на несократимой $p/q$, $0$ на иррациональных)" },
        { symbol: "$(f(x_0-0), f(x_0+0))$", meaning: "открытый интервал скачка на оси $Oy$, соответствующий точке разрыва $x_0$" }
      ],
      proofSteps: [
        {
          action: "**Почему у монотонной $f$ нет разрывов II рода и устранимых:** по теореме о пределе монотонной функции (Лекция 10) во всякой внутренней точке $x_0$ существуют конечные $f(x_0 - 0)$ и $f(x_0 + 0)$ (значит разрывов II рода нет), причём для возрастающей $f$: $f(x_0 - 0) \\le f(x_0) \\le f(x_0 + 0)$.",
          why: "Если $f(x_0 - 0) = f(x_0 + 0)$, то зажатое между ними $f(x_0)$ обязано равняться этому же числу — значит разрыв не может быть устранимым (иначе нарушится монотонность)."
        },
        {
          action: "**Доказательство счётности множества разрывов (для возрастающей $f$):** в каждой точке разрыва $x_0$ строго $f(x_0 - 0) < f(x_0 + 0)$, поэтому интервал $I(x_0) = \\big(f(x_0 - 0),\\; f(x_0 + 0)\\big)$ на оси $Oy$ непуст.",
          why: "Если $x_1 < x_2$ — две разные точки разрыва, то по монотонности $f(x_1 + 0) \\le f(x_2 - 0)$, поэтому открытые интервалы $I(x_1)$ и $I(x_2)$ НЕ пересекаются."
        },
        {
          action: "В каждом непустом интервале $I(x_0)$ выбираем по одному рациональному числу $q(x_0) \\in I(x_0) \\cap \\mathbb{Q}$. Так как интервалы не пересекаются, разным точкам разрыва соответствуют разные рациональные числа.",
          why: "Построено инъективное отображение множества точек разрыва в счётное множество $\\mathbb{Q}$, следовательно точек разрыва не более чем счётно."
        }
      ],
      workedExample: {
        title: "Интуиция непрерывности функции Римана $R(x)$ в иррациональной точке $a \\notin \\mathbb{Q}$",
        problem: "Объяснить, как для иррационального $a$ (например, $a = \\sqrt{2}$) и $\\varepsilon = 0{,}25$ выбрать $\\delta > 0$, чтобы для всех $x \\in B_\\delta(a)$ было $R(x) < 0{,}25$.",
        answer: "Нам нужно исключить из $B_\\delta(\\sqrt{2})$ только конечное число дробей со знаменателями $q \\in \\{1, 2, 3, 4\\}$ — ближайшая из них $\\frac{3}{2} = 1{,}5$ или $\\frac{4}{3} \\approx 1{,}333$, поэтому достаточно $\\delta = 0{,}05$."
      },
      steps: [
        {
          action: "Для $\\varepsilon = 0{,}25 = \\frac{1}{4}$ неравенство $R(x) \\ge \\frac{1}{4}$ выполняется только в рациональных точках $x = \\frac{p}{q}$ со знаменателем $q \\le 4$ (то есть $q \\in \\{1, 2, 3, 4\\}$).",
          why: "Для всех иррациональных $x$ имеем $R(x) = 0 < \\frac{1}{4}$, а для всех дробей с $q \\ge 5$ имеем $R(x) = \\frac{1}{q} \\le \\frac{1}{5} < \\frac{1}{4}$."
        },
        {
          action: "На отрезке $[1, 2]$ вокруг $\\sqrt{2} \\approx 1{,}414$ дробей со знаменателями $q \\le 4$ конечное число: $1, \\frac{5}{4}=1{,}25, \\frac{4}{3}\\approx 1{,}333, \\frac{3}{2}=1{,}5, \\frac{5}{3}\\approx 1{,}667, \\frac{7}{4}=1{,}75, 2$.",
          why: "Дроби с фиксированным знаменателем $q$ идут с шагом не чаще $\\frac{1}{q}$, поэтому на любом ограниченном отрезке дробей с $q < N$ всегда конечное число."
        },
        {
          action: "Так как $\\sqrt{2}$ иррационально, оно не совпадает ни с одной из этих дробей. Минимальное расстояние до них равно $\\min\\{|\\sqrt{2} - \\frac{4}{3}|, |\\sqrt{2} - \\frac{3}{2}|\\} \\approx 0{,}081$. Берём $\\delta = 0{,}05$.",
          why: "Внутри $(\\sqrt{2} - 0{,}05,\\; \\sqrt{2} + 0{,}05)$ нет ни одной дроби с $q \\le 4$, значит для всех $x$ из этой окрестности $|R(x) - R(\\sqrt{2})| = R(x) < 0{,}25$ — непрерывность доказана!"
        }
      ],
      traps: [
        {
          title: "Думать, что существует функция, непрерывная на $\\mathbb{Q}$ и разрывная на $\\mathbb{R} \\setminus \\mathbb{Q}$",
          detail: "Для Римана наоборот: она непрерывна на $\\mathbb{R} \\setminus \\mathbb{Q}$ и разрывна на $\\mathbb{Q}$. Обратной функции (непрерывной ровно на $\\mathbb{Q}$) вообще НЕ существует (это следует из теоремы Бэра, которую проходят позже)."
        },
        {
          title: "Забыть проверить $x \\cdot D(x)$ при $x \\ne 0$",
          detail: "В любой точке $a \\ne 0$ значение $x \\cdot D(x)$ прыгает между $a$ и $0$ в каждой окрестности, поэтому разрыв там сохраняется; склейка веток происходит ТОЛЬКО в нулях множителя."
        }
      ],
      selfCheck: {
        question: "Постройте функцию, непрерывную ровно в трёх точках $x = -1, 0, 2$ и разрывную во всех остальных точках $\\mathbb{R}$.",
        answer: "$f(x) = x(x + 1)(x - 2) \\cdot D(x)$. В точках $-1, 0, 2$ множитель обращается в $0$ и $|f(x)| \\le |x(x+1)(x-2)| \\to 0 = f(a)$, а в остальных точках $f(x)$ прыгает между $a(a+1)(a-2) \\ne 0$ и $0$."
      }
    }
  ]
});
