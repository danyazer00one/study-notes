window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "linalg-10",
  subjectId: "linalg",
  category: "lecture",
  number: 10,
  title: "Лекция 10. Кривые 2-го порядка: приведение к каноническому виду, классификация и свойства",
  summary:
    "Общее уравнение кривой 2-го порядка, геометрический вывод формул поворота осей, уничтожение смешанного члена 2Bxy, параллельный перенос и выделение полного квадрата, полная классификация (9 канонических видов / 7 классов, включая параболический случай Б1–Б2) и геометрические свойства эллипса, гиперболы и параболы (полуоси, асимптоты, фокусы, эксцентриситет, директрисы).",
  tags: [
    "кривые второго порядка",
    "поворот системы координат",
    "параллельный перенос",
    "канонический вид",
    "эллипс",
    "гипербола",
    "парабола",
    "фокусы",
    "эксцентриситет",
    "директриса",
    "асимптоты"
  ],
  sources: [
    "Фото конспекта 4–7 (Кривые 2-го порядка: поворот, перенос, классификация)",
    "Презентация лектора «Кривые второго порядка на плоскости» (слайды 1–26)",
    "Текстовый конспект лектора «Аналитическая геометрия» (стр. 21–25)"
  ],
  cards: [
    {
      id: "linalg-10-c1",
      kind: "proof",
      title: "Общее уравнение кривой 2-го порядка и поворот системы координат",
      prereqs: [
        { text: "Алгебраическая линия 2-го порядка сохраняет свой порядок $p = 2$ в любой декартовой системе координат.", termId: "algebraic-line" },
        { text: "Полярные координаты точки $x = r\\cos\\varphi,\\; y = r\\sin\\varphi$ и формулы косинуса/синуса суммы углов.", termId: "polar-coords" }
      ],
      intuition:
        "Произвольное уравнение второй степени $Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$ может описывать знакомый эллипс, гиперболу или параболу, которые просто **повёрнуты** на какой-то угол $\\theta$ и **сдвинуты** относительно начала координат. Из-за поворота в уравнении появляется «неудобное» смешанное произведение $2Bxy$, а из-за сдвига — линейные члены $Dx$ и $Ey$. Чтобы узнать фигуру, мы не трогаем саму кривую, а поворачиваем координатные оси $xOy \\to x'Oy'$ на угол $\\theta$ против часовой стрелки, чтобы оси совпали с осями симметрии кривой.",
      visual: {
        type: "svg",
        caption: "Поворот декартовой ортогональной СК xOy → x'Oy' на угол θ против часовой стрелки: проекции точки P(x, y) и связь через углы θ и α",
        content: `<svg viewBox="0 0 520 245" width="520" height="245" role="img" aria-label="Поворот системы координат на угол тета">
  <defs>
    <marker id="l10c1-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="l10c1-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#F87171"/>
    </marker>
    <marker id="l10c1-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#34D399"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="504" height="229" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Старые оси xOy из O(146, 198) -->
  <line x1="146" y1="198" x2="322" y2="198" stroke="#60A5FA" stroke-width="2" marker-end="url(#l10c1-b)"/>
  <line x1="146" y1="198" x2="146" y2="26" stroke="#60A5FA" stroke-width="2" marker-end="url(#l10c1-b)"/>
  <text x="326" y="202" fill="#93C5FD" font-size="12" font-weight="700">x</text>
  <text x="152" y="34" fill="#93C5FD" font-size="12" font-weight="700">y</text>

  <!-- Повёрнутые оси x'Oy' на θ = 26° -->
  <line x1="146" y1="198" x2="306" y2="120" stroke="#F87171" stroke-width="2" marker-end="url(#l10c1-r)"/>
  <line x1="146" y1="198" x2="68" y2="38" stroke="#F87171" stroke-width="2" marker-end="url(#l10c1-r)"/>
  <text x="312" y="118" fill="#FCA5A5" font-size="12" font-weight="700">x'</text>
  <text x="58" y="36" fill="#FCA5A5" font-size="12" font-weight="700">y'</text>

  <!-- Точка P(226, 70), радиус-вектор r -->
  <line x1="146" y1="198" x2="222" y2="76" stroke="#34D399" stroke-width="2.4" marker-end="url(#l10c1-g)"/>
  <circle cx="226" cy="70" r="4.5" fill="#F59E0B"/>
  <text x="234" y="66" fill="#FCD34D" font-size="12" font-weight="700">P(x, y)</text>
  <text x="176" y="128" fill="#6EE7B7" font-size="12" font-weight="700">r</text>

  <!-- Проекции на x, y (N, M) -->
  <line x1="226" y1="70" x2="226" y2="198" stroke="#60A5FA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="226" y1="70" x2="146" y2="70" stroke="#60A5FA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="226" y="214" fill="#93C5FD" font-size="11" text-anchor="middle">N(x)</text>
  <text x="138" y="74" fill="#93C5FD" font-size="11" text-anchor="end">M(y)</text>

  <!-- Проекции на x', y' (N', M') -->
  <!-- Вектор e_x' = (0.899, -0.438), OP = (80, -128): x' = 80*0.899 + 128*0.438 = 128; N'=(261,142) -->
  <!-- Вектор e_y' = (-0.438, -0.899): y' = -80*0.438 + 128*0.899 = 80; M'=(111,126) -->
  <line x1="226" y1="70" x2="261" y2="142" stroke="#F87171" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="226" y1="70" x2="111" y2="126" stroke="#F87171" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="268" y="154" fill="#FCA5A5" font-size="11">N'(x')</text>
  <text x="103" y="132" fill="#FCA5A5" font-size="11" text-anchor="end">M'(y')</text>

  <!-- Дуги углов theta и alpha -->
  <path d="M196,198 A50,50 0 0,0 191,176" fill="none" stroke="#F59E0B" stroke-width="2"/>
  <text x="204" y="190" fill="#FCD34D" font-size="11.5" font-weight="700">θ</text>
  <path d="M188,177 A47,47 0 0,0 171,158" fill="none" stroke="#A78BFA" stroke-width="2"/>
  <text x="186" y="160" fill="#E5E7EB" font-size="11.5" font-weight="700">α</text>
  <circle cx="146" cy="198" r="3.5" fill="#E5E7EB"/>
  <text x="136" y="212" fill="#E5E7EB" font-size="11">O</text>

  <!-- Справа карточка формул -->
  <rect x="342" y="24" width="158" height="196" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="421" y="48" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">Формулы поворота</text>
  <text x="421" y="76" fill="#6EE7B7" font-size="11" text-anchor="middle">x' = r cos α</text>
  <text x="421" y="96" fill="#6EE7B7" font-size="11" text-anchor="middle">y' = r sin α</text>
  <line x1="354" y1="110" x2="488" y2="110" stroke="#262e40"/>
  <text x="421" y="134" fill="#E5E7EB" font-size="11" font-weight="600" text-anchor="middle">x = x'cos θ − y'sin θ</text>
  <text x="421" y="156" fill="#E5E7EB" font-size="11" font-weight="600" text-anchor="middle">y = x'sin θ + y'cos θ</text>
  <line x1="354" y1="172" x2="488" y2="172" stroke="#262e40"/>
  <text x="421" y="194" fill="#9CA3AF" font-size="10.5" text-anchor="middle">x² + y² = x'² + y'² = r²</text>
</svg>`
      },
      formal:
        "**Общее уравнение кривой 2-го порядка на плоскости** (где $A, B, C$ не равны нулю одновременно, $A^2 + B^2 + C^2 \\ne 0$):\n" +
        "$$Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$$\n" +
        "*(Примечание об обозначениях: в тетради линейные члены записаны как $Dx + Ey$, а на слайдах презентации лектора — как $2Dx + 2Ey$. Связь простая: $D_{\\text{тетр}} = 2D_{\\text{слайд}}$ и $E_{\\text{тетр}} = 2E_{\\text{слайд}}$.)*\n\n" +
        "**Формулы поворота декартовой прямоугольной СК** на угол $\\theta$ против часовой стрелки:\n" +
        "$$\\begin{cases} x = x'\\cos\\theta - y'\\sin\\theta \\\\ y = x'\\sin\\theta + y'\\cos\\theta \\end{cases}$$",
      symbolLegend: [
        { symbol: "$A, 2B, C$", meaning: "коэффициенты квадратичной части ($2B$ стоит при смешанном члене $xy$)" },
        { symbol: "$\\theta$", meaning: "угол поворота новой СК $x'Oy'$ относительно $xOy$ против часовой стрелки" },
        { symbol: "$\\alpha$", meaning: "угол между новой осью $Ox'$ и радиус-вектором $\\overrightarrow{OP}$" },
        { symbol: "$r = |OP|$", meaning: "расстояние от начала координат $O$ до точки $P$" }
      ],
      proofSteps: [
        {
          action: "Задаём точку $P(x, y)$ её радиус-вектором длины $r = |OP|$. Пусть угол от новой оси $Ox'$ до $OP$ равен $\\alpha$, тогда в новой СК $x'Oy'$ имеем $x' = ON' = r\\cos\\alpha$ и $y' = OM' = r\\sin\\alpha$.",
          why: "По определению полярных координат в прямоугольной системе $x'Oy'$."
        },
        {
          action: "Так как ось $Ox'$ повёрнута относительно $Ox$ на угол $\\theta$ против часовой стрелки, угол от старой оси $Ox$ до $OP$ равен $\\theta + \\alpha$. Поэтому $x = ON = r\\cos(\\theta + \\alpha)$ и $y = OM = r\\sin(\\theta + \\alpha)$.",
          why: "Углы отсчитываются в одном и том же положительном направлении (против часовой стрелки), поэтому они складываются."
        },
        {
          action: "Раскрываем косинус суммы: $x = r(\\cos\\theta\\cos\\alpha - \\sin\\theta\\sin\\alpha) = (r\\cos\\alpha)\\cos\\theta - (r\\sin\\alpha)\\sin\\theta = x'\\cos\\theta - y'\\sin\\theta$.",
          why: "Применяем тригонометрическую формулу $\\cos(\\theta + \\alpha) = \\cos\\theta\\cos\\alpha - \\sin\\theta\\sin\\alpha$ и подставляем $r\\cos\\alpha = x'$, $r\\sin\\alpha = y'$."
        },
        {
          action: "Раскрываем синус суммы: $y = r(\\sin\\theta\\cos\\alpha + \\cos\\theta\\sin\\alpha) = (r\\cos\\alpha)\\sin\\theta + (r\\sin\\alpha)\\cos\\theta = x'\\sin\\theta + y'\\cos\\theta$.",
          why: "Применяем $\\sin(\\theta + \\alpha) = \\sin\\theta\\cos\\alpha + \\cos\\theta\\sin\\alpha$ и подставляем $r\\cos\\alpha = x'$, $r\\sin\\alpha = y'$."
        }
      ],
      workedExample: {
        title: "Числовой тест поворота на $\\theta = 45^\\circ$ и проверка сохранения длины",
        problem: "Новая СК $x'Oy'$ повёрнута на $\\theta = 45^\\circ$ против часовой стрелки. Точка имеет новые координаты $(x', y') = (\\sqrt{2},\\; 0)$. Найти её старые координаты $(x, y)$ и проверить, что $x^2 + y^2 = x'^2 + y'^2$.",
        answer: "$(x, y) = (1, 1)$; проверка: $1^2 + 1^2 = 2 = (\\sqrt{2})^2 + 0^2$."
      },
      steps: [
        {
          action: "Выписываем $\\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2}$ и $\\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2}$.",
          why: "Табличные значения для $\\theta = \\frac{\\pi}{4}$."
        },
        {
          action: "Подставляем $x' = \\sqrt{2},\\; y' = 0$: $x = \\sqrt{2}\\cdot\\dfrac{\\sqrt{2}}{2} - 0\\cdot\\dfrac{\\sqrt{2}}{2} = \\dfrac{2}{2} = 1$ и $y = \\sqrt{2}\\cdot\\dfrac{\\sqrt{2}}{2} + 0\\cdot\\dfrac{\\sqrt{2}}{2} = \\dfrac{2}{2} = 1$.",
          why: "Точка на новой оси $Ox'$ (наклонённой под $45^\\circ$) на расстоянии $\\sqrt{2}$ от начала действительно лежит на биссектрисе $y = x$ в точке $(1, 1)$."
        },
        {
          action: "Проверяем инвариантность расстояния: $x^2 + y^2 = 1^2 + 1^2 = 2$, а $x'^2 + y'^2 = (\\sqrt{2})^2 + 0^2 = 2$.",
          why: "Поворот — это движение (ортогональное преобразование), оно не растягивает отрезки."
        }
      ],
      traps: [
        {
          title: "Перепутать знак минус в формулах x и y",
          detail: "Минус стоит в формуле для $x$ ($x'\\cos\\theta - y'\\sin\\theta$), а в формуле для $y$ оба знака плюсы ($x'\\sin\\theta + y'\\cos\\theta$). Мгновенная проверка: возьми точку $(0, 1)$ на новой оси $Oy'$, повёрнутой на $90^\\circ$ против часовой стрелки — она должна попасть на отрицательную ось $Ox$, то есть в $(-1, 0)$. Подставим $x'=0, y'=1, \\theta=90^\\circ$: $x = -1\\cdot 1 = -1,\\; y = 0$ — сошлось!"
        },
        {
          title: "Забыть двойку при B в общем уравнении",
          detail: "В уравнении $3x^2 + 10xy + 3y^2 = 0$ коэффициент $2B = 10$, значит $B = 5$, а НЕ $10$! В формуле $\\operatorname{tg} 2\\theta = \\dfrac{2B}{A - C}$ стоит именно $2B$ целиком (весь коэффициент перед $xy$)."
        }
      ],
      selfCheck: {
        question: "Куда попадёт точка $(x', y') = (1, 0)$ при повороте осей на $\\theta = 90^\\circ$ против часовой стрелки?",
        answer: "$x = 1\\cdot\\cos 90^\\circ - 0\\cdot\\sin 90^\\circ = 0$, $y = 1\\cdot\\sin 90^\\circ + 0\\cdot\\cos 90^\\circ = 1$, то есть в $(0, 1)$ — на старую ось $Oy$."
      }
    },
    {
      id: "linalg-10-c2",
      kind: "algorithm",
      title: "Уничтожение смешанного члена $2Bxy$ и выбор угла $\\theta$",
      prereqs: [
        { text: "Формулы поворота осей $x = x'\\cos\\theta - y'\\sin\\theta$, $y = x'\\sin\\theta + y'\\cos\\theta$.", termId: "coord-rotation" },
        { text: "Тригонометрические формулы двойного угла: $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ и $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$.", termId: "polar-coords" }
      ],
      intuition:
        "После подстановки формул поворота в $Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$ мы получаем точно такое же уравнение 2-го порядка, но с новыми коэффициентами $A', 2B', C', D', E'$, зависящими от угла $\\theta$. Наша цель — подобрать угол $\\theta$ так, чтобы коэффициент $2B'$ перед $x'y'$ стал ровно нулём. Тогда перекрёстный член исчезнет, переменные $x'$ и $y'$ разделятся, и останется просто довести квадраты до канонического вида параллельным переносом.",
      visual: {
        type: "svg",
        caption: "Алгоритм выбора угла поворота θ для обнуления 2B' и мгновенная самопроверка формул A', C' при θ = 0",
        content: `<svg viewBox="0 0 530 220" width="530" height="220" role="img" aria-label="Схема выбора угла поворота для уничтожения смешанного члена 2Bxy">
  <defs>
    <marker id="l10c2-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#7B8498"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="514" height="204" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Верхний блок: условие 2B' = 0 -->
  <rect x="92" y="20" width="346" height="40" rx="8" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="265" y="44" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">2B' = (C − A) sin 2θ + 2B cos 2θ = 0</text>

  <!-- Левая ветка: A != C -->
  <path d="M190,60 L132,96" stroke="#34D399" stroke-width="1.6" marker-end="url(#l10c2-arr)"/>
  <rect x="22" y="100" width="224" height="98" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="134" y="122" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">Если A ≠ C</text>
  <text x="134" y="146" fill="#E5E7EB" font-size="12" font-weight="600" text-anchor="middle">tg 2θ = 2B / (A − C)</text>
  <text x="134" y="168" fill="#9CA3AF" font-size="11" text-anchor="middle">θ = ½ arctg(2B / (A − C))</text>
  <text x="134" y="186" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Делим на (A − C) cos 2θ ≠ 0</text>

  <!-- Правая ветка: A = C -->
  <path d="M340,60 L398,96" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#l10c2-arr)"/>
  <rect x="276" y="100" width="232" height="98" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="392" y="122" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">Если A = C и B ≠ 0</text>
  <text x="392" y="146" fill="#E5E7EB" font-size="12" font-weight="600" text-anchor="middle">2B cos 2θ = 0 ⇒ cos 2θ = 0</text>
  <text x="392" y="168" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">2θ = π/2 ⇒ θ = π/4 (45°)</text>
  <text x="392" y="186" fill="#9CA3AF" font-size="10.5" text-anchor="middle">На A − C = 0 делить нельзя!</text>
</svg>`
      },
      formal:
        "Подставляя $x = x'\\cos\\theta - y'\\sin\\theta$ и $y = x'\\sin\\theta + y'\\cos\\theta$ в $Ax^2 + 2Bxy + Cy^2 + Dx + Ey + F = 0$ и приводя подобные члены, получаем **точные формулы новых коэффициентов**:\n" +
        "$$A' = A\\cos^2\\theta + 2B\\sin\\theta\\cos\\theta + C\\sin^2\\theta$$\n" +
        "$$C' = A\\sin^2\\theta - 2B\\sin\\theta\\cos\\theta + C\\cos^2\\theta$$\n" +
        "$$2B' = (2C - 2A)\\sin\\theta\\cos\\theta + 2B(\\cos^2\\theta - \\sin^2\\theta) = (C - A)\\sin 2\\theta + 2B\\cos 2\\theta$$\n" +
        "$$D' = D\\cos\\theta + E\\sin\\theta, \\qquad E' = E\\cos\\theta - D\\sin\\theta$$\n" +
        "*(Свободный член $F$ при повороте не меняется; если в исходном уравнении стояло $2Dx + 2Ey$, то $2D' = 2D\\cos\\theta + 2E\\sin\\theta$ и $2E' = 2E\\cos\\theta - 2D\\sin\\theta$.)*\n\n" +
        "**Условие уничтожения $x'y'$ ($2B' = 0$):**\n" +
        "- при $A \\ne C$: $\\operatorname{tg} 2\\theta = \\dfrac{2B}{A - C} \\implies \\theta = \\dfrac{1}{2}\\operatorname{arctg}\\dfrac{2B}{A - C}$;\n" +
        "- при $A = C$ и $B \\ne 0$: $\\cos 2\\theta = 0 \\implies 2\\theta = \\dfrac{\\pi}{2} \\implies \\theta = \\dfrac{\\pi}{4} = 45^\\circ$.\n\n" +
        "В результате уравнение принимает вид без смешанного произведения: $A'x'^2 + C'y'^2 + D'x' + E'y' + F = 0$.",
      symbolLegend: [
        { symbol: "$A', C'$", meaning: "новые коэффициенты при $x'^2$ и $y'^2$ (сумма инвариантна: $A' + C' = A + C$!)" },
        { symbol: "$2B'$", meaning: "новый коэффициент при $x'y'$, который мы обнуляем выбором $\\theta$" },
        { symbol: "$D', E'$", meaning: "новые коэффициенты при $x'$ и $y'$" }
      ],
      workedExample: {
        title: "Пример со слайда 16 презентации: уничтожение $10xy$",
        problem: "Избавиться от смешанного члена в уравнении $3x^2 + 10xy + 3y^2 - 2x + 2y - 9 = 0$.",
        answer: "$\\theta = \\dfrac{\\pi}{4}$; новое уравнение $8x'^2 - 2y'^2 + 2\\sqrt{2}\\,y' - 9 = 0$."
      },
      steps: [
        {
          action: "Выписываем коэффициенты: $A = 3$, $2B = 10$ (значит $B = 5$), $C = 3$, $D = -2$, $E = 2$, $F = -9$.",
          why: "Здесь $A = C = 3$ и $B = 5 \\ne 0$ — это особый случай, где $A - C = 0$, поэтому в дробь $\\dfrac{2B}{A-C}$ подставлять нельзя."
        },
        {
          action: "Подставляем $A = C = 3$ в условие $2B' = (C - A)\\sin 2\\theta + 2B\\cos 2\\theta = 0$: получаем $0\\cdot\\sin 2\\theta + 10\\cos 2\\theta = 0 \\implies \\cos 2\\theta = 0 \\implies 2\\theta = \\dfrac{\\pi}{2} \\implies \\theta = \\dfrac{\\pi}{4}$.",
          why: "Для $\\theta = 45^\\circ$ имеем $\\sin\\theta = \\cos\\theta = \\dfrac{\\sqrt{2}}{2}$, $\\sin^2\\theta = \\cos^2\\theta = \\dfrac{1}{2}$ и $\\sin\\theta\\cos\\theta = \\dfrac{1}{2}$."
        },
        {
          action: "Вычисляем $A'$ и $C'$: $A' = 3\\cdot\\dfrac{1}{2} + 10\\cdot\\dfrac{1}{2} + 3\\cdot\\dfrac{1}{2} = \\dfrac{3 + 10 + 3}{2} = \\dfrac{16}{2} = 8$; $C' = 3\\cdot\\dfrac{1}{2} - 10\\cdot\\dfrac{1}{2} + 3\\cdot\\dfrac{1}{2} = \\dfrac{3 - 10 + 3}{2} = -2$.",
          why: "Быстрая проверка инварианта следа: $A' + C' = 8 + (-2) = 6$, и $A + C = 3 + 3 = 6$ — совпало!"
        },
        {
          action: "Вычисляем линейные коэффициенты: $D' = (-2)\\cdot\\dfrac{\\sqrt{2}}{2} + 2\\cdot\\dfrac{\\sqrt{2}}{2} = -\\sqrt{2} + \\sqrt{2} = 0$; $E' = 2\\cdot\\dfrac{\\sqrt{2}}{2} - (-2)\\cdot\\dfrac{\\sqrt{2}}{2} = \\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}$.",
          why: "Слагаемые в $D'$ взаимно уничтожаются ($-\\sqrt{2} + \\sqrt{2} = 0$), а $F = -9$ не меняется. Получаем $8x'^2 - 2y'^2 + 2\\sqrt{2}\\,y' - 9 = 0$."
        }
      ],
      traps: [
        {
          title: "КРИТИЧЕСКАЯ ОПЕЧАТКА в тетради (фото 5–6) и на слайдах 2, 3, 16 презентации!",
          detail: "В тетради и на слайдах перепутаны местами $\\cos^2\\theta$ и $\\sin^2\\theta$: там написано $A' = A\\sin^2\\theta + \\dots + C\\cos^2\\theta$. Проверь себя при $\\theta = 0$ (нулевой поворот ничего не меняет!): должно получиться $A' = A$ и $C' = C$, а формула со слайда дала бы $A' = C$! Верно строго: $A' = A\\cos^2\\theta + 2B\\sin\\theta\\cos\\theta + C\\sin^2\\theta$ и $C' = A\\sin^2\\theta - 2B\\sin\\theta\\cos\\theta + C\\cos^2\\theta$. (В примере $A = C = 3, \\theta = 45^\\circ$ опечатка случайно замаскировалась.)"
        },
        {
          title: "Опечатка знака в текстовом PDF (стр. 22)",
          detail: "В текстовом конспекте на стр. 22 написано $\\operatorname{tg} 2\\theta = \\dfrac{2B}{C - A}$ вместо $\\dfrac{2B}{A - C}$. Из $(C - A)\\sin 2\\theta + 2B\\cos 2\\theta = 0$ переносим $2B\\cos 2\\theta$ вправо: $(C - A)\\sin 2\\theta = -2B\\cos 2\\theta \\implies \\operatorname{tg} 2\\theta = -\\dfrac{2B}{C - A} = \\dfrac{2B}{A - C}$."
        }
      ],
      selfCheck: {
        question: "Если после поворота у уравнения $5x^2 + 4xy + 2y^2 - 1 = 0$ получилось $A' = 6$ и $C' = 2$, верно ли выполнены вычисления?",
        answer: "Нет! При повороте сохраняется сумма $A' + C' = A + C$. Здесь $A + C = 5 + 2 = 7$, а $A' + C' = 6 + 2 = 8 \\ne 7$ — точно есть арифметическая ошибка (на самом деле $A' = 6, C' = 1$)."
      }
    },
    {
      id: "linalg-10-c3",
      kind: "algorithm",
      title: "Параллельный перенос (выделение полного квадрата) при $A'C' \\ne 0$",
      prereqs: [
        { text: "Уравнение после поворота без смешанного члена: $A'x'^2 + C'y'^2 + D'x' + E'y' + F = 0$.", termId: "coord-rotation" },
        { text: "Формула полного квадрата: $u^2 + 2ku = (u + k)^2 - k^2$.", termId: "conic-section" }
      ],
      intuition:
        "Когда смешанный член $x'y'$ уже уничтожен, переменные $x'$ и $y'$ больше не перемешаны: уравнение распадается на независимую скобку по $x'$ и независимую скобку по $y'$. Линейные слагаемые $D'x'$ и $E'y'$ означают лишь то, что центр кривой не совпадает с началом координат $O$. Выделяя полный квадрат по $x'$ и по $y'$, мы находим координаты этого центра и сдвигаем оси параллельно самим себе прямо в центр — линейные члены исчезают, остаётся компактное уравнение $A'x''^2 + C'y''^2 + F' = 0$.",
      visual: {
        type: "svg",
        caption: "Параллельный перенос осей x'Oy' → x''O'y'' в центр кривой при выделении полных квадратов",
        content: `<svg viewBox="0 0 500 225" width="500" height="225" role="img" aria-label="Параллельный перенос системы координат">
  <defs>
    <marker id="l10c3-b" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="l10c3-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#34D399"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="484" height="209" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Новые оси x''O''y'' -->
  <line x1="36" y1="184" x2="294" y2="184" stroke="#34D399" stroke-width="2" marker-end="url(#l10c3-g)"/>
  <line x1="60" y1="202" x2="60" y2="24" stroke="#34D399" stroke-width="2" marker-end="url(#l10c3-g)"/>
  <text x="298" y="188" fill="#6EE7B7" font-size="12" font-weight="700">x''</text>
  <text x="68" y="34" fill="#6EE7B7" font-size="12" font-weight="700">y''</text>
  <text x="48" y="198" fill="#6EE7B7" font-size="11">O''</text>

  <!-- Промежуточные оси x'Oy' -->
  <line x1="60" y1="126" x2="294" y2="126" stroke="#60A5FA" stroke-width="2" marker-end="url(#l10c3-b)"/>
  <line x1="126" y1="184" x2="126" y2="28" stroke="#60A5FA" stroke-width="2" marker-end="url(#l10c3-b)"/>
  <text x="298" y="130" fill="#93C5FD" font-size="12" font-weight="700">x'</text>
  <text x="134" y="36" fill="#93C5FD" font-size="12" font-weight="700">y'</text>
  <text x="116" y="140" fill="#93C5FD" font-size="11">O</text>

  <!-- Точка P и сдвиги -->
  <circle cx="232" cy="64" r="4.5" fill="#F59E0B"/>
  <text x="240" y="60" fill="#FCD34D" font-size="11.5" font-weight="700">P(x', y')</text>
  <line x1="232" y1="64" x2="232" y2="184" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="232" y1="64" x2="60" y2="64" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="4 3"/>
  <text x="93" y="198" fill="#9CA3AF" font-size="10.5" text-anchor="middle">D'/(2A')</text>
  <text x="70" y="158" fill="#9CA3AF" font-size="10.5">E'/(2C')</text>

  <!-- Справа формулы переноса -->
  <rect x="318" y="24" width="162" height="176" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="399" y="48" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Замена (A', C' ≠ 0)</text>
  <text x="399" y="76" fill="#E5E7EB" font-size="11.5" text-anchor="middle">x'' = x' + D'/(2A')</text>
  <text x="399" y="98" fill="#E5E7EB" font-size="11.5" text-anchor="middle">y'' = y' + E'/(2C')</text>
  <line x1="330" y1="114" x2="468" y2="114" stroke="#262e40"/>
  <text x="399" y="136" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">F' = F − D'²/(4A') − E'²/(4C')</text>
  <line x1="330" y1="152" x2="468" y2="152" stroke="#262e40"/>
  <text x="399" y="176" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">A'x''² + C'y''² + F' = 0</text>
</svg>`
      },
      formal:
        "Пусть в уравнении $A'x'^2 + C'y'^2 + D'x' + E'y' + F = 0$ оба старших коэффициента ненулевые ($A' \\ne 0,\\; C' \\ne 0$). Выносим $A'$ и $C'$ за скобки и выделяем полные квадраты:\n" +
        "$$A'\\left(\\left[x' + \\frac{D'}{2A'}\\right]^2 - \\frac{D'^2}{4A'^2}\\right) + C'\\left(\\left[y' + \\frac{E'}{2C'}\\right]^2 - \\frac{E'^2}{4C'^2}\\right) + F = 0$$\n" +
        "Раскрываем внешние скобки (умножая дроби на $A'$ и $C'$, при этом одна степень в знаменателе **сокращается**!):\n" +
        "$$A'\\left(x' + \\frac{D'}{2A'}\\right)^2 + C'\\left(y' + \\frac{E'}{2C'}\\right)^2 + \\left(F - \\frac{D'^2}{4A'} - \\frac{E'^2}{4C'}\\right) = 0$$\n" +
        "Вводим параллельный перенос $x'' = x' + \\dfrac{D'}{2A'},\\; y'' = y' + \\dfrac{E'}{2C'}$ и обозначаем свободный член:\n" +
        "$$F' = F - \\frac{D'^2}{4A'} - \\frac{E'^2}{4C'} \\implies A'x''^2 + C'y''^2 + F' = 0$$\n" +
        "*(В обозначениях слайдов лектора с $2D'x' + 2E'y'$: $x'' = x' + \\dfrac{D'}{A'}$, $y'' = y' + \\dfrac{E'}{C'}$, $F' = F - \\dfrac{(D')^2}{A'} - \\dfrac{(E')^2}{C'}$ — это та же самая формула.)*",
      symbolLegend: [
        { symbol: "$x'', y''$", meaning: "координаты в новой системе, сдвинутой в центр кривой" },
        { symbol: "$F'$", meaning: "новый свободный член после выделения полных квадратов" }
      ],
      workedExample: {
        title: "Завершение примера со слайда 17 презентации: $8x'^2 - 2y'^2 + 2\\sqrt{2}\\,y' - 9 = 0$",
        problem: "Привести уравнение $8x'^2 - 2y'^2 + 2\\sqrt{2}\\,y' - 9 = 0$ к каноническому виду параллельным переносом и определить тип кривой.",
        answer: "$\\dfrac{x''^2}{1} - \\dfrac{y''^2}{2^2} = 1$ — гипербола с полуосями $a = 1, b = 2$."
      },
      steps: [
        {
          action: "Замечаем, что линейного члена по $x'$ нет ($D' = 0$), поэтому по $x'$ сдвиг не нужен: $x'' = x'$. По $y'$ выносим общий множитель $C' = -2$ за скобки: $8x'^2 - 2\\left(y'^2 - \\sqrt{2}\\,y'\\right) - 9 = 0$.",
          why: "При вынесении минуса знак перед $2\\sqrt{2}\\,y'$ меняется на противоположный: $\\dfrac{+2\\sqrt{2}}{-2} = -\\sqrt{2}$."
        },
        {
          action: "Внутри скобки дополняем до полного квадрата: половина коэффициента при $y'$ равна $\\dfrac{\\sqrt{2}}{2}$, её квадрат равен $\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 = \\dfrac{2}{4} = \\dfrac{1}{2}$. Прибавляем и вычитаем $\\dfrac{1}{2}$: $8x'^2 - 2\\left(\\left[y' - \\dfrac{\\sqrt{2}}{2}\\right]^2 - \\dfrac{1}{2}\\right) - 9 = 0$.",
          why: "Проверяем раскрытие: $\\left(y' - \\frac{\\sqrt{2}}{2}\\right)^2 - \\frac{1}{2} = y'^2 - 2\\cdot\\frac{\\sqrt{2}}{2}y' + \\frac{1}{2} - \\frac{1}{2} = y'^2 - \\sqrt{2}\\,y'$."
        },
        {
          action: "Выносим $-\\dfrac{1}{2}$ из-под скобки, умножая на внешний множитель $-2$: $(-2)\\cdot\\left(-\\dfrac{1}{2}\\right) = +1$. Получаем $8x'^2 - 2\\left(y' - \\dfrac{\\sqrt{2}}{2}\\right)^2 + 1 - 9 = 0$.",
          why: "Складываем свободные числа: $+1 - 9 = -8$. (Проверка по формуле $F' = F - \\frac{E'^2}{4C'} = -9 - \\frac{(2\\sqrt{2})^2}{4(-2)} = -9 - \\frac{8}{-8} = -9 + 1 = -8$ — совпало!)"
        },
        {
          action: "Делаем замену $x'' = x',\\; y'' = y' - \\dfrac{\\sqrt{2}}{2}$: получаем $8x''^2 - 2y''^2 - 8 = 0 \\iff 8x''^2 - 2y''^2 = 8$. Делим обе части на $8$: $\\dfrac{x''^2}{1} - \\dfrac{y''^2}{4} = 1$, то есть $\\dfrac{x''^2}{1^2} - \\dfrac{y''^2}{2^2} = 1$.",
          why: "Почленное деление: $\\dfrac{8}{8} = 1$ и $\\dfrac{2}{8} = \\dfrac{1}{4} = \\dfrac{1}{2^2}$. Это каноническое уравнение гиперболы."
        }
      ],
      traps: [
        {
          title: "Ошибка в тетради (фото 6): забыли сократить A' и C' в знаменателе F'",
          detail: "Внутри скобки стояло $-\\dfrac{D'^2}{4A'^2}$, но перед скобкой стоит множитель $A'$! При раскрытии $A' \\cdot \\left(-\\dfrac{D'^2}{4A'^2}\\right) = -\\dfrac{D'^2}{4A'}$ (квадрат в знаменателе сокращается). На экзамене проверяй размерность: $F$ и $\\frac{D'^2}{4A'}$ обязаны иметь одинаковую степень по коэффициентам!"
        },
        {
          title: "Забыть знак внешнего множителя (особенно при C' < 0)",
          detail: "В примере выше перед скобкой стояло $-2$, поэтому $-\\frac{1}{2}$ вышло из скобки как $+1$, а не $-1$. На практике надёжнее выделять полный квадрат руками, а формулу $F'$ использовать для проверки."
        }
      ],
      selfCheck: {
        question: "Приведите $2x'^2 - 4x' + y'^2 + 6y' + 7 = 0$ к виду $A'x''^2 + C'y''^2 + F' = 0$.",
        answer: "$2(x'^2 - 2x' + 1 - 1) + (y'^2 + 6y' + 9 - 9) + 7 = 2(x' - 1)^2 - 2 + (y' + 3)^2 - 9 + 7 = 2x''^2 + y''^2 - 4 = 0$, где $x'' = x' - 1$, $y'' = y' + 3$, $F' = -4$."
      }
    },
    {
      id: "linalg-10-c4",
      kind: "theorem",
      title: "Классификация центральных кривых ($A'C' \\ne 0$): эллиптический и гиперболический типы",
      prereqs: [
        { text: "Приведённое уравнение центральной кривой $A'x''^2 + C'y''^2 + F' = 0$ при $A'C' \\ne 0$.", termId: "conic-section" },
        { text: "Правило извлечения корня из квадрата: $\\sqrt{u^2} = |u|$ (откуда $\\pm$ при разложении разности квадратов).", termId: "gmt" }
      ],
      intuition:
        "Когда уравнение приведено к $A'x''^2 + C'y''^2 + F' = 0$, вся геометрия читается по знакам трёх чисел $A', C', F'$. Если $A'$ и $C'$ одного знака ($A'C' > 0$), перед нами сумма двух квадратов — она может дать замкнутый **эллипс**, схлопнуться в единственную **точку** ($F'=0$) или вообще не иметь вещественных решений (**мнимый эллипс**). Если же $A'$ и $C'$ разных знаков ($A'C' < 0$), перед нами разность квадратов — она даёт уходящую в бесконечность **гиперболу** или (при $F'=0$) распадается по формуле $u^2 - v^2 = (u-v)(u+v)$ на **пару пересекающихся прямых**.",
      visual: {
        type: "svg",
        caption: "Дерево классификации центральных кривых A'x''² + C'y''² + F' = 0 по знакам A'C' и F'",
        content: `<svg viewBox="0 0 536 250" width="536" height="250" role="img" aria-label="Классификация эллиптического и гиперболического типов">
  <defs>
    <marker id="l10c4-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#7B8498"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="520" height="234" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Корень -->
  <rect x="148" y="18" width="240" height="34" rx="8" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="268" y="39" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">A'x''² + C'y''² + F' = 0 (A'C' ≠ 0)</text>

  <!-- Левая ветка: Эллиптический тип -->
  <path d="M210,52 L140,76" stroke="#34D399" stroke-width="1.5" marker-end="url(#l10c4-arr)"/>
  <rect x="20" y="78" width="240" height="152" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="140" y="99" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">1. Эллиптический (A'C' &gt; 0)</text>
  <line x1="30" y1="108" x2="250" y2="108" stroke="#262e40"/>
  <text x="32" y="130" fill="#E5E7EB" font-size="11" font-weight="600">1а) A'F' &gt; 0: x''²/a² + y''²/b² = −1</text>
  <text x="42" y="145" fill="#9CA3AF" font-size="10.5">Мнимый эллипс (∅ в ℝ²)</text>
  <text x="32" y="168" fill="#6EE7B7" font-size="11" font-weight="600">1б) A'F' &lt; 0: x''²/a² + y''²/b² = 1</text>
  <text x="42" y="183" fill="#9CA3AF" font-size="10.5">Эллипс (при a = b — окружность)</text>
  <text x="32" y="205" fill="#FCD34D" font-size="11" font-weight="600">1в) F' = 0: a²x''² + b²y''² = 0</text>
  <text x="42" y="220" fill="#9CA3AF" font-size="10.5">Точка (0, 0) / мнимые прямые</text>

  <!-- Правая ветка: Гиперболический тип -->
  <path d="M326,52 L396,76" stroke="#F59E0B" stroke-width="1.5" marker-end="url(#l10c4-arr)"/>
  <rect x="276" y="78" width="240" height="152" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="396" y="99" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">2. Гиперболический (A'C' &lt; 0)</text>
  <line x1="286" y1="108" x2="506" y2="108" stroke="#262e40"/>
  <text x="288" y="130" fill="#93C5FD" font-size="11" font-weight="600">2а) A'F' &gt; 0: y''²/b² − x''²/a² = 1</text>
  <text x="298" y="145" fill="#9CA3AF" font-size="10.5">Сопряжённая гипербола (ось Oy'')</text>
  <text x="288" y="168" fill="#FCD34D" font-size="11" font-weight="600">2б) A'F' &lt; 0: x''²/a² − y''²/b² = 1</text>
  <text x="298" y="183" fill="#9CA3AF" font-size="10.5">Каноническая гипербола (ось Ox'')</text>
  <text x="288" y="205" fill="#FCA5A5" font-size="11" font-weight="600">2в) F' = 0: a²x''² − b²y''² = 0</text>
  <text x="298" y="220" fill="#9CA3AF" font-size="10.5">Пара пересек. прямых y'' = ±√|A'/C'| x''</text>
</svg>`
      },
      formal:
        "Для уравнения $A'x''^2 + C'y''^2 + F' = 0$ при $A'\\cdot C' \\ne 0$ возможны 2 типа (5 канонических видов):\n\n" +
        "**1. Эллиптический тип ($A'\\cdot C' > 0$, знаки $A'$ и $C'$ совпадают):**\n" +
        "- **1а) $A'F' > 0$ (и $C'F' > 0$):** полагая $a^2 = \\dfrac{F'}{A'} > 0,\\; b^2 = \\dfrac{F'}{C'} > 0$, получаем $\\dfrac{x''^2}{a^2} + \\dfrac{y''^2}{b^2} = -1$ — **мнимый эллипс** (пустое множество в $\\mathbb{R}^2$).\n" +
        "- **1б) $A'F' < 0$ (и $C'F' < 0$):** полагая $a^2 = -\\dfrac{F'}{A'} > 0,\\; b^2 = -\\dfrac{F'}{C'} > 0$, получаем $\\dfrac{x''^2}{a^2} + \\dfrac{y''^2}{b^2} = 1$ — **эллипс** (при $a = b$ — окружность).\n" +
        "- **1в) $F' = 0$:** $a^2 x''^2 + b^2 y''^2 = 0$ ($a^2 = |A'|, b^2 = |C'|$) — **пара мнимых пересекающихся прямых** (в $\\mathbb{R}^2$ единственная точка $(0, 0)$).\n\n" +
        "**2. Гиперболический тип ($A'\\cdot C' < 0$, знаки $A'$ и $C'$ противоположны):**\n" +
        "- **2а) $A'F' > 0$ ($C'F' < 0$):** $\\dfrac{y''^2}{b^2} - \\dfrac{x''^2}{a^2} = 1$ ($a^2 = \\dfrac{F'}{A'},\\; b^2 = -\\dfrac{F'}{C'}$) — **сопряжённая гипербола**.\n" +
        "- **2б) $A'F' < 0$ ($C'F' > 0$):** $\\dfrac{x''^2}{a^2} - \\dfrac{y''^2}{b^2} = 1$ ($a^2 = -\\dfrac{F'}{A'},\\; b^2 = \\dfrac{F'}{C'}$) — **каноническая гипербола**.\n" +
        "- **2в) $F' = 0$:** $a^2 x''^2 - b^2 y''^2 = 0 \\iff y''^2 = \\left|\\dfrac{A'}{C'}\\right| x''^2 \\iff y'' = \\pm \\sqrt{\\left|\\dfrac{A'}{C'}\\right|}\\,x''$ — **пара пересекающихся прямых**.",
      symbolLegend: [
        { symbol: "$A' \\cdot C'$", meaning: "индикатор типа: $> 0$ эллиптический, $< 0$ гиперболический" },
        { symbol: "$a, b > 0$", meaning: "полуоси эллипса или гиперболы" },
        { symbol: "$F' = 0$", meaning: "признак вырождения центральной кривой (точка или пара пересекающихся прямых)" }
      ],
      workedExample: {
        title: "Экспресс-диагностика трёх центральных уравнений",
        problem: "Определить тип кривой и записать канонический вид для: а) $4x''^2 + 9y''^2 + 36 = 0$; б) $4x''^2 - 9y''^2 = 0$; в) $-4x''^2 + 9y''^2 - 36 = 0$.",
        answer: "а) мнимый эллипс $\\frac{x''^2}{9} + \\frac{y''^2}{4} = -1$; б) пара пересекающихся прямых $y'' = \\pm\\frac{2}{3}x''$; в) сопряжённая гипербола $\\frac{y''^2}{4} - \\frac{x''^2}{9} = 1$."
      },
      steps: [
        {
          action: "а) $A' = 4, C' = 9, F' = 36$. Здесь $A'C' = 36 > 0$ (эллиптический) и $A'F' = 144 > 0$. Переносим $36$ вправо и делим на $36$: $\\dfrac{x''^2}{9} + \\dfrac{y''^2}{4} = -1$.",
          why: "Сумма двух неотрицательных величин не может равняться $-1$ в $\\mathbb{R}^2$, это мнимый эллипс."
        },
        {
          action: "б) $A' = 4, C' = -9, F' = 0$. Здесь $A'C' = -36 < 0$ (гиперболический) и $F' = 0$. Выражаем $y''^2 = \\dfrac{4}{9}x''^2$, извлекаем корень: $|y''| = \\dfrac{2}{3}|x''| \\iff y'' = \\pm\\dfrac{2}{3}x''$.",
          why: "Обязательно извлекаем квадратный корень из коэффициента $\\sqrt{4/9} = 2/3$ и ставим $\\pm$ (разность квадратов $(2x'' - 3y'')(2x'' + 3y'') = 0$)."
        },
        {
          action: "в) $A' = -4, C' = 9, F' = -36$. Здесь $A'C' = -36 < 0$ и $A'F' = (-4)(-36) = 144 > 0$. Переносим $-36$ вправо ($9y''^2 - 4x''^2 = 36$) и делим на $36$: $\\dfrac{y''^2}{4} - \\dfrac{x''^2}{9} = 1$.",
          why: "Положительный знак стоит перед $y''^2$, значит вершины лежат на оси $Oy''$ — это сопряжённая гипербола."
        }
      ],
      traps: [
        {
          title: "Ошибка в тетради (фото 7): пропущен знак корня √ в паре пересекающихся прямых",
          detail: "Из $y''^2 = \\left|\\dfrac{A'}{C'}\\right| x''^2$ при извлечении корня получается $y'' = \\pm\\sqrt{\\left|\\dfrac{A'}{C'}\\right|}\\,x''$, а НЕ $\\pm\\left|\\dfrac{A'}{C'}\\right| x''$! Проверка на $4x''^2 - 9y''^2 = 0$: наклон равен $\\pm\\sqrt{4/9} = \\pm 2/3$, а не $\\pm 4/9$."
        },
        {
          title: "Назвать x''²/a² + y''²/b² = 0 «эллипсом» или «пустым множеством»",
          detail: "В $\\mathbb{R}^2$ у него ровно одна точка $(0, 0)$ (не пустое множество!), а в канонической классификации лектора это уравнение называется **парой мнимых пересекающихся прямых**."
        }
      ],
      selfCheck: {
        question: "Что задаёт уравнение $-x''^2 - 4y''^2 + 4 = 0$?",
        answer: "Умножаем на $-1$: $x''^2 + 4y''^2 = 4 \\iff \\dfrac{x''^2}{4} + \\dfrac{y''^2}{1} = 1$ — это обычный **эллипс** ($A'C' = 4 > 0$ и $A'F' = (-1)(4) = -4 < 0$)."
      }
    },
    {
      id: "linalg-10-c5",
      kind: "theorem",
      title: "Параболический тип ($A'C' = 0$) и сводная теорема о 9 канонических видах",
      prereqs: [
        { text: "После поворота уравнение имеет вид $A'x'^2 + C'y'^2 + D'x' + E'y' + F = 0$, причём $A'$ и $C'$ не могут быть нулями одновременно.", termId: "conic-section" },
        { text: "Классификация центральных кривых ($A'C' \\ne 0$).", termId: "ellipse" }
      ],
      intuition:
        "Если после поворота один из квадратов пропал (например, $A' = 0, C' \\ne 0$), мы уже не можем делить на $A'$ и сдвигать $x'$ через квадрат. Вместо этого выделяем полный квадрат только по $y'$. Дальше всё решает наличие линейного члена $D'x'$: если $D' \\ne 0$, мы «прячем» весь оставшийся свободный хвостик внутрь $x''$ — и получаем **параболу** $y''^2 = 2px''$. Если же и $x'^2$, и $x'$ исчезли ($A' = 0, D' = 0$), то переменная $x'$ вообще пропала из уравнения: остаётся квадратное уравнение только относительно $y''$, корни которого задают две горизонтальные **параллельные прямые** (вещественные, мнимые или совпавшие).",
      visual: {
        type: "svg",
        caption: "Ветка параболического типа (A'C' = 0) и полная сводка 9 канонических видов (7 классов) кривых 2-го порядка",
        content: `<svg viewBox="0 0 536 248" width="536" height="248" role="img" aria-label="Параболический тип и 9 канонических видов кривых 2-го порядка">
  <rect x="8" y="8" width="520" height="232" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая часть: Случай Б (A' = 0, C' != 0) -->
  <rect x="20" y="20" width="248" height="208" rx="8" fill="#161b26" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="144" y="42" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">3. Параболический (A' = 0, C' ≠ 0)</text>
  <text x="144" y="59" fill="#9CA3AF" font-size="10.5" text-anchor="middle">C'y'² + D'x' + E'y' + F = 0</text>
  <line x1="30" y1="68" x2="258" y2="68" stroke="#262e40"/>

  <text x="32" y="88" fill="#6EE7B7" font-size="11.5" font-weight="700">Б1. D' ≠ 0 (есть x'):</text>
  <text x="42" y="106" fill="#E5E7EB" font-size="11">y''² = 2px''  (p = −D'/(2C'))</text>
  <text x="42" y="121" fill="#9CA3AF" font-size="10.5">Парабола (аналог. C'=0 ⇒ x''²=2py'')</text>

  <line x1="30" y1="132" x2="258" y2="132" stroke="#262e40"/>
  <text x="32" y="151" fill="#FCD34D" font-size="11.5" font-weight="700">Б2. D' = 0 ⇒ C'y''² + F' = 0:</text>
  <text x="42" y="170" fill="#93C5FD" font-size="10.5">• C'F' &lt; 0: y''² − a² = 0 (пара || прямых)</text>
  <text x="42" y="189" fill="#FCA5A5" font-size="10.5">• C'F' &gt; 0: y''² + a² = 0 (мнимые ||)</text>
  <text x="42" y="208" fill="#6EE7B7" font-size="10.5">• F' = 0:   y''² = 0 (совпавшие прямые)</text>

  <!-- Правая часть: Сводка 9 видов / 7 классов -->
  <rect x="282" y="20" width="234" height="208" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="399" y="42" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">Сводка: 9 видов (7 классов)</text>
  <line x1="292" y1="52" x2="506" y2="52" stroke="#262e40"/>
  <text x="294" y="72" fill="#6EE7B7" font-size="10.5">1) x²/a² + y²/b² = 1 — эллипс</text>
  <text x="294" y="90" fill="#9CA3AF" font-size="10.5">2) x²/a² + y²/b² = −1 — мним. эллипс</text>
  <text x="294" y="108" fill="#9CA3AF" font-size="10.5">3) a²x² + b²y² = 0 — точка (мн. прямые)</text>
  <text x="294" y="126" fill="#FCD34D" font-size="10.5">4) x²/a² − y²/b² = 1 — гипербола</text>
  <text x="294" y="144" fill="#FCA5A5" font-size="10.5">5) a²x² − b²y² = 0 — пересек. прямые</text>
  <text x="294" y="162" fill="#6EE7B7" font-size="10.5">6) y² = 2px — парабола</text>
  <text x="294" y="180" fill="#93C5FD" font-size="10.5">7) y² − a² = 0 — параллельные прямые</text>
  <text x="294" y="198" fill="#9CA3AF" font-size="10.5">8) y² + a² = 0 — мнимые || прямые</text>
  <text x="294" y="216" fill="#E5E7EB" font-size="10.5">9) y² = 0 — совпавшие прямые</text>
</svg>`
      },
      formal:
        "*(Примечание: фото рукописного конспекта обрываются на начале случая 3; полный разбор восстановлен по презентации лектора, слайды 9–15, с исправлением опечаток слайдов.)*\n\n" +
        "**3. Параболический тип ($A'\\cdot C' = 0$).** Пусть $A' = 0,\\; C' \\ne 0$: $C'y'^2 + D'x' + E'y' + F = 0$. Выделяем полный квадрат по $y'$:\n" +
        "$$C'\\left(y' + \\frac{E'}{2C'}\\right)^2 + D'x' + \\left(F - \\frac{E'^2}{4C'}\\right) = 0, \\qquad F' = F - \\frac{E'^2}{4C'}$$\n" +
        "- **Б1 ($D' \\ne 0$):** выносим $D'$ и делаем перенос $y'' = y' + \\dfrac{E'}{2C'}$, $x'' = x' + \\dfrac{F'}{D'}$ $\\implies C'y''^2 + D'x'' = 0$, то есть **каноническое уравнение параболы**:\n" +
        "$$y''^2 = 2px'', \\qquad p = -\\frac{D'}{2C'}$$\n" +
        "*(При $C' = 0,\\; A' \\ne 0,\\; E' \\ne 0$ аналогично получаем $x''^2 = 2py''$ с $p = -\\frac{E'}{2A'}$.)*\n" +
        "- **Б2 ($D' = 0$):** уравнение принимает вид $C'y''^2 + F' = 0$:\n" +
        "  - **Б2а ($C'F' < 0$):** $y''^2 - a^2 = 0$ ($a^2 = -\\dfrac{F'}{C'} > 0$) — **пара параллельных прямых** $y'' = \\pm a$;\n" +
        "  - **Б2б ($C'F' > 0$):** $y''^2 + a^2 = 0$ ($a^2 = \\dfrac{F'}{C'} > 0$) — **пара мнимых параллельных прямых** ($\\varnothing$ в $\\mathbb{R}^2$);\n" +
        "  - **Б2в ($F' = 0$):** $y''^2 = 0$ — **пара совпавших прямых** ($y'' = 0$).\n\n" +
        "**Теорема (классификация кривых 2-го порядка).** Для любого уравнения 2-го порядка существует прямоугольная декартова СК, в которой оно принимает один из **9 канонических видов** (объединяемых в **7 классов**: (1–2) эллипсы, (3) точка / мнимые пересекающиеся прямые, (4) гиперболы, (5) пересекающиеся прямые, (6) параболы, (7–8) параллельные прямые, (9) совпавшие прямые).",
      symbolLegend: [
        { symbol: "$p$", meaning: "фокальный параметр параболы ($|p|$ — расстояние от фокуса до директрисы)" },
        { symbol: "$F' = F - \\dfrac{E'^2}{4C'}$", meaning: "свободный член после выделения квадрата по $y'$ (в записи слайдов с $2E'$: $F' = F - \\dfrac{(E')^2}{C'}$)" }
      ],
      workedExample: {
        title: "Приведение параболического уравнения $y'^2 + 4x' - 6y' + 1 = 0$ к каноническому виду",
        problem: "Привести уравнение $y'^2 + 4x' - 6y' + 1 = 0$ к каноническому виду, указать замену координат и параметр $p$.",
        answer: "$y''^2 = -4x''$ (парабола с $p = -2$, ветви влево; замена $y'' = y' - 3,\\; x'' = x' - 2$)."
      },
      steps: [
        {
          action: "Определяем тип: $A' = 0,\\; C' = 1,\\; D' = 4,\\; E' = -6,\\; F = 1$. Так как $A'C' = 0$ и $D' = 4 \\ne 0$, это случай Б1 — парабола.",
          why: "Квадрат есть только по $y'$, а по $x'$ есть ненулевой линейный член $4x'$."
        },
        {
          action: "Выделяем полный квадрат по $y'$: $(y'^2 - 6y' + 9 - 9) + 4x' + 1 = 0 \\implies (y' - 3)^2 + 4x' - 8 = 0$.",
          why: "Половина от $-6$ равна $-3$, квадрат $(-3)^2 = 9$; свободный член: $-9 + 1 = -8$."
        },
        {
          action: "Выносим $D' = 4$ у линейной части: $(y' - 3)^2 + 4(x' - 2) = 0$. Вводим параллельный перенос $y'' = y' - 3$ и $x'' = x' - 2$: получаем $y''^2 + 4x'' = 0 \\iff y''^2 = -4x''$.",
          why: "Сравниваем с $y''^2 = 2px''$: $2p = -4 \\implies p = -2$ (если отразить ось $x''' = -x''$, получим стандартную форму $y''^2 = 4x'''$ с $p = 2 > 0$)."
        }
      ],
      traps: [
        {
          title: "Мелкие описки в тетради и на слайдах 10–14 презентации",
          detail: "1) На фото 7 в тетради написано `A' = 2` вместо $A' = 0$. 2) На слайдах 12–14 презентации написано $F' = F - (E'/C')^2$ (забыли умножить на $C'$: верно $F' = F - (E')^2/C'$ в обозначениях слайдов), а на слайде 12 написано $a^2 = F'/C'$ при $C'F' < 0$ (должно быть $a^2 = -F'/C' > 0$). 3) На слайде 10 для случая $C' = 0$ должно быть условие $E' \\ne 0$ и $p = -E'/A'$."
        },
        {
          title: "Пытаться применить формулу x'' = x' + D'/(2A') при A' = 0",
          detail: "Делить на $A' = 0$ нельзя! Как только один из квадратов отсутствует, сразу переходи к параболическому алгоритму: полный квадрат только по оставшейся квадратной переменной."
        }
      ],
      selfCheck: {
        question: "Какую фигуру задаёт уравнение $2y'^2 - 8y' + 8 = 0$ (без $x'$)?",
        answer: "Выделяем квадрат: $2(y'^2 - 4y' + 4) = 0 \\implies 2(y' - 2)^2 = 0 \\implies y''^2 = 0$ — **пару совпавших прямых** $y' = 2$ (случай Б2в, $F' = 0$)."
      }
    },
    {
      id: "linalg-10-c6",
      kind: "definition",
      title: "Геометрические свойства эллипса, гиперболы и параболы (фокусы, эксцентриситет, директрисы)",
      prereqs: [
        { text: "Канонические уравнения эллипса, гиперболы и параболы.", termId: "conic-section" },
        { text: "Формула расстояния между двумя точками в $\\mathbb{R}^2$: $|F_1 M| = \\sqrt{(x - c)^2 + y^2}$.", termId: "gmt" }
      ],
      intuition:
        "Из всех 7 классов кривых 2-го порядка нетривиальной геометрией обладают ровно три: **эллипс**, **гипербола** и **парабола**. У всех трёх есть общее единое описание через **фокус** $F$, **директрису** $d$ и число-форму **эксцентриситет** $\\varepsilon = r/d$: отношение расстояния от любой точки кривой до фокуса к расстоянию до директрисы постоянно и равно $\\varepsilon$. Когда $\\varepsilon < 1$, кривая замыкается в эллипс (при $\\varepsilon = 0$ это окружность); когда $\\varepsilon = 1$, она «размыкается» ровно на границе и становится параболой; когда $\\varepsilon > 1$, она распадается на две ветви гиперболы, прижимающиеся к асимптотам.",
      visual: {
        type: "svg",
        caption: "Три невырожденные кривые 2-го порядка: эллипс (ε < 1), гипербола с асимптотами (ε > 1) и парабола (ε = 1)",
        content: `<svg viewBox="0 0 536 220" width="536" height="220" role="img" aria-label="Эллипс, гипербола и парабола: фокусы, асимптоты, директрисы">
  <rect x="8" y="8" width="520" height="204" rx="8" fill="#0d111a" stroke="#262e40"/>

  <!-- Панель 1: Эллипс -->
  <rect x="16" y="16" width="164" height="188" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="98" y="34" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Эллипс (ε &lt; 1)</text>
  <!-- Оси -->
  <line x1="26" y1="108" x2="170" y2="108" stroke="#475569" stroke-width="1.2"/>
  <line x1="98" y1="50" x2="98" y2="162" stroke="#475569" stroke-width="1.2"/>
  <!-- Директрисы -->
  <line x1="34" y1="54" x2="34" y2="158" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="162" y1="54" x2="162" y2="158" stroke="#F59E0B" stroke-width="1.2" stroke-dasharray="3 3"/>
  <!-- Эллипс -->
  <ellipse cx="98" cy="108" rx="48" ry="30" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="2"/>
  <!-- Фокусы -->
  <circle cx="62" cy="108" r="3.5" fill="#F87171"/>
  <circle cx="134" cy="108" r="3.5" fill="#F87171"/>
  <text x="62" y="124" fill="#FCA5A5" font-size="10" text-anchor="middle">F₂</text>
  <text x="134" y="124" fill="#FCA5A5" font-size="10" text-anchor="middle">F₁</text>
  <text x="98" y="178" fill="#E5E7EB" font-size="10.5" text-anchor="middle">r₁ + r₂ = 2a</text>
  <text x="98" y="194" fill="#9CA3AF" font-size="10" text-anchor="middle">c² = a² − b², x = ±a/ε</text>

  <!-- Панель 2: Гипербола -->
  <rect x="186" y="16" width="164" height="188" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="268" y="34" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">Гипербола (ε &gt; 1)</text>
  <line x1="196" y1="108" x2="340" y2="108" stroke="#475569" stroke-width="1.2"/>
  <line x1="268" y1="50" x2="268" y2="162" stroke="#475569" stroke-width="1.2"/>
  <!-- Асимптоты -->
  <line x1="204" y1="156" x2="332" y2="60" stroke="#A78BFA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="204" y1="60" x2="332" y2="156" stroke="#A78BFA" stroke-width="1.3" stroke-dasharray="4 3"/>
  <!-- Ветви гиперболы -->
  <path d="M328,68 Q284,108 328,148" fill="none" stroke="#F59E0B" stroke-width="2.2"/>
  <path d="M208,68 Q252,108 208,148" fill="none" stroke="#F59E0B" stroke-width="2.2"/>
  <!-- Фокусы -->
  <circle cx="222" cy="108" r="3.5" fill="#F87171"/>
  <circle cx="314" cy="108" r="3.5" fill="#F87171"/>
  <text x="222" y="124" fill="#FCA5A5" font-size="10" text-anchor="middle">F₂</text>
  <text x="314" y="124" fill="#FCA5A5" font-size="10" text-anchor="middle">F₁</text>
  <text x="268" y="178" fill="#E5E7EB" font-size="10.5" text-anchor="middle">|r₁ − r₂| = 2a</text>
  <text x="268" y="194" fill="#9CA3AF" font-size="10" text-anchor="middle">c² = a² + b², y = ±(b/a)x</text>

  <!-- Панель 3: Парабола -->
  <rect x="356" y="16" width="164" height="188" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="438" y="34" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">Парабола (ε = 1)</text>
  <line x1="366" y1="108" x2="510" y2="108" stroke="#475569" stroke-width="1.2"/>
  <line x1="416" y1="50" x2="416" y2="162" stroke="#475569" stroke-width="1.2"/>
  <!-- Директриса x = -p/2 -->
  <line x1="390" y1="54" x2="390" y2="158" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="384" y="64" fill="#FCD34D" font-size="10" text-anchor="end">d</text>
  <!-- Парабола y^2 = 2px -->
  <path d="M494,62 Q338,108 494,154" fill="none" stroke="#60A5FA" stroke-width="2.2"/>
  <!-- Фокус F(p/2, 0) -->
  <circle cx="442" cy="108" r="3.5" fill="#F87171"/>
  <text x="442" y="124" fill="#FCA5A5" font-size="10" text-anchor="middle">F(p/2, 0)</text>
  <text x="438" y="178" fill="#E5E7EB" font-size="10.5" text-anchor="middle">r = d = x + p/2</text>
  <text x="438" y="194" fill="#9CA3AF" font-size="10" text-anchor="middle">y² = 2px, d: x = −p/2</text>
</svg>`
      },
      formal:
        "**1. Эллипс** $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ (при $a \\ge b > 0$):\n" +
        "- Лежит в прямоугольнике $|x| \\le a,\\; |y| \\le b$; вершины $A_{1,2}(\\pm a, 0),\\; B_{1,2}(0, \\pm b)$.\n" +
        "- Фокусы $F_{1,2}(\\pm c, 0)$, где $c^2 = a^2 - b^2$ ($c \\ge 0$); эксцентриситет $\\varepsilon = \\dfrac{c}{a} < 1$; директрисы $x = \\pm\\dfrac{a}{\\varepsilon}$.\n" +
        "- Фокальные радиусы: $r_1 = |F_1 M| = a - \\varepsilon x$, $r_2 = |F_2 M| = a + \\varepsilon x$. **Фокальное свойство:** $r_1 + r_2 = 2a$. **Директориальное свойство:** $\\dfrac{r_1}{d_1} = \\dfrac{r_2}{d_2} = \\varepsilon$.\n\n" +
        "**2. Гипербола** $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ ($a, b > 0$):\n" +
        "- Лежит вне полосы $|x| < a$; вершины $A_{1,2}(\\pm a, 0)$; $a$ — вещественная полуось, $b$ — мнимая полуось; **асимптоты** $y = \\pm\\dfrac{b}{a}x$.\n" +
        "- Фокусы $F_{1,2}(\\pm c, 0)$, где $c^2 = a^2 + b^2$; эксцентриситет $\\varepsilon = \\dfrac{c}{a} > 1$; директрисы $x = \\pm\\dfrac{a}{\\varepsilon}$.\n" +
        "- Фокальные радиусы: $r_1 = |\\varepsilon x - a|,\\; r_2 = |\\varepsilon x + a|$ (для правой ветви $x \\ge a$: $r_1 = \\varepsilon x - a,\\; r_2 = \\varepsilon x + a$; для левой $x \\le -a$: $r_1 = a - \\varepsilon x,\\; r_2 = -a - \\varepsilon x$). **Фокальное свойство:** $|r_1 - r_2| = 2a$. **Директориальное:** $\\dfrac{r_1}{d_1} = \\dfrac{r_2}{d_2} = \\varepsilon$.\n\n" +
        "**3. Парабола** $y^2 = 2px$ ($p > 0$):\n" +
        "- Вершина в $O(0, 0)$, ось симметрии $Ox$; фокус $F\\left(\\dfrac{p}{2}, 0\\right)$; директриса $x = -\\dfrac{p}{2}$.\n" +
        "- Расстояние до фокуса и до директрисы одинаково: $r = d = x + \\dfrac{p}{2}$, откуда эксцентриситет $\\varepsilon = \\dfrac{r}{d} = 1$.",
      symbolLegend: [
        { symbol: "$c$", meaning: "половина фокусного расстояния ($c^2 = a^2 - b^2$ для эллипса, $c^2 = a^2 + b^2$ для гиперболы)" },
        { symbol: "$\\varepsilon = c/a$", meaning: "эксцентриситет: мера вытянутости ($\\varepsilon < 1$ эллипс, $\\varepsilon = 1$ парабола, $\\varepsilon > 1$ гипербола)" },
        { symbol: "$r_1, r_2$", meaning: "фокальные радиусы — расстояния от точки $M(x, y)$ на кривой до фокусов $F_1, F_2$" },
        { symbol: "$d$", meaning: "директриса (и расстояние до неё)" }
      ],
      proofSteps: [
        {
          action: "Вывод фокальных радиусов эллипса (сл. 20 PDF 1). Для точки $M(x, y)$ на эллипсе $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ и правого фокуса $F_1(c, 0)$ записываем квадрат расстояния: $r_1^2 = (x - c)^2 + y^2$, а из уравнения эллипса выражаем $y^2 = b^2 - \\dfrac{b^2 x^2}{a^2}$.",
          why: "Подставляем $y^2$ в $r_1^2$ и заменяем $b^2 = a^2 - c^2$ (из определения $c^2 = a^2 - b^2$): $r_1^2 = x^2 - 2cx + c^2 + (a^2 - c^2) - \\dfrac{(a^2 - c^2)x^2}{a^2}$."
        },
        {
          action: "Делим дробь почленно: $\\dfrac{(a^2 - c^2)x^2}{a^2} = \\dfrac{a^2 x^2}{a^2} - \\dfrac{c^2 x^2}{a^2} = x^2 - \\dfrac{c^2 x^2}{a^2}$. Подставляем с учётом минуса перед дробью: $r_1^2 = x^2 - 2cx + c^2 + a^2 - c^2 - x^2 + \\dfrac{c^2 x^2}{a^2}$.",
          why: "Взаимно уничтожаем $x^2 - x^2 = 0$ и $c^2 - c^2 = 0$; остаётся $r_1^2 = a^2 - 2cx + \\dfrac{c^2 x^2}{a^2}$."
        },
        {
          action: "Подставляем $\\varepsilon = \\dfrac{c}{a}$ (то есть $c = a\\varepsilon$ и $\\dfrac{c^2}{a^2} = \\varepsilon^2$): $r_1^2 = a^2 - 2a\\varepsilon x + \\varepsilon^2 x^2 = (a - \\varepsilon x)^2$. Извлекаем корень: $r_1 = |a - \\varepsilon x| = a - \\varepsilon x$.",
          why: "На эллипсе $|x| \\le a$ и $0 \\le \\varepsilon < 1$, поэтому $\\varepsilon x \\le \\varepsilon a < a \\implies a - \\varepsilon x > 0$, и модуль раскрывается со знаком «+». Для левого фокуса $F_2(-c, 0)$ меняется лишь знак перед $2cx$, что даёт $r_2^2 = (a + \\varepsilon x)^2 \\implies r_2 = a + \\varepsilon x$."
        },
        {
          action: "Теорема $r_1 + r_2 = 2a$: Необходимость (сл. 21 PDF 1). Если $M(x, y)$ лежит на эллипсе, то $r_1 = a - \\varepsilon x$ и $r_2 = a + \\varepsilon x$. Складываем: $r_1 + r_2 = (a - \\varepsilon x) + (a + \\varepsilon x) = 2a + (-\\varepsilon x + \\varepsilon x) = 2a$.",
          why: "Слагаемые $-\\varepsilon x$ и $+\\varepsilon x$ взаимно уничтожаются, сумма равна большой оси $2a$."
        },
        {
          action: "Достаточность: пусть $r_1 + r_2 = 2a$, то есть $\\sqrt{(x - c)^2 + y^2} = 2a - \\sqrt{(x + c)^2 + y^2}$. Возводим обе части в квадрат: $x^2 - 2cx + c^2 + y^2 = 4a^2 - 4a\\sqrt{(x + c)^2 + y^2} + x^2 + 2cx + c^2 + y^2$.",
          why: "Взаимно уничтожаем одинаковые слагаемые $x^2, c^2, y^2$ слева и справа, переносим корень влево, а $-2cx$ вправо: $4a\\sqrt{(x + c)^2 + y^2} = 4a^2 + 4cx$. Делим обе части на $4$: $a\\sqrt{(x + c)^2 + y^2} = a^2 + cx$."
        },
        {
          action: "Возводим в квадрат повторно: $a^2(x^2 + 2cx + c^2 + y^2) = a^4 + 2a^2 cx + c^2 x^2$. Раскрываем скобки слева и уничтожаем $2a^2 cx - 2a^2 cx = 0$: $a^2 x^2 + a^2 c^2 + a^2 y^2 = a^4 + c^2 x^2$.",
          why: "Группируем переменные слева, константы справа: $(a^2 - c^2)x^2 + a^2 y^2 = a^2(a^2 - c^2)$. Подставляем $a^2 - c^2 = b^2$: $b^2 x^2 + a^2 y^2 = a^2 b^2$. Делим почленно на $a^2 b^2$ и получаем каноническое уравнение эллипса $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$."
        }
      ],
      workedExample: {
        title: "Два примера из презентации лектора (слайды 22 и 25): эллипс и гипербола",
        problem:
          "а) Для эллипса $9x^2 + 16y^2 = 144$ найти полуоси, фокусы и эксцентриситет.\n" +
          "б) Для гиперболы $4x^2 - 9y^2 = 36$ найти полуоси, фокусы, эксцентриситет, асимптоты и фокальные радиусы точки $M(3\\sqrt{2},\\; 2)$.",
        answer:
          "а) $a = 4, b = 3$; $F_{1,2}(\\pm\\sqrt{7}, 0)$; $\\varepsilon = \\dfrac{\\sqrt{7}}{4}$.\n" +
          "б) $a = 3, b = 2$; $F_{1,2}(\\pm\\sqrt{13}, 0)$; $\\varepsilon = \\dfrac{\\sqrt{13}}{3}$; $y = \\pm\\dfrac{2}{3}x$; $r_1 = \\sqrt{26} - 3,\\; r_2 = \\sqrt{26} + 3$."
      },
      steps: [
        {
          action: "а) Делим $9x^2 + 16y^2 = 144$ на $144$: $\\dfrac{x^2}{16} + \\dfrac{y^2}{9} = 1$. Отсюда $a^2 = 16 \\implies a = 4$ и $b^2 = 9 \\implies b = 3$.",
          why: "Канонический вид требует единицу в правой части; полуоси положительны."
        },
        {
          action: "а) Для эллипса $c^2 = a^2 - b^2 = 16 - 9 = 7 \\implies c = \\sqrt{7}$, фокусы $F_1(\\sqrt{7}, 0)$ и $F_2(-\\sqrt{7}, 0)$. Эксцентриситет $\\varepsilon = \\dfrac{c}{a} = \\dfrac{\\sqrt{7}}{4} < 1$.",
          why: "Проверка: $\\sqrt{7} < 4$, поэтому $\\varepsilon < 1$ — соответствует эллипсу."
        },
        {
          action: "б) Делим $4x^2 - 9y^2 = 36$ на $36$: $\\dfrac{x^2}{9} - \\dfrac{y^2}{4} = 1$. Получаем $a^2 = 9 \\implies a = 3$ и $b^2 = 4 \\implies b = 2$.",
          why: "Вещественная полуось $a = 3$ стоит под слагаемым со знаком «+» ($x^2$), мнимая $b = 2$ — под слагаемым с «−» ($y^2$)."
        },
        {
          action: "б) Для гиперболы $c^2 = a^2 + b^2 = 9 + 4 = 13 \\implies c = \\sqrt{13}$, фокусы $F_{1,2}(\\pm\\sqrt{13}, 0)$, эксцентриситет $\\varepsilon = \\dfrac{\\sqrt{13}}{3} > 1$, асимптоты $y = \\pm\\dfrac{b}{a}x = \\pm\\dfrac{2}{3}x$.",
          why: "В гиперболе в формуле $c^2$ стоит **плюс** ($a^2 + b^2$), поэтому фокусы лежат дальше вершин ($c > a \\implies \\varepsilon > 1$)."
        },
        {
          action: "б) Проверяем точку $M(3\\sqrt{2}, 2)$: $\\dfrac{(3\\sqrt{2})^2}{9} - \\dfrac{2^2}{4} = \\dfrac{18}{9} - 1 = 2 - 1 = 1$ (лежит на правой ветви, $x > 0$). Считаем $r_1 = \\varepsilon x - a = \\dfrac{\\sqrt{13}}{3}\\cdot 3\\sqrt{2} - 3 = \\sqrt{26} - 3$ и $r_2 = \\varepsilon x + a = \\dfrac{\\sqrt{13}}{3}\\cdot 3\\sqrt{2} + 3 = \\sqrt{26} + 3$.",
          why: "Проверка фокального свойства: $r_2 - r_1 = (\\sqrt{26} + 3) - (\\sqrt{26} - 3) = 6 = 2a$. *(На слайде 25 презентации были две опечатки: указана точка $(3\\sqrt{2}, 0)$, не лежащая на гиперболе, и в $r_2$ пропущен множитель $x = 3\\sqrt{2}$.)*"
        }
      ],
      traps: [
        {
          title: "Перепутать знак в c² между эллипсом и гиперболой",
          detail: "Запоминай геометрически: у **эллипса** фокусы *внутри* ($c < a$), поэтому $c^2 = a^2 - b^2$ (минус). У **гиперболы** фокусы *за вершинами* ($c > a$), поэтому $c^2 = a^2 + b^2$ (плюс)."
        },
        {
          title: "Опечатки на слайдах 18, 25 и 26 презентации",
          detail: "На сл. 18 вершины $B_1, B_2$ указаны как $(\\pm b, 0)$ вместо $(0, \\pm b)$ (исправлено на сл. 19); на сл. 25 в примере гиперболы пропущен множитель $x$ в $r_2$; на сл. 26 написано «эксцентриситет гиперболы $\\varepsilon = 1$» вместо **параболы**."
        }
      ],
      selfCheck: {
        question: "У параболы $y^2 = 12x$ найдите фокус $F$ и уравнение директрисы $d$.",
        answer: "Сравниваем с $y^2 = 2px$: $2p = 12 \\implies p = 6 \\implies \\dfrac{p}{2} = 3$. Фокус $F(3, 0)$, директриса $x = -3$."
      }
    }
  ]
});
