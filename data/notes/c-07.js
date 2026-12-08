window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "c-07",
  subjectId: "c_lang",
  category: "lecture",
  number: 7,
  title: "Лекция 7. Строки в Си, `string.h`, `ctype.h`, ввод и UTF-8",
  summary:
    "Устройство C-строки с нуль-терминатором `'\\0'`, различие `sizeof` и `strlen`, массив против указателя на строковый литерал, ручные алгоритмы работы со строками, функции `<string.h>` и `<ctype.h>`, перевод строк в числа, ловушки `scanf` + `fgets`, массивы строк и многобайтная кодировка UTF-8.",
  tags: [
    "строки",
    "нуль-терминатор",
    "string.h",
    "ctype.h",
    "fgets",
    "strtol",
    "UTF-8"
  ],
  sources: [
    "CC уник/исходники/lecture_07_1.c",
    "CC уник/исходники/20261127_string.cpp",
    "CC уник/Конспекты_по_лекциям/07_1_Строки.md"
  ],
  cards: [
    {
      id: "c-07-c1",
      kind: "definition",
      title: "C-строка, нуль-терминатор `'\\0'`, `sizeof` vs `strlen` и массив против литерала",
      prereqs: [
        {
          text: "Массив в Си — непрерывный участок памяти фиксированной длины; его имя в выражениях распадается в указатель на первый элемент.",
          termId: "array-decay"
        },
        {
          text: "Указатель хранит адрес ячейки памяти и позволяет читать или менять данные по адресу, если память не защищена от записи.",
          termId: "pointer"
        },
        {
          text: "Нулевой байт `'\\0'` (число 0) — обязательный маркер окончания любой C-строки.",
          termId: "null-terminator"
        }
      ],
      intuition:
        "В языке Си нет встроенного типа `string`: строка — это соглашение хранить символы в обычном массиве `char`, а сразу после последнего значащего символа записать байт-стопор `'\\0'` (число `0`). Функции вроде `printf(\"%s\", s)` и `strlen(s)` не знают размер массива — они идут по байтам подряд, пока не встретят первый ноль. Из-за этого размер всего массива (`sizeof`) и логическая длина текста (`strlen`) — разные величины, а замена любого элемента на `'\\0'` мгновенно «обрезает» строку для всех функций без стирания хвоста в памяти. Кроме того, объявление `char arr[] = \"cat\"` создаёт изменяемую копию букв на стеке, тогда как `const char *ptr = \"cat\"` хранит только адрес неизменяемого литерала в памяти только для чтения.",
      visual: {
        type: "html",
        caption: "Память массива `char s[10] = \"Hello\"` до и после записи `s[2] = '\\0'`, а также сравнение с указателем на литерал (`TASK_1`–`TASK_2`)",
        content: `<svg viewBox="0 0 540 245" width="540" height="245" role="img" aria-label="10 байт массива char s[10] до и после s[2] = '\\0'">
  <rect x="6" y="6" width="528" height="233" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="20" y="28" fill="#93C5FD" font-size="12" font-weight="700">1. Исходно: char s[10] = "Hello";   sizeof(s) = 10, strlen(s) = 5</text>

  <g font-family="ui-monospace, Consolas, monospace" text-anchor="middle">
    <rect x="20" y="38" width="46" height="36" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
    <text x="43" y="60" fill="#E5E7EB" font-size="12">'H'</text>
    <text x="43" y="88" fill="#9CA3AF" font-size="10">[0] 72</text>

    <rect x="70" y="38" width="46" height="36" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
    <text x="93" y="60" fill="#E5E7EB" font-size="12">'e'</text>
    <text x="93" y="88" fill="#9CA3AF" font-size="10">[1] 101</text>

    <rect x="120" y="38" width="46" height="36" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
    <text x="143" y="60" fill="#E5E7EB" font-size="12">'l'</text>
    <text x="143" y="88" fill="#9CA3AF" font-size="10">[2] 108</text>

    <rect x="170" y="38" width="46" height="36" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
    <text x="193" y="60" fill="#E5E7EB" font-size="12">'l'</text>
    <text x="193" y="88" fill="#9CA3AF" font-size="10">[3] 108</text>

    <rect x="220" y="38" width="46" height="36" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
    <text x="243" y="60" fill="#E5E7EB" font-size="12">'o'</text>
    <text x="243" y="88" fill="#9CA3AF" font-size="10">[4] 111</text>

    <rect x="270" y="38" width="46" height="36" rx="5" fill="#2a161c" stroke="#F87171" stroke-width="1.6"/>
    <text x="293" y="60" fill="#FCA5A5" font-size="12">'\\0'</text>
    <text x="293" y="88" fill="#F87171" font-size="10">[5] 0</text>

    <rect x="320" y="38" width="46" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="343" y="60" fill="#9CA3AF" font-size="11">'\\0'</text>
    <text x="343" y="88" fill="#6B7280" font-size="10">[6]</text>

    <rect x="370" y="38" width="46" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="393" y="60" fill="#9CA3AF" font-size="11">'\\0'</text>
    <text x="393" y="88" fill="#6B7280" font-size="10">[7]</text>

    <rect x="420" y="38" width="46" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="443" y="60" fill="#9CA3AF" font-size="11">'\\0'</text>
    <text x="443" y="88" fill="#6B7280" font-size="10">[8]</text>

    <rect x="470" y="38" width="46" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="493" y="60" fill="#9CA3AF" font-size="11">'\\0'</text>
    <text x="493" y="88" fill="#6B7280" font-size="10">[9]</text>
  </g>

  <line x1="20" y1="106" x2="520" y2="106" stroke="#262e40" stroke-width="1"/>
  <text x="20" y="128" fill="#FCD34D" font-size="12" font-weight="700">2. После s[2] = '\\0';   sizeof(s) = 10, strlen(s) = 2  (вывод: "He")</text>

  <g font-family="ui-monospace, Consolas, monospace" text-anchor="middle">
    <rect x="20" y="138" width="46" height="36" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
    <text x="43" y="160" fill="#E5E7EB" font-size="12">'H'</text>
    <text x="43" y="188" fill="#34D399" font-size="10">[0]</text>

    <rect x="70" y="138" width="46" height="36" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
    <text x="93" y="160" fill="#E5E7EB" font-size="12">'e'</text>
    <text x="93" y="188" fill="#34D399" font-size="10">[1]</text>

    <rect x="120" y="138" width="46" height="36" rx="5" fill="#2a161c" stroke="#F87171" stroke-width="1.8"/>
    <text x="143" y="160" fill="#FCA5A5" font-size="12">'\\0'</text>
    <text x="143" y="188" fill="#F87171" font-size="10">[2] СТОП</text>

    <rect x="170" y="138" width="46" height="36" rx="5" fill="#151923" stroke="#4B5563" stroke-dasharray="3 2" stroke-width="1.2"/>
    <text x="193" y="160" fill="#9CA3AF" font-size="12">'l'</text>
    <text x="193" y="188" fill="#6B7280" font-size="10">[3] хвост</text>

    <rect x="220" y="138" width="46" height="36" rx="5" fill="#151923" stroke="#4B5563" stroke-dasharray="3 2" stroke-width="1.2"/>
    <text x="243" y="160" fill="#9CA3AF" font-size="12">'o'</text>
    <text x="243" y="188" fill="#6B7280" font-size="10">[4] хвост</text>

    <rect x="270" y="138" width="46" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="293" y="160" fill="#6B7280" font-size="11">'\\0'</text>
    <text x="293" y="188" fill="#6B7280" font-size="10">[5]</text>

    <rect x="320" y="138" width="196" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-width="1.2"/>
    <text x="418" y="160" fill="#9CA3AF" font-size="11">[6..9]: 4 байта '\\0'</text>
    <text x="418" y="188" fill="#6B7280" font-size="10">размер шкафа не изменился</text>
  </g>

  <rect x="20" y="202" width="500" height="28" rx="6" fill="#0d111a" stroke="#262e40"/>
  <text x="270" y="220" fill="#E5E7EB" font-size="11" text-anchor="middle">Байты [3]='l', [4]='o' остались в RAM, но строковые функции до них не дойдут</text>
</svg>
<pre style="margin:10px 0 0;padding:12px;background:#0d111a;border:1px solid #262e40;border-radius:8px;color:#E5E7EB;font-size:12.5px;overflow-x:auto;"><code>char arr[] = "cat";       /* свой массив: 4 байта ('c','a','t','\\0') */
const char *ptr = "cat";  /* указатель на литерал: 8 байт (x64) */

arr[0] = 'b';             /* OK: arr — "bat" */
ptr = "dog";              /* OK: перенацелили указатель на другой литерал */
/* ptr[0] = 'f';          ОШИБКА: литерал в памяти только для чтения */
/* arr = "dog";           ОШИБКА: имени массива нельзя присваивать */</code></pre>`
      },
      formal:
        "**Определение C-строки:** последовательность байтов типа `char`, завершающаяся нулевым символом `'\\0'` (код $0$). Под текст из $n$ однобайтовых символов требуется массив размером не менее $n + 1$ байт.\n\n" +
        "**Символ против строки:**\n" +
        "- `'A'` (одинарные кавычки) — символьная константа (код ASCII $65$, один символ).\n" +
        "- `\"A\"` (двойные кавычки) — строковый литерал из **2 байт**: `'A'` и `'\\0'`.\n\n" +
        "**`sizeof` против `strlen`:**\n" +
        "- `sizeof(s)` — оператор времени компиляции; для массива `char s[N]` возвращает $N$ (в байтах), для указателя `const char *p` — размер адреса ($8$ байт на 64-битной платформе).\n" +
        "- `strlen(s)` — функция времени выполнения из `<string.h>`; считает число символов до первого `'\\0'`, не включая сам `'\\0'`.\n\n" +
        "**Сравнение `char arr[] = \"cat\"` и `const char *ptr = \"cat\"` (`TASK_2`):**\n" +
        "- `arr[0] = 'b'` — разрешено (своя копия на стеке); `arr = \"dog\"` — запрещено (имя массива не является изменяемым lvalue); `sizeof(arr) == 4`.\n" +
        "- `ptr = \"dog\"` — разрешено (меняется адрес в указателе); `ptr[0] = 'f'` — запрещено (ошибка компиляции с `const`, а без `const` — неопределённое поведение / падение); `sizeof(ptr) == 8` (на x64).",
      symbolLegend: [
        { symbol: "`'\\0'`", meaning: "нуль-терминатор, байт со значением $0$, обозначающий конец C-строки" },
        { symbol: "`sizeof(s)`", meaning: "полный размер объекта `s` в байтах (тип результата `size_t`, спецификатор `%zu`)" },
        { symbol: "`strlen(s)`", meaning: "количество байтов до первого `'\\0'` (не считая сам `'\\0'`)" },
        { symbol: "`const char *ptr`", meaning: "указатель на неизменяемые символы строкового литерала" }
      ],
      workedExample: {
        title: "Трассировка `TASK_1` и `TASK_2`: что выведет программа",
        problem: "Объявлены `char s[] = \"Hello\";` (`TASK_1`), затем выполняется `s[2] = '\\0';`. Также объявлены `char arr[] = \"cat\";` и `const char *ptr = \"cat\";` (`TASK_2`, 64-битная система). Найти значения `sizeof` и `strlen` на каждом этапе.",
        answer: "Для `s`: сначала `sizeof(s) = 6`, `strlen(s) = 5`; после `s[2] = '\\0'` строка печатается как `[He]`, `sizeof(s) = 6`, `strlen(s) = 2`. Для `TASK_2`: `sizeof(arr) = 4`, `sizeof(ptr) = 8`."
      },
      steps: [
        {
          action: "При инициализации `char s[] = \"Hello\";` компилятор выделяет 6 байт: индексы `0..4` заняты кодами `72, 101, 108, 108, 111`, а индекс `5` — кодом `0` (`'\\0'`).",
          why: "Компилятор автоматически дописывает `'\\0'` к любому строковому литералу, поэтому `sizeof(s)` равно $5 + 1 = 6$, а `strlen(s)` останавливается на индексе `5` и возвращает $5$."
        },
        {
          action: "Выполняем `s[2] = '\\0';`: ячейка `s[2]` меняется со `108` (`'l'`) на `0`, а ячейки `s[3]`, `s[4]` сохраняют `'l'`, `'o'`.",
          why: "Присваивание меняет ровно один байт массива; сам размер массива `s` в памяти зафиксирован при компиляции и остаётся равен $6$."
        },
        {
          action: "Вызываем `printf(\"[%s] sizeof = %zu, strlen = %zu\\n\", s, sizeof(s), strlen(s));` и получаем `[He] sizeof = 6, strlen = 2`.",
          why: "И `printf`, и `strlen` читают байты с индекса `0` до первого `0`: они видят `'H'` (`[0]`), `'e'` (`[1]`) и останавливаются на `s[2] == '\\0'`."
        },
        {
          action: "В `TASK_2` проверяем размеры: `arr` — массив из 4 байт (`'c'`, `'a'`, `'t'`, `'\\0'`), значит `sizeof(arr) = 4`; `ptr` — переменная-указатель, значит `sizeof(ptr) = 8` (на x64), независимо от длины слова `\"cat\"` или `\"dog\"`.",
          why: "`sizeof` для указателя измеряет размер самого адреса в памяти, а не длину строки, на которую этот адрес указывает."
        }
      ],
      traps: [
        {
          title: "Вызов `strlen(s)` в условии цикла `for`",
          detail: "Запись `for (size_t i = 0; i < strlen(s); ++i)` на каждой итерации заново проходит строку от начала до `'\\0'`, превращая линейный проход $O(n)$ в квадратичный $O(n^2)$. Правильно: либо заранее сохранить `size_t len = strlen(s);`, либо проверять `s[i] != '\\0'`."
        },
        {
          title: "Попытка изменить строковый литерал через `char *p = \"cat\"; p[0] = 'b';`",
          detail: "Строковые литералы размещаются в сегменте памяти только для чтения. Запись в `*p` вызывает неопределённое поведение (чаще всего аварийное завершение `Segmentation fault`). Всегда объявляйте указатель на литерал как `const char *p`, чтобы компилятор поймал ошибку до запуска."
        },
        {
          title: "Забыть `+1` байт под `'\\0'`",
          detail: "Массив `char s[5] = \"Hello\";` не вмещает `'\\0'`: он перестаёт быть корректной C-строкой, и вызов `strlen(s)` или `printf(\"%s\", s)` выйдет за границы массива в чужую память."
        }
      ],
      selfCheck: {
        question: "Что выведет код `char s[10] = \"Hello\"; s[2] = '\\0'; printf(\"%zu %zu %c\", sizeof(s), strlen(s), s[4]);`?",
        answer: "`10 2 o`. Размер массива `s` по-прежнему $10$, `strlen(s)` остановится на новом нуле в `s[2]` и вернёт $2$, а символ `'o'` в ячейке `s[4]` остался нетронутым."
      }
    },
    {
      id: "c-07-c2",
      kind: "algorithm",
      title: "Ручные алгоритмы со строками: `str_len`, `str_cpy`, `str_cat` и `count_lexems`",
      prereqs: [
        {
          text: "В Си нуль-терминатор `'\\0'` равен целому `0`, а в условиях циклов `0` — ложь, любое ненулевое значение — истина.",
          termId: "null-terminator"
        },
        {
          text: "Постфиксный инкремент `p++` возвращает старое значение указателя и затем сдвигает его на следующий элемент; разность двух указателей `p - s` даёт число элементов между ними.",
          termId: "pointer"
        },
        {
          text: "Запись за границы выделенного массива-приёмника ведёт к неопределённому поведению (переполнению буфера).",
          termId: "undefined-behavior"
        }
      ],
      intuition:
        "Все базовые строковые функции стандартной библиотеки пишутся в 3–6 строк через один и тот же принцип: двигаемся по массиву до `'\\0'`. На лекции и в файле `20261127_string.cpp` разобраны три ключевых приёма: вычисление длины по индексу или разностью указателей, копирование с одновременным сдвигом указателей в условии цикла (`while (*dest++ = *source++);`) и подсчёт слов (`count_lexems`) с помощью булева флага состояния `in_word`, который фиксирует именно момент входа в новое слово после пробелов.",
      visual: {
        type: "html",
        caption: "Пошаговая схема `copyString` (`while ((*dst++ = *src++) != '\\0');`) и конечный автомат подсчёта слов `count_lexems` с флагом `in_word`",
        content: `<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Схема работы copyString и автомата count_lexems">
  <rect x="6" y="6" width="528" height="213" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>

  <text x="20" y="28" fill="#A78BFA" font-size="12" font-weight="700">1. Автомат подсчёта слов count_lexems (флаг in_word)</text>

  <rect x="24" y="46" width="150" height="58" rx="8" fill="#1c2231" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="99" y="68" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">in_word == 0</text>
  <text x="99" y="88" fill="#9CA3AF" font-size="11" text-anchor="middle">Снаружи (на пробелах)</text>

  <rect x="356" y="46" width="160" height="58" rx="8" fill="#1c2231" stroke="#34D399" stroke-width="1.5"/>
  <text x="436" y="68" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">in_word == 1</text>
  <text x="436" y="88" fill="#9CA3AF" font-size="11" text-anchor="middle">Внутри слова</text>

  <path d="M 174 62 C 230 38, 300 38, 356 62" fill="none" stroke="#34D399" stroke-width="1.8"/>
  <polygon points="356,62 346,56 348,66" fill="#34D399"/>
  <text x="265" y="42" fill="#6EE7B7" font-size="10.5" font-weight="600" text-anchor="middle">s[i] != ' ' : count++, in_word = 1</text>

  <path d="M 356 88 C 300 112, 230 112, 174 88" fill="none" stroke="#F59E0B" stroke-width="1.8"/>
  <polygon points="174,88 184,84 182,94" fill="#F59E0B"/>
  <text x="265" y="114" fill="#FCD34D" font-size="10.5" font-weight="600" text-anchor="middle">s[i] == ' ' : in_word = 0</text>

  <line x1="20" y1="130" x2="520" y2="130" stroke="#262e40" stroke-width="1"/>
  <text x="20" y="152" fill="#93C5FD" font-size="12" font-weight="700">2. Разбор выражения (*dst++ = *src++) за 1 итерацию:</text>

  <rect x="20" y="164" width="114" height="42" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="77" y="182" fill="#E5E7EB" font-size="11" text-anchor="middle">1) Прочитать</text>
  <text x="77" y="198" fill="#93C5FD" font-size="11" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">*src</text>

  <text x="145" y="189" fill="#9CA3AF" font-size="14" text-anchor="middle">→</text>

  <rect x="156" y="164" width="114" height="42" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
  <text x="213" y="182" fill="#E5E7EB" font-size="11" text-anchor="middle">2) Записать</text>
  <text x="213" y="198" fill="#6EE7B7" font-size="11" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">*dst = *src</text>

  <text x="281" y="189" fill="#9CA3AF" font-size="14" text-anchor="middle">→</text>

  <rect x="292" y="164" width="106" height="42" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="345" y="182" fill="#E5E7EB" font-size="11" text-anchor="middle">3) Сдвинуть</text>
  <text x="345" y="198" fill="#C4B5FD" font-size="11" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">dst++, src++</text>

  <text x="409" y="189" fill="#9CA3AF" font-size="14" text-anchor="middle">→</text>

  <rect x="420" y="164" width="100" height="42" rx="6" fill="#2a161c" stroke="#F87171" stroke-width="1.3"/>
  <text x="470" y="182" fill="#E5E7EB" font-size="11" text-anchor="middle">4) Проверить</text>
  <text x="470" y="198" fill="#FCA5A5" font-size="11" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">!= '\\0'</text>
</svg>`
      },
      formal:
        "**1. Своя длина строки (`TASK_3` и `20261127_string.cpp`):**\n" +
        "- По индексу (`lengthIndex`): цикл `while (s[n] != '\\0') ++n; return n;`.\n" +
        "- Через указатель (`lengthPointer`): `const char *p = s; while (*p) ++p; return (size_t)(p - s);`.\n" +
        "- Короткий вариант с лекции (`str_len`): `int k = 0; while (s[k++]); return k - 1;`. Когда `s[k]` оказывается `'\\0'`, условие становится ложным, но постфиксный `k++` всё равно увеличивает `k` на $1$, поэтому возвращается `k - 1`.\n\n" +
        "**2. Своё копирование (`copyString` / `str_cpy`, `TASK_4`):**\n" +
        "- `while ((*dst++ = *src++) != '\\0');` (или кратко `while (*dest++ = *source++);`).\n" +
        "- Значением присваивания `=` является скопированный байт: когда копируется `'\\0'`, он **сначала записывается в `*dst`**, затем оба указателя сдвигаются, затем условие становится ложным и цикл завершается.\n\n" +
        "**3. Своя конкатенация (`str_cat` из `20261127_string.cpp`):**\n" +
        "- `int k = str_len(dest); str_cpy(dest + k, source);` — копируем `source` начиная прямо поверх нуль-терминатора `dest[k]`.\n\n" +
        "**4. Подсчёт слов (`count_lexems` из `20261127_string.cpp`):**\n" +
        "- Инициализируем `count = 0`, `in_word = 0`. В цикле по `s[i]`: если `s[i] != ' '`, то при `!in_word` делаем `count++` и ставим `in_word = 1`; иначе (`s[i] == ' '`) сбрасываем `in_word = 0`.",
      symbolLegend: [
        { symbol: "`p - s`", meaning: "разность двух указателей на элементы одного массива — число позиций типа `ptrdiff_t`" },
        { symbol: "`*dst++ = *src++`", meaning: "копирование одного байта с последующим сдвигом обоих указателей на 1 байт вперёд" },
        { symbol: "`dest + k`", meaning: "указатель на ячейку `dest[k]`, где лежит старый `'\\0'` строки `dest`" },
        { symbol: "`in_word`", meaning: "флаг состояния ($0$ — на пробеле, $1$ — внутри слова) для защиты от многократного счёта" }
      ],
      workedExample: {
        title: "Трассировка `str_len`, `str_cpy` и `count_lexems` на коротких строках",
        problem: "1) Протрассировать `str_len(\"Hi\")` с `while (s[k++]); return k - 1;`. 2) Протрассировать `count_lexems(\"  ab  c \")`.",
        answer: "1) `str_len(\"Hi\")` вернёт `2` (при `k = 3` после цикла). 2) `count_lexems(\"  ab  c \")` вернёт `2`."
      },
      steps: [
        {
          action: "Трассируем `str_len(\"Hi\")`: массив `s` содержит `s[0]='H'`, `s[1]='i'`, `s[2]='\\0'`. На старте `k = 0`.",
          why: "Проверяем каждый вызов `s[k++]`, не пропуская момент, когда `k` увеличивается на 1 после чтения."
        },
        {
          action: "Итерация 1: проверяем `s[0]` (`'H' != 0`, истина), `k` становится `1`. Итерация 2: проверяем `s[1]` (`'i' != 0`, истина), `k` становится `2`. Итерация 3: проверяем `s[2]` (`'\\0' == 0`, ложь), `k` становится `3`, выход из цикла. Возврат `k - 1 = 3 - 1 = 2`.",
          why: "Постфиксный `k++` срабатывает и на последней (ложной) проверке, поэтому без `- 1` длина была бы завышена на единицу."
        },
        {
          action: "Трассируем `count_lexems(\"  ab  c \")`: на старте `count = 0`, `in_word = 0`. Индексы `0, 1` — пробелы: ветка `else`, `in_word` остаётся `0`.",
          why: "Ведущие пробелы не должны увеличивать счётчик слов — флаг `in_word` остаётся нулём."
        },
        {
          action: "Индекс `2` (`'a'`): не пробел и `!in_word` истинно $\\Rightarrow$ `count = 1`, `in_word = 1`. Индекс `3` (`'b'`): не пробел, но `in_word == 1` $\\Rightarrow$ `count` остаётся `1`. Индексы `4, 5` (пробелы) $\\Rightarrow$ `in_word = 0`. Индекс `6` (`'c'`): не пробел и `!in_word` истинно $\\Rightarrow$ `count = 2`, `in_word = 1`. Индекс `7` (пробел) $\\Rightarrow$ `in_word = 0`. Ответ: `2`.",
          why: "Счётчик `count` увеличивается ровно один раз на каждый переход «пробел $\\to$ непробельный символ», поэтому подряд идущие пробелы в начале, середине и конце строки обрабатываются корректно."
        }
      ],
      traps: [
        {
          title: "Забыть скопировать `'\\0'` в ручной `strcpy`",
          detail: "Если написать `while (*src != '\\0') { *dst++ = *src++; }` и выйти без `*dst = '\\0';`, в буфере `dst` останется старый хвост или мусор, и строка не закончится нулём. В варианте `while ((*dst++ = *src++) != '\\0');` ноль копируется до проверки условия."
        },
        {
          title: "Считать слова через `число пробелов + 1`",
          detail: "Формула «пробелы + 1» ломается на пустой строке `\"\"`, на двойных пробелах `\"a  b\"` и на пробелах по краям `\" a \"`. Автомат с флагом `in_word` из `count_lexems` свободен от всех трёх ошибок."
        },
        {
          title: "Переполнение буфера в `str_cpy` и `str_cat`",
          detail: "Ни `copyString`, ни `str_cat` не получают размер массива `dest`. Как показано в комментарии `TASK_4`, вызов `strcpy(a, \"much longer than sixteen\")` для `char a[16]` перезапишет чужую память на стеке."
        }
      ],
      selfCheck: {
        question: "Что вернёт `str_len(\"\")` с циклом `while (s[k++]); return k - 1;` и почему не произойдёт выхода за границу?",
        answer: "Вернёт `0`. В пустой строке `s[0] == '\\0'`: цикл проверяет `s[0]` (ложь), увеличивает `k` с `0` до `1`, сразу завершается (к `s[1]` обращения нет) и возвращает `1 - 1 = 0`."
      }
    },
    {
      id: "c-07-c3",
      kind: "definition",
      title: "Библиотеки `<string.h>` и `<ctype.h>`: склейка, сравнение, поиск, `strtok` и каст `(unsigned char)`",
      prereqs: [
        {
          text: "Все функции `<string.h>` опираются на наличие нуль-терминатора `'\\0'` в конце каждой строки.",
          termId: "null-terminator"
        },
        {
          text: "Функции поиска возвращают указатель на найденный символ (или `NULL`), а индекс вычисляется как разность указателей.",
          termId: "pointer"
        },
        {
          text: "Внутреннее состояние `strtok` между вызовами хранится в статической переменной.",
          termId: "static-variable"
        },
        {
          text: "Передача отрицательного значения `char` в функции `<ctype.h>` вызывает неопределённое поведение.",
          termId: "undefined-behavior"
        }
      ],
      intuition:
        "Стандартная библиотека `<string.h>` даёт готовые проверенные инструменты для склейки, сравнения, поиска и разбиения текста, но требует знать три жёстких правила безопасности. Во-первых, строки нельзя сравнивать через `==` (это сравнит адреса массивов, а не текст) — нужна `strcmp`. Во-вторых, `strcat` и `strcpy` не знают размера буфера, поэтому для безопасного формирования строки используют `snprintf`. В-третьих, `strtok` изменяет саму строку, вписывая `'\\0'` вместо разделителей, а все функции `<ctype.h>` требуют предварительного приведения символа к `(unsigned char)`.",
      formal:
        "**Ключевые функции `<string.h>` (`TASK_5`–`TASK_8`):**\n" +
        "1. **Склейка и безопасное форматирование (`TASK_5`):**\n" +
        "   - `strcat(buf, tail)` приклеивает `tail` к концу `buf` (размер буфера программист обязан проверить сам).\n" +
        "   - `int need = snprintf(buf, sizeof(buf), fmt, ...)` записывает не более `sizeof(buf) - 1` символов, всегда ставит `'\\0'` и возвращает `need` — сколько символов потребовалось бы без обрезки (если `need >= (int)sizeof(buf)`, текст был обрезан).\n" +
        "2. **Сравнение (`TASK_6`):** `strcmp(a, b)` сравнивает строки побайтово по кодам символов:\n" +
        "   - `< 0`, если `a` меньше `b` (например, `strcmp(\"apple\", \"apricot\") < 0`, `strcmp(\"Zebra\", \"apple\") < 0`, так как код `'Z'` равен $90$, а `'a'` — $97$);\n" +
        "   - `0`, если строки равны (`strcmp(s1, s2) == 0`);\n" +
        "   - `> 0`, если `a` больше `b` (`strcmp(\"abc\", \"ab\") > 0`, так как `'c'` $> 0$).\n" +
        "   - Стандарт гарантирует только **знак** результата, а не строго `-1` или `+1`.\n" +
        "3. **Поиск (`TASK_7`):**\n" +
        "   - `strchr(text, ch)` — указатель на первое вхождение символа `ch` (или `NULL`); `strrchr(text, ch)` — на последнее.\n" +
        "   - `strstr(text, sub)` — указатель на первое вхождение подстроки `sub` (или `NULL`). Индекс найденного места: `p - text` (печатается через `%td`).\n" +
        "4. **Разбиение на токены (`TASK_8`):** `strtok(line, \" ,;\")` на первом вызове принимает изменяемую строку `line`, а на последующих — `NULL`. Заменяет найденные разделители на `'\\0'` прямо в `line` и пропускает подряд идущие разделители.\n\n" +
        "**Функции классификации и регистра `<ctype.h>` (`TASK_9`):**\n" +
        "- `isalpha(c)` (буква), `isdigit(c)` (цифра `'0'..'9'`), `isalnum(c)` (буква или цифра), `isspace(c)` (пробел, `\\t`, `\\n`, `\\r`, `\\v`, `\\f`), `toupper(c)` / `tolower(c)` (смена регистра).\n" +
        "- **Обязательное правило:** аргумент обязан быть представим как `unsigned char` или `EOF`, поэтому передаём `(unsigned char)s[i]`.",
      symbolLegend: [
        { symbol: "`snprintf(buf, n, ...)`", meaning: "безопасная запись в строку: не выходит за `n` байт, всегда завершает `'\\0'`" },
        { symbol: "`strcmp(a, b) == 0`", meaning: "единственно правильная проверка равенства содержимого двух C-строк" },
        { symbol: "`p - text`", meaning: "индекс (позиция) найденного символа или подстроки в строке `text` (тип `ptrdiff_t`, формат `%td`)" },
        { symbol: "`(unsigned char)s[i]`", meaning: "обязательное приведение перед передачей байта в любую функцию `<ctype.h>`" }
      ],
      workedExample: {
        title: "Подсчёт всех вхождений `\"be\"` и разбор `snprintf` (`TASK_5`, `TASK_7`, `TASK_8`)",
        problem: "1) В буфер `char small[8];` выполняется `int need = snprintf(small, sizeof small, \"%s+%s\", \"cats\", \"dogs\");`. Что окажется в `small` и `need`? 2) В строке `\"to be or not to be\"` найти позиции `'o'` и число вхождений `\"be\"`.",
        answer: "1) `small` содержит `\"cats+do\"` (7 символов + `'\\0'`), `need = 9`. 2) Первая `'o'` на индексе `1`, последняя `'o'` на индексе `14`, подстрока `\"be\"` встречается `2` раза."
      },
      steps: [
        {
          action: "Считаем полную длину строки `\"cats+dogs\"`: 4 (`cats`) + 1 (`+`) + 4 (`dogs`) = $9$ символов. Значит `snprintf` вернёт `need = 9`.",
          why: "`snprintf` всегда возвращает длину, которую имела бы строка при неограниченном буфере (без учёта `'\\0'`)."
        },
        {
          action: "Так как `sizeof small == 8`, в буфер поместятся максимум $8 - 1 = 7$ символов и нуль-терминатор: `small` получит `\"cats+do\"` + `'\\0'`.",
          why: "Последний байт буфера `snprintf` резервирует под `'\\0'`, поэтому переполнения не происходит."
        },
        {
          action: "Пронумеруем индексы `\"to be or not to be\"`: `t(0) o(1) ' '(2) b(3) e(4) ' '(5) o(6) r(7) ' '(8) n(9) o(10) t(11) ' '(12) t(13) o(14) ' '(15) b(16) e(17)`. `strchr` возвращает адрес индекса `1`, `strrchr` — адрес индекса `14`.",
          why: "Вычитание базового указателя `p - text` даёт смещение найденного символа от начала строки."
        },
        {
          action: "Цикл `for (p = strstr(text, \"be\"); p != NULL; p = strstr(p + 1, \"be\")) ++count;`: 1-й шаг находит `p = text + 3` (`count = 1`), затем поиск с `p + 1 = text + 4` находит `p = text + 16` (`count = 2`), затем с `text + 17` возвращает `NULL` и цикл завершается.",
          why: "Сдвиг `p + 1` обязателен: если снова искать с `p`, `strstr` бесконечно будет находить то же самое вхождение."
        }
      ],
      traps: [
        {
          title: "Сравнение строк через `s1 == s2` (`TASK_6`)",
          detail: "Если объявлены `char s1[] = \"abc\", s2[] = \"abc\";`, выражение `s1 == s2` вернёт `0` (ложь), потому что `s1` и `s2` — два разных массива с разными адресами на стеке. Для сравнения текста всегда пишите `strcmp(s1, s2) == 0`."
        },
        {
          title: "Передача строкового литерала в `strtok` и надежда, что исходная строка сохранится",
          detail: "`strtok` записывает `'\\0'` прямо на место разделителей в переданном массиве. После цикла `TASK_8` вывод `printf(\"line: [%s]\", line);` напечатает только `[red]`, так как после `red` стоит `'\\0'`. Передача литерала `const char *` приведёт к падению программы."
        },
        {
          title: "Передача `char` напрямую в `isalpha(s[i])` без `(unsigned char)`",
          detail: "На большинстве компиляторов `char` знаковый (`-128..127`). Байты кириллицы (коды `128..255`) становятся отрицательными числами; их передача в `isalpha`/`tolower` без каста `(unsigned char)` — неопределённое поведение по стандарту C."
        }
      ],
      selfCheck: {
        question: "Почему `strcmp(\"Zebra\", \"apple\")` возвращает отрицательное число, хотя буква Z стоит в алфавите позже буквы A?",
        answer: "`strcmp` сравнивает не по словарному алфавиту, а по числовым кодам ASCII: все заглавные латинские буквы (`'A'..'Z'`, коды $65..90$) меньше всех строчных (`'a'..'z'`, коды $97..122$), поэтому $90 < 97$."
      }
    },
    {
      id: "c-07-c4",
      kind: "trap",
      title: "Перевод строк в числа (`strtol`, `sscanf`) и ловушка `scanf` + `fgets`",
      prereqs: [
        {
          text: "Стандартный поток ввода `stdin` буферизует все нажатые клавиши, включая перевод строки `'\\n'` после Enter.",
          termId: "std-streams-pipe"
        },
        {
          text: "Передача адреса указателя `&end` позволяет функции `strtol` вернуть место остановки разбора.",
          termId: "pointer"
        },
        {
          text: "Любая прочитанная строка должна заканчиваться нуль-терминатором `'\\0'`.",
          termId: "null-terminator"
        }
      ],
      intuition:
        "При работе с пользовательским вводом в Си есть два классических капкана, на которых ломаются программы на лабораторных и зачётах. Первый — функция `atoi`: на мусоре вроде `\"abc\"` она молча возвращает `0`, и невозможно отличить ошибку от честно введённого нуля; надёжная замена — `strtol` (показывает, где остановилась) и `sscanf` (возвращает число успешно разобранных полей). Второй капкан — смешивание `scanf(\"%d\", &age)` и `fgets`: `scanf` забирает только цифры, оставляя нажатый Enter (`'\\n'`) в потоке `stdin`, а следующий `fgets` мгновенно натыкается на этот `'\\n'` и возвращает пустую строку, даже не дожидаясь ввода пользователя.",
      visual: {
        type: "svg",
        caption: "Поток `stdin` при вызове `scanf(\"%d\", &age)` перед `fgets`: почему без очистки `fgets` читает пустую строку (`TASK_12`)",
        content: `<svg viewBox="0 0 540 230" width="540" height="230" role="img" aria-label="Буфер stdin после scanf и очистка перед fgets">
  <rect x="6" y="6" width="528" height="218" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>

  <text x="20" y="28" fill="#F87171" font-size="12" font-weight="700">Пользователь ввёл "20" + Enter, затем хочет ввести имя:</text>

  <g font-family="ui-monospace, Consolas, monospace" text-anchor="middle">
    <rect x="20" y="42" width="46" height="36" rx="5" fill="#1b2c25" stroke="#34D399" stroke-width="1.4"/>
    <text x="43" y="64" fill="#6EE7B7" font-size="13">'2'</text>

    <rect x="70" y="42" width="46" height="36" rx="5" fill="#1b2c25" stroke="#34D399" stroke-width="1.4"/>
    <text x="93" y="64" fill="#6EE7B7" font-size="13">'0'</text>

    <rect x="120" y="42" width="54" height="36" rx="5" fill="#2a161c" stroke="#F87171" stroke-width="1.8"/>
    <text x="147" y="64" fill="#FCA5A5" font-size="12">'\\n'</text>

    <rect x="178" y="42" width="342" height="36" rx="5" fill="#0d111a" stroke="#262e40" stroke-dasharray="4 3" stroke-width="1.2"/>
    <text x="349" y="64" fill="#9CA3AF" font-size="11">следующий ввод имени ещё даже не успели напечатать</text>
  </g>

  <text x="68" y="96" fill="#6EE7B7" font-size="10.5" text-anchor="middle">забрал scanf("%d")</text>
  <text x="147" y="96" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">ОСТАЛСЯ!</text>

  <line x1="20" y1="112" x2="520" y2="112" stroke="#262e40" stroke-width="1"/>

  <rect x="20" y="124" width="244" height="86" rx="8" fill="#24151a" stroke="#F87171" stroke-width="1.4"/>
  <text x="142" y="144" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">Без очистки буфера (БАГ)</text>
  <text x="142" y="164" fill="#E5E7EB" font-size="11" text-anchor="middle">fgets видит '\\n' сразу первым байтом</text>
  <text x="142" y="182" fill="#E5E7EB" font-size="11" text-anchor="middle">и записывает в name: "\\n\\0"</text>
  <text x="142" y="200" fill="#FCA5A5" font-size="11" text-anchor="middle">После среза '\\n' имя = "" (пусто)</text>

  <rect x="276" y="124" width="244" height="86" rx="8" fill="#13241f" stroke="#34D399" stroke-width="1.4"/>
  <text x="398" y="144" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Правильное решение (2 шага)</text>
  <text x="398" y="164" fill="#E5E7EB" font-size="10.5" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">while (getchar() != '\\n');</text>
  <text x="398" y="182" fill="#E5E7EB" font-size="10.5" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">fgets(name, SIZE, stdin);</text>
  <text x="398" y="200" fill="#6EE7B7" font-size="10.5" font-family="ui-monospace, Consolas, monospace" text-anchor="middle">name[strcspn(name, "\\n")] = '\\0';</text>
</svg>`
      },
      formal:
        "**1. Перевод строки в число (`TASK_10`):**\n" +
        "- `atoi(s)` (из `<stdlib.h>`): `atoi(\"42\") == 42`, `atoi(\"42abc\") == 42`, `atoi(\"abc\") == 0`. Об ошибке не сообщает.\n" +
        "- `long v = strtol(s, &end, 10);` (основание системы счисления — `10`): записывает в `end` адрес первого нераспознанного символа.\n" +
        "  - Если `end == s` — во входе не было цифр вообще (не число).\n" +
        "  - Если `*end == '\\0'` — вся строка целиком корректно разобрана как число.\n" +
        "  - Иначе в `end` лежит непрочитанный хвост (например, `\"x\"` для `\"12x\"`).\n\n" +
        "**2. Разбор по шаблону из строки (`TASK_11`):**\n" +
        "- `int got = sscanf(str, \"%d-%d-%d\", &y, &m, &d);` — работает как `scanf`, но читает из строки `str` и возвращает количество успешно прочитанных полей (`got == 3` означает, что все три числа совпали с шаблоном).\n\n" +
        "**3. Безопасный ввод строк (`TASK_12`):**\n" +
        "- `scanf(\"%s\", s)` читает только до первого пробела и опасен без ограничения ширины (для `char s[64]` нужно `scanf(\"%63s\", s)`).\n" +
        "- Для чтения строки с пробелами используется `fgets(name, SIZE, stdin)`. Если перед ней вызывался `scanf(\"%d\", &age)`, нужно:\n" +
        "  1. Очистить остаток строки до `'\\n'`: `int ch; while ((ch = getchar()) != '\\n' && ch != EOF);` (в краткой форме с лекции `while (getchar() != '\\n');`).\n" +
        "  2. Срезать `'\\n'`, который `fgets` сохраняет в конце буфера: `name[strcspn(name, \"\\n\")] = '\\0';`.",
      symbolLegend: [
        { symbol: "`strtol(s, &end, 10)`", meaning: "разбор целого `long` в базе 10 с записью адреса остановки в `end`" },
        { symbol: "`sscanf(s, fmt, ...)`", meaning: "форматированное чтение из готовой строки `s`, возвращает число разобранных полей" },
        { symbol: "`fgets(buf, n, stdin)`", meaning: "чтение не более `n - 1` символов до `'\\n'` включительно с гарантированным `'\\0'`" },
        { symbol: "`strcspn(name, \"\\n\")`", meaning: "длина начального участка `name`, не содержащего `'\\n'` — то есть индекс `'\\n'` или `'\\0'`" }
      ],
      workedExample: {
        title: "Разбор `TASK_10` (`strtol`) и `TASK_11` (`sscanf`) на тестовых строках",
        problem: "1) Что выведет `strtol(s, &end, 10)` для строк `\"123\"`, `\"12x\"`, `\"x12\"`? 2) Что вернёт `sscanf(s, \"%d-%d-%d\", &y, &m, &d)` для `\"2026-10-14\"`, `\"14.10.2026\"`, `\"2026-13\"`?",
        answer: "1) `123` (остаток `\"\"`), `12` (остаток `\"x\"`), не число (`end == s`). 2) `got = 3` (`14.10.2026`), `got = 1`, `got = 2`."
      },
      steps: [
        {
          action: "Для `\"123\"`: `strtol` читает `'1'`, `'2'`, `'3'`, доходит до `'\\0'`, возвращает `v = 123`, `end` указывает на `'\\0'` (хвост `\"\"`).",
          why: "`end != s` и `*end == '\\0'`, значит строка полностью представляет корректное число."
        },
        {
          action: "Для `\"12x\"`: `strtol` читает `'1'`, `'2'`, останавливается на `'x'`, возвращает `v = 12`, а `end` указывает на `\"x\"`. Для `\"x12\"`: первый же символ не цифра, `end == inputs[2]`, ветка `not a number`.",
          why: "Сравнение `end == inputs[i]` надёжно отличает отсутствие числа от честно введённого `0`."
        },
        {
          action: "В `TASK_11` для `\"2026-10-14\"`: шаблон `\"%d-%d-%d\"` читает `y=2026`, дефис `'-'`, `m=10`, дефис `'-'`, `d=14` $\\Rightarrow$ `got = 3`.",
          why: "Все три спецификатора `%d` и оба литеральных дефиса совпали со строкой."
        },
        {
          action: "Для `\"14.10.2026\"`: прочитано `y = 14`, далее ожидается `'-'`, но стоит `'.'` — разбор останавливается, `got = 1`. Для `\"2026-13\"`: прочитаны `y = 2026` и `m = 13`, третьего поля нет $\\Rightarrow$ `got = 2`.",
          why: "Проверка `if (got == 3)` защищает от использования непрочитанных переменных `m` и `d`."
        }
      ],
      traps: [
        {
          title: "Использование `atoi` для валидации пользовательского ввода",
          detail: "`atoi(\"0\")` и `atoi(\"abc\")` возвращают одно и то же число `0`. Кроме того, при переполнении `int` поведение `atoi` не определено. Для проверки корректности числа всегда используйте `strtol`."
        },
        {
          title: "Забыть убрать `'\\n'` после `fgets`",
          detail: "Если пользователь ввёл `Ivan` и нажал Enter, `fgets` положит в буфер `\"Ivan\\n\\0\"`. Тогда `strcmp(name, \"Ivan\")` вернёт не `0`, а `strlen(name)` окажется `5` вместо `4`. Обрезка `name[strcspn(name, \"\\n\")] = '\\0';` безопасна даже тогда, когда `'\\n'` в строке нет (тогда `strcspn` вернёт индекс существующего `'\\0'`)."
        },
        {
          title: "Использовать удалённую функцию `gets()` или `scanf(\"%s\", s)` без ширины",
          detail: "Функция `gets` удалена из стандарта C11, потому что вообще не принимает размер буфера; `scanf(\"%s\", s)` без указания максимальной длины (`%63s`) создаёт ту же уязвимость переполнения буфера."
        }
      ],
      selfCheck: {
        question: "Что делает выражение `name[strcspn(name, \"\\n\")] = '\\0';`, если в строке `name` вообще нет символа `'\\n'`?",
        answer: "`strcspn` дойдёт до конца строки и вернёт индекс текущего нуль-терминатора `'\\0'`; в эту же ячейку снова запишется `'\\0'`, то есть строка не повредится и выхода за границы не будет."
      }
    },
    {
      id: "c-07-c5",
      kind: "definition",
      title: "Массивы строк (`names[3][10]` vs `const char *days[]`), палиндром и кириллица в UTF-8",
      prereqs: [
        {
          text: "Имя строки-элемента `names[i]` распадается в `char *`, а элемент массива указателей `days[i]` уже имеет тип `const char *`.",
          termId: "array-decay"
        },
        {
          text: "Точно так же, как `days[]`, устроен параметр `char *argv[]` для аргументов командной строки.",
          termId: "command-line-args"
        },
        {
          text: "В кодировке UTF-8 символы имеют переменную длину: ASCII — 1 байт, кириллица — 2 байта.",
          termId: "utf-8"
        },
        {
          text: "Два индекса или указателя с концов строки позволяют проверять симметричность за один проход.",
          termId: "pointer"
        }
      ],
      intuition:
        "Список строк в Си можно хранить двумя принципиально разными способами: как сплошную прямоугольную таблицу `char names[3][10]` (каждая строка получает ровно 10 ячеек, текст можно редактировать, но лишние ячейки пустуют) либо как массив адресов `const char *days[]` (хранятся только 8-байтные указатели на литералы произвольной длины, экономится память, но менять буквы нельзя). В конце лекции все строковые инструменты собираются в алгоритм проверки палиндрома двумя указателями (`TASK_14`) и важную оговорку о UTF-8 (`TASK_15`): `strlen` всегда считает **байты**, а не буквы, поэтому для кириллицы результат удваивается.",
      visual: {
        type: "svg",
        caption: "Сравнение размещения в памяти: сплошная сетка `char names[3][10]` (30 байт) против массива указателей `const char *days[3]` (24 байта на x64, `TASK_13`)",
        content: `<svg viewBox="0 0 540 250" width="540" height="250" role="img" aria-label="Сравнение char names[3][10] и const char *days[3] в памяти">
  <rect x="6" y="6" width="528" height="238" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>

  <text x="20" y="28" fill="#93C5FD" font-size="12" font-weight="700">1. Двумерный массив: char names[3][10]  (sizeof = 3 × 10 = 30 байт, изменяемый)</text>

  <g font-family="ui-monospace, Consolas, monospace" font-size="10.5" text-anchor="middle">
    <text x="58" y="54" fill="#9CA3AF" text-anchor="end">names[0]</text>
    <rect x="66" y="38" width="144" height="24" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
    <text x="138" y="54" fill="#E5E7EB">A | n | n | \\0</text>
    <rect x="214" y="38" width="216" height="24" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="3 2"/>
    <text x="322" y="54" fill="#6B7280">6 пустых байт (0)</text>
    <text x="478" y="54" fill="#9CA3AF">10 байт</text>

    <text x="58" y="84" fill="#9CA3AF" text-anchor="end">names[1]</text>
    <rect x="66" y="68" width="216" height="24" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
    <text x="174" y="84" fill="#E5E7EB">B | o | r | i | s | \\0</text>
    <rect x="286" y="68" width="144" height="24" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="3 2"/>
    <text x="358" y="84" fill="#6B7280">4 пустых байта (0)</text>
    <text x="478" y="84" fill="#9CA3AF">10 байт</text>

    <text x="58" y="114" fill="#9CA3AF" text-anchor="end">names[2]</text>
    <rect x="66" y="98" width="180" height="24" rx="4" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
    <text x="156" y="114" fill="#E5E7EB">V | e | r | a | \\0</text>
    <rect x="250" y="98" width="180" height="24" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="3 2"/>
    <text x="340" y="114" fill="#6B7280">5 пустых байт (0)</text>
    <text x="478" y="114" fill="#9CA3AF">10 байт</text>
  </g>

  <line x1="20" y1="134" x2="520" y2="134" stroke="#262e40" stroke-width="1"/>
  <text x="20" y="155" fill="#6EE7B7" font-size="12" font-weight="700">2. Массив указателей: const char *days[3]  (sizeof = 3 × 8 = 24 байта, RO-литералы)</text>

  <g font-family="ui-monospace, Consolas, monospace" font-size="10.5" text-anchor="middle">
    <rect x="24" y="166" width="128" height="22" rx="4" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
    <text x="88" y="181" fill="#6EE7B7">days[0] (8 Б)</text>
    <line x1="152" y1="177" x2="218" y2="177" stroke="#34D399" stroke-width="1.5"/>
    <polygon points="218,177 210,173 210,181" fill="#34D399"/>
    <rect x="222" y="166" width="104" height="22" rx="4" fill="#0d111a" stroke="#A78BFA" stroke-width="1.3"/>
    <text x="274" y="181" fill="#E5E7EB">"Mon\\0"</text>

    <rect x="24" y="192" width="128" height="22" rx="4" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
    <text x="88" y="207" fill="#6EE7B7">days[1] (8 Б)</text>
    <line x1="152" y1="203" x2="218" y2="203" stroke="#34D399" stroke-width="1.5"/>
    <polygon points="218,203 210,199 210,207" fill="#34D399"/>
    <rect x="222" y="192" width="104" height="22" rx="4" fill="#0d111a" stroke="#A78BFA" stroke-width="1.3"/>
    <text x="274" y="207" fill="#E5E7EB">"Tue\\0"</text>

    <rect x="24" y="218" width="128" height="22" rx="4" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
    <text x="88" y="233" fill="#6EE7B7">days[2] (8 Б)</text>
    <line x1="152" y1="229" x2="218" y2="229" stroke="#34D399" stroke-width="1.5"/>
    <polygon points="218,229 210,225 210,233" fill="#34D399"/>
    <rect x="222" y="218" width="166" height="22" rx="4" fill="#0d111a" stroke="#A78BFA" stroke-width="1.3"/>
    <text x="305" y="233" fill="#E5E7EB">"Wednesday\\0"</text>

    <text x="458" y="205" fill="#C4B5FD" font-size="10.5">Память RO</text>
    <text x="458" y="220" fill="#9CA3AF" font-size="10">(только чтение)</text>
  </g>
</svg>`
      },
      formal:
        "**1. Два представления массива строк (`TASK_13`):**\n" +
        "- `char names[3][10] = { \"Ann\", \"Boris\", \"Vera\" };` — сплошной блок $3 \\times 10 = 30$ байт. Можно изменять строки (`strcpy(names[0], \"Anna\")`), но длина каждой строки ограничена $9$ символами (+ `'\\0'`).\n" +
        "- `const char *days[] = { \"Mon\", \"Tue\", \"Wednesday\" };` — массив из 3 указателей: `sizeof(days) == 3 * sizeof(const char *) == 24` байта (на x64). Сами литералы лежат отдельно в памяти только для чтения; строки могут иметь любую длину, но менять их символы нельзя.\n\n" +
        "**2. Проверка палиндрома двумя индексами (`TASK_14`):**\n" +
        "- Заводим `size_t i = 0, j = strlen(s);` (полуинтервал `[i, j)`, поэтому правый символ — `s[j - 1]`, что исключает беззнаковое переполнение `j` при пустой строке).\n" +
        "- Пока `i < j`: берём `a = (unsigned char)s[i]`, `b = (unsigned char)s[j - 1]`. Если `!isalnum(a)` — делаем `++i`; иначе если `!isalnum(b)` — делаем `--j`; иначе сравниваем `tolower(a) != tolower(b)` (если не равны — `return false`), иначе `++i; --j;`. После цикла `return true`.\n\n" +
        "**3. Кодировка UTF-8 и кириллица (`TASK_15`):**\n" +
        "- В ASCII: 1 символ = 1 байт (коды $0..127$).\n" +
        "- В UTF-8: латиница и цифры занимают $1$ байт, каждая русская буква (кириллица) — **$2$ байта**.\n" +
        "- Поэтому `strlen(\"Привет\")` возвращает $6 \\times 2 = 12$ (число байтов, а не число букв).",
      symbolLegend: [
        { symbol: "`char names[3][10]`", meaning: "двумерный изменяемый массив строк фиксированной вместимости ($30$ байт)" },
        { symbol: "`const char *days[]`", meaning: "массив указателей на неизменяемые строковые литералы ($24$ байта на x64)" },
        { symbol: "`[i, j)`", meaning: "полуинтервал индексов в `isPalindrome`: левый элемент `s[i]`, правый — `s[j - 1]`" },
        { symbol: "`UTF-8`", meaning: "многобайтная кодировка: ASCII — 1 байт, кириллица — 2 байта на символ" }
      ],
      workedExample: {
        title: "Разбор `isPalindrome(\"A, b a!\")` и байтов `\"Привет\"` (`TASK_14`–`TASK_15`)",
        problem: "1) Протрассировать `isPalindrome(\"A, b a!\")`. 2) Вычислить `strlen(\"Привет\")` и объяснить, почему байтов именно столько.",
        answer: "1) `true` (учитываются только буквы `a`, `b`, `a`). 2) `strlen(\"Привет\") == 12`, так как каждая из 6 кириллических букв кодируется 2 байтами UTF-8 (`D0 9F D1 80 D0 B8 D0 B2 D0 B5 D1 82`)."
      },
      steps: [
        {
          action: "Для `s = \"A, b a!\"` длина `strlen(s) = 7`. Стартуем с `i = 0` (`'A'`), `j = 7` (правый символ `s[6] = '!'`).",
          why: "Использование `j = strlen(s)` и обращение к `s[j - 1]` безопасно для беззнакового `size_t`: даже для пустой строки `\"\"` условие `0 < 0` сразу ложно и `j - 1` никогда не вычислится."
        },
        {
          action: "Шаг 1: `a = 'A'` (буква), `b = '!'` (`!isalnum(b)` истинно) $\\Rightarrow$ `--j` (`j = 6`, теперь `s[5] = 'a'`).",
          why: "Знаки препинания и пробелы пропускаются без сдвига противоположного конца."
        },
        {
          action: "Шаг 2: `a = 'A'`, `b = 'a'`. Обе буквы: `tolower('A') == 'a' == tolower('a')` $\\Rightarrow$ `++i` (`i = 1`), `--j` (`j = 5`). Шаг 3: `s[1] = ','` $\\Rightarrow$ `i = 2`; `s[2] = ' '` $\\Rightarrow$ `i = 3`; `s[4] = ' '` $\\Rightarrow$ `j = 4`. Шаг 4: `i = 3`, `j = 4` (`s[3] = 'b'`, `s[3] = 'b'`), равны $\\Rightarrow$ `i = 4, j = 3`, цикл завершается, возврат `true`.",
          why: "Каждый шаг строго уменьшает `j - i` на 1 или 2, поэтому цикл гарантированно завершается за $O(n)$."
        },
        {
          action: "В `TASK_15` слово `\"Привет\"` состоит из 6 кириллических букв: `П` (`D0 9F`), `р` (`D1 80`), `и` (`D0 B8`), `в` (`D0 B2`), `е` (`D0 B5`), `т` (`D1 82`). Итого $6 \\times 2 = 12$ байтов до `'\\0'`, значит `strlen(\"Привет\") == 12`.",
          why: "Стандартная функция `strlen` ничего не знает о UTF-8 и просто считает количество ненулевых байтов."
        }
      ],
      traps: [
        {
          title: "Беззнаковое переполнение `size_t j = strlen(s) - 1;` на пустой строке",
          detail: "Если передать `\"\"`, то `strlen(s)` равен `0`, а `0 - 1` для беззнакового `size_t` превратится в огромное число $2^{64} - 1$, и чтение `s[j]` мгновенно уронит программу. Вариант `j = strlen(s)` с проверкой `s[j - 1]` внутри `while (i < j)` полностью устраняет эту ошибку."
        },
        {
          title: "Реверсировать или резать UTF-8 строку побайтово",
          detail: "Попытка развернуть `\"Привет\"` обменом байтов `s[i]` и `s[len - 1 - i]` или обрезать `s[1] = '\\0'` разорвёт двухбайтовую пару буквы `П` (`D0 9F`) пополам и превратит текст в невалидный набор байтов («кракозябры»)."
        },
        {
          title: "Записывать через `strcpy` в элемент массива `const char *days[]`",
          detail: "`strcpy(days[0], \"Monday\")` не скомпилируется из-за `const` (а без `const` приведёт к падению), так как `days[0]` указывает на литерал в памяти только для чтения. Можно лишь перенацелить указатель: `days[0] = \"Monday\";`."
        }
      ],
      selfCheck: {
        question: "Чему равны `sizeof(names)` и `sizeof(days)` на 64-битной системе для `char names[3][10]` и `const char *days[3]`, и сколько вернёт `strlen(\"Код\")` в UTF-8?",
        answer: "`sizeof(names) = 30` ($3 \\times 10$), `sizeof(days) = 24` ($3 \\times 8$), а `strlen(\"Код\") = 6` (3 русские буквы по 2 байта в UTF-8)."
      }
    }
  ]
});
