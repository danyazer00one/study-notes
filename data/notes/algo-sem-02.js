/**
 * АиСД — Семинар 2: Потоки Linux, UTF-8/UTF-16, куча (malloc/realloc),
 * динамический массив, callback, односвязный список (**l) и Лабораторная работа №2.
 * Категория: seminar (отображается в группе «Семинары» у АиСД).
 */
window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "algo-sem-02",
  subjectId: "algo",
  category: "seminar",
  title: "Семинар 2. Потоки, UTF-8, куча, списки (**), sem2-1..3.c и Лаба №2",
  summary:
    "Подробный разбор всех программ Семинара 2 (Бондин Д.В.) максимально простым языком: потоки stdin/stdout/stderr и пайп |, UTF-8 vs UTF-16, malloc/calloc/realloc/free, динамический массив и callback, односвязный список и двойные указатели (**), полное решение Лабораторной работы №2 (RPN + Дейкстра) и 10 вопросов к защите.",
  tags: [
    "семинар 2",
    "stdin stdout stderr",
    "пайп",
    "UTF-8",
    "UTF-16",
    "malloc",
    "realloc",
    "динамический массив",
    "callback",
    "связный список",
    "двойной указатель",
    "лаба 2",
    "RPN",
    "алгоритм Дейкстры",
    "защита"
  ],
  sources: [
    "Алгоритмы/Семинары/02_Семинар_Юникод_Динамический_Массив_и_Связные_Списки.md",
    "Алгоритмы/sem2/Makefile",
    "Алгоритмы/sem2/sem2-1.c — sem2-3.c",
    "Условие Лабораторной работы №2 (списки, стеки, очереди — письмо от 04.12)"
  ],
  cards: [
    {
      id: "algo-sem02-p1",
      kind: "task",
      title: "`sem2-1.c`: Три «трубы» Linux (`0/1/2`), пайп `|` и почему UTF-8 / UTF-16 ломают обычный цикл",
      difficulty: "базовая",
      source: "Алгоритмы/sem2/sem2-1.c",
      condition:
        "В программе `sem2-1.c` в самом начале нарисована схема с числами `0, 1, 2` и `prog1 | prog2`, а затем печатаются строки `char *str = \"abcАБВ\";` (UTF-8) и `char16_t u16str[] = u\"abcАБВ\";` (UTF-16).\n" +
        "Разбираем до каждой мелочи:\n" +
        "1. Что за три «трубы» `0, 1, 2` и как работает конвейер `prog2 | prog1` (это напрямую понадобится в Лабе №2!)?\n" +
        "2. Почему в строке `\"abcАБВ\"` ровно 6 букв, но цикл `for (int i = 0; i < 6; ++i)` ломает букву `Б` и вообще не доходит до `В`?\n" +
        "3. Почему `printf(\"%s\\n\", u16str)` для UTF-16 оборвётся сразу на первой же букве `'a'`?",
      visual: {
        type: "svg",
        caption: "Как Linux соединяет две программы трубой (пайпом |): stdout (1) первой идёт в stdin (0) второй, а stderr (2) остаётся на экране",
        content: `<svg viewBox="0 0 540 165" width="540" height="165" role="img" aria-label="Схема потоков stdin stdout stderr и пайпа prog2 | prog1">
  <rect x="14" y="22" width="160" height="106" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="94" y="44" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">prog2 (Дейкстра)</text>
  <text x="94" y="66" fill="#E5E7EB" font-size="11" text-anchor="middle">0 (stdin) ← клавиатура</text>
  <text x="94" y="88" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">1 (stdout) → RPN</text>
  <text x="94" y="110" fill="#F87171" font-size="11" text-anchor="middle">2 (stderr) → экран</text>

  <line x1="174" y1="84" x2="344" y2="62" stroke="#34D399" stroke-width="2.4"/>
  <polygon points="346,62 336,57 337,67" fill="#34D399"/>
  <rect x="210" y="44" width="96" height="22" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="258" y="59" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">пайп  |</text>

  <rect x="352" y="22" width="174" height="106" rx="8" fill="#161b26" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="439" y="44" fill="#DDD6FE" font-size="12" font-weight="700" text-anchor="middle">prog1 (Стековая машина)</text>
  <text x="439" y="66" fill="#34D399" font-size="11" font-weight="700" text-anchor="middle">0 (stdin) ← из пайпа</text>
  <text x="439" y="88" fill="#E5E7EB" font-size="11" text-anchor="middle">1 (stdout) → ответ (-2409)</text>
  <text x="439" y="110" fill="#F87171" font-size="11" text-anchor="middle">2 (stderr) → экран</text>

  <text x="270" y="150" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Если prog2 при ошибке ничего не пишет в stdout (1), в prog1 не попадёт мусор!</text>
</svg>`
      },
      hint1:
        "У любой запущенной программы открыты 3 стандартных канала: `0` (`stdin` — ввод), `1` (`stdout` — обычный вывод, куда пишет `printf`), `2` (`stderr` — отдельный канал для ошибок, куда пишет `fprintf(stderr, ...)`).",
      hint2:
        "В UTF-8 английская буква занимает **1 байт**, а русская — **2 байта** (`'А'` = `d0 90`, `'Б'` = `d0 91`, `'В'` = `d0 92`). В UTF-16 каждый символ занимает 2 байта, и на ПК (Little-Endian) английская `'a'` (`0x0061`) лежит как `61 00` — второй байт равен нулю!",
      steps: [
        {
          action: "Три потока `0, 1, 2` и зачем их разделять:",
          why: "Канал `0` (`stdin`) — это вход (клавиатура). Канал `1` (`stdout`) — основной результат программы (`printf`). Канал `2` (`stderr`) — сообщения об ошибках (`fprintf(stderr, ...)`). Когда в терминале пишут `./prog2 | ./prog1`, знак `|` (пайп) соединяет **только `stdout` (1)** первой программы со входом **`stdin` (0)** второй. Ошибки из `stderr` (2) в трубу не попадают и печатаются прямо пользователю на экран (если специально не объединить их через `2>&1`)."
        },
        {
          action: "Считаем байты строки `char *str = \"abcАБВ\";` в UTF-8 и что делает утилита `xxd`:",
          why: "На семинаре Бондин запускал `./sem2-1 | xxd` — `xxd` это консольная «лупа» в Linux, которая показывает каждый байт входного потока в 16-ричном виде. Для `\"abcАБВ\\n\"` она вывела `61 62 63 d0 90 d0 91 d0 92 0a`: английские буквы лежат в ASCII по **1 байту** (`'a'` = `61`, `'b'` = `62`, `'c'` = `63`), а русские в UTF-8 — по **2 байта** (`'А'` = `d0 90`, `'Б'` = `d0 91`, `'В'` = `d0 92`, и `0a` = перенос строки). Всего $3 \\cdot 1 + 3 \\cdot 2 = 9$ байт (плюс `0x00` в конце = 10 байт)!"
        },
        {
          action: "Что делает цикл `for (int i = 0; i < 6; ++i)` в `sem2-1.c`?",
          why: "Индекс `i` бежит по **байтам**, а не по буквам! На шагах `0, 1, 2` он напечатает `a, b, c`; на шагах `3, 4` — два байта буквы `А` (`d0`, `90`); на шаге `5` — только **первую половинку** буквы `Б` (`d0`), и цикл остановится! Буква `Б` разорвётся пополам (вылезет битый символ), а до `В` цикл даже не дойдёт."
        },
        {
          action: "Почему `printf(\"%s\\n\", u16str)` для UTF-16 напечатает только `'a'` и остановится?",
          why: "В UTF-16 буква `'a'` имеет 2-байтный код `0x0061`. На процессоре x86/x64 (Little-Endian) младший байт идёт первым, поэтому в памяти лежит: `61 00 62 00 63 00 ...`. Обычный `printf(\"%s\")` читает строку **по 1 байту до первого нулевого байта `0x00`** (`'\\0'`). Он читает `0x61` (`'a'`), сразу утыкается в `0x00` и считает, что строка закончилась!"
        }
      ],
      answer:
        "1. `prog2 | prog1` передаёт `stdout` (1) первой программы в `stdin` (0) второй; `stderr` (2) идёт отдельно на экран.\n" +
        "2. В UTF-8 русская буква = 2 байта, поэтому `\"abcАБВ\"` занимает 9 байт, а не 6.\n" +
        "3. В UTF-16 Little-Endian буква `'a'` лежит как `61 00`, и `printf(\"%s\")` обрывается на нулевом байте `00`.",
      traps: [
        {
          title: "Считать длину UTF-8 строки в символах через `strlen()`",
          detail: "`strlen()` считает **байты** до `0x00`, а не буквы: каждая русская буква в UTF-8 занимает 2 байта, поэтому обрезка по байтовому индексу легко рвёт символ пополам."
        }
      ]
    },
    {
      id: "algo-sem02-p2",
      kind: "task",
      title: "Куча (Heap): `malloc`, `calloc`, `realloc`, `free` и скрытый баг с `realloc` из `sem2-2.c`",
      difficulty: "базовая",
      source: "Семинар 2 (`man 3 malloc` и `sem2-2.c`)",
      condition:
        "На семинаре показали 4 функции для работы с динамической памятью (кучей): `malloc`, `calloc`, `realloc`, `free`.\n" +
        "1. Объясните простыми словами, чем они отличаются и зачем вообще нужна куча, если есть обычные массивы.\n" +
        "2. Найдите и исправьте **опасный баг** в строчке из `sem2-2.c`: `list->p_data = realloc(list->p_data, sizeof(int) * (list->len * 2));`.",
      hint1:
        "Обычный массив на стеке (`int a[100];`) имеет фиксированный размер (нельзя расширить) и исчезает при выходе из функции. Память в куче ты сам просишь нужного размера, сам расширяешь (`realloc`) и сам освобождаешь (`free`).",
      hint2:
        "Что вернёт `realloc`, если оперативной памяти вдруг не хватит? Он вернёт `NULL`, но **старый блок памяти при этом НЕ освободит**! Если сразу записать `NULL` поверх `list->p_data`, ты потеряешь адрес старого блока и уже никогда не сможешь сделать ему `free`.",
      steps: [
        {
          action: "`malloc(size)` — «дай кусок памяти ровно на `size` байт».",
          why: "Возвращает указатель на начало выделенной памяти (или `NULL`, если память кончилась). Внутри лежит **случайный мусор** от прошлых программ — её нужно заполнить самому."
        },
        {
          action: "`calloc(nmemb, size)` — «дай память на `nmemb` штук по `size` байт и всё занули».",
          why: "В `sem2-2.c` написано `calloc(len, sizeof(int))`: в отличие от `malloc`, `calloc` сразу записывает **нули** во все байты. Чуть медленнее `malloc`, но безопаснее (нет случайного мусора)."
        },
        {
          action: "`realloc(ptr, new_size)` — «увеличь (или уменьши) мой кусок памяти `ptr` до `new_size` байт».",
          why: "Если сразу за блоком `ptr` есть свободное место, система просто дорастит его на месте. Если места нет — выделит новый большой блок, **сама скопирует туда старые данные**, освободит старый блок и вернёт новый адрес!"
        },
        {
          action: "`free(ptr)` — «я закончил, забери память обратно».",
          why: "Если выделять память через `malloc`/`calloc` и забывать делать `free`, программа будет бесконечно «жрать» оперативку — это называется **утечка памяти (Memory Leak)**."
        },
        {
          action: "Разбор бага с `realloc` в `sem2-2.c` и правильный шаблон:",
          why: "Плохо: `list->p_data = realloc(list->p_data, new_bytes);` — если памяти не хватит, `realloc` вернёт `NULL`, старый адрес в `list->p_data` затрётся, и старый блок повиснет в памяти навсегда (утечка!).\nПравильно: сначала кладём результат во временную переменную `int *tmp = realloc(list->p_data, new_bytes);`, проверяем `if (tmp == NULL) { return false; }` (старый блок в `list->p_data` всё ещё цел, его можно освободить!), и только если `tmp != NULL`, пишем `list->p_data = tmp;`."
        }
      ],
      answer:
        "`malloc` выделяет байты с мусором, `calloc` выделяет и обнуляет, `realloc` меняет размер (переезжая при необходимости), `free` возвращает память ОС. Всегда принимай результат `realloc` во временный указатель `tmp`, чтобы не потерять старый адрес при нехватке памяти.",
      traps: [
        {
          title: "Писать `ptr = realloc(ptr, new_size)` напрямую",
          detail: "Если `realloc` вернёт `NULL` при нехватке памяти, вы перезапишете `ptr` нулём и навсегда потеряете адрес старого блока — гарантированная утечка памяти!"
        }
      ]
    },
    {
      id: "algo-sem02-p3",
      kind: "task",
      title: "`sem2-2.c`: Свой динамический массив (`int_array_list`) и указатель на функцию (`callback`)",
      difficulty: "средняя",
      source: "Алгоритмы/sem2/sem2-2.c",
      condition:
        "В `sem2-2.c` с нуля написан аналог `std::vector` / Python `list` на языке Си.\n" +
        "Разберите три главные вещи, на которых все путаются:\n" +
        "1. Зачем в структуре `int_array_list` сразу два счётчика — `len` и `size`?\n" +
        "2. Как работает вставка в середину `int_array_list_insert(list, index, value)` и зачем цикл сдвига идёт **справа налево** (`for (size_t i = list->size; i > index; --i)`)?\n" +
        "3. Что означает самая пугающая строчка файла: `bool (*action)(int index, int *value)`?",
      visual: {
        type: "html",
        caption: "Ключевые места sem2-2.c: структура динамического массива, сдвиг при вставке и передача функции action (callback)",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>typedef struct {
    int   *p_data; // адрес массива в куче
    size_t len;    // сколько всего ячеек КУПЛЕНО (вместимость / capacity)
    size_t size;   // сколько ячеек РЕАЛЬНО ЗАНЯТО сейчас
} int_array_list;

// Сдвиг элементов вправо перед вставкой в позицию index (идём с КОНЦА!):
for (size_t i = list-&gt;size; i &gt; index; --i) {
    list-&gt;p_data[i] = list-&gt;p_data[i - 1];
}
list-&gt;p_data[index] = value;
++list-&gt;size;

// Указатель на функцию (callback): action — это адрес ЛЮБОЙ функции вида bool f(int, int*)
bool int_array_list_foreach(int_array_list *list,
                            bool (*action)(int index, int *p_value)) {
    for (size_t i = 0; i &lt; list-&gt;size; ++i) {
        if (!action(i, &amp;(list-&gt;p_data[i]))) break; // вызвали переданную функцию!
    }
    return true;
}</code></pre>`
      },
      hint1:
        "Представь тетрадку на 8 страниц (`len = 8`), в которой ты пока исписал 5 страниц (`size = 5`). Пока `size < len`, новые записи можно дописывать мгновенно ($O(1)$). Как только `size == len`, ты покупаешь тетрадь в 2 раза толще (`len *= 2`) и переписываешь всё туда.",
      hint2:
        "Если сдвигать элементы вправо **слева направо** (`a[i+1] = a[i]`), ты перезапишешь следующий элемент до того, как успеешь его сдвинуть — весь хвост заполнится одним и тем же числом! Поэтому сдвиг вправо всегда делают **с конца** к `index`.",
      steps: [
        {
          action: "Зачем хранить и `len` (capacity), и `size`?",
          why: "`len` — сколько ячеек выделено в куче; `size` — сколько элементов реально лежит в списке. Если бы мы делали `realloc` на `+1` при каждом добавлении, массив копировался бы заново на каждом шаге ($O(N^2)$). А удвоение `len *= 2` даёт в среднем **$O(1)$** на добавление в конец!"
        },
        {
          action: "Трассировка `int_array_list_insert` на маленьком примере: массив `[10, 20, 30]` (`size = 3`), вставляем `99` в `index = 1`.",
          why: "Цикл идёт с конца (`i = 3` вниз до `i > 1`):\n- `i = 3`: `p_data[3] = p_data[2]` $\\implies$ `[10, 20, 30, 30]`.\n- `i = 2`: `p_data[2] = p_data[1]` $\\implies$ `[10, 20, 20, 30]`.\n- Цикл завершён (`i = 1` не больше `1`).\n- Пишем `p_data[1] = 99` и `++size` $\\implies$ `[10, 99, 20, 30]`, `size = 4`! Ни один элемент не затёрся. Комментарий препода `//TODO: Rewrite with memmove()` напоминает, что в `<string.h>` функция `memmove` делает такой же безопасный сдвиг перекрывающихся кусков памяти быстрее."
        },
        {
          action: "Почему `int_array_list_add(list, value)` в `sem2-2.c` состоит из одной строчки `return int_array_list_insert(list, list->size, value);`?",
          why: "Если вставить элемент по индексу `index == list->size` (в самый конец), условие цикла сдвига `i > index` сразу ложно (0 сдвигов!), и элемент просто кладётся в конец. Код не дублируется!"
        },
        {
          action: "Разбираем `bool (*action)(int index, int *p_value)` на пальцах:",
          why: "Обычный указатель `int *p` хранит адрес числа в памяти. А **указатель на функцию** `bool (*action)(int, int*)` хранит **адрес другой функции** (например, `print_el` или `minus_one`)! Скобки вокруг `(*action)` обязательны: без них `bool *action(...)` означало бы «функция, возвращающая указатель на `bool`». В `main()` мы один раз написали цикл обхода в `foreach`, а потом просто подсовываем ему разные действия: `foreach(&l, print_el)` — напечатать всё, `foreach(&l, minus_one)` — вычесть 1 из каждого элемента (через указатель `int *p_value`, чтобы менять сам элемент в массиве!)."
        },
        {
          action: "Зачем в функции `minus_one` странная строчка `index = index;`?",
          why: "Потому что в `Makefile` стоит `-Wall -Wextra -Werror`! Сигнатура callback-функции требует два аргумента (`index` и `value`), но `minus_one` не использует `index`. Без `index = index;` (или `(void)index;`) компилятор выдаст ошибку `-Werror=unused-parameter` и откажется собирать программу."
        }
      ],
      answer:
        "`len` = куплено памяти, `size` = реально занято (удвоение `len *= 2` даёт быстрый `add`). При вставке сдвигаем с конца к `index`, чтобы не затереть данные. `bool (*action)(int, int*)` — переменная-адрес функции (callback), позволяющая передать действие внутрь `foreach`.",
      traps: [
        {
          title: "Сдвигать элементы при вставке слева направо вместо справа налево",
          detail: "Если сдвигать от `index` к `size`, вы скопируете один и тот же элемент `a[index]` на весь хвост массива и затрёте данные."
        }
      ]
    },
    {
      id: "algo-sem02-p4",
      kind: "task",
      title: "`sem2-3.c`: Односвязный список и зачем нужны ДВЕ звёздочки (`cat_list_node **l`)",
      difficulty: "сложная",
      source: "Алгоритмы/sem2/sem2-3.c",
      condition:
        "В `sem2-3.c` реализуется односвязный список котов (`cat_list_node`), где каждый узел хранит данные `cat value` и указатель `next` на следующий узел.\n" +
        "Самый частый ступор первокурсников:\n" +
        "1. Почему в `main()` переменная объявлена с одной звёздочкой `cat_list_node *l = NULL;`, а функция добавления в начало принимает **ДВЕ** звёздочки `bool cat_list_add_front(cat_list_node **l, cat value)` и вызывается как `cat_list_add_front(&l, c1)`?\n" +
        "2. Как по шагам меняются стрелочки при добавлении `\"Vaska\"`, а затем `\"Murka\"`?\n" +
        "3. Какие **две ошибки** спрятаны в самом конце `main()` в `sem2-3.c`?",
      visual: {
        type: "svg",
        caption: "Пошаговое добавление в начало односвязного списка (cat_list_add_front): как **l меняет саму переменную l в main()",
        content: `<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Схема односвязного списка и двойного указателя **l">
  <text x="14" y="20" fill="#93C5FD" font-size="11.5" font-weight="700">1) Старт в main():</text>
  <rect x="148" y="6" width="68" height="24" rx="5" fill="#161b26" stroke="#60A5FA"/>
  <text x="182" y="22" fill="#E5E7EB" font-size="11" text-anchor="middle">l = NULL</text>

  <text x="14" y="66" fill="#34D399" font-size="11.5" font-weight="700">2) add_front(&amp;l, Vaska):</text>
  <rect x="180" y="50" width="44" height="28" rx="5" fill="#161b26" stroke="#60A5FA"/>
  <text x="202" y="68" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">l</text>
  <line x1="224" y1="64" x2="254" y2="64" stroke="#34D399" stroke-width="2"/>
  <polygon points="258,64 250,60 250,68" fill="#34D399"/>
  <rect x="260" y="48" width="124" height="32" rx="6" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="302" y="68" fill="#E5E7EB" font-size="11" text-anchor="middle">Vaska</text>
  <line x1="342" y1="48" x2="342" y2="80" stroke="#262e40"/>
  <text x="363" y="68" fill="#9CA3AF" font-size="10" text-anchor="middle">NULL</text>

  <text x="14" y="128" fill="#F59E0B" font-size="11.5" font-weight="700">3) add_front(&amp;l, Murka):</text>
  <rect x="180" y="112" width="44" height="28" rx="5" fill="#161b26" stroke="#60A5FA"/>
  <text x="202" y="130" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">l</text>
  <line x1="224" y1="126" x2="254" y2="126" stroke="#F59E0B" stroke-width="2"/>
  <polygon points="258,126 250,122 250,130" fill="#F59E0B"/>

  <rect x="260" y="110" width="114" height="32" rx="6" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="298" y="130" fill="#E5E7EB" font-size="11" text-anchor="middle">Murka</text>
  <line x1="336" y1="110" x2="336" y2="142" stroke="#262e40"/>
  <text x="355" y="130" fill="#FCD34D" font-size="10" text-anchor="middle">next</text>

  <line x1="374" y1="126" x2="400" y2="126" stroke="#34D399" stroke-width="2"/>
  <polygon points="404,126 396,122 396,130" fill="#34D399"/>

  <rect x="406" y="110" width="120" height="32" rx="6" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="444" y="130" fill="#E5E7EB" font-size="11" text-anchor="middle">Vaska</text>
  <line x1="484" y1="110" x2="484" y2="142" stroke="#262e40"/>
  <text x="505" y="130" fill="#9CA3AF" font-size="10" text-anchor="middle">NULL</text>

  <rect x="14" y="162" width="512" height="50" rx="8" fill="#1c2231" stroke="#F87171"/>
  <text x="270" y="182" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">Зачем **l? В Си аргументы копируются! Чтобы функция изменила саму коробку l в main(),</text>
  <text x="270" y="200" fill="#E5E7EB" font-size="11" text-anchor="middle">нужно передать АДРЕС коробки l (&amp;l). Адрес указателя (*) — это двойной указатель (**).</text>
</svg>`
      },
      hint1:
        "Вспомни базовое правило Си: если ты хочешь, чтобы функция изменила `int x` в `main()`, ты передаёшь `&x` (тип `int *`). Точно так же: здесь в `main()` лежит указатель `cat_list_node *l`, и чтобы функция могла **переписать сам `l`**, мы передаём его адрес `&l` — получается `cat_list_node **`!",
      hint2:
        "Посмотри на цикл печати в конце `sem2-3.c`: `while (NULL != l) { printf(...); l = l->next; }`. Когда цикл дойдёт до конца, чему станет равно `l`? И вызвал ли кто-нибудь `free` для `Vaska` и `Murka`?",
      steps: [
        {
          action: "Почему с одной звёздочкой `cat_list_node *l` ничего не сработает?",
          why: "В Си все аргументы передаются **по значению (копируются)**. Если передать просто `l`, функция получит *копию* адреса `NULL`. Внутри функции она запишет в свою копию адрес нового узла `tmp`, а когда функция закончится, копия умрёт — в `main()` переменная `l` так и останется `NULL`! А передав `&l` (двойной указатель `**l`), мы через `*l = tmp;` заходим прямо в переменную `l` из `main()` и меняем её."
        },
        {
          action: "Пошаговая разборка 4 строчек внутри `cat_list_add_front(cat_list_node **l, cat value)`:",
          why: "1) `cat_list_node *tmp = malloc(sizeof(cat_list_node));` — создаём в куче новый вагон `tmp`.\n2) `tmp->next = *l;` — цепляем хвост нового вагона к **старой голове списка** (`*l`). При первом вызове там `NULL`, при втором — адрес `Vaska`.\n3) `tmp->value = value;` — кладём внутрь данные кота.\n4) `*l = tmp;` — переводим стрелку головы `l` в `main()` на новый вагон `tmp`! (Важно: если поменять шаги 2 и 4 местами, старый список потеряется!)"
        },
        {
          action: "Порядок печати: почему сначала напечатается `Murka`, а потом `Vaska`?",
          why: "Потому что мы оба раза добавляли **в начало (front)**! Сначала `l -> Vaska -> NULL`, потом `Murka` встала *перед* `Vaska`: `l -> Murka -> Vaska -> NULL`. Кстати, добавление и удаление с головы (`front`) — это **в точности Стек (LIFO)**!"
        },
        {
          action: "Два скрытых бага в конце `sem2-3.c` (отличный козырь на защите!):",
          why: "В `main()` написано `while (NULL != l) { printf(...); l = l->next; }`.\n- **Баг №1 (потеря головы):** сам указатель `l` сдвигается до `NULL` — после цикла мы потеряли доступ ко всему списку! Правильно заводить бегунок `cat_list_node *cur = l;` и двигать `cur`.\n- **Баг №2 (утечка памяти):** ни для одного узла не вызван `free()`! Правильно в конце пройтись циклом: сохранить `next = cur->next;`, сделать `free(cur);`, перейти `cur = next;`."
        }
      ],
      answer:
        "Двойной указатель `**l` нужен, чтобы функция могла изменить саму переменную-голову `l` в `main()`. Два бага в `sem2-3.c`: сдвиг самого `l` (потеря головы) и отсутствие `free` (утечка памяти). **Связь с Лабой №2:** если обернуть список в структуру `struct Stack { Node *top; };` или `struct Queue { Node *head; Node *tail; };`, достаточно передавать `Stack *s` (одну звёздочку) — код становится в разы проще!",
      traps: [
        {
          title: "Двигать сам указатель головы `head = head->next` при обходе",
          detail: "Потеря указателя на начало списка делает первые узлы недоступными для `free` — для прохода всегда заводите отдельный бегунок `Node *cur = head`."
        }
      ]
    },
    {
      id: "algo-sem02-p5",
      kind: "task",
      title: "Лаба №2 (фундамент): токены, парсинг `strtok()` и свои Стек (`S`) и Очередь (`Q`) без STL",
      difficulty: "средняя",
      source: "Условие Лабораторной работы №2 (общие требования)",
      condition:
        "Главные требования Бондина к обеим программам Лабы №2:\n" +
        "- **Нельзя** использовать `std::stack`, `std::queue`, `std::list` и любые готовые библиотеки — очередь (`Q1`, `Q2`) и стек (`S1`, `S2`) нужно написать **самостоятельно**.\n" +
        "- Парсинг строки максимально простой — по пробелам через `strtok()`.\n" +
        "- Если идёт знак `-` и сразу цифра без пробела (`-44`) — это **отрицательное число**, а не операция вычитания!\n" +
        "Разбираем, как аккуратно и просто спроектировать `Token`, парсер числа, свою Очередь и свой Стек так, чтобы их было легко объяснить на защите.",
      visual: {
        type: "html",
        caption: "Общий «кирпичик» для обеих программ Лабы №2: структура Token, распознавание числа (включая -44), своя Очередь (head/tail) и свой Стек (top)",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12px;line-height:1.48;"><code>typedef enum { TOK_NUM, TOK_OP, TOK_LPAREN, TOK_RPAREN } TokenType;

typedef struct {
    TokenType type;
    double    num;   // используется, если type == TOK_NUM
    char      op;    // '+', '-', '*', '/', '(', ')'
} Token;

// Узел связного списка — подходит сразу и для Очереди, и для Стека!
typedef struct Node {
    Token        val;
    struct Node *next;
} Node;

// ОЧЕРЕДЬ (FIFO): кладём в хвост (tail), забираем с головы (head) — обе операции за O(1)
typedef struct { Node *head; Node *tail; } Queue;

void q_push(Queue *q, Token t) {
    Node *n = malloc(sizeof(Node));
    n-&gt;val = t; n-&gt;next = NULL;
    if (q-&gt;tail == NULL) { q-&gt;head = q-&gt;tail = n; }
    else { q-&gt;tail-&gt;next = n; q-&gt;tail = n; }
}
bool q_pop(Queue *q, Token *out) {
    if (q-&gt;head == NULL) return false;
    Node *tmp = q-&gt;head;
    *out = tmp-&gt;val;
    q-&gt;head = tmp-&gt;next;
    if (q-&gt;head == NULL) q-&gt;tail = NULL; // очередь опустела!
    free(tmp);
    return true;
}

// СТЕК (LIFO): кладём и забираем с вершины (top) — обе операции за O(1)
typedef struct { Node *top; } Stack;

void s_push(Stack *s, Token t) {
    Node *n = malloc(sizeof(Node));
    n-&gt;val = t; n-&gt;next = s-&gt;top; s-&gt;top = n;
}
bool s_pop(Stack *s, Token *out) {
    if (s-&gt;top == NULL) return false;
    Node *tmp = s-&gt;top;
    *out = tmp-&gt;val;
    s-&gt;top = tmp-&gt;next;
    free(tmp);
    return true;
}</code></pre>`
      },
      hint1:
        "Чтобы не мучиться с двойными указателями `**` (как в `sem2-3.c`), мы прячем `head`/`tail` внутрь `struct Queue` и `top` внутрь `struct Stack`. Тогда в функции передаётся просто `Queue *q` и `Stack *s`!",
      hint2:
        "Как отличить операцию `\"-\"` от отрицательного числа `\"-44\"`? Проверить длину токена! Если строка имеет длину ровно `1` (`tok[1] == '\\0'`) и первый символ `+`, `-`, `*`, `/` — это операция. Иначе пытаемся прочитать её как `double` через `strtod(tok, &end)` и проверяем, что `end != tok && *end == '\\0'` (прочиталась вся строка без мусора вроде `12abc`).",
      steps: [
        {
          action: "Как работает `strtok(line, \" \\t\\r\\n\")`?",
          why: "При первом вызове `strtok(line, \" \\t\\r\\n\")` находит первый кусок текста до пробела/переноса строки, **ставит вместо пробела `'\\0'`** и возвращает указатель на начало этого слова. При следующих вызовах передаём `NULL` (`strtok(NULL, \" \\t\\r\\n\")`) — функция продолжает с места, где остановилась, пока не вернёт `NULL` (строка кончилась)."
        },
        {
          action: "Как безопасно распознать токен (`-44` vs `-` vs мусор `12ab`):",
          why: "1) Если `tok[1] == '\\0'` (длина 1 символ):\n   - `+`, `-`, `*`, `/` $\\implies$ `TOK_OP`.\n   - `(` $\\implies$ `TOK_LPAREN`, `)` $\\implies$ `TOK_RPAREN` (только для Программы 2!).\n2) Иначе пробуем перевести в число `double x = strtod(tok, &end);`:\n   - `strtod` сам понимает и минус в начале (`-44`), и дробную точку (`55.5`)!\n   - Указатель `end` встаёт на первый символ после числа. Если `end != tok && *end == '\\0'`, значит весь токен — корректное число `TOK_NUM`. Если `*end != '\\0'` (например, `55abc` или `--5`), значит во входе **ошибка**!"
        },
        {
          action: "Почему в Очереди `Queue` хранят два указателя `head` и `tail`?",
          why: "Очередь работает по принципу **FIFO** (первый пришёл — первый ушёл): новые токены мы кладём в конец (`tail`), а забираем с начала (`head`). Если хранить только `head`, то для каждого добавления в конец пришлось бы пробегать весь список за $O(n)$. С указателем `tail` и `q_push`, и `q_pop` работают мгновенно за **$O(1)$**!"
        },
        {
          action: "Не забудь про пустую очередь и очистку памяти (`q_free`, `s_free`):",
          why: "1) Когда `q_pop` удаляет последний элемент (`q->head` стал `NULL`), обязательно нужно обнулить `q->tail = NULL;` — иначе `tail` останется висячим указателем на освобождённую память!\n2) Перед выходом из `main()` (в том числе при любой ошибке!) прогоняем `while (q_pop(&q, &tmp)) {}` и `while (s_pop(&s, &tmp)) {}`, чтобы не было утечек памяти."
        }
      ],
      answer:
        "Один и тот же узел `Node` с `Token` даёт чистые, короткие реализации **своих** Очереди (`head`/`tail`, $O(1)$) и Стека (`top`, $O(1)$). Разбор токенов: длина 1 + символ операции/скобки $\\to$ оператор/скобка; иначе `strtod` с проверкой `*end == '\\0'` (автоматически различает `-` и `-44` и ловит мусор).",
      traps: [
        {
          title: "Путать унарный минус в `-44` с бинарным оператором `-`",
          detail: "Если проверять только `tok[0] == '-'`, то отрицательное число `-44` ошибочно распознается как оператор вычитания; проверяйте `strlen(tok) == 1` перед разбором операторов!"
        }
      ]
    },
    {
      id: "algo-sem02-p6",
      kind: "task",
      title: "Лаба №2 — Программа 1: Стековая машина (вычисление RPN из очереди `Q1` и стека `S1`)",
      difficulty: "средняя",
      source: "Условие Лабораторной работы №2 (Программа 1)",
      condition:
        "**Задача Программы 1:**\n" +
        "1. Прочитать строку с постфиксным выражением (RPN), например: `22 33 + -44 * 55.5 66 - +`.\n" +
        "2. Разбить на токены (числа и операции `+ - * /`) и положить их в **очередь `Q1`**.\n" +
        "3. Вынимать токены из `Q1` по одному и вычислять значение с помощью **стека чисел `S1`**.\n" +
        "4. Вывести результат либо сообщение об ошибке в консоль.",
      visual: {
        type: "html",
        caption: "Полный чистый C-код Программы 1 (Стековая машина / RPN) — собирается с -Wall -Wextra -Werror -std=c11",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12px;line-height:1.45;"><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
#include &lt;stdbool.h&gt;

typedef enum { TOK_NUM, TOK_OP } TokenType;
typedef struct { TokenType type; double num; char op; } Token;
typedef struct Node { Token val; struct Node *next; } Node;
typedef struct { Node *head; Node *tail; } Queue;
typedef struct { Node *top; } Stack;

static bool q_push(Queue *q, Token t) {
    Node *n = malloc(sizeof(Node));
    if (!n) return false;
    n-&gt;val = t; n-&gt;next = NULL;
    if (!q-&gt;tail) q-&gt;head = q-&gt;tail = n;
    else { q-&gt;tail-&gt;next = n; q-&gt;tail = n; }
    return true;
}
static bool q_pop(Queue *q, Token *out) {
    if (!q-&gt;head) return false;
    Node *tmp = q-&gt;head; *out = tmp-&gt;val;
    q-&gt;head = tmp-&gt;next;
    if (!q-&gt;head) q-&gt;tail = NULL;
    free(tmp);
    return true;
}
static void q_clear(Queue *q) { Token t; while (q_pop(q, &amp;t)) {} }

static bool s_push(Stack *s, double x) {
    Node *n = malloc(sizeof(Node));
    if (!n) return false;
    n-&gt;val.type = TOK_NUM; n-&gt;val.num = x; n-&gt;val.op = 0;
    n-&gt;next = s-&gt;top; s-&gt;top = n;
    return true;
}
static bool s_pop(Stack *s, double *out) {
    if (!s-&gt;top) return false;
    Node *tmp = s-&gt;top; *out = tmp-&gt;val.num;
    s-&gt;top = tmp-&gt;next;
    free(tmp);
    return true;
}
static void s_clear(Stack *s) { double x; while (s_pop(s, &amp;x)) {} }

static bool parse_token(const char *s, Token *t) {
    if (s[1] == '\\0' &amp;&amp; (s[0] == '+' || s[0] == '-' || s[0] == '*' || s[0] == '/')) {
        t-&gt;type = TOK_OP; t-&gt;op = s[0]; t-&gt;num = 0.0;
        return true;
    }
    char *end = NULL;
    double v = strtod(s, &amp;end);
    if (end != s &amp;&amp; *end == '\\0') {
        t-&gt;type = TOK_NUM; t-&gt;num = v; t-&gt;op = 0;
        return true;
    }
    return false;
}

int main(void) {
    char line[4096];
    if (!fgets(line, sizeof(line), stdin)) { printf("Error: empty input\\n"); return 1; }

    Queue q1 = {NULL, NULL};
    Stack s1 = {NULL};

    // 1. Разбиваем строку по пробелам и наполняем очередь Q1
    for (char *p = strtok(line, " \\t\\r\\n"); p != NULL; p = strtok(NULL, " \\t\\r\\n")) {
        Token t;
        if (!parse_token(p, &amp;t) || !q_push(&amp;q1, t)) {
            printf("Error: invalid token '%s'\\n", p);
            q_clear(&amp;q1); return 1;
        }
    }
    if (!q1.head) { printf("Error: no tokens\\n"); return 1; }

    // 2. Алгоритм стековой машины: читаем из Q1, считаем на стеке S1
    Token t;
    while (q_pop(&amp;q1, &amp;t)) {
        if (t.type == TOK_NUM) {
            if (!s_push(&amp;s1, t.num)) { q_clear(&amp;q1); s_clear(&amp;s1); return 1; }
        } else {
            double a = 0.0, b = 0.0;
            // ВАЖНО: первым достаётся ПРАВЫЙ операнд (a), вторым — ЛЕВЫЙ (b)!
            if (!s_pop(&amp;s1, &amp;a) || !s_pop(&amp;s1, &amp;b)) {
                printf("Error: not enough operands for '%c'\\n", t.op);
                q_clear(&amp;q1); s_clear(&amp;s1); return 1;
            }
            double res = 0.0;
            if      (t.op == '+') res = b + a;
            else if (t.op == '-') res = b - a;
            else if (t.op == '*') res = b * a;
            else if (t.op == '/') {
                if (a == 0.0) {
                    printf("Error: division by zero\\n");
                    q_clear(&amp;q1); s_clear(&amp;s1); return 1;
                }
                res = b / a;
            }
            if (!s_push(&amp;s1, res)) { q_clear(&amp;q1); s_clear(&amp;s1); return 1; }
        }
    }

    // 3. В конце в стеке S1 обязано остаться РОВНО ОДНО число!
    double ans = 0.0;
    if (!s_pop(&amp;s1, &amp;ans) || s1.top != NULL) {
        printf("Error: invalid expression (extra numbers)\\n");
        s_clear(&amp;s1); return 1;
    }
    printf("%g\\n", ans);
    return 0;
}</code></pre>`
      },
      hint1:
        "Правило стековой машины предельно простое: увидел **число** — клади его на стек `S1`. Увидел **операцию** — достань два верхних числа со стека, выполни операцию и положи результат обратно на стек.",
      hint2:
        "**Главная ловушка RPN:** для `-` и `/` порядок критичен! Первым `pop` выходит **правый** операнд `a`, вторым — **левый** операнд `b`. Поэтому считаем `b - a` и `b / a` (для `55.5 66 -` сначала выйдет `a = 66`, потом `b = 55.5`, и `b - a = 55.5 - 66 = -10.5`).",
      steps: [
        {
          action: "Пошаговая трассировка примера из письма: `22 33 + -44 * 55.5 66 - +` (шаги 1–5):",
          why: "1) Токен `22` $\\to$ кладём в `S1`: `[22]`.\n2) Токен `33` $\\to$ кладём в `S1`: `[22, 33]`.\n3) Токен `+` $\\to$ `a = pop() = 33`, `b = pop() = 22`, считаем `b + a = 22 + 33 = 55`, кладём обратно: `[55]`.\n4) Токен `-44` $\\to$ кладём в `S1`: `[55, -44]`.\n5) Токен `*` $\\to$ `a = -44`, `b = 55`, считаем `55 * (-44) = -2420`, кладём обратно: `[-2420]`."
        },
        {
          action: "Продолжение трассировки (шаги 6–9):",
          why: "6) Токен `55.5` $\\to$ `S1`: `[-2420, 55.5]`.\n7) Токен `66` $\\to$ `S1`: `[-2420, 55.5, 66]`.\n8) Токен `-` $\\to$ **первым** достаём `a = 66`, **вторым** `b = 55.5`! Считаем `b - a = 55.5 - 66 = -10.5`. Кладём обратно: `[-2420, -10.5]`.\n9) Токен `+` $\\to$ `a = -10.5`, `b = -2420`, считаем `-2420 + (-10.5) = -2430.5`. Кладём обратно: `[-2430.5]`."
        },
        {
          action: "Финальная проверка стека `S1` (обязательно на защите!):",
          why: "Очередь `Q1` пуста. Мы достаём ответ `ans = -2430.5`, и **обязательно проверяем `s1.top == NULL`**! Если пользователь ввёл `2 3 4 +` (забыл одну операцию), в стеке останется лишнее число `2` — без этой проверки программа молча выведет `7` вместо ошибки!"
        },
        {
          action: "Все 4 типа ошибок, которые ловит Программа 1:",
          why: "1) Неизвестный токен (`abc`, `(`, `++`).\n2) Нехватка операндов (например, `2 +` — второй `s_pop` вернёт `false`).\n3) Деление на ноль (`5 0 /` — проверка `a == 0.0`).\n4) Лишние числа в стеке (`2 3 4 +`) или пустая строка."
        }
      ],
      answer:
        "На примере `22 33 + -44 * 55.5 66 - +` Программа 1 выводит **`-2430.5`**. Главное на защите: порядок `b - a` / `b / a`, проверка деления на ноль, проверка что в стеке осталось ровно 1 число, и очистка `q_clear`/`s_clear` при любой ошибке.",
      traps: [
        {
          title: "Перепутать порядок операндов при снятии со стека (`a - b` вместо `b - a`)",
          detail: "Из стека LIFO первым снимается **правый** операнд `a`, а вторым — **левый** `b`, поэтому для вычитания и деления обязательно считать `b - a` и `b / a`."
        }
      ]
    },
    {
      id: "algo-sem02-p7",
      kind: "task",
      title: "Лаба №2 — Программа 2: Алгоритм Дейкстры (Shunting-yard — перевод из инфикса в постфикс)",
      difficulty: "сложная",
      source: "Условие Лабораторной работы №2 (Программа 2)",
      condition:
        "**Задача Программы 2:**\n" +
        "1. Прочитать строку с обычным инфиксным выражением, например: `( 22 + 33 ) * -44 - 55 + 66`.\n" +
        "2. Разбить на токены (числа, операции `+ - * /`, скобки `(` `)`) и поместить в **очередь `Q2`**.\n" +
        "3. Перевести в постфиксную форму (RPN) алгоритмом Дейкстры (Shunting-yard) с помощью стека операций.\n" +
        "4. Вывести результат через пробел (чтобы его можно было сразу подать на вход Программы 1 через пайп `./prog2 | ./prog1`).\n" +
        "5. **Важнейшее требование:** в случае ошибки программа **не пишет ничего в вывод**, только возвращает ненулевой статус из `main()`!",
      visual: {
        type: "html",
        caption: "Идея «сортировочной станции» Дейкстры и полный чистый C-код Программы 2 (с буферизацией выхода, чтобы при ошибке stdout был абсолютно пуст!)",
        content: `<svg viewBox="0 0 540 140" width="540" height="140" role="img" aria-label="Схема сортировочной станции Дейкстры">
  <rect x="14" y="18" width="142" height="44" rx="7" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="85" y="38" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Выход (RPN)</text>
  <text x="85" y="54" fill="#E5E7EB" font-size="10.5" text-anchor="middle">22 33 + -44 * ...</text>

  <line x1="382" y1="40" x2="162" y2="40" stroke="#34D399" stroke-width="2"/>
  <polygon points="158,40 166,36 166,44" fill="#34D399"/>
  <text x="270" y="31" fill="#6EE7B7" font-size="10.5" text-anchor="middle">числа едут сразу на выход!</text>

  <rect x="384" y="18" width="142" height="44" rx="7" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="455" y="38" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Входная очередь Q2</text>
  <text x="455" y="54" fill="#E5E7EB" font-size="10.5" text-anchor="middle">( 22 + 33 ) * -44 ...</text>

  <line x1="270" y1="40" x2="270" y2="82" stroke="#F59E0B" stroke-width="2"/>
  <polygon points="270,84 266,76 274,76" fill="#F59E0B"/>

  <rect x="176" y="86" width="188" height="44" rx="7" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="270" y="106" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">Тупик — Стек операций</text>
  <text x="270" y="122" fill="#E5E7EB" font-size="10.5" text-anchor="middle">операции и '(' ждут очереди</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12px;line-height:1.45;"><code>#include &lt;stdio.h&gt;
#include &lt;stdlib.h&gt;
#include &lt;string.h&gt;
#include &lt;stdbool.h&gt;

typedef enum { TOK_NUM, TOK_OP, TOK_LPAREN, TOK_RPAREN } TokenType;
typedef struct { TokenType type; double num; char op; } Token;
typedef struct Node { Token val; struct Node *next; } Node;
typedef struct { Node *head; Node *tail; } Queue;
typedef struct { Node *top; } Stack;

static bool q_push(Queue *q, Token t) {
    Node *n = malloc(sizeof(Node)); if (!n) return false;
    n-&gt;val = t; n-&gt;next = NULL;
    if (!q-&gt;tail) q-&gt;head = q-&gt;tail = n;
    else { q-&gt;tail-&gt;next = n; q-&gt;tail = n; }
    return true;
}
static bool q_pop(Queue *q, Token *out) {
    if (!q-&gt;head) return false;
    Node *tmp = q-&gt;head; *out = tmp-&gt;val;
    q-&gt;head = tmp-&gt;next; if (!q-&gt;head) q-&gt;tail = NULL;
    free(tmp); return true;
}
static void q_clear(Queue *q) { Token t; while (q_pop(q, &amp;t)) {} }

static bool s_push(Stack *s, Token t) {
    Node *n = malloc(sizeof(Node)); if (!n) return false;
    n-&gt;val = t; n-&gt;next = s-&gt;top; s-&gt;top = n; return true;
}
static bool s_pop(Stack *s, Token *out) {
    if (!s-&gt;top) return false;
    Node *tmp = s-&gt;top; *out = tmp-&gt;val;
    s-&gt;top = tmp-&gt;next; free(tmp); return true;
}
static void s_clear(Stack *s) { Token t; while (s_pop(s, &amp;t)) {} }

static int prio(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

static bool parse_token(const char *s, Token *t) {
    if (s[1] == '\\0') {
        if (s[0] == '(') { t-&gt;type = TOK_LPAREN; t-&gt;op = '('; t-&gt;num = 0; return true; }
        if (s[0] == ')') { t-&gt;type = TOK_RPAREN; t-&gt;op = ')'; t-&gt;num = 0; return true; }
        if (s[0] == '+' || s[0] == '-' || s[0] == '*' || s[0] == '/') {
            t-&gt;type = TOK_OP; t-&gt;op = s[0]; t-&gt;num = 0; return true;
        }
    }
    char *end = NULL;
    double v = strtod(s, &amp;end);
    if (end != s &amp;&amp; *end == '\\0') {
        t-&gt;type = TOK_NUM; t-&gt;num = v; t-&gt;op = 0; return true;
    }
    return false;
}

int main(void) {
    char line[4096];
    if (!fgets(line, sizeof(line), stdin)) return 1;

    Queue q2 = {NULL, NULL}, out = {NULL, NULL};
    Stack ops = {NULL};

    // 1. Парсинг во входную очередь Q2
    for (char *p = strtok(line, " \\t\\r\\n"); p != NULL; p = strtok(NULL, " \\t\\r\\n")) {
        Token t;
        if (!parse_token(p, &amp;t) || !q_push(&amp;q2, t)) { q_clear(&amp;q2); return 1; }
    }
    if (!q2.head) return 1;

    // 2. Алгоритм Дейкстры (Shunting-yard): складываем результат в очередь out
    Token t, top;
    while (q_pop(&amp;q2, &amp;t)) {
        if (t.type == TOK_NUM) {
            if (!q_push(&amp;out, t)) goto fail;
        } else if (t.type == TOK_OP) {
            while (ops.top &amp;&amp; ops.top-&gt;val.type == TOK_OP &amp;&amp;
                   prio(ops.top-&gt;val.op) &gt;= prio(t.op)) {
                s_pop(&amp;ops, &amp;top);
                if (!q_push(&amp;out, top)) goto fail;
            }
            if (!s_push(&amp;ops, t)) goto fail;
        } else if (t.type == TOK_LPAREN) {
            if (!s_push(&amp;ops, t)) goto fail;
        } else if (t.type == TOK_RPAREN) {
            bool found_lparen = false;
            while (s_pop(&amp;ops, &amp;top)) {
                if (top.type == TOK_LPAREN) { found_lparen = true; break; }
                if (!q_push(&amp;out, top)) goto fail;
            }
            if (!found_lparen) goto fail; // лишняя закрывающая скобка ')'!
        }
    }
    // 3. Выгружаем оставшиеся операции со стека; если осталась '(' — ошибка!
    while (s_pop(&amp;ops, &amp;top)) {
        if (top.type == TOK_LPAREN) goto fail; // незакрытая скобка '('!
        if (!q_push(&amp;out, top)) goto fail;
    }

    // 4. Ошибок нет — печатаем всю очередь out в stdout!
    bool first = true;
    while (q_pop(&amp;out, &amp;t)) {
        if (!first) putchar(' ');
        first = false;
        if (t.type == TOK_NUM) printf("%g", t.num);
        else                   putchar(t.op);
    }
    putchar('\\n');
    return 0;

fail:
    q_clear(&amp;q2); q_clear(&amp;out); s_clear(&amp;ops);
    return 1; // при ошибке ничего не печатаем в stdout!
}</code></pre>`
      },
      hint1:
        "Представь железнодорожную сортировочную станцию: **числа** проезжают сразу на выход; **операции** заезжают в тупик-стек, выталкивая оттуда всех, у кого приоритет **больше или равен (`>=`)**; `(` просто ставится на стек, а `)` выталкивает всё до ближайшей `(` и сжигает обе скобки.",
      hint2:
        "Почему результат сначала кладётся в выходную очередь `out`, а печатается только в самом конце? Потому что если незакрытая скобка `(` обнаружится только в конце строки, а ты уже напечатал половину чисел в `stdout`, ты нарушишь условие «при ошибке ничего не выводить»!",
      steps: [
        {
          action: "4 правила Дейкстры — запомни их наизусть для защиты:",
          why: "1) **Число** $\\to$ сразу на выход (`out`).\n2) **Операция `op`** $\\to$ пока на вершине стека лежит операция с приоритетом `>= prio(op)`, выталкиваем её в `out`; затем кладём `op` на стек.\n3) **Левая скобка `(`** $\\to$ кладём на стек.\n4) **Правая скобка `)`** $\\to$ выталкиваем всё со стека в `out`, пока не встретим `(` (саму `(` выкидываем; если стек кончился и `(` не нашли — ошибка!). В конце выгружаем остаток стека в `out` (если там осталась `(` — ошибка!)."
        },
        {
          action: "Пошаговая трассировка примера `( 22 + 33 ) * -44 - 55 + 66` (часть 1):",
          why: "- `(` $\\to$ стек: `[(]` | выход: пусто.\n- `22` $\\to$ стек: `[(]` | выход: `22`.\n- `+` $\\to$ на вершине `(`, не выталкиваем; стек: `[(, +]` | выход: `22`.\n- `33` $\\to$ стек: `[(, +]` | выход: `22 33`.\n- `)` $\\to$ выталкиваем `+` на выход, выкидываем `(`! Стек: `[]` | выход: `22 33 +`."
        },
        {
          action: "Продолжение трассировки (часть 2 — приоритеты и левая ассоциативность):",
          why: "- `*` $\\to$ стек пуст, кладём `*`: `[*]` | выход: `22 33 +`.\n- `-44` $\\to$ стек: `[*]` | выход: `22 33 + -44`.\n- `-` $\\to$ на вершине `*`, приоритет `2 >= 1` $\\implies$ выталкиваем `*` на выход! Кладём `-`: `[-]` | выход: `22 33 + -44 *`.\n- `55` $\\to$ стек: `[-]` | выход: `22 33 + -44 * 55`.\n- `+` $\\to$ на вершине `-`, приоритет `1 >= 1` $\\implies$ **выталкиваем `-` на выход!** Кладём `+`: `[+]` | выход: `22 33 + -44 * 55 -`.\n- `66` $\\to$ стек: `[+]` | выход: `22 33 + -44 * 55 - 66`.\n- Конец `Q2` $\\to$ выгружаем `+` на выход: **`22 33 + -44 * 55 - 66 +`**!"
        },
        {
          action: "Проверка пайпа `./prog2 | ./prog1`:",
          why: "Исходное выражение: `(22 + 33) * (-44) - 55 + 66 = 55 * (-44) - 55 + 66 = -2420 - 55 + 66 = -2409`.\nСчитаем наш RPN `22 33 + -44 * 55 - 66 +`: `55` $\\to$ `-2420` $\\to$ `-2420 - 55 = -2475` $\\to$ `-2475 + 66 = -2409`! Полное совпадение!"
        }
      ],
      answer:
        "Для `( 22 + 33 ) * -44 - 55 + 66` Программа 2 выводит `22 33 + -44 * 55 - 66 +` (а в связке `./prog2 | ./prog1` получается `-2409`). Буферизация в очередь `out` гарантирует, что при ошибке скобок в `stdout` не улетит ни одного символа.",
      traps: [
        {
          title: "Выталкивать операторы со строгим `>` вместо `>=` для левоассоциативных операций",
          detail: "Если при равном приоритете не выталкивать предыдущий оператор (`>=`), то `10 - 3 - 2` превратится в `10 - (3 - 2) = 9` вместо `(10 - 3) - 2 = 5`."
        }
      ]
    },
    {
      id: "algo-sem02-p8",
      kind: "task",
      title: "Защита Лабы №2: 10 каверзных вопросов Бондина Д.В. и чёткие ответы",
      difficulty: "сложная",
      source: "Подготовка к защите Лабораторной работы №2",
      condition:
        "На защите Лабы №2 преподаватель проверяет, понимаешь ли ты свои структуры данных, работу с памятью и тонкости обоих алгоритмов. Разбери все 10 вопросов ниже — после этого тебя невозможно будет завалить.",
      hint1:
        "Топ-3 вопроса, на которых сыпятся чаще всего: 1) почему в Дейкстре `>=`, а не `>` (пример `10 - 3 - 2`); 2) почему в стековой машине `b - a`, а не `a - b`; 3) почему при ошибке в Программе 2 нельзя печатать сразу в `stdout`.",
      hint2:
        "Всегда помни про память: преподаватель может спросить, что случится с памятью в куче (`malloc`), если на середине выражения встретилась ошибка (например, деление на 0 или лишняя `)`). У нас везде вызываются `q_clear` и `s_clear` — утечек ноль!",
      steps: [
        {
          action: "Вопрос 1: «Почему в алгоритме Дейкстры стоит `prio(top) >= prio(cur)`, а не строго `>`?»",
          why: "Из-за **левой ассоциативности** вычитания и деления! Проверь на `10 - 3 - 2` (правильный ответ: `(10 - 3) - 2 = 5`):\n- С `>=`: первый `-` вытолкнется перед вторым $\\implies$ `10 3 - 2 -` $= 7 - 2 = 5$ (верно!).\n- Если написать `>`: первый `-` останется на стеке $\\implies$ `10 3 2 - -` $= 10 - (3 - 2) = 9$ (грубая ошибка!)."
        },
        {
          action: "Вопрос 2: «Почему в Программе 1 мы вычитаем `b - a`, а не `a - b`?»",
          why: "Стек работает по принципу LIFO (последний зашёл — первый вышел). Для `10 3 -` сначала кладётся `10` (левый операнд), потом сверху `3` (правый операнд). Поэтому первый `pop` всегда достаёт **правый** операнд (`a = 3`), а второй `pop` — **левый** (`b = 10`). Значит, `b - a = 10 - 3 = 7`."
        },
        {
          action: "Вопрос 3: «Зачем вообще нужна очередь `Q1` / `Q2`, если можно сразу обрабатывать токены из `strtok`?»",
          why: "Во-первых, это прямое требование архитектуры из задания (отделить этап **лексического разбора / токенизации** от этапа **вычисления/трансляции**). Во-вторых, если на этапе парсинга встретится неверный токен, мы сразу остановимся до запуска алгоритма. И в-третьих, это проверяет умение реализовать очередь FIFO вручную."
        },
        {
          action: "Вопрос 4: «Зачем в `Queue` два указателя `head` и `tail`? И что сломается, если забыть `if (!q->head) q->tail = NULL;`?»",
          why: "`head` нужен для удаления с начала за $O(1)$, `tail` — для вставки в конец за $O(1)$. Если после удаления последнего элемента не обнулить `tail`, то `tail` будет указывать на уже освобождённую (`free`) память, и следующий `q_push` устроит Use-After-Free (падение программы)."
        },
        {
          action: "Вопрос 5: «Как работает `strtok` внутри и почему он портит исходную строку `line`?»",
          why: "`strtok` не выделяет новую память под токены: он прямо в массиве `line` заменяет пробелы на нулевые байты `'\\0'`, разрезая одну строку на много маленьких подстрок. Поэтому передавать в `strtok` строковый литерал вроде `\"1 2 +\"` нельзя (будет Segmentation Fault), а массив `char line[4096]` — можно."
        },
        {
          action: "Вопрос 6: «Почему для перевода строки в число ты использовал `strtod`, а не `atof`?»",
          why: "`atof(\"abc\")` просто молча вернёт `0.0`, и ты не сможешь отличить настоящее число `0` от мусора `\"abc\"`! А `strtod(s, &end)` ставит указатель `end` на первый неразобранный символ: если `end == s` или `*end != '\\0'`, мы точно знаем, что токен сломан (например, `12abc`)."
        },
        {
          action: "Вопрос 7: «Почему в Программе 2 ты не печатаешь токены сразу, а складываешь их во временную очередь `out`?»",
          why: "По условию при ошибке Программа 2 **не должна ничего писать в `stdout`**, только вернуть ненулевой код. Если во входе `( 2 + 3` забыта закрывающая скобка, мы узнаем об этом только в конце строки. Если бы печатали сразу, в `stdout` уже ушло бы `2 3 +` — а с очередью `out` мы просто очистим память и вернём `1` с абсолютно пустым выводом."
        },
        {
          action: "Вопрос 8: «Как проверить в терминале Linux, что `./prog2 | ./prog1` работает и что при ошибке возвращается ненулевой статус?»",
          why: "Запуск конвейера: `echo \"( 22 + 33 ) * -44 - 55 + 66\" | ./prog2 | ./prog1` $\\implies$ напечатает `-2409`.\nПроверка кода возврата при ошибке: `echo \"( 2 + 3\" | ./prog2; echo $?` $\\implies$ вывод пустой, а `$?` покажет `1` (ненулевой статус)."
        },
        {
          action: "Вопрос 9: «Какая временная и пространственная сложность у обеих программ?»",
          why: "Обе программы работают за **$O(n)$ по времени** и **$O(n)$ по памяти**, где $n$ — число токенов. Каждый токен ровно один раз кладётся в очередь и один раз извлекается; в Дейкстре каждая операция максимум 1 раз попадает в стек и 1 раз из него выталкивается."
        },
        {
          action: "Вопрос 10: «Как ты гарантируешь, что в программе нет утечек памяти (даже при ошибках)?»",
          why: "Каждый `malloc` в `q_push`/`s_push` парно закрывается `free` в `q_pop`/`s_pop`. А на всех ветках ошибок (через `goto fail;` в Программе 2 и перед каждым `return 1` в Программе 1) вызываются `q_clear` и `s_clear`. Проверить можно утилитой `valgrind ./prog1` (или флагом `-fsanitize=address`)."
        }
      ],
      answer:
        "Зная эти 10 ответов + умея прогнать на бумаге `22 33 + -44 * 55.5 66 - +` (ответ `-2430.5`) и `( 22 + 33 ) * -44 - 55 + 66` (RPN: `22 33 + -44 * 55 - 66 +`, ответ `-2409`), ты полностью готов к защите Лабы №2.",
      traps: [
        {
          title: "Забыть освободить память при раннем `return` из-за синтаксической ошибки",
          detail: "На защите проверяют отсутствие утечек (`valgrind`) не только на корректных входах, но и на битых выражениях — вызывайте `q_clear` и `s_clear` перед каждым аварийным выходом."
        }
      ]
    }
  ]
});
