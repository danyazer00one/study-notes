window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "algo-04",
  subjectId: "algo",
  category: "lecture",
  number: 4,
  title: "Лекция 5. Списки, связные списки, очереди, стек, дек, RPN и алгоритм Дейкстры",
  summary:
    "Массивы и динамический массив (реаллокация, сдвиги), односвязный и двусвязный списки, инверсия списка за O(1) памяти, очередь FIFO и циклический буфер, стек LIFO, дек (включая std::deque), очередь с приоритетом, обратная польская запись (RPN) и алгоритм Дейкстры (Shunting-yard).",
  tags: ["массив", "динамический массив", "связный список", "инверсия списка", "очередь", "циклический буфер", "стек", "дек", "RPN", "алгоритм Дейкстры"],
  sources: [
    "Алгоритмы/Конспекты_по_лекциям/05_Списки_Стеки_Очереди_и_Алгоритм_Дейкстры.md"
  ],
  cards: [
    {
      id: "algo-04-c1",
      kind: "definition",
      title: "Массивы и динамический массив (список на основе массива)",
      prereqs: [
        { text: "Непрерывная адресация памяти и порядок байтов Little-Endian.", termId: "dynamic-array" },
        { text: "Асимптотическая сложность $O(1)$ и $O(n)$.", termId: "big-o-algo" }
      ],
      intuition:
        "Обычный массив лежит в памяти единым куском без «дырок», поэтому адрес $i$-го элемента вычисляется мгновенно за одно сложение и умножение ($O(1)$). **Динамический массив** (`std::vector`, Python `list`, Java `ArrayList`) берёт обычный массив с запасом по длине (`length > size`): пока запас есть, добавление в конец занимает $O(1)$, а когда место кончилось — выделяется буфер в 2 раза больше, старые элементы копируются и старый буфер освобождается.",
      visual: {
        type: "svg",
        caption: "Динамический массив: поля data, size (занято) и length (вместимость), плюс сдвиг при вставке в середину",
        content: `<svg viewBox="0 0 540 170" width="540" height="170" role="img" aria-label="Устройство динамического массива">
  <text x="14" y="20" fill="#93C5FD" font-size="11.5" font-weight="700">data →</text>
  <text x="292" y="20" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">size = 5</text>
  <text x="516" y="20" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="end">length = 8</text>

  <!-- Занятые ячейки -->
  <rect x="66" y="30" width="54" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="93" y="53" fill="#E5E7EB" font-size="12" text-anchor="middle">2</text>
  <rect x="122" y="30" width="54" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="149" y="53" fill="#E5E7EB" font-size="12" text-anchor="middle">3</text>
  <rect x="178" y="30" width="54" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="205" y="53" fill="#E5E7EB" font-size="12" text-anchor="middle">5</text>
  <rect x="234" y="30" width="54" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="261" y="53" fill="#E5E7EB" font-size="12" text-anchor="middle">7</text>
  <rect x="290" y="30" width="54" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="317" y="53" fill="#E5E7EB" font-size="12" text-anchor="middle">11</text>

  <!-- Свободный резерв -->
  <rect x="346" y="30" width="54" height="36" rx="4" fill="#161b26" stroke="#262e40" stroke-dasharray="4 3" stroke-width="1.3"/>
  <text x="373" y="53" fill="#6B7280" font-size="11" text-anchor="middle">…</text>
  <rect x="402" y="30" width="54" height="36" rx="4" fill="#161b26" stroke="#262e40" stroke-dasharray="4 3" stroke-width="1.3"/>
  <text x="429" y="53" fill="#6B7280" font-size="11" text-anchor="middle">…</text>
  <rect x="458" y="30" width="54" height="36" rx="4" fill="#161b26" stroke="#262e40" stroke-dasharray="4 3" stroke-width="1.3"/>
  <text x="485" y="53" fill="#6B7280" font-size="11" text-anchor="middle">…</text>

  <!-- Индексы -->
  <text x="93" y="82" fill="#9CA3AF" font-size="10" text-anchor="middle">[0]</text>
  <text x="149" y="82" fill="#9CA3AF" font-size="10" text-anchor="middle">[1]</text>
  <text x="205" y="82" fill="#9CA3AF" font-size="10" text-anchor="middle">[2]</text>
  <text x="261" y="82" fill="#9CA3AF" font-size="10" text-anchor="middle">[3]</text>
  <text x="317" y="82" fill="#9CA3AF" font-size="10" text-anchor="middle">[4]</text>
  <text x="373" y="82" fill="#34D399" font-size="10" text-anchor="middle">size=5</text>

  <!-- Таблица сложностей -->
  <rect x="14" y="98" width="512" height="62" rx="7" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="270" y="118" fill="#E5E7EB" font-size="11" text-anchor="middle">Доступ data[i]: O(1)   |   Размер size: O(1)   |   Удаление с конца (--size): O(1)</text>
  <text x="270" y="136" fill="#6EE7B7" font-size="11" text-anchor="middle">Вставка в конец: O(1) амортизированно, O(n) при realloc(length * 2)</text>
  <text x="270" y="153" fill="#FCA5A5" font-size="11" text-anchor="middle">Вставка / удаление в начале или середине: O(n) — сдвиг хвоста массива</text>
</svg>`
      },
      formal:
        "**Список (List)** — упорядоченный набор значений (элементов), в котором одно значение может встречаться несколько раз.\n" +
        "**Массив (Array)** — непрерывный блок памяти с адресацией по индексу:\n" +
        "- 1D-массив: адрес `arr[i]` равен $\\text{base} + i \\cdot \\text{sizeof}(T)$.\n" +
        "- 2D-массив `arr[rows][cols]` (в памяти по строкам): адрес `arr[i][j]` равен $\\text{base} + (i \\cdot \\text{cols} + j) \\cdot \\text{sizeof}(T)$.\n\n" +
        "**Поля динамического массива:** `data` (указатель на буфер), `length` / `capacity` (выделенная вместимость), `size` (число используемых элементов).\n\n" +
        "**Вставка в позицию `where` (при `size < length`):** сдвигаем элементы **справа налево**, чтобы не затереть данные:\n" +
        "```c\n" +
        "for (int i = size; i > where; --i) data[i] = data[i - 1];\n" +
        "data[where] = value;\n" +
        "++size;\n" +
        "```\n" +
        "**Удаление из позиции `where`:** сдвигаем элементы **слева направо**:\n" +
        "```c\n" +
        "for (int i = where; i < size - 1; ++i) data[i] = data[i + 1];\n" +
        "--size;\n" +
        "```",
      symbolLegend: [
        { symbol: "`data`", meaning: "указатель на начало непрерывного буфера элементов" },
        { symbol: "`size`", meaning: "текущее количество элементов в списке" },
        { symbol: "`length`", meaning: "текущая вместимость (capacity) выделенного буфера" }
      ],
      workedExample: {
        title: "Расчёт адреса элемента в 2D-массиве и удаление из середины",
        problem: "Дан `uint16_t arr[2][3] = {{1, 3, 5}, {2, 4, 6}};`. Найти смещение в элементах и байтах для `arr[1][2]` (значение `6`).",
        answer: "Смещение $1 \\cdot 3 + 2 = 5$ элементов $= 5 \\cdot 2 = 10$ байт от начала `arr`."
      },
      steps: [
        {
          action: "Число столбцов в каждой строке равно `cols = 3`. Для элемента `[1][2]` пропускаем 1 полную строку (3 элемента) и ещё 2 элемента внутри 2-й строки: $1 \\cdot 3 + 2 = 5$.",
          why: "В памяти 2D-массив развёрнут в одну линию: `[1, 3, 5, 2, 4, 6]` — число `6` стоит на индексе `5`."
        },
        {
          action: "Каждый элемент типа `uint16_t` занимает $2$ байта, значит смещение в байтах равно $5 \\cdot 2 = 10$ байт.",
          why: "В C арифметика указателей `arr + 5` автоматически умножает смещение `5` на `sizeof(uint16_t) = 2`."
        }
      ],
      traps: [
        {
          title: "Критическая опечатка в цикле удаления на слайде 7!",
          detail: "На слайде 7 написано `for(i=where; i>size; ++i) data[i] = data[i+1];`. При `where < size` условие `i > size` **ложно с самого начала**, цикл не выполнится ни разу! Правильное условие: **`i < size - 1`** (чтобы при `i = size - 2` прочитать последний элемент `data[size - 1]` и не выйти за границу массива)."
        },
        {
          title: "Сдвигать элементы не в ту сторону при вставке",
          detail: "Если при вставке пойти слева направо (`for (i = where; i < size; ++i) data[i+1] = data[i]`), вы просто размножите один и тот же элемент `data[where]` по всему хвосту массива! При вставке всегда идём **справа налево**, при удалении — **слева направо**."
        }
      ],
      selfCheck: {
        question: "Почему при расширении динамического массива вместимость умножают на 2 (`length *= 2`), а не прибавляют по +1?",
        answer: "При прибавлении +1 каждое добавление вызывает копирование, и $n$ вставок стоили бы $1 + 2 + \\dots + n = O(n^2)$. При удвоении суммарное число копирований за $n$ вставок равно $1 + 2 + 4 + \\dots + n < 2n = O(n)$, то есть **амортизированно $O(1)$** на одну вставку."
      }
    },
    {
      id: "algo-04-c2",
      kind: "definition",
      title: "Односвязный и двусвязный списки (и задача удаления без `prev` за $O(1)$)",
      prereqs: [
        { text: "Структуры (`struct`), указатели и динамическая память (`malloc`/`free`).", termId: "linked-list" }
      ],
      intuition:
        "В массиве вставка в середину заставляет двигать миллион элементов. **Связный список** хранит каждый элемент в отдельном **узле (`Node`)** в произвольном месте кучи, а порядок задаётся указателями `next` (и `prev` в двусвязном списке). Чтобы вставить или выкинуть узел в середине, достаточно перекинуть 1–2 стрелки за $O(1)$ — ничего сдвигать не нужно. Плата за это: чтобы добраться до $i$-го элемента, приходится идти по цепочке от `head` за $O(n)$.",
      visual: {
        type: "svg",
        caption: "Односвязный список (вверху) и двусвязный список (внизу) с указателями head, tail и NULL",
        content: `<svg viewBox="0 0 540 185" width="540" height="185" role="img" aria-label="Схема односвязного и двусвязного списков">
  <defs>
    <marker id="ll-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="ll-arr-g" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#34D399"/>
    </marker>
  </defs>
  <!-- Односвязный -->
  <text x="14" y="20" fill="#93C5FD" font-size="11.5" font-weight="700">Односвязный список (next)</text>
  <text x="20" y="54" fill="#FCD34D" font-size="11" font-weight="600">head</text>
  <path d="M52,50 L78,50" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#ll-arr)"/>

  <rect x="82" y="34" width="76" height="32" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <line x1="134" y1="34" x2="134" y2="66" stroke="#262e40" stroke-width="1.2"/>
  <text x="108" y="54" fill="#E5E7EB" font-size="12" text-anchor="middle">A</text>
  <path d="M146,50 L194,50" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#ll-arr)"/>

  <rect x="198" y="34" width="76" height="32" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <line x1="250" y1="34" x2="250" y2="66" stroke="#262e40" stroke-width="1.2"/>
  <text x="224" y="54" fill="#E5E7EB" font-size="12" text-anchor="middle">B</text>
  <path d="M262,50 L310,50" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#ll-arr)"/>

  <rect x="314" y="34" width="76" height="32" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <line x1="366" y1="34" x2="366" y2="66" stroke="#262e40" stroke-width="1.2"/>
  <text x="340" y="54" fill="#E5E7EB" font-size="12" text-anchor="middle">C</text>
  <path d="M378,50 L432,50" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#ll-arr)"/>
  <text x="458" y="54" fill="#F87171" font-size="11.5" font-weight="700" text-anchor="middle">NULL</text>
  <text x="352" y="81" fill="#FCD34D" font-size="10.5" text-anchor="middle">▲ tail</text>

  <!-- Двусвязный -->
  <text x="14" y="108" fill="#6EE7B7" font-size="11.5" font-weight="700">Двусвязный список (prev + next)</text>
  <text x="42" y="148" fill="#F87171" font-size="11" font-weight="700" text-anchor="middle">NULL</text>
  <path d="M84,149 L64,149" stroke="#34D399" stroke-width="1.3" marker-end="url(#ll-arr-g)"/>

  <rect x="86" y="126" width="88" height="34" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <line x1="112" y1="126" x2="112" y2="160" stroke="#262e40"/>
  <line x1="148" y1="126" x2="148" y2="160" stroke="#262e40"/>
  <text x="130" y="147" fill="#E5E7EB" font-size="12" text-anchor="middle">A</text>

  <path d="M161,137 L212,137" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#ll-arr)"/>
  <path d="M214,151 L176,151" stroke="#34D399" stroke-width="1.4" marker-end="url(#ll-arr-g)"/>

  <rect x="216" y="126" width="88" height="34" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <line x1="242" y1="126" x2="242" y2="160" stroke="#262e40"/>
  <line x1="278" y1="126" x2="278" y2="160" stroke="#262e40"/>
  <text x="260" y="147" fill="#E5E7EB" font-size="12" text-anchor="middle">B</text>

  <path d="M291,137 L342,137" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#ll-arr)"/>
  <path d="M344,151 L306,151" stroke="#34D399" stroke-width="1.4" marker-end="url(#ll-arr-g)"/>

  <rect x="346" y="126" width="88" height="34" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.4"/>
  <line x1="372" y1="126" x2="372" y2="160" stroke="#262e40"/>
  <line x1="408" y1="126" x2="408" y2="160" stroke="#262e40"/>
  <text x="390" y="147" fill="#E5E7EB" font-size="12" text-anchor="middle">C</text>

  <path d="M421,137 L454,137" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#ll-arr)"/>
  <text x="480" y="141" fill="#F87171" font-size="11" font-weight="700" text-anchor="middle">NULL</text>
  <text x="130" y="176" fill="#FCD34D" font-size="10.5" text-anchor="middle">▲ head</text>
  <text x="390" y="176" fill="#FCD34D" font-size="10.5" text-anchor="middle">▲ tail</text>
</svg>`
      },
      formal:
        "**Структура узла:**\n" +
        "```c\n" +
        "struct Node {\n" +
        "    int data;           // полезные данные\n" +
        "    struct Node *next;  // указатель на следующий узел\n" +
        "    struct Node *prev;  // только для двусвязного списка\n" +
        "};\n" +
        "```\n" +
        "**Сложности операций (когда место уже найдено):**\n" +
        "- Доступ к $i$-му элементу: **$O(n)$** (проход от `head`).\n" +
        "- Подсчёт длины: **$O(n)$** (или **$O(1)$**, если хранить отдельное поле `size`).\n" +
        "- Вставка после известного узла (или в начало/конец при наличии `head`/`tail`): **$O(1)$** + выделение памяти (`malloc`).\n" +
        "- Удаление при известном предыдущем узле: **$O(1)$** + `free()`.\n" +
        "- Обход односвязного списка:\n" +
        "```c\n" +
        "for (Node *cur = head; cur != NULL; cur = cur->next) print(cur->data);\n" +
        "```",
      symbolLegend: [
        { symbol: "`head` / `tail`", meaning: "указатели на первый (голову) и последний (хвост) узлы списка" },
        { symbol: "`NULL`", meaning: "признак конца списка (`tail->next == NULL`)" }
      ],
      workedExample: {
        title: "Вопрос со слайда 11: удаление узла `p` из односвязного списка за $O(1)$ без указателя на предыдущий узел",
        problem: "Дан указатель `Node *p` на узел `B` в списке `A -> B -> C -> D -> NULL` (указателя на `A` нет!). Как удалить `B` за $O(1)$? И что делать, если `p` — последний узел `D`?",
        answer: "Скопировать данные из `C` в `B`, перенаправить `B->next` на `D` и удалить узел `C`. Для последнего узла `D` этот трюк **не работает** за $O(1)$."
      },
      steps: [
        {
          action: "Проверяем, что `p->next != NULL` (узел не последний). Сохраняем `Node *tmp = p->next;` (это узел `C`).",
          why: "Мы не можем поменять `A->next`, потому что в односвязном списке нет пути назад от `B` к `A`."
        },
        {
          action: "Копируем содержимое следующего узла в текущий: `p->data = tmp->data;` (теперь в узле `p` лежит `C`).",
          why: "Логически значение `B` исчезло, а на его месте оказалось `C` — указатель `A->next` по-прежнему валиден!"
        },
        {
          action: "Перекидываем ссылку через `tmp`: `p->next = tmp->next;` (если `tmp == tail`, обновляем `tail = p`) и освобождаем память `free(tmp);`.",
          why: "Мы физически удалили следующий узел `tmp`, сохранив целостность цепочки за $O(1)$."
        },
        {
          action: "Случай последнего узла (`p->next == NULL`): следующего узла нет, копировать неоткуда! Чтобы обнулить `prev->next = NULL`, придётся пройти от `head` до предпоследнего узла за **$O(n)$** (либо изначально использовать двусвязный список).",
          why: "Это любимый дополнительный вопрос на защите лабы по связным спискам."
        }
      ],
      traps: [
        {
          title: "Утечка памяти или Use-After-Free при удалении узла",
          detail: "Нельзя делать `free(p); p = p->next;` — чтение `p->next` после `free(p)` это **UB**! Сначала сохрани `Node *next = p->next;`, затем `free(p);`, затем `p = next;`."
        },
        {
          title: "Потерять голову `head` при обходе списка",
          detail: "На слайде 13 цикл двигает сам указатель `plist = plist->next;`. После окончания цикла `plist == NULL` — если у тебя не было копии `head`, ты потерял доступ ко всему списку и получил утечку памяти! Всегда заводи временный бегунок `Node *cur = head;`."
        }
      ],
      selfCheck: {
        question: "За сколько времени удаляется последний элемент (`tail`) в односвязном списке и в двусвязном списке?",
        answer: "В односвязном — за **$O(n)$** (нужно найти предпоследний элемент, чтобы поставить ему `next = NULL` и обновить `tail`). В двусвязном — за **$O(1)$** через `tail->prev`."
      }
    },
    {
      id: "algo-04-c3",
      kind: "algorithm",
      title: "Инверсия (разворот) односвязного списка на месте за $O(n)$ и $O(1)$ памяти",
      prereqs: [
        { text: "Устройство односвязного списка (`data`, `next`, `NULL`).", termId: "linked-list" }
      ],
      intuition:
        "Чтобы развернуть цепочку стрелок `A -> B -> C -> NULL` в `NULL <- A <- B <- C`, нужно пройти по узлам и у каждого перекинуть `next` на предыдущий. Но как только мы перекинули `plist->next = pprev`, мы бы потеряли ссылку на оставшийся хвост списка! Поэтому нам нужны ровно **три указателя**: `pprev` (уже развёрнутый кусок), `plist` (текущий узел) и `tmp` (сохранённый следующий узел, чтобы не потерять хвост).",
      visual: {
        type: "svg",
        caption: "Один шаг разворота узла B: сначала сохраняем tmp = B->next, затем перекидываем B->next = pprev, затем сдвигаем пару (pprev, plist)",
        content: `<svg viewBox="0 0 540 140" width="540" height="140" role="img" aria-label="Шаг алгоритма инверсии односвязного списка">
  <defs>
    <marker id="inv-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60A5FA"/>
    </marker>
    <marker id="inv-arr-a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#F59E0B"/>
    </marker>
  </defs>
  <text x="38" y="64" fill="#F87171" font-size="11" font-weight="700" text-anchor="middle">NULL</text>

  <rect x="86" y="42" width="70" height="34" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
  <text x="121" y="63" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">A</text>
  <path d="M86,59 L60,59" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#inv-arr)"/>
  <text x="121" y="28" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">pprev</text>

  <rect x="218" y="42" width="70" height="34" rx="5" fill="#1c2231" stroke="#F59E0B" stroke-width="1.7"/>
  <text x="253" y="63" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">B</text>
  <text x="253" y="28" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">plist</text>

  <!-- Новая перекинутая стрелка B -> A -->
  <path d="M218,59 L160,59" stroke="#F59E0B" stroke-width="1.8" marker-end="url(#inv-arr-a)"/>
  <text x="189" y="49" fill="#FCD34D" font-size="10" text-anchor="middle">2. next=pprev</text>

  <rect x="350" y="42" width="70" height="34" rx="5" fill="#1c2231" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="385" y="63" fill="#C4B5FD" font-size="12" font-weight="700" text-anchor="middle">C</text>
  <text x="385" y="28" fill="#C4B5FD" font-size="11" font-weight="700" text-anchor="middle">1. tmp</text>

  <path d="M420,59 L464,59" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#inv-arr)"/>
  <text x="492" y="64" fill="#F87171" font-size="11" font-weight="700" text-anchor="middle">NULL</text>

  <text x="270" y="106" fill="#E5E7EB" font-size="11" text-anchor="middle">3. Сдвиг вправо: pprev = plist (B), затем plist = tmp (C)</text>
  <text x="270" y="124" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Когда plist == NULL, новое начало списка лежит в pprev</text>
</svg>`
      },
      formal:
        "**Алгоритм итеративной инверсии односвязного списка** (`05 Списки`, сл. 14):\n" +
        "```c\n" +
        "Node *pprev = NULL;\n" +
        "while (plist != NULL) {\n" +
        "    Node *tmp = plist->next; // 1. сохраняем хвост\n" +
        "    plist->next = pprev;     // 2. разворачиваем стрелку\n" +
        "    pprev = plist;           // 3. двигаем pprev вперёд\n" +
        "    plist = tmp;             // 4. двигаем plist вперёд\n" +
        "}\n" +
        "plist = pprev; // новое начало развёрнутого списка\n" +
        "```\n" +
        "**Сложность:** время **$O(n)$** (ровно один проход), дополнительная память **$O(1)$** (3 указателя, без создания новых узлов).",
      symbolLegend: [
        { symbol: "`pprev`", meaning: "указатель на предыдущий (уже развёрнутый) узел; стартует с `NULL`" },
        { symbol: "`plist`", meaning: "указатель на текущий обрабатываемый узел" },
        { symbol: "`tmp`", meaning: "временный указатель на следующий узел до разрыва связи" }
      ],
      workedExample: {
        title: "Трассировка разворота списка `10 -> 20 -> 30 -> NULL`",
        problem: "Выписать значения `pprev`, `plist`, `tmp` и связи на каждой итерации цикла `while`.",
        answer: "Итоговый список: `30 -> 20 -> 10 -> NULL`, `plist` указывает на `30`."
      },
      steps: [
        {
          action: "Старт: `pprev = NULL`, `plist = [10]`.",
          why: "Первый элемент `[10]` станет последним, поэтому его `next` должен стать `NULL`."
        },
        {
          action: "Итерация 1: `tmp = [20]`; `[10]->next = NULL`; `pprev = [10]`; `plist = [20]`.",
          why: "Список разделился на развёрнутую часть `10 -> NULL` и остаток `20 -> 30 -> NULL`."
        },
        {
          action: "Итерация 2: `tmp = [30]`; `[20]->next = [10]`; `pprev = [20]`; `plist = [30]`.",
          why: "Теперь развёрнутая часть `20 -> 10 -> NULL`, остаток `30 -> NULL`."
        },
        {
          action: "Итерация 3: `tmp = NULL`; `[30]->next = [20]`; `pprev = [30]`; `plist = NULL`. Цикл завершается, `plist = pprev = [30]`.",
          why: "Получили `30 -> 20 -> 10 -> NULL`. Работает корректно и для пустого списка (`NULL`), и для списка из 1 элемента!"
        }
      ],
      traps: [
        {
          title: "Забыть присвоить `plist = pprev` после цикла",
          detail: "В момент выхода из `while (plist != NULL)` переменная `plist` равна `NULL`! Настоящая новая голова списка хранится в `pprev`."
        },
        {
          title: "Перепутать порядок строк `plist->next = pprev` и `tmp = plist->next`",
          detail: "Если сначала перезаписать `plist->next`, то ссылка на остаток списка будет навсегда потеряна."
        }
      ],
      selfCheck: {
        question: "Что вернёт этот алгоритм для пустого списка (`plist == NULL`) и для списка из одного узла `A -> NULL`?",
        answer: "Для пустого цикл не выполнится, `plist = pprev = NULL`. Для одного узла за 1 итерацию `A->next = NULL`, `pprev = A`, `plist = NULL`, затем `plist = A`. Оба крайних случая работают без дополнительных `if`."
      }
    },
    {
      id: "algo-04-c4",
      kind: "algorithm",
      title: "Очередь (FIFO) и циклический буфер (Ring Buffer)",
      prereqs: [
        { text: "Односвязный список (`head`, `tail`) и операция остатка от деления `%`.", termId: "queue-fifo" }
      ],
      intuition:
        "Очередь работает как обычная очередь в кассу: **первым пришёл — первым ушёл (FIFO)**. На односвязном списке она пишется напрямую: добавляем в `tail`, забираем из `head`, всё за $O(1)$. Но в драйверах, аудио- и сетевых потоках динамические `malloc`/`free` слишком медленны. Там используют **циклический буфер (Ring Buffer)** — массив фиксированного размера, «свёрнутый в кольцо» с помощью остатка `% length`.",
      visual: {
        type: "svg",
        caption: "Циклический буфер (Ring Buffer) длиной length = 8: после ячейки [7] индекс по модулю 8 снова переходит в [0]",
        content: `<svg viewBox="0 0 540 175" width="540" height="175" role="img" aria-label="Схема циклического буфера">
  <defs>
    <marker id="rb-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60A5FA"/>
    </marker>
  </defs>
  <text x="150" y="22" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">head = 2 (чтение)</text>
  <path d="M150,27 L150,45" stroke="#34D399" stroke-width="1.5"/>
  <text x="382" y="22" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">tail = 6 (запись)</text>
  <path d="M382,27 L382,45" stroke="#F59E0B" stroke-width="1.5"/>

  <!-- Ячейки 0..7 -->
  <rect x="20" y="48" width="56" height="36" rx="4" fill="#161b26" stroke="#262e40"/>
  <rect x="78" y="48" width="56" height="36" rx="4" fill="#161b26" stroke="#262e40"/>
  <rect x="136" y="48" width="56" height="36" rx="4" fill="#1c2231" stroke="#34D399" stroke-width="1.6"/>
  <text x="164" y="70" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">A</text>
  <rect x="194" y="48" width="56" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="222" y="70" fill="#E5E7EB" font-size="12" text-anchor="middle">B</text>
  <rect x="252" y="48" width="56" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="280" y="70" fill="#E5E7EB" font-size="12" text-anchor="middle">C</text>
  <rect x="310" y="48" width="56" height="36" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="338" y="70" fill="#E5E7EB" font-size="12" text-anchor="middle">D</text>
  <rect x="368" y="48" width="56" height="36" rx="4" fill="#161b26" stroke="#F59E0B" stroke-dasharray="4 3" stroke-width="1.5"/>
  <rect x="426" y="48" width="56" height="36" rx="4" fill="#161b26" stroke="#262e40"/>

  <!-- Индексы -->
  <text x="48" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[0]</text>
  <text x="106" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[1]</text>
  <text x="164" y="99" fill="#6EE7B7" font-size="10" text-anchor="middle">[2]</text>
  <text x="222" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[3]</text>
  <text x="280" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[4]</text>
  <text x="338" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[5]</text>
  <text x="396" y="99" fill="#FCD34D" font-size="10" text-anchor="middle">[6]</text>
  <text x="454" y="99" fill="#9CA3AF" font-size="10" text-anchor="middle">[7]</text>

  <!-- Замыкание кольца -->
  <path d="M482,66 L508,66 L508,122 L48,122 L48,105" fill="none" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#rb-arr)"/>
  <text x="278" y="138" fill="#93C5FD" font-size="11" text-anchor="middle">Замыкание по модулю: next_idx = (idx + 1) % length</text>
  <text x="278" y="158" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Занято элементов (если не полон): (tail − head + length) % length = (6 − 2 + 8) % 8 = 4</text>
</svg>`
      },
      formal:
        "**Очередь (Queue, FIFO — First In, First Out):**\n" +
        "- `enqueue` / `push` — добавить в конец (`tail`), $O(1)$.\n" +
        "- `dequeue` / `pop` — удалить и вернуть из начала (`head`), $O(1)$.\n" +
        "- `peek` / `front` — посмотреть первый элемент без удаления, $O(1)$.\n" +
        "- `is_empty` — проверить, пуста ли очередь, $O(1)$.\n\n" +
        "**Циклический буфер (Ring Buffer)** на массиве длины `length`:\n" +
        "- Запись: `buf[tail] = val; tail = (tail + 1) % length;`\n" +
        "- Чтение: `val = buf[head]; head = (head + 1) % length;`\n" +
        "- **Проблема `head == tail`:** это условие выполняется и когда буфер **пуст**, и когда он **полон**. Два стандартных решения:\n" +
        "  1. Хранить булев флаг `full` (или счётчик `count`).\n" +
        "  2. Оставлять **1 граничную (всегда пустую) ячейку**: буфер считается полным, когда `(tail + 1) % length == head` (вмещает `length - 1` элементов).\n" +
        "- **Стратегии при переполнении:** либо **ошибка записи** (отброс нового), либо **перезапись самого старого** элемента (с одновременным сдвигом `head = (head + 1) % length`).",
      symbolLegend: [
        { symbol: "FIFO", meaning: "First In, First Out — первым пришёл, первым вышел" },
        { symbol: "`head` / `tail`", meaning: "индексы чтения (головы) и следующей записи (хвоста) в кольцевом буфере" },
        { symbol: "`(tail - head + length) % length`", meaning: "формула числа занятых элементов (при `full == false`)" }
      ],
      workedExample: {
        title: "Подсчёт числа элементов в кольцевом буфере, когда `tail` обогнал конец массива",
        problem: "В буфере длиной `length = 8` сейчас `head = 6`, `tail = 2` (буфер не полон). Сколько в нём занятых элементов и в каких индексах они лежат?",
        answer: "4 элемента, лежат в ячейках `[6]`, `[7]`, `[0]`, `[1]`."
      },
      steps: [
        {
          action: "Подставляем в формулу `(tail - head + length) % length`: `(2 - 6 + 8) % 8 = 4 % 8 = 4`.",
          why: "Прибавляем `+ length`, чтобы разность `2 - 6 = -4` не оказалась отрицательной (в C оператор `%` для отрицательных чисел возвращает отрицательный остаток!)."
        },
        {
          action: "Проверяем вручную, шагая от `head = 6` до `tail = 2` по модулю 8: `6 -> 7 -> 0 -> 1` (останавливаемся перед `tail = 2`). Ровно 4 занятых ячейки.",
          why: "Совпадение формулы и ручного обхода подтверждает расчёт."
        }
      ],
      traps: [
        {
          title: "UB на слайде 18: `tail = (++tail) % length`!",
          detail: "На слайде 18 написано `tail = (++tail) % length` и `head = (++head) % length`. В языке C (C99/C11) одновременное изменение `tail` через `++tail` и присваивание в тот же `tail` без точки следования — это **Undefined Behavior (UB)**! На защите всегда пиши безопасно: **`tail = (tail + 1) % length;`**."
        },
        {
          title: "Отрицательный остаток `(tail - head) % length` в Си",
          detail: "В Си `(-4) % 8` равно `-4`, а НЕ `4`! Поэтому в формуле длины обязательно прибавляют `length`: `(tail - head + length) % length`."
        }
      ],
      selfCheck: {
        question: "Если в кольцевом буфере длиной 10 используется способ с 1 граничной пустой ячейкой, сколько максимум элементов он хранит и как проверить, что он полон?",
        answer: "Максимум $10 - 1 = 9$ элементов. Условие полноты: `(tail + 1) % 10 == head` (а пустоты: `head == tail`)."
      }
    },
    {
      id: "algo-04-c5",
      kind: "definition",
      title: "Стек (LIFO), Дек (Deque) и Очередь с приоритетом",
      prereqs: [
        { text: "Массив и связный список, принцип FIFO очереди.", termId: "stack-lifo" }
      ],
      intuition:
        "**Стек** — это стопка тарелок: кладём и снимаем только с самого верха (**LIFO**). **Дек** (двусторонняя очередь) разрешает добавлять и удалять с обоих концов за $O(1)$ — он умеет работать и как стек, и как очередь. В C++ `std::deque` устроен хитро: вместо одного огромного массива он хранит **таблицу указателей на фиксированные блоки**, что даёт и быстрые вставки с обоих концов, и обращение по индексу `d[i]` за $O(1)$. А **очередь с приоритетом** вообще не список — она отдаёт не «первого по времени», а «самого важного» (обычно реализована на двоичной куче).",
      visual: {
        type: "svg",
        caption: "Устройство std::deque в C++: массив указателей на блоки фиксированного размера и двойная индексация за O(1)",
        content: `<svg viewBox="0 0 540 165" width="540" height="165" role="img" aria-label="Устройство std::deque на блоках">
  <defs>
    <marker id="dq-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60A5FA"/>
    </marker>
  </defs>
  <!-- Карта указателей (map) -->
  <text x="64" y="18" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Карта указателей</text>
  <rect x="34" y="26" width="60" height="24" rx="3" fill="#161b26" stroke="#262e40"/>
  <rect x="34" y="52" width="60" height="24" rx="3" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="64" y="68" fill="#93C5FD" font-size="10.5" text-anchor="middle">ptr[1]</text>
  <rect x="34" y="78" width="60" height="24" rx="3" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="64" y="94" fill="#93C5FD" font-size="10.5" text-anchor="middle">ptr[2]</text>
  <rect x="34" y="104" width="60" height="24" rx="3" fill="#161b26" stroke="#262e40"/>
  <text x="64" y="144" fill="#9CA3AF" font-size="10" text-anchor="middle">резерв сверху/снизу</text>

  <!-- Стрелки к блокам -->
  <path d="M94,64 L162,48" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#dq-arr)"/>
  <path d="M94,90 L162,106" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#dq-arr)"/>

  <!-- Блок 1 -->
  <text x="234" y="22" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">front ↓</text>
  <rect x="166" y="30" width="46" height="32" rx="3" fill="#161b26" stroke="#262e40"/>
  <rect x="214" y="30" width="46" height="32" rx="3" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
  <text x="237" y="50" fill="#E5E7EB" font-size="11" text-anchor="middle">e0</text>
  <rect x="262" y="30" width="46" height="32" rx="3" fill="#1c2231" stroke="#60A5FA"/>
  <text x="285" y="50" fill="#E5E7EB" font-size="11" text-anchor="middle">e1</text>
  <rect x="310" y="30" width="46" height="32" rx="3" fill="#1c2231" stroke="#60A5FA"/>
  <text x="333" y="50" fill="#E5E7EB" font-size="11" text-anchor="middle">e2</text>
  <rect x="358" y="30" width="46" height="32" rx="3" fill="#1c2231" stroke="#60A5FA"/>
  <text x="381" y="50" fill="#E5E7EB" font-size="11" text-anchor="middle">e3</text>
  <text x="468" y="50" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Блок размера B</text>

  <!-- Блок 2 -->
  <rect x="166" y="90" width="46" height="32" rx="3" fill="#1c2231" stroke="#60A5FA"/>
  <text x="189" y="110" fill="#E5E7EB" font-size="11" text-anchor="middle">e4</text>
  <rect x="214" y="90" width="46" height="32" rx="3" fill="#1c2231" stroke="#60A5FA"/>
  <text x="237" y="110" fill="#E5E7EB" font-size="11" text-anchor="middle">e5</text>
  <rect x="262" y="90" width="46" height="32" rx="3" fill="#1c2231" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="285" y="110" fill="#E5E7EB" font-size="11" text-anchor="middle">e6</text>
  <rect x="310" y="90" width="46" height="32" rx="3" fill="#161b26" stroke="#262e40"/>
  <rect x="358" y="90" width="46" height="32" rx="3" fill="#161b26" stroke="#262e40"/>
  <text x="285" y="140" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">↑ back</text>
  <text x="468" y="110" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Блок размера B</text>

  <text x="348" y="158" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Доступ к i-му: номер блока = (offset + i) / B, внутри = (offset + i) % B → O(1)</text>
</svg>`
      },
      formal:
        "1. **Стек (Stack, LIFO — Last In, First Out):** операции `push` (положить на вершину), `pop` (снять и вернуть верхний), `peek`/`top` (посмотреть верхний), `is_empty` — все за **$O(1)$**. Чаще всего реализуется на массиве фиксированного размера.\n" +
        "   - Переполнение полностью заполненного стека: **Stack Overflow**.\n" +
        "   - Попытка `pop()` из пустого стека: **Stack Underflow**.\n" +
        "2. **Дек (Deque — Double-Ended Queue):** поддерживает `push_front`, `push_back`, `pop_front`, `pop_back`, `front`, `back`, `empty`, `size`. В `std::deque` (C++) реализован как массив указателей на блоки фиксированного размера $B$: и операции на концах, и доступ к $i$-му элементу работают за **$O(1)$** (амортизированно).\n" +
        "3. **Очередь с приоритетом (Priority Queue):** абстрактный тип данных, извлекающий элемент с максимальным (или минимальным) приоритетом. Реализуется на базе **двоичной кучи** (или биномиальной/спаренной кучи), а не обычного списка.",
      symbolLegend: [
        { symbol: "LIFO", meaning: "Last In, First Out — последним пришёл, первым ушёл" },
        { symbol: "`B`", meaning: "фиксированный размер одного блока элементов в `std::deque`" }
      ],
      workedExample: {
        title: "Индексация в `std::deque` на блоках размера $B = 5$",
        problem: "Пусть в первом блоке `offset = 1` (ячейка `0` пуста, `e0` стоит в ячейке `1`), размер блока $B = 5$. Найти блок и индекс внутри блока для элемента `e5` ($i = 5$).",
        answer: "Блок `1` (второй блок), индекс внутри блока `1`."
      },
      steps: [
        {
          action: "Считаем линейную позицию от начала первого блока: `pos = offset + i = 1 + 5 = 6`.",
          why: "Учитываем пустые ячейки перед `front` в самом первом блоке."
        },
        {
          action: "Делим на размер блока $B = 5$: номер блока `6 / 5 = 1`, смещение внутри блока `6 % 5 = 1`.",
          why: "Целочисленное деление и остаток работают за $O(1)$ — не нужно обходить цепочку блоков как в связном списке."
        }
      ],
      traps: [
        {
          title: "Думать, что `std::deque` хранит все элементы в одном непрерывном массиве",
          detail: "В отличие от `std::vector`, элементы `std::deque` раскиданы по отдельным блокам, поэтому передавать `&d[0]` в C-функцию, ожидающую непрерывный массив, **нельзя**!"
        }
      ],
      selfCheck: {
        question: "Как называется ситуация, когда стек на массиве полностью заполнен и в него пытаются сделать `push()` (вопрос со сл. 21)?",
        answer: "**Переполнение стека (Stack Overflow)**."
      }
    },
    {
      id: "algo-04-c6",
      kind: "algorithm",
      title: "Обратная польская запись (RPN) и алгоритм стековой машины",
      prereqs: [
        { text: "Операции стека `push` и `pop` за $O(1)$.", termId: "rpn" }
      ],
      intuition:
        "В привычной (инфиксной) записи `2 + 2 * 2` компьютеру мешают приоритеты и скобки. В **обратной польской записи (RPN / постфиксной)** знак операции пишется *после* двух своих чисел: вместо `33 - 3` пишем `33 3 -`. Благодаря этому **скобки не нужны вообще**, а выражение вычисляется за один проход слева направо с помощью одного стека чисел.",
      formal:
        "**Алгоритм вычисления RPN-выражения** (`05 Списки`, сл. 26):\n" +
        "1. Читаем токены (числа и операторы) слева направо (обычно из входной очереди после парсинга строки).\n" +
        "2. Если токен — **число (операнд $x$)** $\\Rightarrow$ `push(x)` в стек.\n" +
        "3. Если токен — **бинарный оператор `OP`** $\\Rightarrow$ снимаем два верхних числа: **`a = pop()`** (правый операнд!), **`b = pop()`** (левый операнд!), и кладём обратно **`push(b OP a)`**.\n" +
        "4. После прочтения всех токенов в стеке должно остаться **ровно одно число** — это ответ.\n" +
        "5. Если в процессе стек оказался пуст раньше времени (не хватило операндов) или в конце осталось не 1 число $\\Rightarrow$ выражение **недопустимо (синтаксическая ошибка)**.\n\n" +
        "**Сложность:** время **$O(n)$**, память **$O(n)$** в худшем случае.",
      symbolLegend: [
        { symbol: "RPN", meaning: "Reverse Polish Notation — обратная польская (постфиксная) запись" },
        { symbol: "`b OP a`", meaning: "критический порядок операндов: первым снимается правый (`a`), вторым — левый (`b`)" }
      ],
      workedExample: {
        title: "Полная трассировка выражения со слайда 25: `2 2 * 2 + 33 3 - 10 / -`",
        problem: "Вычислить RPN-выражение `2 2 * 2 + 33 3 - 10 / -` на стеке и сверить с инфиксом `2 + 2 * 2 - (33 - 3) / 10`.",
        answer: "`3`."
      },
      steps: [
        {
          action: "Читаем `2`, `2` $\\Rightarrow$ стек `[2, 2]`. Токен `*`: `a = 2, b = 2`, кладём `2 * 2 = 4` $\\Rightarrow$ стек `[4]`.",
          why: "Операнды кладём в стек, оператор применяем к двум верхним элементам."
        },
        {
          action: "Читаем `2` $\\Rightarrow$ стек `[4, 2]`. Токен `+`: `a = 2, b = 4`, кладём `4 + 2 = 6` $\\Rightarrow$ стек `[6]`.",
          why: "Левая часть `2 + 2 * 2 = 6` вычислена и лежит в глубине стека."
        },
        {
          action: "Читаем `33`, `3` $\\Rightarrow$ стек `[6, 33, 3]`. Токен `-`: `a = pop() = 3`, `b = pop() = 33`, кладём `b - a = 33 - 3 = 30` $\\Rightarrow$ стек `[6, 30]`.",
          why: "Именно порядок `b - a` даёт `33 - 3 = 30`, а не `3 - 33 = -30`!"
        },
        {
          action: "Читаем `10` $\\Rightarrow$ стек `[6, 30, 10]`. Токен `/`: `a = 10, b = 30`, кладём `30 / 10 = 3` $\\Rightarrow$ стек `[6, 3]`.",
          why: "Снова `b / a = 30 / 10 = 3`."
        },
        {
          action: "Токен `-`: `a = 3, b = 6`, кладём `6 - 3 = 3` $\\Rightarrow$ стек `[3]`. Токены кончились, в стеке ровно 1 число `3`.",
          why: "Проверка в инфиксе: `2 + 4 - 30 / 10 = 6 - 3 = 3`. Полное совпадение!"
        }
      ],
      traps: [
        {
          title: "Перепутать `a OP b` и `b OP a` для вычитания и деления",
          detail: "Для `+` и `*` порядок не важен, но для `-`, `/` и `^` он критичен! В стек сначала попал левый операнд `b`, потом правый `a`, значит `pop()` первым достанет **правый** `a`. Всегда считай **`b OP a`**."
        }
      ],
      selfCheck: {
        question: "Что произойдёт на стековой машине с некорректным выражением `2 3 + 4`?",
        answer: "После `2 3 +` в стеке `[5]`, после `4` в стеке `[5, 4]`. Вход кончился, а в стеке **2 числа** (не ровно 1) $\\Rightarrow$ выражение признаётся недопустимым."
      }
    },
    {
      id: "algo-04-c7",
      kind: "algorithm",
      title: "Алгоритм Дейкстры («Сортировочная станция» / Shunting-yard)",
      prereqs: [
        { text: "Обратная польская запись (RPN), стек и очередь.", termId: "shunting-yard" }
      ],
      intuition:
        "Как автоматически превратить человеческую формулу со скобками в RPN за один проход? Эдсгер Дейкстра придумал аналогию с железнодорожной **сортировочной станцией**: числа (вагоны) едут сразу в выходную очередь, а операторы заезжают в тупик (**стек операторов**), где ждут своей очереди. Если на вершине тупика стоит более приоритетный оператор (например `*`, а приехал `+`), он обязан выехать в выход раньше нового.",
      visual: {
        type: "svg",
        caption: "Схема «сортировочной станции» Дейкстры для выражения 2 + 2 * 2: выходная очередь строго по алгоритму — 2 2 2 * +",
        content: `<svg viewBox="0 0 540 168" width="540" height="168" role="img" aria-label="Схема алгоритма Дейкстры Shunting-yard">
  <defs>
    <marker id="sy-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0.5 L6,3 L0,5.5 Z" fill="#60A5FA"/>
    </marker>
  </defs>
  <!-- Входная очередь -->
  <text x="90" y="20" fill="#9CA3AF" font-size="11" font-weight="600" text-anchor="middle">Входная очередь</text>
  <rect x="14" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#F59E0B"/>
  <text x="29" y="47" fill="#FCD34D" font-size="12" text-anchor="middle">2</text>
  <rect x="46" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="61" y="47" fill="#93C5FD" font-size="12" text-anchor="middle">+</text>
  <rect x="78" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#F59E0B"/>
  <text x="93" y="47" fill="#FCD34D" font-size="12" text-anchor="middle">2</text>
  <rect x="110" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="125" y="47" fill="#93C5FD" font-size="12" text-anchor="middle">*</text>
  <rect x="142" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#F59E0B"/>
  <text x="157" y="47" fill="#FCD34D" font-size="12" text-anchor="middle">2</text>

  <path d="M174,43 L210,43" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#sy-arr)"/>

  <!-- Центр: алгоритм -->
  <rect x="214" y="24" width="112" height="38" rx="19" fill="#1c2231" stroke="#A78BFA" stroke-width="1.6"/>
  <text x="270" y="47" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">Дейкстра</text>

  <path d="M326,43 L362,43" stroke="#60A5FA" stroke-width="1.5" marker-end="url(#sy-arr)"/>

  <!-- Выходная очередь RPN -->
  <text x="444" y="20" fill="#6EE7B7" font-size="11" font-weight="600" text-anchor="middle">Выход (RPN)</text>
  <rect x="366" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#34D399"/>
  <text x="381" y="47" fill="#E5E7EB" font-size="12" text-anchor="middle">2</text>
  <rect x="398" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#34D399"/>
  <text x="413" y="47" fill="#E5E7EB" font-size="12" text-anchor="middle">2</text>
  <rect x="430" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#34D399"/>
  <text x="445" y="47" fill="#E5E7EB" font-size="12" text-anchor="middle">2</text>
  <rect x="462" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="477" y="47" fill="#93C5FD" font-size="12" text-anchor="middle">*</text>
  <rect x="494" y="28" width="30" height="30" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="509" y="47" fill="#93C5FD" font-size="12" text-anchor="middle">+</text>

  <!-- Стек операторов -->
  <path d="M270,62 L270,86" stroke="#60A5FA" stroke-width="1.4" marker-end="url(#sy-arr)"/>
  <rect x="242" y="90" width="56" height="28" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="270" y="109" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">* (верх)</text>
  <rect x="242" y="120" width="56" height="28" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="270" y="139" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">+</text>
  <text x="270" y="162" fill="#9CA3AF" font-size="10.5" text-anchor="middle">Стек операторов (тупик)</text>
</svg>`
      },
      formal:
        "**Правила алгоритма Дейкстры (Shunting-yard)** для перевода инфикса в RPN за один проход ($O(n)$):\n" +
        "1. **Число / переменная** $\\Rightarrow$ сразу в выход.\n" +
        "2. **Оператор `op1`:** пока на вершине стека лежит оператор `op2` (не `'('`), такой что:\n" +
        "   - $\\text{prio}(op_2) > \\text{prio}(op_1)$, **ИЛИ**\n" +
        "   - $\\text{prio}(op_2) == \\text{prio}(op_1)$ и `op1` **левоассоциативен**,\n" +
        "   выталкиваем `op2` из стека в выход. Затем кладём `op1` в стек.\n" +
        "3. **Открывающая скобка `'('`** $\\Rightarrow$ кладём в стек.\n" +
        "4. **Закрывающая скобка `')'`** $\\Rightarrow$ выталкиваем операторы из стека в выход, пока на вершине не окажется `'('`; саму `'('` удаляем без вывода (если `'('` не найдена — ошибка несогласованных скобок).\n" +
        "5. **Конец выражения** $\\Rightarrow$ переносим все оставшиеся операторы из стека в выход (если встретилась `'('` — ошибка скобок).\n\n" +
        "**Приоритеты операторов (от высшего к низшему):**\n" +
        "1. Скобки `()` и функции (`sin`, `cos`, `sqrt`).\n" +
        "2. Унарный минус и возведение в степень `^` (**правоассоциативны**: $2^{3^2} = 2^{(3^2)} = 512$).\n" +
        "3. Умножение `*` и деление `/` (**левоассоциативны**).\n" +
        "4. Сложение `+` и вычитание `-` (**левоассоциативны**).",
      symbolLegend: [
        { symbol: "Левоассоциативность", meaning: "`a - b - c` означает `(a - b) - c`; оператор с равным приоритетом выталкивается из стека" },
        { symbol: "Правоассоциативность", meaning: "`a ^ b ^ c` означает `a ^ (b ^ c)`; оператор с равным приоритетом НЕ выталкивается из стека" }
      ],
      workedExample: {
        title: "Пошаговый перевод `(10 - 2) * 3 ^ 2 ^ 3` в RPN",
        problem: "Применить алгоритм Дейкстры, чтобы увидеть работу скобок и правоассоциативности `^`.",
        answer: "`10 2 - 3 2 3 ^ ^ *`."
      },
      steps: [
        {
          action: "`(` $\\to$ стек `[(]`. `10` $\\to$ выход `10`. `-` $\\to$ стек `[(, -]`. `2` $\\to$ выход `10 2`.",
          why: "Числа идут в выход, скобка и оператор `-` — в стек."
        },
        {
          action: "`)` $\\to$ выталкиваем `-` в выход (`10 2 -`) и удаляем `(` из стека. Стек пуст `[]`.",
          why: "Закрывающая скобка завершает подвыражение внутри скобок."
        },
        {
          action: "`*` $\\to$ стек `[*]`. `3` $\\to$ выход `10 2 - 3`. Первый `^` (приоритет выше `*`) $\\to$ кладём в стек `[*, ^]`. `2` $\\to$ выход `10 2 - 3 2`.",
          why: "У `^` приоритет выше `*`, поэтому `*` остаётся ждать в стеке."
        },
        {
          action: "Второй `^`: на вершине тоже `^` (приоритет равен), но `^` **правоассоциативен**, поэтому верхний `^` НЕ выталкиваем! Стек `[*, ^, ^]`. Затем `3` $\\to$ выход `10 2 - 3 2 3`.",
          why: "Именно благодаря этому $3^{2^3}$ посчитается как $3^{(2^3)} = 3^8$, а не $(3^2)^3 = 3^6$."
        },
        {
          action: "Конец выражения: выгружаем стек сверху вниз (`^`, `^`, `*`) в выход $\\Rightarrow$ `10 2 - 3 2 3 ^ ^ *`.",
          why: "Проверка на стековой машине: `10 - 2 = 8`; `2 ^ 3 = 8`; `3 ^ 8 = 6561`; `8 * 6561 = 52488`."
        }
      ],
      traps: [
        {
          title: "Неточность на картинке слайда 30: `2 2 * 2 +` vs `2 2 2 * +`",
          detail: "На слайде 30 для входа `\"2+2*2\"` в выходной очереди нарисовано `2 2 * 2 +`. Хотя результат равен 6, **строго по алгоритму Дейкстры** получится **`2 2 2 * +`**: сначала в выход уйдёт `2`, `+` ляжет в стек, потом `2` уйдёт в выход, `*` ляжет поверх `+`, потом третья `2` уйдёт в выход, и только в конце выгрузятся `*` и `+`. Если на защите попросят протрассировать `2+2*2`, пиши именно `2 2 2 * +`!"
        }
      ],
      selfCheck: {
        question: "Во что алгоритм Дейкстры переведёт `8 - 3 - 2` и `2 ^ 3 ^ 2`?",
        answer: "`8 - 3 - 2` $\\to$ `8 3 - 2 -` (левоассоциативность: `(8-3)-2 = 3`). `2 ^ 3 ^ 2` $\\to$ `2 3 2 ^ ^` (правоассоциативность: `2^(3^2) = 512`)."
      }
    }
  ]
});
