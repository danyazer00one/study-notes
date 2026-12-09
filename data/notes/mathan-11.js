window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "mathan-11",
  subjectId: "mathan",
  number: 11,
  title: "Лекция 11 (02.12). Асимптотические формулы и непрерывные функции",
  summary:
    "Связь эквивалентности с о-малым, пять базовых асимптотических формул при x → 0 и правило согласования порядка остатка, определение непрерывности в точке на языке ε–δ и образов окрестностей, изолированные и предельные точки, предел по множеству, класс C(X) и строгие доказательства непрерывности sin x, cos x, ln x и log_a x.",
  tags: [
    "асимптотические формулы",
    "о-малое",
    "согласование порядка",
    "непрерывность",
    "изолированная точка",
    "предел по множеству",
    "класс C(X)",
    "непрерывность синуса и логарифма"
  ],
  sources: [
    "лекция_матан_02.12.zip (Матан лекции_7.png — Матан лекции_11.png)",
    "Матан/25_11/Lec-11(Предел функции III).pdf",
    "Матан/Конспекты_по_лекциям/10_Предел_функции_2_Композиция_О_символика_Эквивалентности.md",
    "friend-notes/analysis-11.js.download"
  ],
  cards: [
    {
      id: "mathan-11-c1",
      kind: "theorem",
      title: "Связь эквивалентности с $o$-малым ($f \\sim g \\iff f = g + o(g)$) и тупик первого порядка",
      prereqs: [
        { text: "Определение эквивалентных функций $f(x) \\sim g(x)$ и символа $o(g(x))$ (Лекция 10).", termId: "equiv-funcs" },
        { text: "Запрет на замену слагаемых на эквивалентные в суммах и разностях.", termId: "little-o" }
      ],
      intuition:
        "Запись $f(x) \\sim g(x)$ можно переписать как точное равенство с «хвостом ошибки»: $f(x) = g(x) + o(g(x))$. Это мгновенно объясняет, почему в разности $x - \\sin x$ нельзя просто подставить $\\sin x \\sim x$: главная часть $x$ взаимно уничтожается с $-x$, и остаётся чистая «ошибка» $\\frac{o(x)}{x^3}$. А внутри $o(x)$ могут прятаться и $x^2$, и $x^3$, и $x^4$ — деление на $x^3$ даст соответственно $\\infty$, константу или $0$. Поэтому первого порядка приближения не хватает!",
      visual: {
        type: "svg",
        caption: "Почему $\\sin x = x + o(x)$ заводит $\\lim_{x\\to 0}\\frac{x - \\sin x}{x^3}$ в тупик: $o(x)$ слишком «грубый мешок» для деления на $x^3$",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Схема сокращения главных частей и несогласованного остатка o(x)/x^3">
  <rect x="8" y="8" width="524" height="174" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Верхняя формула -->
  <rect x="22" y="20" width="496" height="44" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="270" y="47" fill="#E5E7EB" font-size="13" font-weight="600" text-anchor="middle">(x − (x + o(x))) / x³  =  −o(x) / x³  =  o(x) / x³   ←  ТУПИК!</text>

  <!-- Три ветки, что прячется в o(x) -->
  <rect x="22" y="82" width="154" height="84" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.2"/>
  <text x="99" y="106" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">Если o(x) = x²</text>
  <text x="99" y="128" fill="#E5E7EB" font-size="11.5" text-anchor="middle">x² / x³ = 1/x</text>
  <text x="99" y="150" fill="#FCA5A5" font-size="11.5" font-weight="600" text-anchor="middle">→ ∞</text>

  <rect x="193" y="82" width="154" height="84" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="270" y="106" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">Если o(x) = c·x³</text>
  <text x="270" y="128" fill="#E5E7EB" font-size="11.5" text-anchor="middle">(c·x³) / x³ = c</text>
  <text x="270" y="150" fill="#FCD34D" font-size="11.5" font-weight="600" text-anchor="middle">→ c (любое число!)</text>

  <rect x="364" y="82" width="154" height="84" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.2"/>
  <text x="441" y="106" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">Если o(x) = x⁴</text>
  <text x="441" y="128" fill="#E5E7EB" font-size="11.5" text-anchor="middle">x⁴ / x³ = x</text>
  <text x="441" y="150" fill="#6EE7B7" font-size="11.5" font-weight="600" text-anchor="middle">→ 0</text>
</svg>`
      },
      formal:
        "**Замечание (эквивалентность через $o$-малое).** Для $g(x) \\ne 0$ в $\\dot{U}(a)$ равносильны утверждения:\n" +
        "$$\\big(f(x) \\sim g(x),\\; x \\to a\\big) \\iff \\lim_{x \\to a}\\frac{f(x)}{g(x)} = 1 \\iff \\frac{f(x)}{g(x)} = 1 + \\alpha(x)\\;\\big(\\alpha(x) \\to 0\\big)$$\n" +
        "$$\\iff f(x) = g(x) + \\alpha(x)g(x) = g(x) + o\\big(g(x)\\big), \\quad x \\to a$$\n" +
        "В частности, при $x \\to 0$ (список 4.6):\n" +
        "- $\\sin x \\sim x \\iff \\sin x = x + o(x)$ *(другая форма записи 1-го замечательного предела: $\\frac{\\sin x}{x} = 1 + \\frac{o(x)}{x} \\to 1$)*;\n" +
        "- $\\ln(1 + x) \\sim x \\iff \\ln(1 + x) = x + o(x)$;\n" +
        "- $e^x - 1 \\sim x \\iff e^x = 1 + x + o(x)$;\n" +
        "- $(1 + x)^\\alpha - 1 \\sim \\alpha x \\iff (1 + x)^\\alpha = 1 + \\alpha x + o(x)$.\n" +
        "**Замечание 4.7 б) (почему правые части «одинаковы»):** у $\\sin x = x + \\alpha(x)x$ и $\\ln(1+x) = x + \\beta(x)x$ остатки разные: $\\alpha(x) = \\frac{\\sin x - x}{x} \\to 0$ и $\\beta(x) = \\frac{\\ln(1+x) - x}{x} \\to 0$ *(в печатном PDF п. 4.7 б) была опечатка $\\frac{\\ln(1+x)-1}{x}$ — исправлено)*. Одинаковая запись $x + o(x)$ отражает лишь их асимптотическую близость при $x \\to 0$.",
      symbolLegend: [
        { symbol: "$g(x)$", meaning: "главная часть (первое приближение) функции $f(x)$ при $x \\to a$" },
        { symbol: "$o(g(x))$", meaning: "остаточный член $\\alpha(x)g(x)$, пренебрежимо малый по сравнению с $g(x)$" }
      ],
      proofSteps: [
        {
          action: "По определению эквивалентности $f(x) \\sim g(x) \\iff \\lim_{x \\to a} \\frac{f(x)}{g(x)} = 1$.",
          why: "Используем свойство бесконечно малых из Лекции 9: предел дроби равен $1$ тогда и только тогда, когда дробь равна $1 + \\alpha(x)$, где $\\lim_{x \\to a} \\alpha(x) = 0$."
        },
        {
          action: "Умножаем обе части равенства $\\frac{f(x)}{g(x)} = 1 + \\alpha(x)$ на $g(x) \\ne 0$: получаем $f(x) = g(x) + \\alpha(x) g(x)$.",
          why: "По определению $o$-малого произведение $\\alpha(x) g(x)$ при $\\alpha(x) \\to 0$ — это и есть $o(g(x))$. Все переходы обратимы (в обратную сторону делим на $g(x)$)."
        }
      ],
      workedExample: {
        title: "Разбор тупика в $\\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$ при разложении только до $o(x)$",
        problem: "Подставить $\\sin x = x + o(x)$ в дробь $\\frac{x - \\sin x}{x^3}$ и показать, почему предел нельзя найти на этом шаге.",
        answer: "Получается $\\frac{o(x)}{x^3}$ — неопределённость, так как $x^2, x^3, x^4$ все принадлежат $o(x)$, но дают разные пределы после деления на $x^3$."
      },
      steps: [
        {
          action: "Подставляем $\\sin x = x + o(x)$ в числитель: $x - \\sin x = x - (x + o(x)) = x - x - o(x) = -o(x) = o(x)$.",
          why: "Знак минус поглощается $o$-малым: $-o(x) = -(\\alpha(x) \\cdot x) = (-\\alpha(x)) \\cdot x = o(x)$, так как $-\\alpha(x) \\to 0$."
        },
        {
          action: "Делим на $x^3$: получаем $\\frac{o(x)}{x^3} = \\frac{\\alpha(x) \\cdot x}{x^3} = \\frac{\\alpha(x)}{x^2}$.",
          why: "Мы знаем только, что $\\alpha(x) \\to 0$, но не знаем, быстрее или медленнее, чем $x^2$."
        },
        {
          action: "Проверяем три допустимых представителя $o(x)$: $x^2 = o(x)$ даёт $\\frac{x^2}{x^3} = \\frac{1}{x} \\to \\infty$; $x^3 = o(x)$ даёт $\\frac{x^3}{x^3} = 1$; $x^4 = o(x)$ даёт $\\frac{x^4}{x^3} = x \\to 0$.",
          why: "Чтобы снять тупик, нужно разложить $\\sin x$ точнее — до степени $x^3$, согласованной со знаменателем!"
        }
      ],
      traps: [
        {
          title: "Писать $o(x) - o(x) = 0$",
          detail: "Два разных $o(x)$ — это две РАЗНЫЕ функции $\\alpha(x)x$ и $\\beta(x)x$ (например, $x^2$ и $x^3$). Их разность равна $(\\alpha(x) - \\beta(x))x = o(x)$, а вовсе не $0$!"
        },
        {
          title: "Путать $-o(x^m)$ с чем-то новым",
          detail: "Минус перед $o(x^m)$ можно спокойно заменить на плюс: $-o(x^m) = (-\\alpha(x))x^m = o(x^m)$, потому что если $\\alpha(x) \\to 0$, то и $-\\alpha(x) \\to 0$."
        }
      ],
      selfCheck: {
        question: "Если $f(x) = P(x) + o(x^m)$ при $x \\to 0$, чему равен предел $\\lim_{x \\to 0} \\frac{f(x) - P(x)}{x^m}$?",
        answer: "Нулю! По определению $o(x^m) = \\alpha(x) \\cdot x^m$ с $\\alpha(x) \\to 0$, поэтому $\\frac{f(x) - P(x)}{x^m} = \\alpha(x) \\to 0$."
      }
    },
    {
      id: "mathan-11-c2",
      kind: "algorithm",
      title: "Пять базовых асимптотических формул при $x \\to 0$ и правило согласования порядка $o(x^m)$",
      prereqs: [
        { text: "Представление $f(x) = g(x) + o(g(x))$ и смысл $o(x^m)$ при $x \\to 0$.", termId: "asymptotic-formula" },
        { text: "Факториал $n! = 1 \\cdot 2 \\cdots n$ (при этом $0! = 1$, $3! = 6$, $5! = 120$).", termId: "little-o" }
      ],
      intuition:
        "Асимптотическая формула — это способ приблизить сложную функцию ($\\sin x$, $\\cos x$, $\\ln(1+x)$, $e^x$, $(1+x)^\\alpha$) рядом с нулём обычным многочленом $P(x)$ с точностью до $o(x^m)$. Чем выше степень $m$, тем плотнее многочлен «прилипает» к графику функции около $0$: например, у нечётного синуса чётные степени зануляются, поэтому при $x \\to 0$ сразу верна цепочка $\\sin x = x + o(x^2) = x - \\frac{x^3}{6} + o(x^4)$. Главное правило при решении пределов: **порядок $o(x^m)$ в числителе обязан быть согласован со степенью $x^m$ в знаменателе**, чтобы после почленного деления остаток $\\frac{o(x^m)}{x^m}$ обратился в $0$.",
      visual: {
        type: "svg",
        caption: "Как многочлены $x$ (1-й порядок) и $x - \\frac{x^3}{6}$ (3-й порядок) приближают $\\sin x$ вблизи $x = 0$",
        content: `<svg viewBox="0 0 540 215" width="540" height="215" role="img" aria-label="Сравнение графиков sin x, x и x - x^3/6 вблизи нуля">
  <rect x="8" y="8" width="524" height="199" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Координатная плоскость (левая часть) -->
  <line x1="32" y1="112" x2="314" y2="112" stroke="#475569" stroke-width="1.3"/>
  <line x1="173" y1="24" x2="173" y2="192" stroke="#475569" stroke-width="1.3"/>
  <text x="318" y="116" fill="#9CA3AF" font-size="11">x</text>
  <text x="180" y="32" fill="#9CA3AF" font-size="11">y</text>

  <!-- Прямая y = x -->
  <line x1="88" y1="192" x2="258" y2="32" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="5 3"/>
  <!-- Кубическая y = x - x^3/6 (почти сливается с sin x возле 0) -->
  <path d="M52,188 Q118,162 173,112 T294,36" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="6 3"/>
  <!-- Сам sin x -->
  <path d="M44,162 Q108,168 173,112 T302,62" fill="none" stroke="#34D399" stroke-width="2.5"/>
  <circle cx="173" cy="112" r="4" fill="#E5E7EB"/>

  <!-- Легенда справа -->
  <rect x="332" y="24" width="186" height="168" rx="8" fill="#161b26" stroke="#262e40"/>
  <text x="425" y="46" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">Точность у x = 0</text>
  <line x1="346" y1="68" x2="374" y2="68" stroke="#34D399" stroke-width="2.5"/>
  <text x="382" y="72" fill="#6EE7B7" font-size="11">y = sin x</text>
  <line x1="346" y1="96" x2="374" y2="96" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="382" y="100" fill="#93C5FD" font-size="11">x + o(x)</text>
  <line x1="346" y1="124" x2="374" y2="124" stroke="#F59E0B" stroke-width="2" stroke-dasharray="5 2"/>
  <text x="382" y="128" fill="#FCD34D" font-size="11">x − x³/6 + o(x³)</text>
  <line x1="344" y1="144" x2="506" y2="144" stroke="#262e40"/>
  <text x="425" y="164" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Если в знаменателе xᵐ,</text>
  <text x="425" y="180" fill="#E5E7EB" font-size="10.5" font-weight="600" text-anchor="middle">раскладывай до o(xᵐ)!</text>
</svg>`
      },
      formal:
        "**Пять базовых асимптотических формул при $x \\to 0$** *(строгое доказательство будет в разделе «Дифференциальное исчисление» — формула Тейлора)*:\n" +
        "1. **Синус** ($n = 1, 2, 3, \\dots$): $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\frac{x^7}{7!} + \\dots + \\frac{(-1)^{n+1}}{(2n-1)!}x^{2n-1} + o(x^{2n-1})$\n" +
        "2. **Косинус** ($n = 0, 1, 2, \\dots$): $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\frac{x^6}{6!} + \\dots + \\frac{(-1)^n}{(2n)!}x^{2n} + o(x^{2n})$\n" +
        "3. **Логарифм** ($n = 1, 2, 3, \\dots$): $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\dots + \\frac{(-1)^{n+1}}{n}x^n + o(x^n)$\n" +
        "4. **Экспонента** *(сверено с п. 4.11 официального PDF; в рукописи на стр. 7 не дописано, $n = 0, 1, 2, \\dots$)*: $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots + \\frac{x^n}{n!} + o(x^n)$\n" +
        "5. **Степенная** *(сверено с п. 4.11 официального PDF; в рукописи на стр. 7 не дописано, $\\alpha \\in \\mathbb{R},\\; n = 1, 2, \\dots$)*: $(1 + x)^\\alpha = 1 + \\alpha x + \\frac{\\alpha(\\alpha - 1)}{2!}x^2 + \\dots + \\frac{\\alpha(\\alpha - 1)\\cdots(\\alpha - n + 1)}{n!}x^n + o(x^n)$\n\n" +
        "**Замечание 2:** если $f(x) = P(x) + o(x^m)$ при $x \\to 0$, то $\\lim_{x \\to 0}\\frac{f(x) - P(x)}{x^m} = \\lim_{x \\to 0}\\alpha(x) = 0$.",
      symbolLegend: [
        { symbol: "$P(x)$", meaning: "многочлен (главная асимптотическая часть формулы до степени $m$)" },
        { symbol: "$o(x^m)$", meaning: "остаток вида $\\alpha(x) \\cdot x^m$, где $\\alpha(x) \\to 0$ при $x \\to 0$" },
        { symbol: "$\\frac{(-1)^{n+1}}{(2n-1)!}$", meaning: "чередование знаков $+, -, +, -$ и нечётные факториалы в знаменателях для $\\sin x$" }
      ],
      workedExample: {
        title: "Полный разбор примера с лекции: $L_1 = \\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$",
        problem:
          "Вычислить $L_1 = \\lim_{x \\to 0} \\frac{x - \\sin x}{x^3}$. *(Примечание: в рукописи на стр. 8 в первой строке стояла описка $x^2$ в знаменателе, но со второго равенства и на стр. 7 везде $x^3$.)*",
        answer: "$L_1 = \\frac{1}{3!} = \\frac{1}{6}$."
      },
      steps: [
        {
          action: "Смотрим на степень знаменателя: там стоит $x^3$. По правилу согласования берём асимптотическую формулу для $\\sin x$ до $o(x^3)$ (то есть $n = 2$): $\\sin x = x - \\frac{x^3}{3!} + o(x^3)$.",
          why: "Если взять $n = 1$, получим $o(x)$, и дробь $\\frac{o(x)}{x^3}$ не согласована; при $n = 2$ остаток $o(x^3)$ делится на $x^3$ и уходит в $0$."
        },
        {
          action: "Подставляем в числитель и раскрываем скобки со всеми знаками: $x - \\left(x - \\frac{x^3}{3!} + o(x^3)\\right) = x - x + \\frac{x^3}{3!} - o(x^3)$.",
          why: "Члены $x - x = 0$ взаимно уничтожаются, а знак минус перед остатком поглощается: $-o(x^3) = (-\\alpha(x)) \\cdot x^3 = o(x^3)$."
        },
        {
          action: "Делим числитель на $x^3$ почленно: $\\frac{\\frac{x^3}{3!} + o(x^3)}{x^3} = \\frac{1}{3!} + \\frac{o(x^3)}{x^3}$.",
          why: "Используем правило почленного деления дроби $\\frac{A + B}{C} = \\frac{A}{C} + \\frac{B}{C}$."
        },
        {
          action: "Переходим к пределу при $x \\to 0$: $L_1 = \\lim_{x \\to 0}\\left(\\frac{1}{3!} + \\frac{o(x^3)}{x^3}\\right) = \\frac{1}{3!} + 0 = \\frac{1}{6}$.",
          why: "По определению $o$-малого $\\lim_{x \\to 0} \\frac{o(x^3)}{x^3} = 0$, а $3! = 1 \\cdot 2 \\cdot 3 = 6$."
        }
      ],
      traps: [
        {
          title: "Путать знаменатели в $\\ln(1+x)$ и в $\\sin x, \\cos x, e^x$",
          detail: "В разложении $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\dots$ стоят обычные числа $2, 3, 4$, БЕЗ факториалов! Факториалы $2!, 3!, 4!$ стоят в $\\sin x$, $\\cos x$, $e^x$ и $(1+x)^\\alpha$."
        },
        {
          title: "Забыть поменять знаки при вычитании разложения в скобках",
          detail: "В $x - \\sin x$ минус перед скобкой превращает $-\\frac{x^3}{3!}$ в $+\\frac{x^3}{3!}$, поэтому ответ $+\\frac{1}{6}$, а не $-\\frac{1}{6}$."
        }
      ],
      selfCheck: {
        question: "До какой степени нужно разложить $\\cos x$, чтобы вычислить $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$, и чему равен этот предел?",
        answer: "До $o(x^2)$: $\\cos x = 1 - \\frac{x^2}{2!} + o(x^2)$. Тогда $\\frac{1 - (1 - x^2/2 + o(x^2))}{x^2} = \\frac{1}{2} + \\frac{o(x^2)}{x^2} \\to \\frac{1}{2}$."
      }
    },
    {
      id: "mathan-11-c3",
      kind: "definition",
      title: "Непрерывность функции в точке $a \\in X$ на языке $\\varepsilon$–$\\delta$ и окрестностей",
      prereqs: [
        { text: "Определение предела функции по Коши ($\\varepsilon$–$\\delta$) и окрестность $B_\\delta(a)$.", termId: "limit-func" },
        { text: "Понятие образа множества $f(E)$ (Лекция 9).", termId: "neighborhood" }
      ],
      intuition:
        "Наглядный смысл непрерывности: в точке $a$ график не рвётся, не прыгает и не имеет «выколотой дырки» — малый сдвиг аргумента $x$ от $a$ вызывает сколь угодно малый сдвиг значения $f(x)$ от $f(a)$. Формально определение непрерывности почти копирует определение предела, но с двумя важнейшими отличиями: во-первых, функция ОБЯЗАНА быть определена в самой точке $a$ (роль $A$ играет именно $f(a)$); во-вторых, окрестность аргумента НЕ проколотая ($|x - a| < \\delta$, без $0 <$).",
      visual: {
        type: "svg",
        caption: "Сравнение из лекции: непрерывная функция (плавный ход через $(a, f(a))$) против разрывной (скачок / разрыв графика)",
        content: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Сравнение непрерывной и разрывной функции">
  <rect x="8" y="8" width="524" height="194" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: непрерывная -->
  <rect x="20" y="20" width="244" height="170" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="142" y="42" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">Непрерывная в точке a</text>
  <!-- Коридор -->
  <rect x="34" y="88" width="216" height="40" fill="rgba(52, 211, 153, 0.12)"/>
  <rect x="114" y="54" width="56" height="106" fill="rgba(96, 165, 250, 0.12)"/>
  <line x1="34" y1="160" x2="250" y2="160" stroke="#64748B" stroke-width="1.2"/>
  <line x1="48" y1="168" x2="48" y2="54" stroke="#64748B" stroke-width="1.2"/>
  <path d="M40,144 Q98,132 142,108 T244,68" fill="none" stroke="#34D399" stroke-width="2.4"/>
  <circle cx="142" cy="108" r="4.5" fill="#F59E0B"/>
  <text x="142" y="176" fill="#FCD34D" font-size="11" font-weight="600" text-anchor="middle">a (точка НЕ выколота)</text>

  <!-- Правая панель: разрывная -->
  <rect x="276" y="20" width="244" height="170" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3"/>
  <text x="398" y="42" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">Разрывная функция</text>
  <line x1="290" y1="160" x2="506" y2="160" stroke="#64748B" stroke-width="1.2"/>
  <line x1="304" y1="168" x2="304" y2="54" stroke="#64748B" stroke-width="1.2"/>
  <path d="M294,152 Q348,144 374,98" fill="none" stroke="#E5E7EB" stroke-width="2.2"/>
  <circle cx="374" cy="98" r="4.5" fill="#F59E0B"/>
  <path d="M380,66 Q418,54 440,76" fill="none" stroke="#E5E7EB" stroke-width="2.2"/>
  <circle cx="380" cy="66" r="4" fill="#161b26" stroke="#F87171" stroke-width="2"/>
  <path d="M446,130 L500,152" fill="none" stroke="#E5E7EB" stroke-width="2.2"/>
  <circle cx="446" cy="130" r="4" fill="#161b26" stroke="#F87171" stroke-width="2"/>
  <text x="398" y="176" fill="#FCA5A5" font-size="11" text-anchor="middle">Скачок: f(x) не попадает в B_ε(f(a))</text>
</svg>`
      },
      formal:
        "**Определение (непрерывность в точке).** Пусть $\\varnothing \\ne X \\subset \\mathbb{R}$. Функция $f: X \\to \\mathbb{R}$ называется **непрерывной в точке $a \\in X$**, если:\n" +
        "$$\\forall \\varepsilon > 0 \\quad \\exists \\delta = \\delta(a, \\varepsilon) > 0 \\quad \\forall x \\in X,\\; |x - a| < \\delta: \\quad |f(x) - f(a)| < \\varepsilon$$\n" +
        "**Эквивалентная запись через образы окрестностей:**\n" +
        "$$\\forall \\varepsilon > 0 \\quad \\exists \\delta > 0: \\quad f\\big(X \\cap B_\\delta(a)\\big) \\subset B_\\varepsilon\\big(f(a)\\big)$$",
      symbolLegend: [
        { symbol: "$\\delta = \\delta(a, \\varepsilon) > 0$", meaning: "радиус окрестности в общем случае зависит и от точности $\\varepsilon$, и от выбранной точки $a$" },
        { symbol: "$X \\cap B_\\delta(a)$", meaning: "все точки области определения $X$ на расстоянии меньше $\\delta$ от $a$ (включая саму точку $a$!)" },
        { symbol: "$B_\\varepsilon(f(a))$", meaning: "интервал $(f(a) - \\varepsilon,\\; f(a) + \\varepsilon)$ вокруг значения функции в точке $a$" }
      ],
      workedExample: {
        title: "Проверка непрерывности $f(x) = 3x - 1$ в точке $a = 2$ по $\\varepsilon$–$\\delta$",
        problem: "Доказать по определению, что функция $f(x) = 3x - 1$ непрерывна в точке $a = 2$, и найти явное $\\delta(\\varepsilon)$.",
        answer: "$\\delta(\\varepsilon) = \\frac{\\varepsilon}{3}$."
      },
      steps: [
        {
          action: "Фиксируем произвольное $\\varepsilon > 0$ и считаем отклонение $|f(x) - f(2)|$: так как $f(2) = 3 \\cdot 2 - 1 = 5$, имеем $|(3x - 1) - 5| = |3x - 6| = 3|x - 2|$.",
          why: "Вынесли общий множитель $3$ из-под модуля: $|3(x - 2)| = 3|x - 2|$."
        },
        {
          action: "Требуем $3|x - 2| < \\varepsilon \\iff |x - 2| < \\frac{\\varepsilon}{3}$. Полагаем $\\delta(2, \\varepsilon) = \\frac{\\varepsilon}{3} > 0$.",
          why: "Тогда для любого $x \\in \\mathbb{R}$ с $|x - 2| < \\delta$ (включая $x = 2$, где $|f(2)-f(2)| = 0 < \\varepsilon$) выполнено $|f(x) - f(2)| = 3|x - 2| < 3 \\cdot \\frac{\\varepsilon}{3} = \\varepsilon$."
        }
      ],
      traps: [
        {
          title: "Писать $0 < |x - a| < \\delta$ (Коши) или $x_n \\ne a$ (Гейне) в определении непрерывности",
          detail: "В определениях непрерывности по Коши и Гейне точку $a$ (или $x_0$) НЕ нужно выкалывать! При $x = a$ неравенство $|f(a) - f(a)| = 0 < \\varepsilon$ выполняется автоматически, а если выколоть $a$, сломается случай изолированной точки (см. следующую карточку)."
        },
        {
          title: "Говорить о непрерывности в точке $a \\notin X$",
          detail: "Непрерывность определяется ТОЛЬКО в точках $a \\in X$ (где функция определена). Например, про $f(x) = 1/x$ нельзя сказать «непрерывна в $0$», но она непрерывна на всей своей области определения $X = \\mathbb{R} \\setminus \\{0\\}$."
        }
      ],
      selfCheck: {
        question: "Назовите два главных отличия в записи определения непрерывности в точке $a$ от определения предела $\\lim_{x \\to a} f(x) = A$.",
        answer: "1) $a \\in X$ и вместо произвольного $A$ стоит именно $f(a)$; 2) условие на $x$ — не проколотое ($|x - a| < \\delta$ вместо $0 < |x - a| < \\delta$)."
      }
    },
    {
      id: "mathan-11-c4",
      kind: "theorem",
      title: "Изолированные и предельные точки $X$; предел по множеству и критерий $\\lim_{X \\ni x \\to a} f(x) = f(a)$",
      prereqs: [
        { text: "Определение предельной точки множества $X$ (Лекция 9) и непрерывности в точке $a \\in X$.", termId: "isolated-point" },
        { text: "Функция Дирихле $\\mathcal{D}(x)$ из Лекции 10.", termId: "limit-on-set" }
      ],
      intuition:
        "У любой точки $a \\in X$ есть ровно две судьбы. Либо вокруг неё есть «пустая зона» без других точек $X$ (тогда $a$ — **изолированная точка**), и любая функция в ней непрерывна автоматически — отсюда удивительный факт: **всякая последовательность $f: \\mathbb{N} \\to \\mathbb{R}$ непрерывна в каждой точке $n \\in \\mathbb{N}$!** Либо к $a$ можно подбираться по другим точкам $X$ ($a$ — **предельная точка**), и тогда непрерывность означает ровно то, что предел по множеству $X$ совпадает со значением $f(a)$ — то есть знак предела можно вносить внутрь функции.",
      visual: {
        type: "svg",
        caption: "Два случая для точки $a \\in X$: изолированная точка (непрерывность бесплатна!) и предельная точка (работает предел по множеству)",
        content: `<svg viewBox="0 0 540 195" width="540" height="195" role="img" aria-label="Сравнение изолированной и предельной точки множества X">
  <rect x="8" y="8" width="524" height="179" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: изолированная точка -->
  <rect x="20" y="20" width="244" height="155" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="142" y="42" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">1. Изолированная точка (X = ℕ)</text>
  <line x1="36" y1="92" x2="248" y2="92" stroke="#475569" stroke-width="1.3"/>
  <!-- Окрестность вокруг n=2 -->
  <rect x="116" y="76" width="52" height="32" rx="5" fill="rgba(52, 211, 153, 0.16)" stroke="#34D399" stroke-dasharray="3 2"/>
  <circle cx="72" cy="92" r="4" fill="#60A5FA"/>
  <circle cx="142" cy="92" r="5" fill="#F59E0B"/>
  <circle cx="212" cy="92" r="4" fill="#60A5FA"/>
  <text x="72" y="114" fill="#9CA3AF" font-size="10.5" text-anchor="middle">1</text>
  <text x="142" y="114" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">2 = a</text>
  <text x="212" y="114" fill="#9CA3AF" font-size="10.5" text-anchor="middle">3</text>
  <text x="142" y="140" fill="#E5E7EB" font-size="10.5" text-anchor="middle">X ∩ B_0.5(2) = {2} ⇒ f({2}) = {f(2)}</text>
  <text x="142" y="160" fill="#6EE7B7" font-size="10.5" font-weight="600" text-anchor="middle">Непрерывна автоматически!</text>

  <!-- Правая панель: предельная точка -->
  <rect x="276" y="20" width="244" height="155" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="398" y="42" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">2. Предельная точка (X ∩ Ḃ_δ ≠ ∅)</text>
  <line x1="292" y1="92" x2="504" y2="92" stroke="#475569" stroke-width="1.3"/>
  <line x1="316" y1="92" x2="480" y2="92" stroke="#F59E0B" stroke-width="4" opacity="0.5"/>
  <circle cx="398" cy="92" r="5" fill="#F59E0B"/>
  <text x="398" y="114" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">a</text>
  <text x="398" y="140" fill="#E5E7EB" font-size="10.5" text-anchor="middle">Непрерывна в a ⇔ lim_{X∋x→a} f(x) = f(a)</text>
  <text x="398" y="160" fill="#93C5FD" font-size="10.5" text-anchor="middle">Пример: lim_{ℚ∋x→a} D(x) = 1</text>
</svg>`
      },
      formal:
        "**Комментарий 1 (Изолированная точка):** точка $a \\in X$ не является предельной для $X$ $\\iff \\exists \\delta > 0:\\; X \\cap \\dot{B}_\\delta(a) = \\varnothing \\implies X \\cap B_\\delta(a) = \\{a\\}$. Тогда для любого $\\varepsilon > 0$ при этом $\\delta$: $f(X \\cap B_\\delta(a)) = f(\\{a\\}) = \\{f(a)\\} \\subset B_\\varepsilon(f(a))$.\n" +
        "**Следствие:** всякая последовательность $f: \\mathbb{N} \\to \\mathbb{R}$ непрерывна в каждой точке $n \\in \\mathbb{N}$.\n\n" +
        "**Комментарий 2 (Предельная точка и предел по множеству $X$):** если $a \\in X$ — предельная точка $X$ ($\\forall \\delta > 0:\\; X \\cap \\dot{B}_\\delta(a) \\ne \\varnothing$), то **предел по множеству $X$** определяется так:\n" +
        "$$\\lim_{X \\ni x \\to a} f(x) = A \\iff \\forall \\varepsilon > 0\\; \\exists \\delta = \\delta(a, \\varepsilon) > 0\\; \\forall x \\in X,\\; 0 < |x - a| < \\delta:\\; |f(x) - A| < \\varepsilon$$\n" +
        "**Критерий непрерывности в предельной точке:**\n" +
        "$$(f \\text{ непрерывна в } a \\in X) \\iff \\lim_{X \\ni x \\to a} f(x) = f(a) = f\\left(\\lim_{X \\ni x \\to a} x\\right)$$\n" +
        "**Замечание:** если $X = U(a)$, то $f$ непрерывна в $a \\iff \\lim_{x \\to a,\\; x \\ne a} f(x) = f(a)$.",
      symbolLegend: [
        { symbol: "$X \\ni x \\to a$", meaning: "аргумент $x$ стремится к $a$, оставаясь строго внутри множества $X$" },
        { symbol: "$f\\big(\\lim x\\big) = \\lim f(x)$", meaning: "главное практическое правило: знак предела можно вносить под знак непрерывной функции" }
      ],
      workedExample: {
        title: "Функция Дирихле $\\mathcal{D}(x)$ по множеству $\\mathbb{Q}$ и последовательность на $\\mathbb{N}$",
        problem:
          "1) Найти $\\lim_{\\mathbb{Q} \\ni x \\to a} \\mathcal{D}(x)$ для любого $a \\in \\mathbb{R}$.\n" +
          "2) Проверить непрерывность последовательности $f(n) = (-1)^n$ ($f: \\mathbb{N} \\to \\mathbb{R}$) в точке $a = 5$.",
        answer: "1) $1$ (в отличие от предела по $\\mathbb{R}$, которого нет!); 2) непрерывна при $\\delta = 0.5$."
      },
      steps: [
        {
          action: "Для функции Дирихле сужаем область рассмотрения на $X = \\mathbb{Q}$. Для любого $x \\in \\mathbb{Q}$ значение $\\mathcal{D}(x) = 1$ постоянно.",
          why: "Каждая точка $a \\in \\mathbb{R}$ является предельной для $\\mathbb{Q}$ (в любом интервале бесконечно много рациональных чисел), и на $\\mathbb{Q}$ имеем $|\\mathcal{D}(x) - 1| = 0 < \\varepsilon$, откуда $\\lim_{\\mathbb{Q} \\ni x \\to a} \\mathcal{D}(x) = 1$."
        },
        {
          action: "Для $f(n) = (-1)^n$ на $X = \\mathbb{N}$ в точке $a = 5$ выбираем $\\delta = 0.5$ (не зависит даже от $\\varepsilon$!).",
          why: "Пересечение $\\mathbb{N} \\cap B_{0.5}(5) = \\mathbb{N} \\cap (4.5,\\; 5.5) = \\{5\\}$ состоит из одной точки $5$. Значит, $f(\\{5\\}) = \\{-1\\} \\subset B_\\varepsilon(-1)$ для любого $\\varepsilon > 0$ — последовательность непрерывна в $n = 5$."
        }
      ],
      traps: [
        {
          title: "Думать, что последовательность $f: \\mathbb{N} \\to \\mathbb{R}$ «разрывна», потому что её график — отдельные точки",
          detail: "В определении непрерывности точки $x$ берутся ТОЛЬКО из области определения $X = \\mathbb{N}$. Между $4$ и $5$ нет точек из $\\mathbb{N}$, поэтому в радиусе $\\delta = 0.5$ вокруг $5$ лежит только сама пятёрка — определение выполнено идеально!"
        },
        {
          title: "Путать предел функции Дирихле по $\\mathbb{R}$ и по $\\mathbb{Q}$",
          detail: "По $\\mathbb{R}$ предела $\\lim_{x \\to a} \\mathcal{D}(x)$ не существует (Лекция 10), но сужение $\\mathcal{D}|_{\\mathbb{Q}}$ тождественно равно $1$, поэтому предел по множеству $\\mathbb{Q}$ существует и равен $1$."
        }
      ],
      selfCheck: {
        question: "Если $X = [0, 1] \\cup \\{2\\}$ и $f(x) = 0$ на $[0, 1]$, а $f(2) = 100$, непрерывна ли $f$ в точке $a = 2$?",
        answer: "Да! Точка $a = 2$ изолирована в $X$ (при $\\delta = 0.5$ имеем $X \\cap B_{0.5}(2) = \\{2\\}$), поэтому любая функция на $X$ непрерывна в точке $2$."
      }
    },
    {
      id: "mathan-11-c5",
      kind: "proof",
      title: "Класс $C(X)$ и доказательства непрерывности $c$, $x$, $x^2$, $\\sin x$ и $\\cos x$",
      prereqs: [
        { text: "Определение непрерывности в точке и критерий $\\lim_{x \\to a} f(x) = f(a)$.", termId: "continuous-func" },
        { text: "Глобальная оценка $|\\sin t| \\le |t|$ для всех $t \\in \\mathbb{R}$ (доказана в Лекции 9 при выводе первого замечательного предела).", termId: "first-remarkable" }
      ],
      intuition:
        "Все непрерывные на множестве $X$ функции собирают в единый класс $C(X)$ (от англ. *continuous*; в рукописи на стр. 9 была мелкая описка `continious`). Из двух простейших «кирпичиков» — константы $f(x) = c$ и $f(x) = x$ — через арифметические свойства мгновенно собирается непрерывность любых степеней $x^n$, одночленов, многочленов и рациональных функций $P(x)/Q(x)$ на их области определения! А для корректности деления в частном $f/g$ при $g(x_0) \\ne 0$ ключевую роль играет **лемма о сохранении знака** (подробное доказательство в Лекции 12): если $g(x_0) = d > 0$, берём $\\varepsilon = d/2$ (половину расстояния до оси $Ox$), и в целой $\\delta$-окрестности $g(x)$ зажата в коридоре $(d/2, 3d/2) > 0$, то есть гарантированно не равна нулю. Для $\\sin x$ и $\\cos x$ оценка $|\\sin x - \\sin a| \\le |x - a|$ даёт ещё более сильный факт: для ЛЮБОЙ точки $a \\in \\mathbb{R}$ подходит одно и то же $\\delta(\\varepsilon) = \\varepsilon$!",
      visual: {
        type: "svg",
        caption: "Ключевая оценка для синуса: $|\\sin x - \\sin a| \\le |x - a|$ даёт единый радиус $\\delta(\\varepsilon) = \\varepsilon$ во всех точках прямой",
        content: `<svg viewBox="0 0 540 175" width="540" height="175" role="img" aria-label="Схема оценки |sin x - sin a| ≤ |x - a|">
  <rect x="8" y="8" width="524" height="159" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Цепочка шагов -->
  <rect x="20" y="24" width="236" height="60" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="138" y="47" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">1. Разность синусов</text>
  <text x="138" y="69" fill="#E5E7EB" font-size="11" text-anchor="middle">|sin x − sin a| = 2|sin((x−a)/2)|·|cos((x+a)/2)|</text>

  <rect x="284" y="24" width="236" height="60" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.3"/>
  <text x="402" y="47" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">2. Две оценки сверху</text>
  <text x="402" y="69" fill="#E5E7EB" font-size="11" text-anchor="middle">|sin t| ≤ |t|   и   |cos(…)| ≤ 1</text>

  <text x="270" y="59" fill="#F59E0B" font-size="16" font-weight="700" text-anchor="middle">⇒</text>

  <rect x="64" y="102" width="412" height="48" rx="8" fill="#1c2231" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="270" y="122" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">|sin x − sin a| ≤ 2 · |(x − a)/2| · 1 = |x − a|</text>
  <text x="270" y="141" fill="#9CA3AF" font-size="11" text-anchor="middle">Берём δ(ε) = ε (не зависит от a!) ⇒ sin x ∈ C(ℝ),  lim_{x→a} sin x = sin a</text>
</svg>`
      },
      formal:
        "**Обозначение класса непрерывных функций:**\n" +
        "$$C(X) \\stackrel{\\text{def}}{=} \\{f: X \\to \\mathbb{R} \\mid f \\text{ непрерывна в } \\forall a \\in X\\}$$\n" +
        "**Базовые примеры функций из $C(\\mathbb{R})$:**\n" +
        "1. $f(x) = c = \\text{const} \\implies f \\in C(\\mathbb{R})$.\n" +
        "2. $f(x) = x \\implies f \\in C(\\mathbb{R})$, так как $\\lim_{x \\to a} x = a = f(a)$.\n" +
        "3. $f(x) = x^2 \\implies f \\in C(\\mathbb{R})$ (по арифметике пределов: $\\lim_{x \\to a} (x \\cdot x) = a \\cdot a = a^2$).\n" +
        "4. $f(x) = \\sin x \\implies \\sin x \\in C(\\mathbb{R})$, откуда **Следствие:** $\\lim_{x \\to a} \\sin x = \\sin a$ для всех $a \\in \\mathbb{R}$.\n" +
        "5. **Упражнение с лекции:** $f(x) = \\cos x \\implies \\cos x \\in C(\\mathbb{R})$, откуда $\\lim_{x \\to a} \\cos x = \\cos a$.",
      symbolLegend: [
        { symbol: "$C(X)$", meaning: "множество всех функций, непрерывных в каждой точке множества $X$ (от англ. *continuous*)" },
        { symbol: "$|\\sin t| \\le |t|$", meaning: "глобальное неравенство для всех $t \\in \\mathbb{R}$, доказанное в Теореме 2.1" }
      ],
      proofSteps: [
        {
          action: "**Доказательство $\\sin x \\in C(\\mathbb{R})$:** фиксируем произвольную точку $a \\in \\mathbb{R}$ и любое $x \\in \\mathbb{R}$. Применяем тригонометрическую формулу разности синусов:",
          why: "$|\\sin x - \\sin a| = \\left|2\\sin\\left(\\frac{x - a}{2}\\right)\\cos\\left(\\frac{x + a}{2}\\right)\\right| = 2\\left|\\sin\\left(\\frac{x - a}{2}\\right)\\right|\\cdot\\left|\\cos\\left(\\frac{x + a}{2}\\right)\\right|$."
        },
        {
          action: "Оцениваем оба множителя: $\\left|\\sin\\left(\\frac{x - a}{2}\\right)\\right| \\le \\left|\\frac{x - a}{2}\\right|$ (по неравенству $|\\sin t| \\le |t|$) и $\\left|\\cos\\left(\\frac{x + a}{2}\\right)\\right| \\le 1$.",
          why: "Перемножая оценки, получаем $|\\sin x - \\sin a| \\le 2 \\cdot \\left|\\frac{x - a}{2}\\right| \\cdot 1 = |x - a|$."
        },
        {
          action: "Для любого $\\varepsilon > 0$ полагаем $\\delta(\\varepsilon) = \\varepsilon > 0$. Если $|x - a| < \\delta$, то $|\\sin x - \\sin a| \\le |x - a| < \\delta = \\varepsilon$.",
          why: "Условие непрерывности выполнено в каждой точке $a \\in \\mathbb{R}$, значит $\\sin x \\in C(\\mathbb{R})$ и $\\lim_{x \\to a} \\sin x = \\sin a$."
        }
      ],
      workedExample: {
        title: "Разбор упражнения с лекции: доказать, что $f(x) = \\cos x \\in C(\\mathbb{R})$",
        problem: "Доказать по определению $\\varepsilon$–$\\delta$, что функция $f(x) = \\cos x$ непрерывна в каждой точке $a \\in \\mathbb{R}$.",
        answer: "$|\\cos x - \\cos a| \\le |x - a|$, поэтому снова достаточно положить $\\delta(\\varepsilon) = \\varepsilon$."
      },
      steps: [
        {
          action: "Фиксируем произвольные $a, x \\in \\mathbb{R}$ и применяем формулу разности косинусов: $\\cos x - \\cos a = -2\\sin\\left(\\frac{x - a}{2}\\right)\\sin\\left(\\frac{x + a}{2}\\right)$.",
          why: "Берём модуль от обеих частей (знак минус исчезает): $|\\cos x - \\cos a| = 2\\left|\\sin\\left(\\frac{x - a}{2}\\right)\\right|\\cdot\\left|\\sin\\left(\\frac{x + a}{2}\\right)\\right|$."
        },
        {
          action: "Первый синус оцениваем по $|\\sin t| \\le |t|$: $\\left|\\sin\\left(\\frac{x - a}{2}\\right)\\right| \\le \\left|\\frac{x - a}{2}\\right|$; второй синус оцениваем единицей: $\\left|\\sin\\left(\\frac{x + a}{2}\\right)\\right| \\le 1$.",
          why: "Получаем $|\\cos x - \\cos a| \\le 2 \\cdot \\left|\\frac{x - a}{2}\\right| \\cdot 1 = |x - a|$."
        },
        {
          action: "Для любого $\\varepsilon > 0$ берём $\\delta(\\varepsilon) = \\varepsilon > 0$. Тогда $|x - a| < \\delta \\implies |\\cos x - \\cos a| \\le |x - a| < \\varepsilon$.",
          why: "Значит, $\\cos x \\in C(\\mathbb{R})$ и $\\lim_{x \\to a} \\cos x = \\cos a$ для всех $a \\in \\mathbb{R}$."
        }
      ],
      traps: [
        {
          title: "Использовать в доказательстве $|\\sin x - \\sin a| \\le |x - a|$ теорему Лагранжа о производной",
          detail: "На момент Лекции 11 производные ещё не введены! Доказательство обязано опираться именно на разность синусов и неравенство $|\\sin t| \\le |t|$ из Лекции 9."
        },
        {
          title: "Забыть двойку в формуле $\\sin x - \\sin a = 2\\sin\\frac{x-a}{2}\\cos\\frac{x+a}{2}$",
          detail: "Без двойки оценка потеряет точность, а с двойкой коэффициент $2 \\cdot \\frac{1}{2} = 1$ сокращается идеально."
        },
        {
          title: "Забывать, зачем нужна лемма о сохранении знака при доказательстве непрерывности частного $f/g$",
          detail: "Условия $g(x_0) \\ne 0$ в одной точке мало: чтобы дробь $f(x)/g(x)$ вообще была определена вокруг $x_0$, нужно гарантировать $g(x) \\ne 0$ в целой $\\delta$-окрестности. Именно это и даёт лемма о сохранении знака с выбором $\\varepsilon = |g(x_0)|/2$."
        }
      ],
      selfCheck: {
        question: "Зависит ли $\\delta(\\varepsilon) = \\varepsilon$ в доказательстве непрерывности $\\sin x$ от выбора точки $a \\in \\mathbb{R}$?",
        answer: "Нет! Радиус $\\delta = \\varepsilon$ один и тот же для всех $a \\in \\mathbb{R}$ (позже в курсе это свойство назовут равномерной непрерывностью)."
      }
    },
    {
      id: "mathan-11-c6",
      kind: "proof",
      title: "Непрерывность $\\ln x$ и $\\log_a x$ на $(0, +\\infty)$: несимметричная окрестность $U_\\varepsilon(a)$",
      prereqs: [
        { text: "Определение непрерывности в точке $a \\in X$ и вписывание симметричной $B_\\delta(a)$ в несимметричную $U(a)$ (Лекция 9).", termId: "neighborhood" },
        { text: "Свойства логарифма ($\\ln x - \\ln a = \\ln\\frac{x}{a}$) и потенцирование ($e^u < e^v \\iff u < v$).", termId: "continuous-func" }
      ],
      intuition:
        "Доказательство непрерывности $\\ln x$ — одно из самых красивых в первом семестре (именно оно закрывает отметку `(!)` из Лекции 10!). Мы решаем неравенство $|\\ln x - \\ln a| < \\varepsilon$ напрямую через потенцирование и сразу получаем точную окрестность $U_\\varepsilon(a) = (a e^{-\\varepsilon},\\; a e^\\varepsilon)$. Она **несимметрична** относительно $a$ (левое плечо короче правого), поэтому чтобы получить симметричную $B_\\delta(a) = (a - \\delta,\\; a + \\delta) \\subset U_\\varepsilon(a)$, мы берём минимум из двух расстояний от $a$ до краёв.",
      visual: {
        type: "svg",
        caption: "Вписывание симметричной $B_\\delta(a)$ в несимметричную $U_\\varepsilon(a) = (a e^{-\\varepsilon},\\; a e^\\varepsilon)$ на числовой прямой",
        content: `<svg viewBox="0 0 540 180" width="540" height="180" role="img" aria-label="Числовая прямая с несимметричной окрестностью логарифма U_eps(a) и вписанной B_delta(a)">
  <rect x="8" y="8" width="524" height="164" rx="10" fill="#0d111a" stroke="#262e40"/>

  <text x="270" y="34" fill="#E5E7EB" font-size="12" font-weight="600" text-anchor="middle">Несимметричная окрестность U_ε(a) = (a·e⁻ᵉ, a·eᵉ) и вписанная B_δ(a)</text>

  <!-- Ось -->
  <line x1="34" y1="92" x2="504" y2="92" stroke="#475569" stroke-width="1.5"/>
  <polygon points="504,88 512,92 504,96" fill="#475569"/>

  <!-- Точка 0 -->
  <circle cx="56" cy="92" r="3.5" fill="#9CA3AF"/>
  <text x="56" y="114" fill="#9CA3AF" font-size="11" text-anchor="middle">0</text>

  <!-- Внешний интервал U_eps(a) = (a*e^-eps, a*e^eps) -->
  <line x1="126" y1="92" x2="452" y2="92" stroke="#60A5FA" stroke-width="4" opacity="0.45"/>
  <circle cx="126" cy="92" r="4.5" fill="#0d111a" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="452" cy="92" r="4.5" fill="#0d111a" stroke="#60A5FA" stroke-width="2"/>

  <!-- Вписанный симметричный интервал B_delta(a) = (a-delta, a+delta) -->
  <line x1="142" y1="92" x2="318" y2="92" stroke="#34D399" stroke-width="4.5"/>
  <circle cx="142" cy="92" r="4" fill="#0d111a" stroke="#34D399" stroke-width="2"/>
  <circle cx="318" cy="92" r="4" fill="#0d111a" stroke="#34D399" stroke-width="2"/>

  <!-- Центр a -->
  <circle cx="230" cy="92" r="5" fill="#F59E0B"/>

  <!-- Подписи -->
  <text x="112" y="74" fill="#93C5FD" font-size="11" text-anchor="middle">a·e⁻ᵉ</text>
  <text x="152" y="114" fill="#6EE7B7" font-size="10.5" text-anchor="middle">a − δ</text>
  <text x="230" y="74" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">a</text>
  <text x="318" y="114" fill="#6EE7B7" font-size="10.5" text-anchor="middle">a + δ</text>
  <text x="452" y="74" fill="#93C5FD" font-size="11" text-anchor="middle">a·eᵉ</text>

  <!-- Нижняя формула -->
  <text x="270" y="150" fill="#6EE7B7" font-size="11.5" font-weight="600" text-anchor="middle">0 &lt; δ ≤ min{ a(1 − e⁻ᵉ),  a(eᵉ − 1) }   ⇒   B_δ(a) ⊂ U_ε(a)</text>
</svg>`
      },
      formal:
        "**Утверждение 5:** функция $f(x) = \\ln x$ принадлежит классу $C((0, +\\infty)) = C(0, +\\infty)$.\n" +
        "**Явная формула для $\\delta(a, \\varepsilon)$** (для любого $a > 0$ и $\\varepsilon > 0$):\n" +
        "$$0 < \\delta \\le \\min\\big\\{a(1 - e^{-\\varepsilon}),\\; a(e^\\varepsilon - 1)\\big\\}$$\n" +
        "- **Следствие 1:** $\\lim_{x \\to a} \\ln x = \\ln a$ для любого $a > 0$ *(закрывает отметку `(!)` из доказательств Лекции 10)*.\n" +
        "- **Следствие 2:** при $0 < a \\ne 1$ функция $f(x) = \\log_a x = \\frac{\\ln x}{\\ln a}$ также принадлежит $C(0, +\\infty)$ (произведение непрерывной функции на константу $\\frac{1}{\\ln a}$).",
      symbolLegend: [
        { symbol: "$U_\\varepsilon(a) = (a e^{-\\varepsilon},\\; a e^\\varepsilon)$", meaning: "точная несимметричная окрестность точки $a$, в которой $|\\ln x - \\ln a| < \\varepsilon$" },
        { symbol: "$\\log_a x = \\frac{\\ln x}{\\ln a}$", meaning: "формула перехода к натуральному логарифму для любого основания $0 < a \\ne 1$" }
      ],
      proofSteps: [
        {
          action: "Фиксируем произвольные $a > 0$ и $\\varepsilon > 0$. Раскрываем модуль и объединяем разность логарифмов: $|\\ln x - \\ln a| < \\varepsilon \\iff -\\varepsilon < \\ln x - \\ln a < \\varepsilon \\iff -\\varepsilon < \\ln\\frac{x}{a} < \\varepsilon$.",
          why: "При $x > 0$ и $a > 0$ работает свойство логарифма частного $\\ln x - \\ln a = \\ln\\frac{x}{a}$."
        },
        {
          action: "Потенцируем все три части (возводим $e$ в соответствующие степени): $e^{-\\varepsilon} < \\frac{x}{a} < e^\\varepsilon$. Умножаем на $a > 0$: $a e^{-\\varepsilon} < x < a e^\\varepsilon$.",
          why: "Экспонента $e^t$ строго возрастает, поэтому знаки строгих неравенств сохраняются. Получаем несимметричную окрестность $U_\\varepsilon(a) = (a e^{-\\varepsilon},\\; a e^\\varepsilon)$, причём $0 < a e^{-\\varepsilon} < a < a e^\\varepsilon$."
        },
        {
          action: "Вписываем симметричную окрестность $(a - \\delta,\\; a + \\delta) \\subset (a e^{-\\varepsilon},\\; a e^\\varepsilon)$: требуем одновременно $a e^{-\\varepsilon} \\le a - \\delta$ и $a + \\delta \\le a e^\\varepsilon$.",
          why: "*(Поправка к рукописи на стр. 10: в левом неравенстве в тетради был пропущен минус в показателе — написано $a e^\\varepsilon \\le a - \\delta$, но правильно $a e^{-\\varepsilon} \\le a - \\delta$!)* Решаем оба неравенства относительно $\\delta$: $\\delta \\le a - a e^{-\\varepsilon} = a(1 - e^{-\\varepsilon})$ и $\\delta \\le a e^\\varepsilon - a = a(e^\\varepsilon - 1)$."
        },
        {
          action: "Выбираем $0 < \\delta \\le \\min\\{a(1 - e^{-\\varepsilon}),\\; a(e^\\varepsilon - 1)\\}$. Тогда $\\forall x \\in (a - \\delta, a + \\delta) \\implies x \\in U_\\varepsilon(a) \\implies |\\ln x - \\ln a| < \\varepsilon$.",
          why: "Условие непрерывности доказано для любой точки $a > 0$, значит $\\ln x \\in C(0, +\\infty)$ и $\\lim_{x \\to a} \\ln x = \\ln a$."
        }
      ],
      workedExample: {
        title: "Числовой подбор $\\delta$ для $\\ln x$ в точке $a = 2$ при $\\varepsilon = \\ln 2$",
        problem: "Найти $U_\\varepsilon(2)$ и наибольшее $\\delta$, при котором $(2 - \\delta,\\; 2 + \\delta) \\subset U_\\varepsilon(2)$ для $f(x) = \\ln x$ при $a = 2$ и $\\varepsilon = \\ln 2$.",
        answer: "$U_{\\ln 2}(2) = (1,\\; 4)$, наибольшее $\\delta = \\min\\{1,\\; 2\\} = 1$."
      },
      steps: [
        {
          action: "Считаем $e^\\varepsilon$ и $e^{-\\varepsilon}$ при $\\varepsilon = \\ln 2$: $e^{\\ln 2} = 2$ и $e^{-\\ln 2} = \\frac{1}{2}$.",
          why: "По основному логарифмическому тождеству $e^{\\ln b} = b$."
        },
        {
          action: "Находим концы несимметричной окрестности $U_{\\ln 2}(2)$: левый край $a e^{-\\varepsilon} = 2 \\cdot \\frac{1}{2} = 1$, правый край $a e^\\varepsilon = 2 \\cdot 2 = 4$. Получаем $U_{\\ln 2}(2) = (1,\\; 4)$.",
          why: "Проверка на краях: $\\ln 1 = 0 = \\ln 2 - \\ln 2$, $\\ln 4 = 2\\ln 2 = \\ln 2 + \\ln 2$."
        },
        {
          action: "Считаем два плеча от $a = 2$: левое $a(1 - e^{-\\varepsilon}) = 2 - 1 = 1$, правое $a(e^\\varepsilon - 1) = 4 - 2 = 2$. Берём минимум: $\\delta = \\min\\{1,\\; 2\\} = 1$.",
          why: "Симметричная окрестность $B_1(2) = (1,\\; 3)$ целиком лежит в $(1,\\; 4)$. Если бы мы взяли правое плечо $\\delta = 2$, левый край попал бы в $0$, где $\\ln x$ вообще не определён!"
        }
      ],
      traps: [
        {
          title: "Забыть, что $\\delta(a, \\varepsilon)$ для $\\ln x$ зависит от точки $a$",
          detail: "В отличие от $\\sin x$ (где $\\delta = \\varepsilon$ едино для всех $a$), у $\\ln x$ при приближении $a \\to 0+0$ график становится почти вертикальным, и радиус $\\delta = a(1 - e^{-\\varepsilon})$ сжимается к $0$."
        },
        {
          title: "Взять в качестве $\\delta$ максимум вместо минимума двух плеч",
          detail: "Левое плечо $a(1 - e^{-\\varepsilon})$ всегда строго меньше правого $a(e^\\varepsilon - 1)$ (так как $e^\\varepsilon + e^{-\\varepsilon} > 2$ при $\\varepsilon > 0$). Если взять максимум, симметричный интервал вылезет за левую границу $a e^{-\\varepsilon}$."
        }
      ],
      selfCheck: {
        question: "Почему из непрерывности $\\ln x$ на $(0, +\\infty)$ сразу следует непрерывность $\\log_{10} x$ на $(0, +\\infty)$?",
        answer: "По формуле замены основания $\\log_{10} x = \\frac{1}{\\ln 10} \\cdot \\ln x$. Константа $\\frac{1}{\\ln 10}$ ненулевая и выносится за знак предела: $\\lim_{x \\to a} \\log_{10} x = \\frac{1}{\\ln 10} \\lim_{x \\to a} \\ln x = \\frac{\\ln a}{\\ln 10} = \\log_{10} a$."
      }
    }
  ]
});
