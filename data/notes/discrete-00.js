window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "discrete-00",
  subjectId: "discrete",
  category: "lecture",
  number: 0,
  title: "Модуль 0. Алгебра множеств, уравнения с множествами и бинарные отношения",
  summary:
    "Базовые понятия теории множеств (включение, пустое множество, булеан и доказательство $|2^A| = 2^n$, декартово произведение), операции и законы алгебры множеств (де Морган, симметрическая разность $\\otimes$), семинарский алгоритм решения уравнений с множествами (система пустоты, вилка $C_{\\text{низ}} \\subseteq X \\subseteq C_{\\text{верх}}$, условие разрешимости), бинарные отношения (4 свойства, матрица и орграф, $R^{-1}$), эквивалентность и разбиение на классы, частичный/линейный порядок, диаграмма Хассе и особые элементы (min/max vs наименьший/наибольший).",
  tags: [
    "множества",
    "булеан",
    "симметрическая разность",
    "законы де Моргана",
    "уравнения с множествами",
    "бинарные отношения",
    "эквивалентность",
    "отношение порядка",
    "диаграмма Хассе",
    "изолированный элемент"
  ],
  sources: [
    "friend-notes/discrete-01.js.download",
    "дискретка/ШПАРГАЛКА_И_ПРОМПТ_ДЛЯ_GEMINI_КР1.md",
    "дискретка/учебники/Задачник 1 часть (2019).pdf"
  ],
  cards: [
    {
      id: "discrete-00-c1",
      kind: "definition",
      title: "Множество, включение, пустое множество, булеан $2^A$ и декартово произведение",
      prereqs: [
        { text: "Логическая импликация $P \\Rightarrow Q$ истинна всегда, кроме случая «истина $\\Rightarrow$ ложь»; при ложной посылке $P$ импликация истинна." },
        { text: "Метод математической индукции: база индукции (здесь $n = 0$), предположение для $n - 1$ и индукционный переход к $n$." }
      ],
      intuition:
        "Множество — это неупорядоченный набор различных объектов, собранных в единый объект: порядок перечисления и повторы записи ничего не меняют, так что $\\{a, b\\} = \\{b, a\\} = \\{a, a, b\\}$. Принципиальная граница проходит между принадлежностью ($\\in$, элемент лежит внутри коробки) и включением ($\\subseteq$, каждый элемент первой коробки лежит во второй). Булеан $2^A$ поднимает уровень абстракции на ступень вверх: его элементами становятся уже целые подмножества множества $A$, и для каждого из $n$ элементов есть независимый выбор «брать или не брать», что даёт ровно $2^n$ подмножеств. Декартово произведение $A \\times B$ фиксирует порядок элементов в парах $(x, y)$, подготавливая почву для бинарных отношений и графиков функций.",
      visual: {
        type: "svg",
        caption: "Слева: различие «элемент» ($\\in$) и «подмножество» ($\\subseteq$) для вложенного множества $A = \\{1, \\{2, 3\\}\\}$. Справа: дерево выбора булеана $2^{\\{a, b\\}}$ ($2^2 = 4$ подмножества)",
        content: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Различие принадлежности и включения, а также дерево построения булеана">
  <!-- Левая панель: ∈ vs ⊆ -->
  <rect x="6" y="8" width="256" height="194" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="134" y="28" fill="#60A5FA" font-size="11.5" font-weight="700" text-anchor="middle">Элемент (∈) vs Подмножество (⊆)</text>
  <text x="134" y="45" fill="#9CA3AF" font-size="10.5" text-anchor="middle">A = { 1, {2, 3} },  |A| = 2</text>

  <!-- Внешняя коробка A -->
  <rect x="22" y="56" width="224" height="66" rx="8" fill="#0d111a" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="32" y="72" fill="#93C5FD" font-size="10.5" font-weight="700">A</text>
  <!-- Элемент 1 -->
  <rect x="44" y="74" width="52" height="34" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
  <text x="70" y="95" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">1</text>
  <!-- Элемент {2,3} -->
  <rect x="114" y="70" width="118" height="42" rx="6" fill="#1c2231" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="173" y="87" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">единый элемент</text>
  <text x="173" y="103" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">{ 2, 3 }</text>

  <!-- Выводы -->
  <rect x="20" y="132" width="108" height="58" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(52, 211, 153, 0.4)" stroke-width="1.1"/>
  <text x="74" y="149" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">Верно</text>
  <text x="74" y="166" fill="#E5E7EB" font-size="10.5" text-anchor="middle">{2, 3} ∈ A</text>
  <text x="74" y="181" fill="#E5E7EB" font-size="10.5" text-anchor="middle">{1} ⊆ A</text>

  <rect x="138" y="132" width="110" height="58" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.1"/>
  <text x="193" y="149" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">Ложно</text>
  <text x="193" y="166" fill="#E5E7EB" font-size="10.5" text-anchor="middle">2 ∈ A</text>
  <text x="193" y="181" fill="#E5E7EB" font-size="10.5" text-anchor="middle">{2, 3} ⊆ A</text>

  <!-- Правая панель: Дерево булеана -->
  <rect x="272" y="8" width="262" height="194" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="403" y="28" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="middle">Булеан 2<tspan dy="-4" font-size="8.5">{a, b}</tspan><tspan dy="4">: 2 выбора на элемент</tspan></text>

  <!-- Корень -->
  <rect x="371" y="38" width="64" height="24" rx="6" fill="#1c2231" stroke="#475569" stroke-width="1.2"/>
  <text x="403" y="54" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">Старт</text>

  <!-- Ветви 1 уровня (a) -->
  <line x1="388" y1="62" x2="342" y2="92" stroke="#F87171" stroke-width="1.5"/>
  <line x1="418" y1="62" x2="464" y2="92" stroke="#34D399" stroke-width="1.5"/>
  <text x="352" y="75" fill="#FCA5A5" font-size="10" text-anchor="end">без a</text>
  <text x="454" y="75" fill="#6EE7B7" font-size="10" text-anchor="start">с a</text>

  <rect x="314" y="92" width="56" height="24" rx="5" fill="#1c2231" stroke="#4b5873" stroke-width="1.2"/>
  <text x="342" y="108" fill="#E5E7EB" font-size="10.5" text-anchor="middle">∅</text>
  <rect x="436" y="92" width="56" height="24" rx="5" fill="#1c2231" stroke="#4b5873" stroke-width="1.2"/>
  <text x="464" y="108" fill="#E5E7EB" font-size="10.5" text-anchor="middle">{a}</text>

  <!-- Ветви 2 уровня (b) -->
  <line x1="330" y1="116" x2="306" y2="148" stroke="#F87171" stroke-width="1.4"/>
  <line x1="354" y1="116" x2="372" y2="148" stroke="#34D399" stroke-width="1.4"/>
  <line x1="452" y1="116" x2="434" y2="148" stroke="#F87171" stroke-width="1.4"/>
  <line x1="476" y1="116" x2="498" y2="148" stroke="#34D399" stroke-width="1.4"/>

  <text x="309" y="135" fill="#FCA5A5" font-size="9.5" text-anchor="end">-b</text>
  <text x="370" y="135" fill="#6EE7B7" font-size="9.5" text-anchor="start">+b</text>
  <text x="436" y="135" fill="#FCA5A5" font-size="9.5" text-anchor="end">-b</text>
  <text x="494" y="135" fill="#6EE7B7" font-size="9.5" text-anchor="start">+b</text>

  <!-- Листья булеана -->
  <rect x="282" y="148" width="48" height="26" rx="5" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="306" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">∅</text>

  <rect x="346" y="148" width="50" height="26" rx="5" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="371" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">{b}</text>

  <rect x="410" y="148" width="48" height="26" rx="5" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="434" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">{a}</text>

  <rect x="468" y="148" width="56" height="26" rx="5" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.2"/>
  <text x="496" y="165" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">{a, b}</text>

  <text x="403" y="192" fill="#9CA3AF" font-size="10" text-anchor="middle">|2<tspan dy="-3" font-size="7.5">A</tspan><tspan dy="3">| = 2</tspan><tspan dy="-3" font-size="7.5">n-1</tspan><tspan dy="3"> + 2</tspan><tspan dy="-3" font-size="7.5">n-1</tspan><tspan dy="3"> = 2</tspan><tspan dy="-3" font-size="7.5">n</tspan><tspan dy="3"> (здесь 2</tspan><tspan dy="-3" font-size="7.5">2</tspan><tspan dy="3"> = 4)</tspan></text>
</svg>`
      },
      formal:
        "1. **Множество и мощность:** понятие множества исходное; $x \\in A$ — элемент $x$ принадлежит $A$, $x \\notin A$ — не принадлежит. Мощность конечного множества $|A|$ — число его различных элементов.\n" +
        "2. **Включение (подмножество) и равенство:**\n" +
        "$$A \\subseteq B \\iff \\forall x \\in A\\ (x \\in B), \\qquad A = B \\iff (A \\subseteq B) \\land (B \\subseteq A)$$\n" +
        "**Свойства включения:** рефлексивность ($A \\subseteq A$), антисимметричность ($A \\subseteq B \\land B \\subseteq A \\Rightarrow A = B$), транзитивность ($A \\subseteq B \\land B \\subseteq C \\Rightarrow A \\subseteq C$).\n" +
        "3. **Пустое множество $\\emptyset$:** не содержит элементов ($|\\emptyset| = 0$) и является подмножеством любого множества: $\\forall A\\ (\\emptyset \\subseteq A)$.\n" +
        "4. **Булеан (множество всех подмножеств):**\n" +
        "$$2^A = \\mathcal{P}(A) = \\{X : X \\subseteq A\\}$$\n" +
        "**Теорема о мощности булеана:** если $A$ — конечное множество и $|A| = n$, то $|2^A| = 2^n$.\n" +
        "5. **Прямое (декартово) произведение:** множество всех упорядоченных пар\n" +
        "$$A \\times B = \\{(x, y) : x \\in A,\\ y \\in B\\}, \\qquad |A \\times B| = |A| \\cdot |B|, \\qquad A^2 = A \\times A$$",
      symbolLegend: [
        { symbol: "$x \\in A,\\; x \\notin A$", meaning: "принадлежность / непринадлежность элемента $x$ множеству $A$" },
        { symbol: "$A \\subseteq B$", meaning: "включение: каждый элемент $A$ является элементом $B$" },
        { symbol: "$|A|$", meaning: "мощность (количество различных элементов) конечного множества $A$" },
        { symbol: "$\\emptyset$", meaning: "пустое множество ($|\\emptyset| = 0$)" },
        { symbol: "$2^A = \\mathcal{P}(A)$", meaning: "булеан — множество всех подмножеств множества $A$" },
        { symbol: "$A \\times B$", meaning: "декартово произведение — множество всех упорядоченных пар $(x, y)$" }
      ],
      proofSteps: [
        {
          action: "Доказательство $\\emptyset \\subseteq A$: по определению включения нужно проверить импликацию $\\forall x\\ (x \\in \\emptyset \\Rightarrow x \\in A)$.",
          why: "Так как у пустого множества нет элементов, посылка $x \\in \\emptyset$ ложна для любого $x$. Импликация с ложной посылкой всегда истинна, следовательно $\\emptyset \\subseteq A$."
        },
        {
          action: "Теорема $|2^A| = 2^n$ (индукция по $n = |A|$). **База индукции ($n = 0$):** если $|A| = 0$, то $A = \\emptyset$. Его единственное подмножество — само $\\emptyset$, значит $2^{\\emptyset} = \\{\\emptyset\\}$ и $|2^{\\emptyset}| = 1 = 2^0$.",
          why: "Важно начинать базу именно с $n = 0$ (как в лекции), чтобы формула охватывала пустое множество без оговорок."
        },
        {
          action: "**Предположение индукции:** пусть для любого множества мощности $n - 1$ (где $n \\ge 1$) число всех его подмножеств равно $2^{n-1}$.",
          why: "Это рабочая гипотеза, на которую мы обопрёмся, удалив из $A$ один фиксированный элемент."
        },
        {
          action: "**Шаг индукции:** пусть $|A| = n \\ge 1$. Выберем произвольный элемент $x \\in A$ и образуем множество $B = A \\setminus \\{x\\}$. Тогда $|B| = n - 1$.",
          why: "Поскольку $n \\ge 1$, в $A$ гарантированно есть хотя бы один элемент $x$; после его удаления остаётся ровно $n - 1$ элемент."
        },
        {
          action: "Разобьём всё множество подмножеств $2^A$ на два непересекающихся класса: класс $K_1$ — подмножества $A$, **не содержащие** $x$; класс $K_2$ — подмножества $A$, **содержащие** $x$.",
          why: "Любое подмножество $X \\subseteq A$ либо содержит $x$, либо нет; третьего не дано, и одновременно оба случая невозможны."
        },
        {
          action: "Считаем $|K_1|$ и $|K_2|$: класс $K_1$ совпадает с $2^B$, поэтому по предположению индукции $|K_1| = 2^{n-1}$. Каждое подмножество из $K_2$ однозначно записывается в виде $Y \\cup \\{x\\}$ для единственного $Y \\subseteq B$ (обратно $Y$ восстанавливается как $X \\setminus \\{x\\}$), значит $|K_2| = |2^B| = 2^{n-1}$.",
          why: "Между $K_2$ и $2^B$ установлена биекция: добавление $x$ и удаление $x$ — взаимно обратные операции, так как $x \\notin B$."
        },
        {
          action: "Суммируем размеры непересекающихся классов: $|2^A| = |K_1| + |K_2| = 2^{n-1} + 2^{n-1} = 2 \\cdot 2^{n-1} = 2^n$.",
          why: "По правилу суммы для непересекающихся множеств и свойству степеней $2^1 \\cdot 2^{n-1} = 2^{1 + n - 1} = 2^n$. Индукционный шаг завершён."
        }
      ],
      workedExample: {
        title: "Подсчёт мощности вложенных множеств и булеана (Задачник, № 1.1–1.2, 1.18)",
        problem:
          "1) Найдите мощности множеств $M_1 = \\{\\emptyset, \\{\\emptyset\\}\\}$ и $M_2 = 2^{M_1}$.\n" +
          "2) Для $A = \\{1, 2, 3\\}$, $B = \\{a, b\\}$, $C = \\{2, 3\\}$, $D = \\{b, c\\}$ найдите $|(A \\times B) \\setminus (C \\times D)|$.",
        answer: "1) $|M_1| = 2$, $|M_2| = 4$. 2) $|(A \\times B) \\setminus (C \\times D)| = 4$."
      },
      steps: [
        {
          action: "Перечислим непосредственные элементы $M_1 = \\{\\emptyset, \\{\\emptyset\\}\\}$: первый элемент — пустое множество $\\emptyset$ (в нём $0$ элементов), второй элемент — множество $\\{\\emptyset\\}$ (в нём $1$ элемент). Эти два объекта различны, значит $|M_1| = 2$.",
          why: "Мощность — это число непосредственных элементов верхнего уровня. Так как $|\\emptyset| = 0 \\ne 1 = |\\{\\emptyset\\}|$, они не равны друг другу."
        },
        {
          action: "Находим $|M_2| = |2^{M_1}| = 2^{|M_1|} = 2^2 = 4$. Выпишем все 4 элемента для проверки: $\\emptyset$, $\\{\\emptyset\\}$, $\\{\\{\\emptyset\\}\\}$, $\\{\\emptyset, \\{\\emptyset\\}\\}$.",
          why: "Применили теорему о мощности булеана $|2^A| = 2^{|A|}$ и проверили перебором."
        },
        {
          action: "Для задачи 2 считаем мощность декартова произведения $|A \\times B| = |A| \\cdot |B| = 3 \\cdot 2 = 6$.",
          why: "Каждая из 3 цифр в $A$ образует пару с каждой из 2 букв в $B$: всего $6$ пар."
        },
        {
          action: "Определяем пересечение $(A \\times B) \\cap (C \\times D) = (A \\cap C) \\times (B \\cap D)$. Считаем: $A \\cap C = \\{2, 3\\}$ (мощность $2$), $B \\cap D = \\{b\\}$ (мощность $1$). Значит, общих пар $2 \\cdot 1 = 2$ (это пары $(2, b)$ и $(3, b)$).",
          why: "Пара $(x, y)$ лежит в обоих произведениях тогда и только тогда, когда $x \\in A \\cap C$ и $y \\in B \\cap D$."
        },
        {
          action: "Вычитаем общие пары: $|(A \\times B) \\setminus (C \\times D)| = |A \\times B| - |(A \\times B) \\cap (C \\times D)| = 6 - 2 = 4$.",
          why: "Из разности $X \\setminus Y$ удаляются ровно элементы пересечения $X \\cap Y$ (пары $(2, b)$ и $(3, b)$), остаются $(1, a), (1, b), (2, a), (3, a)$ — ровно $4$ пары."
        }
      ],
      traps: [
        {
          title: "Путать $\\emptyset$ и $\\{\\emptyset\\}$",
          detail: "$\\emptyset$ — пустая коробка ($|\\emptyset| = 0$). $\\{\\emptyset\\}$ — коробка, внутри которой лежит пустая коробка ($|\\{\\emptyset\\}| = 1$). Поэтому $\\emptyset \\in \\{\\emptyset\\}$ верно, $\\emptyset \\subseteq \\{\\emptyset\\}$ тоже верно, а $\\emptyset \\in \\emptyset$ — **ложно**."
        },
        {
          title: "Забыть фигурные скобки в записи подмножества (Задачник, № 1.1)",
          detail: "Если $A = \\{a, b\\}$, то $b \\in A$ и $\\{b\\} \\subseteq A$ — истина, а $b \\subseteq A$ и $\\{b\\} \\in A$ — **ложь**. Но если $B = \\{a, \\{b\\}\\}$, то ситуация переворачивается: $\\{b\\} \\in B$ истинно, а $b \\in B$ и $\\{b\\} \\subseteq B$ — **ложны**."
        },
        {
          title: "Неверная формула для объединения декартовых произведений (Задачник, № 1.19)",
          detail: "$(A \\cap B) \\times (C \\cap D) = (A \\times C) \\cap (B \\times D)$ — всегда верно, а вот $(A \\cup B) \\times (C \\cup D) = (A \\times C) \\cup (B \\times D)$ — **ложно**! При $A=\\{1\\}, B=\\{2\\}, C=\\{a\\}, D=\\{b\\}$ слева 4 пары, а справа только $(1,a)$ и $(2,b)$ — потерялись перекрёстные пары $(1,b)$ и $(2,a)$."
        }
      ],
      selfCheck: {
        question: "Верны ли равенства $2^{A \\cap B} = 2^A \\cap 2^B$ и $2^{A \\cup B} = 2^A \\cup 2^B$ для любых множеств $A$ и $B$?",
        answer: "Первое **верно**: $X \\subseteq A \\cap B \\iff (X \\subseteq A \\land X \\subseteq B)$. Второе в общем случае **ложно**: при $A = \\{1\\}$, $B = \\{2\\}$ множество $\\{1, 2\\} \\in 2^{A \\cup B}$, но $\\{1, 2\\} \\notin 2^A$ и $\\{1, 2\\} \\notin 2^B$."
      }
    },
    {
      id: "discrete-00-c2",
      kind: "theorem",
      title: "Операции над множествами ($\\cup, \\cap, \\setminus, \\bar{A}, \\otimes$) и законы алгебры множеств",
      prereqs: [
        { text: "Понятие включения $A \\subseteq B$ и равенства множеств через совпадение их элементов.", termId: "powerset" },
        { text: "Универсум $U$ — фиксированное объемлющее множество, относительно которого берутся все дополнения $\\bar{A} = U \\setminus A$." }
      ],
      intuition:
        "Алгебра множеств работает как точный калькулятор логических условий: объединение соответствует «или» ($\\lor$), пересечение — «и» ($\\land$), дополнение — отрицанию «не» ($\\neg$), а симметрическая разность $A \\otimes B$ — «строгому или» (элемент лежит ровно в одном из двух множеств, но не в обоих сразу). В курсе и Задачнике пересечение часто пишут как умножение $AB$ и считают его более сильной операцией, чем $\\cup$, $\\setminus$ и $\\otimes$, поэтому без скобок $A \\cup BC$ означает $A \\cup (B \\cap C)$. Законы де Моргана позволяют снимать общую черту дополнения с выражений любой длины, меняя при этом $\\cup$ на $\\cap$ и наоборот.",
      visual: {
        type: "svg",
        caption: "Четыре базовые операции на диаграммах Венна: объединение $A \\cup B$, пересечение $AB$, разность $A \\setminus B = A\\bar{B}$ и симметрическая разность $A \\otimes B = A\\bar{B} \\cup B\\bar{A}$",
        content: `<svg viewBox="0 0 540 165" width="540" height="165" role="img" aria-label="Диаграммы Венна для объединения, пересечения, разности и симметрической разности">
  <!-- 1. A ∪ B -->
  <rect x="6" y="8" width="124" height="148" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="68" y="27" fill="#60A5FA" font-size="11.5" font-weight="700" text-anchor="middle">A ∪ B</text>
  <rect x="16" y="36" width="104" height="84" rx="5" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <circle cx="52" cy="78" r="26" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.6"/>
  <circle cx="84" cy="78" r="26" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="38" y="82" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">A</text>
  <text x="98" y="82" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">B</text>
  <text x="68" y="138" fill="#9CA3AF" font-size="10" text-anchor="middle">x ∈ A или x ∈ B</text>

  <!-- 2. A ∩ B -->
  <rect x="140" y="8" width="124" height="148" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="202" y="27" fill="#34D399" font-size="11.5" font-weight="700" text-anchor="middle">A ∩ B (AB)</text>
  <rect x="150" y="36" width="104" height="84" rx="5" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <circle cx="186" cy="78" r="26" fill="none" stroke="#4b5873" stroke-width="1.4"/>
  <circle cx="218" cy="78" r="26" fill="none" stroke="#4b5873" stroke-width="1.4"/>
  <!-- Линза пересечения -->
  <path d="M 202,57.4 A 26,26 0 0,1 202,98.6 A 26,26 0 0,1 202,57.4 Z" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.8"/>
  <text x="172" y="82" fill="#9CA3AF" font-size="10.5" text-anchor="middle">A</text>
  <text x="232" y="82" fill="#9CA3AF" font-size="10.5" text-anchor="middle">B</text>
  <text x="202" y="138" fill="#9CA3AF" font-size="10" text-anchor="middle">x ∈ A и x ∈ B</text>

  <!-- 3. A \ B = A B̄ -->
  <rect x="274" y="8" width="124" height="148" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="336" y="27" fill="#F59E0B" font-size="11.5" font-weight="700" text-anchor="middle">A \ B = A B̄</text>
  <rect x="284" y="36" width="104" height="84" rx="5" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <!-- Левый полумесяц A \ B -->
  <path d="M 336,57.4 A 26,26 0 1,0 336,98.6 A 26,26 0 0,1 336,57.4 Z" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.6"/>
  <circle cx="352" cy="78" r="26" fill="none" stroke="#4b5873" stroke-width="1.4"/>
  <text x="307" y="82" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">A</text>
  <text x="366" y="82" fill="#9CA3AF" font-size="10.5" text-anchor="middle">B</text>
  <text x="336" y="138" fill="#9CA3AF" font-size="10" text-anchor="middle">x ∈ A и x ∉ B</text>

  <!-- 4. A ⊗ B -->
  <rect x="408" y="8" width="126" height="148" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="471" y="27" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">A ⊗ B</text>
  <rect x="418" y="36" width="106" height="84" rx="5" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <!-- Левый и правый полумесяцы -->
  <path d="M 471,57.4 A 26,26 0 1,0 471,98.6 A 26,26 0 0,1 471,57.4 Z" fill="rgba(96, 165, 250, 0.14)" stroke="#A78BFA" stroke-width="1.6"/>
  <path d="M 471,57.4 A 26,26 0 1,1 471,98.6 A 26,26 0 0,0 471,57.4 Z" fill="rgba(96, 165, 250, 0.14)" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="441" y="82" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">A</text>
  <text x="501" y="82" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="middle">B</text>
  <text x="471" y="138" fill="#9CA3AF" font-size="10" text-anchor="middle">Ровно в одном из A, B</text>
</svg>`
      },
      formal:
        "1. **Основные операции** (для $A, B \\subseteq U$):\n" +
        "- Объединение: $A \\cup B = \\{x : x \\in A \\lor x \\in B\\}$.\n" +
        "- Пересечение: $A \\cap B = AB = \\{x : x \\in A \\land x \\in B\\}$ *(имеет более высокий приоритет, чем $\\cup$)*.\n" +
        "- Разность и дополнение: $A \\setminus B = A - B = A\\bar{B} = \\{x : x \\in A \\land x \\notin B\\}$, $\\quad \\bar{A} = U \\setminus A$.\n" +
        "- **Симметрическая разность** (семинарское обозначение $\\otimes$, в литературе также $\\triangle$ или $\\oplus$):\n" +
        "$$A \\otimes B = (A \\setminus B) \\cup (B \\setminus A) = A\\bar{B} \\cup B\\bar{A} = (A \\cup B) \\setminus AB$$\n" +
        "2. **Основные законы алгебры множеств** (для любых $A, B, C \\subseteq U$):\n" +
        "- **Коммутативность:** $A \\cup B = B \\cup A$, $\\quad AB = BA$, $\\quad A \\otimes B = B \\otimes A$.\n" +
        "- **Ассоциативность:** $(A \\cup B) \\cup C = A \\cup (B \\cup C)$, $\\quad (AB)C = A(BC)$, $\\quad (A \\otimes B) \\otimes C = A \\otimes (B \\otimes C)$.\n" +
        "- **Обе дистрибутивности:** $A(B \\cup C) = AB \\cup AC$ и $A \\cup BC = (A \\cup B)(A \\cup C)$.\n" +
        "- **Законы с $\\emptyset$ и $U$:** $A \\cup \\emptyset = A$, $A \\cap \\emptyset = \\emptyset$, $A \\cup U = U$, $A \\cap U = A$.\n" +
        "- **Идемпотентность и дополнение:** $A \\cup A = A$, $AA = A$, $A \\cup \\bar{A} = U$, $A\\bar{A} = \\emptyset$, $\\overline{\\bar{A}} = A$.\n" +
        "- **Поглощение и склейка:** $A \\cup AB = A$, $\\quad A(A \\cup B) = A$, $\\quad AB \\cup A\\bar{B} = A$, $\\quad A\\bar{B} \\cup B = A \\cup B$.\n" +
        "- **Законы де Моргана** (и обобщение на $n$ множеств):\n" +
        "$$\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}, \\qquad \\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}$$\n" +
        "$$\\overline{\\bigcup_{i=1}^n A_i} = \\bigcap_{i=1}^n \\bar{A}_i, \\qquad \\overline{\\bigcap_{i=1}^n A_i} = \\bigcup_{i=1}^n \\bar{A}_i$$",
      symbolLegend: [
        { symbol: "$U$", meaning: "универсальное множество (универсум), содержащее все рассматриваемые множества" },
        { symbol: "$\\bar{A}$", meaning: "дополнение множества $A$ до универсума: $\\bar{A} = U \\setminus A$" },
        { symbol: "$AB$", meaning: "сокращённая запись пересечения $A \\cap B$ (выполняется раньше $\\cup$)" },
        { symbol: "$A \\otimes B$", meaning: "симметрическая разность (обозначение К. В. Логвиновой и Задачника)" }
      ],
      proofSteps: [
        {
          action: "Доказательство первого закона де Моргана $\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}$: возьмём произвольный элемент $x \\in U$.",
          why: "Два множества равны тогда и только тогда, когда для любого $x \\in U$ условия принадлежности левой и правой частям равносильны."
        },
        {
          action: "По определению дополнения: $x \\in \\overline{A \\cup B} \\iff x \\notin (A \\cup B)$.",
          why: "Принадлежать дополнению множества $M$ — значит не принадлежать самому множеству $M$."
        },
        {
          action: "Раскрываем отрицание объединения: $x \\notin (A \\cup B) \\iff \\neg(x \\in A \\lor x \\in B) \\iff (x \\notin A) \\land (x \\notin B)$.",
          why: "Элемент не лежит в объединении $A \\cup B$ тогда и только тогда, когда он не лежит ни в $A$, ни в $B$."
        },
        {
          action: "Снова применяем определение дополнения и пересечения: $(x \\notin A) \\land (x \\notin B) \\iff (x \\in \\bar{A}) \\land (x \\in \\bar{B}) \\iff x \\in (\\bar{A} \\cap \\bar{B})$.",
          why: "Цепочка двусторонних равносильностей ($\\iff$) верна для каждого $x \\in U$, следовательно $\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}$."
        },
        {
          action: "Второй закон де Моргана $\\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}$: для любого $x \\in U$ имеем $x \\in \\overline{A \\cap B} \\iff x \\notin A \\cap B \\iff \\neg(x \\in A \\land x \\in B) \\iff (x \\notin A \\lor x \\notin B) \\iff x \\in \\bar{A} \\cup \\bar{B}$.",
          why: "Чтобы не принадлежать пересечению, элементу достаточно отсутствовать хотя бы в одном из двух множеств $A$ или $B$."
        }
      ],
      workedExample: {
        title: "Упрощение формулы к виду без скобок и минусов (Задачник, К2)",
        problem:
          "Упростите выражение $\\overline{(A \\setminus B) \\cup (A \\cap B)} \\cup (A\\bar{B} \\cup B)$ и проверьте результат на $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$.",
        answer: "$U$ (универсум; на числовом примере $\\{1, 2, 3, 4\\}$)."
      },
      steps: [
        {
          action: "Заменяем разность на пересечение с дополнением: $A \\setminus B = A\\bar{B}$. Первая скобка принимает вид $A\\bar{B} \\cup AB$.",
          why: "По правилу 8.1 Задачника $M \\setminus K = M\\bar{K}$."
        },
        {
          action: "В первой скобке выносим общий множитель $A$ по дистрибутивности: $A\\bar{B} \\cup AB = A(\\bar{B} \\cup B) = A \\cap U = A$. Значит $\\overline{(A \\setminus B) \\cup (A \\cap B)} = \\bar{A}$.",
          why: "Использовали $A(X \\cup Y) = AX \\cup AY$, затем $\\bar{B} \\cup B = U$ и $A \\cap U = A$."
        },
        {
          action: "Упрощаем вторую скобку $A\\bar{B} \\cup B$ по второй дистрибутивности: $A\\bar{B} \\cup B = (A \\cup B)(\\bar{B} \\cup B) = (A \\cup B) \\cap U = A \\cup B$.",
          why: "Применили второй закон дистрибутивности $XY \\cup Z = (X \\cup Z)(Y \\cup Z)$ при $X = A$, $Y = \\bar{B}$, $Z = B$. Именно это преобразование ($AX \\cup \\bar{X} = A \\cup \\bar{X}$) чаще всего встречается в уравнениях КР1."
        },
        {
          action: "Соединяем оба блока: $\\bar{A} \\cup (A \\cup B) = (\\bar{A} \\cup A) \\cup B = U \\cup B = U$.",
          why: "Использовали ассоциативность объединения, закон дополнения $\\bar{A} \\cup A = U$ и закон $U \\cup B = U$."
        },
        {
          action: "Числовой тест на $U = \\{1, 2, 3, 4\\}$, $A = \\{1, 2\\}$, $B = \\{2, 3\\}$: $A \\setminus B = \\{1\\}$, $A \\cap B = \\{2\\}$, их объединение $\\{1, 2\\}$, дополнение $\\{3, 4\\}$. Во второй скобке $A\\bar{B} \\cup B = \\{1\\} \\cup \\{2, 3\\} = \\{1, 2, 3\\}$. Итог: $\\{3, 4\\} \\cup \\{1, 2, 3\\} = \\{1, 2, 3, 4\\} = U$.",
          why: "Проверка на конкретных числах подтвердила тождество: итоговое выражение тождественно равно $U$."
        }
      ],
      traps: [
        {
          title: "Забыть поменять знак при законе де Моргана",
          detail: "$\\overline{A \\cup B}$ — это $\\bar{A} \\cap \\bar{B}$, а **НЕ** $\\bar{A} \\cup \\bar{B}$! Например, для $U=\\{1,2,3\\}, A=\\{1\\}, B=\\{2\\}$: $\\overline{A \\cup B} = \\{3\\}$, тогда как $\\bar{A} \\cup \\bar{B} = \\{2,3\\} \\cup \\{1,3\\} = \\{1,2,3\\}$."
        },
        {
          title: "Бояться второй дистрибутивности $A \\cup BC = (A \\cup B)(A \\cup C)$",
          detail: "В обычной арифметике сложение не раскрывается по умножению, а в алгебре множеств — раскрывается! Отсюда мгновенно получается полезная формула сокращения: $A\\bar{X} \\cup X = (A \\cup X)(\\bar{X} \\cup X) = A \\cup X$."
        },
        {
          title: "Ошибаться со свойствами $\\otimes$",
          detail: "Помни быстрые тождества для симметрической разности: $A \\otimes A = \\emptyset$, $A \\otimes \\emptyset = A$, $A \\otimes U = \\bar{A}$, $A \\otimes \\bar{A} = U$. Именно из $R \\otimes R = \\emptyset$ следует приём переноса правой части уравнения $L = R \\iff L \\otimes R = \\emptyset$."
        }
      ],
      selfCheck: {
        question: "Чему равно $(A \\otimes B) \\otimes B$ и почему?",
        answer: "Равно $A$. По ассоциативности $(A \\otimes B) \\otimes B = A \\otimes (B \\otimes B) = A \\otimes \\emptyset = A$ (повторное применение $\\otimes B$ отменяет само себя)."
      }
    },
    {
      id: "discrete-00-c3",
      kind: "algorithm",
      title: "Уравнения с множествами: семинарский канон ($\\otimes$, система пустоты и вилка $C_{\\text{низ}} \\subseteq X \\subseteq C_{\\text{верх}}$)",
      prereqs: [
        { text: "Раскрытие симметрической разности $M_1 \\otimes M_2 = M_1\\overline{M_2} \\cup M_2\\overline{M_1}$ и законы де Моргана.", termId: "symmetric-diff" },
        { text: "Мощность булеана: множество из $k$ элементов имеет ровно $2^k$ подмножеств.", termId: "powerset" }
      ],
      intuition:
        "Любое уравнение относительно неизвестного подмножества $X \\subseteq U$ в курсе Киры Владимировны сводится к одному железному шаблону. Вместо угадывания на диаграмме мы переносим правую часть влево операцией $\\otimes R$ (получая $= \\emptyset$), раскрываем всё до суммы блоков $T_1 \\cup T_2 \\cup \\dots = \\emptyset$ и приравниваем к пустому множеству каждый блок по отдельности — ведь объединение пусто тогда и только тогда, когда пусто каждое слагаемое. После этого блоки с $\\bar{X}$ задают обязательное «ядро» $C_{\\text{низ}} \\subseteq X$, блоки с $X$ задают «потолок» $X \\subseteq C_{\\text{верх}}$, а блоки вообще без $X$ проверяют, существуют ли решения в принципе.",
      visual: {
        type: "svg",
        caption: "Геометрия вилки $C_{\\text{низ}} \\subseteq X \\subseteq C_{\\text{верх}}$: элементы ядра $C_{\\text{низ}}$ обязаны войти в $X$, элементы снаружи $C_{\\text{верх}}$ запрещены, а каждый элемент кольца $\\Delta = C_{\\text{верх}} \\setminus C_{\\text{низ}}$ даёт $2$ независимых выбора (итого $2^{|\\Delta|}$ решений)",
        content: `<svg viewBox="0 0 540 205" width="540" height="205" role="img" aria-label="Схема вилки включений между нижней и верхней границами внутри универсума U">
  <!-- Универсум U -->
  <rect x="8" y="8" width="320" height="189" rx="10" fill="#0d111a" stroke="#475569" stroke-width="1.4"/>
  <text x="20" y="27" fill="#9CA3AF" font-size="11" font-weight="700">Универсум U (снаружи C<tspan dy="3" font-size="8">верх</tspan><tspan dy="-3"> — запретная зона)</tspan></text>

  <!-- Потолок C_верх -->
  <rect x="26" y="40" width="284" height="142" rx="10" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="38" y="59" fill="#93C5FD" font-size="11" font-weight="700">C<tspan dy="3" font-size="8">верх</tspan><tspan dy="-3"> (потолок: X ⊆ C</tspan><tspan dy="3" font-size="8">верх</tspan><tspan dy="-3">)</tspan></text>

  <!-- Свободная зона Δ -->
  <text x="168" y="80" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">Свободная зона Δ = C<tspan dy="3" font-size="8">верх</tspan><tspan dy="-3"> \ C</tspan><tspan dy="3" font-size="8">низ</tspan></text>
  <text x="168" y="96" fill="#9CA3AF" font-size="10" text-anchor="middle">каждый элемент ∈ Δ: либо брать в X, либо нет</text>

  <!-- Ядро C_низ -->
  <rect x="74" y="108" width="188" height="58" rx="8" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.8"/>
  <text x="168" y="131" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">C<tspan dy="3" font-size="8.5">низ</tspan><tspan dy="-3"> (обязательное ядро)</tspan></text>
  <text x="168" y="150" fill="#E5E7EB" font-size="10.5" text-anchor="middle">все элементы обязаны лежать в X</text>

  <!-- Правая карточка с формулами -->
  <rect x="338" y="8" width="196" height="189" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="436" y="29" fill="#F59E0B" font-size="11.5" font-weight="700" text-anchor="middle">Формула числа решений</text>

  <rect x="350" y="40" width="172" height="44" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.1"/>
  <text x="436" y="57" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">1. Условие разрешимости</text>
  <text x="436" y="74" fill="#E5E7EB" font-size="10.2" text-anchor="middle">C<tspan dy="3" font-size="7.5">низ</tspan><tspan dy="-3"> ⊆ C</tspan><tspan dy="3" font-size="7.5">верх</tspan><tspan dy="-3"> и блоки без X = ∅</tspan></text>

  <rect x="350" y="93" width="172" height="44" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.1"/>
  <text x="436" y="110" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">2. Вид каждого решения</text>
  <text x="436" y="127" fill="#E5E7EB" font-size="10.5" text-anchor="middle">X = C<tspan dy="3" font-size="7.5">низ</tspan><tspan dy="-3"> ∪ Y,  Y ⊆ Δ</tspan></text>

  <rect x="350" y="146" width="172" height="41" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="436" y="163" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">N = 2<tspan dy="-4" font-size="8">|Δ|</tspan><tspan dy="4">,  |Δ| = |C</tspan><tspan dy="3" font-size="7.5">верх</tspan><tspan dy="-3"> \ C</tspan><tspan dy="3" font-size="7.5">низ</tspan><tspan dy="-3">|</tspan></text>
  <text x="436" y="179" fill="#E5E7EB" font-size="9.8" text-anchor="middle">Если условие нарушено → N = 0</text>
</svg>`
      },
      formal:
        "1. **Таблица 1.15 (Задачник, стр. 7) — ключевые равносильности:**\n" +
        "- $P \\setminus Q = P\\bar{Q} = \\emptyset \\iff P \\subseteq Q$ *(главный переход к вилке!)*\n" +
        "- $P \\cap Q = \\emptyset \\iff P \\subseteq \\bar{Q}$\n" +
        "- $P \\cap Q = P \\iff P \\subseteq Q \\iff P \\cup Q = Q$\n" +
        "- $P \\cup Q = U \\iff \\bar{P} \\subseteq Q$\n" +
        "- $P \\otimes Q = \\emptyset \\iff P = Q$, $\\qquad P \\otimes Q = U \\iff P = \\bar{Q}$.\n\n" +
        "2. **Семинарский алгоритм решения уравнения $L(X) = R(X)$ в $U$:**\n" +
        "- **Шаг 1.** Заменяем все разности: $M \\setminus K = M\\bar{K}$, $U \\setminus X = \\bar{X}$.\n" +
        "- **Шаг 2.** Переносим правую часть операцией $\\otimes R$: $L = R \\iff L \\otimes R = \\emptyset$.\n" +
        "- **Шаг 3.** Раскрываем $L \\otimes R = L\\bar{R} \\cup R\\bar{L} = \\emptyset$.\n" +
        "- **Шаг 4.** Снимаем черты по де Моргану, раскрываем скобки по дистрибутивности, убираем $X\\bar{X} = \\emptyset$.\n" +
        "- **Шаг 5.** Получаем **канонический вид** (между слагаемыми только $\\cup$): $T_1 \\cup T_2 \\cup \\dots \\cup T_m = \\emptyset$, и переходим к **системе пустоты** $T_1 = \\emptyset,\\; T_2 = \\emptyset,\\; \\dots,\\; T_m = \\emptyset$.\n" +
        "- **Шаг 6.** Группируем по типу слагаемых:\n" +
        "  - все блоки вида $P\\bar{X} = \\emptyset \\iff P \\subseteq X$ дают нижнюю границу $C_{\\text{низ}}$;\n" +
        "  - все блоки вида $QX = \\emptyset \\iff X \\subseteq \\bar{Q}$ дают верхнюю границу $C_{\\text{верх}}$;\n" +
        "  - все блоки **без $X$** ($S = \\emptyset$) и условие $C_{\\text{низ}} \\subseteq C_{\\text{верх}}$ дают **условие разрешимости**.\n" +
        "- **Шаг 7.** Если условие разрешимости выполнено, то $X = C_{\\text{низ}} \\cup Y$, где $Y \\subseteq (C_{\\text{верх}} \\setminus C_{\\text{низ}})$, и число решений равно:\n" +
        "$$N = 2^{|C_{\\text{верх}} \\setminus C_{\\text{низ}}|}$$\n" +
        "Если условие разрешимости нарушено, решений нет ($N = 0$).",
      symbolLegend: [
        { symbol: "$L \\otimes R = \\emptyset$", meaning: "равносильная запись уравнения $L = R$ через симметрическую разность" },
        { symbol: "$C_{\\text{низ}}$", meaning: "наименьшее допустимое множество (обязательные элементы $X$): $C_{\\text{низ}} \\subseteq X$" },
        { symbol: "$C_{\\text{верх}}$", meaning: "наибольшее допустимое множество (разрешённые элементы $X$): $X \\subseteq C_{\\text{верх}}$" },
        { symbol: "$\\Delta = C_{\\text{верх}} \\setminus C_{\\text{низ}}$", meaning: "зона свободного выбора элементов; число решений $N = 2^{|\\Delta|}$" }
      ],
      workedExample: {
        title: "Полный прогон уравнения $A X \\otimes B = X$ и проверка условия разрешимости (КР1)",
        problem:
          "В универсуме $U = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$ решите уравнение $AX \\otimes B = X$ и найдите число его решений в двух случаях:\n" +
          "а) $A = \\{1, 2, 3, 4, 5\\}$, $B = \\{6, 7\\}$;\n" +
          "б) $A = \\{1, 2, 3, 4, 5\\}$, $B = \\{5, 6, 7\\}$.",
        answer: "Общее решение: условие разрешимости $AB = \\emptyset$, вилка $B \\subseteq X \\subseteq A \\cup B$. а) $N = 2^5 = 32$; б) $AB = \\{5\\} \\ne \\emptyset \\implies N = 0$."
      },
      steps: [
        {
          action: "Переносим правую часть операцией $\\otimes X$: $AX \\otimes B = X \\iff (AX \\otimes B) \\otimes X = \\emptyset$.",
          why: "Для любого множества $X$ выполнено $X \\otimes X = \\emptyset$, а равенство $L = R$ равносильно $L \\otimes R = \\emptyset$ (таблица 1.15)."
        },
        {
          action: "По ассоциативности и коммутативности $\\otimes$ перегруппируем: $(AX \\otimes X) \\otimes B = \\emptyset$. Сначала упростим $AX \\otimes X = AX\\bar{X} \\cup X\\overline{AX}$.",
          why: "Раскрыли $M_1 \\otimes M_2 = M_1\\overline{M_2} \\cup M_2\\overline{M_1}$ при $M_1 = AX$, $M_2 = X$."
        },
        {
          action: "Упрощаем оба слагаемых: $AX\\bar{X} = A \\cap \\emptyset = \\emptyset$; во втором по де Моргану $\\overline{AX} = \\bar{A} \\cup \\bar{X}$, поэтому $X(\\bar{A} \\cup \\bar{X}) = X\\bar{A} \\cup X\\bar{X} = X\\bar{A} \\cup \\emptyset = \\bar{A}X$. Итак, $AX \\otimes X = \\bar{A}X$.",
          why: "Применили $X\\bar{X} = \\emptyset$, закон де Моргана и дистрибутивность без пропуска шагов."
        },
        {
          action: "Подставляем $\\bar{A}X$ в уравнение $\\bar{A}X \\otimes B = \\emptyset$ и раскрываем $\\otimes$: $(\\bar{A}X)\\bar{B} \\cup B\\overline{(\\bar{A}X)} = \\emptyset$.",
          why: "Снова применили определение симметрической разности."
        },
        {
          action: "Раскрываем второе слагаемое по де Моргану и двойному дополнению: $\\overline{\\bar{A}X} = \\overline{\\bar{A}} \\cup \\bar{X} = A \\cup \\bar{X}$, откуда $B(A \\cup \\bar{X}) = AB \\cup B\\bar{X}$. Получаем канонический вид: $\\bar{A}\\bar{B}X \\cup AB \\cup B\\bar{X} = \\emptyset$.",
          why: "Все знаки между тремя блоками — только $\\cup$, поэтому можно перейти к системе пустоты."
        },
        {
          action: "Выписываем систему пустоты из трёх уравнений:\n1) $AB = \\emptyset$ *(условие разрешимости — без $X$!)*;\n2) $B\\bar{X} = \\emptyset \\iff B \\subseteq X$ *(нижняя граница $C_{\\text{низ}} = B$)*;\n3) $\\bar{A}\\bar{B}X = \\emptyset \\iff X\\overline{(A \\cup B)} = \\emptyset \\iff X \\subseteq A \\cup B$ *(верхняя граница $C_{\\text{верх}} = A \\cup B$)*.",
          why: "Использовали обратный закон де Моргана $\\bar{A}\\bar{B} = \\overline{A \\cup B}$ и критерий $P\\bar{Q} = \\emptyset \\iff P \\subseteq Q$."
        },
        {
          action: "Подставляем числа для случая (а): $A \\cap B = \\{1,2,3,4,5\\} \\cap \\{6,7\\} = \\emptyset$ — условие разрешимости выполнено! Вилка: $B \\subseteq X \\subseteq A \\cup B$, свободная зона $\\Delta = (A \\cup B) \\setminus B = A = \\{1,2,3,4,5\\}$ (так как $AB = \\emptyset$), $|\\Delta| = 5$, значит $N = 2^5 = 32$.",
          why: "Каждое решение имеет вид $X = \\{6, 7\\} \\cup Y$, где $Y \\subseteq \\{1, 2, 3, 4, 5\\}$; таких подмножеств ровно $2^5 = 32$."
        },
        {
          action: "Подставляем числа для случая (б): $A \\cap B = \\{5\\} \\ne \\emptyset$. Условие разрешимости $AB = \\emptyset$ нарушено, значит $N = 0$.",
          why: "Если элемент $5 \\in A \\cap B$, то при $5 \\in X$ левая часть $AX \\otimes B$ содержит $5 \\in AX$ и $5 \\in B$, значит $5 \\notin AX \\otimes B$, противоречие с $5 \\in X$; при $5 \\notin X$ имеем $5 \\notin AX$, но $5 \\in B$, значит $5 \\in AX \\otimes B$, снова противоречие с $5 \\notin X$."
        }
      ],
      traps: [
        {
          title: "Капкан № 1 на КР1: проигнорировать блок без $X$",
          detail: "Если после приведения к каноническому виду среди слагаемых есть блок без $X$ (например, $AB = \\emptyset$ или $A\\bar{B} = \\emptyset$), обязательно проверь его на заданных числах! Если он не пуст, ответ строго **0** (никакую степень двойки считать нельзя)."
        },
        {
          title: "Капкан № 2: перепутать, что $C_{\\text{низ}}$ может НЕ лежать в $C_{\\text{верх}}$",
          detail: "Всегда проверяй, что $C_{\\text{низ}} \\subseteq C_{\\text{верх}}$ (то есть $C_{\\text{низ}} \\setminus C_{\\text{верх}} = \\emptyset$). Например, вилка $\\{1, 2\\} \\subseteq X \\subseteq \\{2, 3\\}$ несовместна (элемент $1$ одновременно обязан быть в $X$ и запрещён) $\\implies$ ответ **0**."
        },
        {
          title: "Подставлять $|C_{\\text{верх}}| - |C_{\\text{низ}}|$ без проверки включения",
          detail: "Правильная формула для зоны выбора — именно $|C_{\\text{верх}} \\setminus C_{\\text{низ}}|$. Равенство $|C_{\\text{верх}} \\setminus C_{\\text{низ}}| = |C_{\\text{верх}}| - |C_{\\text{низ}}|$ верно только после того, как проверено $C_{\\text{низ}} \\subseteq C_{\\text{верх}}$."
        }
      ],
      selfCheck: {
        question: "Сколько решений в $U = \\{1, 2, 3, 4, 5\\}$ имеет уравнение $A \\cup X = B$, если а) $A = \\{1, 2\\}, B = \\{1, 2, 3, 4\\}$; б) $A = \\{1, 5\\}, B = \\{1, 2, 3\\}$?",
        answer: "Уравнение даёт систему $A\\bar{B} = \\emptyset$ ($A \\subseteq B$) и вилку $B \\setminus A \\subseteq X \\subseteq B$. а) $A \\subseteq B$ верно, $\\Delta = B \\setminus (B \\setminus A) = A$, $|A| = 2 \\implies N = 2^2 = 4$; б) $5 \\in A \\setminus B \\ne \\emptyset \\implies N = 0$."
      }
    },
    {
      id: "discrete-00-c4",
      kind: "definition",
      title: "Бинарные отношения: матрица, орграф, $R^{-1}$ и 4 ключевых свойства",
      prereqs: [
        { text: "Декартов квадрат $A^2 = A \\times A$ — множество всех упорядоченных пар $(x, y)$ элементов из $A$.", termId: "cartesian-product" },
        { text: "Ориентированный граф (орграф): вершины соответствуют элементам множества, дуги со стрелками — упорядоченным парам.", termId: "graph" }
      ],
      intuition:
        "Бинарное отношение на множестве $A$ — это просто список пар $(x, y)$, для которых утверждение «$x$ связан с $y$» истинно (например, «$x$ делит $y$», «$x \\le y$» или «у $x$ и $y$ одинаковый остаток по модулю 3»). На конечном множестве любое отношение полностью видно двумя способами: в таблице (матрице из $0$ и $1$, где $1$ в строке $x$ и столбце $y$ означает $xRy$) и на орграфе (стрелка $x \\to y$). Четыре базовых свойства — рефлексивность, симметричность, антисимметричность и транзитивность — мгновенно считываются по геометрическому узору матрицы и стрелок, и именно их комбинации порождают отношения эквивалентности и порядка.",
      visual: {
        type: "svg",
        caption: "Визуальная диагностика 4 свойств бинарного отношения: на орграфе (сверху) и в матрице 0/1 (снизу)",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Четыре свойства бинарных отношений на орграфе и в матрице">
  <defs>
    <marker id="rel-arr-blue" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.2" orient="auto">
      <path d="M0,0.5 L6.5,3.2 L0,6 Z" fill="#60A5FA"/>
    </marker>
    <marker id="rel-arr-green" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.2" orient="auto">
      <path d="M0,0.5 L6.5,3.2 L0,6 Z" fill="#34D399"/>
    </marker>
    <marker id="rel-arr-amber" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.2" orient="auto">
      <path d="M0,0.5 L6.5,3.2 L0,6 Z" fill="#F59E0B"/>
    </marker>
    <marker id="rel-arr-purple" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.2" orient="auto">
      <path d="M0,0.5 L6.5,3.2 L0,6 Z" fill="#A78BFA"/>
    </marker>
  </defs>

  <!-- 1. Рефлексивность -->
  <rect x="6" y="8" width="124" height="174" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="68" y="27" fill="#60A5FA" font-size="11" font-weight="700" text-anchor="middle">1. Рефлексивность</text>
  <!-- Петли у двух вершин -->
  <path d="M 42,74 C 24,44 60,44 45,73" fill="none" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#rel-arr-blue)"/>
  <path d="M 94,74 C 76,44 112,44 97,73" fill="none" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#rel-arr-blue)"/>
  <circle cx="42" cy="80" r="6" fill="#60A5FA"/>
  <circle cx="94" cy="80" r="6" fill="#60A5FA"/>
  <text x="42" y="99" fill="#E5E7EB" font-size="10.5" text-anchor="middle">x</text>
  <text x="94" y="99" fill="#E5E7EB" font-size="10.5" text-anchor="middle">y</text>
  <!-- Мини-матрица -->
  <rect x="40" y="109" width="56" height="42" rx="4" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <text x="52" y="123" fill="#93C5FD" font-size="10" font-weight="700">1</text>
  <text x="65" y="123" fill="#7B8498" font-size="10">·</text>
  <text x="78" y="123" fill="#7B8498" font-size="10">·</text>
  <text x="52" y="135" fill="#7B8498" font-size="10">·</text>
  <text x="65" y="135" fill="#93C5FD" font-size="10" font-weight="700">1</text>
  <text x="78" y="135" fill="#7B8498" font-size="10">·</text>
  <text x="52" y="147" fill="#7B8498" font-size="10">·</text>
  <text x="65" y="147" fill="#7B8498" font-size="10">·</text>
  <text x="78" y="147" fill="#93C5FD" font-size="10" font-weight="700">1</text>
  <text x="68" y="169" fill="#9CA3AF" font-size="9.6" text-anchor="middle">Петля везде / 1 на диаг.</text>

  <!-- 2. Симметричность -->
  <rect x="140" y="8" width="124" height="174" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="202" y="27" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">2. Симметричность</text>
  <path d="M 178,74 Q 202,55 224,74" fill="none" stroke="#34D399" stroke-width="1.6" marker-end="url(#rel-arr-green)"/>
  <path d="M 226,86 Q 202,105 180,86" fill="none" stroke="#34D399" stroke-width="1.6" marker-end="url(#rel-arr-green)"/>
  <circle cx="174" cy="80" r="6" fill="#34D399"/>
  <circle cx="230" cy="80" r="6" fill="#34D399"/>
  <text x="163" y="84" fill="#E5E7EB" font-size="10.5" text-anchor="end">x</text>
  <text x="241" y="84" fill="#E5E7EB" font-size="10.5">y</text>
  <rect x="174" y="109" width="56" height="42" rx="4" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <text x="186" y="123" fill="#7B8498" font-size="10">·</text>
  <text x="199" y="123" fill="#6EE7B7" font-size="10" font-weight="700">1</text>
  <text x="212" y="123" fill="#7B8498" font-size="10">0</text>
  <text x="186" y="135" fill="#6EE7B7" font-size="10" font-weight="700">1</text>
  <text x="199" y="135" fill="#7B8498" font-size="10">·</text>
  <text x="212" y="135" fill="#7B8498" font-size="10">0</text>
  <text x="186" y="147" fill="#7B8498" font-size="10">0</text>
  <text x="199" y="147" fill="#7B8498" font-size="10">0</text>
  <text x="212" y="147" fill="#7B8498" font-size="10">·</text>
  <text x="202" y="169" fill="#9CA3AF" font-size="9.6" text-anchor="middle">Двусторонние / M = M^T</text>

  <!-- 3. Антисимметричность -->
  <rect x="274" y="8" width="124" height="174" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="336" y="27" fill="#F59E0B" font-size="10.6" font-weight="700" text-anchor="middle">3. Антисимметр.</text>
  <line x1="312" y1="80" x2="356" y2="80" stroke="#F59E0B" stroke-width="1.7" marker-end="url(#rel-arr-amber)"/>
  <path d="M 358,88 Q 336,104 314,88" fill="none" stroke="#F87171" stroke-width="1.3" stroke-dasharray="3 3"/>
  <line x1="331" y1="91" x2="341" y2="101" stroke="#F87171" stroke-width="1.6"/>
  <line x1="341" y1="91" x2="331" y2="101" stroke="#F87171" stroke-width="1.6"/>
  <circle cx="306" cy="80" r="6" fill="#F59E0B"/>
  <circle cx="364" cy="80" r="6" fill="#F59E0B"/>
  <text x="295" y="84" fill="#E5E7EB" font-size="10.5" text-anchor="end">x</text>
  <text x="375" y="84" fill="#E5E7EB" font-size="10.5">y</text>
  <rect x="308" y="109" width="56" height="42" rx="4" fill="#0d111a" stroke="#475569" stroke-width="1"/>
  <text x="320" y="123" fill="#7B8498" font-size="10">·</text>
  <text x="333" y="123" fill="#FCD34D" font-size="10" font-weight="700">1</text>
  <text x="346" y="123" fill="#7B8498" font-size="10">0</text>
  <text x="320" y="135" fill="#FCA5A5" font-size="10" font-weight="700">0</text>
  <text x="333" y="135" fill="#7B8498" font-size="10">·</text>
  <text x="346" y="135" fill="#7B8498" font-size="10">0</text>
  <text x="320" y="147" fill="#7B8498" font-size="10">0</text>
  <text x="333" y="147" fill="#7B8498" font-size="10">0</text>
  <text x="346" y="147" fill="#7B8498" font-size="10">·</text>
  <text x="336" y="169" fill="#9CA3AF" font-size="9.6" text-anchor="middle">Нет пар 1–1 вне диаг.</text>

  <!-- 4. Транзитивность -->
  <rect x="408" y="8" width="126" height="174" rx="8" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="471" y="27" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">4. Транзитивность</text>
  <line x1="436" y1="90" x2="467" y2="57" stroke="#4b5873" stroke-width="1.7" marker-end="url(#rel-arr-purple)"/>
  <line x1="476" y1="57" x2="505" y2="88" stroke="#4b5873" stroke-width="1.7" marker-end="url(#rel-arr-purple)"/>
  <line x1="438" y1="94" x2="501" y2="94" stroke="#A78BFA" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#rel-arr-purple)"/>
  <circle cx="432" cy="94" r="5.5" fill="#A78BFA"/>
  <circle cx="471" cy="52" r="5.5" fill="#A78BFA"/>
  <circle cx="510" cy="94" r="5.5" fill="#A78BFA"/>
  <text x="422" y="102" fill="#E5E7EB" font-size="10.5" text-anchor="end">x</text>
  <text x="471" y="42" fill="#E5E7EB" font-size="10.5" text-anchor="middle">y</text>
  <text x="520" y="102" fill="#E5E7EB" font-size="10.5">z</text>
  <rect x="422" y="114" width="98" height="36" rx="5" fill="#0d111a" stroke="#A78BFA" stroke-width="1.1"/>
  <text x="471" y="129" fill="#E5E7EB" font-size="10" text-anchor="middle">x→y и y→z</text>
  <text x="471" y="143" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">⇒ x→z</text>
  <text x="471" y="169" fill="#9CA3AF" font-size="9.6" text-anchor="middle">Замыкание пути длины 2</text>
</svg>`
      },
      formal:
        "1. **Бинарное отношение** на множестве $A$ — любое подмножество $R \\subseteq A^2$. Запись $xRy$ означает $(x, y) \\in R$.\n" +
        "2. **Способы задания на конечном $A$:**\n" +
        "- **Таблица (матрица) отношения $M_R$:** на пересечении строки $x$ и столбца $y$ стоит $1$, если $xRy$, и $0$, если $\\neg(xRy)$.\n" +
        "- **Граф отношения:** вершины — элементы $A$, направленная дуга $x \\to y$ рисуется при $xRy$.\n" +
        "3. **Обратное отношение:** $R^{-1} = \\{(x, y) : (y, x) \\in R\\}$ (в матрице — транспонирование $M_{R^{-1}} = M_R^T$; на графе — разворот всех стрелок).\n" +
        "4. **Четыре базовых свойства отношения $R$ на $A$** (Задачник, гл. 2, стр. 10):\n" +
        "- **Рефлексивность:** $\\forall x \\in A\\ (xRx)$ *(на главной диагонали матрицы все $1$; в каждой вершине графа есть петля)*.\n" +
        "- **Симметричность:** $\\forall x, y \\in A\\ (xRy \\Rightarrow yRx)$ *(матрица симметрична $M_R = M_R^T$; эквивалентно $R = R^{-1}$)*.\n" +
        "- **Антисимметричность:** $\\forall x, y \\in A\\ ((xRy \\land yRx) \\Rightarrow x = y)$ *(вне главной диагонали нет симметричных пар единиц; эквивалентно $R \\cap R^{-1} \\subseteq \\Delta_A$, где $\\Delta_A = \\{(x,x) : x \\in A\\}$)*.\n" +
        "- **Транзитивность:** $\\forall x, y, z \\in A\\ ((xRy \\land yRz) \\Rightarrow xRz)$ *(любой путь из $2$ стрелок замыкается прямой стрелкой)*.\n" +
        "5. **Полезные дополнения (для общих экзаменационных вопросов):**\n" +
        "- **Антирефлексивность (иррефлексивность):** $\\forall x \\in A\\ \\neg(xRx)$ *(главная диагональ из одних нулей, петель нет — база для строгого порядка $x < y$; в Задачнике не входит в базовую четвёрку, но нужна для отличия $x < y$ от $x \\le y$)*.\n" +
        "- **Композиция отношений:** $R_2 \\circ R_1 = \\{(x, z) \\in A^2 : \\exists y \\in A\\ (x R_1 y \\land y R_2 z)\\}$ *(в матрицах соответствует булеву умножению, а транзитивность компактно записывается как $R \\circ R \\subseteq R$)*.",
      symbolLegend: [
        { symbol: "$R \\subseteq A^2$", meaning: "бинарное отношение на множестве $A$" },
        { symbol: "$xRy$", meaning: "эквивалентная запись факта $(x, y) \\in R$" },
        { symbol: "$R^{-1}$", meaning: "обратное отношение: $(x, y) \\in R^{-1} \\iff (y, x) \\in R$" },
        { symbol: "$M_R$", meaning: "булева матрица отношения ($1$ — пара в $R$, $0$ — пары нет)" },
        { symbol: "$R_2 \\circ R_1$", meaning: "композиция отношений (переход от $x$ к $z$ через промежуточный элемент $y$)" }
      ],
      workedExample: {
        title: "Проверка 4 свойств отношения по формуле (Задачник, № 2.1)",
        problem:
          "На множестве $A = \\{1, 2, 3, 4, 5\\}$ проверьте 4 свойства для двух отношений:\n" +
          "а) $R_1 : a R_1 b \\iff |a - b| = 1$;\n" +
          "б) $R_2 : a R_2 b \\iff 0 < a - b < 3$.",
        answer: "а) $R_1$ — только симметрично. б) $R_2$ — только антисимметрично."
      },
      steps: [
        {
          action: "Проверяем $R_1$ ($|a - b| = 1$) на **рефлексивность**: при $a = 1$ получаем $|1 - 1| = 0 \\ne 1$, значит $(1, 1) \\notin R_1$ — **не рефлексивно** (более того, антирефлексивно).",
          why: "Для опровержения свойства с квантором $\\forall$ достаточно предъявить один конкретный контрпример."
        },
        {
          action: "Проверяем $R_1$ на **симметричность** и **антисимметричность**: если $|a - b| = 1$, то $|b - a| = |-(a - b)| = |a - b| = 1$, значит $a R_1 b \\Rightarrow b R_1 a$ — **симметрично**. При $a = 1, b = 2$ имеем $1 R_1 2$ и $2 R_1 1$, но $1 \\ne 2$ — **не антисимметрично**.",
          why: "Симметричность доказали в общем виде, антисимметричность опровергли парой $(1, 2)$."
        },
        {
          action: "Проверяем $R_1$ на **транзитивность**: берём $a = 1, b = 2, c = 1$ (или $1, 2, 3$). Имеем $1 R_1 2$ ($|1-2|=1$) и $2 R_1 3$ ($|2-3|=1$), но $|1 - 3| = 2 \\ne 1$, то есть $(1, 3) \\notin R_1$ — **не транзитивно**.",
          why: "Нашли тройку $(1, 2, 3)$, нарушающую импликацию транзитивности."
        },
        {
          action: "Проверяем $R_2$ ($0 < a - b < 3$, то есть $a - b \\in \\{1, 2\\}$): при $a = 1$ имеем $1 - 1 = 0 \\notin (0, 3)$ — **не рефлексивно**. При $a = 2, b = 1$ имеем $2 - 1 = 1 \\in (0, 3)$ ($2 R_2 1$), но $1 - 2 = -1 \\notin (0, 3)$ ($\\neg(1 R_2 2)$) — **не симметрично**.",
          why: "Оба свойства опровергнуты конкретными числами."
        },
        {
          action: "Проверяем $R_2$ на **антисимметричность**: пусть одновременно $a R_2 b$ и $b R_2 a$. Тогда $a - b > 0$ (то есть $a > b$) и одновременно $b - a > 0$ (то есть $b > a$), что невозможно. Посылка $(a R_2 b \\land b R_2 a)$ всегда ложна, следовательно импликация антисимметричности истинна — **антисимметрично**.",
          why: "Очень важно: если для любых $a, b$ нельзя одновременно иметь $aRb$ и $bRa$, то отношение автоматически антисимметрично (импликация с ложной посылкой истинна)."
        },
        {
          action: "Проверяем $R_2$ на **транзитивность**: берём $a = 4, b = 2, c = 1$. Имеем $4 - 2 = 2 \\in (0, 3) \\Rightarrow 4 R_2 2$ и $2 - 1 = 1 \\in (0, 3) \\Rightarrow 2 R_2 1$, но $4 - 1 = 3 \\notin (0, 3)$ (неравенство строгое!) $\\implies \\neg(4 R_2 1)$. Значит, **не транзитивно**.",
          why: "Неравенство $< 3$ строгое, поэтому разность $3$ уже не попадает в $R_2$."
        }
      ],
      traps: [
        {
          title: "Главная ловушка (Задачник, № 2.2): «антисимметричность» ≠ «отрицание симметричности»",
          detail: "Отношение может быть **одновременно** симметричным и антисимметричным — например, отношение равенства $R = \\{(x, x) : x \\in A\\}$ (единичная матрица) или пустое отношение $\\emptyset$! И наоборот, отношение может не быть **ни** симметричным, **ни** антисимметричным (например, $R = \\{(1,2), (2,1), (2,3)\\}$)."
        },
        {
          title: "Забыть случай $x = z$ при проверке транзитивности",
          detail: "В условии транзитивности $(xRy \\land yRz) \\Rightarrow xRz$ элементы $x, y, z$ **не обязаны быть различными**! Если $1 R 2$ и $2 R 1$, но нет петли $1 R 1$, транзитивность уже нарушена (при $x = 1, y = 2, z = 1$)."
        },
        {
          title: "Ошибочно считать, что антисимметричность запрещает петли",
          detail: "Антисимметричность разрешает сколько угодно петель $(x, x)$ на главной диагонали — ведь при $x = y$ заключение $x = y$ истинно! Петли запрещает *антирефлексивность*, а не антисимметричность."
        }
      ],
      selfCheck: {
        question: "Является ли пустое отношение $R = \\emptyset$ на непустом множестве $A = \\{1, 2\\}$ рефлексивным, симметричным, антисимметричным и транзитивным?",
        answer: "**Не рефлексивно** (нет $(1, 1)$), но **симметрично, антисимметрично и транзитивно** — у всех трёх импликаций посылка «$(x, y) \\in \\emptyset$» всегда ложна, поэтому каждая импликация истинна."
      }
    },
    {
      id: "discrete-00-c5",
      kind: "theorem",
      title: "Отношение эквивалентности и теорема о разбиении на классы",
      prereqs: [
        { text: "Рефлексивность, симметричность и транзитивность бинарного отношения.", termId: "relation-properties" },
        { text: "Разбиение множества $A$: семейство непустых попарно непересекающихся подмножеств, объединение которых равно $A$." }
      ],
      intuition:
        "Отношение эквивалентности — это обобщение знака равенства: оно склеивает элементы в группы «одинаковых по выбранному признаку» (например, числа с одним остатком при делении на $3$ или точки с одной суммой координат $x + y$). Рефлексивность гарантирует, что каждый элемент попадает в свою группу; симметричность — что связь в группе взаимна; транзитивность — что группы не могут «слипнуться краями» и пересечься. Поэтому любое отношение эквивалентности режет множество $A$ на непересекающиеся «острова» (классы эквивалентности) без остатка — а сумма размеров всех классов всегда в точности равна $|A|$.",
      visual: {
        type: "svg",
        caption: "Отношение эквивалентности $a \\equiv b \\pmod 3$ на $\\{0, 1, \\dots, 8\\}$: множество без остатка распадается на 3 непересекающихся класса ($3 + 3 + 3 = 9 = |A|$)",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Разбиение множества 0..8 на 3 класса эквивалентности по модулю 3">
  <!-- Рамка множества A -->
  <rect x="6" y="8" width="528" height="174" rx="10" fill="#0d111a" stroke="#475569" stroke-width="1.3"/>
  <text x="270" y="28" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Множество A = {0, 1, 2, 3, 4, 5, 6, 7, 8},  |A| = 9</text>

  <!-- Класс [0] -->
  <rect x="20" y="42" width="156" height="106" rx="8" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="98" y="61" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Класс [0] (остаток 0)</text>
  <line x1="60" y1="106" x2="136" y2="106" stroke="#60A5FA" stroke-width="1.5"/>
  <line x1="60" y1="106" x2="98" y2="80" stroke="#60A5FA" stroke-width="1.5"/>
  <line x1="136" y1="106" x2="98" y2="80" stroke="#60A5FA" stroke-width="1.5"/>
  <circle cx="98" cy="80" r="11" fill="#161b26" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="98" y="84" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">0</text>
  <circle cx="60" cy="112" r="11" fill="#161b26" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="60" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <circle cx="136" cy="112" r="11" fill="#161b26" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="136" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">6</text>
  <text x="98" y="140" fill="#9CA3AF" font-size="10" text-anchor="middle">|[0]| = 3 (внутри все связаны)</text>

  <!-- Класс [1] -->
  <rect x="192" y="42" width="156" height="106" rx="8" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.6"/>
  <text x="270" y="61" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Класс [1] (остаток 1)</text>
  <line x1="232" y1="106" x2="308" y2="106" stroke="#34D399" stroke-width="1.5"/>
  <line x1="232" y1="106" x2="270" y2="80" stroke="#34D399" stroke-width="1.5"/>
  <line x1="308" y1="106" x2="270" y2="80" stroke="#34D399" stroke-width="1.5"/>
  <circle cx="270" cy="80" r="11" fill="#161b26" stroke="#34D399" stroke-width="1.6"/>
  <text x="270" y="84" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <circle cx="232" cy="112" r="11" fill="#161b26" stroke="#34D399" stroke-width="1.6"/>
  <text x="232" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <circle cx="308" cy="112" r="11" fill="#161b26" stroke="#34D399" stroke-width="1.6"/>
  <text x="308" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">7</text>
  <text x="270" y="140" fill="#9CA3AF" font-size="10" text-anchor="middle">|[1]| = 3 (пересечений нет)</text>

  <!-- Класс [2] -->
  <rect x="364" y="42" width="156" height="106" rx="8" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="442" y="61" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">Класс [2] (остаток 2)</text>
  <line x1="404" y1="106" x2="480" y2="106" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="404" y1="106" x2="442" y2="80" stroke="#F59E0B" stroke-width="1.5"/>
  <line x1="480" y1="106" x2="442" y2="80" stroke="#F59E0B" stroke-width="1.5"/>
  <circle cx="442" cy="80" r="11" fill="#161b26" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="442" y="84" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <circle cx="404" cy="112" r="11" fill="#161b26" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="404" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <circle cx="480" cy="112" r="11" fill="#161b26" stroke="#F59E0B" stroke-width="1.6"/>
  <text x="480" y="116" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">8</text>
  <text x="442" y="140" fill="#9CA3AF" font-size="10" text-anchor="middle">|[2]| = 3 (связей между ними нет)</text>

  <!-- Нижняя плашка -->
  <text x="270" y="170" fill="#6EE7B7" font-size="10.8" font-weight="700" text-anchor="middle">Правило КР1: |[0]| + |[1]| + |[2]| = 3 + 3 + 3 = 9 = |A| (сумма мощностей классов всегда равна |A|)</text>
</svg>`
      },
      formal:
        "1. **Отношение эквивалентности:** бинарное отношение $R$ на множестве $A$ называется отношением эквивалентности, если оно одновременно **рефлексивно**, **симметрично** и **транзитивно**.\n" +
        "2. **Класс эквивалентности** элемента $x \\in A$:\n" +
        "$$[x]_R = \\{y \\in A : xRy\\}$$\n" +
        "3. **Теорема о разбиении на классы эквивалентности:**\n" +
        "- Если $R$ — отношение эквивалентности на $A$, то семейство всех его классов эквивалентности образует **разбиение** $A$: каждый класс непуст, любые два класса либо **совпадают**, либо **не пересекаются** ($[x]_R = [y]_R$ или $[x]_R \\cap [y]_R = \\emptyset$), а объединение всех классов равно $A$. При этом $xRy \\iff [x]_R = [y]_R$.\n" +
        "- **Обратно:** любое разбиение множества $A$ на непустые попарно непересекающиеся части задаёт ровно одно отношение эквивалентности ($xRy \\iff$ $x$ и $y$ лежат в одной части разбиения).\n" +
        "4. **Следствие (правило КР1):** для любого отношения эквивалентности на конечном множестве $A$ сумма мощностей всех его различных классов эквивалентности равна $|A|$:\n" +
        "$$\\sum_{i=1}^{k} |K_i| = |A|$$",
      symbolLegend: [
        { symbol: "$[x]_R$", meaning: "класс эквивалентности, порождённый элементом $x \\in A$" },
        { symbol: "$A / R$", meaning: "фактор-множество — множество всех различных классов эквивалентности" },
        { symbol: "$K_1, \\dots, K_k$", meaning: "попарно непересекающиеся классы эквивалентности, покрывающие всё $A$" }
      ],
      proofSteps: [
        {
          action: "1) **Непустота каждого класса и покрытие всего $A$:** для любого $x \\in A$ в силу рефлексивности $R$ выполнено $xRx$, следовательно $x \\in [x]_R$.",
          why: "Значит, каждый класс $[x]_R$ содержит как минимум сам элемент $x$ (непуст), а объединение всех классов $\\bigcup_{x \\in A} [x]_R$ содержит каждый $x \\in A$ и совпадает с $A$."
        },
        {
          action: "2) **Попарное непересечение или совпадение:** предположим, что классы $[x]_R$ и $[y]_R$ пересекаются, то есть существует общий элемент $z \\in [x]_R \\cap [y]_R$. Покажем, что тогда $[x]_R = [y]_R$.",
          why: "Чтобы доказать дихотомию «либо пересечение пусто, либо классы равны», достаточно из непустоты пересечения вывести равенство классов."
        },
        {
          action: "Из $z \\in [x]_R$ следует $xRz$; из $z \\in [y]_R$ следует $yRz$. По **симметричности** $R$ из $yRz$ получаем $zRy$. По **транзитивности** из $xRz$ и $zRy$ получаем $xRy$.",
          why: "Нам нужно связать самих представителей $x$ и $y$, чтобы перенести все элементы из одного класса в другой."
        },
        {
          action: "Докажем включение $[y]_R \\subseteq [x]_R$: возьмём любой $t \\in [y]_R$, тогда $yRt$. Из $xRy$ и $yRt$ по **транзитивности** получаем $xRt$, то есть $t \\in [x]_R$.",
          why: "Каждый элемент класса $[y]_R$ оказался в $[x]_R$."
        },
        {
          action: "Аналогично докажем $[x]_R \\subseteq [y]_R$: по **симметричности** из $xRy$ имеем $yRx$. Для любого $s \\in [x]_R$ выполнено $xRs$; из $yRx$ и $xRs$ по **транзитивности** следует $yRs$, то есть $s \\in [y]_R$.",
          why: "Два взаимных включения $[y]_R \\subseteq [x]_R$ и $[x]_R \\subseteq [y]_R$ дают строгое равенство $[x]_R = [y]_R$."
        }
      ],
      workedExample: {
        title: "Проверка эквивалентности на $\\mathbb{Z}^2$ и подсчёт суммы классов (Задачник, № 2.5 + КР1)",
        problem:
          "На множестве точек решётки $A = \\{(x, y) \\in \\mathbb{Z}^2 : -2 \\le x \\le 2,\\; -2 \\le y \\le 1\\}$ задано отношение:\n" +
          "$(x_1, y_1)\\, R\\, (x_2, y_2) \\iff x_1 + y_1 = x_2 + y_2$.\n" +
          "1) Докажите, что $R$ — отношение эквивалентности.\n" +
          "2) Найдите сумму количества элементов во всех классах эквивалентности и число самих классов.",
        answer: "1) $R$ — эквивалентность. 2) Сумма мощностей всех классов равна $|A| = 5 \\cdot 4 = 20$; число различных классов равно $8$ (значения суммы $s = x + y$ от $-4$ до $+3$)."
      },
      steps: [
        {
          action: "Проверяем 3 свойства $R$ через инвариант $f(x, y) = x + y$:\n- **Рефлексивность:** $x + y = x + y$ верно для любой пары $(x, y) \\in A$.\n- **Симметричность:** если $x_1 + y_1 = x_2 + y_2$, то $x_2 + y_2 = x_1 + y_1$.\n- **Транзитивность:** если $x_1 + y_1 = x_2 + y_2$ и $x_2 + y_2 = x_3 + y_3$, то $x_1 + y_1 = x_3 + y_3$.",
          why: "Любое отношение вида $uRv \\iff f(u) = f(v)$ наследует рефлексивность, симметричность и транзитивность от обычного равенства чисел $=$."
        },
        {
          action: "Считаем число элементов в $A$: координата $x \\in \\{-2, -1, 0, 1, 2\\}$ принимает $2 - (-2) + 1 = 5$ значений; координата $y \\in \\{-2, -1, 0, 1\\}$ принимает $1 - (-2) + 1 = 4$ значения. По правилу произведения $|A| = 5 \\cdot 4 = 20$.",
          why: "Важно не забыть $+1$ при подсчёте целых чисел на отрезке $[a, b]$: их ровно $b - a + 1$."
        },
        {
          action: "По теореме о разбиении классы эквивалентности не пересекаются и покрывают всё $A$, значит сумма размеров всех классов равна $|A| = 20$.",
          why: "Нет нужды выписывать все 20 точек по отдельным диагоналям, если спрашивают именно сумму мощностей классов."
        },
        {
          action: "Для проверки посчитаем число самих классов — это число возможных значений суммы $s = x + y$: минимум $s_{\\min} = (-2) + (-2) = -4$, максимум $s_{\\max} = 2 + 1 = 3$. Все целые значения от $-4$ до $3$ достижимы; их $3 - (-4) + 1 = 8$ классов.",
          why: "Проверим руками размеры этих 8 классов (по $s = -4, -3, -2, -1, 0, 1, 2, 3$): $1 + 2 + 3 + 4 + 4 + 3 + 2 + 1 = 20 = |A|$ — полное совпадение."
        }
      ],
      traps: [
        {
          title: "Объединение двух эквивалентностей НЕ обязано быть эквивалентностью (Задачник, № 2.2)",
          detail: "Пересечение $R_1 \\cap R_2$ двух отношений эквивалентности **всегда** является отношением эквивалентности, а вот объединение $R_1 \\cup R_2$ может потерять **транзитивность**! Пример: на $\\{1, 2, 3\\}$ классы $R_1$: $\\{1, 2\\}, \\{3\\}$; классы $R_2$: $\\{1\\}, \\{2, 3\\}$. В $R_1 \\cup R_2$ есть $(1, 2)$ и $(2, 3)$, но нет $(1, 3)$."
        },
        {
          title: "Условие с «или» разрушает транзитивность (Задачник, № 2.5, $R_2$)",
          detail: "Отношение $(x_1, y_1) R (x_2, y_2) \\iff (x_1 = x_2 \\lor y_1 = y_2)$ рефлексивно и симметрично, но **не транзитивно**: $(0, 0) R (0, 1)$ и $(0, 1) R (1, 1)$, однако $(0, 0)$ и $(1, 1)$ не совпадают ни по $x$, ни по $y$."
        },
        {
          title: "Ошибиться на $1$ при подсчёте целых точек на отрезке $[a, b]$",
          detail: "На отрезке $[-2, 2]$ не $2 - (-2) = 4$, а $2 - (-2) + 1 = 5$ целых чисел ($-2, -1, 0, 1, 2$). Всегда прибавляй $+1$!"
        }
      ],
      selfCheck: {
        question: "Является ли отношение $aRb \\iff ab \\equiv 0 \\pmod 2$ (произведение чётно) на множестве $\\{0, 1, \\dots, 9\\}$ отношением эквивалентности (Задачник, № 2.4)?",
        answer: "**Нет**, нарушены сразу два свойства: рефлексивность ($1 \\cdot 1 = 1$ нечётно, $(1, 1) \\notin R$) и транзитивность ($1 R 2$ и $2 R 3$, но $1 \\cdot 3 = 3$ нечётно, $(1, 3) \\notin R$)."
      }
    },
    {
      id: "discrete-00-c6",
      kind: "definition",
      title: "Отношение порядка, диаграмма Хассе и особые элементы (min / max vs наименьший / наибольший)",
      prereqs: [
        { text: "Рефлексивность, антисимметричность и транзитивность бинарного отношения.", termId: "relation-properties" },
        { text: "Отличие антирефлексивного строгого порядка ($x < y$) от рефлексивного нестрогого порядка ($x \\le y$, $x \\mid y$)." }
      ],
      intuition:
        "Отношение порядка выстраивает элементы в иерархию «ниже — выше», но в отличие от привычной числовой прямой здесь не все элементы обязаны быть сравнимы между собой: например, по делимости $2$ и $3$ не делят друг друга. Чтобы не загромождать рисунок десятками петель и транзитивных стрелок, рисуют **диаграмму Хассе** — оставляют только самые короткие шаги «снизу вверх» (непосредственное предшествование). Главная экзаменационная тонкость — различать **минимальный** элемент (под ним никого нет, их может быть много) и **наименьший** (он один и лежит строго под *всеми* остальными). А элемент, который вообще ни с кем не связан (изолированный), оказывается одновременно и минимальным, и максимальным.",
      visual: {
        type: "svg",
        caption: "Диаграмма Хассе делимости $x \\mid y$ на множестве $A = \\{2, 3, 4, 5, 6, 12\\}$ (без петель и транзитивных рёбер $2 \\to 12$, $3 \\to 12$): $\\operatorname{Min} = \\{2, 3, 5\\}$, $\\operatorname{Max} = \\{12, 5\\}$, внутренние $\\{4, 6\\}$, изолированный $5$ — и минимальный, и максимальный",
        content: `<svg viewBox="0 0 540 215" width="540" height="215" role="img" aria-label="Диаграмма Хассе отношения делимости на множестве 2, 3, 4, 5, 6, 12">
  <!-- Левая область: диаграмма Хассе -->
  <rect x="6" y="8" width="326" height="199" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1.3"/>
  <text x="169" y="27" fill="#E5E7EB" font-size="11.2" font-weight="700" text-anchor="middle">Диаграмма Хассе: x | y на {2, 3, 4, 5, 6, 12}</text>

  <!-- Рёбра непосредственного предшествования (строго 5 рёбер: 2-4, 2-6, 3-6, 4-12, 6-12) -->
  <line x1="76" y1="160" x2="76" y2="108" stroke="#4b5873" stroke-width="2"/>
  <line x1="76" y1="160" x2="164" y2="108" stroke="#4b5873" stroke-width="2"/>
  <line x1="164" y1="160" x2="164" y2="108" stroke="#4b5873" stroke-width="2"/>
  <line x1="76" y1="108" x2="120" y2="56" stroke="#4b5873" stroke-width="2"/>
  <line x1="164" y1="108" x2="120" y2="56" stroke="#4b5873" stroke-width="2"/>

  <!-- Узел 12 (максимальный) -->
  <circle cx="120" cy="56" r="15" fill="#161b26" stroke="#F59E0B" stroke-width="2.2"/>
  <text x="120" y="60" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">12</text>

  <!-- Узлы 4 и 6 (внутренние) -->
  <circle cx="76" cy="108" r="15" fill="#161b26" stroke="#A78BFA" stroke-width="2"/>
  <text x="76" y="112" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">4</text>

  <circle cx="164" cy="108" r="15" fill="#161b26" stroke="#A78BFA" stroke-width="2"/>
  <text x="164" y="112" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">6</text>

  <!-- Узлы 2 и 3 (минимальные) -->
  <circle cx="76" cy="160" r="15" fill="#161b26" stroke="#34D399" stroke-width="2.2"/>
  <text x="76" y="164" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">2</text>

  <circle cx="164" cy="160" r="15" fill="#161b26" stroke="#34D399" stroke-width="2.2"/>
  <text x="164" y="164" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">3</text>

  <!-- Изолированный узел 5 (и min, и max!) -->
  <rect x="216" y="76" width="104" height="72" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3" stroke-dasharray="4 3"/>
  <circle cx="268" cy="105" r="15" fill="#1c2231" stroke="#F87171" stroke-width="2.2"/>
  <text x="268" y="109" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">5</text>
  <text x="268" y="138" fill="#FCA5A5" font-size="9.8" font-weight="700" text-anchor="middle">Изолированный</text>

  <text x="169" y="195" fill="#9CA3AF" font-size="9.6" text-anchor="middle">Стрелки идут снизу вверх; рёбер 2→12 и 3→12 нет (транзитивны)</text>

  <!-- Правая область: легенда и разбор -->
  <rect x="342" y="8" width="192" height="199" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="438" y="28" fill="#60A5FA" font-size="11.2" font-weight="700" text-anchor="middle">Разбор особых элементов</text>

  <rect x="354" y="38" width="168" height="34" rx="6" fill="rgba(52, 211, 153, 0.14)" stroke="rgba(52, 211, 153, 0.4)" stroke-width="1"/>
  <text x="364" y="52" fill="#6EE7B7" font-size="10.2" font-weight="700">Минимальные (3 шт.):</text>
  <text x="364" y="66" fill="#E5E7EB" font-size="10.2">{2, 3, 5} — снизу никого нет</text>

  <rect x="354" y="79" width="168" height="34" rx="6" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1"/>
  <text x="364" y="93" fill="#FCD34D" font-size="10.2" font-weight="700">Максимальные (2 шт.):</text>
  <text x="364" y="107" fill="#E5E7EB" font-size="10.2">{12, 5} — сверху никого нет</text>

  <rect x="354" y="120" width="168" height="34" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1"/>
  <text x="364" y="134" fill="#A78BFA" font-size="10.2" font-weight="700">Внутренние (2 шт.):</text>
  <text x="364" y="148" fill="#E5E7EB" font-size="10.2">{4, 6} — ни min, ни max</text>

  <rect x="354" y="161" width="168" height="36" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.1"/>
  <text x="364" y="175" fill="#FCA5A5" font-size="10.2" font-weight="700">Наименьший / Наибольший:</text>
  <text x="364" y="189" fill="#E5E7EB" font-size="10">Оба НЕ существуют (5 не сравним)</text>
</svg>`
      },
      formal:
        "1. **Отношение (нестрогого) частичного порядка** $\\preceq$ (в Задачнике — просто «отношение порядка» $R$) на множестве $A$: бинарное отношение, которое одновременно **рефлексивно**, **антисимметрично** и **транзитивно**.\n" +
        "*(Примечание: **строгий порядок** $\\prec$ — например, $x < y$ — антирефлексивен, асимметричен и транзитивен; в Задачнике, № 2.8, нестрогий порядок требует рефлексивности, поэтому $x < y$ не считается отношением порядка в смысле гл. 2.)*\n" +
        "2. **Линейный порядок:** порядок $R$ на $A$, в котором любые два элемента сравнимы: $\\forall x, y \\in A\\ (xRy \\lor yRx)$.\n" +
        "3. **Непосредственное предшествование и диаграмма Хассе:** если $xRy$ и $x \\ne y$, и не существует промежуточного элемента $z \\in A$ ($z \\ne x,\\; z \\ne y$) такого, что $xRz$ и $zRy$, то $x$ непосредственно предшествует $y$. Граф непосредственного предшествования (нарисованный снизу вверх, без петель и транзитивных рёбер) называется **диаграммой Хассе**.\n" +
        "4. **Четыре типа особых элементов** в частично упорядоченном множестве $(A, \\preceq)$:\n" +
        "- **Минимальный** ($a \\in A$): нет другого элемента строго меньше $a$, то есть $\\forall x \\in A\\ (x \\preceq a \\Rightarrow x = a)$ *(может быть несколько)*.\n" +
        "- **Максимальный** ($a \\in A$): нет другого элемента строго больше $a$, то есть $\\forall x \\in A\\ (a \\preceq x \\Rightarrow x = a)$ *(может быть несколько)*.\n" +
        "- **Наименьший** ($a \\in A$): меньше или равен **каждому** элементу $A$, то есть $\\forall x \\in A\\ (a \\preceq x)$ *(не более одного; если существует, он — единственный минимальный)*.\n" +
        "- **Наибольший** ($a \\in A$): больше или равен **каждому** элементу $A$, то есть $\\forall x \\in A\\ (x \\preceq a)$ *(не более одного; если существует, он — единственный максимальный)*.",
      symbolLegend: [
        { symbol: "$x \\preceq y$", meaning: "элемент $x$ предшествует (меньше либо равен) элементу $y$ в порядке $R$" },
        { symbol: "$x \\mid y$", meaning: "«$x$ делит $y$» (существует целое $k$ такое, что $y = k \\cdot x$)" },
        { symbol: "$\\operatorname{Min}(A),\\; \\operatorname{Max}(A)$", meaning: "множества всех минимальных и всех максимальных элементов $A$" }
      ],
      workedExample: {
        title: "Координатный порядок на четверти круга (Задачник, № 2.10 + КР1)",
        problem:
          "На множестве $A = \\{(x, y) \\in \\mathbb{Z}^2 : x^2 + y^2 \\le 9,\\; x \\ge 0,\\; y \\ge 0\\}$ задан координатный порядок $(x_1, y_1) \\preceq (x_2, y_2) \\iff (x_1 \\le x_2 \\land y_1 \\le y_2)$. Найдите все минимальные, максимальные, наименьший и наибольший элементы, а также сумму $|\\operatorname{Min}| + |\\operatorname{Max}|$.",
        answer: "$\\operatorname{Min} = \\{(0, 0)\\}$ (он же наименьший); $\\operatorname{Max} = \\{(0, 3), (2, 2), (3, 0)\\}$ (наибольшего нет); сумма $|\\operatorname{Min}| + |\\operatorname{Max}| = 1 + 3 = 4$."
      },
      steps: [
        {
          action: "Выписываем все целые точки $(x, y)$ с $x \\ge 0, y \\ge 0$ и $x^2 + y^2 \\le 9$ по строкам $x$:\n- $x = 0$: $y^2 \\le 9 \\implies (0,0), (0,1), (0,2), (0,3)$;\n- $x = 1$: $y^2 \\le 8 \\implies (1,0), (1,1), (1,2)$;\n- $x = 2$: $y^2 \\le 5 \\implies (2,0), (2,1), (2,2)$;\n- $x = 3$: $y^2 \\le 0 \\implies (3,0)$.",
          why: "Всего в четверти круга $4 + 3 + 3 + 1 = 11$ целых точек."
        },
        {
          action: "Ищем **минимальные и наименьший**: для каждой точки $(x, y) \\in A$ выполнено $0 \\le x$ и $0 \\le y$, то есть $(0, 0) \\preceq (x, y)$. При этом $(0, 0) \\in A$ ($0^2 + 0^2 = 0 \\le 9$). Значит, $(0, 0)$ — **наименьший** и единственный **минимальный** элемент.",
          why: "Наименьший элемент сравним со всеми сразу, поэтому ни одна другая точка не может быть минимальной."
        },
        {
          action: "Ищем **максимальные** (точки, от которых нельзя сдвинуться ни на $(+1, 0)$ вправо, ни на $(0, +1)$ вверх, оставаясь в $A$). Проверяем верхние точки каждого столбца $x$: $(0, 3)$, $(1, 2)$, $(2, 2)$, $(3, 0)$.",
          why: "У любой более низкой точки $(x, y)$ есть сосед $(x, y + 1) \\in A$ строго выше неё, поэтому она точно не максимальна."
        },
        {
          action: "Проверяем сдвиг вправо $(x + 1, y)$ для четырёх кандидатов:\n- $(0, 3) \\to (1, 3)$: $1^2 + 3^2 = 10 > 9 \\notin A$ $\\implies$ **максимален**;\n- $(1, 2) \\to (2, 2)$: $2^2 + 2^2 = 8 \\le 9 \\in A$ $\\implies$ $(1, 2) \\prec (2, 2)$, **НЕ максимален!**\n- $(2, 2) \\to (3, 2)$: $9 + 4 = 13 > 9 \\notin A$ $\\implies$ **максимален**;\n- $(3, 0) \\to (4, 0)$: $16 > 9 \\notin A$ $\\implies$ **максимален**.",
          why: "Точка $(1, 2)$ — классический капкан: вверх из неё не пройти ($1^2+3^2=10>9$), но вправо есть точка $(2, 2) \\in A$, которая строго больше её в нашем порядке."
        },
        {
          action: "Подводим итог: $\\operatorname{Max} = \\{(0, 3), (2, 2), (3, 0)\\}$ — три попарно несравнимые точки, поэтому **наибольшего элемента не существует**. Сумма $|\\operatorname{Min}| + |\\operatorname{Max}| = 1 + 3 = 4$.",
          why: "Если максимальных элементов больше одного, наибольшего быть не может (он обязан быть больше каждого из них)."
        }
      ],
      traps: [
        {
          title: "Капкан изолированного элемента на делимости",
          detail: "Если в множестве $A$ есть число, которое никого не делит и никем не делится (как $5$ в $\\{2, 3, 4, 5, 6, 12\\}$), оно входит **и в $\\operatorname{Min}(A)$, и в $\\operatorname{Max}(A)$**. Осторожно с формулой внутренних элементов! Число элементов, которые не являются ни минимальными, ни максимальными, равно $|A| - |\\operatorname{Min} \\cup \\operatorname{Max}| = |A| - |\\operatorname{Min}| - |\\operatorname{Max}| + |\\operatorname{Min} \\cap \\operatorname{Max}|$ (изолированный элемент нельзя вычесть дважды!). В нашем примере: $6 - 3 - 2 + 1 = 2$ (это узлы $4$ и $6$)."
        },
        {
          title: "Делимость на множестве $\\mathbb{Z}$ (с отрицательными числами) НЕ является порядком (Задачник, № 2.8)",
          detail: "На $\\mathbb{N}$ отношение «$x$ делит $y$» — порядок, а на $\\mathbb{Z}$ нарушается **антисимметричность**: $2 \\mid (-2)$ и $(-2) \\mid 2$, но $2 \\ne -2$!"
        },
        {
          title: "«Единственный минимальный элемент $\\Rightarrow$ наименьший» верно ТОЛЬКО для конечных множеств",
          detail: "На конечном частично упорядоченном множестве единственный минимальный элемент действительно обязан быть наименьшим. На бесконечном — нет! Например, на $\\mathbb{Z} \\cup \\{a\\}$ с обычным порядком на $\\mathbb{Z}$ и изолированным элементом $a$: $a$ — единственный минимальный элемент, но он не сравним ни с одним целым числом и не является наименьшим."
        }
      ],
      selfCheck: {
        question: "На множестве $A = \\{2, 3, 4, 5, 6, 12\\}$ с порядком делимости $x \\mid y$ назовите множества $\\operatorname{Min}(A)$, $\\operatorname{Max}(A)$ и внутренние элементы (ни min, ни max).",
        answer: "$\\operatorname{Min}(A) = \\{2, 3, 5\\}$, $\\operatorname{Max}(A) = \\{12, 5\\}$, внутренние элементы — $\\{4, 6\\}$ (элемент $5$ изолирован, поэтому он одновременно и минимальный, и максимальный; наименьшего и наибольшего нет)."
      }
    }
  ]
});
