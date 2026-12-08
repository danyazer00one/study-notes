/**
 * Язык Си — Домашки: чистая рекурсия (ДЗ Антонов) и проект dz_circle_array.
 * Категория: homework (отображается в группе «Домашки (ДЗ)»).
 */
window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "c-hw-01",
  subjectId: "c_lang",
  category: "homework",
  title: "Домашки по Си: чистая рекурсия (Антонов) и проект `dz_circle_array`",
  summary:
    "Полный пошаговый разбор двух домашних заданий по Си: арифметика через чистую рекурсию (`summa`, `umnozh`, `stepen` без циклов) и расширение многофайлового проекта `dz_circle_array` (удаление со сдвигом влево, подсчёт уникальных концентрических/вложенных пар и попарно пересекающихся троек окружностей).",
  tags: [
    "домашка",
    "рекурсия",
    "summa",
    "umnozh",
    "stepen",
    "dz_circle_array",
    "сдвиг массива",
    "пересечение окружностей",
    "тройки"
  ],
  sources: [
    "CC уник/исходники/ДЗ_Антонов_26КНТ-6.txt",
    "CC уник/dz_circle_array/point.h",
    "CC уник/dz_circle_array/point.c",
    "CC уник/dz_circle_array/circle.h",
    "CC уник/dz_circle_array/circle.c",
    "CC уник/dz_circle_array/circle_array.h",
    "CC уник/dz_circle_array/circle_array.c",
    "CC уник/dz_circle_array/main.c"
  ],
  cards: [
    {
      id: "c-hw01-p1",
      kind: "task",
      title: "Чистая рекурсия: `summa(a, b)`, `umnozh(a, b)` и `stepen(a, b)` без циклов",
      difficulty: "базовая",
      source: "CC уник/исходники/ДЗ_Антонов_26КНТ-6.txt",
      condition:
        "Реализовать на языке Си три целочисленные функции **без циклов** (`for`/`while`) и без прямого сложения `a + b` / умножения `a * b`:\n" +
        "1. `int summa(int a, int b)` — сложение только через изменение аргументов на `1` и рекурсивный вызов (обязательно обработать `b > 0`, `b == 0` и `b < 0`).\n" +
        "2. `int umnozh(int a, int b)` — умножение через функцию `summa` и рекурсию (включая `b < 0`).\n" +
        "3. `int stepen(int a, int b)` — возведение в целую степень через `umnozh` и рекурсию (`b == 0` $\\to 1$, `b > 0`, `b < 0` $\\to 0$ в целочисленной арифметике).\n" +
        "Разобрать пошаговую трассировку вызовов для `summa(3, -2)` и `umnozh(3, -2)`.",
      visual: {
        type: "html",
        caption: "Цепочка рекурсивных вызовов `summa(3, -2)` и `umnozh(3, -2)` и код из файла `ДЗ_Антонов_26КНТ-6.txt`",
        content: `<svg viewBox="0 0 540 165" width="540" height="165" role="img" aria-label="Трассировка рекурсии summa(3, -2) и umnozh(3, -2)">
  <rect x="10" y="10" width="248" height="145" rx="9" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="134" y="29" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">Трассировка summa(3, -2)</text>
  <rect x="28" y="40" width="212" height="24" rx="5" fill="#1c2231" stroke="#262e40"/>
  <text x="134" y="56" fill="#E5E7EB" font-size="11" text-anchor="middle">summa(3, -2)  →  b &lt; 0</text>
  <text x="134" y="74" fill="#60A5FA" font-size="10.5" text-anchor="middle">↓ a-1, b+1</text>
  <rect x="28" y="80" width="212" height="24" rx="5" fill="#1c2231" stroke="#262e40"/>
  <text x="134" y="96" fill="#E5E7EB" font-size="11" text-anchor="middle">summa(2, -1)  →  b &lt; 0</text>
  <text x="134" y="114" fill="#60A5FA" font-size="10.5" text-anchor="middle">↓ a-1, b+1</text>
  <rect x="28" y="120" width="212" height="24" rx="5" fill="#0d111a" stroke="#34D399"/>
  <text x="134" y="136" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">summa(1, 0) → база: return 1</text>

  <rect x="272" y="10" width="258" height="145" rx="9" fill="#161b26" stroke="#A78BFA" stroke-width="1.5"/>
  <text x="401" y="29" fill="#C4B5FD" font-size="11.5" font-weight="700" text-anchor="middle">Трассировка umnozh(3, -2)</text>
  <rect x="286" y="40" width="230" height="24" rx="5" fill="#1c2231" stroke="#262e40"/>
  <text x="401" y="56" fill="#E5E7EB" font-size="10.5" text-anchor="middle">summa(-3, umnozh(3, -1))  = -6</text>
  <text x="401" y="74" fill="#A78BFA" font-size="10.5" text-anchor="middle">↓ спуск | ↑ возврат -3</text>
  <rect x="286" y="80" width="230" height="24" rx="5" fill="#1c2231" stroke="#262e40"/>
  <text x="401" y="96" fill="#E5E7EB" font-size="10.5" text-anchor="middle">summa(-3, umnozh(3, 0))   = -3</text>
  <text x="401" y="114" fill="#A78BFA" font-size="10.5" text-anchor="middle">↓ спуск | ↑ возврат 0</text>
  <rect x="286" y="120" width="230" height="24" rx="5" fill="#0d111a" stroke="#34D399"/>
  <text x="401" y="136" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">umnozh(3, 0) → база: return 0</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>// 1. сложение
int summa(int a, int b) {
    if (b == 0) {
        return a;
    }
    if (b &gt; 0) {
        return summa(a + 1, b - 1);
    }
    return summa(a - 1, b + 1);
}

// 2. умножение
int umnozh(int a, int b) {
    if (b == 0) {
        return 0;
    }
    if (b &gt; 0) {
        return summa(a, umnozh(a, b - 1));
    }
    return summa(-a, umnozh(a, b + 1));
}

// 3. степень
int stepen(int a, int b) {
    if (b == 0) {
        return 1;
    }
    if (b &gt; 0) {
        return umnozh(a, stepen(a, b - 1));
    }
    return 0;
}</code></pre>`
      },
      hint1:
        "В каждой рекурсивной функции сначала выпиши **базу рекурсии** (`b == 0`), а затем строй шаг так, чтобы $|b|$ на каждом вызове строго уменьшался на `1` к нулю: при `b > 0` передавай `b - 1`, при `b < 0` передавай `b + 1`.",
      hint2:
        "В `umnozh(a, b)` при отрицательном `b` нужно прибавлять `-a`, потому что $a \\cdot (-k) = \\underbrace{(-a) + (-a) + \\dots + (-a)}_{k \\text{ раз}}$. В `stepen(a, b)` база `b == 0` возвращает `1`, потому что $a^0 = 1$ (нейтральный элемент умножения).",
      steps: [
        {
          action: "Разбираем `summa(int a, int b)` по трём веткам: `b == 0`, `b > 0`, `b < 0`.",
          why: "База: если `b == 0`, прибавлять больше нечего, возвращаем `a`. Если `b > 0`, перекладываем единицу из `b` в `a`: `summa(a + 1, b - 1)` сохраняет сумму $(a + 1) + (b - 1) = a + b$ и приближает `b` к нулю. Если `b < 0`, вычитаем единицу из `a` и увеличиваем `b` на `1`: `summa(a - 1, b + 1)` сохраняет $(a - 1) + (b + 1) = a + b$ и тоже ведёт `b` к нулю."
        },
        {
          action: "Пошаговая трассировка `summa(3, -2)`.",
          why: "1) Вызов `summa(3, -2)`: `b = -2 < 0` $\\implies$ вызывает `summa(3 - 1, -2 + 1) = summa(2, -1)`.\n2) Вызов `summa(2, -1)`: `b = -1 < 0` $\\implies$ вызывает `summa(2 - 1, -1 + 1) = summa(1, 0)`.\n3) Вызов `summa(1, 0)`: `b == 0` (база) $\\implies$ возвращает `1` наверх по всей цепочке. Проверка: $3 + (-2) = 1$."
        },
        {
          action: "Разбираем `umnozh(int a, int b)` через повторное сложение `summa`.",
          why: "База: при `b == 0` произведение $a \\cdot 0 = 0$. При `b > 0` раскладываем $a \\cdot b = a + a \\cdot (b - 1)$ $\\implies$ `summa(a, umnozh(a, b - 1))`. При `b < 0` раскладываем $a \\cdot b = (-a) + a \\cdot (b + 1)$ $\\implies$ `summa(-a, umnozh(a, b + 1))`."
        },
        {
          action: "Пошаговая трассировка `umnozh(3, -2)` (спуск и обратный ход стека).",
          why: "1) Спуск: `umnozh(3, -2)` ждёт `summa(-3, umnozh(3, -1))`.\n2) Спуск: `umnozh(3, -1)` ждёт `summa(-3, umnozh(3, 0))`.\n3) База: `umnozh(3, 0)` возвращает `0`.\n4) Обратный ход: `summa(-3, 0) = -3`, затем `summa(-3, -3)` за три шага (`summa(-4, -2) -> summa(-5, -1) -> summa(-6, 0)`) возвращает `-6`. Проверка: $3 \\cdot (-2) = -6$."
        },
        {
          action: "Разбираем `stepen(int a, int b)` и проверяем на `stepen(2, 3)`.",
          why: "База: при `b == 0` возвращаем `1` ($a^0 = 1$). При `b > 0`: $a^b = a \\cdot a^{b-1}$, то есть `umnozh(a, stepen(a, b - 1))`. Для `stepen(2, 3)`: `umnozh(2, umnozh(2, umnozh(2, 1)))` $= 2 \\cdot (2 \\cdot (2 \\cdot 1)) = 8$. При `b < 0` дробный результат $1 / a^{|b|}$ в типе `int` усекается до `0`, поэтому ветка `b < 0` возвращает `0`."
        }
      ],
      answer:
        "Все три функции образуют иерархию (`stepen` $\\to$ `umnozh` $\\to$ `summa` $\\to$ шаг $\\pm 1$) без единого цикла и гарантированно завершаются, так как в каждой ветке $|b|$ уменьшается на `1` до базы `b == 0`.\n" +
        "Трассировки: `summa(3, -2) == 1`, `umnozh(3, -2) == -6`, `stepen(2, 3) == 8`."
    },
    {
      id: "c-hw01-p2",
      kind: "task",
      title: "Проект `dz_circle_array` — задача 1: удаление окружности со сдвигом `remove_circle_from_array`",
      difficulty: "базовая",
      source: "CC уник/dz_circle_array/circle_array.c (строки 48–60), Лекция 9 (ч. 4)",
      condition:
        "Реализовать функцию `int remove_circle_from_array(CIRCLE_ARRAY* ca, const CIRCLE* c);` для динамического массива окружностей:\n" +
        "1. Найти окружность `*c` в массиве `ca` с помощью `find_circle_in_array`. Если она не найдена — вернуть `0`.\n" +
        "2. Удалить найденный элемент **строго со сдвигом** всех последующих элементов влево на 1 позицию (прямое требование лектора: НЕ подменять удаляемый элемент последним!).\n" +
        "3. Уменьшить `ca->top--`, **не меняя** выделенную ёмкость `ca->size`, и вернуть `1`.\n" +
        "Разобрать трассировку удаления `c2(0, 0, 2)` из массива `[c1, c2, c3, c4, c5]` (`top = 5`, `size = 10`) из `main.c`.",
      visual: {
        type: "html",
        caption: "Схема удаления `c2` (`idx = 1`) со сдвигом элементов `[2..4]` влево и код `remove_circle_from_array`",
        content: `<svg viewBox="0 0 540 200" width="540" height="200" role="img" aria-label="Сдвиг элементов массива CIRCLE_ARRAY влево при удалении c2">
  <defs>
    <marker id="arrShift" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#F59E0B"/>
    </marker>
  </defs>

  <text x="16" y="20" fill="#93C5FD" font-size="11.5" font-weight="700">ДО удаления c2 (idx = 1): top = 5, size = 10</text>
  <rect x="16" y="30" width="84" height="38" rx="6" fill="#1c2231" stroke="#60A5FA"/>
  <text x="58" y="47" fill="#9CA3AF" font-size="9.5" text-anchor="middle">[0]</text>
  <text x="58" y="61" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c1 (0,0,5)</text>

  <rect x="108" y="30" width="84" height="38" rx="6" fill="#161b26" stroke="#F87171" stroke-width="1.8"/>
  <text x="150" y="47" fill="#FCA5A5" font-size="9.5" text-anchor="middle">[1] УДАЛИТЬ</text>
  <text x="150" y="61" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">c2 (0,0,2)</text>

  <rect x="200" y="30" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="242" y="47" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[2]</text>
  <text x="242" y="61" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c3 (3,0,4)</text>

  <rect x="292" y="30" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="334" y="47" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[3]</text>
  <text x="334" y="61" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c4 (1,2,4)</text>

  <rect x="384" y="30" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="426" y="47" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[4]</text>
  <text x="426" y="61" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c5 (10,10,1)</text>

  <rect x="476" y="30" width="48" height="38" rx="6" fill="#0d111a" stroke="#262e40" stroke-dasharray="3 3"/>
  <text x="500" y="53" fill="#9CA3AF" font-size="10" text-anchor="middle">[5..9]</text>

  <path d="M 242 70 C 242 96, 154 78, 154 114" fill="none" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#arrShift)"/>
  <path d="M 334 70 C 334 96, 246 78, 246 114" fill="none" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#arrShift)"/>
  <path d="M 426 70 C 426 96, 338 78, 338 114" fill="none" stroke="#F59E0B" stroke-width="1.6" marker-end="url(#arrShift)"/>
  <text x="295" y="96" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">цикл i = 1, 2, 3: arr[i] = arr[i + 1]</text>

  <text x="16" y="136" fill="#6EE7B7" font-size="11.5" font-weight="700">ПОСЛЕ сдвига и top--: top = 4, size = 10 (ёмкость не менялась!)</text>
  <rect x="16" y="146" width="84" height="38" rx="6" fill="#1c2231" stroke="#60A5FA"/>
  <text x="58" y="163" fill="#9CA3AF" font-size="9.5" text-anchor="middle">[0]</text>
  <text x="58" y="177" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c1 (0,0,5)</text>

  <rect x="108" y="146" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="150" y="163" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[1]</text>
  <text x="150" y="177" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c3 (3,0,4)</text>

  <rect x="200" y="146" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="242" y="163" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[2]</text>
  <text x="242" y="177" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c4 (1,2,4)</text>

  <rect x="292" y="146" width="84" height="38" rx="6" fill="#1c2231" stroke="#34D399"/>
  <text x="334" y="163" fill="#6EE7B7" font-size="9.5" text-anchor="middle">[3]</text>
  <text x="334" y="177" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">c5 (10,10,1)</text>

  <rect x="384" y="146" width="84" height="38" rx="6" fill="#0d111a" stroke="#262e40" stroke-dasharray="4 3"/>
  <text x="426" y="163" fill="#9CA3AF" font-size="9.5" text-anchor="middle">[4] вне top</text>
  <text x="426" y="177" fill="#9CA3AF" font-size="10" text-anchor="middle">(хвост c5)</text>

  <rect x="476" y="146" width="48" height="38" rx="6" fill="#0d111a" stroke="#262e40" stroke-dasharray="3 3"/>
  <text x="500" y="169" fill="#9CA3AF" font-size="10" text-anchor="middle">[5..9]</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>int remove_circle_from_array(CIRCLE_ARRAY* ca, const CIRCLE* c) {
    int idx = find_circle_in_array(ca, c);
    if (idx == -1)
        return 0;

    for (int i = idx; i &lt; ca-&gt;top - 1; ++i) {
        ca-&gt;arr[i] = ca-&gt;arr[i + 1];
    }
    ca-&gt;top--;
    return 1;
}</code></pre>`
      },
      hint1:
        "Не пиши поиск заново: в `circle_array.c` уже есть `find_circle_in_array(ca, c)`. Она вернёт индекс `idx` или `-1`, если окружности в массиве нет.",
      hint2:
        "В цикле сдвига верхняя граница строго `i < ca->top - 1`, а НЕ `i < ca->top`: внутри тела читается `ca->arr[i + 1]`, и при `i == ca->top - 1` индекс `i + 1` вышел бы за границу `top` (а при полном буфере `top == size` — за пределы выделенной памяти!).",
      steps: [
        {
          action: "Находим индекс удаляемого элемента: `int idx = find_circle_in_array(ca, c);`.",
          why: "Для `c2(0, 0, 2)` в массиве `[c1, c2, c3, c4, c5]`: на `i = 0` `is_equal_circle(c2, c1)` даёт `0`, на `i = 1` `is_equal_circle(c2, c2)` даёт `1` $\\implies$ `idx = 1`."
        },
        {
          action: "Проверяем отсутствие элемента: `if (idx == -1) return 0;`.",
          why: "Если окружности нет в массиве, массив менять нельзя — функция сразу сигнализирует `0` («не удалено»). В нашем примере `idx = 1 != -1`, продолжаем."
        },
        {
          action: "Выполняем цикл сдвига влево `for (int i = 1; i < 5 - 1; ++i)` (то есть `i = 1, 2, 3`).",
          why: "- Шаг `i = 1`: `ca->arr[1] = ca->arr[2]` (на место `c2` копируется `c3`).\n- Шаг `i = 2`: `ca->arr[2] = ca->arr[3]` (на место `c3` копируется `c4`).\n- Шаг `i = 3`: `ca->arr[3] = ca->arr[4]` (на место `c4` копируется `c5`).\n- При `i = 4`: условие `4 < 4` ложно, цикл завершён. Прямое присваивание `=` для `CIRCLE` корректно, так как внутри `CIRCLE` нет указателей."
        },
        {
          action: "Уменьшаем счётчик `ca->top--;` и возвращаем `1`.",
          why: "`top` становится равен `4`, а `size` остаётся `10` (память не сжимаем, чтобы не тратить время на перевыделение). Старая копия `c5` в ячейке `ca->arr[4]` никому не мешает: все функции обходят массив строго до `top = 4`, а следующее `add_circle_2_array` перезапишет ячейку `[4]`."
        }
      ],
      answer:
        "После `remove_circle_from_array(&ca, &c2)` функция возвращает `1`, выполняет $5 - 1 - 1 = 3$ сдвига влево, сохраняя исходный порядок остальных элементов: `[c1, c3, c4, c5]`, с `ca.top == 4` и `ca.size == 10`. Если удалять последний элемент (`idx == top - 1`), цикл сдвига сделает `0` итераций и просто выполнит `ca->top--`."
    },
    {
      id: "c-hw01-p3",
      kind: "task",
      title: "Проект `dz_circle_array` — задачи 2–3: `count_concentric` и `count_nested` (уникальные пары)",
      difficulty: "базовая",
      source: "CC уник/dz_circle_array/circle_array.c (строки 62–88), main.c",
      condition:
        "Реализовать две функции подсчёта пар окружностей в динамическом массиве:\n" +
        "1. `int count_concentric(const CIRCLE_ARRAY* ca);` — количество уникальных пар концентрических окружностей (через `is_concentric`).\n" +
        "2. `int count_nested(const CIRCLE_ARRAY* ca);` — количество уникальных пар вложенных окружностей (через `is_nested`).\n" +
        "Провести полную ручную трассировку на 5 окружностях из `main.c` (`c1(0,0,5)`, `c2(0,0,2)`, `c3(3,0,4)`, `c4(1,2,4)`, `c5(10,10,1)`) до и после удаления `c2`.",
      visual: {
        type: "html",
        caption: "Треугольная таблица уникальных пар `0 <= i < j < 5` (10 пар без самосравнений и дублей) + код функций",
        content: `<svg viewBox="0 0 540 175" width="540" height="175" role="img" aria-label="Верхнетреугольная матрица 10 уникальных пар для 5 окружностей">
  <text x="150" y="18" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">Таблица пар (i, j) для top = 5</text>
  <text x="92" y="36" fill="#9CA3AF" font-size="10.5" text-anchor="middle">c1</text>
  <text x="134" y="36" fill="#9CA3AF" font-size="10.5" text-anchor="middle">c2</text>
  <text x="176" y="36" fill="#9CA3AF" font-size="10.5" text-anchor="middle">c3</text>
  <text x="218" y="36" fill="#9CA3AF" font-size="10.5" text-anchor="middle">c4</text>
  <text x="260" y="36" fill="#9CA3AF" font-size="10.5" text-anchor="middle">c5</text>

  <text x="58" y="58" fill="#9CA3AF" font-size="10.5" text-anchor="end">i=0 (c1)</text>
  <rect x="74" y="42" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40"/>
  <text x="92" y="57" fill="#F87171" font-size="10" text-anchor="middle">i=j</text>
  <rect x="116" y="42" width="36" height="22" rx="4" fill="#1c2231" stroke="#34D399" stroke-width="1.6"/>
  <text x="134" y="57" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">K+В</text>
  <rect x="158" y="42" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="176" y="57" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>
  <rect x="200" y="42" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="218" y="57" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>
  <rect x="242" y="42" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="260" y="57" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>

  <text x="58" y="84" fill="#9CA3AF" font-size="10.5" text-anchor="end">i=1 (c2)</text>
  <rect x="74" y="68" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="2 2"/>
  <text x="92" y="83" fill="#4B5563" font-size="9.5" text-anchor="middle">дубль</text>
  <rect x="116" y="68" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40"/>
  <text x="134" y="83" fill="#F87171" font-size="10" text-anchor="middle">i=j</text>
  <rect x="158" y="68" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="176" y="83" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>
  <rect x="200" y="68" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="218" y="83" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>
  <rect x="242" y="68" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="260" y="83" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>

  <text x="58" y="110" fill="#9CA3AF" font-size="10.5" text-anchor="end">i=2 (c3)</text>
  <rect x="74" y="94" width="78" height="22" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="2 2"/>
  <text x="113" y="109" fill="#4B5563" font-size="9.5" text-anchor="middle">дубли (j &lt; i)</text>
  <rect x="158" y="94" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40"/>
  <text x="176" y="109" fill="#F87171" font-size="10" text-anchor="middle">i=j</text>
  <rect x="200" y="94" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="218" y="109" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>
  <rect x="242" y="94" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="260" y="109" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>

  <text x="58" y="136" fill="#9CA3AF" font-size="10.5" text-anchor="end">i=3 (c4)</text>
  <rect x="74" y="120" width="120" height="22" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="2 2"/>
  <text x="134" y="135" fill="#4B5563" font-size="9.5" text-anchor="middle">дубли (j &lt; i)</text>
  <rect x="200" y="120" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40"/>
  <text x="218" y="135" fill="#F87171" font-size="10" text-anchor="middle">i=j</text>
  <rect x="242" y="120" width="36" height="22" rx="4" fill="#1c2231" stroke="#60A5FA"/>
  <text x="260" y="135" fill="#E5E7EB" font-size="10" text-anchor="middle">0</text>

  <text x="58" y="162" fill="#9CA3AF" font-size="10.5" text-anchor="end">i=4 (c5)</text>
  <rect x="74" y="146" width="162" height="22" rx="4" fill="#0d111a" stroke="#262e40" stroke-dasharray="2 2"/>
  <text x="155" y="161" fill="#4B5563" font-size="9.5" text-anchor="middle">дубли (j &lt; i)</text>
  <rect x="242" y="146" width="36" height="22" rx="4" fill="#0d111a" stroke="#262e40"/>
  <text x="260" y="161" fill="#F87171" font-size="10" text-anchor="middle">i=j</text>

  <rect x="296" y="34" width="232" height="132" rx="9" fill="#161b26" stroke="#262e40"/>
  <text x="412" y="55" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">Почему строго j = i + 1?</text>
  <text x="310" y="77" fill="#FCA5A5" font-size="10.5">• i = j: круг сравнится сам с собой</text>
  <text x="310" y="97" fill="#9CA3AF" font-size="10.5">• j &lt; i: пара (c2,c1) — дубль (c1,c2)</text>
  <text x="310" y="117" fill="#6EE7B7" font-size="10.5">• j &gt; i: ровно C(5,2) = 10 уник. пар</text>
  <text x="310" y="143" fill="#FCD34D" font-size="10.5" font-weight="700">K+В: пара (c1, c2) — единственная</text>
  <text x="310" y="158" fill="#FCD34D" font-size="10.5">концентрическая и вложенная!</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>int count_concentric(const CIRCLE_ARRAY* ca) {
    int count = 0;
    for (int i = 0; i &lt; ca-&gt;top; ++i)
        for (int j = i + 1; j &lt; ca-&gt;top; ++j)
            if (is_concentric(ca-&gt;arr + i, ca-&gt;arr + j))
                count++;
    return count;
}

int count_nested(const CIRCLE_ARRAY* ca) {
    int count = 0;
    for (int i = 0; i &lt; ca-&gt;top; ++i)
        for (int j = i + 1; j &lt; ca-&gt;top; ++j)
            if (is_nested(ca-&gt;arr + i, ca-&gt;arr + j))
                count++;
    return count;
}</code></pre>`
      },
      hint1:
        "Чтобы исключить сравнение окружности с самой собой (`i == j`) и двойной подсчёт пары `(i, j)` и `(j, i)`, внутренний цикл всегда начинай с `j = i + 1` ($0 \\le i < j < \\text{top}$).",
      hint2:
        "Среди 5 окружностей ровно $C_5^2 = \\dfrac{5 \\cdot 4}{2} = 10$ уникальных пар. В предикаты передаём адреса `ca->arr + i` и `ca->arr + j` (эквивалентно `&ca->arr[i]` и `&ca->arr[j]`).",
      steps: [
        {
          action: "Выписываем треугольный перебор пар $0 \\le i < j < 5$ (`top = 5`).",
          why: "При `i = 0` идут `j = 1, 2, 3, 4` (4 пары); при `i = 1` — `j = 2, 3, 4` (3 пары); при `i = 2` — `j = 3, 4` (2 пары); при `i = 3` — `j = 4` (1 пара); при `i = 4` — `0` пар. Итого $4 + 3 + 2 + 1 = 10$ уникальных пар, ни одной лишней."
        },
        {
          action: "Проверяем `is_concentric` (совпадение центров) на всех 10 парах из `main.c`.",
          why: "Центры окружностей: `c1(0, 0)`, `c2(0, 0)`, `c3(3, 0)`, `c4(1, 2)`, `c5(10, 10)`. Совпадает ровно одна пара — `(c1, c2)` (`i = 0, j = 1`). Все остальные 9 пар дают `0`. Итог: `count_concentric(&ca) == 1`."
        },
        {
          action: "Проверяем `is_nested` ($r_{\\max} > r_{\\min} + d$) на всех 6 парах среди `c1..c4`.",
          why: "- `(c1, c2)`: $d = 0$, $r_{\\min} = 2, r_{\\max} = 5 \\implies 5 > 2 + 0 = 2$ — **да (`+1`)**.\n- `(c1, c3)`: $d = 3$, $r_{\\min} = 4, r_{\\max} = 5 \\implies 5 > 4 + 3 = 7$ — нет.\n- `(c1, c4)`: $d = \\sqrt{1^2 + 2^2} = \\sqrt{5} \\approx 2.236$, $5 > 4 + 2.236 = 6.236$ — нет.\n- `(c2, c3)`: $d = 3$, $r_{\\min} = 2, r_{\\max} = 4 \\implies 4 > 2 + 3 = 5$ — нет.\n- `(c2, c4)`: $d = \\sqrt{5} \\approx 2.236$, $r_{\\min} = 2, r_{\\max} = 4 \\implies 4 > 2 + 2.236 = 4.236$ — нет (почти внутри, но на $0.236$ выходит наружу!).\n- `(c3, c4)`: $d = \\sqrt{(1-3)^2 + (2-0)^2} = \\sqrt{8} \\approx 2.828$, $r_{\\min} = r_{\\max} = 4 \\implies 4 > 4 + 2.828$ — нет."
        },
        {
          action: "Проверяем 4 пары с далёкой окружностью `c5(10, 10, 1)`.",
          why: "Расстояния от `(10, 10)` до всех остальных центров больше $12$ ($\\sqrt{200} \\approx 14.14$, $\\sqrt{149} \\approx 12.21$, $\\sqrt{145} \\approx 12.04$), а максимальный радиус среди всех окружностей равен $5$. Неравенство $r_{\\max} > r_{\\min} + d$ ложно для всех 4 пар. Итог: `count_nested(&ca) == 1`."
        },
        {
          action: "Проверяем результаты после `remove_circle_from_array(&ca, &c2)` (`[c1, c3, c4, c5]`, `top = 4`).",
          why: "Остаётся $C_4^2 = 6$ пар. Единственная концентрическая и вложенная пара `(c1, c2)` удалена вместе с `c2` $\\implies$ `count_concentric(&ca) == 0` и `count_nested(&ca) == 0`."
        }
      ],
      answer:
        "До удаления `c2`: `count_concentric(&ca) == 1` и `count_nested(&ca) == 1` (обе единицы даёт пара `(c1, c2)`). После удаления `c2`: оба счётчика равны `0`. Сложность перебора пар — $O(\\text{top}^2)$."
    },
    {
      id: "c-hw01-p4",
      kind: "task",
      title: "Проект `dz_circle_array` — задача 4: `is_intersect` и тройки `count_intersecting_triples`",
      difficulty: "средняя",
      source: "CC уник/dz_circle_array/circle.c (строки 41–47), circle_array.c (строки 90–109), main.c",
      condition:
        "Реализовать две функции:\n" +
        "1. Вспомогательную `int is_intersect(const CIRCLE* p1, const CIRCLE* p2);` в `circle.h`/`circle.c`, которая возвращает `1`, если окружности имеют **ровно 2 общие точки пересечения** (не касаются и не вложены друг в друга).\n" +
        "2. `int count_intersecting_triples(const CIRCLE_ARRAY* ca);` в `circle_array.h`/`circle_array.c`, считающую количество уникальных **попарно пересекающихся троек** окружностей (каждая с каждой пересекается в 2 точках) **без учёта порядка** (тройку `{1, 3, 5}` считаем 1 раз, а `{3, 5, 1}` и `{5, 1, 3}` не перебираем).\n" +
        "Проверить вручную все пары и все тройки из `main.c` до и после удаления `c2`.",
      visual: {
        type: "html",
        caption: "4 взаимных положения двух окружностей (только 4-й случай даёт ровно 2 точки пересечения) + код `is_intersect` и `count_intersecting_triples`",
        content: `<svg viewBox="0 0 540 190" width="540" height="190" role="img" aria-label="Четыре взаимных положения двух окружностей и условие ровно двух точек пересечения">
  <rect x="6" y="8" width="126" height="174" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3"/>
  <text x="69" y="25" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">1. Далеко друг от друга</text>
  <circle cx="42" cy="86" r="24" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="98" cy="86" r="18" fill="none" stroke="#A78BFA" stroke-width="2"/>
  <text x="69" y="136" fill="#E5E7EB" font-size="10" text-anchor="middle">d &gt; r1 + r2</text>
  <text x="69" y="153" fill="#9CA3AF" font-size="10" text-anchor="middle">0 общих точек</text>
  <text x="69" y="172" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">is_intersect → 0</text>

  <rect x="140" y="8" width="126" height="174" rx="8" fill="#161b26" stroke="#F59E0B" stroke-width="1.3"/>
  <text x="203" y="25" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">2. Касание (1 точка)</text>
  <circle cx="182" cy="86" r="26" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="226" cy="86" r="18" fill="none" stroke="#A78BFA" stroke-width="2"/>
  <circle cx="208" cy="86" r="3.5" fill="#F59E0B"/>
  <text x="203" y="136" fill="#E5E7EB" font-size="9.5" text-anchor="middle">d = r1+r2 или rMax-rMin</text>
  <text x="203" y="153" fill="#9CA3AF" font-size="10" text-anchor="middle">1 общая точка</text>
  <text x="203" y="172" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">is_intersect → 0</text>

  <rect x="274" y="8" width="126" height="174" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.3"/>
  <text x="337" y="25" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">3. Вложены (0 точек)</text>
  <circle cx="337" cy="86" r="32" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="345" cy="86" r="15" fill="none" stroke="#A78BFA" stroke-width="2"/>
  <text x="337" y="136" fill="#E5E7EB" font-size="10" text-anchor="middle">d &lt; rMax - rMin</text>
  <text x="337" y="153" fill="#9CA3AF" font-size="10" text-anchor="middle">0 общих точек</text>
  <text x="337" y="172" fill="#FCA5A5" font-size="10.5" font-weight="700" text-anchor="middle">is_intersect → 0</text>

  <rect x="408" y="8" width="126" height="174" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.6"/>
  <text x="471" y="25" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">4. Пересекаются!</text>
  <circle cx="456" cy="86" r="26" fill="none" stroke="#60A5FA" stroke-width="2"/>
  <circle cx="486" cy="86" r="24" fill="none" stroke="#34D399" stroke-width="2"/>
  <circle cx="473" cy="66" r="3.5" fill="#34D399"/>
  <circle cx="473" cy="106" r="3.5" fill="#34D399"/>
  <text x="471" y="136" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">rMax-rMin &lt; d &lt; r1+r2</text>
  <text x="471" y="153" fill="#E5E7EB" font-size="10" text-anchor="middle">ровно 2 точки!</text>
  <text x="471" y="172" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">is_intersect → 1</text>
</svg>
<pre style="margin:10px 0 0;padding:12px 14px;background:#0d111a;border:1px solid #262e40;border-radius:8px;overflow-x:auto;color:#E5E7EB;font-size:12.5px;line-height:1.5;"><code>// В circle.c:
int is_intersect(const CIRCLE* p1, const CIRCLE* p2) {
    double d = calc_dist(&amp;p1-&gt;center, &amp;p2-&gt;center);
    double rmin = p1-&gt;radius &lt; p2-&gt;radius ? p1-&gt;radius : p2-&gt;radius;
    double rmax = p1-&gt;radius &gt; p2-&gt;radius ? p1-&gt;radius : p2-&gt;radius;
    return d &lt; p1-&gt;radius + p2-&gt;radius &amp;&amp; d &gt; rmax - rmin;
}

// В circle_array.c:
int count_intersecting_triples(const CIRCLE_ARRAY* ca) {
    int count = 0;
    for (int i = 0; i &lt; ca-&gt;top; ++i)
        for (int j = i + 1; j &lt; ca-&gt;top; ++j)
            for (int k = j + 1; k &lt; ca-&gt;top; ++k)
                if (is_intersect(ca-&gt;arr + i, ca-&gt;arr + j) &amp;&amp;
                    is_intersect(ca-&gt;arr + j, ca-&gt;arr + k) &amp;&amp;
                    is_intersect(ca-&gt;arr + i, ca-&gt;arr + k))
                    count++;
    return count;
}</code></pre>`
      },
      hint1:
        "Одной проверки `d < r1 + r2` недостаточно! Например, для вложенных кругов `c1(0,0,5)` и `c2(0,0,2)` расстояние $d = 0 < 7$, но точек пересечения `0`. Нужна нижняя граница `d > rmax - rmin`, которая отсекает и вложенность, и внутреннее касание.",
      hint2:
        "Чтобы перебрать каждую неупорядоченную тройку ровно один раз (без повторения перестановок `1,3,5` и `5,1,3`), используй три вложенных цикла со строго растущими индексами `0 <= i < j < k < ca->top` и проверяй все **три** пары: `(i, j)`, `(j, k)` и `(i, k)`.",
      steps: [
        {
          action: "Обосновываем двустороннее неравенство `is_intersect`: $r_{\\max} - r_{\\min} < d < r_1 + r_2$.",
          why: "Из треугольника с центрами $O_1, O_2$ и точкой пересечения $P$ (стороны $r_1, r_2, d$): невырожденный треугольник существует тогда и только тогда, когда $d$ строго меньше суммы $r_1 + r_2$ (отсекает разнесённые круги и внешнее касание) и строго больше разности $r_{\\max} - r_{\\min}$ (отсекает вложенность и внутреннее касание). Два симметричных треугольника дают ровно 2 точки пересечения."
        },
        {
          action: "Вычисляем `is_intersect` для всех 10 пар из `main.c` (`c1(0,0,5)`, `c2(0,0,2)`, `c3(3,0,4)`, `c4(1,2,4)`, `c5(10,10,1)`).",
          why: "- `(c1, c2)`: $r_{\\max} - r_{\\min} = 3, r_1 + r_2 = 7, d = 0 \\implies 3 < 0 < 7$ **ложь (0, вложены)**.\n- `(c1, c3)`: $r_{\\max} - r_{\\min} = 1, r_1 + r_3 = 9, d = 3 \\implies 1 < 3 < 9$ **да (1)**.\n- `(c1, c4)`: $r_{\\max} - r_{\\min} = 1, r_1 + r_4 = 9, d = \\sqrt{5} \\approx 2.236 \\implies 1 < 2.236 < 9$ **да (1)**.\n- `(c2, c3)`: $r_{\\max} - r_{\\min} = 2, r_2 + r_3 = 6, d = 3 \\implies 2 < 3 < 6$ **да (1)**.\n- `(c2, c4)`: $r_{\\max} - r_{\\min} = 2, r_2 + r_4 = 6, d = \\sqrt{5} \\approx 2.236 \\implies 2 < 2.236 < 6$ **да (1)**.\n- `(c3, c4)`: $r_{\\max} - r_{\\min} = 0, r_3 + r_4 = 8, d = \\sqrt{8} \\approx 2.828 \\implies 0 < 2.828 < 8$ **да (1)**.\n- Все 4 пары с `c5(10,10,1)` имеют $d > 12 > r_i + 1$ $\\implies$ **ложь (0)**."
        },
        {
          action: "Перебираем все $C_5^3 = \\dfrac{5 \\cdot 4 \\cdot 3}{6} = 10$ уникальных троек $0 \\le i < j < k < 5$ ДО удаления `c2`.",
          why: "- 6 троек с `c5` сразу отпадают (`c5` не пересекает никого).\n- `(c1, c2, c3)` и `(c1, c2, c4)` отпадают, потому что пара `(c1, c2)` не пересекается (вложена).\n- `(c1, c3, c4)`: пары `(c1,c3)=1`, `(c3,c4)=1`, `(c1,c4)=1` $\\implies$ **подходит (`count = 1`)**.\n- `(c2, c3, c4)`: пары `(c2,c3)=1`, `(c3,c4)=1`, `(c2,c4)=1` $\\implies$ **подходит (`count = 2`)**."
        },
        {
          action: "Проверяем массив ПОСЛЕ удаления `c2`: `[c1, c3, c4, c5]` (`top = 4`, $C_4^3 = 4$ тройки).",
          why: "Тройки `(c1,c3,c5)`, `(c1,c4,c5)`, `(c3,c4,c5)` содержат `c5` и дают `0`. Остаётся единственная попарно пересекающаяся тройка `{c1, c3, c4}` $\\implies$ `count_intersecting_triples(&ca) == 1`."
        }
      ],
      answer:
        "Критерий ровно 2 точек пересечения: $r_{\\max} - r_{\\min} < d < r_1 + r_2$. В `main.c` до удаления `c2` находятся **2** попарно пересекающиеся тройки — `{c1, c3, c4}` и `{c2, c3, c4}`; после удаления `c2` — **1** тройка (`{c1, c3, c4}`). Циклы `0 <= i < j < k < top` гарантируют, что перестановки вроде `(1, 3, 5)` и `(5, 1, 3)` никогда не считаются повторно."
    }
  ]
});
