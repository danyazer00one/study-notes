window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "algo-05",
  subjectId: "algo",
  category: "lecture",
  number: 5,
  title: "Лекция 6. Разреженные матрицы и Игра «Жизнь» Конвея",
  summary:
    "Координатный список (COO) и асимптотика на малых n, ленточные матрицы (ленточно-строчный, ленточно-столбцовый и симметричный форматы), диагональный формат (DIA), разреженные форматы CSR/CSC с терминатором и пустыми строками, структурно симметричные матрицы (5 массивов), ловушка плотности 20–40% и практика на Игре «Жизнь» Конвея (Глайдер и полнота по Тьюрингу).",
  tags: [
    "разреженные матрицы",
    "COO",
    "ленточные матрицы",
    "DIA",
    "CSR",
    "CSC",
    "структурно симметричная матрица",
    "ловушка плотности",
    "Игра Жизнь",
    "Глайдер",
    "полнота по Тьюрингу"
  ],
  sources: [
    "Аудиозапись лекции Д. В. Бондина: Разреженные матрицы и Игра «Жизнь» Конвея",
    "Фото доски с лекции: правила Игры «Жизнь» Конвея и Глайдер (1000×1000)"
  ],
  cards: [
    {
      id: "algo-05-c1",
      kind: "definition",
      title: "Разреженные матрицы, координатный формат (COO) и асимптотика на малых $n$",
      intuition:
        "Представь матрицу $10\\,000 \\times 10\\,000$ из чисел типа `double` (по $8$ байт каждое). В обычном двумерном массиве она займёт $10^8 \\cdot 8 = 800\\text{ МБ}$ оперативной памяти, даже если внутри записано всего $50\\,000$ ненулевых чисел, а остальные $99{,}95\\%$ ячеек — просто нули. Такую матрицу называют **разреженной**: полезной информации в ней крохи, а обычная таблица тратит гигабайты на хранение пустоты.\n\nСамая прямая идея сжатия — вообще не хранить нули, а записывать только «непустые адреса»: в какой строке, в каком столбце и какое именно ненулевое значение стоит. Так устроен **координатный список (COO, Coordinate List)**: мы держим три одномерных массива одинаковой длины $\\text{NNZ}$ (число ненулевых элементов) — значения, номера строк и номера столбцов. В языке Си эти три массива обычно объединяют в одну структуру `struct` с тремя указателями на память в куче (`val`, `row`, `col`) и полем `nnz`; если у тебя сама переменная структуры `m`, к полю обращаются через точку (`m.nnz`), а если в функцию передали указатель `m` на структуру (`COO *m`), то через стрелочку (`m->nnz`, что ровно то же самое, что `(*m).nnz`).\n\nОтдельный практический нюанс, на котором акцентировал внимание лектор: оценки вроде $O(n)$ и $O(\\log n)$ имеют смысл именно на больших объёмах данных. При $n \\approx 50$ линейный проход сделает около $50$ шагов, а бинарный поиск — около $6$ шагов, но на современном процессоре оба варианта отработают за доли микросекунды, и человек разницы не заметит. Реальный выигрыш от хорошей структуры данных и логарифмической асимптотики виден, когда задача вырастает до миллионов элементов — там разница уже не между «быстро и чуть быстрее», а между часами ожидания и несколькими секундами.",
      formal:
        "Матрица $A$ размера $n \\times m$ называется **разреженной**, если доля её ненулевых элементов мала: $\\text{NNZ} \\ll n \\cdot m$, где $\\text{NNZ}$ (*Number of Non-Zero*) — количество ненулевых элементов.\n\n" +
        "**Координатный формат (COO):** хранит матрицу в трёх одномерных массивах длины $\\text{NNZ}$:\n" +
        "$$\\text{val}[k] = a_{i_k, j_k}, \\qquad \\text{row}[k] = i_k, \\qquad \\text{col}[k] = j_k, \\qquad k = 0, \\dots, \\text{NNZ} - 1$$\n\n" +
        "**Расход памяти (в ячейках):**\n" +
        "$$M_{\\text{COO}} = 3 \\cdot \\text{NNZ}$$\n" +
        "(при хранении значений `int` и индексов `int` одинакового размера — ровно $3 \\cdot \\text{NNZ} \\cdot \\text{sizeof}(\\text{int})$ байт; для `double` + два `int` это $(8 + 4 + 4)\\cdot \\text{NNZ} = 16 \\cdot \\text{NNZ}$ байт).\n\n" +
        "**Доступ к элементу $A[i][j]$:** без сортировки — линейный просмотр всех $\\text{NNZ}$ записей за $O(\\text{NNZ})$; если записи отсортированы по паре $(i, j)$ — двоичный поиск за $O(\\log(\\text{NNZ}))$, однако вставка нового ненулевого элемента потребует сдвига массивов за $O(\\text{NNZ})$.",
      symbolLegend: [
        { symbol: "$\\text{NNZ}$", meaning: "количество ненулевых элементов матрицы (Number of Non-Zero)" },
        { symbol: "`val`, `row`, `col`", meaning: "три параллельных массива длины $\\text{NNZ}$: значения, индексы строк и индексы столбцов" },
        { symbol: "$M_{\\text{COO}} = 3\\cdot\\text{NNZ}$", meaning: "число хранимых скалярных ячеек в координатном списке" },
        { symbol: "`.` и `->`", meaning: "в Си: `m.nnz` для самой структуры, `pm->nnz` для указателя на структуру" }
      ],
      workedExample: {
        title: "Упаковка матрицы $4 \\times 4$ в формат COO и сравнение памяти с плотным массивом",
        problem:
          "Дана матрица $4 \\times 4$, в которой всего $\\text{NNZ} = 4$ ненулевых элемента: $a_{0,2} = 7$, $a_{1,0} = 3$, $a_{2,3} = 9$, $a_{3,1} = 5$ (0-индексация). Записать массивы COO, оценить память для этой маленькой матрицы и для матрицы $1000 \\times 1000$ с $\\text{NNZ} = 5000$ (все числа `int`, $4$ байта).",
        answer:
          "`val = [7, 3, 9, 5]`, `row = [0, 1, 2, 3]`, `col = [2, 0, 3, 1]`. На $4 \\times 4$ выигрыш мизерный ($48$ байт против $64$), а на $1000 \\times 1000$ экономия — в $66{,}7$ раза ($60\\text{ КБ}$ против $4\\text{ МБ}$)."
      },
      steps: [
        {
          action: "Выписываем каждый ненулевой элемент тройкой `(значение, строка, столбец)` и раскладываем по трём массивам: `val = [7, 3, 9, 5]`, `row = [0, 1, 2, 3]`, `col = [2, 0, 3, 1]`.",
          why: "В COO $k$-й элемент всех трёх массивов описывает одну и ту же ячейку матрицы: `A[row[k]][col[k]] = val[k]`."
        },
        {
          action: "Считаем память для $4 \\times 4$: плотная матрица — $4 \\cdot 4 \\cdot 4 = 64$ байта; COO — $3 \\cdot 4 \\cdot 4 = 48$ байт.",
          why: "При $n = 4$ доля ненулей равна $4/16 = 25\\%$, поэтому хранение двух дополнительных индексов почти съедает экономию."
        },
        {
          action: "Считаем память для $1000 \\times 1000$ при $\\text{NNZ} = 5000$: плотная матрица — $10^6 \\cdot 4 = 4\\,000\\,000$ байт ($\approx 4\\text{ МБ}$); COO — $3 \\cdot 5000 \\cdot 4 = 60\\,000$ байт ($\approx 60\\text{ КБ}$).",
          why: "Плотность здесь $5000 / 10^6 = 0{,}5\\%$, поэтому накладные расходы $3 \\cdot \\text{NNZ}$ в десятки раз меньше, чем хранение миллиона нулей."
        },
        {
          action: "Чтобы найти $A[2][3]$ в COO, пробегаем `k = 0, 1, 2`: при `k = 2` видим `row[2] == 2` и `col[2] == 3` $\\to$ возвращаем `val[2] = 9`. Для $A[1][1]$ совпадения нет $\\to$ возвращаем `0`.",
          why: "Если пары `(i, j)` нет в списке COO, значит в исходной матрице на этом месте стоит ноль."
        }
      ],
      traps: [
        {
          title: "Путать размер таблицы с количеством ненулей при оценке памяти COO",
          detail: "В COO память зависит ТОЛЬКО от $\\text{NNZ}$, а не от $n$ и $m$: матрица $10^6 \\times 10^6$ с $10$ единицами займёт всего $3 \\cdot 10 = 30$ чисел. Но если матрица плотная ($\\text{NNZ} = n^2$), COO займёт в $3$ раза БОЛЬШЕ памяти, чем обычный массив!"
        },
        {
          title: "Гоняться за $O(\\log n)$ ценой усложнения кода при $n = 30..50$",
          detail: "На крошечных размерах накладные расходы сложной структуры и промахи кэша могут сделать $O(\\log n)$ даже медленнее простого цикла $O(n)$. Сложные форматы и бинарный поиск окупаются на больших $n$."
        }
      ],
      selfCheck: {
        question: "Сколько скалярных значений хранит формат COO для матрицы $500 \\times 500$ с $2000$ ненулевыми элементами, и во сколько раз это меньше обычного двумерного массива?",
        answer: "COO хранит $3 \\cdot 2000 = 6000$ значений, а обычный массив — $500 \\cdot 500 = 250\\,000$ значений. Экономия — $250\\,000 / 6000 \\approx 41{,}7$ раза."
      }
    },
    {
      id: "algo-05-c2",
      kind: "algorithm",
      title: "Ленточные матрицы: ленточно-строчный, ленточно-столбцовый и симметричный форматы",
      intuition:
        "Во многих физических и инженерных расчётах (теплопроводность, сетки конечных элементов, трёхдиагональные системы) каждый узел взаимодействует только с ближайшими соседями. Из-за этого все ненулевые числа в квадратной матрице $n \\times n$ жмутся узкой косой полосой вдоль главной диагонали, а оба дальних треугольных угла забиты нулями. Такую матрицу называют **ленточной**: ниже главной диагонали тянется $p$ ненулевых диагоналей (нижняя полуширина), выше — $q$ диагоналей (верхняя полуширина), а вся полоса имеет ширину $m = p + q + 1$.\n\nЕсли мы просто вырежем эту косую ленту и «выпрямим» её в прямоугольник $P$ размера $n \\times m$ (геометрически — наклоним диагональную полосу на $45^\\circ$ так, чтобы каждая диагональ превратилась в вертикальный столбец массива $P$), то нам вообще **не понадобятся массивы индексов**! Вся экономия без единого лишнего индекса: вместо $n^2$ ячеек храним $n \\cdot m$. Но за это приходится заплатить маленькой хитростью: побочные диагонали короче главной (на $1, 2, \\dots$ элемента), поэтому в верхнем левом и нижнем правом углах прямоугольника $P$ пустые места аккуратно дополняют нулями.\n\nВ **ленточно-строчном формате** номер строки $i$ вообще не меняется: числа из $i$-й строки исходной матрицы $A$ остаются в $i$-й строке массива $P$, просто сдвигаются по горизонтали так, чтобы крайний левый возможный элемент ленты ($j = i - p$) встал в самый первый столбец $P$. Отсюда без всякого гадания выводится формула столбца: в 0-индексации (как в Си) это $k = j - i + p$, а в 1-индексации (как на математических слайдах) — $k = j - i + p + 1$. В **ленточно-столбцовом формате** всё наоборот: фиксируется столбец $j$, а сдвигается номер строки ($r = i - j + q$ в 0-индексации), и при симметричной ленте $p = q = \\beta$ обе формулы становятся идеально зеркальными.",
      visual: {
        type: "svg",
        caption: "Переход от ленточной матрицы $A$ ($5 \\times 5$, $p=1, q=2, m=4$) к ленточно-строчному массиву $P$ ($5 \\times 4$): главная диагональ (янтарный), нижняя (синий), верхние (мятный и лавандовый) и дополняющие нули (пунктир)",
        content: `<svg viewBox="0 0 540 245" width="540" height="245" role="img" aria-label="Преобразование ленточной матрицы 5 на 5 в ленточно-строчный массив P 5 на 4">
  <rect x="4" y="4" width="532" height="237" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая панель: матрица A (5x5) -->
  <text x="128" y="24" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Матрица A (5×5), p=1, q=2</text>
  <text x="48" y="41" fill="#7B8498" font-size="9.5" text-anchor="middle">j=1</text>
  <text x="86" y="41" fill="#7B8498" font-size="9.5" text-anchor="middle">2</text>
  <text x="124" y="41" fill="#7B8498" font-size="9.5" text-anchor="middle">3</text>
  <text x="162" y="41" fill="#7B8498" font-size="9.5" text-anchor="middle">4</text>
  <text x="200" y="41" fill="#7B8498" font-size="9.5" text-anchor="middle">5</text>

  <!-- Номера строк слева -->
  <text x="20" y="65" fill="#7B8498" font-size="9.5" text-anchor="middle">i=1</text>
  <text x="20" y="95" fill="#7B8498" font-size="9.5" text-anchor="middle">2</text>
  <text x="20" y="125" fill="#7B8498" font-size="9.5" text-anchor="middle">3</text>
  <text x="20" y="155" fill="#7B8498" font-size="9.5" text-anchor="middle">4</text>
  <text x="20" y="185" fill="#7B8498" font-size="9.5" text-anchor="middle">5</text>

  <!-- Строка 1 матрицы A: 5, 8, 2, 0, 0 -->
  <rect x="32" y="48" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="49" y="65" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">5</text>
  <rect x="70" y="48" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="87" y="65" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">8</text>
  <rect x="108" y="48" width="34" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="125" y="65" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="146" y="48" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="163" y="65" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="184" y="48" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="201" y="65" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>

  <!-- Строка 2: 3, 4, 7, 1, 0 -->
  <rect x="32" y="78" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="49" y="95" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="70" y="78" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="87" y="95" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="108" y="78" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="125" y="95" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">7</text>
  <rect x="146" y="78" width="34" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="163" y="95" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">1</text>
  <rect x="184" y="78" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="201" y="95" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>

  <!-- Строка 3: 0, 6, 9, 2, 5 -->
  <rect x="32" y="108" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="49" y="125" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="70" y="108" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="87" y="125" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">6</text>
  <rect x="108" y="108" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="125" y="125" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">9</text>
  <rect x="146" y="108" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="163" y="125" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="184" y="108" width="34" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="201" y="125" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">5</text>

  <!-- Строка 4: 0, 0, 1, 3, 4 -->
  <rect x="32" y="138" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="49" y="155" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="70" y="138" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="87" y="155" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="108" y="138" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="125" y="155" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">1</text>
  <rect x="146" y="138" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="163" y="155" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="184" y="138" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="201" y="155" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">4</text>

  <!-- Строка 5: 0, 0, 0, 2, 6 -->
  <rect x="32" y="168" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="49" y="185" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="70" y="168" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="87" y="185" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="108" y="168" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="125" y="185" fill="#7B8498" font-size="10.5" text-anchor="middle">0</text>
  <rect x="146" y="168" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="163" y="185" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="184" y="168" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="201" y="185" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">6</text>

  <!-- Стрелка преобразования -->
  <line x1="230" y1="121" x2="318" y2="121" stroke="#34D399" stroke-width="2.2"/>
  <polygon points="316,115 328,121 316,127" fill="#34D399"/>
  <rect x="232" y="88" width="90" height="24" rx="5" fill="#1c2231" stroke="#262e40"/>
  <text x="277" y="104" fill="#6EE7B7" font-size="9.5" font-weight="700" text-anchor="middle">k = j − i + p + 1</text>
  <text x="277" y="142" fill="#9CA3AF" font-size="9.5" text-anchor="middle">наклон на 45°</text>
  <text x="277" y="155" fill="#9CA3AF" font-size="9.5" text-anchor="middle">строка i та же</text>

  <!-- Правая панель: сжатый массив P (5x4) -->
  <text x="430" y="24" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Массив P (5×4), m = 4</text>
  <text x="369" y="41" fill="#93C5FD" font-size="9.5" text-anchor="middle">k=1 (−1)</text>
  <text x="411" y="41" fill="#FCD34D" font-size="9.5" text-anchor="middle">2 (0)</text>
  <text x="453" y="41" fill="#6EE7B7" font-size="9.5" text-anchor="middle">3 (+1)</text>
  <text x="495" y="41" fill="#A78BFA" font-size="9.5" text-anchor="middle">4 (+2)</text>

  <!-- P строка 1: [0*, 5, 8, 2] -->
  <rect x="350" y="48" width="38" height="26" rx="4" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2" stroke-width="1.2"/>
  <text x="369" y="65" fill="#FCA5A5" font-size="11" text-anchor="middle">0</text>
  <rect x="392" y="48" width="38" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="411" y="65" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">5</text>
  <rect x="434" y="48" width="38" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="453" y="65" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">8</text>
  <rect x="476" y="48" width="38" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="495" y="65" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">2</text>

  <!-- P строка 2: [3, 4, 7, 1] -->
  <rect x="350" y="78" width="38" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="369" y="95" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="392" y="78" width="38" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="411" y="95" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="434" y="78" width="38" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="453" y="95" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">7</text>
  <rect x="476" y="78" width="38" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="495" y="95" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">1</text>

  <!-- P строка 3: [6, 9, 2, 5] -->
  <rect x="350" y="108" width="38" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="369" y="125" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">6</text>
  <rect x="392" y="108" width="38" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="411" y="125" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">9</text>
  <rect x="434" y="108" width="38" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="453" y="125" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="476" y="108" width="38" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="495" y="125" fill="#A78BFA" font-size="11.5" font-weight="700" text-anchor="middle">5</text>

  <!-- P строка 4: [1, 3, 4, 0*] -->
  <rect x="350" y="138" width="38" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="369" y="155" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">1</text>
  <rect x="392" y="138" width="38" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="411" y="155" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="434" y="138" width="38" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1.3"/>
  <text x="453" y="155" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="476" y="138" width="38" height="26" rx="4" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2" stroke-width="1.2"/>
  <text x="495" y="155" fill="#FCA5A5" font-size="11" text-anchor="middle">0</text>

  <!-- P строка 5: [2, 6, 0*, 0*] -->
  <rect x="350" y="168" width="38" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1.3"/>
  <text x="369" y="185" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="392" y="168" width="38" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1.4"/>
  <text x="411" y="185" fill="#FCD34D" font-size="11.5" font-weight="700" text-anchor="middle">6</text>
  <rect x="434" y="168" width="38" height="26" rx="4" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2" stroke-width="1.2"/>
  <text x="453" y="185" fill="#FCA5A5" font-size="11" text-anchor="middle">0</text>
  <rect x="476" y="168" width="38" height="26" rx="4" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2" stroke-width="1.2"/>
  <text x="495" y="185" fill="#FCA5A5" font-size="11" text-anchor="middle">0</text>

  <!-- Нижняя легенда -->
  <rect x="18" y="206" width="504" height="26" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="270" y="223" fill="#9CA3AF" font-size="10" text-anchor="middle">Красным пунктиром отмечены дополняющие нули: слева сверху (1 шт.) и справа снизу (3 шт.)</text>
</svg>`
      },
      formal:
        "Квадратная матрица $A$ размера $n \\times n$ называется **ленточной** с нижней полушириной $p$ и верхней полушириной $q$, если:\n" +
        "$$a_{ij} = 0 \\quad \\text{при } j - i < -p \\quad \\text{или} \\quad j - i > q$$\n" +
        "Общая **ширина ленты**: $m = p + q + 1$.\n\n" +
        "**1. Ленточно-строчный формат** — массив $P$ размера $n \\times m$ (строка $i$ сохраняется, при $-p \\le j - i \\le q$):\n" +
        "- **В 1-индексации (как на слайдах, $i, j \\in [1..n],\\; k \\in [1..m]$):**\n" +
        "$$A[i, j] = P\\left[i,\\; j - i + p + 1\\right], \\qquad j = i + k - p - 1$$\n" +
        "- **В 0-индексации (как в Си, $i, j \\in [0..n-1],\\; k \\in [0..m-1]$):**\n" +
        "$$A[i][j] = P[i][j - i + p], \\qquad j = i + k - p$$\n\n" +
        "**2. Ленточно-столбцовый формат** — массив $P_{\\text{col}}$ размера $m \\times n$ (столбец $j$ сохраняется, верхняя диагональ в первой строке):\n" +
        "$$\\text{1-инд.: } A[i, j] = P_{\\text{col}}\\left[i - j + q + 1,\\; j\\right]; \\qquad \\text{0-инд.: } A[i][j] = P_{\\text{col}}[i - j + q][j]$$\n\n" +
        "**3. Частный случай симметричной ширины ($p = q = \\beta$, $m = 2\\beta + 1$):**\n" +
        "$$\\text{строчный (0-инд.): } P[i][j - i + \\beta], \\qquad \\text{столбцовый (0-инд.): } P_{\\text{col}}[i - j + \\beta][j]$$\n" +
        "Если $(i, j)$ выходит за полосу ($j - i < -p$ или $j - i > q$), сразу возвращаем $0$ без обращения к $P$. Доступ всегда за $O(1)$.",
      symbolLegend: [
        { symbol: "$p,\\; q$", meaning: "нижняя (ниже главной) и верхняя (выше главной) полуширины ленты" },
        { symbol: "$m = p + q + 1$", meaning: "общая ширина ленты (число хранимых диагоналей, включая главную)" },
        { symbol: "$P[i][k]$", meaning: "ячейка сжатого $n \\times m$ массива в ленточно-строчном формате" },
        { symbol: "$\\beta$", meaning: "полуширина при симметричной ленте ($p = q = \\beta$)" }
      ],
      workedExample: {
        title: "Проверка формул на матрице $5 \\times 5$ с $p = 1, q = 2$ (первая строка `5, 8, 2`)",
        problem:
          "Для матрицы $A$ ($5 \\times 5$, $p = 1, q = 2, m = 4$) со схемы выше найти координаты элементов $A[1,1]=5$, $A[1,3]=2$, $A[3,2]=6$, $A[5,5]=6$ и $A[1,4]=0$ в массиве $P$ (в 1-индексации и 0-индексации), а также указать позиции всех добавленных нулей.",
        answer:
          "В 1-индексации: $A[1,1]=P[1,2]=5$, $A[1,3]=P[1,4]=2$, $A[3,2]=P[3,1]=6$, $A[5,5]=P[5,2]=6$, $A[1,4]$ вне ленты ($0$). Добавленные нули: $P[1,1]$, $P[4,4]$, $P[5,3]$, $P[5,4]$."
      },
      steps: [
        {
          action: "Проверяем $A[1, 1] = 5$ и $A[1, 3] = 2$ (1-индексация): $j - i = 0$ и $2$, оба лежат в $[-1, 2]$. Подставляем в $k = j - i + p + 1$ при $p = 1$: для $(1,1)$ получаем $k = 1 - 1 + 1 + 1 = 2 \\to P[1,2] = 5$; для $(1,3)$ получаем $k = 3 - 1 + 1 + 1 = 4 \\to P[1,4] = 2$.",
          why: "Первая строка `5, 8, 2` остаётся в первой строке $P$, сдвинувшись на $p = 1$ ячейку вправо: `[0, 5, 8, 2]`."
        },
        {
          action: "Проверяем ту же строку в 0-индексации (Си): $A[0][0] \\to k = 0 - 0 + 1 = 1 \\to P[0][1] = 5$; $A[0][2] \\to k = 2 - 0 + 1 = 3 \\to P[0][3] = 2$. А ячейка $P[0][0]$ соответствует $j = i + k - p = 0 + 0 - 1 = -1$ (за левой границей матрицы), поэтому в ней стоит дополняющий `0`.",
          why: "Формула обратного пересчёта $j = i + k - p$ точно показывает, какие ячейки $P$ выпадают за диапазон $0 \\le j < n$."
        },
        {
          action: "Проверяем нижнюю диагональ $A[3,2] = 6$ и правый нижний угол $A[5,5] = 6$ (1-инд.): для $(3,2)$ имеем $k = 2 - 3 + 1 + 1 = 1 \\to P[3,1] = 6$; для $(5,5)$ имеем $k = 5 - 5 + 1 + 1 = 2 \\to P[5,2] = 6$.",
          why: "В 5-й строке ячейки $k = 3$ и $k = 4$ дают $j = 5 + 3 - 2 = 6 > 5$ и $j = 7 > 5$, поэтому $P[5,3] = 0$ и $P[5,4] = 0$ (плюс $P[4,4] = 0$ в 4-й строке)."
        },
        {
          action: "Проверяем $A[1,4]$: вычисляем $j - i = 4 - 1 = 3 > q = 2 \\implies$ элемент вне ленты, сразу возвращаем `0`.",
          why: "Без предварительной проверки $-p \\le j - i \\le q$ формула дала бы $k = 5 > m = 4$ и произошёл бы выход за границы массива (UB в Си!)."
        }
      ],
      traps: [
        {
          title: "Забыть проверку границ ленты $-p \\le j - i \\le q$ перед обращением к $P$",
          detail: "Если подставить в `P[i][j - i + p]` координаты элемента из нулевого угла, индекс `k` станет отрицательным (`< 0`) или больше `m - 1`. В Си это мгновенное чтение чужой памяти (Undefined Behavior)."
        },
        {
          title: "Перепутать 1-индексацию со слайдов и 0-индексацию в языке Си",
          detail: "На слайдах с 1-индексацией стоит `+ 1`: $k = j - i + p + 1$. В коде на Си массивы начинаются с `0`, поэтому `+ 1` убирается: `k = j - i + p`. Всегда проверяй на главной диагонали $i = j$: она должна попадать в столбец `p` (0-инд.) или `p + 1` (1-инд.)."
        }
      ],
      selfCheck: {
        question: "У симметричной трёхдиагональной матрицы $100 \\times 100$ ($p = q = 1$) сколько элементов хранит массив $P$ и в какой столбец $P$ (в 0-индексации) попадёт элемент $A[42][43]$?",
        answer: "Ширина $m = 1 + 1 + 1 = 3$, всего $100 \\cdot 3 = 300$ ячеек (вместо $10\\,000$). Для $A[42][43]$: $k = 43 - 42 + 1 = 2$, то есть ячейка `P[42][2]`."
      }
    },
    {
      id: "algo-05-c3",
      kind: "algorithm",
      title: "Диагональный формат (DIA)",
      intuition:
        "Что делать, если ненулевые элементы всё ещё лежат строго на диагоналях, но между ними зияют широкие «пробелы» из полностью нулевых диагоналей? Например, ненулевые данные есть только на главной диагонали ($d = 0$), чуть выше ($d = +1$), далеко справа ($d = +3$) и ниже ($d = -2$), а диагонали $d = -1$ и $d = +2$ целиком нулевые. Если сжимать такую матрицу ленточным форматом, придётся взять $p = 2, q = 3$, то есть ширину $m = 6$, и тащить в памяти два полностью нулевых столбца.\n\n**Диагональный формат (DIA)** выкидывает пустые диагонали и оставляет в массиве $P$ размера $n \\times k$ только те $k$ диагоналей, на которых реально есть ненулевые числа. Но теперь по номеру столбца $P$ уже нельзя угадать, какая именно диагональ в нём лежит. Поэтому рядом заводят маленький одномерный массив смещений `ind` длины $k$: число $0$ обозначает главную диагональ, положительные числа $+1, +3, \\dots$ — диагонали выше главной, а отрицательные $-2, \\dots$ — ниже главной.\n\nКак теперь прочитать элемент $A[i][j]$? Все клетки одной диагонали имеют одинаковую разность координат $d = j - i$: на главной диагонали $j - i = 0$, на первой наддиагонали $j - i = 1$, на второй поддиагонали $j - i = -2$. Поэтому мы считаем $d = j - i$, ищем число $d$ в коротком массиве `ind` (если `ind` отсортирован, даже бинарным поиском за $O(\\log k)$): если нашли на позиции $c$, просто берём $P[i][c]$ (строка $i$ снова не меняется!); если такого смещения в `ind` нет — в матрице там гарантированно стоит $0$.",
      visual: {
        type: "svg",
        caption: "Диагональный формат DIA для матрицы $5 \\times 5$ с четырьмя ненулевыми диагоналями `ind = [-2, 0, 1, 3]` и схема доступа к $A[1][4] = 3$",
        content: `<svg viewBox="0 0 540 248" width="540" height="248" role="img" aria-label="Диагональный формат DIA: массив P и вектор смещений ind">
  <rect x="4" y="4" width="532" height="240" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая часть: матрица B (5x5) -->
  <text x="122" y="24" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Матрица B (5×5)</text>
  <text x="122" y="39" fill="#9CA3AF" font-size="9.5" text-anchor="middle">пустые диагонали d = −1 и d = +2</text>

  <!-- Сетка 5x5 (0-индексация i, j = 0..4) -->
  <!-- Row 0: 5, 2, 0, 7, 0 -->
  <rect x="30" y="48" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="47" y="65" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="67" y="48" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="84" y="65" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="104" y="48" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="121" y="65" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="141" y="48" width="34" height="26" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="158" y="65" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">7</text>
  <rect x="178" y="48" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="195" y="65" fill="#7B8498" font-size="10" text-anchor="middle">0</text>

  <!-- Row 1: 0, 4, 8, 0, 3 -->
  <rect x="30" y="77" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="47" y="94" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="67" y="77" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="84" y="94" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="104" y="77" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="121" y="94" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">8</text>
  <rect x="141" y="77" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="158" y="94" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="178" y="77" width="34" height="26" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="2"/>
  <text x="195" y="94" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">3</text>

  <!-- Row 2: 1, 0, 6, 9, 0 -->
  <rect x="30" y="106" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="47" y="123" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="67" y="106" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="84" y="123" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="104" y="106" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="121" y="123" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">6</text>
  <rect x="141" y="106" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="158" y="123" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">9</text>
  <rect x="178" y="106" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="195" y="123" fill="#7B8498" font-size="10" text-anchor="middle">0</text>

  <!-- Row 3: 0, 3, 0, 2, 5 -->
  <rect x="30" y="135" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="47" y="152" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="67" y="135" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="84" y="152" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <rect x="104" y="135" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="121" y="152" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="141" y="135" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="158" y="152" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="178" y="135" width="34" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="195" y="152" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">5</text>

  <!-- Row 4: 0, 0, 4, 0, 1 -->
  <rect x="30" y="164" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="47" y="181" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="67" y="164" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="84" y="181" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="104" y="164" width="34" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="121" y="181" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="141" y="164" width="34" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="158" y="181" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="178" y="164" width="34" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="195" y="181" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">1</text>

  <!-- Центр: шаг поиска -->
  <rect x="226" y="74" width="110" height="84" rx="8" fill="#161b26" stroke="#A78BFA" stroke-width="1.3"/>
  <text x="281" y="93" fill="#E5E7EB" font-size="10" font-weight="700" text-anchor="middle">Доступ B[1][4]:</text>
  <text x="281" y="110" fill="#A78BFA" font-size="10" font-weight="700" text-anchor="middle">d = 4 − 1 = +3</text>
  <text x="281" y="127" fill="#9CA3AF" font-size="9.5" text-anchor="middle">ind[3] == +3</text>
  <text x="281" y="144" fill="#6EE7B7" font-size="10" font-weight="700" text-anchor="middle">→ P[1][3] = 3</text>

  <!-- Правая часть: ind + P (5x4) -->
  <text x="434" y="24" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">ind[4] и массив P (5×4)</text>

  <!-- Вектор ind -->
  <text x="342" y="54" fill="#9CA3AF" font-size="9.5" text-anchor="end">ind:</text>
  <rect x="350" y="38" width="38" height="24" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="369" y="54" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">−2</text>
  <rect x="392" y="38" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="54" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">0</text>
  <rect x="434" y="38" width="38" height="24" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="453" y="54" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">+1</text>
  <rect x="476" y="38" width="38" height="24" rx="4" fill="#1c2231" stroke="#A78BFA" stroke-width="1.8"/>
  <text x="495" y="54" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">+3</text>

  <!-- Массив P -->
  <text x="342" y="90" fill="#7B8498" font-size="9" text-anchor="end">i=0</text>
  <rect x="350" y="74" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="369" y="89" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>
  <rect x="392" y="74" width="38" height="22" rx="3" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="89" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">5</text>
  <rect x="434" y="74" width="38" height="22" rx="3" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="453" y="89" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="476" y="74" width="38" height="22" rx="3" fill="#1c2231" stroke="#A78BFA"/>
  <text x="495" y="89" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">7</text>

  <text x="342" y="116" fill="#7B8498" font-size="9" text-anchor="end">i=1</text>
  <rect x="350" y="100" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="369" y="115" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>
  <rect x="392" y="100" width="38" height="22" rx="3" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="115" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="434" y="100" width="38" height="22" rx="3" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="453" y="115" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">8</text>
  <rect x="476" y="100" width="38" height="22" rx="3" fill="#1c2231" stroke="#A78BFA" stroke-width="2"/>
  <text x="495" y="115" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">3</text>

  <text x="342" y="142" fill="#7B8498" font-size="9" text-anchor="end">i=2</text>
  <rect x="350" y="126" width="38" height="22" rx="3" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="369" y="141" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">1</text>
  <rect x="392" y="126" width="38" height="22" rx="3" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="141" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">6</text>
  <rect x="434" y="126" width="38" height="22" rx="3" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="453" y="141" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">9</text>
  <rect x="476" y="126" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="495" y="141" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>

  <text x="342" y="168" fill="#7B8498" font-size="9" text-anchor="end">i=3</text>
  <rect x="350" y="152" width="38" height="22" rx="3" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="369" y="167" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="392" y="152" width="38" height="22" rx="3" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="167" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">2</text>
  <rect x="434" y="152" width="38" height="22" rx="3" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="453" y="167" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="middle">5</text>
  <rect x="476" y="152" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="495" y="167" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>

  <text x="342" y="194" fill="#7B8498" font-size="9" text-anchor="end">i=4</text>
  <rect x="350" y="178" width="38" height="22" rx="3" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="369" y="193" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="392" y="178" width="38" height="22" rx="3" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="411" y="193" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">1</text>
  <rect x="434" y="178" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="453" y="193" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>
  <rect x="476" y="178" width="38" height="22" rx="3" fill="#161b26" stroke="#F87171" stroke-dasharray="3 2"/>
  <text x="495" y="193" fill="#FCA5A5" font-size="10.5" text-anchor="middle">0</text>

  <rect x="18" y="210" width="504" height="24" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="270" y="226" fill="#9CA3AF" font-size="10" text-anchor="middle">Память DIA: n·k + k (здесь 20 + 4 = 24 вместо 5×6 = 30 в ленточном формате)</text>
</svg>`
      },
      formal:
        "**Диагональный формат (DIA)** хранит квадратную матрицу $A$ ($n \\times n$) с $k$ ненулевыми диагоналями в двух массивах:\n" +
        "1. Двумерный массив $P$ размера $n \\times k$ (каждый столбец — одна ненулевая диагональ, дополненная нулями до длины $n$).\n" +
        "2. Одномерный массив смещений `ind` длины $k$, где для $c$-го столбца:\n" +
        "$$\\text{ind}[c] = j - i \\quad \\begin{cases} = 0 & \\text{главная диагональ}, \\\\ > 0 & \\text{выше главной на } |d|, \\\\ < 0 & \\text{ниже главной на } |d|. \\end{cases}$$\n\n" +
        "**Алгоритм доступа к $A[i][j]$:**\n" +
        "1. Вычислить смещение диагонали $d = j - i$.\n" +
        "2. Найти индекс $c$, для которого $\\text{ind}[c] = d$ (линейный поиск $O(k)$ или бинарный $O(\\log k)$ при отсортированном `ind`).\n" +
        "3. Если такой $c$ найден — вернуть $P[i][c]$; иначе вернуть $0$.",
      symbolLegend: [
        { symbol: "$k$", meaning: "число ненулевых диагоналей в матрице" },
        { symbol: "`ind`", meaning: "массив смещений диагоналей длиной $k$ (пример: `[-2, 0, 1, 3]`)" },
        { symbol: "$d = j - i$", meaning: "инвариант диагонали: положителен выше главной, отрицателен ниже" },
        { symbol: "$P[i][c]$", meaning: "значение из $i$-й строки матрицы на диагонали с номером $c$" }
      ],
      workedExample: {
        title: "Доступ к элементам матрицы в формате DIA с `ind = [-2, 0, 1, 3]`",
        problem:
          "По массиву $P$ ($5 \\times 4$) и `ind = [-2, 0, 1, 3]` со схемы выше (0-индексация) найти элементы $B[3][1]$, $B[1][4]$ и $B[2][4]$.",
        answer: "$B[3][1] = 3$, $B[1][4] = 3$, $B[2][4] = 0$."
      },
      steps: [
        {
          action: "Для $B[3][1]$ считаем смещение $d = j - i = 1 - 3 = -2$. Ищем $-2$ в `ind = [-2, 0, 1, 3]` $\\to$ позиция $c = 0$. Берём $P[3][0] = 3$.",
          why: "Отрицательное $d = -2$ означает 2-ю диагональ ниже главной; в массиве $P$ она записана в $0$-м столбце с сохранением номера строки $i = 3$."
        },
        {
          action: "Для $B[1][4]$ считаем $d = 4 - 1 = +3$. Ищем $+3$ в `ind` $\\to$ позиция $c = 3$. Берём $P[1][3] = 3$.",
          why: "Положительное $d = +3$ указывает на 3-ю диагональ выше главной (столбец `c = 3`), строка остаётся $i = 1$."
        },
        {
          action: "Для $B[2][4]$ считаем $d = 4 - 2 = +2$. Просматриваем `ind = [-2, 0, 1, 3]` — числа $+2$ в массиве нет $\\to$ сразу возвращаем `0`.",
          why: "Отсутствие смещения $d$ в `ind` гарантирует, что вся эта диагональ состоит из нулей."
        }
      ],
      traps: [
        {
          title: "Перепутать знак смещения: $i - j$ вместо $j - i$",
          detail: "Если перепутать порядок вычитания, верхние диагонали получат минус, а нижние — плюс, и поиск по `ind` уйдёт не на ту диагональ. Простая проверка: элемент $(0, 1)$ стоит ВЫШЕ главной диагонали (справа от $(0,0)$), для него $j - i = 1 - 0 = +1 > 0$."
        },
        {
          title: "Использовать DIA, когда ненулевые элементы разбросаны хаотично",
          detail: "Если на диагонали длиной $1000$ стоит всего $1$ ненулевой элемент, формат DIA всё равно выделит под эту диагональ целый столбец из $1000$ чисел ($999$ лишних нулей). Для хаотичного заполнения нужен формат CSR/CSC."
        }
      ],
      selfCheck: {
        question: "В матрице $1000 \\times 1000$ ненулевые элементы лежат только на диагоналях с `ind = [-500, 0, 500]`. Сколько чисел займёт формат DIA против ленточного формата?",
        answer: "В DIA: $1000 \\cdot 3 + 3 = 3003$ числа. В ленточном формате пришлось бы брать $p = 500, q = 500, m = 1001$, что дало бы $1000 \\cdot 1001 = 1\\,001\\,000$ чисел — больше, чем сама матрица!"
      }
    },
    {
      id: "algo-05-c4",
      kind: "algorithm",
      title: "Разреженный строчный (CSR) и столбцовый (CSC) форматы",
      intuition:
        "Когда ненулевые элементы разбросаны по матрице как попало (графы соцсетей, веб-ссылки, нейросети), ни ленточный, ни диагональный форматы не спасают. Можно взять COO, но в COO массив номеров строк `row` выглядит уныло и избыточно: если в 1-й строке пять элементов, мы пять раз подряд пишем `1, 1, 1, 1, 1`, потом во 2-й строке — `2, 2, 2` и так далее. **Разреженный строчный формат CSR (Compressed Sparse Row)** сжимает именно этот повтор: вместо того чтобы писать номер строки у каждого элемента, мы просто запоминаем, **с какой позиции в массиве начинается каждая строка**.\n\nПолучаются три массива: `P` хранит сами ненулевые значения подряд (строка за строкой, длина $\\text{NNZ}$), `LJ` хранит их номера столбцов (длина $\\text{NNZ}$), а `LI` (длина $n + 1$) хранит для каждой строки $i$ индекс её первого элемента в `P` и `LJ`. Зачем `LI` длиннее числа строк ровно на единицу? Последняя ячейка — это **терминатор** ($\\text{NNZ} + 1$ в 1-индексации или $\\text{NNZ}$ в 0-индексации). Благодаря нему граница ЛЮБОЙ строки — включая самую последнюю — задаётся одной и той же формулой от `LI[i]` до `LI[i+1] - 1` без всякого отдельного `if` для последней строки. А если какая-то строка матрицы полностью состоит из нулей (пустая строка), у неё начало совпадает со следующим началом: `LI[i] == LI[i+1]`, и цикл по её элементам просто ни разу не выполнится.\n\n**CSC (Compressed Sparse Column)** устроен абсолютно зеркально, только сжаты столбцы вместо строк (элементы идут столбец за столбцом, храним номера строк и начала столбцов). Главный вывод лектора: **универсального идеального формата не существует** — если задача чаще обходит строки (умножение матрицы на вектор), берут CSR; если столбцы — CSC; если нужно часто переставлять строки местами без перепаковки памяти, к CSR добавляют 4-й массив концов строк.",
      visual: {
        type: "svg",
        caption: "Разреженный строчный формат CSR (1-индексация со слайдов, 9 ненулевых элементов, пустая 3-я строка `LI[3] = LI[4] = 6` и терминатор `10`)",
        content: `<svg viewBox="0 0 540 250" width="540" height="250" role="img" aria-label="Схема разреженного строчного формата CSR с массивами P, LJ, LI и терминатором">
  <rect x="4" y="4" width="532" height="242" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Заголовок -->
  <text x="270" y="24" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Формат CSR: 5×5, NNZ = 9 (1-индексация, терминатор = 10)</text>

  <!-- Массив индексов k = 1..9 -->
  <text x="46" y="47" fill="#7B8498" font-size="9.5" text-anchor="end">k:</text>
  <text x="77" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">1</text>
  <text x="125" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">2</text>
  <text x="173" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">3</text>
  <text x="221" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">4</text>
  <text x="269" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">5</text>
  <text x="317" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">6</text>
  <text x="365" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">7</text>
  <text x="413" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">8</text>
  <text x="461" y="47" fill="#7B8498" font-size="9.5" text-anchor="middle">9</text>
  <text x="506" y="47" fill="#FCA5A5" font-size="9" font-weight="700" text-anchor="middle">10*</text>

  <!-- Массив P (значения) -->
  <text x="46" y="71" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="end">P:</text>
  <!-- Строка 1 (2 эл): 5, 8 -->
  <rect x="55" y="54" width="44" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="77" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">5</text>
  <rect x="103" y="54" width="44" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="125" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">8</text>
  <!-- Строка 2 (3 эл): 3, 6, 1 -->
  <rect x="151" y="54" width="44" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="173" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">3</text>
  <rect x="199" y="54" width="44" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="221" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">6</text>
  <rect x="247" y="54" width="44" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="269" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">1</text>
  <!-- Строка 4 (2 эл): 4, 2 -->
  <rect x="295" y="54" width="44" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="317" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">4</text>
  <rect x="343" y="54" width="44" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="365" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">2</text>
  <!-- Строка 5 (2 эл): 7, 9 -->
  <rect x="391" y="54" width="44" height="26" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="413" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">7</text>
  <rect x="439" y="54" width="44" height="26" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="461" y="71" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">9</text>
  <!-- Воображаемая граница 10 -->
  <line x1="490" y1="52" x2="490" y2="118" stroke="#F87171" stroke-width="1.6" stroke-dasharray="4 3"/>

  <!-- Массив LJ (столбцы) -->
  <text x="46" y="105" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="end">LJ:</text>
  <rect x="55" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#60A5FA"/>
  <text x="77" y="105" fill="#93C5FD" font-size="11" text-anchor="middle">1</text>
  <rect x="103" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#60A5FA"/>
  <text x="125" y="105" fill="#93C5FD" font-size="11" text-anchor="middle">3</text>
  <rect x="151" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#34D399"/>
  <text x="173" y="105" fill="#6EE7B7" font-size="11" text-anchor="middle">2</text>
  <rect x="199" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#34D399"/>
  <text x="221" y="105" fill="#6EE7B7" font-size="11" text-anchor="middle">4</text>
  <rect x="247" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#34D399"/>
  <text x="269" y="105" fill="#6EE7B7" font-size="11" text-anchor="middle">5</text>
  <rect x="295" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#F59E0B"/>
  <text x="317" y="105" fill="#FCD34D" font-size="11" text-anchor="middle">1</text>
  <rect x="343" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#F59E0B"/>
  <text x="365" y="105" fill="#FCD34D" font-size="11" text-anchor="middle">3</text>
  <rect x="391" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#A78BFA"/>
  <text x="413" y="105" fill="#A78BFA" font-size="11" text-anchor="middle">2</text>
  <rect x="439" y="88" width="44" height="26" rx="4" fill="#161b26" stroke="#A78BFA"/>
  <text x="461" y="105" fill="#A78BFA" font-size="11" text-anchor="middle">5</text>

  <!-- Подписи диапазонов строк -->
  <text x="101" y="129" fill="#93C5FD" font-size="9.5" text-anchor="middle">стр. 1 (1..2)</text>
  <text x="221" y="129" fill="#6EE7B7" font-size="9.5" text-anchor="middle">стр. 2 (3..5)</text>
  <text x="341" y="129" fill="#FCD34D" font-size="9.5" text-anchor="middle">стр. 4 (6..7)</text>
  <text x="437" y="129" fill="#A78BFA" font-size="9.5" text-anchor="middle">стр. 5 (8..9)</text>

  <!-- Массив LI (длина n + 1 = 6) -->
  <text x="46" y="179" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="end">LI:</text>
  <rect x="55" y="160" width="66" height="28" rx="5" fill="#1c2231" stroke="#60A5FA"/>
  <text x="88" y="179" fill="#93C5FD" font-size="12" font-weight="700" text-anchor="middle">1</text>
  <text x="88" y="201" fill="#9CA3AF" font-size="9.5" text-anchor="middle">стр. 1</text>

  <rect x="131" y="160" width="66" height="28" rx="5" fill="#1c2231" stroke="#34D399"/>
  <text x="164" y="179" fill="#6EE7B7" font-size="12" font-weight="700" text-anchor="middle">3</text>
  <text x="164" y="201" fill="#9CA3AF" font-size="9.5" text-anchor="middle">стр. 2</text>

  <rect x="207" y="160" width="66" height="28" rx="5" fill="#161b26" stroke="#F87171" stroke-dasharray="4 2" stroke-width="1.4"/>
  <text x="240" y="179" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">6</text>
  <text x="240" y="201" fill="#FCA5A5" font-size="9.5" font-weight="700" text-anchor="middle">стр. 3 (пуста!)</text>

  <rect x="283" y="160" width="66" height="28" rx="5" fill="#1c2231" stroke="#F59E0B"/>
  <text x="316" y="179" fill="#FCD34D" font-size="12" font-weight="700" text-anchor="middle">6</text>
  <text x="316" y="201" fill="#9CA3AF" font-size="9.5" text-anchor="middle">стр. 4</text>

  <rect x="359" y="160" width="66" height="28" rx="5" fill="#1c2231" stroke="#A78BFA"/>
  <text x="392" y="179" fill="#A78BFA" font-size="12" font-weight="700" text-anchor="middle">8</text>
  <text x="392" y="201" fill="#9CA3AF" font-size="9.5" text-anchor="middle">стр. 5</text>

  <rect x="435" y="160" width="84" height="28" rx="5" fill="#161b26" stroke="#F87171" stroke-width="1.6"/>
  <text x="477" y="179" fill="#FCA5A5" font-size="12" font-weight="700" text-anchor="middle">10</text>
  <text x="477" y="201" fill="#FCA5A5" font-size="9.5" font-weight="700" text-anchor="middle">терминатор</text>

  <!-- Стрелки от LI к началу диапазонов в LJ -->
  <line x1="88" y1="160" x2="77" y2="136" stroke="#60A5FA" stroke-width="1.3"/>
  <line x1="164" y1="160" x2="173" y2="136" stroke="#34D399" stroke-width="1.3"/>
  <line x1="316" y1="160" x2="317" y2="136" stroke="#F59E0B" stroke-width="1.3"/>
  <line x1="392" y1="160" x2="413" y2="136" stroke="#A78BFA" stroke-width="1.3"/>
  <line x1="477" y1="160" x2="490" y2="122" stroke="#F87171" stroke-width="1.3" stroke-dasharray="3 2"/>

  <rect x="18" y="213" width="504" height="24" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="270" y="229" fill="#9CA3AF" font-size="10" text-anchor="middle">Пустая строка 3: LI[3] == LI[4] == 6 → цикл k = 6..5 делает 0 итераций. В 0-индексации терминатор = NNZ = 9.</text>
</svg>`
      },
      formal:
        "**Формат CSR (Compressed Sparse Row)** для матрицы $n \\times m$ с $\\text{NNZ}$ ненулевыми элементами состоит из $3$ массивов:\n" +
        "- `P` (длина $\\text{NNZ}$) — значения ненулевых элементов, выписанные построчно;\n" +
        "- `LJ` (длина $\\text{NNZ}$) — номера столбцов для каждого элемента из `P`;\n" +
        "- `LI` (длина $n + 1$) — индекс начала каждой строки в `P` и `LJ`, плюс последний элемент-**терминатор**:\n" +
        "$$\\text{LI}[n + 1] = \\text{NNZ} + 1 \\;\\text{(1-индексация)}, \\qquad \\text{LI}[n] = \\text{NNZ} \\;\\text{(0-индексация)}$$\n\n" +
        "**Память CSR:** $M_{\\text{CSR}} = 2 \\cdot \\text{NNZ} + (n + 1)$ скалярных ячеек (против $3 \\cdot \\text{NNZ}$ в COO).\n\n" +
        "**Алгоритм чтения $A[i][j]$:**\n" +
        "1. Пробегаем `k` от `LI[i]` до `LI[i + 1] - 1` (включительно).\n" +
        "2. Если `LJ[k] == j` — возвращаем `P[k]`.\n" +
        "3. Если цикл закончился без совпадения — возвращаем `0` (удачное совпадение: `0` одновременно означает «элемент не найден» и реальное значение ячейки).\n\n" +
        "**Вариации и CSC:**\n" +
        "- **Сортировка внутри строк** по возрастанию `LJ[k]` ускоряет поиск до $O(\\log(\\text{длина строки}))$, но каждая вставка нового элемента сдвигает все $3$ массива за $O(\\text{NNZ})$.\n" +
        "- **4-й массив концов строк** (`LI_end`) позволяет менять строки местами обменом двух чисел в `LI` и `LI_end` без перепаковки массивов `P` и `LJ`.\n" +
        "- **CSC (Compressed Sparse Column):** точный двойник CSR по столбцам — значения идут по столбцам, `LI` хранит номера строк, `LJ` (длины $m + 1$) — начала столбцов и терминатор.",
      symbolLegend: [
        { symbol: "`P`, `LJ`", meaning: "параллельные массивы длины $\\text{NNZ}$: ненулевые значения и их номера столбцов" },
        { symbol: "`LI`", meaning: "массив указателей на начало каждой строки длиной $n + 1$ (с терминатором в конце)" },
        { symbol: "`LI[i] == LI[i+1]`", meaning: "признак полностью нулевой (пустой) $i$-й строки матрицы" },
        { symbol: "CSR / CSC", meaning: "сжатие по строкам (Row) / сжатие по столбцам (Column)" }
      ],
      workedExample: {
        title: "Поиск $A[2, 4]$, $A[3, 2]$ и $A[5, 5]$ по массивам CSR со схемы (1-индексация)",
        problem:
          "Даны массивы (1-индексация): `P = [5, 8, 3, 6, 1, 4, 2, 7, 9]`, `LJ = [1, 3, 2, 4, 5, 1, 3, 2, 5]`, `LI = [1, 3, 6, 6, 8, 10]`. Найти $A[2, 4]$, $A[3, 2]$ и $A[5, 5]$ и перевести `LI` в 0-индексацию для Си.",
        answer:
          "$A[2, 4] = 6$, $A[3, 2] = 0$ (строка пуста), $A[5, 5] = 9$. В 0-индексации: `LI = [0, 2, 5, 5, 7, 9]`."
      },
      steps: [
        {
          action: "Ищем $A[2, 4]$: берём границы $2$-й строки `LI[2] = 3` и `LI[3] - 1 = 6 - 1 = 5`. Перебираем `k = 3, 4, 5` в `LJ`: `LJ[3] = 2`, `LJ[4] = 4` (совпало!) $\\to$ возвращаем `P[4] = 6`.",
          why: "В массиве `LI` две соседние ячейки `LI[i]` и `LI[i+1]` всегда задают полуинтервал индексов `[LI[i], LI[i+1])` текущей строки."
        },
        {
          action: "Ищем $A[3, 2]$: границы $3$-й строки от `LI[3] = 6` до `LI[4] - 1 = 6 - 1 = 5`. Так как `6 > 5`, цикл делает `0` итераций и функция сразу возвращает `0`.",
          why: "Равенство `LI[3] == LI[4]` кодирует пустую $3$-ю строку без единого специального кода ошибки."
        },
        {
          action: "Ищем $A[5, 5]$: границы последней $5$-й строки от `LI[5] = 8` до `LI[6] - 1 = 10 - 1 = 9`. Проверяем `k = 8` (`LJ[8] = 2`), `k = 9` (`LJ[9] = 5`, совпало!) $\\to$ возвращаем `P[9] = 9`.",
          why: "Здесь сработал терминатор `LI[6] = 10 = NNZ + 1`: без него чтение `LI[6]` вышло бы за границу массива."
        },
        {
          action: "Переводим `LI` и `LJ` в 0-индексацию для Си (вычитаем $1$ из каждого индекса): `LJ_0 = [0, 2, 1, 3, 4, 0, 2, 1, 4]`, `LI_0 = [0, 2, 5, 5, 7, 9]`. В Си цикл пишется стандартно: `for (int k = LI[i]; k < LI[i + 1]; ++k)`.",
          why: "В Си полуинтервал `[LI[i], LI[i + 1])` со строгим `<` избавляет от вычитания единицы, а терминатор в ячейке `LI[n]` равен ровно `NNZ = 9`."
        }
      ],
      traps: [
        {
          title: "Забыть выделить $n + 1$ ячейку под `LI` и оставить его длиной $n$",
          detail: "Тогда на последней строке `i = n - 1` обращение `LI[i + 1]` прочитает мусор за концом массива. Всегда выделяй `LI` размера `n + 1` и записывай `LI[n] = nnz` (в 0-индексации) или `LI[n + 1] = nnz + 1` (в 1-индексации)."
        },
        {
          title: "Пытаться массово вставлять новые ненулевые элементы прямо в готовый CSR",
          detail: "Вставка одного элемента в 1-ю строку сдвигает почти весь массив `P`, весь `LJ` и требует прибавить `+1` ко всем последующим значениям в `LI`. Поэтому матрицу сначала собирают в COO или списке строк, а в CSR переводят уже для быстрых вычислений."
        }
      ],
      selfCheck: {
        question: "В CSR (0-индексация) массив `LI = [0, 4, 4, 7, 7, 10]`. Сколько строк и сколько ненулевых элементов в матрице, и какие строки (с нуля) полностью пустые?",
        answer: "Длина `LI` равна $6$, значит строк $n = 6 - 1 = 5$. Терминатор `LI[5] = 10`, значит $\\text{NNZ} = 10$. Пустые строки: строка `1` (`LI[1] == LI[2] == 4`) и строка `3` (`LI[3] == LI[4] == 7`)."
      }
    },
    {
      id: "algo-05-c5",
      kind: "algorithm",
      title: "Структурно симметричные матрицы (формат из 5 массивов)",
      intuition:
        "В линейной алгебре мы привыкли к обычной симметричной матрице, где $a_{ij} = a_{ji}$ — числа по обе стороны от главной диагонали буквально равны. Но в задачах на графах и сетках часто встречается более хитрая ситуация: **структурно симметричная матрица**. В ней симметричны только сами **позиции нулей и ненулей**: если есть ненулевой элемент в клетке $(i, j)$, то гарантированно есть ненулевой элемент и в зеркальной клетке $(j, i)$, однако сами числа могут быть разными (например, дорога из города $A$ в $B$ стоит $2$, а обратно из $B$ в $A$ — $1$, но если дороги нет в одну сторону, её нет и в другую).\n\nКак сэкономить память на индексах в таком случае? Раз значения разные, хранить только одну половинку значений нельзя — придётся сохранить главную диагональ (`AD`), верхний треугольник (`AU`, обходим по строкам) и нижний треугольник (`AL`, обходим по столбцам). Но вот **индексные массивы `LJ` и `LI` можно хранить всего ОДИН раз на обе половинки сразу**! Почему это работает? Потому что если мы обходим верхний треугольник по строкам (`AU`), а нижний — по столбцам (`AL`), то каждый $k$-й элемент в `AU` на позиции $(i, j)$ стоит ровно в паре с $k$-м элементом в `AL` на зеркальной позиции $(j, i)$. Поэтому столбец $j$ для верхнего треугольника из `LJ[k]` одновременно является номером строки $i$ для нижнего треугольника, а начала строк верхнего треугольника в `LI` совпадают с началами столбцов нижнего!\n\nВ результате вместо того чтобы дублировать массив индексов `LJ` для обеих половинок, мы храним 5 массивов: `AD`, `AU`, `AL` и общие `LJ`, `LI`. А чтение элемента $A[i][j]$ естественно распадается на три ветки: на диагонали ($i = j$) сразу берём `AD[i]` за $O(1)$; выше диагонали ($i < j$) ищем столбец $j$ в строке $i$ и берём значение из `AU`; ниже диагонали ($i > j$) меняем роли индексов — ищем строку $i$ в столбце $j$ по тем же `LI`/`LJ` и берём значение из `AL`.",
      visual: {
        type: "svg",
        caption: "Структурно симметричная матрица $5 \\times 5$: главная диагональ `AD`, верхний треугольник по строкам `AU = [2,1,9,1]`, нижний по столбцам `AL = [1,5,4,4]` и общие `LJ`/`LI` (1-индексация, терминатор `5`)",
        content: `<svg viewBox="0 0 540 256" width="540" height="256" role="img" aria-label="Структурно симметричная матрица и 5 массивов AD, AU, AL, LJ, LI">
  <rect x="4" y="4" width="532" height="248" rx="10" fill="#0d111a" stroke="#262e40"/>

  <!-- Левая часть: матрица S 5x5 -->
  <text x="116" y="23" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Матрица S (5×5)</text>
  <text x="116" y="37" fill="#9CA3AF" font-size="9.5" text-anchor="middle">S[i,j] ≠ 0 ⇔ S[j,i] ≠ 0 (разные числа)</text>

  <!-- Row 1: 3, 2, 0, 1, 0 -->
  <rect x="26" y="46" width="33" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="42.5" y="63" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <rect x="62" y="46" width="33" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="78.5" y="63" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="98" y="46" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="114.5" y="63" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="134" y="46" width="33" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="150.5" y="63" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="170" y="46" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="186.5" y="63" fill="#7B8498" font-size="10" text-anchor="middle">0</text>

  <!-- Row 2: 1, 7, 0, 0, 9 -->
  <rect x="26" y="75" width="33" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="42.5" y="92" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="62" y="75" width="33" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="78.5" y="92" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">7</text>
  <rect x="98" y="75" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="114.5" y="92" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="134" y="75" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="150.5" y="92" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="170" y="75" width="33" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="186.5" y="92" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">9</text>

  <!-- Row 3: 0, 0, 6, 0, 0 -->
  <rect x="26" y="104" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="42.5" y="121" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="62" y="104" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="78.5" y="121" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="98" y="104" width="33" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="114.5" y="121" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">6</text>
  <rect x="134" y="104" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="150.5" y="121" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="170" y="104" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="186.5" y="121" fill="#7B8498" font-size="10" text-anchor="middle">0</text>

  <!-- Row 4: 5, 0, 0, 8, 1 -->
  <rect x="26" y="133" width="33" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="42.5" y="150" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="62" y="133" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="78.5" y="150" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="98" y="133" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="114.5" y="150" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="134" y="133" width="33" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="150.5" y="150" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">8</text>
  <rect x="170" y="133" width="33" height="26" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="186.5" y="150" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>

  <!-- Row 5: 0, 4, 0, 4, 2 -->
  <rect x="26" y="162" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="42.5" y="179" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="62" y="162" width="33" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="78.5" y="179" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="98" y="162" width="33" height="26" rx="4" fill="#161b26" stroke="#262e40"/>
  <text x="114.5" y="179" fill="#7B8498" font-size="10" text-anchor="middle">0</text>
  <rect x="134" y="162" width="33" height="26" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="150.5" y="179" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="170" y="162" width="33" height="26" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="186.5" y="179" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">2</text>

  <!-- Правая часть: 5 массивов -->
  <text x="380" y="23" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Хранение в 5 массивах (1-инд.)</text>

  <!-- AD -->
  <text x="256" y="59" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="end">AD:</text>
  <rect x="264" y="42" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="283" y="58" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <rect x="306" y="42" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="325" y="58" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">7</text>
  <rect x="348" y="42" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="367" y="58" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">6</text>
  <rect x="390" y="42" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="409" y="58" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">8</text>
  <rect x="432" y="42" width="38" height="24" rx="4" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B"/>
  <text x="451" y="58" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <text x="478" y="58" fill="#9CA3AF" font-size="9.5">i = j</text>

  <!-- AU -->
  <text x="256" y="93" fill="#6EE7B7" font-size="10.5" font-weight="700" text-anchor="end">AU:</text>
  <rect x="264" y="76" width="44" height="24" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="286" y="92" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="312" y="76" width="44" height="24" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="334" y="92" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="360" y="76" width="44" height="24" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="382" y="92" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">9</text>
  <rect x="408" y="76" width="44" height="24" rx="4" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399"/>
  <text x="430" y="92" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <text x="462" y="92" fill="#9CA3AF" font-size="9.5">i &lt; j (стр.)</text>

  <!-- AL -->
  <text x="256" y="125" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="end">AL:</text>
  <rect x="264" y="108" width="44" height="24" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="286" y="124" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="312" y="108" width="44" height="24" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="334" y="124" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="360" y="108" width="44" height="24" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="382" y="124" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="408" y="108" width="44" height="24" rx="4" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA"/>
  <text x="430" y="124" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <text x="462" y="124" fill="#9CA3AF" font-size="9.5">i &gt; j (стлб.)</text>

  <!-- Общий LJ -->
  <text x="256" y="159" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="end">LJ:</text>
  <rect x="264" y="142" width="44" height="24" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="286" y="158" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">2</text>
  <rect x="312" y="142" width="44" height="24" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="334" y="158" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="360" y="142" width="44" height="24" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="382" y="158" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="408" y="142" width="44" height="24" rx="4" fill="#1c2231" stroke="#A78BFA"/>
  <text x="430" y="158" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <text x="462" y="158" fill="#A78BFA" font-size="9.5">общий!</text>

  <!-- Общий LI -->
  <text x="256" y="193" fill="#E5E7EB" font-size="10.5" font-weight="700" text-anchor="end">LI:</text>
  <rect x="264" y="176" width="36" height="24" rx="4" fill="#1c2231" stroke="#475569"/>
  <text x="282" y="192" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">1</text>
  <rect x="304" y="176" width="36" height="24" rx="4" fill="#1c2231" stroke="#475569"/>
  <text x="322" y="192" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">3</text>
  <rect x="344" y="176" width="36" height="24" rx="4" fill="#1c2231" stroke="#475569"/>
  <text x="362" y="192" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="384" y="176" width="36" height="24" rx="4" fill="#1c2231" stroke="#475569"/>
  <text x="402" y="192" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">4</text>
  <rect x="424" y="176" width="36" height="24" rx="4" fill="#1c2231" stroke="#475569"/>
  <text x="442" y="192" fill="#E5E7EB" font-size="11" font-weight="700" text-anchor="middle">5</text>
  <rect x="464" y="176" width="44" height="24" rx="4" fill="#161b26" stroke="#F87171" stroke-width="1.5"/>
  <text x="486" y="192" fill="#FCA5A5" font-size="11" font-weight="700" text-anchor="middle">5*</text>

  <!-- Подпись внизу -->
  <rect x="18" y="214" width="504" height="26" rx="6" fill="#161b26" stroke="#262e40"/>
  <text x="270" y="231" fill="#9CA3AF" font-size="10" text-anchor="middle">Зеркальные пары: AU[1]=S[1,2]=2 ↔ AL[1]=S[2,1]=1; AU[2]=S[1,4]=1 ↔ AL[2]=S[4,1]=5; 5* — терминатор</text>
</svg>`
      },
      formal:
        "Квадратная матрица $A$ ($n \\times n$) называется **структурно симметричной**, если симметричен её портрет ненулевых элементов:\n" +
        "$$a_{ij} \\ne 0 \\iff a_{ji} \\ne 0 \\qquad (\\text{при этом допустимо } a_{ij} \\ne a_{ji})$$\n\n" +
        "**Сжатый формат из 5 массивов** (пусть $m_u$ — число ненулей строго выше главной диагонали):\n" +
        "1. `AD` (длина $n$) — элементы главной диагонали $a_{ii}$.\n" +
        "2. `AU` (длина $m_u$) — ненулевые элементы **верхнего** треугольника ($i < j$), записанные **по строкам**.\n" +
        "3. `AL` (длина $m_u$) — ненулевые элементы **нижнего** треугольника ($i > j$), записанные **по столбцам**.\n" +
        "4. `LJ` (длина $m_u$) — общий массив индексов: номер столбца $j$ для `AU[k]` и одновременно номер строки $i$ для `AL[k]`.\n" +
        "5. `LI` (длина $n + 1$) — общий массив начал строк для `AU` (и столбцов для `AL`) + терминатор $m_u + 1$ (в 1-индексации) или $m_u$ (в 0-индексации).\n\n" +
        "**Алгоритм доступа к $A[i, j]$:**\n" +
        "$$A[i, j] = \\begin{cases} \\text{AD}[i], & \\text{если } i = j, \\\\ \\text{поиск } j \\text{ в } \\text{LJ}[\\text{LI}[i]..\\text{LI}[i+1]-1] \\to \\text{AU}[k] \\text{ (или } 0\\text{)}, & \\text{если } i < j, \\\\ \\text{поиск } i \\text{ в } \\text{LJ}[\\text{LI}[j]..\\text{LI}[j+1]-1] \\to \\text{AL}[k] \\text{ (или } 0\\text{)}, & \\text{если } i > j. \\end{cases}$$",
      symbolLegend: [
        { symbol: "`AD`", meaning: "массив главной диагонали длиной $n$" },
        { symbol: "`AU`, `AL`", meaning: "верхний треугольник (по строкам) и нижний треугольник (по столбцам), длина каждого $m_u$" },
        { symbol: "`LJ`, `LI`", meaning: "единые индексные массивы на обе половинки (терминатор в `LI` равен $m_u + 1$ в 1-инд.)" },
        { symbol: "$m_u$", meaning: "число ненулевых элементов строго выше (и столько же строго ниже) главной диагонали" }
      ],
      workedExample: {
        title: "Чтение элементов $S[2, 2]$, $S[2, 5]$, $S[4, 1]$ и $S[3, 5]$ из 5 массивов со схемы (1-индексация)",
        problem:
          "Даны массивы (1-индексация): `AD = [3, 7, 6, 8, 2]`, `AU = [2, 1, 9, 1]`, `AL = [1, 5, 4, 4]`, `LJ = [2, 4, 5, 5]`, `LI = [1, 3, 4, 4, 5, 5]`. Найти $S[2, 2]$, $S[2, 5]$, $S[4, 1]$ и $S[3, 5]$.",
        answer: "$S[2, 2] = 7$, $S[2, 5] = 9$, $S[4, 1] = 5$, $S[3, 5] = 0$."
      },
      steps: [
        {
          action: "Для $S[2, 2]$ сравниваем $i = j = 2 \\implies$ сразу берём `AD[2] = 7`.",
          why: "Вся главная диагональ вынесена в отдельный массив `AD`, доступ к ней занимает $O(1)$."
        },
        {
          action: "Для $S[2, 5]$ видим $i = 2 < j = 5$ (верхний треугольник). Диапазон в `LI`: от `LI[2] = 3` до `LI[3] - 1 = 3` (один индекс `k = 3`). Проверяем `LJ[3] == 5` (совпало!) $\\to$ берём `AU[3] = 9`.",
          why: "Для $i < j$ идём по строке $i$ в массиве верхнего треугольника `AU`."
        },
        {
          action: "Для $S[4, 1]$ видим $i = 4 > j = 1$ (нижний треугольник). Меняем роли: берём границы по $j = 1$ от `LI[1] = 1` до `LI[2] - 1 = 2` (`k = 1, 2`) и ищем в `LJ` число $i = 4$. `LJ[1] = 2`, `LJ[2] = 4` (совпало!) $\\to$ берём `AL[2] = 5`.",
          why: "В нижнем треугольнике `AL` записан по столбцам, поэтому внешний индекс — номер столбца $j$, а в `LJ` лежит номер строки $i$."
        },
        {
          action: "Для $S[3, 5]$ ($i = 3 < j = 5$) смотрим `LI[3] = 4` и `LI[4] - 1 = 3`: диапазон пуст (`4 > 3`) $\\to$ сразу возвращаем `0`.",
          why: "В $3$-й строке нет ненулевых элементов правее диагонали, о чём говорит `LI[3] == LI[4]`."
        }
      ],
      traps: [
        {
          title: "Записывать `AL` тоже по строкам вместо столбцов",
          detail: "Если записать `AL` по строкам, порядок элементов в `AL` перестанет зеркально соответствовать `AU`, и общий массив `LJ` сломается! Правило железное: `AU` — по строкам, `AL` — по столбцам (либо наоборот, оба симметрично)."
        },
        {
          title: "Забыть поменять местами $i$ и $j$ в ветке $i > j$",
          detail: "В ветке $i > j$ диапазон берётся по столбцу `LI[j]..LI[j+1]-1`, а внутри `LJ[k]` ищется номер строки `i`. Если по инерции взять `LI[i]`, индекс укажет не на ту часть матрицы."
        }
      ],
      selfCheck: {
        question: "Если матрица не только структурно, но и полностью симметрична ($a_{ij} = a_{ji}$), какой из 5 массивов можно просто выбросить?",
        answer: "Массив `AL` (так как `AL[k]` будет точной копией `AU[k]`). Остаются $4$ массива: `AD`, `AU`, `LJ`, `LI`, а в ветке $i > j$ просто ищем пару `(j, i)` в `AU`."
      }
    },
    {
      id: "algo-05-c6",
      kind: "trap",
      title: "Ловушка плотности (20–40%), цена сжатия и реальная практика",
      intuition:
        "После знакомства с COO, DIA и CSR легко поймать иллюзию: «разреженные форматы круче обычного массива, буду использовать их всегда!». На деле у любого сжатия есть две тяжёлые цены. Первая — **сложность кода и скорость доступа**: в обычном двумерном массиве `A[i][j]` вычисляется за одно сложение и умножение (`*(A + i*m + j)`), процессор отлично предсказывает адреса и держит соседние ячейки в быстром кэше. В CSR или COO чтение одной ячейки превращается в косвенные переходы по нескольким массивам и цикл поиска — это медленнее в разы.\n\nВторая цена — **ловушка плотности**. Каждый ненулевой элемент в сжатом формате тащит за собой служебные индексы: в COO на $1$ значение приходится $2$ индекса (всего $3$ числа на элемент), в CSR — $1$ индекс плюс массив `LI` (около $2$ чисел на элемент). Пока ненулей $1\\%$ или $5\\%$, мы экономим память в десятки раз. Но как только заполнение матрицы вырастает примерно до **$20\\text{–}40\\%$**, служебные массивы индексов и накладные расходы полностью съедают выигрыш! Например, для CSR при $50\\%$ ненулей $2 \\cdot (0{,}5 n^2) = n^2$ — памяти уходит столько же, сколько на обычный двумерный массив, но при этом доступ стал медленнее, а вставка мучительной.\n\nИ ещё одна важная мысль из практики, которую подчеркнул лектор: в реальной промышленной разработке — 3D-графике, компьютерном зрении, научном моделировании и машинном обучении — программисты почти никогда не пишут свои велосипеды для умножения разреженных матриц с нуля. Для этого используют годами вылизанные и аппаратно оптимизированные библиотеки линейной алгебры уровня **BLAS / LAPACK** (и построенные на них `Eigen`, `Intel MKL`, `SciPy.sparse`, `cuSPARSE`), но понимать устройство CSR/DIA/COO всё равно необходимо, чтобы грамотно выбрать формат внутри библиотеки и не уронить производительность.",
      formal:
        "Пусть доля ненулевых элементов (плотность заполнения) равна $\\rho = \\dfrac{\\text{NNZ}}{n \\cdot m} \\in [0, 1]$, а размер значения и индекса одинаковы ($s_{\\text{val}} = s_{\\text{idx}}$). Сравним объём памяти сжатого формата с плотным $n \\times m$ массивом ($M_{\\text{dense}} = n \\cdot m$):\n" +
        "- **COO выгоден**, только пока $3 \\cdot \\text{NNZ} < n \\cdot m \\iff \\rho < \\dfrac{1}{3} \\approx 33{,}3\\%$.\n" +
        "- **CSR выгоден**, только пока $2 \\cdot \\text{NNZ} + (n + 1) < n \\cdot m \\iff \\rho < \\dfrac{1}{2} - \\dfrac{n+1}{2nm} \\approx 50\\%$ (по чистой памяти), а с учётом проигрыша в скорости, выравнивания и кэша практический порог переключения на плотный массив — **$20\\text{–}40\\%$**.\n\n" +
        "**Сводка выбора формата по структуре данных:**\n" +
        "- Сплошная полоса у диагонали $\\to$ **ленточный** ($O(1)$ доступ, без индексов).\n" +
        "- Несколько редких диагоналей $\\to$ **DIA**.\n" +
        "- Произвольное заполнение, обход по строкам / столбцам $\\to$ **CSR / CSC**.\n" +
        "- Зеркальный портрет ненулей ($a_{ij} \\ne 0 \\iff a_{ji} \\ne 0$) $\\to$ **5 массивов** (`AD, AU, AL, LJ, LI`).\n" +
        "- Плотность $\\rho \\gtrsim 30\\text{–}40\\%$ или частые случайные записи $\\to$ **обычный плотный 2D-массив**.",
      symbolLegend: [
        { symbol: "$\\rho = \\text{NNZ}/(nm)$", meaning: "плотность заполнения матрицы (доля ненулевых элементов)" },
        { symbol: "$M_{\\text{dense}}$", meaning: "память обычного двумерного массива $n \\times m$" },
        { symbol: "BLAS", meaning: "Basic Linear Algebra Subprograms — стандартный низкоуровневый интерфейс высокопроизводительных библиотек линейной алгебры" }
      ],
      workedExample: {
        title: "Точка безубыточности COO и CSR при хранении `double` ($8$ байт) и `int` ($4$ байта)",
        problem:
          "Матрица $1000 \\times 1000$ хранит числа `double` ($8$ байт), а индексы — `int` ($4$ байта). При какой плотности $\\rho$ (в процентах) форматы COO и CSR начнут занимать **больше** памяти, чем обычный плотный массив?",
        answer:
          "COO проиграет плотному массиву при $\\rho > 50\\%$, а CSR — при $\\rho > 66{,}6\\%$ (а если значения `float` по $4$ байта, то уже при $33{,}3\\%$ и $50\\%$!)."
      },
      steps: [
        {
          action: "Считаем память плотного массива из `double`: $M_{\\text{dense}} = 1000 \\cdot 1000 \\cdot 8 = 8\\,000\\,000$ байт ($8\\text{ МБ}$).",
          why: "Каждая ячейка `double` занимает ровно $8$ байт."
        },
        {
          action: "Для COO на $1$ ненулевой элемент уходит $8\\text{ (val)} + 4\\text{ (row)} + 4\\text{ (col)} = 16$ байт. Приравниваем: $16 \\cdot \\text{NNZ} = 8\\,000\\,000 \\implies \\text{NNZ} = 500\\,000$, то есть $\\rho = 50\\%$.",
          why: "Один элемент COO стоит ровно в $2$ раза дороже ячейки плотного массива из `double` ($16$ против $8$ байт)."
        },
        {
          action: "Для CSR на $1$ ненулевой элемент уходит $8\\text{ (P)} + 4\\text{ (LJ)} = 12$ байт, плюс `LI` занимает $1001 \\cdot 4 = 4004$ байта. Решаем $12 \\cdot \\text{NNZ} + 4004 = 8\\,000\\,000 \\implies \\text{NNZ} \\approx 666\\,333$ ($\\rho \\approx 66{,}6\\%$).",
          why: "Если же значения — это `int` или `float` по $4$ байта (или 1-байтовые флаги `0`/`1`, как в Игре «Жизнь»!), то $1$ элемент COO стоит $12$ байт против $4$ (или $9$ байт против $1$!) — и точка безубыточности падает до $33\\%$ (или даже $11\\%$ для `char`)."
        },
        {
          action: "Делаем практический вывод: при `float`/`int` и заполнении $25\\text{–}40\\%$ выигрыш по памяти уже невелик, а проигрыш в скорости и простоте кода значительный, поэтому на практике переходят на обычный двумерный массив.",
          why: "Экономия памяти оценивается всегда в байтах с учётом реального `sizeof` значений и индексов, а не только в штуках ячеек."
        }
      ],
      traps: [
        {
          title: "Сравнивать память по числу элементов, забыв про `sizeof` в байтах",
          detail: "Если матрица булева (1 байт `uint8_t` на клетку, как поле Игры «Жизнь»), а индексы — `int` по $4$ байта, то одна запись COO займёт $1 + 4 + 4 = 9$ байт (в 9 раз больше клетки плотной сетки!). Значит, COO для булевой сетки выгоден только при заполнении меньше $1/9 \\approx 11\\%$."
        },
        {
          title: "Пытаться обогнать BLAS/LAPACK самописным тройным циклом на Си",
          detail: "Библиотеки уровня BLAS используют блочное разбиение под L1/L2-кэш процессора, SIMD-векторизацию (AVX/NEON) и многопоточность — наивный код проигрывает им в $10\\text{–}100$ раз."
        }
      ],
      selfCheck: {
        question: "Почему при заполнении матрицы из `int` на $35\\%$ формат COO хуже обычного 2D-массива сразу по ДВУМ параметрам?",
        answer: "1) По памяти: $3 \\cdot 0{,}35\\,n^2 = 1{,}05\\,n^2 > n^2$ — COO занимает на $5\\%$ БОЛЬШЕ памяти, чем плотный массив; 2) По скорости: чтение элемента занимает $O(\\text{NNZ})$ или $O(\\log \\text{NNZ})$ вместо $O(1)$."
      }
    },
    {
      id: "algo-05-c7",
      kind: "algorithm",
      title: "Практика: Игра «Жизнь» Конвея, Глайдер и граничный нюанс",
      intuition:
        "Чтобы увидеть разреженные матрицы в живом деле (и как идею для лабораторной), разберём знаменитый клеточный автомат Джона Конвея — **Игру «Жизнь» (Conway's Game of Life)**. Представь игровое поле $1000 \\times 1000$ клеток (миллион ячеек), где каждая клетка либо **живая (`1`)**, либо **мёртвая (`0`)**. В типичном эксперименте живых клеток на всём поле всего несколько десятков или сотен, а $99{,}9\\%$ поля — нули. Это идеальная разреженная матрица: бессмысленно каждый ход вложенным циклом обходить миллион пустых клеток, когда судьба следующего поколения зависит только от живых клеток и их ближайших соседей.\n\nПравила перехода от поколения $t$ к поколению $t + 1$ предельно просты (у каждой клетки ровно **8 соседей** — по горизонтали, вертикали и диагоналям, и все клетки обновляются **одновременно** по состоянию на шаге $t$): если мёртвая клетка (`0`) имеет ровно $3$ живых соседа — она оживает (`1`); если живая клетка (`1`) имеет $2$ или $3$ живых соседа — она выживает (`1`); во всех остальных случаях (меньше $2$ — «одиночество», больше $3$ — «перенаселение») клетка становится мёртвой (`0`). Из этих трёх строчек рождается удивительная сложность: существуют **глайдеры (планеры)** — маленькая фигура из $5$ клеток, которая за $4$ шага возвращает свою исходную форму, но сдвинутую на $1$ клетку по диагонали вниз-вправо, и так бесконечно «ползёт» по полю. Более того, существуют **пушки глайдеров** (бесконечно порождающие новые глайдеры) и доказано, что Игра «Жизнь» **полна по Тьюрингу** — из потоков глайдеров можно собрать логические вентили, память, полноценный процессор и даже запустить внутри «Жизни» саму Игру «Жизнь»!\n\nНо здесь же всплывает тонкий **граничный нюанс** всех изученных выше форматов: COO, ленточный формат, DIA и CSR/CSC жёстко привязаны к фиксированному верхнему левому углу $(0, 0)$ и конечным размерам $n \\times n$. Как только наш глайдер долетит до края $1000 \\times 1000$ или захочет уйти в отрицательные координаты на бесконечном поле, стандартная индексация `0..n-1` перестаёт работать — приходится либо заворачивать поле в тор (через остаток `% n`), либо уходить от матричных индексов к хеш-таблице / словарю координат `(x, y)` со знаковыми целыми.",
      visual: {
        type: "svg",
        caption: "4 шага эволюции Глайдера ($t = 0 \\to 4$) на сетке $5 \\times 5$: на 4-м шаге исходная фигура полностью восстанавливается со сдвигом на $(+1, +1)$ относительно опорного крестика $(0, 0)$",
        content: `<svg viewBox="0 0 540 218" width="540" height="218" role="img" aria-label="4 шага эволюции Глайдера в Игре Жизнь Конвея со сдвигом на 1 клетку по диагонали">
  <rect x="4" y="4" width="532" height="210" rx="10" fill="#0d111a" stroke="#262e40"/>
  <text x="270" y="23" fill="#E5E7EB" font-size="11.5" font-weight="700" text-anchor="middle">Трассировка Глайдера: 4 итерации → сдвиг (+1 строка, +1 столбец)</text>

  <!-- Макро-схема: 5 сеток 5x5 по 80x80 (шаг клетки 16px), x-старт: 18, 124, 230, 336, 442; y-старт: 48 -->
  <!-- === t = 0: (0,1), (1,2), (2,0), (2,1), (2,2) === -->
  <text x="58" y="42" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">t = 0</text>
  <rect x="18" y="48" width="80" height="80" fill="#161b26" stroke="#475569"/>
  <!-- Сетка 5x5 -->
  <path d="M34,48 V128 M50,48 V128 M66,48 V128 M82,48 V128 M18,64 H98 M18,80 H98 M18,96 H98 M18,112 H98" stroke="#1e2636" stroke-width="1"/>
  <!-- Опорная точка (0,0) -->
  <circle cx="26" cy="56" r="2.2" fill="#F87171"/>
  <!-- Живые клетки t=0 -->
  <rect x="35" y="49" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="51" y="65" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="19" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="35" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="51" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <text x="58" y="143" fill="#9CA3AF" font-size="9" text-anchor="middle">старт (0,0)</text>

  <!-- Стрелка 0->1 -->
  <text x="111" y="92" fill="#7B8498" font-size="13" text-anchor="middle">→</text>

  <!-- === t = 1: (1,0), (1,2), (2,1), (2,2), (3,1) === -->
  <text x="164" y="42" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">t = 1</text>
  <rect x="124" y="48" width="80" height="80" fill="#161b26" stroke="#475569"/>
  <path d="M140,48 V128 M156,48 V128 M172,48 V128 M188,48 V128 M124,64 H204 M124,80 H204 M124,96 H204 M124,112 H204" stroke="#1e2636" stroke-width="1"/>
  <circle cx="132" cy="56" r="2.2" fill="#F87171"/>
  <rect x="125" y="65" width="14" height="14" rx="2" fill="#60A5FA"/>
  <rect x="157" y="65" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="141" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="157" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="141" y="97" width="14" height="14" rx="2" fill="#60A5FA"/>
  <text x="164" y="143" fill="#9CA3AF" font-size="9" text-anchor="middle">+2 рожд. / −2</text>

  <!-- Стрелка 1->2 -->
  <text x="217" y="92" fill="#7B8498" font-size="13" text-anchor="middle">→</text>

  <!-- === t = 2: (1,2), (2,0), (2,2), (3,1), (3,2) === -->
  <text x="270" y="42" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">t = 2</text>
  <rect x="230" y="48" width="80" height="80" fill="#161b26" stroke="#475569"/>
  <path d="M246,48 V128 M262,48 V128 M278,48 V128 M294,48 V128 M230,64 H310 M230,80 H310 M230,96 H310 M230,112 H310" stroke="#1e2636" stroke-width="1"/>
  <circle cx="238" cy="56" r="2.2" fill="#F87171"/>
  <rect x="263" y="65" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="231" y="81" width="14" height="14" rx="2" fill="#60A5FA"/>
  <rect x="263" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="247" y="97" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="263" y="97" width="14" height="14" rx="2" fill="#60A5FA"/>
  <text x="270" y="143" fill="#9CA3AF" font-size="9" text-anchor="middle">полупериод</text>

  <!-- Стрелка 2->3 -->
  <text x="323" y="92" fill="#7B8498" font-size="13" text-anchor="middle">→</text>

  <!-- === t = 3: (1,1), (2,2), (2,3), (3,1), (3,2) === -->
  <text x="376" y="42" fill="#93C5FD" font-size="10.5" font-weight="700" text-anchor="middle">t = 3</text>
  <rect x="336" y="48" width="80" height="80" fill="#161b26" stroke="#475569"/>
  <path d="M352,48 V128 M368,48 V128 M384,48 V128 M400,48 V128 M336,64 H416 M336,80 H416 M336,96 H416 M336,112 H416" stroke="#1e2636" stroke-width="1"/>
  <circle cx="344" cy="56" r="2.2" fill="#F87171"/>
  <rect x="353" y="65" width="14" height="14" rx="2" fill="#60A5FA"/>
  <rect x="369" y="81" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="385" y="81" width="14" height="14" rx="2" fill="#60A5FA"/>
  <rect x="353" y="97" width="14" height="14" rx="2" fill="#34D399"/>
  <rect x="369" y="97" width="14" height="14" rx="2" fill="#34D399"/>
  <text x="376" y="143" fill="#9CA3AF" font-size="9" text-anchor="middle">поворот</text>

  <!-- Стрелка 3->4 -->
  <text x="429" y="92" fill="#7B8498" font-size="13" text-anchor="middle">→</text>

  <!-- === t = 4: (1,2), (2,3), (3,1), (3,2), (3,3) === -->
  <text x="482" y="42" fill="#FCD34D" font-size="10.5" font-weight="700" text-anchor="middle">t = 4 (сдвиг!)</text>
  <rect x="442" y="48" width="80" height="80" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <path d="M458,48 V128 M474,48 V128 M490,48 V128 M506,48 V128 M442,64 H522 M442,80 H522 M442,96 H522 M442,112 H522" stroke="#1e2636" stroke-width="1"/>
  <!-- Опорная точка (0,0) и новая (1,1) + диагональная стрелка -->
  <circle cx="450" cy="56" r="2.2" fill="#F87171"/>
  <line x1="452" y1="58" x2="464" y2="70" stroke="#F59E0B" stroke-width="1.6"/>
  <circle cx="466" cy="72" r="2.4" fill="#F59E0B"/>
  <!-- Живые клетки t=4 (как на доске!) -->
  <rect x="475" y="65" width="14" height="14" rx="2" fill="#F59E0B"/>
  <rect x="491" y="81" width="14" height="14" rx="2" fill="#F59E0B"/>
  <rect x="459" y="97" width="14" height="14" rx="2" fill="#F59E0B"/>
  <rect x="475" y="97" width="14" height="14" rx="2" fill="#F59E0B"/>
  <rect x="491" y="97" width="14" height="14" rx="2" fill="#F59E0B"/>
  <text x="482" y="143" fill="#FCD34D" font-size="9" font-weight="700" text-anchor="middle">(+1, +1) от (0,0)</text>

  <!-- Легенда снизу -->
  <rect x="18" y="160" width="504" height="44" rx="6" fill="#161b26" stroke="#262e40"/>
  <rect x="30" y="170" width="10" height="10" rx="2" fill="#34D399"/>
  <text x="46" y="179" fill="#9CA3AF" font-size="9.5">выжила (2–3 соседа)</text>
  <rect x="166" y="170" width="10" height="10" rx="2" fill="#60A5FA"/>
  <text x="182" y="179" fill="#9CA3AF" font-size="9.5">родилась на шаге (3 соседа)</text>
  <circle cx="332" cy="175" r="3" fill="#F87171"/>
  <text x="342" y="179" fill="#9CA3AF" font-size="9.5">опорная клетка (0, 0)</text>
  <text x="270" y="196" fill="#6EE7B7" font-size="9.5" text-anchor="middle">Правило (8 соседей): 0 + (3 соседа) → 1; 1 + (2 или 3 соседа) → 1; иначе → 0</text>
</svg>`
      },
      formal:
        "Состояние клетки $(r, c)$ в момент времени $t$ равно $x_{r,c}^{(t)} \\in \\{0, 1\\}$ (`0` — мёртвая, `1` — живая). Число живых соседей в окрестности Мура (все $8$ соседних клеток):\n" +
        "$$N_{r,c}^{(t)} = \\sum_{\\substack{\\Delta r,\\, \\Delta c \\in \\{-1, 0, 1\\} \\\\ (\\Delta r,\\, \\Delta c) \\ne (0, 0)}} x_{r + \\Delta r,\\, c + \\Delta c}^{(t)}$$\n\n" +
        "**Правило одновременного перехода $t \\to t + 1$:**\n" +
        "$$x_{r,c}^{(t+1)} = \\begin{cases} 1, & \\text{если } x_{r,c}^{(t)} = 0 \\text{ и } N_{r,c}^{(t)} = 3 \\quad (\\text{рождение}), \\\\ 1, & \\text{если } x_{r,c}^{(t)} = 1 \\text{ и } N_{r,c}^{(t)} \\in \\{2, 3\\} \\quad (\\text{выживание}), \\\\ 0, & \\text{в остальных случаях (смерть / остаётся мёртвой)}. \\end{cases}$$\n\n" +
        "**Свойства Игры «Жизнь»:**\n" +
        "- **Глайдер (Glider):** конфигурация из $5$ клеток с периодом $4$ шага и сдвигом $(+1, +1)$ (скорость $c/4$ по диагонали).\n" +
        "- **Пушка глайдеров (Glider Gun):** стационарная конструкция, периодически испускающая бесконечный поток глайдеров.\n" +
        "- **Полнота по Тьюрингу:** в Игре «Жизнь» можно промоделировать универсальную машину Тьюринга (то есть вычислить любую вычислимую функцию и даже собрать симулятор самой Игры «Жизнь»).\n" +
        "- **Ограничение классических разреженных форматов:** COO/DIA/CSR привязаны к фиксированным индексам $[0..n-1] \\times [0..n-1]$ от угла $(0, 0)$, поэтому для бесконечного поля без границ их приходится переделывать (или хранить множество живых клеток в хеш-таблице / дереве).",
      symbolLegend: [
        { symbol: "$x_{r,c}^{(t)} \\in \\{0, 1\\}$", meaning: "состояние клетки $(r, c)$ в поколении $t$ (`0` — мёртвая, `1` — живая)" },
        { symbol: "$N_{r,c}^{(t)}$", meaning: "количество живых клеток среди $8$ соседей клетки $(r, c)$" },
        { symbol: "Глайдер", meaning: "5-клеточная подвижная фигура со сдвигом $(+1, +1)$ за $4$ такта" },
        { symbol: "Полнота по Тьюрингу", meaning: "способность системы выразить любой алгоритм, выполнимый на машине Тьюринга" }
      ],
      workedExample: {
        title: "Пошаговая проверка 1-го шага Глайдера ($t = 0 \\to t = 1$) и сдвига за 4 шага",
        problem:
          "Начальный Глайдер ($t = 0$) занимает $5$ клеток: $(0,1), (1,2), (2,0), (2,1), (2,2)$. Проверить подсчёт $8$ соседей для перехода $t = 0 \\to t = 1$ и выписать координаты на шагах $t = 2, 3, 4$.",
        answer:
          "При $t = 1$: `{(1,0), (1,2), (2,1), (2,2), (3,1)}`. При $t = 4$: `{(1,2), (2,3), (3,1), (3,2), (3,3)}` — точная копия $t = 0$, сдвинутая на $(+1, +1)$."
      },
      steps: [
        {
          action: "Проверяем $5$ живых клеток при $t = 0$: у $(0,1)$ — $1$ сосед $(1,2)$ $\\to$ **умирает**; у $(2,0)$ — $1$ сосед $(2,1)$ $\\to$ **умирает**; у $(1,2)$ — $3$ соседа $\\to$ **выживает**; у $(2,1)$ — $3$ соседа $\\to$ **выживает**; у $(2,2)$ — $2$ соседа $\\to$ **выживает**.",
          why: "Живая клетка выживает только при $2$ или $3$ живых соседях; $1$ сосед — гибель от одиночества."
        },
        {
          action: "Проверяем соседние мёртвые клетки при $t = 0$: у $(1,0)$ ровно $3$ живых соседа: $(0,1), (2,0), (2,1)$ $\\to$ **рождается**; у $(3,1)$ ровно $3$ живых соседа: $(2,0), (2,1), (2,2)$ $\\to$ **рождается**. У остальных мёртвых соседей не ровно $3$ (например, у $(1,1)$ сразу $5$ соседей — не рождается!).",
          why: "Мёртвая клетка оживает строго при $N = 3$ (ни $2$, ни $4$, ни $5$ не подходят). Получаем $t = 1$: `(1,0), (1,2), (2,1), (2,2), (3,1)`."
        },
        {
          action: "Повторяем то же правило для $t = 1 \\to 2$ и $t = 2 \\to 3$: при $t = 2$ получаем `(1,2), (2,0), (2,2), (3,1), (3,2)`; при $t = 3$ — `(1,1), (2,2), (2,3), (3,1), (3,2)`.",
          why: "На каждом шаге пересчёт ведётся строго по снимку предыдущего поколения, не меняя клетки «на месте» до конца шага."
        },
        {
          action: "Делаем шаг $t = 3 \\to 4$: получаем `(1,2), (2,3), (3,1), (3,2), (3,3)`. Сравниваем с $t = 0$: к каждой координате `(0,1), (1,2), (2,0), (2,1), (2,2)` прибавилось ровно `(+1, +1)`!",
          why: "Спустя $4$ итерации фигура вернулась к исходной форме, но сместилась на $1$ клетку вниз и на $1$ вправо — цикл будет повторяться вечно."
        }
      ],
      traps: [
        {
          title: "Обновлять клетки «на месте» прямо в том же массиве (без двойного буфера)",
          detail: "Если ты изменишь клетку `(0,1)` с `1` на `0` прямо в текущей матрице, то для соседней клетки `(1,0)` ты уже насчитаешь $2$ соседа вместо $3$, и Глайдер мгновенно рассыплется! Всегда читай из старого поколения и пиши в новое (или собирай новый список живых клеток)."
        },
        {
          title: "Попытаться симулировать бесконечное поле в обычном CSR с индексами от $(0, 0)$",
          detail: "Как только фигура уйдёт в строку `-1` или столбец `1000`, фиксированный массив `LI[0..n]` переполнится. Для бесконечного поля в лабораторной нужно либо замыкать границы по модулю (тор), либо хранить множество координат `(x, y)` со сдвигом начала координат / в хеш-таблице."
        }
      ],
      selfCheck: {
        question: "Через сколько шагов Глайдер из угла `(0, 0)` пролетит $25$ клеток вниз и $25$ клеток вправо, и сколько живых клеток будет в нём на каждом шаге?",
        answer: "Один сдвиг на $(+1, +1)$ занимает $4$ шага, поэтому сдвиг на $(+25, +25)$ займёт $25 \\cdot 4 = 100$ шагов. На каждом из шагов в Глайдере ровно $5$ живых клеток."
      }
    }
  ]
});
