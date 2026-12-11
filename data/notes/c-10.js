/**
 * Язык Си — Лекция 10: Глубокое копирование структур, односвязный список и бинарное дерево поиска.
 * Категория: lecture.
 */
window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "c-10",
  subjectId: "c_lang",
  category: "lecture",
  number: 10,
  title: "Лекция 10. Глубокое копирование структур, односвязный список и бинарное дерево поиска",
  summary:
    "Поверхностное и глубокое копирование структур с динамической памятью (`CIRCLE_ARRAY`, `copy_array`), односвязный список (`NODE`, рекурсивные `print_list`/`delete_list`, вставка через двойной указатель `NODE**` в `add2list`) и бинарное дерево поиска BST (`add_tree`, `sym_tree`, `del_tree`, поворот `print_tree_as_tree`).",
  tags: [
    "глубокое копирование",
    "поверхностное копирование",
    "double free",
    "memory leak",
    "CIRCLE_ARRAY",
    "односвязный список",
    "NODE",
    "двойной указатель",
    "BST",
    "бинарное дерево поиска",
    "обходы дерева"
  ],
  sources: [
    "Лекция по языку Си от 11.12 (аудиозапись + фото доски)",
    "CC уник/dz_circle_array/point.h",
    "CC уник/dz_circle_array/circle.h",
    "CC уник/dz_circle_array/circle_array.h",
    "Исходники лекции: 20261205_struct.c, node.h, node.c, 20261211_list.cpp, btree.h, btree.c, 20261211_btree.cpp"
  ],
  cards: [
    {
      id: "c-10-c1",
      kind: "trap",
      title: "Поверхностное копирование структур (`ca2 = ca`) и его 4 фатальные проблемы",
      prereqs: [
        {
          text: "Поверхностное копирование побайтово переносит поля структуры, включая адреса в указателях",
          termId: "shallow-copy"
        },
        {
          text: "Висячий указатель хранит адрес уже освобождённого блока кучи; чтение/запись по нему — UB",
          termId: "dangling-pointer"
        },
        {
          text: "Иерархия из Лекции 9: `POINT` (`x, y`) $\\to$ `CIRCLE` (`center, radius`) $\\to$ `CIRCLE_ARRAY` (`top, size, arr`); заголовки защищены через `#ifndef`/`#pragma once`, функции чтения принимают `const T*`",
          termId: "include-guard"
        }
      ],
      intuition:
        "Пока внутри структуры лежат обычные числа (`POINT`, `CIRCLE`), присваивание `c2 = c1;` работает безопасно: компилятор копирует все байты (включая выравнивание `sizeof`, как в примерах `TEST` и `ARR_TEST2` из `20261205_struct.c`), и два экземпляра никак друг на друга не влияют. Но как только внутри появляется поле-указатель на кучу (`CIRCLE* arr;` в `CIRCLE_ARRAY`), прямое присваивание `ca2 = ca;` копирует **не сам массив окружностей, а только 8-байтный адрес этого массива**. В итоге две структуры в стеке держатся за один и тот же кусок памяти в куче — и любое изменение, переаллокация или освобождение одного экземпляра мгновенно ломает второй.",
      visual: {
        type: "svg",
        caption: "Стек и куча: поверхностное копирование `ca2 = ca` (двойная ссылка на `A1` + утечка `A2` / висячий указатель) против глубокого копирования `copy_array`",
        content: `<svg viewBox="0 0 540 278" width="540" height="278" role="img" aria-label="Сравнение поверхностного и глубокого копирования в стеке и куче">
  <defs>
    <marker id="c10-c1-coral" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#F87171"/>
    </marker>
    <marker id="c10-c1-blue" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#60A5FA"/>
    </marker>
    <marker id="c10-c1-mint" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#34D399"/>
    </marker>
  </defs>

  <!-- Левая панель: Поверхностное копирование -->
  <rect x="6" y="6" width="260" height="266" rx="10" fill="#161b26" stroke="#F87171" stroke-width="1.5"/>
  <text x="136" y="26" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">Поверхностное: ca2 = ca;</text>

  <text x="20" y="45" fill="#9CA3AF" font-size="10" font-weight="700">СТЕК (Stack)</text>
  <rect x="18" y="52" width="112" height="58" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="74" y="68" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">ca</text>
  <text x="74" y="83" fill="#E5E7EB" font-size="9.5" text-anchor="middle">top=5, size=10</text>
  <text x="74" y="99" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">arr = 0xA1</text>

  <rect x="142" y="52" width="112" height="58" rx="6" fill="#1c2231" stroke="#F87171" stroke-width="1.3"/>
  <text x="198" y="68" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">ca2 (копия)</text>
  <text x="198" y="83" fill="#E5E7EB" font-size="9.5" text-anchor="middle">top=5, size=10</text>
  <text x="198" y="99" fill="#FCA5A5" font-size="9.5" font-weight="700" text-anchor="middle">arr = 0xA1 (!)</text>

  <line x1="74" y1="110" x2="108" y2="146" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#c10-c1-blue)"/>
  <line x1="198" y1="110" x2="156" y2="146" stroke="#F87171" stroke-width="1.6" marker-end="url(#c10-c1-coral)"/>

  <text x="20" y="140" fill="#9CA3AF" font-size="10" font-weight="700">КУЧА (Heap)</text>
  <rect x="18" y="148" width="236" height="44" rx="7" fill="#0d111a" stroke="#F87171" stroke-width="1.4"/>
  <text x="136" y="166" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">Блок 0xA1: общий массив CIRCLE[10]</text>
  <text x="136" y="182" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Двойная ссылка → общий буфер / Double Free</text>

  <rect x="18" y="202" width="236" height="36" rx="6" fill="#0d111a" stroke="#F59E0B" stroke-dasharray="4 3"/>
  <text x="136" y="218" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Блок 0xA2 (если был init_array(&amp;ca2))</text>
  <text x="136" y="232" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Адрес потерян → Утечка памяти (Leak)</text>

  <text x="136" y="258" fill="#FCA5A5" font-size="9.5" text-anchor="middle">После resize(ca): 0xA1 освобождён → ca2.arr висит!</text>

  <!-- Правая панель: Глубокое копирование -->
  <rect x="274" y="6" width="260" height="266" rx="10" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="404" y="26" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">Глубокое: copy_array(&amp;ca2, &amp;ca);</text>

  <text x="288" y="45" fill="#9CA3AF" font-size="10" font-weight="700">СТЕК (Stack)</text>
  <rect x="286" y="52" width="112" height="58" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="342" y="68" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">ca (source)</text>
  <text x="342" y="83" fill="#E5E7EB" font-size="9.5" text-anchor="middle">top=5, size=10</text>
  <text x="342" y="99" fill="#93C5FD" font-size="9.5" font-weight="700" text-anchor="middle">arr = 0xA1</text>

  <rect x="410" y="52" width="112" height="58" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.3"/>
  <text x="466" y="68" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">ca2 (dest)</text>
  <text x="466" y="83" fill="#E5E7EB" font-size="9.5" text-anchor="middle">top=5, size=10</text>
  <text x="466" y="99" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">arr = 0xB9</text>

  <line x1="342" y1="110" x2="342" y2="146" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#c10-c1-blue)"/>
  <line x1="466" y1="110" x2="466" y2="198" stroke="#34D399" stroke-width="1.6" marker-end="url(#c10-c1-mint)"/>

  <text x="288" y="140" fill="#9CA3AF" font-size="10" font-weight="700">КУЧА (Heap)</text>
  <rect x="286" y="148" width="168" height="40" rx="7" fill="#0d111a" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="370" y="165" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">Блок 0xA1: CIRCLE[10]</text>
  <text x="370" y="180" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Оригинал ca (свой буфер)</text>

  <rect x="286" y="200" width="236" height="40" rx="7" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.4"/>
  <text x="404" y="217" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">Блок 0xB9: новый CIRCLE[10]</text>
  <text x="404" y="232" fill="#E5E7EB" font-size="9.5" text-anchor="middle">Поэлементный клон («овечка Долли»)</text>

  <text x="404" y="258" fill="#6EE7B7" font-size="9.5" text-anchor="middle">Полная независимость + 2 безопасных kill_array</text>
</svg>`
      },
      formal:
        "**Поверхностное (побайтное) копирование** (`ca2 = ca;` или `CIRCLE_ARRAY ca2 = ca;`) действует по умолчанию в Си и всех C-подобных языках. Для структуры с полем-указателем `CIRCLE* arr` оно порождает **4 проблемы**:\n" +
        "1. **Скрытая порча оригинала:** `ca2.arr[2].center.x = 777;` меняет данные в том же блоке `0xA1`, то есть незаметно ломает `ca`.\n" +
        "2. **Висячий указатель и UB после расширения:** при добавлении элементов в `ca` при `top == size` ёмкость удваивается (`size *= 2`: $10 \\to 20 \\to 40 \\to 80$), выделяется новый блок, а старый `0xA1` освобождается через `free`. Поле `ca2.arr` остаётся хранить старый адрес `0xA1` $\\implies$ печать `ca2` выводит `top` раз мусор, а запись в `ca2` даёт UB / краш.\n" +
        "3. **Двойное освобождение (`Double Free`):** вызов `kill_array(&ca)` и `kill_array(&ca2)` дважды вызывает `free(0xA1)` $\\implies$ падение программы. Действует **правило парности**: сколько `init_array`, столько `kill_array` (*«чтобы разрушить снеговика, его надо сначала слепить»*).\n" +
        "4. **Утечка памяти (`Memory Leak`):** если сначала вызвать `init_array(&ca2)` (выделится блок `0xA2`), а потом написать `ca2 = ca;`, указатель `ca2.arr` перезапишется адресом `0xA1`, и адрес `0xA2` потеряется навсегда (критично для серверов 24/7 и тяжёлых программ).\n\n" +
        "*Напоминание из модульной архитектуры:* функции чтения/сравнения принимают `const T*` (без лишнего копирования и с защитой от записи), а заголовочные файлы `.h` защищаются директивами `#ifndef`/`#define`/`#endif` или `#pragma once`.",
      symbolLegend: [
        { symbol: "`top`", meaning: "число занятых элементов `CIRCLE_ARRAY` (индекс следующего свободного места)" },
        { symbol: "`size`", meaning: "текущая выделенная ёмкость массива в куче (удваивается при `top == size`: $10 \\to 20 \\to 40 \\to 80$)" },
        { symbol: "`ca2 = ca`", meaning: "поверхностное побайтное копирование всех полей, включая сам адрес `arr`" },
        { symbol: "`Double Free`", meaning: "повторный вызов `free()` для одного и того же адреса в куче (UB / аварийное завершение)" },
        { symbol: "`Memory Leak`", meaning: "блок памяти в куче, на который не осталось ни одного указателя — освободить его уже невозможно" }
      ],
      workedExample: {
        title: "Разбор сценария катастрофы: `ca2 = ca;` + добавление элементов в `ca`",
        problem:
          "В `ca` после `init_array(&ca)` (`size = 10`) добавили 5 окружностей (`top = 5`, буфер по адресу `0xA1`). Затем выполнили `CIRCLE_ARRAY ca2 = ca;`, поменяли `ca2.arr[2].center.x = 777;`, добавили в `ca` ещё 10 окружностей, напечатали `ca2`, и в конце вызвали `kill_array(&ca); kill_array(&ca2);`. Проследить каждый шаг в памяти.",
        answer:
          "1) `ca.arr[2].center.x` тоже стал `777`. 2) При добавлении 6-й новой окружности (`top == 10`) `ca` переаллоцируется на новый адрес `0xB2` (`size = 20`) и освобождает `0xA1`; `ca2.arr` становится висячим указателем на `0xA1`. 3) Печать `ca2` выводит 5 раз мусор из освобождённой кучи (UB). 4) `kill_array(&ca2)` вызывает `free(0xA1)` повторно — **Double Free**."
      },
      steps: [
        {
          action: "Выполняем `CIRCLE_ARRAY ca2 = ca;` при `ca = { top: 5, size: 10, arr: 0xA1 }`.",
          why: "Компилятор Си копирует структуру побайтово: `ca2.top = 5`, `ca2.size = 10`, `ca2.arr = 0xA1`. Новую память через `calloc` никто не выделял — оба поля `arr` указывают на один блок `0xA1`."
        },
        {
          action: "Записываем `ca2.arr[2].center.x = 777;`.",
          why: "Выражение `ca2.arr[2]` обращается к адресу `0xA1 + 2 * sizeof(CIRCLE)`. Так как `ca.arr` хранит тот же `0xA1`, чтение `ca.arr[2].center.x` вернёт `777`."
        },
        {
          action: "Добавляем в `ca` ещё 10 окружностей (в цикле с заранее сохранённым `int x = ca.top;`).",
          why: "Когда `ca.top` достигает `10 == ca.size`, функция добавления выделяет новый блок `0xB2` на `20` элементов, копирует туда данные, вызывает `free(0xA1)` и записывает `ca.arr = 0xB2`. Переменная `ca2` ничего об этом не знает: `ca2.arr` всё ещё равен `0xA1`."
        },
        {
          action: "Вызываем `print_circle_array(&ca2)` и затем `kill_array(&ca); kill_array(&ca2);`.",
          why: "`print_circle_array(&ca2)` читает 5 элементов по уже освобождённому адресу `0xA1` (висячий указатель $\\implies$ мусор / UB). Далее `kill_array(&ca)` корректно освобождает `0xB2`, а `kill_array(&ca2)` вызывает `free(0xA1)` второй раз — получаем **Double Free** и аварийное падение."
        }
      ],
      traps: [
        {
          title: "Бесконечный цикл `for (int i = ca.top; i < ca.top * 10; ++i)`",
          detail:
            "Если внутри такого цикла вызывать `add_circle_2_array(&ca, &c)`, то на каждой итерации `ca.top` растёт на `1`, а верхняя граница `ca.top * 10` убегает вперёд на `10`! Счётчик `i` никогда не догонит границу (бесконечный цикл до нехватки памяти или переполнения `int`). Решение: заранее сохранить `int x = ca.top;` и крутить `for (int i = x; i < x * 10; ++i)`."
        },
        {
          title: "Сначала `init_array(&ca2);`, потом `ca2 = ca;`",
          detail:
            "Кажется, что `init_array(&ca2)` «подготовил» переменную — но оператор `=` просто затрёт адрес только что выделенного блока `0xA2` адресом `ca.arr`. В результате сразу получаем и утечку `0xA2`, и двойную ссылку на `0xA1`."
        },
        {
          title: "Нарушение правила парности `init_array` / `kill_array`",
          detail:
            "На каждый `init_array` обязан приходиться ровно один `kill_array`. Если `ca2` создан поверхностным копированием `ca2 = ca` (без своего `init_array`), вызывать `kill_array(&ca2)` нельзя — «нельзя разрушать снеговика, которого не лепил»."
        }
      ],
      selfCheck: {
        question:
          "Что именно случится в памяти, если написать `CIRCLE_ARRAY ca2; init_array(&ca2); ca2 = ca;`, а затем вызвать `kill_array(&ca); kill_array(&ca2);`?",
        answer:
          "Сразу две ошибки памяти: 1) **Утечка памяти (Memory Leak)** — блок, выделенный в `init_array(&ca2)`, потерял свой единственный указатель при присваивании `ca2 = ca`. 2) **Double Free** — `ca.arr` и `ca2.arr` стали хранить один и тот же адрес, поэтому два вызова `kill_array` освободят его дважды (UB / краш)."
      }
    },
    {
      id: "c-10-c2",
      kind: "algorithm",
      title: "Глубокое копирование (`copy_array`), контракт `init_array` и UB в `dest->top++`",
      prereqs: [
        {
          text: "Точка следования разделяет побочные эффекты; менять и читать переменную без неё — UB",
          termId: "sequence-point"
        },
        {
          text: "Глубокое копирование выделяет собственный блок кучи и переносит данные поэлементно",
          termId: "deep-copy"
        },
        {
          text: "Разница `.` (доступ к полю экземпляра) и `->` (доступ к полю через указатель)",
          termId: "pointer"
        }
      ],
      intuition:
        "Чтобы получить настоящую независимую копию динамической структуры («клонирование овечки Долли»), в языках вроде C# и Java реализуют интерфейс `ICloneable`, а в чистом Си всегда пишут отдельную функцию глубокого копирования вручную. Идея `copy_array(dest, source)` проста: освободить старый буфер приёмника `dest->arr`, выделить в куче новый буфер такого же размера `source->size`, а затем поэлементно переписать все `source->top` окружностей. После этого у `dest` и `source` разные адреса `arr`, и их можно независимо менять, расширять и освобождать.",
      visual: {
        type: "html",
        caption: "Реализация `copy_array` из лекции, разбор цепочки доступа `ca2.arr[2].center.x` и опасного UB с `dest->top++`",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.55;"><code>// Контракт: для dest ДО вызова copy_array ОБЯЗАТЕЛЬНО вызван init_array(&amp;dest)!
// source передаём как const CIRCLE_ARRAY* — только чтение, без копирования структуры.
void copy_array(CIRCLE_ARRAY* dest, const CIRCLE_ARRAY* source)
{
    dest-&gt;size = source-&gt;size;
    free(dest-&gt;arr);                                            // убираем старый буфер dest (без утечки!)
    dest-&gt;arr = (CIRCLE*)calloc(dest-&gt;size, sizeof(CIRCLE));    // выделяем свой новый блок в куче
    for (dest-&gt;top = 0; dest-&gt;top &lt; source-&gt;top; dest-&gt;top++)   // инкремент строго в шапке for!
        dest-&gt;arr[dest-&gt;top] = source-&gt;arr[dest-&gt;top];          // CIRCLE без указателей -&gt; '=' безопасно
}

// Цепочка доступа к полю внутри массива:
// ca2 (экземпляр) -&gt; .arr (указатель) -&gt; [2] (экземпляр CIRCLE) -&gt; .center (POINT) -&gt; .x (double)
ca2.arr[2].center.x = 777;

// ЛОВУШКА (НЕ ПИСАТЬ ТАК — Undefined Behavior!):
// dest-&gt;arr[dest-&gt;top++] = source-&gt;arr[dest-&gt;top];  // чтение и изменение dest-&gt;top без точки следования!</code></pre>`
      },
      formal:
        "Сигнатура и контракт глубокого копирования (`circle_array.h`, защищён `#pragma once` / `#ifndef`):\n" +
        "`void copy_array(CIRCLE_ARRAY* dest, const CIRCLE_ARRAY* source);`\n" +
        "1. **Предусловие (контракт):** до вызова `copy_array(&dest, &source)` для `dest` обязан быть вызван `init_array(&dest)` (или `dest.arr` обязан быть равен `NULL`), иначе `free(dest->arr)` попытается освободить мусорный адрес и уронит программу.\n" +
        "2. **Почему в Си это нельзя проверить внутри:** Си не отличает неинициализированный мусор в `dest->arr` от валидного адреса из кучи. Поэтому требование фиксируют в документации (*«пока ограничение не описано — это баг; как только описали в контракте — это фича»*).\n" +
        "3. **Почему внутри цикла `=` безопасно:** элементы массива имеют тип `CIRCLE` (`POINT center; double radius;`), внутри `CIRCLE` нет указателей, поэтому побайтное присваивание `dest->arr[i] = source->arr[i]` копирует все числа полностью.\n" +
        "4. **Константность `source`:** параметр `const CIRCLE_ARRAY* source` запрещает случайно изменить исходный массив и экономит стек (передаётся 8 байт адреса вместо всей структуры).",
      symbolLegend: [
        { symbol: "`CIRCLE_ARRAY* dest`", meaning: "указатель на приёмник копии (изменяемый параметр)" },
        { symbol: "`const CIRCLE_ARRAY* source`", meaning: "указатель на оригинал только для чтения (защита от случайных правок)" },
        { symbol: "`free(dest->arr)`", meaning: "освобождение прежнего буфера приёмника перед выделением нового (защита от утечки)" },
        { symbol: "`ca2.arr[2].center.x`", meaning: "пошаговый доступ: экземпляр $\\xrightarrow{.}$ массив $\\xrightarrow{[2]}$ структура `CIRCLE` $\\xrightarrow{.}$ `POINT` $\\xrightarrow{.}$ `double`" }
      ],
      workedExample: {
        title: "Пошаговая трассировка `copy_array(&ca2, &ca)` и разбор цепочки `ca2.arr[2].center.x`",
        problem:
          "В `ca` лежат 3 окружности: `top = 3`, `size = 10`, `arr = 0xA1`. В `main` создали `CIRCLE_ARRAY ca2; init_array(&ca2);` (`top = 0`, `size = 10`, `arr = 0xA2`). Проследить работу `copy_array(&ca2, &ca)`, а затем разобрать типы каждого звена в `ca2.arr[2].center.x = 777;`.",
        answer:
          "Старый блок `0xA2` освобождён (утечки нет), выделен новый блок `0xB9` на 10 `CIRCLE`, скопированы индексы `0, 1, 2`, итог `ca2.top == 3`, `ca2.size == 10`, `ca2.arr == 0xB9`. Запись `ca2.arr[2].center.x = 777` меняет только блок `0xB9`, не трогая `ca`."
      },
      steps: [
        {
          action: "Внутри `copy_array` копируем ёмкость `dest->size = source->size;` (`10`) и вызываем `free(dest->arr);`.",
          why: "Благодаря контракту до нас был вызван `init_array(&ca2)`, значит `dest->arr` хранит валидный адрес `0xA2`. Вызов `free(0xA2)` возвращает этот блок операционной системе, не допуская утечки памяти."
        },
        {
          action: "Выделяем новую память: `dest->arr = (CIRCLE*)calloc(10, sizeof(CIRCLE));` — получаем адрес `0xB9`.",
          why: "Теперь `dest->arr` (`0xB9`) и `source->arr` (`0xA1`) физически лежат в разных участках кучи. `calloc` также обнуляет все байты нового блока."
        },
        {
          action: "Запускаем цикл `for (dest->top = 0; dest->top < source->top; dest->top++)` (`0`, `1`, `2`).",
          why: "На итерациях `0`, `1`, `2` копируются `CIRCLE` из `0xA1[i]` в `0xB9[i]`. После итерации `2` выполняется `dest->top++` $\\implies$ `dest->top` становится равен `3`, условие `3 < 3` ложно, цикл завершается. Заодно поле `dest->top` автоматически получило точное значение `source->top == 3`!"
        },
        {
          action: "Разбираем цепочку типов `ca2.arr[2].center.x = 777;` слева направо.",
          why: "`ca2` — экземпляр `CIRCLE_ARRAY` (ставим `.`) $\\to$ `ca2.arr` имеет тип `CIRCLE*` $\\to$ `ca2.arr[2]` разыменовывает указатель со смещением `2` и даёт экземпляр `CIRCLE` (поэтому дальше точка `.`, а не стрелка!) $\\to$ `.center` даёт экземпляр `POINT` $\\to$ `.x` даёт `double` внутри блока `0xB9`."
        }
      ],
      traps: [
        {
          title: "UB в строке `dest->arr[dest->top++] = source->arr[dest->top];`",
          detail:
            "В стандарте Си порядок вычисления левой и правой частей присваивания `=` **не определён**, а точки следования между ними нет. Компилятор вправе вычислить правую часть до или после инкремента `dest->top++` — это классическое Undefined Behavior. Вынесение `dest->top++` в заголовок `for` ставит между присваиванием и инкрементом точку следования `;` и полностью устраняет UB."
        },
        {
          title: "Вызов `copy_array(&ca2, &ca)` без предварительного `init_array(&ca2)`",
          detail:
            "Локальная переменная `CIRCLE_ARRAY ca2;` на стеке заполнена случайным мусором. Первая же строка `free(dest->arr)` попытается освободить мусорный адрес $\\implies$ немедленное падение (heap corruption / crash)."
        },
        {
          title: "Самоприсваивание `copy_array(&ca, &ca)`",
          detail:
            "Если передать один и тот же адрес в `dest` и `source`, строка `free(dest->arr)` уничтожит массив самого `source` ещё до цикла копирования! В промышленном коде в самом начале добавляют защиту `if (dest == source) return;`."
        }
      ],
      selfCheck: {
        question:
          "Почему строку `dest->arr[dest->top++] = source->arr[dest->top];` нельзя оставлять в коде, даже если на вашем компьютере она «вроде бы сработала правильно»?",
        answer:
          "Потому что между левой и правой частями `=` нет точки следования, а переменная `dest->top` одновременно модифицируется (`++`) и читается в том же выражении. По стандарту Си это **Undefined Behavior**: другой компилятор или уровень оптимизации имеет право подставить в правую часть уже увеличенный индекс и скопировать со сдвигом на 1 (с выходом за границы массива)."
      }
    },
    {
      id: "c-10-c3",
      kind: "definition",
      title: "Массив против односвязного списка («мир альтернатив») и узел `NODE` (`node.h`)",
      prereqs: [
        {
          text: "Динамический массив хранит элементы в одном непрерывном блоке памяти",
          termId: "dynamic-array"
        },
        {
          text: "Связный список строит линейную цепочку из узлов через указатели `next`",
          termId: "linked-list"
        },
        {
          text: "Нуль-терминатор `'\\0'` (число `0`) завершает C-строку — аналогично `NULL` завершает список",
          termId: "null-terminator"
        }
      ],
      intuition:
        "В программировании царит «мир альтернатив»: нет структуры данных, которая идеальна для всего сразу. **Массив** даёт мгновенный доступ к любому элементу `arr[k]` за $O(1)$, но при вставке или удалении в середине заставляет сдвигать весь хвост за $O(n)$ (как при текучке кадров 800% во «Вкусно — и точка»: ушёл один человек в середине смены — всех за ним приходится перестраивать). **Односвязный список** переворачивает компромисс: его узлы разбросаны по всей куче, каждый хранит данные и адрес следующего узла `next`. Добраться до $k$-го элемента можно только шагая по цепочке от головы за $O(n)$ (как разгрузка фуры с арбузами по живой цепи из рук в руки), зато вставить или выкинуть узел в найденном месте — это перекинуть пару стрелок за $O(1)$ без единого сдвига.",
      visual: {
        type: "svg",
        caption: "Сравнение памяти: непрерывный массив (индекс за $O(1)$, сдвиг за $O(n)$) против односвязного списка (поиск за $O(n)$, вклейка по указателю за $O(1)$)",
        content: `<svg viewBox="0 0 540 246" width="540" height="246" role="img" aria-label="Сравнение массива и односвязного списка в памяти">
  <defs>
    <marker id="c10-c3-mint" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#34D399"/>
    </marker>
    <marker id="c10-c3-amber" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#F59E0B"/>
    </marker>
  </defs>

  <!-- Верх: Массив -->
  <rect x="6" y="6" width="528" height="96" rx="10" fill="#161b26" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="20" y="26" fill="#93C5FD" font-size="11.5" font-weight="700">1. Массив (непрерывный блок): доступ arr[k] = O(1), вставка/удаление = O(n)</text>

  <rect x="20" y="38" width="66" height="34" rx="5" fill="#1c2231" stroke="#60A5FA"/>
  <text x="53" y="59" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">[0]: 3</text>
  <rect x="90" y="38" width="66" height="34" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="123" y="59" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">[1]: 7?</text>
  <rect x="160" y="38" width="66" height="34" rx="5" fill="#1c2231" stroke="#60A5FA"/>
  <text x="193" y="59" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">[2]: 10</text>
  <rect x="230" y="38" width="66" height="34" rx="5" fill="#1c2231" stroke="#60A5FA"/>
  <text x="263" y="59" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">[3]: 15</text>
  <rect x="300" y="38" width="66" height="34" rx="5" fill="#1c2231" stroke="#60A5FA"/>
  <text x="333" y="59" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">[4]: 20</text>

  <path d="M193 74 Q228 92 263 74" fill="none" stroke="#F59E0B" stroke-width="1.4" marker-end="url(#c10-c3-amber)"/>
  <path d="M263 74 Q298 92 333 74" fill="none" stroke="#F59E0B" stroke-width="1.4" marker-end="url(#c10-c3-amber)"/>
  <text x="450" y="54" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">Сдвиг хвоста</text>
  <text x="450" y="69" fill="#9CA3AF" font-size="9.5" text-anchor="middle">адрес: arr + k * sz</text>

  <!-- Низ: Односвязный список -->
  <rect x="6" y="114" width="528" height="126" rx="10" fill="#161b26" stroke="#34D399" stroke-width="1.4"/>
  <text x="20" y="134" fill="#6EE7B7" font-size="11.5" font-weight="700">2. Односвязный список (узлы в куче): поиск = O(n), вклейка по месту = O(1)</text>

  <!-- head -->
  <rect x="18" y="158" width="66" height="38" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1.4"/>
  <text x="51" y="174" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">head</text>
  <text x="51" y="189" fill="#9CA3AF" font-size="9.5" text-anchor="middle">0xB1</text>

  <line x1="84" y1="177" x2="112" y2="177" stroke="#34D399" stroke-width="1.6" marker-end="url(#c10-c3-mint)"/>

  <!-- Узел 3 -->
  <rect x="116" y="152" width="98" height="48" rx="6" fill="#0d111a" stroke="#34D399" stroke-width="1.4"/>
  <line x1="164" y1="152" x2="164" y2="200" stroke="#262e40" stroke-width="1.2"/>
  <text x="140" y="171" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <text x="140" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">value</text>
  <text x="189" y="171" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">0xB5</text>
  <text x="189" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">next</text>

  <line x1="214" y1="177" x2="246" y2="177" stroke="#34D399" stroke-width="1.6" marker-end="url(#c10-c3-mint)"/>

  <!-- Узел 10 -->
  <rect x="250" y="152" width="98" height="48" rx="6" fill="#0d111a" stroke="#34D399" stroke-width="1.4"/>
  <line x1="298" y1="152" x2="298" y2="200" stroke="#262e40" stroke-width="1.2"/>
  <text x="274" y="171" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">10</text>
  <text x="274" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">value</text>
  <text x="323" y="171" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">0xD4</text>
  <text x="323" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">next</text>

  <line x1="348" y1="177" x2="380" y2="177" stroke="#34D399" stroke-width="1.6" marker-end="url(#c10-c3-mint)"/>

  <!-- Узел 15 -->
  <rect x="384" y="152" width="98" height="48" rx="6" fill="#0d111a" stroke="#34D399" stroke-width="1.4"/>
  <line x1="432" y1="152" x2="432" y2="200" stroke="#262e40" stroke-width="1.2"/>
  <text x="408" y="171" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">15</text>
  <text x="408" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">value</text>
  <text x="457" y="171" fill="#FCA5A5" font-size="10" font-weight="700" text-anchor="middle">NULL</text>
  <text x="457" y="191" fill="#9CA3AF" font-size="9" text-anchor="middle">next</text>

  <text x="270" y="226" fill="#9CA3AF" font-size="10" text-anchor="middle">Кольца нет; последний next == NULL (0) — полный аналог '\\0' в C-строках</text>
</svg>`
      },
      formal:
        "Объявление узла односвязного списка (`node.h`):\n" +
        "`typedef struct Node { int value; struct Node* next; } NODE;`\n\n" +
        "Ключевые правила и соглашения:\n" +
        "1. **Почему указатель `struct Node* next`, а не `struct Node next`:** вложить структуру внутрь самой себя по значению запрещено — её размер оказался бы бесконечным ($\\text{size} = 4 + \\text{size}$). Указатель всегда имеет фиксированный размер (8 байт на x86-64).\n" +
        "2. **Почему внутри `struct Node*`, а не `NODE*`:** компилятор читает объявление сверху вниз; псевдоним `NODE` появляется только **после** закрывающей скобки `}`, поэтому внутри тела работает только тег `struct Node`.\n" +
        "3. **Обязательный маркер конца `NULL` (`0`):** при старте пишут `NODE* head = 0;` (или `NULL`), а у последнего узла `next == NULL`. Макрос `NULL` разворачивается в `0` и служит для читаемости — подсказывает, что перед нами указатель, а не число. Потеряли замыкающий `NULL` $\\implies$ структура перестала быть списком (бесконечный обход или чтение мусора, точно как строка без `'\\0'`).\n" +
        "4. **Стандартные имена точек входа:** список — `head` / `tail`; стек — `top`; очередь — `head` / `tail`; дерево — `root`.",
      symbolLegend: [
        { symbol: "`struct Node`", meaning: "тег структуры узла, доступный уже внутри её собственного тела" },
        { symbol: "`NODE`", meaning: "псевдоним типа через `typedef`, доступный после `}`" },
        { symbol: "`next`", meaning: "указатель на следующий узел списка в куче (`NULL` у последнего узла)" },
        { symbol: "`head` / `tail`", meaning: "указатели на первый (голову) и последний (хвост) узлы списка" },
        { symbol: "$O(1)$ vs $O(n)$", meaning: "асимптотика: массив — доступ $O(1)$, вставка $O(n)$; список — доступ $O(n)$, вставка по указателю $O(1)$" }
      ],
      workedExample: {
        title: "Сравнение операций: получить 4-й элемент и вставить число после 2-го узла",
        problem:
          "Дано 5 элементов: `3, 10, 15, 20, 25`. Сравнить шаги в массиве и в односвязном списке для двух операций: (А) прочитать элемент с индексом `3` (число `20`); (Б) вставить число `12` между `10` и `15`, если позиция после `10` уже известна.",
        answer:
          "(А) Массив: 1 шаг `arr[3]` ($O(1)$); список: 4 перехода `head -> 3 -> 10 -> 15 -> 20` ($O(n)$). (Б) Массив: 3 сдвига (`25`, `20`, `15` вправо) + запись `12` ($O(n)$); список: 2 присваивания указателей `pnew->next = p10->next; p10->next = pnew;` ($O(1)$)."
      },
      steps: [
        {
          action: "Операция (А) — чтение элемента с индексом `3` в массиве.",
          why: "Элементы лежат вплотную, поэтому процессор за одну арифметическую операцию вычисляет адрес `arr + 3 * sizeof(int)` и сразу читает `20` — сложность $O(1)$."
        },
        {
          action: "Операция (А) — чтение 4-го элемента в односвязном списке.",
          why: "Узлы разбросаны по разным адресам кучи, адрес 4-го узла знает только 3-й. Приходится пройти `p = head` (`3`) $\\to$ `p = p->next` (`10`) $\\to$ `p = p->next` (`15`) $\\to$ `p = p->next` (`20`) — ровно $k$ шагов, сложность $O(n)$."
        },
        {
          action: "Операция (Б) — вставка `12` после `10` в массиве.",
          why: "Ячейка `[2]` занята числом `15`. Чтобы не затереть данные, сдвигаем `25` в `[5]`, `20` в `[4]`, `15` в `[3]` и только затем пишем `12` в `[2]`. В худшем случае (вставка в начало) сдвигаются все $n$ элементов — сложность $O(n)$."
        },
        {
          action: "Операция (Б) — вставка `12` после известного узла `p10` в списке.",
          why: "Создаём новый узел `pnew` (`value = 12`), записываем `pnew->next = p10->next;` (цепляем `12` к `15`) и `p10->next = pnew;` (переключаем `10` на `12`). Ни один другой узел в памяти не сдвигается — сложность $O(1)$."
        }
      ],
      traps: [
        {
          title: "Написать `NODE* next;` вместо `struct Node* next;` внутри `typedef`",
          detail:
            "Компилятор выдаст ошибку неизвестного типа `NODE`, потому что на момент разбора тела структуры строка `} NODE;` ещё не прочитана. Внутри всегда пишите `struct Node* next;`."
        },
        {
          title: "Забыть обнулить `NODE* head = NULL;` в `main`",
          detail:
            "Локальный указатель `NODE* head;` без инициализации содержит мусор. Любая проверка `while (p)` или `if (!p)` решит, что список не пуст, и пойдёт разыменовывать случайный адрес $\\implies$ мгновенный краш."
        },
        {
          title: "Перепутать порядок переклейки ссылок при вставке",
          detail:
            "Если сначала написать `p10->next = pnew;`, а потом `pnew->next = p10->next;`, то адрес узла `15` потеряется навсегда (утечка хвоста списка), а узел `pnew` зациклится сам на себя!"
        }
      ],
      selfCheck: {
        question:
          "Назовите две причины, почему в `typedef struct Node { int value; struct Node* next; } NODE;` нельзя написать ни `struct Node next;`, ни `NODE* next;`.",
        answer:
          "1) `struct Node next;` — рекурсивное вложение структуры по значению требует бесконечного размера памяти, что запрещено в Си; нужен указатель фиксированного размера. 2) `NODE* next;` не скомпилируется, потому что псевдоним `NODE` вступает в силу только после закрывающей `}`."
      }
    },
    {
      id: "c-10-c4",
      kind: "algorithm",
      title: "Рекурсивные печать и удаление односвязного списка (`print_list`, `delete_list`)",
      prereqs: [
        {
          text: "Рекурсия требует базового случая остановки (`p == NULL`) и шага к нему (`p->next`)",
          termId: "recursion"
        },
        {
          text: "Стек вызовов сохраняет локальный указатель `p` каждого уровня до возврата из вложенного вызова",
          termId: "call-stack"
        },
        {
          text: "После освобождения памяти висячий указатель нужно обязательно обнулять (`head = NULL`)",
          termId: "dangling-pointer"
        }
      ],
      intuition:
        "Односвязный список сам по себе рекурсивен: он либо пуст (`NULL`), либо состоит из первого узла `p` и точно такого же меньшего списка `p->next`. Поэтому `print_list` и `delete_list` укладываются в 4–5 строк, но с критически разным порядком действий. Печатать узел можно сразу на спуске (прямой ход), а вот освобождать узел `free(p)` **строго нельзя до рекурсивного вызова**: если сначала удалить текущий узел, мы потеряем хранящийся внутри него адрес `p->next` и либо устроим утечку всего хвоста, либо прочитаем освобождённую память (UB). Значит, в `delete_list` мы сначала доходим до самого конца, а удаляем узлы **с хвоста к голове** на обратном ходе рекурсии.",
      visual: {
        type: "html",
        caption: "Код `print_list` и `delete_list` (`node.c`) и правило обнуления головы `head = delete_list(head);`",
        content: `<pre style="margin:0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.55;"><code>void print_list(NODE* p)
{
    if (!p) return;            // база рекурсии: дошли до конца списка (NULL)
    printf("%d\\n", p-&gt;value);  // действие на ПРЯМОМ ходе: печатаем от головы к хвосту
    print_list(p-&gt;next);       // СТРОГО p-&gt;next, НЕ p + 1! (узлы не рядом в памяти)
}

NODE* delete_list(NODE* p)
{
    if (p)
    {
        delete_list(p-&gt;next);  // 1) сначала спускаемся до последнего узла
        free(p);               // 2) освобождаем на ОБРАТНОМ ходе (p-&gt;next уже не нужен)
    }
    return NULL;               // возвращаем NULL, чтобы обнулить head в main
}

// В main:
head = delete_list(head);      // без присваивания head остался бы висячим указателем!</code></pre>`
      },
      formal:
        "Рекурсивные операции над списком (`node.c`):\n" +
        "- **Печать (`print_list`):** базовый случай `if (!p) return;`, затем `printf` и хвостовой шаг `print_list(p->next)`. Если поменять `printf` и `print_list(p->next)` местами — список напечатается **задом наперёд** (от хвоста к голове).\n" +
        "- **Удаление (`delete_list`):** обратный порядок действий (`delete_list(p->next)` **до** `free(p)`). Возвращаемый тип `NODE*` и `return NULL;` позволяют в `main` одной строкой `head = delete_list(head);` очистить память и защитить `head` от превращения в висячий указатель.\n" +
        "- **Сложность:** время $\\Theta(n)$ (каждый узел посещается ровно 1 раз), память на стеке вызовов $\\Theta(n)$ (по одному фрейму на узел).",
      symbolLegend: [
        { symbol: "`if (!p)`", meaning: "проверка на пустой указатель (`p == NULL`, то есть `p == 0`)" },
        { symbol: "`p->next`", meaning: "переход к следующему узлу по сохранённому адресу (шаг списка)" },
        { symbol: "`p + 1`", meaning: "ОШИБКА для списка: сдвиг по соседним байтам, как в массиве (ведёт в чужую память)" },
        { symbol: "`head = delete_list(head)`", meaning: "идиома возврата `NULL` вместо передачи `NODE**`, чтобы обнулить `head` в `main`" }
      ],
      workedExample: {
        title: "Пошаговая трассировка стека вызовов `delete_list` на списке `3 -> 7 -> 10 -> NULL`",
        problem:
          "В куче лежат три узла: `3` (`0xB1`) $\\to$ `7` (`0xC2`) $\\to$ `10` (`0xB5`) $\\to$ `NULL`. В `main` вызывается `head = delete_list(head);`. Проследить точный порядок вызовов и освобождений `free()`.",
        answer:
          "Спуск: `del(0xB1)` $\\to$ `del(0xC2)` $\\to$ `del(0xB5)` $\\to$ `del(NULL)`. Обратный ход: `free(0xB5)` (узел `10`) $\\to$ `free(0xC2)` (узел `7`) $\\to$ `free(0xB1)` (узел `3`). Возврат в `main`: `head = NULL`."
      },
      steps: [
        {
          action: "Прямой ход: `delete_list(0xB1)` вызывает `delete_list(0xC2)`, тот вызывает `delete_list(0xB5)`, тот — `delete_list(NULL)`.",
          why: "Ни один `free()` ещё не выполнен: на стеке вызовов ждут 3 кадра со своими копиями адресов `0xB1`, `0xC2`, `0xB5`. Все поля `next` читались из живой памяти."
        },
        {
          action: "Базовый случай `delete_list(NULL)`: условие `if (p)` ложно $\\implies$ сразу возвращается `NULL` в кадр узла `10`.",
          why: "Список закончился, дальше идти некуда; начинается разворачивание стека вызовов (обратный ход)."
        },
        {
          action: "Кадр узла `10` (`0xB5`) выполняет `free(0xB5)` и возвращает `NULL` кадру узла `7` (`0xC2`).",
          why: "Хвост после `10` пуст, поле `p->next` больше не понадобится — узел `10` безопасно освобождается первым."
        },
        {
          action: "Кадр узла `7` (`0xC2`) выполняет `free(0xC2)`, затем кадр узла `3` (`0xB1`) выполняет `free(0xB1)` и возвращает `NULL` в `main`.",
          why: "Каждый узел удаляется только после того, как весь его хвост уже освобождён. В `main` присваивание `head = NULL;` закрывает висячий указатель."
        }
      ],
      traps: [
        {
          title: "Написать `free(p); delete_list(p->next);` в обратном порядке",
          detail:
            "После `free(p)` память узла возвращена системе; чтение `p->next` на следующей строке — это **use-after-free (UB)**. Память может быть уже перезаписана, и рекурсия улетит по мусорному адресу."
        },
        {
          title: "Переходить по списку через `p + 1` вместо `p->next`",
          detail:
            "Привычка из массивов! В списке узлы создаются отдельными вызовами `malloc` в разных местах кучи. `p + 1` сдвинет указатель на `sizeof(NODE)` байт в случайную чужую память."
        },
        {
          title: "Вызвать `delete_list(head);` без присваивания `head = ...`",
          detail:
            "Указатель `head` передаётся в `delete_list` **по значению** (копируется адрес). Внутри функции обнулить оригинальный `head` из `main` нельзя, поэтому без `head = delete_list(head);` переменная `head` останется висячим указателем на уже удалённый узел `3`."
        }
      ],
      selfCheck: {
        question:
          "Что изменится на экране, если в `print_list` поменять местами две строки: сначала вызвать `print_list(p->next);`, а потом `printf(\"%d\\n\", p->value);`?",
        answer:
          "Список напечатается в **обратном порядке** (от хвоста к голове): сначала рекурсия спустится до `NULL`, и только на обратном ходе начнёт печатать последний узел, затем предпоследний и так далее до `head`."
      }
    },
    {
      id: "c-10-c5",
      kind: "algorithm",
      title: "Вставка в упорядоченный список через двойной указатель `NODE** pp` (`add2list`)",
      prereqs: [
        {
          text: "Двойной указатель (`NODE**`) хранит адрес переменной-указателя и позволяет менять её изнутри функции",
          termId: "double-pointer"
        },
        {
          text: "Приоритет операторов: `->` сильнее унарного `*`, поэтому в `(*pp)->value` скобки обязательны",
          termId: "pointer"
        },
        {
          text: "Генератор `rand()` / `srand(time(0))` задаёт псевдослучайные числа из заданного отрезка",
          termId: "prng-seed"
        }
      ],
      intuition:
        "При вставке числа в отсортированный по возрастанию список возникает неприятная развилка: если число меньше первого элемента (или список пуст), нужно менять саму переменную `head` в `main`, а если число идёт в середину или хвост — нужно менять поле `next` предыдущего узла. Двойной указатель `NODE** pp` **стирает разницу между `head` и полем `next`**! Внутри `add2list` переменная `pp` всегда держит адрес **той самой ячейки-указателя**, которую нужно будет перезаписать: вначале это адрес `head` на стеке (`A1`), а на каждом шаге вправо `pp` переезжает на адрес поля `next` текущего узла (`B3`). Как только находим узел `>= val` (или `NULL`), две строки `pnew->next = *pp; *pp = pnew;` одинаково чисто вклеивают элемент и в пустой список, и в голову, и в середину, и в хвост.",
      visual: {
        type: "html",
        caption: "Схема памяти `NODE** pp` с доски (`A1 / B1 / B3 / B5`) при вставке `7` в список `3 -> 10` и полный код `add2list`",
        content: `<svg viewBox="0 0 540 264" width="540" height="264" role="img" aria-label="Схема памяти двойного указателя NODE** pp с доски A1, B1, B3, B5 при вставке 7 в 3 -> 10">
  <defs>
    <marker id="c10-c5-blue" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#60A5FA"/>
    </marker>
    <marker id="c10-c5-amber" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#F59E0B"/>
    </marker>
    <marker id="c10-c5-mint" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#34D399"/>
    </marker>
    <marker id="c10-c5-purple" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#A78BFA"/>
    </marker>
  </defs>

  <!-- Зона СТЕК -->
  <rect x="6" y="6" width="144" height="252" rx="10" fill="#161b26" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="78" y="25" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">СТЕК (main / add2list)</text>

  <!-- head (A1) -->
  <rect x="18" y="42" width="120" height="54" rx="7" fill="#1c2231" stroke="#60A5FA" stroke-width="1.4"/>
  <text x="78" y="59" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">head  [адр. A1]</text>
  <text x="78" y="76" fill="#E5E7EB" font-size="10.5" text-anchor="middle">хранит: B1</text>
  <text x="78" y="90" fill="#9CA3AF" font-size="9" text-anchor="middle">передали &amp;head = A1</text>

  <!-- pp (шаг 0 -> шаг 1) -->
  <rect x="18" y="138" width="120" height="72" rx="7" fill="#1c2231" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="78" y="156" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">NODE** pp</text>
  <text x="78" y="173" fill="#9CA3AF" font-size="9.5" text-anchor="middle">старт: pp = A1</text>
  <text x="78" y="190" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">шаг 1: pp = B3</text>
  <text x="78" y="204" fill="#9CA3AF" font-size="9" text-anchor="middle">(*pp == B5 → break)</text>

  <!-- Стрелка старт pp -> A1 (пунктир) -->
  <path d="M36 138 L36 100" fill="none" stroke="#475569" stroke-width="1.3" stroke-dasharray="3 3"/>
  <text x="24" y="122" fill="#7B8498" font-size="8.5" text-anchor="middle">t=0</text>

  <!-- Зона КУЧА -->
  <rect x="160" y="6" width="374" height="252" rx="10" fill="#161b26" stroke="#34D399" stroke-width="1.4"/>
  <text x="347" y="25" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">КУЧА (Heap): список 3 → 10, вставляем val = 7</text>

  <!-- Стрелка head -> B1 -->
  <line x1="138" y1="69" x2="178" y2="69" stroke="#60A5FA" stroke-width="1.6" marker-end="url(#c10-c5-blue)"/>

  <!-- Узел 3 [B1] с полем next [B3] -->
  <rect x="182" y="42" width="146" height="58" rx="7" fill="#0d111a" stroke="#60A5FA" stroke-width="1.4"/>
  <line x1="246" y1="42" x2="246" y2="100" stroke="#262e40" stroke-width="1.2"/>
  <text x="214" y="60" fill="#93C5FD" font-size="9.5" text-anchor="middle">адр. B1</text>
  <text x="214" y="78" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">3</text>
  <text x="214" y="93" fill="#9CA3AF" font-size="8.5" text-anchor="middle">value (&lt; 7)</text>

  <!-- Ячейка next [B3] подсвечена янтарным -->
  <rect x="248" y="44" width="78" height="54" rx="5" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="287" y="60" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">адр. B3</text>
  <text x="287" y="76" fill="#E5E7EB" font-size="10" font-weight="700" text-anchor="middle">B5 → pnew</text>
  <text x="287" y="92" fill="#FCD34D" font-size="8.5" text-anchor="middle">поле next</text>

  <!-- Старая связь B3 -> B5 (пунктир) -->
  <line x1="328" y1="69" x2="378" y2="69" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="353" y="62" fill="#9CA3AF" font-size="8.5" text-anchor="middle">было</text>

  <!-- Узел 10 [B5] -->
  <rect x="382" y="42" width="138" height="58" rx="7" fill="#0d111a" stroke="#60A5FA" stroke-width="1.4"/>
  <line x1="448" y1="42" x2="448" y2="100" stroke="#262e40" stroke-width="1.2"/>
  <text x="415" y="60" fill="#93C5FD" font-size="9.5" text-anchor="middle">адр. B5</text>
  <text x="415" y="78" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">10</text>
  <text x="415" y="93" fill="#FCA5A5" font-size="8.5" text-anchor="middle">10 &lt; 7 ложь</text>
  <text x="484" y="74" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">0 (NULL)</text>
  <text x="484" y="92" fill="#9CA3AF" font-size="8.5" text-anchor="middle">next</text>

  <!-- Стрелка pp -> ячейка B3! -->
  <path d="M138 186 Q216 186 276 102" fill="none" stroke="#F59E0B" stroke-width="2" marker-end="url(#c10-c5-amber)"/>
  <text x="206" y="138" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">pp = &amp;(*pp)-&gt;next</text>
  <text x="206" y="151" fill="#FCD34D" font-size="9" text-anchor="middle">держит адрес B3!</text>

  <!-- Новый узел pnew (7) -->
  <rect x="292" y="164" width="144" height="54" rx="7" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.6"/>
  <line x1="358" y1="164" x2="358" y2="218" stroke="#34D399" stroke-width="1.2"/>
  <text x="325" y="182" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">pnew</text>
  <text x="325" y="201" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">7</text>
  <text x="397" y="184" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">next = B5</text>
  <text x="397" y="202" fill="#9CA3AF" font-size="8.5" text-anchor="middle">(*pp до правки)</text>

  <!-- Две новые стрелки вклейки -->
  <!-- 1) pnew->next = *pp (к B5) -->
  <path d="M436 184 Q478 158 432 103" fill="none" stroke="#34D399" stroke-width="1.8" marker-end="url(#c10-c5-mint)"/>
  <text x="484" y="156" fill="#6EE7B7" font-size="9" font-weight="700" text-anchor="middle">1) pnew-&gt;next</text>
  <text x="484" y="168" fill="#6EE7B7" font-size="9" text-anchor="middle">= *pp (B5)</text>

  <!-- 2) *pp = pnew (из B3 в pnew) -->
  <path d="M306 98 L334 160" fill="none" stroke="#A78BFA" stroke-width="1.8" marker-end="url(#c10-c5-purple)"/>
  <text x="346" y="128" fill="#A78BFA" font-size="9" font-weight="700" text-anchor="middle">2) *pp = pnew</text>

  <text x="347" y="246" fill="#E5E7EB" font-size="9.5" text-anchor="middle">Итог: head (A1) → 3 (B1) → 7 (pnew) → 10 (B5) → 0</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>void add2list(NODE** pp, int val)
{
    while (*pp)                       // пока текущая ячейка-указатель не NULL
    {
        if ((*pp)-&gt;value &lt; val)       // скобки ОБЯЗАТЕЛЬНЫ: приоритет '-&gt;' выше '*'
            pp = &amp;(*pp)-&gt;next;        // переезжаем на адрес поля next текущего узла!
        else
            break;                    // нашли узел &gt;= val -&gt; вставляем прямо перед ним
    }
    NODE* pnew = (NODE*)malloc(sizeof(NODE));
    pnew-&gt;value = val;
    pnew-&gt;next = *pp;                 // 1) новый узел подхватывает хвост (*pp)
    *pp = pnew;                       // 2) ячейка (head или чей-то next) теперь указывает на pnew
}

// В main (20261211_list.cpp):
srand(time(0));
rand();                               // холостой вызов из-за особенности ГПСЧ в MSVC
for (int i = 0; i &lt; 10; ++i) {
    int v = rand() % 21 - 10;         // случайное целое из [-10, 10]
    add2list(&amp;head, v);               // передаём АДРЕС переменной head (&amp;head)
}</code></pre>`
      },
      formal:
        "Инвариант алгоритма `add2list(NODE** pp, int val)`:\n" +
        "- В любой момент работы цикла `pp` — это **адрес ячейки памяти, хранящей указатель на следующий узел** (на старте `pp == &head`, далее `pp == &(prev->next)`).\n" +
        "- Разыменование `*pp` — это **содержимое** этой ячейки (указатель `NODE*` на текущий проверяемый узел, либо `NULL` в конце).\n" +
        "- Выражение `pp = &(*pp)->next;` разбирается по приоритетам так: `(*pp)` (указатель на узел) $\\to$ `->next` (само поле `next` внутри узла) $\\to$ `&(...)` (адрес этого поля, тип `NODE**`). Скобки вокруг `(*pp)` обязательны, а вокруг `(*pp)->next` не нужны, так как `->` сильнее `&`.\n" +
        "- Единый блок `pnew->next = *pp; *pp = pnew;` без единого `if` обрабатывает все 4 случая: пустой список, вставка в голову (например, `-7` в `3 -> 10`), вставка в середину (`7`), вставка в хвост (`20`).\n" +
        "- **Сложность:** поиск позиции + вставка занимают $O(n)$ времени и $O(1)$ дополнительной памяти.",
      symbolLegend: [
        { symbol: "`NODE** pp`", meaning: "двойной указатель: адрес самой ячейки `head` (`A1`) или поля `next` (`B3`)" },
        { symbol: "`*pp`", meaning: "значение внутри этой ячейки — указатель `NODE*` на текущий узел (`B1`, затем `B5`)" },
        { symbol: "`(*pp)->value`", meaning: "поле `value` текущего узла (скобки обязательны из-за приоритета `->` > `*`)" },
        { symbol: "`&(*pp)->next`", meaning: "адрес поля `next` внутри текущего узла (тип `NODE**`, на доске это `B3`)" },
        { symbol: "`rand() % 21 - 10`", meaning: "остаток от `21` даёт $[0, 20]$, вычитание `10` сдвигает отрезок в $[-10, 10]$" }
      ],
      workedExample: {
        title: "Двойная трассировка: вставка `7` (середина) и вставка `-7` (новая голова) в список `3 -> 10`",
        problem:
          "Список в памяти: `head` (`A1`) $= B1$; узел `3` по адресу `B1` с полем `next` по адресу `B3` (значение `B5`); узел `10` по адресу `B5` с `next = 0`. Проследить `add2list(&head, 7)` и отдельно `add2list(&head, -7)`.",
        answer:
          "Для `val = 7`: `pp` переходит `A1 -> B3`, останавливается на `10`, вклеивает `7` в ячейку `B3` (`3 -> 7 -> 10`). Для `val = -7`: цикл рвётся сразу при `pp == A1`, `pnew->next = B1`, и в ячейку `A1` (`head`) записывается `pnew` (`-7 -> 3 -> 10`)."
      },
      steps: [
        {
          action: "Случай 1 (`val = 7`): вход в `add2list(&head, 7)` $\\implies$ `pp = A1`, `*pp = B1` (не `NULL`).",
          why: "Проверяем условие `(*pp)->value < 7`: узел по адресу `B1` хранит `3`, неравенство $3 < 7$ истинно. Выполняем `pp = &(*pp)->next;` $\\implies$ теперь `pp = B3` (адрес поля `next` тройки)."
        },
        {
          action: "Вторая итерация для `val = 7`: смотрим `*pp`, то есть содержимое ячейки `B3` — там лежит `B5` (узел `10`).",
          why: "Проверяем `(*pp)->value < 7`: узел `B5` хранит `10`, неравенство $10 < 7$ ложно $\\implies$ `break`. При этом переменная `pp` всё ещё держит адрес ячейки `B3`!"
        },
        {
          action: "Вклейка узла `7`: `pnew->value = 7; pnew->next = *pp; *pp = pnew;`.",
          why: "`*pp` сейчас равно `B5`, поэтому `pnew->next` получает `B5` (цепляем `7` к `10`). Затем `*pp = pnew` записывает адрес `pnew` прямо в ячейку `B3` (поле `next` тройки). Список стал `3 -> 7 -> 10`."
        },
        {
          action: "Случай 2 (`val = -7`): вход `pp = A1`, `*pp = B1` (узел `3`).",
          why: "Проверка `3 < -7` сразу ложна $\\implies$ `break` на первой же итерации, `pp` остался равен `A1` (адрес `head` в `main`). Строка `pnew->next = *pp` записывает `B1`, а `*pp = pnew` перезаписывает сам `head` в `main` адресом узла `-7`. Список стал `-7 -> 3 -> 10`."
        }
      ],
      traps: [
        {
          title: "Забытые скобки: `*pp->value` вместо `(*pp)->value`",
          detail:
            "Оператор `->` имеет более высокий приоритет, чем унарный `*`. Компилятор прочтёт `*pp->value` как `*(pp->value)` и выдаст ошибку компиляции: у двойного указателя `NODE**` нет поля `value`."
        },
        {
          title: "Перепутать `pnew->next = *pp;` и `*pp = pnew;` местами",
          detail:
            "Если сначала выполнить `*pp = pnew;`, мы затрём старый адрес хвоста (`B5`), а следующей строкой `pnew->next = *pp;` запишем в `pnew->next` адрес самого `pnew` — получим бесконечный цикл на одном узле и утечку всего хвоста!"
        },
        {
          title: "Почему в `main` после `srand(time(0))` стоит «холостой» `rand()`",
          detail:
            "В реализации стандартной библиотеки Visual Studio (MSVC) первый вызов `rand()` после `srand(time(0))` меняется очень медленно от секунды к секунде (линейно зависит от младших бит времени). Один холостой вызов `rand();` сбрасывает этот артефакт и перемешивает состояние генератора."
        }
      ],
      selfCheck: {
        question:
          "Что будет лежать в переменной `pp` после выхода из цикла `while (*pp)` при вызове `add2list(&head, 50)` для списка `3 -> 10 -> NULL`, и куда запишется адрес нового узла `50`?",
        answer:
          "Цикл пройдёт оба узла (`3 < 50` и `10 < 50`): `pp` перейдёт `A1` $\\to$ `B3` (поле `next` тройки) $\\to$ адрес поля `next` десятки (где лежит `NULL`). Цикл завершится, так как `*pp == NULL`. Строка `pnew->next = *pp` запишет `NULL`, а `*pp = pnew` впишет адрес `50` прямо в поле `next` десятки."
      }
    },
    {
      id: "c-10-c6",
      kind: "definition",
      title: "Бинарное дерево поиска (BST): узел, инвариант, `add_tree` и сложность",
      prereqs: [
        {
          text: "Бинарное дерево поиска упорядочивает ключи так, чтобы на каждом шаге отбрасывать целое поддерево",
          termId: "bst"
        },
        {
          text: "Рекурсивная функция возвращает обновлённый указатель `NODE*`, заменяя двойной указатель",
          termId: "recursion"
        }
      ],
      intuition:
        "В упорядоченном односвязном списке поиск места для нового числа всё равно занимает $O(n)$ — приходится идти шаг за шагом, как по прямой улице. **Бинарное дерево поиска (BST)** превращает прямую улицу в развилку на каждом перекрёстке: у каждого узла есть до двух потомков — `left` и `right`. Всё, что **строго меньше** значения узла, живёт в левом поддереве; всё, что **больше или равно** (включая дубликаты!), уходит в правое поддерево. На сбалансированном дереве каждое сравнение отсекает примерно половину оставшихся узлов, ускоряя поиск и вставку с $O(n)$ до $O(\\log n)$.",
      visual: {
        type: "html",
        caption: "Пример BST с доски (корень `5`, дубликат `5` уходит `5 -> 8 -> 5`) и функция `add_tree` (`btree.h`, `btree.c`)",
        content: `<svg viewBox="0 0 540 278" width="540" height="278" role="img" aria-label="Пример бинарного дерева поиска с доски с корнем 5 и дубликатом 5">
  <defs>
    <marker id="c10-c6-amber" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B"/>
    </marker>
  </defs>

  <rect x="6" y="6" width="528" height="266" rx="10" fill="#161b26" stroke="#262e40" stroke-width="1.2"/>
  <text x="270" y="25" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Пример BST с доски: left &lt; data, right &gt;= data (дубликат 5 уходит направо!)</text>

  <!-- Рёбра дерева -->
  <!-- 5 -> -3 и 5 -> 8 -->
  <line x1="270" y1="54" x2="155" y2="104" stroke="#475569" stroke-width="1.8"/>
  <line x1="270" y1="54" x2="385" y2="104" stroke="#F59E0B" stroke-width="2.2"/>
  <!-- -3 -> -9 и -3 -> 4 -->
  <line x1="155" y1="104" x2="80" y2="158" stroke="#475569" stroke-width="1.8"/>
  <line x1="155" y1="104" x2="215" y2="158" stroke="#475569" stroke-width="1.8"/>
  <!-- 4 -> 1 -> 2 -->
  <line x1="215" y1="158" x2="170" y2="206" stroke="#475569" stroke-width="1.8"/>
  <line x1="170" y1="206" x2="215" y2="246" stroke="#475569" stroke-width="1.8"/>
  <!-- 8 -> 5(dup) и 8 -> 10 -->
  <line x1="385" y1="104" x2="325" y2="158" stroke="#F59E0B" stroke-width="2.2"/>
  <line x1="385" y1="104" x2="465" y2="158" stroke="#475569" stroke-width="1.8"/>
  <!-- 5(dup) -> 7 -->
  <line x1="325" y1="158" x2="375" y2="206" stroke="#34D399" stroke-width="1.8"/>

  <!-- Подписи маршрута дубликата 5 -->
  <text x="348" y="72" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">5 &gt;= 5 (право)</text>
  <text x="330" y="127" fill="#FCD34D" font-size="9.5" font-weight="700" text-anchor="middle">5 &lt; 8 (лево)</text>

  <!-- Узлы -->
  <!-- Корень 5 -->
  <circle cx="270" cy="54" r="18" fill="#1c2231" stroke="#60A5FA" stroke-width="2"/>
  <text x="270" y="59" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">5</text>

  <!-- Уровень 1: -3 и 8 -->
  <circle cx="155" cy="104" r="18" fill="#1c2231" stroke="#60A5FA" stroke-width="1.8"/>
  <text x="155" y="109" fill="#E5E7EB" font-size="12.5" font-weight="700" text-anchor="middle">-3</text>

  <circle cx="385" cy="104" r="18" fill="#1c2231" stroke="#F59E0B" stroke-width="2"/>
  <text x="385" y="109" fill="#FCD34D" font-size="13" font-weight="700" text-anchor="middle">8</text>

  <!-- Уровень 2: -9, 4, 5(дубл), 10 -->
  <circle cx="80" cy="158" r="17" fill="#0d111a" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="80" y="163" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">-9</text>

  <circle cx="215" cy="158" r="17" fill="#0d111a" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="215" y="163" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">4</text>

  <circle cx="325" cy="158" r="18" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="2.2"/>
  <text x="325" y="163" fill="#FCD34D" font-size="13" font-weight="700" text-anchor="middle">5</text>
  <text x="278" y="162" fill="#FCD34D" font-size="9" font-weight="700" text-anchor="middle">дубликат</text>

  <circle cx="465" cy="158" r="17" fill="#0d111a" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="465" y="163" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">10</text>

  <!-- Уровень 3: 1 и 7 -->
  <circle cx="170" cy="206" r="16" fill="#0d111a" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="170" y="211" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">1</text>

  <circle cx="375" cy="206" r="16" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.8"/>
  <text x="375" y="211" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">7</text>

  <!-- Уровень 4: 2 -->
  <circle cx="215" cy="246" r="16" fill="#0d111a" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="215" y="251" fill="#E5E7EB" font-size="12" font-weight="700" text-anchor="middle">2</text>

  <!-- Пояснение справа внизу -->
  <rect x="334" y="232" width="188" height="30" rx="6" fill="#0d111a" stroke="#262e40"/>
  <text x="428" y="251" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">sym_tree: -9 -3 1 2 4 5 5 7 8 10</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>// btree.h
typedef struct Node {
    int data;
    struct Node* left;   // строго меньше: val &lt; root-&gt;data
    struct Node* right;  // больше или равно: val &gt;= root-&gt;data (дубликаты сюда!)
} NODE;

// btree.c — возвращает новый корень поддерева (вместо NODE**)
NODE* add_tree(NODE* root, int val)
{
    if (!root)
    {
        root = (NODE*)malloc(sizeof(NODE));
        root-&gt;data = val;
        root-&gt;left = NULL;
        root-&gt;right = NULL;
    }
    else if (val &lt; root-&gt;data)
        root-&gt;left = add_tree(root-&gt;left, val);
    else
        root-&gt;right = add_tree(root-&gt;right, val);
    return root;
}
// Вызов в main: root = add_tree(root, val);</code></pre>`
      },
      formal:
        "**Инвариант бинарного дерева поиска (BST)** для каждого узла $u$:\n" +
        "- Все ключи в левом поддереве строго меньше ключа узла: $\\forall x \\in \\text{left}(u):\\ x < u.\\text{data}$.\n" +
        "- Все ключи в правом поддереве больше или равны ключу узла: $\\forall y \\in \\text{right}(u):\\ y \\ge u.\\text{data}$.\n\n" +
        "**Сложность поиска и вставки `add_tree`:** $O(h)$, где $h$ — высота дерева:\n" +
        "- На случайных данных дерево почти сбалансировано: $h = O(\\log n) \\implies$ операции за $O(\\log n)$.\n" +
        "- В худшем случае (например, подали уже отсортированную последовательность $1, 2, 3, \\dots, n$) каждый элемент уходит строго направо, дерево **вырождается в односвязный список** высоты $h = n \\implies$ время деградирует до $O(n)$.",
      symbolLegend: [
        { symbol: "`NODE* root`", meaning: "указатель на корень дерева (или текущего поддерева); у пустого дерева `root == NULL`" },
        { symbol: "`left` / `right`", meaning: "указатели на левого (`< data`) и правого (`>= data`) потомков узла" },
        { symbol: "$h$", meaning: "высота дерева (длина самого длинного пути от корня до листа)" },
        { symbol: "`root = add_tree(root, val)`", meaning: "паттерн возврата нового корня: заменяет двойной указатель `NODE**`" }
      ],
      workedExample: {
        title: "Маршрут вставки дубликата `5` и числа `7` в дерево с доски",
        problem:
          "В дереве уже вставлены узлы `5, -3, 8, -9, 4, 10, 1, 2`. Проследить вызов `root = add_tree(root, 5);` (вторая пятёрка) и затем `root = add_tree(root, 7);`.",
        answer:
          "Вторая `5` идёт `5 (право) -> 8 (лево) -> NULL` и становится левым потомком `8`. Число `7` идёт `5 (право) -> 8 (лево) -> 5 (право) -> NULL` и становится правым потомком второй пятёрки."
      },
      steps: [
        {
          action: "Вызываем `add_tree(root, 5)` в корне `5`.",
          why: "Проверяем `val < root->data`: неравенство $5 < 5$ **ложно** $\\implies$ попадаем в ветку `else` и спускаемся вправо: `root->right = add_tree(root->right, 5);` к узлу `8`."
        },
        {
          action: "В узле `8` проверяем $5 < 8$.",
          why: "Неравенство $5 < 8$ истинно $\\implies$ спускаемся влево: `8->left = add_tree(NULL, 5);`."
        },
        {
          action: "Достигнут базовый случай `root == NULL`.",
          why: "`malloc` создаёт новый узел `{ data: 5, left: NULL, right: NULL }` и возвращает его адрес вверх, где он присваивается в `8->left`. Далее рекурсия на обратном ходе возвращает неизменные адреса `8` и корневой `5`."
        },
        {
          action: "Вызываем `add_tree(root, 7)` для обновлённого дерева.",
          why: "В корне `5`: $7 < 5$ ложно $\\to$ идём вправо к `8`. В узле `8`: $7 < 8$ истинно $\\to$ идём влево ко второй `5`. Во второй `5`: $7 < 5$ ложно $\\to$ идём вправо к `NULL` и прикрепляем `7` как `right` второй пятёрки."
        }
      ],
      traps: [
        {
          title: "Забыть присвоить результат: `add_tree(root, val);` вместо `root = add_tree(root, val);`",
          detail:
            "В пустом дереве (`root == NULL`) функция `add_tree` выделит корень через `malloc` и вернёт его адрес. Если результат не сохранить в `root`, корень сразу утечёт в память, а `root` в `main` так и останется `NULL`!"
        },
        {
          title: "Не инициализировать `root->left = NULL; root->right = NULL;` после `malloc`",
          detail:
            "`malloc` (в отличие от `calloc`) оставляет в выделенной памяти случайный мусор. Если не обнулить `left` и `right`, любой обход дерева посчитает мусор адресом потомка и мгновенно уронит программу."
        },
        {
          title: "Рассогласование имён `add2tree` и `add_tree` между `.h` и `.c`",
          detail:
            "На лекции на проекторе функция сначала называлась `add2tree`, а потом `add_tree`. Следите за полным совпадением имени в `btree.h`, `btree.c` и `main`, иначе компоновщик выдаст `unresolved external symbol`."
        }
      ],
      selfCheck: {
        question:
          "Что произойдёт с высотой и скоростью поиска в BST, если вставить в пустое дерево числа `1, 2, 3, 4, 5, 6, 7` строго по возрастанию?",
        answer:
          "Каждое следующее число больше предыдущего и пойдёт строго в правого потомка (`1 -> 2 -> 3 -> ... -> 7`). Дерево выродится в односвязный список высоты $h = 7$, и время поиска деградирует с $O(\\log n)$ до $O(n)$."
      }
    },
    {
      id: "c-10-c7",
      kind: "algorithm",
      title: "Обходы BST (`sym_tree`, `del_tree`), поворот `print_tree_as_tree` и акценты экзамена",
      prereqs: [
        {
          text: "Обходы дерева задают порядок посещения корня и поддеревьев: In-order (Л-К-П), Post-order (Л-П-К), обратный симметричный (П-К-Л)",
          termId: "tree-traversals"
        },
        {
          text: "Инвариант BST: все ключи слева `< data`, справа `>= data`",
          termId: "bst"
        }
      ],
      intuition:
        "У бинарного дерева три главных обхода, и каждый решает свою конкретную задачу. **Симметричный обход (`sym_tree`: Лево $\\to$ Корень $\\to$ Право)** всегда печатает BST в отсортированном по неубыванию порядке — потому что всё меньшее печатается до корня, а всё большее или равное после. **Обратный обход (`del_tree`: Лево $\\to$ Право $\\to$ `free`)** — единственный безопасный способ удалить всё дерево целиком: сначала освобождаются оба поддерева, и лишь потом сам корень. А чтобы напечатать дерево в консоли красиво без сложной графики (`print_tree_as_tree`), преподаватель дал изящный трюк: **повернуть дерево на $90^\\circ$ против часовой стрелки** — тогда правая ветвь оказывается сверху, корень слева, левая ветвь снизу, а значит нужен обратный симметричный обход **Право $\\to$ Корень $\\to$ Лево** с отступом, пропорциональным глубине `level`.",
      visual: {
        type: "html",
        caption: "Поворот BST с доски на $90^\\circ$ против часовой стрелки (`print_tree_as_tree`: `Право -> Корень -> Лево`, где `7` строго над второй `5`) + код `sym_tree` и `del_tree`",
        content: `<svg viewBox="0 0 540 286" width="540" height="286" role="img" aria-label="Поворот бинарного дерева на 90 градусов против часовой стрелки в print_tree_as_tree">
  <defs>
    <marker id="c10-c7-mint" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
      <path d="M0,0 L7,3 L0,6 Z" fill="#34D399"/>
    </marker>
  </defs>

  <!-- Левая панель: правило обхода -->
  <rect x="6" y="6" width="206" height="274" rx="10" fill="#161b26" stroke="#A78BFA" stroke-width="1.4"/>
  <text x="109" y="26" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">Идея print_tree_as_tree</text>
  <text x="109" y="42" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Поворот на 90° против часовой</text>

  <rect x="18" y="54" width="182" height="58" rx="7" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="109" y="72" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">1. Сначала ПРАВО (верх)</text>
  <text x="109" y="88" fill="#E5E7EB" font-size="10" text-anchor="middle">2. Затем КОРЕНЬ (отступ)</text>
  <text x="109" y="103" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">3. Потом ЛЕВО (низ)</text>

  <rect x="18" y="124" width="182" height="66" rx="7" fill="#0d111a" stroke="#262e40"/>
  <text x="109" y="142" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Отступ по глубине level:</text>
  <text x="109" y="159" fill="#E5E7EB" font-size="9.5" text-anchor="middle">level 0: корень (5)</text>
  <text x="109" y="173" fill="#E5E7EB" font-size="9.5" text-anchor="middle">level 1: 4 пробела (-3, 8)</text>
  <text x="109" y="185" fill="#9CA3AF" font-size="9" text-anchor="middle">level k: 4*k пробелов</text>

  <rect x="18" y="202" width="182" height="66" rx="7" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="109" y="220" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">Проверка порядка!</text>
  <text x="109" y="236" fill="#E5E7EB" font-size="9.5" text-anchor="middle">Правый потомок 7 у 5</text>
  <text x="109" y="250" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">идёт СТРОГО НАД 5</text>
  <text x="109" y="263" fill="#9CA3AF" font-size="8.5" text-anchor="middle">(снизу вверх = sym_tree)</text>

  <!-- Правая панель: консольный вывод повёрнутого дерева -->
  <rect x="224" y="6" width="310" height="274" rx="10" fill="#0d111a" stroke="#34D399" stroke-width="1.4"/>
  <text x="379" y="25" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Консоль: П → К → Л (сверху вниз)</text>

  <!-- Вертикальные направляющие уровней -->
  <line x1="256" y1="36" x2="256" y2="262" stroke="#1e2636" stroke-width="1"/>
  <line x1="304" y1="36" x2="304" y2="262" stroke="#1e2636" stroke-width="1"/>
  <line x1="352" y1="36" x2="352" y2="262" stroke="#1e2636" stroke-width="1"/>
  <line x1="400" y1="36" x2="400" y2="262" stroke="#1e2636" stroke-width="1"/>
  <line x1="448" y1="36" x2="448" y2="262" stroke="#1e2636" stroke-width="1"/>

  <text x="256" y="42" fill="#7B8498" font-size="8.5" text-anchor="middle">L0</text>
  <text x="304" y="42" fill="#7B8498" font-size="8.5" text-anchor="middle">L1</text>
  <text x="352" y="42" fill="#7B8498" font-size="8.5" text-anchor="middle">L2</text>
  <text x="400" y="42" fill="#7B8498" font-size="8.5" text-anchor="middle">L3</text>
  <text x="448" y="42" fill="#7B8498" font-size="8.5" text-anchor="middle">L4</text>

  <!-- Строки вывода (10 узлов, шаг 21px, y = 60..249) -->
  <!-- 1: 10 (L2) -->
  <rect x="336" y="49" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="352" y="62" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">10</text>
  <text x="492" y="62" fill="#7B8498" font-size="8.5" text-anchor="middle">право от 8</text>

  <!-- 2: 8 (L1) -->
  <rect x="288" y="70" width="32" height="19" rx="4" fill="#1c2231" stroke="#F59E0B"/>
  <text x="304" y="83" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">8</text>
  <text x="492" y="83" fill="#7B8498" font-size="8.5" text-anchor="middle">право от 5</text>

  <!-- 3: 7 (L3) — СТРОГО НАД второй 5! -->
  <rect x="384" y="91" width="32" height="19" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.5"/>
  <text x="400" y="104" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">7</text>
  <text x="492" y="104" fill="#6EE7B7" font-size="8.5" font-weight="700" text-anchor="middle">право от 5 (НАД!)</text>

  <!-- 4: 5 (дубликат, L2) -->
  <rect x="336" y="112" width="32" height="19" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.5"/>
  <text x="352" y="125" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <text x="492" y="125" fill="#FCD34D" font-size="8.5" text-anchor="middle">лево от 8 (дубл.)</text>

  <!-- 5: 5 (корень, L0) -->
  <rect x="240" y="133" width="32" height="19" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.6"/>
  <text x="256" y="146" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <text x="492" y="146" fill="#93C5FD" font-size="8.5" font-weight="700" text-anchor="middle">КОРЕНЬ (root)</text>

  <!-- 6: 4 (L2) -->
  <rect x="336" y="154" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="352" y="167" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <text x="492" y="167" fill="#7B8498" font-size="8.5" text-anchor="middle">право от -3</text>

  <!-- 7: 2 (L4) — строго над 1 -->
  <rect x="432" y="175" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="448" y="188" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <text x="492" y="188" fill="#7B8498" font-size="8.5" text-anchor="middle">право от 1</text>

  <!-- 8: 1 (L3) -->
  <rect x="384" y="196" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="400" y="209" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <text x="492" y="209" fill="#7B8498" font-size="8.5" text-anchor="middle">лево от 4</text>

  <!-- 9: -3 (L1) -->
  <rect x="288" y="217" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="304" y="230" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">-3</text>
  <text x="492" y="230" fill="#7B8498" font-size="8.5" text-anchor="middle">лево от 5</text>

  <!-- 10: -9 (L2) -->
  <rect x="336" y="238" width="32" height="19" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="352" y="251" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">-9</text>
  <text x="492" y="251" fill="#7B8498" font-size="8.5" text-anchor="middle">лево от -3</text>

  <text x="379" y="274" fill="#9CA3AF" font-size="9" text-anchor="middle">Сверху вниз: 10, 8, 7, 5, 5, 4, 2, 1, -3, -9 (ровно обратный sym_tree)</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>// Симметричный обход (In-order: Лево -&gt; Корень -&gt; Право) — печать по неубыванию
void sym_tree(NODE* root)
{
    if (root)
    {
        sym_tree(root-&gt;left);
        printf("%5d", root-&gt;data);
        sym_tree(root-&gt;right);
    }
}

// Обратный обход (Post-order: Лево -&gt; Право -&gt; free) — безопасное удаление всего дерева
NODE* del_tree(NODE* root)
{
    if (root)
    {
        root-&gt;left = del_tree(root-&gt;left);
        root-&gt;right = del_tree(root-&gt;right);
        free(root);
    }
    return 0;                          // в main: root = del_tree(root);
}

// Объявлено в btree.h на продолжение / ДЗ:
// NODE* del_in_tree(NODE* root, int val);    // удаление одного конкретного узла
// void  print_tree_as_tree(NODE* root);      // печать с поворотом на 90° (П -&gt; К -&gt; Л, level)</code></pre>`
      },
      formal:
        "Сводка операций и сложностей для BST (`btree.c`):\n" +
        "- **`sym_tree(NODE* root)` (In-order: Л $\\to$ К $\\to$ П):** печатает элементы по неубыванию. Время $\\Theta(n)$, стек рекурсии $O(h)$.\n" +
        "- **`del_tree(NODE* root)` (Post-order: Л $\\to$ П $\\to$ `free`):** освобождает все узлы снизу вверх и возвращает `0` (`NULL`), чтобы в `main` написать `root = del_tree(root);`. Время $\\Theta(n)$, стек рекурсии $O(h)$.\n" +
        "- **`print_tree_as_tree(NODE* root)` (обратный симметричный: П $\\to$ К $\\to$ Л):** рекурсивный помощник с параметром глубины `level`: сначала спуск в `root->right` (`level + 1`), затем отступ `level` шагов и печать `root->data`, затем спуск в `root->left` (`level + 1`).\n" +
        "- **Задел на ДЗ (объявлено в `btree.h`):** `del_in_tree(NODE* root, int val)` (удаление конкретного узла с сохранением инварианта BST) и реализация `print_tree_as_tree(NODE* root)`.\n\n" +
        "**Экзаменационные акценты преподавателя:**\n" +
        "1. Главные вопросы на устном экзамене — **«А что будет, если...?»** и **«Почему?»**: нельзя угадывать «да/нет», нужно проговаривать механизм в стеке и куче.\n" +
        "2. Критерий настоящего понимания — **уметь объяснить односвязный список 5-летнему ребёнку** (например: «вагончики-сундучки разбросаны по комнате, и в каждом, кроме числа, лежит записка, где искать следующий сундучок; а в последнем лежит пустая записка `NULL` — значит, игра закончилась»).",
      symbolLegend: [
        { symbol: "`sym_tree`", meaning: "симметричный обход (In-order: Лево $\\to$ Корень $\\to$ Право), даёт отсортированный вывод" },
        { symbol: "`del_tree`", meaning: "обратный обход (Post-order: Лево $\\to$ Право $\\to$ `free`), возвращает `0` для обнуления `root`" },
        { symbol: "`level`", meaning: "глубина текущего узла (у корня `0`), задающая ширину отступа в `print_tree_as_tree`" },
        { symbol: "$\\Theta(n)$ / $O(h)$", meaning: "время полного обхода всегда $\\Theta(n)$, а глубина стека рекурсии равна высоте дерева $h$" }
      ],
      workedExample: {
        title: "Проверка `sym_tree` и `print_tree_as_tree` на полном дереве с доски",
        problem:
          "Для дерева с корнем `5` (лево: `-3` с `-9` и `4 -> 1 -> 2`; право: `8` с `5 -> 7` и `10`) выписать: (1) вывод `sym_tree(root)` и (2) первые 5 строк вывода `print_tree_as_tree(root)` сверху вниз.",
        answer:
          "(1) `sym_tree`: `-9 -3 1 2 4 5 5 7 8 10`. (2) `print_tree_as_tree` сверху вниз: `10` (L2), `8` (L1), `7` (L3 — строго над `5`!), `5` (L2), `5` (L0 — корень)."
      },
      steps: [
        {
          action: "Обходим левое поддерево корня `5` в `sym_tree` (корень поддерева `-3`).",
          why: "Сначала левый потомок `-3` $\\implies$ печатается `-9`. Затем сам `-3`. Затем правое поддерево `4`: сначала его левый потомок `1` (левого у `1` нет $\\implies$ печатаем `1`, затем правого `2`), потом сам `4`. Итого левая ветвь даёт: `-9 -3 1 2 4`."
        },
        {
          action: "Печатаем корень `5` и обходим правое поддерево (корень `8`).",
          why: "После левой ветви печатается корневая `5`. В поддереве `8` сначала идём налево к второй `5` (левого нет $\\implies$ печатаем `5`, затем правого `7`), затем сам `8`, затем правый `10`. Полный вывод: `-9 -3 1 2 4 5 5 7 8 10`."
        },
        {
          action: "Строим первые 5 строк `print_tree_as_tree` по правилу `Право -> Корень -> Лево`.",
          why: "От корня `5` (`L0`) идём сначала вправо к `8` (`L1`), от `8` — вправо к `10` (`L2`) $\\implies$ строка 1: `10`. Возврат к `8` $\\implies$ строка 2: `8`. Идём в левого потомка `8` — вторую `5` (`L2`), и у неё **сначала в правого потомка `7` (`L3`)** $\\implies$ строка 3: `7` (строго над второй `5`!). Возврат к второй `5` $\\implies$ строка 4: `5`. Возврат к корню $\\implies$ строка 5: `5` (`L0`)."
        },
        {
          action: "Проверяем порядок удаления в `del_tree(root)`.",
          why: "Первыми вызовут `free()` листья (`-9`, `2`, `7`, `10`), затем их родители (`1`, `4`, `-3`, вторая `5`, `8`), и самым последним освободится корень `5`, после чего `del_tree` вернёт `0` в `root`."
        }
      ],
      traps: [
        {
          title: "Удалять корень ДО потомков в `del_tree` (Pre-order вместо Post-order)",
          detail:
            "Если поставить `free(root);` перед `del_tree(root->left)` и `del_tree(root->right)`, мы сразу освободим структуру с указателями `left` и `right` — обращение к ним на следующих строках даст **use-after-free (UB)**."
        },
        {
          title: "Поставить правого потомка `7` ПОД второй `5` при ручном рисовании поворота",
          detail:
            "При повороте на $90^\\circ$ **против часовой стрелки** правые ветви всегда поднимаются вверх, а левые опускаются вниз. Поэтому у любого узла его правый потомок (здесь `7` у второй `5`, и `2` у `1`) печатается строго **выше** родителя."
        },
        {
          title: "Путать ответ «да/нет» с объяснением механизма на экзамене",
          detail:
            "На вопрос «А что будет, если в `del_tree` не вернуть `0` и не написать `root = del_tree(root)`?» ответ «будет ошибка» недостаточен. Полный ответ: «указатель `root` в `main` передавался по значению, значит он сохранит адрес уже освобождённого корня и станет висячим указателем — повторный `sym_tree` или `del_tree` приведёт к UB / Double Free»."
        }
      ],
      selfCheck: {
        question:
          "Назовите три обхода дерева из лекции (в каком порядке посещаются Л, К, П) и какую задачу решает каждый из них.",
        answer:
          "1) **Симметричный (`sym_tree`: Л $\\to$ К $\\to$ П)** — печатает ключи BST по неубыванию. 2) **Обратный (`del_tree`: Л $\\to$ П $\\to$ К)** — безопасно освобождает память всего дерева снизу вверх. 3) **Обратный симметричный (`print_tree_as_tree`: П $\\to$ К $\\to$ Л)** — печатает дерево, повёрнутым на $90^\\circ$ против часовой стрелки."
      }
    }
  ]
});
