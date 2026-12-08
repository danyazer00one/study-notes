/**
 * Язык Си — Лекция 9: Структуры, выравнивание памяти, модули .h/.c и CIRCLE_ARRAY.
 * Категория: lecture.
 */
window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "c-09",
  subjectId: "c_lang",
  category: "lecture",
  number: 9,
  title: "Лекция 9. Структуры, выравнивание памяти, модули .h/.c и `CIRCLE_ARRAY`",
  summary:
    "Пользовательские типы `struct` и `typedef struct`, передача структур по указателю (`const T*`), вложенная структура `CIRCLE`, выравнивание памяти (`sizeof` и padding), многофайловые проекты `.h`/`.c` со стражами включения, динамический массив `CIRCLE_ARRAY` и геометрические предикаты.",
  tags: [
    "struct",
    "typedef",
    "указатели",
    "выравнивание",
    "padding",
    "sizeof",
    "модули",
    "include guard",
    "CIRCLE_ARRAY",
    "динамическая память"
  ],
  sources: [
    "Zoom-запись 2026-12-05 (Лекция 9: Структуры, 4 части)",
    "CC уник/dz_circle_array/point.h",
    "CC уник/dz_circle_array/circle.h",
    "CC уник/dz_circle_array/circle_array.h"
  ],
  cards: [
    {
      id: "c-09-c1",
      kind: "definition",
      title: "Структуры (`struct` и `typedef struct`), инициализация и доступ через `.` и `->`",
      prereqs: [
        {
          text: "Указатель хранит адрес памяти; унарные `&` (взять адрес) и `*` (разыменовать)",
          termId: "pointer"
        },
        {
          text: "Массив хранит элементы только одного типа, а для разнотипных полей нужна структура"
        }
      ],
      intuition:
        "Когда нужно хранить вместе разнотипные данные об одном объекте — например, координаты точки `x` и `y`, или ФИО, группу и оценку студента — обычного массива не хватает. Структура (`struct`) склеивает несколько переменных разных типов в единый пользовательский тип данных. В языке Си у структур нет собственных методов (в отличие от классов C++), поэтому корректно говорить **«экземпляр структуры»**, а не «переменная структуры». Важно различать два шага: объявление типа `typedef struct ...` память в ОЗУ **не выделяет** — оно лишь описывает чертёж; реальные байты выделяются только при создании экземпляра `POINT p;`.",
      visual: {
        type: "html",
        caption: "Объявление типа `POINT`, варианты инициализации и приоритет операторов `.`, `->`, `*`, `&`",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.55;"><code>// 1. Объявление типа (память НЕ выделяется)
typedef struct Point {
    double x, y;
} POINT;                      // псевдоним КАПСОМ, как FILE

// 2. Создание экземпляров (память выделяется на стеке)
POINT p1 = { 3, 4 };          // p1.x = 3.0, p1.y = 4.0
POINT p2 = { 0 };             // частичная инициализация: x = 0.0, y = 0.0
POINT *ptr = &amp;p1;             // указатель на экземпляр p1

// 3. Доступ к полям и приоритет операций: () &gt; . , -&gt; &gt; * , &amp;
double a = p1.x;              // через экземпляр: точка .
double b = ptr-&gt;x;            // через указатель: стрелка -&gt;
double c = (*ptr).x;          // эквивалент ptr-&gt;x (скобки ОБЯЗАТЕЛЬНЫ!)
double d = (&amp;p1)-&gt;y;          // эквивалент p1.y
scanf("%lf%lf", &amp;ptr-&gt;x, &amp;ptr-&gt;y); // скобки НЕ нужны: -&gt; сильнее &amp;</code></pre>`
      },
      formal:
        "Общий синтаксис объявления структуры с псевдонимом:\n" +
        "`typedef struct Tag { T1 field1; T2 field2; } ALIAS;`\n" +
        "- `Tag` после `struct` — это **тег структуры**, а не самостоятельное имя типа: без `typedef` в чистом Си нужно писать `struct Point p;`, а не `Point p;`.\n" +
        "- Псевдоним `ALIAS` по соглашению курса пишут **КАПСОМ** (`POINT`, `CIRCLE`, по образцу стандартного `FILE`).\n" +
        "- В чистом Си структура **не может быть пустой** (должно быть хотя бы одно поле).\n" +
        "- Доступ к полю: `obj.field` для экземпляра и `ptr->field` для указателя, где по определению `ptr->field` $\\equiv$ `(*ptr).field`, а `(&obj)->field` $\\equiv$ `obj.field`.\n" +
        "- Приоритет операций: `()` $>$ `.` и `->` $>$ унарные `*` и `&`.",
      symbolLegend: [
        { symbol: "`struct Point`", meaning: "полное имя типа через тег `Point` в чистом Си" },
        { symbol: "`POINT`", meaning: "короткий псевдоним типа, созданный через `typedef`" },
        { symbol: "`.`", meaning: "оператор доступа к полю экземпляра структуры" },
        { symbol: "`->`", meaning: "оператор доступа к полю через указатель на структуру" },
        { symbol: "`(*p).x`", meaning: "разыменование указателя `p` и взятие поля `x` (то же, что `p->x`)" },
        { symbol: "`&p->x`", meaning: "адрес поля `x`, так как `->` выполняется раньше унарного `&`" },
        { symbol: "`{ 0 }`", meaning: "частичная инициализация: первое поле `0`, остальные обнуляются автоматически" }
      ],
      workedExample: {
        title: "Разбор инициализации и приоритета операторов на `POINT`",
        problem:
          "Дано: `POINT a = { 3, 4 };`, `POINT b = { 0 };`, `POINT* p = &a;`. Проверить, какие выражения корректны и чему они равны: `b.y`, `(*p).x`, `*p.x`, `&p->y`, а также как в `scanf_point(POINT* p)` прочитать координаты с клавиатуры.",
        answer:
          "`b.y == 0.0`, `(*p).x == 3.0`, `*p.x` — ошибка компиляции, `&p->y` — адрес `double*` на поле `a.y`, ввод делается через `scanf(\"%lf%lf\", &p->x, &p->y);`."
      },
      steps: [
        {
          action: "Проверяем инициализацию `POINT a = { 3, 4 };` и `POINT b = { 0 };`.",
          why: "Поля заполняются строго в порядке объявления внутри `struct Point`: `a.x = 3.0`, `a.y = 4.0`. При частичной инициализации `{ 0 }` первое поле получает `0.0`, а все неуказанные поля Си гарантированно заполняет нулями — значит `b.y == 0.0`."
        },
        {
          action: "Сравниваем `(*p).x` и `*p.x` при `POINT* p = &a;`.",
          why: "У оператора `.` приоритет выше, чем у унарного `*`. Поэтому `*p.x` компилятор читает как `*(p.x)`, а у указателя `p` нет поля `x` — получаем ошибку компиляции. Со скобками `(*p).x` сначала разыменовывает `p` в экземпляр `a`, затем берёт `a.x = 3.0`. Запись `p->x` делает то же самое короче."
        },
        {
          action: "Разбираем выражение `&p->y` без скобок.",
          why: "Приоритет `->` выше, чем у унарного `&`. Компилятор автоматически группирует это как `&(p->y)`: сначала через указатель `p` находит поле `a.y` типа `double`, затем берёт его адрес и получает тип `double*`."
        },
        {
          action: "Проверяем чтение координат в `scanf_point(POINT* p)` через `scanf(\"%lf%lf\", &p->x, &p->y);`.",
          why: "Функция `scanf` не знает о пользовательском типе `POINT` и не умеет читать структуру целиком; ей нужны адреса конкретных `double`-полей. Выражения `&p->x` и `&p->y` имеют тип `double*`, а для `double` спецификатор `scanf` — именно `%lf`."
        },
        {
          action: "Проверяем цепочку с вложенным полем `&p->center.x` (для `CIRCLE* p`).",
          why: "Операторы `->` и `.` имеют одинаковый приоритет и выполняются слева направо, оба сильнее `&`. Поэтому компилятор читает `&( (p->center).x )` без единой пары скобок."
        }
      ],
      traps: [
        {
          title: "Забытое слово `typedef` перед `struct`",
          detail:
            "Если написать `struct Point { double x, y; } POINT;` без `typedef`, то `POINT` станет не именем типа, а **глобальной переменной** (экземпляром структуры)! Дальнейшие попытки писать `POINT a;` сломают компиляцию."
        },
        {
          title: "Попытка создать пустую структуру или пропустить первое поле",
          detail:
            "В чистом Си (в отличие от C++) `struct Empty {};` запрещено. Нельзя также пропустить первое поле при инициализации вроде `{ , 4 }` — можно опускать только хвост списка."
        },
        {
          title: "Попытка передать структуру целиком в `scanf`",
          detail:
            "Запись `scanf(\"%lf%lf\", &p);` неверна: `scanf` не умеет раскладывать значения по полям структуры (да ещё между полями бывает выравнивание). Читать и печатать структуру нужно строго по полям."
        }
      ],
      selfCheck: {
        question:
          "Что именно создаст строка `struct Point { double x, y; } POINT;` без слова `typedef`, и почему в `scanf(\"%lf\", &p->x)` не нужны скобки вокруг `p->x`?",
        answer:
          "Без `typedef` идентификатор `POINT` объявит **переменную (экземпляр)** типа `struct Point`, а не псевдоним типа. Скобки в `&p->x` не нужны, потому что приоритет оператора `->` выше, чем у унарного `&`, и компилятор сам читает выражение как `&(p->x)`."
      }
    },
    {
      id: "c-09-c2",
      kind: "algorithm",
      title: "Передача структур по указателю (`const POINT*` vs `POINT*`) и вложенная структура `CIRCLE`",
      prereqs: [
        {
          text: "Указатель позволяет передавать адрес оригинала вместо копирования данных",
          termId: "pointer"
        },
        {
          text: "Висячий указатель возникает, если ссылаться на локальную переменную после выхода из блока",
          termId: "dangling-pointer"
        }
      ],
      intuition:
        "Если передавать структуру в функцию по значению (`void print_point(POINT p)`), Си при каждом вызове скопирует в стек все её байты целиком — на больших структурах это тратит и память, и время. Поэтому в курсе действует железное правило: **передавать структуры в функции по указателю** — `const T*`, если функция только читает поля, и `T*`, если меняет их. (Для крошечной структуры из одного `char` указатель на 8 байт действительно крупнее, но единая привычка бережёт от ошибок на реальных структурах.) Вложенная структура `CIRCLE` содержит поле `POINT center;` прямо внутри себя: внешний указатель `CIRCLE* p` **не делает** поле `center` указателем, поэтому к координате идём сначала по стрелке, а потом через точку: `p->center.x`.",
      visual: {
        type: "html",
        caption: "Контраст: поле-объект `POINT center;` (как в `circle.h`) против поля-указателя `POINT* center;`",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Сравнение поля-объекта и поля-указателя внутри CIRCLE">
  <rect x="8" y="8" width="254" height="174" rx="10" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="135" y="28" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">1. Поле-объект: POINT center;</text>
  <rect x="24" y="42" width="222" height="72" rx="8" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="135" y="59" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">center (POINT внутри CIRCLE)</text>
  <rect x="36" y="68" width="94" height="34" rx="6" fill="#0d111a" stroke="#262e40"/>
  <text x="83" y="89" fill="#E5E7EB" font-size="11" text-anchor="middle">x = 1.0</text>
  <rect x="140" y="68" width="94" height="34" rx="6" fill="#0d111a" stroke="#262e40"/>
  <text x="187" y="89" fill="#E5E7EB" font-size="11" text-anchor="middle">y = 2.0</text>
  <rect x="24" y="122" width="222" height="28" rx="6" fill="#0d111a" stroke="#262e40"/>
  <text x="135" y="140" fill="#E5E7EB" font-size="11" text-anchor="middle">radius = 3.0 (double)</text>
  <text x="135" y="170" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Доступ: p-&gt;center.x | Адрес: &amp;p-&gt;center</text>

  <rect x="278" y="8" width="254" height="174" rx="10" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="405" y="28" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">2. Поле-указатель: POINT* center;</text>
  <rect x="294" y="42" width="222" height="34" rx="6" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="405" y="63" fill="#FDE68A" font-size="11" text-anchor="middle">center (адрес 8 Б: 0x3F00)</text>
  <line x1="405" y1="76" x2="405" y2="100" stroke="#F59E0B" stroke-width="1.6"/>
  <polygon points="405,104 400,95 410,95" fill="#F59E0B"/>
  <rect x="294" y="106" width="222" height="44" rx="6" fill="#0d111a" stroke="#F87171" stroke-dasharray="4 3"/>
  <text x="405" y="124" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">Отдельная память (стек или куча)</text>
  <text x="405" y="141" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Нужно выделять и освобождать вручную</text>
  <text x="405" y="170" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Доступ: p-&gt;center-&gt;x | Уже POINT*</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>typedef struct Circle {
    POINT center;       // вложенный экземпляр (16 байт прямо внутри)
    double radius;      // ещё 8 байт -&gt; итого sizeof(CIRCLE) == 24
} CIRCLE;

void print_circle(const CIRCLE* p) {
    printf("Center: ");
    print_point(&amp;p-&gt;center);          // p-&gt;center это POINT -&gt; берём &amp;
    printf("Radius: %.2lf\n", p-&gt;radius);
}
void scanf_circle(CIRCLE* p) {
    scanf("%lf%lf%lf", &amp;p-&gt;center.x, &amp;p-&gt;center.y, &amp;p-&gt;radius);
}</code></pre>`
      },
      formal:
        "Правило выбора операторов `.`, `->` и `&` при работе со структурами:\n" +
        "1. **Константность параметра:** если функция не изменяет структуру — пишем `const T* p` (защита от случайной правки полей); если изменяет — `T* p`.\n" +
        "2. **Плоская инициализация вложенной структуры:** `CIRCLE c = { 1, 2, 3 };` заполняет поля подряд в порядке объявления (`c.center.x = 1`, `c.center.y = 2`, `c.radius = 3`).\n" +
        "3. **Выбор `.` или `->`:** смотрим на тип выражения **слева** от оператора. Если слева указатель (`CIRCLE*`) — ставим `->`; если слева сам экземпляр (`POINT`) — ставим `.`.\n" +
        "4. **Нужен ли `&`:** смотрим на сигнатуру вызываемой функции. Если она ждёт указатель (`const POINT*`, `double*`), а у нас на руках экземпляр (`p->center`, `p->center.x`) — берём `&`. Если у нас уже указатель — `&` не ставим.",
      symbolLegend: [
        { symbol: "`const POINT* p`", meaning: "указатель только на чтение: менять `*p` внутри функции компилятор запретит" },
        { symbol: "`POINT* p`", meaning: "указатель на изменяемую точку (нужен, например, для `scanf_point`)" },
        { symbol: "`POINT center;`", meaning: "поле-объект: память под `x, y` встроена внутрь `CIRCLE`" },
        { symbol: "`POINT* center;`", meaning: "поле-указатель: хранит только адрес, память под точку нужно выделять отдельно" },
        { symbol: "`&p->center`", meaning: "адрес вложенного поля `center` (тип `const POINT*` или `POINT*`)" },
        { symbol: "`&p->center.x`", meaning: "адрес координаты `x` внутри вложенного поля (тип `double*`)" }
      ],
      workedExample: {
        title: "Разбор цепочки типов в `print_circle(&c)` и `scanf_circle(&c)`",
        problem:
          "В `main` объявлена окружность `CIRCLE c = { 1, 2, 3 };`. Разобрать, почему в `print_circle(&c)` внутри вызывается `print_point(&p->center)`, в `scanf_circle(&c)` пишется `&p->center.x`, и как изменился бы доступ, если бы в `CIRCLE` было поле-указатель `POINT* center;`.",
        answer:
          "При поле-объекте `POINT center;`: для `print_point` передаём `&p->center`, для `scanf` — `&p->center.x`. При поле-указателе `POINT* center;`: для `print_point` передаётся просто `p->center` (без `&`), а для `scanf` — `&p->center->x` (через две стрелки)."
      },
      steps: [
        {
          action: "Разбираем плоскую инициализацию `CIRCLE c = { 1, 2, 3 };`.",
          why: "Первым полем `CIRCLE` идёт `POINT center` (два `double`: `x` и `y`), вторым — `double radius`. Поэтому числа `1`, `2`, `3` раскладываются строго по порядку: `c.center.x = 1.0`, `c.center.y = 2.0`, `c.radius = 3.0`."
        },
        {
          action: "Передаём `c` в `print_circle(&c)`.",
          why: "`c` — экземпляр типа `CIRCLE`, а функция `print_circle(const CIRCLE* p)` ждёт указатель. Берём адрес `&c`, чтобы не копировать 24 байта структуры, а `const` гарантирует, что `print_circle` ничего не изменит."
        },
        {
          action: "Внутри `print_circle` разбираем тип выражения `&p->center` по слоям («матрёшка»).",
          why: "1) `p` имеет тип `const CIRCLE*` (указатель $\\implies$ ставим `->`). 2) `p->center` имеет тип `const POINT` (это уже сам экземпляр, а не указатель). 3) Функция `print_point(const POINT* p)` ждёт указатель $\\implies$ берём адрес `&p->center` и получаем `const POINT*`."
        },
        {
          action: "Внутри `scanf_circle(CIRCLE* p)` разбираем `&p->center.x`.",
          why: "1) `p` — `CIRCLE*` $\\implies$ `p->center` даёт экземпляр `POINT`. 2) Раз `p->center` — экземпляр, а не указатель, идём к полю через точку: `p->center.x` имеет тип `double`. 3) `scanf` ждёт `double*` $\\implies$ берём адрес `&p->center.x` (скобки не нужны, так как `->` и `.` сильнее `&`)."
        },
        {
          action: "Сравниваем с гипотетическим полем-указателем `POINT* center;`.",
          why: "Тогда `p->center` уже имеет тип `POINT*`: в `print_point(p->center)` амперсанд `&` стал бы лишним, а к `x` пришлось бы идти через вторую стрелку `p->center->x` (и `&p->center->x` для `scanf`). Главный минус: при создании `CIRCLE c;` под точку память не выделится — если привязать указатель к локальной переменной, получим висячий указатель, а если выделить в куче — придётся вручную вызывать `free`."
        }
      ],
      traps: [
        {
          title: "Двойная стрелка `p->center->x` для обычного вложенного поля",
          detail:
            "Если `p` — указатель `CIRCLE*`, это не превращает вложенное поле `POINT center;` в указатель. После `p->center` стоит уже сам объект `POINT`, поэтому дальше нужна точка `.x`, а не `->x`."
        },
        {
          title: "Забытый `&` при передаче вложенной структуры в `print_point`",
          detail:
            "Запись `print_point(p->center);` не скомпилируется: `p->center` имеет тип `POINT`, а функция требует `const POINT*`. Правильно: `print_point(&p->center);`."
        },
        {
          title: "Конфликт имён функций для разных структур",
          detail:
            "В чистом Си нет перегрузки функций (в отличие от C++). Поэтому после появления `CIRCLE` функцию `is_equal` для точек пришлось переименовать в `is_equal_point`, а для окружностей завести отдельную `is_equal_circle`."
        }
      ],
      selfCheck: {
        question:
          "Дано `const CIRCLE* p`, где внутри `CIRCLE` объявлено поле-объект `POINT center;`. Назовите точный тип каждого выражения: `p`, `p->center`, `&p->center`, `p->center.x`, `&p->center.x`.",
        answer:
          "`p` — `const CIRCLE*`; `p->center` — `const POINT`; `&p->center` — `const POINT*`; `p->center.x` — `const double`; `&p->center.x` — `const double*`."
      }
    },
    {
      id: "c-09-c3",
      kind: "theorem",
      title: "Размер структуры (`sizeof`) и выравнивание памяти (alignment / padding)",
      prereqs: [
        {
          text: "Выравнивание и добавочные байты (padding) в структурах",
          termId: "struct-padding"
        },
        {
          text: "Размеры базовых типов: `char` (1 Б), `short` (2 Б), `int` (4 Б), `double` (8 Б)"
        }
      ],
      intuition:
        "Если сложить размеры полей `short` (2) + `int` (4) + `double` (8), получится 14 байт — но `sizeof` возвращает **16**, а если просто переставить те же самые три поля в порядке `int`, `double`, `short`, размер внезапно вырастает до **24 байт**! Причина — компромисс **скорость против памяти**: процессор и диспетчер памяти эффективно читают базовый тип размера $k$ байт только с адреса, кратного $k$. Чтобы поля не «пересекали» границы машинных слов и чтобы корректно работала адресная арифметика в массивах структур, компилятор вставляет между полями и в самом конце структуры пустые байты-прокладки (padding).",
      visual: {
        type: "svg",
        caption: "Живой эксперимент лекции: одна и та же тройка типов `short`, `int`, `double` занимает 16 байт или 24 байта в зависимости от порядка полей",
        content: `<svg viewBox="0 0 540 250" width="540" height="250" role="img" aria-label="Сравнение выравнивания 16 байт против 24 байт">
  <text x="16" y="22" fill="#6EE7B7" font-size="12" font-weight="700">Вариант А: struct Test { short a; int b; double c; }  →  sizeof = 16 байт</text>
  <text x="16" y="38" fill="#9CA3AF" font-size="10.5">Сумма полей: 2 + 4 + 8 = 14 Б, добавлено всего 2 Б padding (адреса кратны 2, 4, 8)</text>

  <rect x="16" y="48" width="42" height="44" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="37" y="68" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">a</text>
  <text x="37" y="83" fill="#9CA3AF" font-size="9.5" text-anchor="middle">0..1</text>

  <rect x="62" y="48" width="42" height="44" rx="5" fill="#161b26" stroke="#F87171" stroke-dasharray="4 3"/>
  <text x="83" y="68" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">PAD</text>
  <text x="83" y="83" fill="#9CA3AF" font-size="9.5" text-anchor="middle">2..3</text>

  <rect x="108" y="48" width="84" height="44" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
  <text x="150" y="68" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">b (int, 4B)</text>
  <text x="150" y="83" fill="#9CA3AF" font-size="9.5" text-anchor="middle">4..7</text>

  <rect x="196" y="48" width="168" height="44" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="280" y="68" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">c (double, 8B)</text>
  <text x="280" y="83" fill="#9CA3AF" font-size="9.5" text-anchor="middle">8..15</text>

  <rect x="374" y="54" width="150" height="32" rx="6" fill="#0d111a" stroke="#34D399"/>
  <text x="449" y="74" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Итого: 16 Б (кратно 8)</text>

  <line x1="16" y1="110" x2="524" y2="110" stroke="#262e40" stroke-width="1"/>

  <text x="16" y="132" fill="#FCA5A5" font-size="12" font-weight="700">Вариант Б: struct Test { int b; double c; short a; }  →  sizeof = 24 байта</text>
  <text x="16" y="148" fill="#9CA3AF" font-size="10.5">Те же 14 Б данных, но 4 Б пустоты до double + 6 Б в хвосте = 10 Б потерь!</text>

  <rect x="16" y="158" width="82" height="44" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
  <text x="57" y="178" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">b (int)</text>
  <text x="57" y="193" fill="#9CA3AF" font-size="9.5" text-anchor="middle">0..3</text>

  <rect x="102" y="158" width="82" height="44" rx="5" fill="#161b26" stroke="#F87171" stroke-dasharray="4 3"/>
  <text x="143" y="178" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">PAD (4B)</text>
  <text x="143" y="193" fill="#9CA3AF" font-size="9.5" text-anchor="middle">4..7</text>

  <rect x="188" y="158" width="164" height="44" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="270" y="178" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">c (double, 8B)</text>
  <text x="270" y="193" fill="#9CA3AF" font-size="9.5" text-anchor="middle">8..15</text>

  <rect x="356" y="158" width="42" height="44" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="377" y="178" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">a</text>
  <text x="377" y="193" fill="#9CA3AF" font-size="9.5" text-anchor="middle">16..17</text>

  <rect x="402" y="158" width="122" height="44" rx="5" fill="#161b26" stroke="#F87171" stroke-dasharray="4 3"/>
  <text x="463" y="178" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">TAIL PAD (6B)</text>
  <text x="463" y="193" fill="#9CA3AF" font-size="9.5" text-anchor="middle">18..23</text>

  <text x="270" y="226" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Печать адресов %p в лекции для Варианта Б: &amp;t.b = ...D8, &amp;t.c = ...E0 (+8), &amp;t.a = ...E8 (+8)</text>
  <text x="270" y="242" fill="#A78BFA" font-size="10.5" text-anchor="middle">Выравнивание структуры = max выравнивание её ВСТРОЕННЫХ базовых типов (для ARR_TEST с char[4] это 1!)</text>
</svg>`
      },
      formal:
        "Три правила выравнивания структур (по умолчанию на x86-64):\n" +
        "1. **Смещение каждого поля** (offset от начала структуры) обязано быть кратно его собственному выравниванию: `char` — $1$, `short` — $2$, `int` — $4$, `double` и указатели — $8$.\n" +
        "2. **Выравнивание всей структуры** $A(S)$ равно максимуму выравниваний её **встроенных базовых типов** (не `sizeof` вложенного массива или вложенной структуры, а именно максимального базового скаляра внутри!).\n" +
        "3. **Итоговый `sizeof(S)`** округляется вверх до ближайшего числа, кратного $A(S)$ (хвостовой padding).\n\n" +
        "Сводка живых экспериментов из лекции:\n" +
        "- `{ int a; int b; int c; }` $\\to 4 + 4 + 4 = \\mathbf{12}$ Б.\n" +
        "- `{ int a; int b; double c; }` $\\to 4 + 4 + 8 = \\mathbf{16}$ Б.\n" +
        "- `{ short a; int b; double c; }` $\\to 2 + \\text{pad}(2) + 4 + 8 = \\mathbf{16}$ Б.\n" +
        "- `{ int b; double c; short a; }` $\\to 4 + \\text{pad}(4) + 8 + 2 + \\text{pad}(6) = \\mathbf{24}$ Б.\n" +
        "- `ARR_TEST` (`char s[4]`) + `char c1` $\\to 4 + 1 = \\mathbf{5}$ Б (выравнивание по `char` $= 1$).\n" +
        "- `short s[4]` (8 Б) + `char c1` $\\to 8 + 1 + \\text{pad}(1) = \\mathbf{10}$ Б (выравнивание по `short` $= 2$).\n" +
        "- `int s[4]` (16 Б) + `char c1` $\\to 16 + 1 + \\text{pad}(3) = \\mathbf{20}$ Б (выравнивание по `int` $= 4$).\n" +
        "- `short s[4]` (8 Б) + `double c1` $\\to 8 + 8 = \\mathbf{16}$ Б (выравнивание по `double` $= 8$).",
      symbolLegend: [
        { symbol: "`sizeof(T)`", meaning: "размер типа или экземпляра в байтах (включая все padding-байты)" },
        { symbol: "$A(S)$", meaning: "выравнивание структуры — максимум выравниваний её встроенных базовых типов" },
        { symbol: "`padding`", meaning: "пустые байты, вставленные компилятором между полями для кратности адресов" },
        { symbol: "`trailing padding`", meaning: "пустые байты в конце структуры, чтобы размер был кратен $A(S)$" },
        { symbol: "`%p`", meaning: "спецификатор `printf` для печати шестнадцатеричного адреса поля" }
      ],
      workedExample: {
        title: "Числовой тест: почему массив структур ломается без выравнивания по 8",
        problem:
          "Проверить на десятичных адресах из лекции: почему нельзя сжать `struct Test { short a; int b; double c; }` до 14 байт (начиная с адреса 42), и почему `ARR_TEST2 { ARR_TEST p; char c1; }` весит 5, 10 или 20 байт при замене типа массива `s[4]`.",
        answer:
          "При размере 14 байт и старте на 42 второй элемент массива начинается на 56, и его поля `int` (58) и `double` (62) теряют кратность 4 и 8. При старте на 40 и размере 16 второй элемент стартует на 56 (кратно 8), и все поля выровнены. Для `ARR_TEST2` размер равен 5 (`char`), 10 (`short`), 20 (`int`)."
      },
      steps: [
        {
          action: "Пробуем «упаковать» `{ short a; int b; double c; }` в 14 байт с адреса `42` (как разобрали на лекции).",
          why: "Для 0-го элемента адреса кажутся удачными: `a` на `42` (кратно 2), `b` на `44` (кратно 4), `c` на `48` (кратно 8), конец на `55`. Всего ровно $2 + 4 + 8 = 14$ байт без единой дырки."
        },
        {
          action: "Ставим вплотную 1-й элемент массива структур начиная с адреса `56` ($42 + 14 = 56$).",
          why: "`a` (`short`) попадает на `56` (кратно 2 — пока ОК), `b` (`int`) попадает на $56 + 2 = \\mathbf{58}$ (НЕ кратно 4 — нарушение выравнивания!), `c` (`double`) попадает на $58 + 4 = \\mathbf{62}$ (НЕ кратно 8 — нарушение!)."
        },
        {
          action: "Применяем правила компилятора: старт с адреса, кратного 8 (`40`), и `sizeof = 16`.",
          why: "0-й элемент: `a` на `40` (кратно 2), 2 байта padding (`42..43`), `b` на `44` (кратно 4), `c` на `48` (кратно 8). 1-й элемент начинается на $40 + 16 = \\mathbf{56}$ (кратно 8): `a` на `56`, `b` на `60` (кратно 4), `c` на `64` (кратно 8). Каждый следующий элемент идеально выровнен."
        },
        {
          action: "Проверяем вложенный массив `ARR_TEST { char s[4]; }` + `char c1` в `ARR_TEST2`.",
          why: "Хотя `sizeof(ARR_TEST) == 4`, максимальный **встроенный** базовый тип внутри — `char` (выравнивание $1$). Поэтому `ARR_TEST2` имеет выравнивание $A = \\max(1, 1) = 1$, и сумма $4 + 1 = \\mathbf{5}$ байт не округляется."
        },
        {
          action: "Меняем тип массива на `short s[4]` (8 Б), затем на `int s[4]` (16 Б) при том же `char c1`.",
          why: "Для `short s[4]`: $A = \\max(2, 1) = 2$; $8 + 1 = 9$, округляем вверх до кратности 2 $\\implies \\mathbf{10}$ байт. Для `int s[4]`: $A = \\max(4, 1) = 4$; $16 + 1 = 17$, округляем вверх до кратности 4 $\\implies \\mathbf{20}$ байт."
        }
      ],
      traps: [
        {
          title: "Выравнивание по `sizeof` вложенной структуры вместо базового типа",
          detail:
            "Частая ошибка на зачёте: «раз `ARR_TEST` занимает 4 байта, то `ARR_TEST` + `char` округлится до 8». Нет! Выравнивание массива и структуры определяется максимальным **встроенным** типом внутри (`char` $\\implies 1$), поэтому ответ ровно 5."
        },
        {
          title: "Забытый хвостовой padding (`int, double, short` = 18 вместо 24)",
          detail:
            "Даже если все поля уже расставлены (`0..3` `int`, `4..7` pad, `8..15` `double`, `16..17` `short`), итоговый размер `18` не кратен $8$, поэтому компилятор дописывает 6 байт в хвост до `24`."
        },
        {
          title: "Настройка выравнивания в проекте",
          detail:
            "Выравнивание можно переопределить флагами компилятора (в свойствах проекта Visual Studio или Makefile), но уменьшение выравнивания замедляет доступ к памяти — без веской причины (сетевые протоколы, бинарные заголовки) стандартное выравнивание не отключают."
        }
      ],
      selfCheck: {
        question:
          "Чему равен `sizeof` структуры `struct S { char a; double b; char c; };` и как уменьшить её размер до 16 байт, не удаляя ни одного поля?",
        answer:
          "В исходном порядке: `a` (`0`), 7 Б padding (`1..7`), `b` (`8..15`), `c` (`16`), 7 Б trailing padding (`17..23`) $\\implies \\mathbf{24}$ байта. Если переставить поля как `{ double b; char a; char c; }` (или `{ char a; char c; double b; }`), два `char` лягут рядом, и размер станет ровно **16 байт**."
      }
    },
    {
      id: "c-09-c4",
      kind: "definition",
      title: "Многофайловый проект (`.h` и `.c`), единица трансляции и стражи включения",
      prereqs: [
        {
          text: "Страж включения защищает заголовочный файл от повторной подстановки",
          termId: "include-guard"
        },
        {
          text: "Препроцессор буквально копирует содержимое `#include` в `.c`-файл ещё до начала компиляции"
        }
      ],
      intuition:
        "Реальные программы на Си не держат в одном длинном файле: логику разбивают на модули — пары файлов с одинаковым именем, например `point.h` + `point.c`, `circle.h` + `circle.c`, `circle_array.h` + `circle_array.c`. В `.h` (заголовочный файл) кладут только «контракт» модуля: объявления типов, прототипы функций и общие макросы. В `.c` кладут реализации функций. Каждая такая пара образует **единицу трансляции**: компилятор по отдельности превращает каждый `.c` в объектный файл (`.obj`/`.o`), а компоновщик склеивает их в итоговую программу. Когда модули зависят друг от друга (`circle_array.h` $\\to$ `circle.h` $\\to$ `point.h`), один и тот же `.h` может попасть в `.c` дважды — от ошибки переопределения спасают **стражи включения**.",
      visual: {
        type: "svg",
        caption: "Граф включений проекта `dz_circle_array` и защита `point.h` от транзитивного двойного включения",
        content: `<svg viewBox="0 0 540 235" width="540" height="235" role="img" aria-label="Граф включений main.c, circle_array.h, circle.h, point.h со стражами включения">
  <defs>
    <marker id="arrBlue" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#60A5FA"/>
    </marker>
    <marker id="arrCoral" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#F87171"/>
    </marker>
    <marker id="arrMint" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#34D399"/>
    </marker>
  </defs>

  <rect x="18" y="16" width="112" height="40" rx="8" fill="#1c2231" stroke="#34D399" stroke-width="1.6"/>
  <text x="74" y="40" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">main.c</text>

  <rect x="180" y="16" width="144" height="40" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="252" y="34" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">circle_array.h</text>
  <text x="252" y="49" fill="#9CA3AF" font-size="9.5" text-anchor="middle">#pragma once</text>

  <rect x="378" y="16" width="136" height="40" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="446" y="34" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">circle.h</text>
  <text x="446" y="49" fill="#9CA3AF" font-size="9.5" text-anchor="middle">#pragma once</text>

  <rect x="180" y="102" width="144" height="46" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.7"/>
  <text x="252" y="121" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">point.h</text>
  <text x="252" y="138" fill="#FDE68A" font-size="9.5" text-anchor="middle">#ifndef POINT_H</text>

  <line x1="130" y1="36" x2="176" y2="36" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#arrBlue)"/>
  <line x1="324" y1="36" x2="374" y2="36" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#arrBlue)"/>
  <path d="M 446 56 L 446 125 L 328 125" fill="none" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#arrBlue)"/>

  <path d="M 74 56 L 74 125 L 176 125" fill="none" stroke="#F87171" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#arrCoral)"/>
  <text x="122" y="116" fill="#FCA5A5" font-size="10" text-anchor="middle">2-й #include</text>

  <rect x="18" y="168" width="504" height="54" rx="8" fill="#0d111a" stroke="#262e40"/>
  <text x="270" y="187" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">Как срабатывает страж в point.h (переносимый стандарт C):</text>
  <text x="270" y="206" fill="#34D399" font-size="11" text-anchor="middle">1-й раз: POINT_H не определён → #define POINT_H + код  |  2-й раз: уже определён → ПРОПУСК</text>
</svg>`
      },
      formal:
        "Правила организации многофайлового проекта на Си:\n" +
        "- `#include \"point.h\"` (двойные кавычки) — поиск сначала в каталоге проекта (свои заголовки); `#include <stdio.h>` (угловые скобки) — поиск в системных каталогах компилятора.\n" +
        "- **Что кладётся в `.h`:** объявления структур (`typedef struct ...`), прототипы функций, общие `#define`-макросы. Реализации (тела функций) живут строго в `.c`.\n" +
        "- **Запрет `#include \"*.c\"`:** подключать `.c`-файлы через `#include` нельзя — тела функций попадут в несколько единиц трансляции, и компоновщик выдаст ошибку множественного определения.\n" +
        "- **`.h`-файлы сами по себе не компилируются** — они проверяются только в составе тех `.c`-файлов, которые их включили.\n" +
        "- **Стражи включения (Include Guards):**\n" +
        "  1. Переносимый стандартный способ (работает везде): `#ifndef POINT_H` / `#define POINT_H` / ... / `#endif` (имя макроса = имя файла КАПСОМ с `_` вместо `.`; при совпадении имён в разных папках добавляют префикс папки).\n" +
        "  2. Короткая директива `#pragma once` — работает в Visual Studio, GCC и Clang, но формально компиляторозависима (не входит в стандарт C).",
      symbolLegend: [
        { symbol: "`#include \"...\"`", meaning: "подключение локального заголовочного файла проекта" },
        { symbol: "`#include <...>`", meaning: "подключение стандартного системного заголовочного файла" },
        { symbol: "`.h` / `.c`", meaning: "интерфейс модуля (объявления) и его реализация (тела функций)" },
        { symbol: "`#ifndef POINT_H`", meaning: "«если макрос `POINT_H` ещё не определён» — начало стража включения" },
        { symbol: "`#pragma once`", meaning: "упрощённая директива компилятору включить файл не более одного раза" }
      ],
      workedExample: {
        title: "Разбор транзитивного двойного включения `point.h` в `main.c`",
        problem:
          "В `main.c` написаны две строки: `#include \"point.h\"` и `#include \"circle.h\"`, причём внутри `circle.h` тоже написано `#include \"point.h\"`. Проследить работу препроцессора БЕЗ стража и СО стражем `#ifndef POINT_H`.",
        answer:
          "Без стража `typedef struct Point ... POINT;` вставится в `main.c` дважды — ошибка компиляции `redefinition`. Со стражем второе включение полностью пропустится до `#endif`, и компилятор получит ровно одно объявление `POINT`."
      },
      steps: [
        {
          action: "Сценарий БЕЗ стража: препроцессор читает строку 1 (`#include \"point.h\"`) в `main.c`.",
          why: "Весь текст `point.h` (включая `typedef struct Point { double x, y; } POINT;`) буквально копируется на место этой директивы."
        },
        {
          action: "Сценарий БЕЗ стража: препроцессор читает строку 2 (`#include \"circle.h\"`), а внутри него видит `#include \"point.h\"`.",
          why: "Препроцессор послушно копирует `point.h` второй раз в ту же единицу трансляции. Компилятор видит два объявления `struct Point` подряд и останавливается с ошибкой переопределения типа."
        },
        {
          action: "Сценарий СО стражем: на первом `#include \"point.h\"` проверяется `#ifndef POINT_H`.",
          why: "Макрос `POINT_H` ещё не определён — условие истинно. Препроцессор выполняет `#define POINT_H` (запоминает флаг) и копирует объявление `POINT` и прототипы в `main.c`."
        },
        {
          action: "Сценарий СО стражем: на втором `#include \"point.h\"` (изнутри `circle.h`) снова проверяется `#ifndef POINT_H`.",
          why: "Теперь макрос `POINT_H` уже определён — условие ложно. Препроцессор выбрасывает все строки до `#endif`. В `main.c` остаётся строго одно объявление `POINT`, и проект собирается чисто."
        }
      ],
      traps: [
        {
          title: "Подключение `.c`-файла через `#include \"point.c\"`",
          detail:
            "Если подключить `point.c` в `main.c`, функции `print_point` и `calc_dist` скомпилируются и внутри `point.c`, и внутри `main.c`. На этапе компоновки (linking) вы получите ошибку `already defined`."
        },
        {
          title: "«Раз скомпилировалось — значит в `.h` нет ошибок»",
          detail:
            "На лекции показали эксперимент: в неподключённый `circle.h` вписали случайный набор символов, и проект собрался с **0 ошибок** (компилятор вообще не открывал этот файл). Как только добавили `#include \"circle.h\"` в `main.c`, высыпалось сразу 106 ошибок."
        },
        {
          title: "Забытая строка `#define POINT_H` после `#ifndef POINT_H`",
          detail:
            "Если написать `#ifndef POINT_H` и забыть сразу следом `#define POINT_H`, флаг никогда не выставится, и страж превратится в пустышку."
        }
      ],
      selfCheck: {
        question:
          "Почему коммерческие Си-библиотеки часто поставляют в виде пары файлов `.h` + `.obj` (без `.c`), и зачем нужны оба файла?",
        answer:
          "В `.obj` лежит уже скомпилированный машинный код реализаций (исходники скрыты от заказчика), а `.h` даёт компилятору заказчика чертёж типов и сигнатуры функций, чтобы можно было правильно проверять вызовы и затем скомпоновать программу с `.obj`."
      }
    },
    {
      id: "c-09-c5",
      kind: "algorithm",
      title: "Динамический массив структур `CIRCLE_ARRAY`: `calloc`, ручное расширение и ловушка `=`",
      prereqs: [
        {
          text: "Динамический массив разделяет текущую длину (`top`) и выделенную ёмкость (`size`)",
          termId: "dynamic-array"
        },
        {
          text: "Поверхностное копирование структур с указателями ведёт к общему буферу и двойному `free`",
          termId: "shallow-copy"
        }
      ],
      intuition:
        "Чтобы добавлять окружности в массив сколько угодно, не зная их количество заранее, заводим структуру-обёртку `CIRCLE_ARRAY` из трёх полей: `top` (сколько элементов реально добавлено — он же индекс первой свободной ячейки), `size` (на сколько элементов выделена память) и указатель `CIRCLE* arr` на блок в куче. Когда `top` догоняет `size`, функция `add_circle_2_array` вручную удваивает ёмкость (без `realloc`): выделяет новый буфер через `calloc`, копирует старые окружности циклом `temp[i] = ca->arr[i]`, освобождает старый буфер `free(ca->arr)` и перевешивает указатель `ca->arr = temp`. Прямое присваивание `=` безопасно для `CIRCLE` (внутри только числа), но опасно для `CIRCLE_ARRAY` (внутри указатель `arr`).",
      visual: {
        type: "html",
        caption: "Устройство `CIRCLE_ARRAY`: заголовок на стеке (`top`, `size`, `arr`) и буфер `CIRCLE[0..size-1]` в куче + код `circle_array.c`",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Стек CIRCLE_ARRAY и динамический буфер CIRCLE в куче">
  <defs>
    <marker id="arrHeap" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#60A5FA"/>
    </marker>
  </defs>

  <rect x="14" y="14" width="156" height="162" rx="10" fill="#161b26" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="92" y="34" fill="#C4B5FD" font-size="11.5" font-weight="700" text-anchor="middle">Стек: CIRCLE_ARRAY ca</text>
  <rect x="28" y="46" width="128" height="32" rx="6" fill="#0d111a" stroke="#34D399"/>
  <text x="92" y="66" fill="#6EE7B7" font-size="11" text-anchor="middle">top = 3 (занято)</text>
  <rect x="28" y="86" width="128" height="32" rx="6" fill="#0d111a" stroke="#F59E0B"/>
  <text x="92" y="106" fill="#FCD34D" font-size="11" text-anchor="middle">size = 10 (ёмкость)</text>
  <rect x="28" y="126" width="128" height="36" rx="6" fill="#0d111a" stroke="#60A5FA"/>
  <text x="92" y="148" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">arr = 0x20A0</text>

  <path d="M 156 144 C 192 144, 186 92, 212 92" fill="none" stroke="#60A5FA" stroke-width="2" marker-end="url(#arrHeap)"/>

  <rect x="218" y="14" width="308" height="162" rx="10" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="372" y="34" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">Куча (calloc): блок CIRCLE[0..9] по адресу 0x20A0</text>

  <rect x="230" y="50" width="54" height="58" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <text x="257" y="72" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">[0]</text>
  <text x="257" y="92" fill="#E5E7EB" font-size="10" text-anchor="middle">c1</text>

  <rect x="290" y="50" width="54" height="58" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <text x="317" y="72" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">[1]</text>
  <text x="317" y="92" fill="#E5E7EB" font-size="10" text-anchor="middle">c2</text>

  <rect x="350" y="50" width="54" height="58" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <text x="377" y="72" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">[2]</text>
  <text x="377" y="92" fill="#E5E7EB" font-size="10" text-anchor="middle">c3</text>

  <rect x="410" y="50" width="104" height="58" rx="6" fill="#0d111a" stroke="#262e40" stroke-dasharray="4 3"/>
  <text x="462" y="72" fill="#9CA3AF" font-size="11" font-weight="700" text-anchor="middle">[3 .. 9]</text>
  <text x="462" y="92" fill="#9CA3AF" font-size="10" text-anchor="middle">свободно (0)</text>

  <text x="317" y="132" fill="#34D399" font-size="10.5" text-anchor="middle">← рабочие элементы: 0 .. top-1 →</text>
  <text x="462" y="132" fill="#F59E0B" font-size="10.5" text-anchor="middle">↑ сюда вставит [top]</text>
  <text x="372" y="158" fill="#9CA3AF" font-size="10" text-anchor="middle">Когда top == size: size *= 2 → calloc → цикл копирования → free(arr) → arr = temp</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>void init_array(CIRCLE_ARRAY* ca) {
    ca-&gt;top = 0;
    ca-&gt;size = 10;
    ca-&gt;arr = (CIRCLE*)calloc(ca-&gt;size, sizeof(CIRCLE));
}
void kill_array(CIRCLE_ARRAY* ca) {
    free(ca-&gt;arr);
}
void add_circle_2_array(CIRCLE_ARRAY* ca, const CIRCLE* c) {
    if (ca-&gt;top == ca-&gt;size) {
        CIRCLE* temp = (CIRCLE*)calloc(ca-&gt;size *= 2, sizeof(CIRCLE));
        for (int i = 0; i &lt; ca-&gt;top; ++i)
            temp[i] = ca-&gt;arr[i];    // безопасно: в CIRCLE нет указателей
        free(ca-&gt;arr);               // обязательно освободить старый буфер!
        ca-&gt;arr = temp;              // перепривязать к новому буферу
    }
    ca-&gt;arr[ca-&gt;top++] = *c;
}</code></pre>`
      },
      formal:
        "Структура динамического массива (`circle_array.h`):\n" +
        "`typedef struct CircleArray { int top; int size; CIRCLE* arr; } CIRCLE_ARRAY;`\n" +
        "- **Инвариант:** $0 \\le \\text{top} \\le \\text{size}$; активные элементы лежат по индексам $0, 1, \\dots, \\text{top} - 1$.\n" +
        "- **Инициализация (`init_array`):** `top = 0`, `size = 10`, выделение `calloc(ca->size, sizeof(CIRCLE))` (`<stdlib.h>`).\n" +
        "- **Расширение (`add_circle_2_array`):** при `ca->top == ca->size` удваиваем `ca->size *= 2`, выделяем новый массив `temp`, копируем `0 .. top - 1`, вызываем `free(ca->arr)`, присваиваем `ca->arr = temp` (**без `realloc`**), затем `ca->arr[ca->top++] = *c;`.\n" +
        "- **Правило прямого присваивания `=`:** разрешено для структур **без указателей** (`CIRCLE`), но опасно для структур **с указателями** (`CIRCLE_ARRAY`) из-за поверхностного копирования адреса.",
      symbolLegend: [
        { symbol: "`ca->top`", meaning: "текущее количество элементов (и индекс первой свободной ячейки)" },
        { symbol: "`ca->size`", meaning: "выделенная ёмкость буфера `arr` (в штуках `CIRCLE`)" },
        { symbol: "`ca->arr`", meaning: "указатель на первый элемент динамического массива в куче" },
        { symbol: "`calloc(n, sizeof(CIRCLE))`", meaning: "выделяет память на `n` структур `CIRCLE` и обнуляет все байты" },
        { symbol: "`temp`", meaning: "временный локальный указатель на новый расширенный буфер" },
        { symbol: "`ca->arr[ca->top++] = *c`", meaning: "записывает копию `*c` в ячейку `top`, затем увеличивает `top` на `1`" }
      ],
      workedExample: {
        title: "Трассировка расширения `CIRCLE_ARRAY` при добавлении 11-й окружности",
        problem:
          "После `init_array(&ca)` (`size = 10`) в массив уже добавили 10 окружностей (`top = 10`). Вызываем `add_circle_2_array(&ca, &c11)`. Проследить все шаги работы с кучей и стеком и объяснить, почему память не теряется после выхода из `if`.",
        answer:
          "`size` становится `20`, `temp` получает новый блок на $20 \\times 24 = 480$ байт, 10 окружностей копируются в `temp`, старый блок на 240 байт освобождается `free(ca->arr)`, `ca->arr` запоминает адрес нового блока, `c11` пишется в `arr[10]`, `top` становится `11`."
      },
      steps: [
        {
          action: "Проверяем условие переполнения `if (ca->top == ca->size)`.",
          why: "`top == 10` и `size == 10` — свободных ячеек не осталось, писать в `ca->arr[10]` нельзя (выход за границу выделенной памяти)."
        },
        {
          action: "Увеличиваем ёмкость `ca->size *= 2` (до `20`) и выделяем `CIRCLE* temp = (CIRCLE*)calloc(20, sizeof(CIRCLE));`.",
          why: "Каждая `CIRCLE` весит $3 \\times 8 = 24$ байта, поэтому `calloc` выделяет в куче новый непрерывный блок на $20 \\times 24 = 480$ байт, а локальная переменная `temp` на стеке хранит его адрес. (Если бы начальный `size` был `0`, как в `std::vector`, формула была бы `size = size * 2 + 1`, чтобы «оттолкнуться от нуля».)"
        },
        {
          action: "Копируем 10 старых окружностей циклом `for (int i = 0; i < ca->top; ++i) temp[i] = ca->arr[i];`.",
          why: "Внутри `CIRCLE` лежат только три `double` (`center.x`, `center.y`, `radius`) и нет ни одного указателя, поэтому прямое присваивание структур `=` копирует все числа корректно."
        },
        {
          action: "Выполняем строго в таком порядке: сначала `free(ca->arr);`, затем `ca->arr = temp;`.",
          why: "Старый блок на 10 окружностей больше не нужен — `free` возвращает его системе, не допуская утечки памяти. После `ca->arr = temp;` внешний объект `ca` хранит адрес нового блока. На закрывающей `}` локальная переменная `temp` со стека исчезнет, но сам блок в куче останется живым, потому что на него указывает `ca->arr`."
        },
        {
          action: "Записываем новый элемент `ca->arr[ca->top++] = *c;`.",
          why: "Постфиксный инкремент `ca->top++` сначала отдаёт старое значение `10` (куда кладётся копия `*c`), а затем увеличивает `ca->top` до `11`. Теперь `top = 11`, `size = 20`."
        }
      ],
      traps: [
        {
          title: "Прямое присваивание `CIRCLE_ARRAY b = a;` (поверхностное копирование)",
          detail:
            "Компилятор Си разрешит `b = a;` без единого предупреждения, но скопирует только поля `top`, `size` и **сам адрес `arr`**. В итоге `a.arr` и `b.arr` указывают на один и тот же блок памяти: изменение через `b` испортит `a`, а вызов `kill_array(&a)` и `kill_array(&b)` приведёт к двойному `free` (UB)."
        },
        {
          title: "Перепутанный порядок `ca->arr = temp;` и `free(ca->arr);`",
          detail:
            "Если сначала переприсвоить `ca->arr = temp`, адрес старого блока потеряется навсегда (утечка памяти), а идущий следом `free(ca->arr)` уничтожит только что выделенный новый буфер!"
        },
        {
          title: "Забытый вызов `init_array` или `kill_array`",
          detail:
            "В чистом Си нет автоматических конструкторов и деструкторов — обязанность вызвать `init_array(&ca)` в начале и `kill_array(&ca)` в конце лежит полностью на пользователе библиотеки."
        }
      ],
      selfCheck: {
        question:
          "Почему при выходе из блока `if` внутри `add_circle_2_array` переменная `CIRCLE* temp` уничтожается со стека, но новый массив окружностей НЕ исчезает?",
        answer:
          "На стеке жила только сама переменная-указатель `temp` (8 байт с адресом), а массив выделен в **куче** через `calloc` — память в куче живёт до явного `free`. Перед исчезновением `temp` мы успели скопировать этот адрес в `ca->arr`, поэтому доступ к массиву сохранён."
      }
    },
    {
      id: "c-09-c6",
      kind: "algorithm",
      title: "Поиск, печать `CIRCLE_ARRAY` и геометрические предикаты (`is_concentric`, `is_nested`)",
      prereqs: [
        {
          text: "Адресная арифметика: `ca->arr + i` эквивалентно `&ca->arr[i]` и имеет тип `CIRCLE*`",
          termId: "pointer"
        },
        {
          text: "Евклидово расстояние между центрами $d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$"
        }
      ],
      intuition:
        "Когда в `CIRCLE_ARRAY` выделено `size = 20` ячеек, но добавлено только `top = 11` окружностей, ячейки `11..19` пусты. Поэтому функции поиска и печати обязаны идти строго до `ca->top`, а не до `ca->size`. Чтобы передать `i`-ю окружность в `print_circle(const CIRCLE*)` или `is_equal_circle`, можно написать `&ca->arr[i]` или короче через адресную арифметику `ca->arr + i`. Вторая часть модуля — геометрические предикаты: концентричность проверяет совпадение центров, а строгая вложенность (`is_nested`) требует, чтобы меньшая окружность целиком помещалась внутри большей даже с учётом сдвига её центра ($r_{\\max} > r_{\\min} + d$).",
      visual: {
        type: "html",
        caption: "Разбор `is_nested`: ошибка условия `d < rMax`, случай внутреннего касания и строгая вложенность + код модуля",
        content: `<svg viewBox="0 0 540 185" width="540" height="185" role="img" aria-label="Сравнение ошибочного условия вложенности, касания и строгой вложенности окружностей">
  <rect x="8" y="8" width="168" height="168" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.4"/>
  <text x="92" y="26" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Ошибка: d &lt; rMax</text>
  <circle cx="78" cy="96" r="46" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="114" cy="96" r="24" fill="none" stroke="#F87171" stroke-width="2"/>
  <circle cx="78" cy="96" r="2.5" fill="#60A5FA"/>
  <circle cx="114" cy="96" r="2.5" fill="#F87171"/>
  <line x1="78" y1="96" x2="114" y2="96" stroke="#E5E7EB" stroke-dasharray="3 2"/>
  <text x="92" y="156" fill="#E5E7EB" font-size="10" text-anchor="middle">d=8 &lt; 10, но 8+5=13 &gt; 10</text>
  <text x="92" y="170" fill="#FCA5A5" font-size="10" text-anchor="middle">вылезает наружу (НЕ влож.)</text>

  <rect x="186" y="8" width="168" height="168" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="270" y="26" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">Касание: d + rMin == rMax</text>
  <circle cx="270" cy="96" r="46" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="293" cy="96" r="23" fill="none" stroke="#F59E0B" stroke-width="2"/>
  <circle cx="270" cy="96" r="2.5" fill="#60A5FA"/>
  <circle cx="293" cy="96" r="2.5" fill="#F59E0B"/>
  <circle cx="316" cy="96" r="3.5" fill="#F59E0B"/>
  <text x="270" y="156" fill="#E5E7EB" font-size="10" text-anchor="middle">{0,0,10} и {3,4,5}: 5+5 = 10</text>
  <text x="270" y="170" fill="#FCD34D" font-size="10" text-anchor="middle">10 &gt; 10 ложно → NO (0)</text>

  <rect x="364" y="8" width="168" height="168" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="448" y="26" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Вложены: rMax &gt; rMin + d</text>
  <circle cx="448" cy="96" r="46" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="468" cy="96" r="18" fill="none" stroke="#34D399" stroke-width="2"/>
  <circle cx="448" cy="96" r="2.5" fill="#60A5FA"/>
  <circle cx="468" cy="96" r="2.5" fill="#34D399"/>
  <text x="448" y="156" fill="#E5E7EB" font-size="10" text-anchor="middle">{0,0,10} и {3,4,4}: 5+4 = 9</text>
  <text x="448" y="170" fill="#6EE7B7" font-size="10" text-anchor="middle">10 &gt; 9 истина → YES (1)</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>int find_circle_in_array(const CIRCLE_ARRAY* ca, const CIRCLE* c) {
    for (int i = 0; i &lt; ca-&gt;top; ++i)
        if (is_equal_circle(c, ca-&gt;arr + i)) // эквивалентно &amp;ca-&gt;arr[i]
            return i;
    return -1;
}
void print_circle_array(const CIRCLE_ARRAY* ca) {
    for (int i = 0; i &lt; ca-&gt;top; ++i)
        print_circle(ca-&gt;arr + i);           // строго до top, НЕ до size!
}
int is_concentric(const CIRCLE* p1, const CIRCLE* p2) {
    return is_equal_point(&amp;p1-&gt;center, &amp;p2-&gt;center);
}
int is_nested(const CIRCLE* p1, const CIRCLE* p2) {
    double rmin = p1-&gt;radius &lt; p2-&gt;radius ? p1-&gt;radius : p2-&gt;radius;
    double rmax = p1-&gt;radius &gt; p2-&gt;radius ? p1-&gt;radius : p2-&gt;radius;
    return rmax &gt; rmin + calc_dist(&amp;p1-&gt;center, &amp;p2-&gt;center);
}</code></pre>`
      },
      formal:
        "Основные операции над `CIRCLE_ARRAY` и геометрические предикаты:\n" +
        "- **Инициализация окружности:** `void init_circle(CIRCLE* p, int x, int y, int r)` заполняет `p->center.x = x; p->center.y = y; p->radius = r;`.\n" +
        "- **Поиск (`find_circle_in_array`):** линейный проход `i = 0 .. ca->top - 1`, возвращает индекс первого совпадения по `is_equal_circle(c, ca->arr + i)` либо `-1`, если окружность не найдена.\n" +
        "- **Печать (`print_circle_array`):** цикл `i = 0 .. ca->top - 1` с вызовом `print_circle(ca->arr + i)`. Эквивалентность: `ca->arr + i` $\\equiv$ `&ca->arr[i]`.\n" +
        "- **Концентричность (`is_concentric`):** центры совпадают (`is_equal_point(&p1->center, &p2->center)`). Равные окружности тоже считаются концентрическими.\n" +
        "- **Строгая вложенность (`is_nested`):**\n" +
        "$$r_{\\max} > r_{\\min} + d, \\qquad d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$$\n" +
        "где $r_{\\min} = \\min(r_1, r_2)$, $r_{\\max} = \\max(r_1, r_2)$. Строгий знак `>` исключает внутреннее касание.",
      symbolLegend: [
        { symbol: "`ca->arr + i`", meaning: "указатель `CIRCLE*` на `i`-й элемент массива (то же, что `&ca->arr[i]`)" },
        { symbol: "`ca->arr[i]`", meaning: "сам экземпляр `CIRCLE` под индексом `i` (к полям идём через `.`)" },
        { symbol: "`-1`", meaning: "сигнальный код возврата `find_circle_in_array`, если элемент не найден" },
        { symbol: "$r_{\\min}, r_{\\max}$", meaning: "меньший и больший из радиусов двух сравниваемых окружностей" },
        { symbol: "$d$", meaning: "расстояние между центрами окружностей, вычисленное функцией `calc_dist`" }
      ],
      workedExample: {
        title: "Тесты `is_nested` из лекции и поиск/изменение элемента в `CIRCLE_ARRAY`",
        problem:
          "1) Проверить `is_nested` для `c1 = {0, 0, 10}` с тремя окружностями: `c2 = {3, 4, 4}`, `c3 = {3, 4, 5}`, `c4 = {3, 4, 4.9}`. 2) В массиве из 25 окружностей `(i, i, i)` (`i = 0..24`) найти `{25, 25, 25}` и `{1, 1, 1}`, а затем изменить найденную окружность.",
        answer:
          "1) `c2` $\\to$ `1` (да), `c3` $\\to$ `0` (касание), `c4` $\\to$ `1` (да). 2) Поиск `{25, 25, 25}` вернёт `-1`, поиск `{1, 1, 1}` вернёт `n = 1`, изменение полей: `ca.arr[n].center.x = 108;`."
      },
      steps: [
        {
          action: "Вычисляем расстояние между центрами $(0, 0)$ и $(3, 4)$ через `calc_dist`.",
          why: "$d = \\sqrt{(0 - 3)^2 + (0 - 4)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5$ (египетский треугольник 3–4–5)."
        },
        {
          action: "Проверяем пару `c1 = {0, 0, 10}` и `c2 = {3, 4, 4}`.",
          why: "$r_{\\min} = 4$, $r_{\\max} = 10$. Правая часть: $r_{\\min} + d = 4 + 5 = 9$. Сравниваем $10 > 9$ — истина (`1`), окружность `c2` целиком внутри `c1`."
        },
        {
          action: "Проверяем граничный случай `c1 = {0, 0, 10}` и `c3 = {3, 4, 5}`.",
          why: "$r_{\\min} = 5$, $r_{\\max} = 10$. Правая часть: $r_{\\min} + d = 5 + 5 = 10$. Сравниваем $10 > 10$ — ложь (`0`): окружности касаются изнутри в одной точке, а по определению лекции касание не является вложенностью."
        },
        {
          action: "Проверяем `c1 = {0, 0, 10}` и `c4 = {3, 4, 4.9}`.",
          why: "$r_{\\min} = 4.9$, $r_{\\max} = 10$. Правая часть: $4.9 + 5 = 9.9$. Неравенство $10 > 9.9$ истинно (`1`) — есть зазор $0.1$, окружность строго внутри."
        },
        {
          action: "Выполняем поиск в массиве из 25 кругов `(0,0,0) .. (24,24,24)` и меняем найденный элемент.",
          why: "Для `{25, 25, 25}` цикл `i = 0..24` ни разу не находит совпадения и возвращает `-1`. Для `{1, 1, 1}` на `i = 1` функция `is_equal_circle` возвращает `1` $\\implies$ получаем `n = 1`. Так как `ca.arr[n]` — это экземпляр `CIRCLE`, модифицируем его через точки: `ca.arr[n].center.x = 108; ca.arr[n].center.y = 801; ca.arr[n].radius = ca.arr[n].center.x * ca.arr[n].center.y;` и печатаем через `print_circle(ca.arr + n);`."
        }
      ],
      traps: [
        {
          title: "Ошибочная формула `d < rMax` для вложенности",
          detail:
            "На лекции студент предложил условие `d < rMax`. Контрпример: `c1 = {0, 0, 10}` и `c2 = {8, 0, 5}` дают $d = 8 < 10$, но край маленькой окружности доходит до $x = 8 + 5 = 13 > 10$ — окружности пересекаются, а не вложены! Всегда добавляйте $r_{\\min}$ к $d$."
        },
        {
          title: "Цикл до `ca->size` вместо `ca->top`",
          detail:
            "После расширения `size` может быть равен `40`, а реальных окружностей — `25`. Обход до `ca->size` напечатает 15 пустых кругов `{0, 0, 0}` и заставит `find_circle_in_array` ложно находить круг `{0, 0, 0}` в пустом хвосте."
        },
        {
          title: "Передача `ca->arr[i]` вместо `ca->arr + i` в `print_circle`",
          detail:
            "`ca->arr[i]` — это сама структура `CIRCLE`, а `print_circle` ждёт указатель `const CIRCLE*`. Пишите либо `ca->arr + i`, либо `&ca->arr[i]`."
        }
      ],
      selfCheck: {
        question:
          "Для окружностей `c1 = {0, 0, 10}` и `c2 = {8, 0, 5}` что вернёт ошибочная проверка `d < rMax` и что вернёт правильная формула `rMax > rMin + d`?",
        answer:
          "Расстояние между центрами $d = 8$. Ошибочная проверка $8 < 10$ вернёт `1` (ложно объявит их вложенными). Правильная формула $10 > 5 + 8 = 13$ вернёт `0` (не вложены, так как меньшая окружность выходит за границу большей)."
      }
    }
  ]
});
