window.STUDY_NOTES = window.STUDY_NOTES || [];
window.STUDY_NOTES.push({
  id: "english-kr-1712",
  subjectId: "english",
  category: "lecture",
  number: 1,
  title: "Подготовка к КР 17 декабря: IELTS Listening, PEEL Paragraph и Units 1–4",
  summary:
    "Полная подготовка к контрольной 17 декабря с адаптацией под уровень A2/B1: стратегия IELTS Listening (Parts 1–4, предсказание, дистракторы, лимит слов), академический параграф PEEL (скелет-конструктор, выживалка по пассивному залогу, 90–110 слов) и пошаговый разбор всех времён с нуля, лексики с переводом и воспроизводимых PEEL-образцов по Units 1–4 (Personality, Travel, Work, Language).",
  tags: [
    "КР 17.12",
    "IELTS Listening",
    "PEEL",
    "Passive Voice",
    "Unit 1 Personality",
    "Unit 2 Travel",
    "Unit 3 Work",
    "Unit 4 Language",
    "времена",
    "лексика"
  ],
  sources: [
    "English/Dec 17.docx",
    "English/New_Language_Leader_Intermediate_Coursebook.pdf (pp. 2–3, 6–45, Language Reference pp. 126–133)",
    "English/vocabulary.md",
    "English/English_Homework_November_12.md",
    "English/English_HW_19Nov.html",
    "English/English_HW_26Nov.html",
    "English/English_HW_03Dec.html",
    "English/English_HW_10Dec.html",
    "study-hub/MY_GAPS.md"
  ],
  cards: [
    {
      id: "eng-kr-1712-c1",
      kind: "algorithm",
      title: "IELTS Listening: формат 4 частей, алгоритм работы и детектор ловушек (Distractors)",
      prereqs: [
        {
          text: "Навык предварительного прогнозирования текста (Prediction) за 30 секунд до старта записи.",
          termId: "listening-prediction"
        },
        {
          text: "Умение распознавать ловушки спикера (Distractors) и маркеры резкой смены мысли.",
          termId: "ielts-distractor"
        }
      ],
      intuition:
        "В IELTS Listening запись звучит строго один раз, а сложность растёт от бытового диалога к академической лекции. Главная ошибка на уровне A2/B1 — пытаться переводить каждое слово подряд: мозг не успевает, и вы теряете ответ. Работает другая тактика: за 30 секунд до старта вы превращаете бланк в «радар» (подчёркиваете ключевые слова и прикидываете часть речи пропуска), во время записи держите глазами сразу два соседних вопроса и ждёте, не исправит ли спикер сам себя через секунду.",
      visual: {
        type: "svg",
        caption: "Стратегия прохождения IELTS Listening: 3 фазы работы и матрица нарастания сложности Parts 1–4",
        content: `<svg viewBox="0 0 540 270" width="540" height="270" role="img" aria-label="Схема стратегии IELTS Listening">
  <defs>
    <marker id="eng-c1-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#7B8498"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="270" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1"/>
  <text x="270" y="24" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">IELTS Listening: 3 фазы на экзамене (запись 1 раз)</text>

  <!-- Фаза 1 -->
  <rect x="14" y="38" width="158" height="96" rx="8" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <text x="93" y="57" fill="#93C5FD" font-size="11.5" font-weight="700" text-anchor="middle">1. ДО ЗАПИСИ (30 сек)</text>
  <text x="93" y="75" fill="#E5E7EB" font-size="10.5" text-anchor="middle">Подчеркни keywords</text>
  <text x="93" y="92" fill="#9CA3AF" font-size="10" text-anchor="middle">Предскажи часть речи</text>
  <text x="93" y="108" fill="#9CA3AF" font-size="10" text-anchor="middle">(N / Adj / Num / Verb)</text>
  <text x="93" y="124" fill="#FCD34D" font-size="10" text-anchor="middle">Проверь WORD LIMIT!</text>

  <path d="M172,86 L188,86" stroke="#475569" stroke-width="1.6" marker-end="url(#eng-c1-arr)"/>

  <!-- Фаза 2 -->
  <rect x="191" y="38" width="166" height="96" rx="8" fill="#161b26" stroke="#F87171" stroke-width="1.5"/>
  <text x="274" y="57" fill="#FCA5A5" font-size="11.5" font-weight="700" text-anchor="middle">2. ВО ВРЕМЯ ЗАПИСИ</text>
  <text x="274" y="75" fill="#E5E7EB" font-size="10.5" text-anchor="middle">Фокус на 2 вопросах</text>
  <text x="274" y="92" fill="#9CA3AF" font-size="10" text-anchor="middle">Лови синонимы к бланку</text>
  <text x="274" y="108" fill="#FCA5A5" font-size="10" text-anchor="middle">Жди Distractor:</text>
  <text x="274" y="124" fill="#9CA3AF" font-size="9.5" text-anchor="middle">but / actually / sorry</text>

  <path d="M357,86 L373,86" stroke="#475569" stroke-width="1.6" marker-end="url(#eng-c1-arr)"/>

  <!-- Фаза 3 -->
  <rect x="376" y="38" width="150" height="96" rx="8" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <text x="451" y="57" fill="#6EE7B7" font-size="11.5" font-weight="700" text-anchor="middle">3. ПЕРЕНОС ОТВЕТОВ</text>
  <text x="451" y="75" fill="#E5E7EB" font-size="10.5" text-anchor="middle">Орфография (spelling)</text>
  <text x="451" y="92" fill="#9CA3AF" font-size="10" text-anchor="middle">Ед. / мн. число (-s)</text>
  <text x="451" y="108" fill="#9CA3AF" font-size="10" text-anchor="middle">Соблюдён ли лимит слов</text>
  <text x="451" y="124" fill="#6EE7B7" font-size="10" text-anchor="middle">Ноль пустых полей!</text>

  <!-- Нижняя панель: 4 части -->
  <line x1="14" y1="150" x2="526" y2="150" stroke="#262e40" stroke-width="1"/>
  <text x="270" y="168" fill="#9CA3AF" font-size="11" font-weight="700" text-anchor="middle">НАРАСТАНИЕ СЛОЖНОСТИ ПО ЧАСТЯМ (PARTS 1–4)</text>

  <rect x="14" y="178" width="122" height="78" rx="6" fill="#1c2231" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="75" y="196" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Part 1</text>
  <text x="75" y="213" fill="#E5E7EB" font-size="10" text-anchor="middle">Бытовой диалог</text>
  <text x="75" y="229" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Цифры, даты, цены,</text>
  <text x="75" y="244" fill="#9CA3AF" font-size="9.5" text-anchor="middle">spelling по буквам</text>

  <rect x="144" y="178" width="122" height="78" rx="6" fill="#1c2231" stroke="#34D399" stroke-width="1.2"/>
  <text x="205" y="196" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Part 2</text>
  <text x="205" y="213" fill="#E5E7EB" font-size="10" text-anchor="middle">Бытовой монолог</text>
  <text x="205" y="229" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Карты (Map),</text>
  <text x="205" y="244" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Multiple choice</text>

  <rect x="274" y="178" width="122" height="78" rx="6" fill="#1c2231" stroke="#F59E0B" stroke-width="1.2"/>
  <text x="335" y="196" fill="#FCD34D" font-size="11" font-weight="700" text-anchor="middle">Part 3</text>
  <text x="335" y="213" fill="#E5E7EB" font-size="10" text-anchor="middle">Академ. диалог</text>
  <text x="335" y="229" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Смена мнений,</text>
  <text x="335" y="244" fill="#9CA3AF" font-size="9.5" text-anchor="middle">согласие / синонимы</text>

  <rect x="404" y="178" width="122" height="78" rx="6" fill="#1c2231" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="465" y="196" fill="#A78BFA" font-size="11" font-weight="700" text-anchor="middle">Part 4</text>
  <text x="465" y="213" fill="#E5E7EB" font-size="10" text-anchor="middle">Академ. лекция</text>
  <text x="465" y="229" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Нет паузы в центре,</text>
  <text x="465" y="244" fill="#9CA3AF" font-size="9.5" text-anchor="middle">логика лектора</text>
</svg>`
      },
      formal:
        "**Структура теста (`Dec 17.docx`):** 4 части по нарастающей сложности, запись проигрывается строго 1 раз; основные типы вопросов — заполнение пропусков (`Form/Note/Summary completion`), выбор ответа (`Multiple choice`), сопоставление (`Matching`), подпись карт и схем (`Map/Diagram labelling`).\n" +
        "1. **Part 1 (Бытовой диалог):** бронирование отеля, запись на курсы. Фокус на цифрах, датах, ценах и диктовке имён/адресов по буквам (`spelling`).\n" +
        "2. **Part 2 (Бытовой монолог):** экскурсия, инструктаж, обзор парка. Фокус на словах-ориентирах для карты (`next to` — рядом с, `opposite` — напротив, `turn left/right` — поверните налево/направо, `just past` — сразу за) и `Multiple choice`.\n" +
        "3. **Part 3 (Академический диалог/полилог):** студенты и преподаватель обсуждают проект. Фокус на смене мнений, согласии/несогласии и сложных синонимах.\n" +
        "4. **Part 4 (Академическая лекция):** научная или социальная тема, **нет паузы посередине**; держитесь за слова-ориентиры лектора (`firstly` — во-первых, `however` — однако, `turning now to...` — переходя теперь к...).\n\n" +
        "**Обязательные правила на экзамене:**\n" +
        "- **30-секундное предсказание (`Prediction`):** подчеркните ключевые слова (существительные, глаголы, имена) и прикиньте часть речи пропуска (число, существительное, прилагательное).\n" +
        "- **Детектор дистракторов (`Distractors`):** спикер называет ложный вариант и тут же поправляет себя через маркеры: `but` (но), `however` (однако), `actually` (на самом деле), `oh wait` (ой, погодите), `sorry` (простите), `instead` (вместо этого).\n" +
        "- **Опасные пары цифр и букв:** `15` (*fifteen* — ударение на 2-й слог) vs `50` (*fifty* — на 1-й), буквы `A [eɪ] / E [iː] / I [aɪ]`, `G [dʒiː] / J [dʒeɪ]`, а также `double S` / `double L` (двойная буква).\n" +
        "- **Пары синонимов (бланк vs аудио):** в вопросе и в аудио почти всегда разные слова с одним смыслом: `accommodation` (жильё) ↔ `somewhere to live` (где жить); `cost` (стоимость) ↔ `fee / charge` (плата); `annual` (ежегодный) ↔ `every year` (каждый год); `urban` (городской) ↔ `city` (город).\n" +
        "- **Жёсткий лимит слов:** `NO MORE THAN TWO WORDS AND/OR A NUMBER` (не более 2 слов и/или числа) — 3 слова обнуляют ответ.\n" +
        "- **Фокус на 2 вопросах сразу:** пропустили ответ — не застревайте, переходите к следующему.\n" +
        "- **Проверка при переносе:** проверяйте орфографию и число (`a/an` → ед. ч., `several / many` → мн. ч. с `-s`); **не оставляйте пустых полей** — штрафов за неверный ответ нет.",
      symbolLegend: [
        { symbol: "`Prediction`", meaning: "30-секундный разбор бланка до старта: ключевые слова + часть речи пропуска" },
        { symbol: "`Distractor`", meaning: "ложный ответ, который спикер сам отменяет через `but / actually / oh wait / sorry`" },
        { symbol: "`WORD LIMIT`", meaning: "максимум слов/чисел в ответе (например, `NO MORE THAN TWO WORDS`)" },
        { symbol: "`Spelling`", meaning: "точность написания по буквам; опечатка или забытое `-s` обнуляют балл" },
        { symbol: "`Signposting`", meaning: "маркеры структуры речи лектора в Part 4 (`firstly`, `moving on to`, `in contrast`)" }
      ],
      workedExample: {
        title: "Разбор мини-фрагмента Part 1 с дистрактором, синонимом и лимитом слов",
        problem:
          "В бланке написано: `NO MORE THAN TWO WORDS AND/OR A NUMBER`.\n" +
          "1) `Meeting starts at: ______` (Встреча начинается в...)\n" +
          "2) `Guest surname: ______` (Фамилия гостя...)\n" +
          "3) `Type of accommodation: ______` (Тип жилья...)\n" +
          "Аудио: *«The meeting will start at 10:30... oh sorry, the main hall is booked, so we are moving it to 11:15. Your name is Mr G-E-R-A-R-D — wait, with a J at the start, J-E-R-A-R-D? Right, double R? No, single R. And you need somewhere to live on campus — let us put you in a shared flat.»*",
        answer: "1) `11:15`; 2) `Jerard`; 3) `shared flat` (строго 2 слова, без лишнего артикля `a`)."
      },
      steps: [
        {
          action: "Шаг 1 (Prediction до записи): для пропуска 1 ждём время (число), для 2 — фамилию по буквам, для 3 — существительное (вид жилья, максимум 2 слова).",
          why: "Вы заранее знаете, что именно ловить ухом, и не тратите силы на перевод лишних слов."
        },
        {
          action: "Шаг 2 (Вопрос 1 — ловим дистрактор): слышим `10:30`, но не выключаемся; маркер `oh sorry ... moving it to` отменяет `10:30` и даёт итоговое `11:15`.",
          why: "Классический Distractor из `Dec 17.docx`: первая цифра почти всегда ловушка, а истинный ответ идёт после `sorry / actually / instead`."
        },
        {
          action: "Шаг 3 (Вопрос 2 — spelling G/J и double/single): слышим `G-E-R-A-R-D`, но следом идёт правка `with a J at the start` и `No, single R` → записываем `Jerard`.",
          why: "Буквы `G` [dʒiː] и `J` [dʒeɪ] — одна из самых частых путаниц в Part 1; любая ошибка в букве обнуляет балл."
        },
        {
          action: "Шаг 4 (Вопрос 3 — синоним + лимит слов): связываем `accommodation` (жильё) с фразой `somewhere to live` (где жить); слышим `a shared flat` (общая квартира) и убираем артикль `a`, оставляя `shared flat` (2 слова).",
          why: "При лимите `NO MORE THAN TWO WORDS` вариант `a shared flat` (3 слова) не засчитают, а `shared flat` (2 слова) засчитают."
        }
      ],
      traps: [
        {
          title: "Записать первый услышанный вариант и выключиться",
          detail: "В Parts 1 и 3 спикер часто передумывает прямо в следующем предложении. Дослушивайте реплику до конца, проверяя `but / actually / oh wait / instead`."
        },
        {
          title: "Превысить WORD LIMIT из-за лишнего артикля `a / the`",
          detail: "Артикль считается отдельным словом: при лимите `TWO WORDS` запись `a shared flat` = 3 слова (0 баллов), а `shared flat` = 2 слова (зачёт)."
        },
        {
          title: "Застрять на пропущенном вопросе в Part 4",
          detail: "В Part 4 нет паузы в середине лекции. Если пропустили один вопрос — сразу переводите взгляд на следующий, чтобы не потерять всю цепочку."
        }
      ],
      selfCheck: {
        question: "В бланке лимит `ONE WORD ONLY` и строка `Students must bring their own ______.` Аудио: «You need to bring a calculator — oh wait, we provide calculators now, just bring your laptop.» Что записать?",
        answer: "`laptop` (1 слово; `calculator` отменён маркером `oh wait`, а `your laptop` нарушило бы лимит `ONE WORD ONLY`)."
      }
    },
    {
      id: "eng-kr-1712-c2",
      kind: "algorithm",
      title: "Академический параграф PEEL: скелет-конструктор, выживалка по Passive Voice (`be + V3`) и критерии",
      prereqs: [
        {
          text: "Понимание структуры PEEL как четырёхшагового каркаса академического абзаца.",
          termId: "peel-paragraph"
        },
        {
          text: "Умение сформулировать одно чёткое тезисное предложение (Topic Sentence).",
          termId: "topic-sentence"
        },
        {
          text: "Использование устойчивых коллокаций вместо размытых разговорных слов.",
          termId: "academic-collocation"
        }
      ],
      intuition:
        "На уровне A2/B1 главный страх на письме — «я не знаю, как красиво построить сложную фразу, и запутаюсь во временах». Хорошая новость: идеальный академический абзац PEEL на 90–110 слов спокойно пишется на **Present Simple** + модальных **`can / may / should`** + одной простой пассивной вставке **`is/are + V3`** или **`can be + V3`**. Не нужно выдумывать заумные обороты C1 — достаточно жёстко держать 4 шага (`P → E → E → L`), пользоваться готовым «скелетом-конструктором» ниже и проверить текст за 1–2 минуты по чек-листу.",
      visual: {
        type: "svg",
        caption: "Архитектура PEEL-параграфа (4–5 предложений, 90–110 слов) и распределение 10–12 минут",
        content: `<svg viewBox="0 0 540 278" width="540" height="278" role="img" aria-label="Схема структуры PEEL и тайминга">
  <rect x="0" y="0" width="540" height="278" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1"/>
  <text x="270" y="23" fill="#E5E7EB" font-size="13" font-weight="700" text-anchor="middle">Академический параграф PEEL (4–5 предложений • 90–110 слов)</text>

  <!-- P -->
  <rect x="16" y="34" width="508" height="40" rx="7" fill="#161b26" stroke="#60A5FA" stroke-width="1.5"/>
  <rect x="16" y="34" width="44" height="40" rx="7" fill="rgba(96, 165, 250, 0.14)" stroke="#60A5FA" stroke-width="1"/>
  <text x="38" y="59" fill="#93C5FD" font-size="16" font-weight="700" text-anchor="middle">P</text>
  <text x="72" y="51" fill="#E5E7EB" font-size="11.5" font-weight="700">Point — Тезис / Topic Sentence (1 предл.)</text>
  <text x="72" y="66" fill="#9CA3AF" font-size="10">One major advantage / drawback of ... is that ...</text>

  <!-- E1 -->
  <rect x="16" y="82" width="508" height="42" rx="7" fill="#161b26" stroke="#34D399" stroke-width="1.5"/>
  <rect x="16" y="82" width="44" height="42" rx="7" fill="rgba(52, 211, 153, 0.14)" stroke="#34D399" stroke-width="1"/>
  <text x="38" y="108" fill="#6EE7B7" font-size="16" font-weight="700" text-anchor="middle">E</text>
  <text x="72" y="99" fill="#E5E7EB" font-size="11.5" font-weight="700">Explanation — Объяснение «почему/как» (1–2 предл.)</text>
  <text x="72" y="115" fill="#9CA3AF" font-size="10">This is because ... • Consequently, ... • As a result, ...</text>

  <!-- E2 -->
  <rect x="16" y="132" width="508" height="42" rx="7" fill="#161b26" stroke="#F59E0B" stroke-width="1.5"/>
  <rect x="16" y="132" width="44" height="42" rx="7" fill="rgba(245, 158, 11, 0.22)" stroke="#F59E0B" stroke-width="1"/>
  <text x="38" y="158" fill="#FCD34D" font-size="16" font-weight="700" text-anchor="middle">E</text>
  <text x="72" y="149" fill="#E5E7EB" font-size="11.5" font-weight="700">Example — Конкретный пример / факт (1 предл.)</text>
  <text x="72" y="165" fill="#9CA3AF" font-size="10">For instance, ... • A clear illustration of this is ... (без общих фраз!)</text>

  <!-- L -->
  <rect x="16" y="182" width="508" height="40" rx="7" fill="#161b26" stroke="#A78BFA" stroke-width="1.5"/>
  <rect x="16" y="182" width="44" height="40" rx="7" fill="#1c2231" stroke="#A78BFA" stroke-width="1"/>
  <text x="38" y="207" fill="#A78BFA" font-size="16" font-weight="700" text-anchor="middle">L</text>
  <text x="72" y="199" fill="#E5E7EB" font-size="11.5" font-weight="700">Link — Мини-вывод и возврат к теме (1 предл.)</text>
  <text x="72" y="214" fill="#9CA3AF" font-size="10">Therefore, ... • Thus, ... • Clearly, ...</text>

  <!-- Тайминг -->
  <text x="16" y="241" fill="#9CA3AF" font-size="10" font-weight="700">ТАЙМИНГ (10–12 МИН):</text>
  <rect x="16" y="247" width="135" height="22" rx="5" fill="#1c2231" stroke="#60A5FA" stroke-width="1"/>
  <text x="83" y="262" fill="#93C5FD" font-size="10" font-weight="600" text-anchor="middle">2–3 мин: План</text>

  <rect x="157" y="247" width="238" height="22" rx="5" fill="#1c2231" stroke="#34D399" stroke-width="1"/>
  <text x="276" y="262" fill="#6EE7B7" font-size="10" font-weight="600" text-anchor="middle">6–7 мин: Письмо по PEEL</text>

  <rect x="401" y="247" width="123" height="22" rx="5" fill="#1c2231" stroke="#F87171" stroke-width="1"/>
  <text x="462" y="262" fill="#FCA5A5" font-size="10" font-weight="600" text-anchor="middle">1–2 мин: Проверка</text>
</svg>`
      },
      formal:
        "**1. Параметры и 4 критерия оценки (`Dec 17.docx`):** строго **1 главная мысль**, **4–5 предложений**, **90–110 слов**, **10–12 минут** (`2–3 мин` план → `6–7 мин` письмо → `1–2 мин` проверка). Оцениваются: **Task Achievement/Response** (ответ по теме), **Coherence & Cohesion** (логика и связки), **Lexical Resource** (слова юнита и синонимы), **Grammatical Range & Accuracy** (сложные конструкции без базовых ошибок).\n\n" +
        "**2. «Скелет-конструктор» PEEL с пропусками (подходит под любой из Units 1–4):**\n" +
        "- **[P] Тезис:** `One major advantage / drawback of [тема] is that it [глагол в Present Simple] [главный эффект].` *(Одним из главных плюсов/минусов [темы] является то, что она...)*\n" +
        "- **[E1] Причина:** `This is because [кто] [действие в Present Simple / can + V1], so they [результат].` *(Это происходит потому, что...)*\n" +
        "- **[E2] Следствие:** `As a result, / Consequently, [главный эффект] can be [improved / reduced], and people [что чувствуют / делают].` *(В результате...)*\n" +
        "- **[E3] Пример:** `For instance, / For example, [конкретная группа людей] often [конкретное действие], which helps them [итог].` *(Например,...)*\n" +
        "- **[L] Вывод:** `Therefore, / Thus, / Clearly, [тема] plays an important role in [главный итог].` *(Поэтому...)*\n\n" +
        "**3. Выживалка по пассивному залогу (`Passive Voice = be + V3`) с нуля (по `MY_GAPS.md`):**\n" +
        "- **Суть на пальцах:** в обычном предложении предмет **сам делает** действие (*Active*: `Companies use tests` — Компании используют тесты). В пассиве действие **делают над предметом**, а исполнитель не важен (*Passive*: `Tests are used` — Тесты используются). Всегда ровно 2 куска: **глагол `be` в нужном времени + 3-я форма глагола ($V_3$ / `-ed`)**.\n" +
        "- **3 главные формулы для контрольной:**\n" +
        "  1) **Настоящее (Present Simple Passive):** `is` (ед. ч.) / `are` (мн. ч.) + $V_3$. Пример: `English is spoken worldwide.` *(На английском говорят по всему миру.)*\n" +
        "  2) **Прошедшее (Past Simple Passive):** `was` (ед. ч.) / `were` (мн. ч.) + $V_3$. Пример: `The meeting was moved to 11:15.` *(Встречу перенесли на 11:15 — часто в Listening!)*\n" +
        "  3) **С модальным глаголом (Modal Passive):** `can / may / should / must` + `be` + $V_3$. Пример: `Daily stress can be reduced.` *(Ежедневный стресс можно снизить.)*\n" +
        "- **4 готовые академические пассивные вставки для любого PEEL (поднимают балл за грамматику!):**\n" +
        "  - `is widely considered` (широко считается): *Balanced character is widely considered important.*\n" +
        "  - `can be reduced / improved` (может быть снижен / улучшен): *Daily stress can be reduced.*\n" +
        "  - `are often required to` (от них часто требуется): *Employees are often required to work overtime.*\n" +
        "  - `should be supported / protected` (должно поддерживаться / защищаться): *Local languages should be protected.*\n\n" +
        "**4. Чек-лист самопроверки (последние 1–2 минуты):**\n" +
        "- Одна мысль на весь абзац; повторяющиеся слова заменены синонимами (`work → job / employment`, `people → workers / students / individuals`).\n" +
        "- Проверены артикли (`a / an / the`), окончание **`-s` в Present Simple** (для `he / she / it`) и **запятые после вводных слов** (`However,`, `Consequently,`, `As a result,`, `For instance,`, `Therefore,`, `Thus,`, `Clearly,`).\n" +
        "- **Строгий академический стиль:** **0 сокращений** (`don't → do not`, `isn't → is not`, `can't → cannot`), никакого сленга и никаких восклицательных знаков (`!`).",
      symbolLegend: [
        { symbol: "`P → E → E → L`", meaning: "Point (1 предл.) → Explanation (1–2 предл.) → Example (1 предл.) → Link (1 предл.)" },
        { symbol: "`be + V3`", meaning: "универсальная формула пассивного залога (`is/are + V3`, `was/were + V3`, `can be + V3`)" },
        { symbol: "$V_3$", meaning: "3-я форма глагола: для правильных `-ed` (`used, reduced`), для неправильных — 3-й столбец (`spoken, written`)" },
        { symbol: "`90–110 words`", meaning: "целевой объём абзаца (4–5 предложений), тайминг 10–12 минут" },
        { symbol: "`0 сокращений`", meaning: "всегда пишите полные формы: `do not`, `is not`, `cannot`, `will not`" }
      ],
      workedExample: {
        title: "Живой воспроизводимый PEEL уровня A2+/B1 (по теме Dec 17.docx: плюс удалёнки, 97 слов, 5 предложений)",
        problem:
          "Соберите академический абзац (90–110 слов) о главном плюсе удалённой работы по скелету PEEL, опираясь на простые времена (`Present Simple`, `can + V1`, 1 пассив `can be reduced`) без сложных C1-оборотов.",
        answer:
          "**[P]** One major advantage of remote work is that it significantly improves work-life balance for modern employees. **[E]** This is because people do not need to commute to an office every day, so they save several hours each week. As a result, workers can spend more free time with their families, enjoy personal hobbies, and daily stress can be reduced. **[E]** For instance, a recent Stanford University study showed that employees who worked from home felt less tired and completed more tasks than office workers. **[L]** Therefore, flexible working hours play an important role in keeping staff healthy, calm, and motivated. *(97 слов, 5 предложений, 0 сокращений.)*"
      },
      steps: [
        {
          action: "Шаг 1 (План 2–3 мин): записываем 3 коротких пункта по-русски/английски — Тезис: удалёнка улучшает `work-life balance`; Почему: нет `commute` → лишние часы на семью и хобби → снижается стресс; Пример: исследование Стэнфорда (работники из дома меньше уставали и делали больше задач).",
          why: "План удерживает ровно одну идею в абзаце и защищает от паники «что писать дальше»."
        },
        {
          action: "Шаг 2 (Подставляем в скелет P + E): пишем тезис в Present Simple (`improves` с `-s`, так как `it`), затем 2 простых предложения объяснения (`do not need to commute`, `workers can spend...`) и вставляем 1 готовый пассив `daily stress can be reduced` (`can + be + V3`).",
          why: "Опора на Present Simple и `can` исключает ошибки во временах, а одна аккуратная пассивная вставка `can be reduced` сразу поднимает балл за Grammatical Range."
        },
        {
          action: "Шаг 3 (Добавляем Example + Link): в примере описываем прошлое исследование в простом Past Simple (`showed`, `worked`, `felt`, `completed`), а вывод закрываем через `Therefore,` с синонимами `flexible working hours` и `staff`.",
          why: "Синонимы `remote work → flexible working hours` и `employees → workers → staff` убирают повторы (Lexical Resource) без заумной лексики."
        },
        {
          action: "Шаг 4 (Чек-лист 1–2 мин): считаем слова (97 слов, 5 предложений — идеально в коридоре 90–110), проверяем полную форму `do not` (не `don't`), окончания `-s` (`improves`, `play` для мн. ч. `hours`) и запятые после `As a result,`, `For instance,`, `Therefore,`.",
          why: "Именно проверка `-s`, запятых и отсутствия сокращений спасает от самых обидных потерь баллов."
        }
      ],
      traps: [
        {
          title: "Забыть глагол `be` в пассивном залоге",
          detail: "Частая ошибка уровня A2: *Stress can reduced* или *Tests used by companies*. Запомните железно: в пассиве ВСЕГДА два элемента — `be` + $V_3$ (`can be reduced`, `are used`)."
        },
        {
          title: "Разговорные сокращения (`don't`, `isn't`, `can't`) и восклицания (`!`)",
          detail: "В академическом PEEL любые сокращения снижают оценку за стиль. Всегда пишите `do not`, `is not`, `cannot` и ставьте только точку."
        },
        {
          title: "«Две разные темы в одном абзаце»",
          detail: "Если в Point вы написали про баланс работы и жизни, не добавляйте в конце «Also, companies save money on rent». Один абзац = одна мысль."
        }
      ],
      selfCheck: {
        question: "Переделайте активное предложение в пассив (`Modal Passive`) для PEEL: `Companies can reduce daily stress.` и исправьте 2 ошибки стиля в фразе: `Tests aren't always fair!`",
        answer: "Пассив: `Daily stress can be reduced (by companies).` (`can + be + V3`). Стиль: `Tests are not always fair.` (раскрыли сокращение `aren't → are not` и убрали `!`)."
      }
    },
    {
      id: "eng-kr-1712-c3",
      kind: "definition",
      title: "Unit 1: Personality — разбор времён с нуля, вся лексика с переводом и PEEL (A2+/B1)",
      prereqs: [
        {
          text: "Скелет академического абзаца PEEL и базовая вставка Passive Voice (`is widely considered`).",
          termId: "peel-paragraph"
        },
        {
          text: "Точное различение «ложных друзей» и коллокаций (`sensible` ≠ `sensitive`).",
          termId: "academic-collocation"
        }
      ],
      intuition:
        "Unit 1 (`pp. 6–15, LangRef p. 126`) посвящён чертам характера, лидерству и тестам личности. Чтобы не путаться в двух базовых временах настоящего, представьте камеру: **Present Simple** — это «паспорт и расписание» (что верно *вообще* или *регулярно*), а **Present Continuous** — это «стоп-кадр прямо сейчас» (что происходит *в данный момент* или *временно на этой неделе*). И вторая опора юнита: если вы спрашиваете **КТО** совершил действие (`Who wrote...?`), вспомогательный `did/does` ставить нельзя.",
      formal:
        "**1. Грамматика Unit 1 с нуля «на пальцах» (LangRef p. 126):**\n" +
        "- **Present Simple (привычка, регулярное действие, факт вообще):**\n" +
        "  - *Формула:* `I/You/We/They + V1`; `He/She/It + V-s` (`work → works`). Вопрос: `Do/Does + S + V1?` Отрицание: `do not / does not + V1`.\n" +
        "  - *Маркеры:* `usually` (обычно), `often` (часто), `always` (всегда), `every day / once a week` (каждый день / раз в неделю).\n" +
        "- **Present Continuous (прямо сейчас, временно, меняющийся тренд):**\n" +
        "  - *Формула:* `am / is / are + V-ing` (`I am working`, `She is working`, `They are working`). Вопрос: `Am/Is/Are + S + V-ing?` (никаких `do/does`!).\n" +
        "  - *Маркеры:* `now` (сейчас), `at the moment` (в данный момент), `currently` (в настоящее время), `these days / this week` (на этой неделе).\n" +
        "- **Контрастная пара (почувствуй разницу):**\n" +
        "  - `She usually takes the train to work.` *(Она обычно ездит на работу поездом — постоянная привычка → Present Simple.)*\n" +
        "  - `She is taking a taxi this week because her car is broken.` *(На этой неделе она ездит на такси — временная ситуация → Present Continuous.)*\n" +
        "- **State Verbs (глаголы состояния — ЗАПРЕЩЕНО ставить в `-ing`!):** `be` (быть), `know` (знать), `believe` (верить), `understand` (понимать), `like` (нравиться), `prefer` (предпочитать), `depend` (зависеть). Правильно: `I know many ambitious people.` *(Я знаю много амбициозных людей — НЕ `I am knowing`!)*\n" +
        "- **Вопросы к подлежащему vs к дополнению (Subject vs Object Questions):**\n" +
        "  - *К подлежащему (КТО сделал? — без `do/does/did`!):* `Who designed the IQ tests?` *(Кто создал IQ-тесты? — Ответ стоит на первом месте: Philip Carter designed them.)*\n" +
        "  - *К дополнению (ЧТО он сделал? — с `do/does/did`!):* `What did Philip Carter design?` *(Что создал Филип Картер?)*\n\n" +
        "**2. Вся лексика Unit 1 с русским переводом (учебник p. 6, 11, 15, 126 + `vocabulary.md`):**\n" +
        "- **Позитивные/нейтральные черты:** `adventurous` (предприимчивый, любящий приключения), `ambitious` (амбициозный), `assertive` (уверенный, настойчивый), `cautious` (осторожный, осмотрительный), `creative` (творческий), `easy-going` (лёгкий в общении), `energetic` (энергичный), `enthusiastic` (полный энтузиазма), `even-tempered` (уравновешенный), `generous` (щедрый), `hard-working` (трудолюбивый), `level-headed` (здравомыслящий, хладнокровный), `likeable` (приятный, располагающий к себе), `open-minded` (непредвзятый, открытый новым идеям), `organised` (организованный), `reliable` (надёжный), `self-confident` (уверенный в себе), `sensible` (разумный, практичный — НЕ чувствительный!), `sociable` (общительный), `strong-willed` (волевой), `thoughtful` (внимательный, заботливый), `warm-hearted` (добросердечный), `quiet` (тихий, спокойный), `reserved` (сдержанный), `serious` (серьёзный), `shy` (застенчивый), `talkative` (разговорчивый, болтливый).\n" +
        "- **Негативные черты:** `bossy` (властный, любящий командовать), `moody` (с перепадами настроения), `stubborn` (упрямый), `unreliable` (ненадёжный), `sensitive` (чувствительный, ранимый к критике).\n" +
        "- **Приставки (p. 11, 126):** `anti-` (`antisocial` — нелюдимый), `bi-` (`bilingual` — двуязычный), `dis-` (`discomfort` — дискомфорт, `dislike` — не любить), `ex-` (`ex-boss` — бывший босс), `mis-` (`misbehave` — плохо себя вести, `misunderstand` — неправильно понять), `mono-` (`monorail` — монорельс), `out-` (`outperform` — превзойти по результатам), `over-` (`overconfident` — самоуверенный, `overshadowed` — затенённый другими), `re-` (`redefine` — переосмыслить, `rewrite` — переписать), `semi-` (`semicircle` — полукруг), `under-` (`underrated` — недооценённый, `underuse` — недоиспользовать).\n" +
        "- **Связки контраста (p. 15):** `However,` (Однако — новое предложение), `On the other hand,` (С другой стороны — новое предложение), `Although + подлежащее + глагол` (Хотя — внутри 1 предложения), `Despite the fact that` (Несмотря на то, что).\n\n" +
        "**3. Универсальные аргументы «за» и «против» (Personality):**\n" +
        "- *Хороший лидер:* **За баланс** — `assertive` + `open-minded` даёт чёткие цели без давления (`bossy`); **Против жёсткости** — `stubborn` и `overconfident` лидеры игнорируют чужие советы.\n" +
        "- *Тесты личности при найме:* **За** — помогают быстро проверить совместимость с командой; **Против** — упрощают характер, кандидаты дают «удобные» ответы, а `reliable` интроверты (`reserved, shy`) теряют шанс.",
      symbolLegend: [
        { symbol: "`S + V1 / V-s`", meaning: "Present Simple: регулярность, привычка, факт (`usually, often, every day`)" },
        { symbol: "`am/is/are + V-ing`", meaning: "Present Continuous: прямо сейчас или временно (`now, at the moment, this week`)" },
        { symbol: "`Who + V?`", meaning: "Subject question (вопрос «КТО сделал?»): БЕЗ `do/does/did`!" },
        { symbol: "`sensible` ≠ `sensitive`", meaning: "`sensible` = разумный, практичный; `sensitive` = ранимый, чувствительный" }
      ],
      workedExample: {
        title: "Воспроизводимый PEEL-параграф по Unit 1 (уровень A2+/B1: лидерство и характер, 93 слова, 5 предложений)",
        problem:
          "Напишите академический абзац PEEL (90–110 слов, уровень A2+/B1, без сокращений) о том, какие черты характера делают руководителя эффективным в команде.",
        answer:
          "**[P]** One key quality of a good team leader is being both assertive and open-minded at work. **[E]** This is because an assertive leader can explain clear goals without being bossy, while an open-minded person always listens to sensible ideas from colleagues. As a result, team members feel respected and stay hard-working even during difficult projects. **[E]** For instance, in university group projects, students with a reliable and level-headed leader usually finish tasks on time, whereas teams with a stubborn leader often argue. **[L]** Therefore, balanced personality traits are widely considered essential for successful and friendly teamwork. *(93 слова, 5 предложений, 0 сокращений.)*"
      },
      steps: [
        {
          action: "Шаг 1 (P — простой тезис): `One key quality of a good team leader is being both assertive and open-minded at work.` (Опора на простой `is` и два прилагательных Unit 1.)",
          why: "Структура максимально прозрачна для воспроизведения на КР: нет громоздких оборотов, сразу ясна одна главная мысль."
        },
        {
          action: "Шаг 2 (E — 2 предложения в Present Simple + `can`): объясняем через `This is because... can explain... without being bossy`, затем даём следствие через `As a result, team members feel respected and stay hard-working...`.",
          why: "Всё объяснение держится на надёжном Present Simple (проверяем `-s`: `an open-minded person listens`, но `team members feel`), без риска ошибиться во временах."
        },
        {
          action: "Шаг 3 (E — конкретный пример): `For instance, in university group projects, students with a reliable and level-headed leader usually finish tasks on time, whereas teams with a stubborn leader often argue.`",
          why: "Жизненный студенческий пример естественно встраивает ещё 3 прилагательных учебника (`reliable, level-headed, stubborn`) и контраст `whereas` (тогда как)."
        },
        {
          action: "Шаг 4 (L — вывод с готовым пассивом): `Therefore, balanced personality traits are widely considered essential...` (`are considered` = Present Simple Passive для мн. ч. `traits`). Проверяем: 93 слова, 5 предложений, 0 сокращений.",
          why: "Готовая вставка `are widely considered` добавляет пассивный залог (Grammatical Range) и красиво подводит итог."
        }
      ],
      traps: [
        {
          title: "Подмена `sensible` и `sensitive`",
          detail: "`Sensible` = разумный (`a sensible idea`). `Sensitive` = ранимый (`sensitive to criticism`)."
        },
        {
          title: "Лишний `did` в Subject Question и `do` в Continuous",
          detail: "Неправильно: *Who did write this test?* и *Do you working now?* Правильно: `Who wrote this test?` и `Are you working now?`"
        },
        {
          title: "State verbs с окончанием `-ing`",
          detail: "Неправильно: *I am knowing / I am believing / It is depending.* Правильно: `I know / I believe / It depends.`"
        }
      ],
      selfCheck: {
        question: "Выберите верную форму: 1) `Who (made / did make) this plan?` 2) `Right now she (organises / is organising) a team meeting, and she (knows / is knowing) everyone in the room.`",
        answer: "1) `Who made` (вопрос к подлежащему — без `did`); 2) `is organising` (прямо сейчас `Right now` → Present Continuous) и `knows` (`know` — state verb, только Present Simple)."
      }
    },
    {
      id: "eng-kr-1712-c4",
      kind: "definition",
      title: "Unit 2: Travel — Past Simple vs Present Perfect с нуля, вся лексика с переводом и PEEL (A2+/B1)",
      prereqs: [
        {
          text: "Скелет PEEL-параграфа и контроль объёма 90–110 слов без сокращений.",
          termId: "peel-paragraph"
        },
        {
          text: "Различие устойчивых слов путешествий (`travel` vs `trip` vs `journey`).",
          termId: "academic-collocation"
        }
      ],
      intuition:
        "В Unit 2 (`pp. 16–25, LangRef p. 128` + ДЗ `12 Nov`, `10 Dec`) главная грамматическая боль уровня A2 — когда ставить **Past Simple**, а когда **Present Perfect**. Держите простое правило «закрытой коробки»: если время **уже закончилось** и есть ответ на вопрос *когда?* (`yesterday, last summer, in 2022`) — коробка закрыта, это **Past Simple**. Если точная дата не названа и важен сам **жизненный опыт до сегодня** («бывал, уже сделал, ещё не успел») или период ещё не закрыт (`this week, this year`) — это **Present Perfect**.",
      formal:
        "**1. Грамматика Unit 2 с нуля «на пальцах» (LangRef p. 128):**\n" +
        "- **Past Simple (закрытое действие в прошлом — знаем КОГДА):**\n" +
        "  - *Формула:* `S + V2` (правильные `+ -ed`: `visited, travelled`; неправильные — 2-й столбец: `went, began, took, wrote`). Вопрос: `Did + S + V1?` Отрицание: `did not + V1` (после `did` глагол возвращается в 1-ю форму!).\n" +
        "  - *Маркеры:* `yesterday` (вчера), `last week / last year` (на прошлой неделе / в прошлом году), `in 2022` (в 2022 году), `two days ago` (два дня назад).\n" +
        "  - *Произношение `-ed`:* после `t/d` → `/ɪd/` (`landed, lasted`), после глухих → `/t/` (`jumped`), после звонких/гласных → `/d/` (`received`).\n" +
        "- **Present Perfect Simple (опыт в жизни без даты ИЛИ незавершённый период до сейчас):**\n" +
        "  - *Формула:* `I/You/We/They + have + V3`; `He/She/It + has + V3` (3-й столбец: `been, gone, done, written`). Вопрос: `Have/Has + S + V3?` (без `did`!).\n" +
        "  - *Маркеры:* `ever` (когда-либо — в вопросе перед $V_3$), `never` (никогда — перед $V_3$), `already` (уже — перед $V_3$), `yet` (ещё / уже — строго в **конце** отрицания и вопроса!), `this week / this year` (на этой неделе / в этом году).\n" +
        "- **Контрастная пара (почувствуй разницу):**\n" +
        "  - `We travelled to Italy last summer.` *(Мы ездили в Италию прошлым летом — прошлым летом уже закончилось → Past Simple.)*\n" +
        "  - `We have already travelled to three countries this year.` *(В этом году мы уже съездили в три страны — этот год ещё идёт + маркер `already` → Present Perfect.)*\n\n" +
        "**2. Вся лексика Unit 2 с русским переводом (учебник pp. 16–19, 128 + `vocabulary.md`):**\n" +
        "- **Базовые слова (p. 16, 128):** `travel` (путешествия вообще — неисчисляемое, НЕЛЬЗЯ *a travel*!), `trip` (короткая поездка туда-обратно: `a business trip` — командировка), `journey` (сам путь, дорога из А в Б), `destination` (пункт назначения), `package holiday` (пакетный тур «всё включено»), `abroad` (за границей / за границу — БЕЗ предлога `to`: `go abroad`).\n" +
        "- **Travel expressions из учебника (p. 16, 128):** `broadens the mind` / `broaden your horizons` (расширяет кругозор), `get away from it all` (сбежать от повседневной суеты), `experience different cultures` (познакомиться с другими культурами), `explore new places` (исследовать новые места), `see new sights` (увидеть новые достопримечательности), `meet new people` (знакомиться с новыми людьми), `become more independent` (стать более самостоятельным), `become more self-confident` (стать увереннее в себе), `find yourself` (найти себя), `do voluntary work` (заниматься волонтёрством), `learn new skills` (освоить новые навыки), `learn a new language` (выучить новый язык), `earn money` (зарабатывать деньги), `study for qualifications abroad` (учиться за границей ради диплома), `escape poverty` (вырваться из бедности).\n" +
        "- **Phrasal verbs 1 (p. 19, 128):** `set out` (отправляться в путь), `stop off` (заехать по дороге ненадолго), `carry on` (продолжать), `get back` (вернуться), `look around` (осмотреться), `check in` (зарегистрироваться в отеле/аэропорту), `lift off` (взлететь), `break down` (сломаться — о транспорте).\n" +
        "- **Актив из ДЗ (`12 Nov`, `10 Dec`, `vocabulary.md`):** `off the beaten track` (вне туристических маршрутов), `carbon footprint` (углеродный след), `cost-effective alternative` (экономичная альтернатива), `with all your senses` (всеми органами чувств), `armchair traveller` (диванный путешественник), `tourist trap` (туристическая ловушка), `change of scene` (смена обстановки), `on one's own` / `by oneself` (самостоятельно, в одиночку), `in company` (в компании), `safety concerns` (опасения за безопасность), `be inclined to (do sth)` (быть склонным сделать что-то), `create bonds` (создавать крепкие связи, сближать), `benefit from` (получать выгоду от), `cheer someone up` (подбодрить кого-то), `raise someone's spirits` (поднять настроение), `dishearten` (обескуражить, отбить охоту).\n\n" +
        "**3. Универсальные аргументы «за» и «против» (Travel):**\n" +
        "- *Реальные поездки vs документальные фильмы:* **За поездки** — опыт `with all your senses`, выход `off the beaten track`, рост уверенности (`self-confident`); **За фильмы** — `cost-effective alternative`, нулевой `carbon footprint`, нет `safety concerns`.\n" +
        "- *В группе vs в одиночку:* **За группу** — меньше `safety concerns`, `create bonds`, можно `benefit from` скидок; **За соло** — не зависишь от чужих планов (`do not depend on`), быстрее развиваешь самостоятельность.",
      symbolLegend: [
        { symbol: "`S + V2` / `did + V1`", meaning: "Past Simple: закрытое прошлое с датой (`yesterday, last year, in 2022`)" },
        { symbol: "`have/has + V3`", meaning: "Present Perfect Simple: жизненный опыт до сейчас (`ever, never, already, yet, this year`)" },
        { symbol: "`travel` (U)", meaning: "неисчисляемое слово; для одной поездки берите `a trip` или `a journey`" },
        { symbol: "`yet` (в конце)", meaning: "`already` / `ever` стоят перед $V_3$, а `yet` — строго в конце отрицания/вопроса" }
      ],
      workedExample: {
        title: "Воспроизводимый PEEL-параграф по Unit 2 (уровень A2+/B1: реальные поездки vs ТВ, 93 слова, 5 предложений)",
        problem:
          "Напишите академический абзац PEEL (90–110 слов, уровень A2+/B1, без сокращений) о том, почему живые путешествия за границу расширяют кругозор сильнее, чем документальные фильмы.",
        answer:
          "**[P]** Travelling to foreign countries in person broadens the mind much better than watching travel documentaries at home. **[E]** This is because real tourists can experience different cultures with all their senses instead of only looking at a screen as an armchair traveller. Consequently, going off the beaten track helps people learn new skills and become more self-confident. **[E]** For example, a student who goes abroad for summer voluntary work learns how to communicate with local people and solve everyday problems quickly. **[L]** Thus, real travel offers personal growth and unforgettable memories that television can never replace. *(93 слова, 5 предложений, 0 сокращений.)*"
      },
      steps: [
        {
          action: "Шаг 1 (P — простое сравнение): `Travelling to foreign countries in person broadens the mind much better than watching travel documentaries at home.`",
          why: "Подлежащее-герундий `Travelling ...` требует ед. ч. (`broadens` с `-s`), а фраза `broadens the mind` взята прямо из учебника (p. 16)."
        },
        {
          action: "Шаг 2 (E — 2 ясных предложения в Present Simple + `can`): раскрываем причину (`can experience different cultures with all their senses` vs `armchair traveller`) и следствие (`Consequently, going off the beaten track helps... become more self-confident`).",
          why: "Предложения короткие, грамматически безопасные (только Present Simple + `can`), при этом внутри сразу 5 точных коллокаций из `vocabulary.md` и учебника."
        },
        {
          action: "Шаг 3 (E — конкретный пример): `For example, a student who goes abroad for summer voluntary work learns how to communicate with local people and solve everyday problems quickly.`",
          why: "Проверяем `-s` после `a student`: `goes` и `learns`, а также `abroad` без предлога `to`."
        },
        {
          action: "Шаг 4 (L — вывод): `Thus, real travel offers personal growth and unforgettable memories that television can never replace.` Проверяем: 93 слова, 5 предложений, 0 сокращений, `travel` без артикля `a`.",
          why: "Ясный вывод без повторов слова `documentaries` (заменили на `television`)."
        }
      ],
      traps: [
        {
          title: "Артикль `a` перед `travel` и предлог `to` перед `abroad`",
          detail: "Неправильно: *a good travel*, *go to abroad*. Правильно: `a good trip`, `go abroad`."
        },
        {
          title: "Present Perfect с закрытой датой в прошлом",
          detail: "Неправильно: *I have visited Rome last summer.* Как только есть `last summer / in 2023 / yesterday`, нужен только Past Simple: `I visited Rome last summer.`"
        },
        {
          title: "Двойное прошедшее после `did`",
          detail: "Частая ошибка уровня A2: *Did you went?* / *He did not travelled.* Правильно: `Did you go?` / `He did not travel.` (`did` уже забрал прошедшее время на себя!)."
        }
      ],
      selfCheck: {
        question: "Выберите верную форму: `Last year we (went / have gone) on a package holiday, and this year we (already visited / have already visited) two new destinations.`",
        answer: "`went` (Past Simple, т.к. `Last year` — закрытое прошлое) и `have already visited` (Present Perfect, т.к. `this year` ещё идёт + маркер `already` перед $V_3$)."
      }
    },
    {
      id: "eng-kr-1712-c5",
      kind: "definition",
      title: "Unit 3: Work — Present Perfect Simple vs Continuous с нуля, предлоги с переводом и PEEL (A2+/B1)",
      prereqs: [
        {
          text: "Понимание зависимых предлогов (Dependent Prepositions), которые учатся строго парами.",
          termId: "dependent-preposition"
        },
        {
          text: "Разграничение Past Simple и Present Perfect Simple из Unit 2.",
          termId: "academic-collocation"
        }
      ],
      intuition:
        "Unit 3 (`pp. 26–35, LangRef p. 130` + ДЗ `19 Nov`, `26 Nov`) посвящён работе, домашнему офису и балансу работы и отдыха. Чтобы никогда не путать **Present Perfect Simple** и **Present Perfect Continuous**, задайте себе ровно один вопрос: вас интересует **«СКОЛЬКО / ГОТОВ ЛИ ИТОГ?»** (`Simple`) или **«КАК ДОЛГО ТЯНЕТСЯ ПРОЦЕСС ДО СЕЙЧАС?»** (`Continuous`). А в лексике держите в голове: русские предлоги тут не работают — пары `depend on`, `responsible for`, `fluency in`, `motivated by` нужно запомнить целиком.",
      visual: {
        type: "svg",
        caption: "Временная ось Units 2–3: Past Simple vs Present Perfect Simple (результат) vs Present Perfect Continuous (процесс и длительность)",
        content: `<svg viewBox="0 0 540 236" width="540" height="236" role="img" aria-label="Сравнение Past Simple, Present Perfect Simple и Present Perfect Continuous">
  <defs>
    <marker id="eng-c5-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#7B8498"/>
    </marker>
    <marker id="eng-c5-grn" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <path d="M0,0.5 L7,3.5 L0,6.5 Z" fill="#34D399"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="236" rx="10" fill="#0d111a" stroke="#262e40" stroke-width="1"/>
  <text x="270" y="22" fill="#E5E7EB" font-size="12.5" font-weight="700" text-anchor="middle">Ось времён Units 2–3: когда ставить Simple, а когда Continuous</text>

  <!-- Вертикальная линия NOW -->
  <line x1="455" y1="34" x2="455" y2="218" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="4 3"/>
  <rect x="430" y="210" width="50" height="18" rx="4" fill="#1c2231" stroke="#F59E0B" stroke-width="1"/>
  <text x="455" y="223" fill="#FCD34D" font-size="10" font-weight="700" text-anchor="middle">NOW</text>

  <!-- Строка 1: Past Simple -->
  <rect x="14" y="38" width="160" height="48" rx="6" fill="#161b26" stroke="#60A5FA" stroke-width="1.2"/>
  <text x="94" y="57" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Past Simple (V2)</text>
  <text x="94" y="74" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Закрыто: last year, in 2022</text>

  <line x1="186" y1="62" x2="516" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#eng-c5-arr)"/>
  <circle cx="290" cy="62" r="6" fill="#60A5FA"/>
  <text x="290" y="50" fill="#93C5FD" font-size="9.5" text-anchor="middle">Точная дата</text>
  <text x="290" y="80" fill="#9CA3AF" font-size="9.5" text-anchor="middle">He worked there in 2022.</text>

  <!-- Строка 2: Present Perfect Simple -->
  <rect x="14" y="96" width="160" height="48" rx="6" fill="#161b26" stroke="#34D399" stroke-width="1.2"/>
  <text x="94" y="115" fill="#6EE7B7" font-size="11" font-weight="700" text-anchor="middle">Pres. Perfect Simple</text>
  <text x="94" y="132" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Результат / how many</text>

  <line x1="186" y1="120" x2="516" y2="120" stroke="#475569" stroke-width="1.4" marker-end="url(#eng-c5-arr)"/>
  <circle cx="265" cy="120" r="5" fill="#34D399"/>
  <path d="M270,120 Q360,96 447,118" fill="none" stroke="#34D399" stroke-width="1.8" marker-end="url(#eng-c5-grn)"/>
  <text x="358" y="102" fill="#6EE7B7" font-size="9.5" text-anchor="middle">Итог к NOW (already / yet)</text>
  <text x="330" y="138" fill="#9CA3AF" font-size="9.5" text-anchor="middle">We have interviewed 50 people.</text>

  <!-- Строка 3: Present Perfect Continuous -->
  <rect x="14" y="154" width="160" height="52" rx="6" fill="#161b26" stroke="#A78BFA" stroke-width="1.2"/>
  <text x="94" y="172" fill="#A78BFA" font-size="10.5" font-weight="700" text-anchor="middle">Pres. Perf. Continuous</text>
  <text x="94" y="187" fill="#9CA3AF" font-size="9.5" text-anchor="middle">Процесс / how long</text>
  <text x="94" y="200" fill="#FCA5A5" font-size="9" text-anchor="middle">(без state verbs!)</text>

  <line x1="186" y1="180" x2="516" y2="180" stroke="#475569" stroke-width="1.4" marker-end="url(#eng-c5-arr)"/>
  <rect x="245" y="173" width="210" height="14" rx="7" fill="rgba(96, 165, 250, 0.14)" stroke="#A78BFA" stroke-width="1.5"/>
  <circle cx="245" cy="180" r="4.5" fill="#F59E0B"/>
  <text x="245" y="166" fill="#FCD34D" font-size="9.5" text-anchor="middle">since 2023</text>
  <text x="350" y="166" fill="#A78BFA" font-size="9.5" text-anchor="middle">← for 3 years (длится) →</text>
  <text x="342" y="202" fill="#9CA3AF" font-size="9.5" text-anchor="middle">She has been working from home for 3 years.</text>
</svg>`
      },
      formal:
        "**1. Грамматика Unit 3 с нуля «на пальцах» (LangRef p. 130):**\n" +
        "- **Present Perfect Simple (итог / количество / действие завершено):**\n" +
        "  - *Формула:* `have / has + V3`.\n" +
        "  - *Маркеры:* `already` (уже), `yet` (ещё), `how many / how much` (сколько), конкретное число (`five reports`, `500 people`).\n" +
        "- **Present Perfect Continuous (действие началось в прошлом и ВСЁ ЕЩЁ идёт сейчас):**\n" +
        "  - *Формула:* `have / has + been + V-ing` (`I have been working`, `She has been working`).\n" +
        "  - *Маркеры:* `how long` (как долго), `all day / all morning` (весь день / всё утро), **`for` + отрезок времени** (`for two hours` — 2 часа, `for three years` — 3 года), **`since` + точка начала** (`since 2022` — с 2022 года, `since Monday` — с понедельника).\n" +
        "- **Контрастная пара (почувствуй разницу):**\n" +
        "  - `She has written five emails today.` *(Она написала 5 писем сегодня — есть готовый результат и число 5 → Simple.)*\n" +
        "  - `She has been writing emails since 9 a.m.` *(Она пишет письма с 9 утра и до сих пор за экраном — важен процесс и длительность → Continuous.)*\n" +
        "- **Исключение State Verbs (p. 130):** глаголы состояния (`know` — знать, `like` — любить, `have` — владеть) НЕ ставятся в Continuous даже с `for / since`: `I have known John for five years.` *(Я знаю Джона 5 лет — НЕ `have been knowing`!)*\n\n" +
        "**2. Вся лексика Unit 3 с русским переводом (учебник pp. 26–30, 130 + `vocabulary.md`):**\n" +
        "- **Work adjectives (p. 130):** `challenging` (сложный, но развивающий), `exciting` (захватывающий), `flexible` (гибкий), `glamorous` (престижный, эффектный), `rewarding` (приносящий отдачу и удовольствие), `satisfying` (приносящий удовлетворение), `stimulating` (увлекательный, вдохновляющий); негативные: `monotonous` (монотонный), `repetitive` (однообразный, повторяющийся), `stressful` (стрессовый), `tedious` (утомительно скучный).\n" +
        "- **Dependent prepositions (p. 27, 130 — учить парами!):** `depend on` (зависеть от), `responsible for` (ответственный за), `fluency in` (свободное владение языком), `experience of` (опыт в чём-то), `knowledge of` (знание чего-то), `motivated by` (мотивированный чем-то), `report to` (подчиняться кому-то), `suitable for` (подходящий для), `prospects for` (перспективы для), `look for` (искать), `ability to` (способность что-то делать), `expected to` (от кого-то ожидается / требуется).\n" +
        "- **Time & work (p. 28–29, 130):** `spend time` (тратить время), `time-consuming` (отнимающий много времени), `time management` (управление временем), `work-life balance` (баланс работы и личной жизни), `workstation` (рабочее место со столом и ПК).\n" +
        "- **Актив из ДЗ (`19 Nov`, `26 Nov`, `vocabulary.md`):** `commute` (ежедневно ездить на работу), `shift work` (сменная работа), `annual bonus` (годовая премия), `be on call` (быть постоянно на связи / на дежурстве), `blur the boundaries` (размывать границы), `wind down` (расслабиться после работы), `take its toll on` (негативно сказаться на), `make a point of` (взять за правило), `set in` (наступать — об одиночестве/усталости), `miss out on` (упустить, лишиться чего-то), `derive fulfilment` (получать чувство самореализации), `no-brainer` (разг. элементарное решение — только для устной речи, не для PEEL!).\n\n" +
        "**3. Универсальные аргументы «за» и «против» (Work):**\n" +
        "- *Удалённая работа (Homeworking):* **За** — экономит время на `commute`, гибкий график, ниже стресс; **Против** — `blurs the boundaries` между работой и домом, трудно `wind down`, приходится `be on call`, что `takes its toll on` здоровье.\n" +
        "- *Удовлетворённость работой (Job Satisfaction):* **За зарплату** — финансовая безопасность и `annual bonus`; **За содержание работы** — `monotonous` и `repetitive` задачи быстро утомляют, а `stimulating` и `rewarding` проекты дают `fulfilment`.",
      symbolLegend: [
        { symbol: "`have/has + V3`", meaning: "Present Perfect Simple: готовый итог / количество (`how many`, `already`)" },
        { symbol: "`have/has + been + V-ing`", meaning: "Present Perfect Continuous: процесс идёт до `NOW` (`how long`, `for`, `since`)" },
        { symbol: "`for` vs `since`", meaning: "`for` = отрезок (`for 3 years`), `since` = точка старта (`since 2023`)" },
        { symbol: "`Prep`", meaning: "зависимый предлог: `depend on`, `responsible for`, `fluency in`, `motivated by`" }
      ],
      workedExample: {
        title: "Воспроизводимый PEEL-параграф по Unit 3 (уровень A2+/B1: минус удалёнки, 102 слова, 5 предложений)",
        problem:
          "В отличие от Карточки 2 (плюс удалёнки), напишите академический абзац PEEL (90–110 слов, уровень A2+/B1, без сокращений) о главном **минусе** удалённой работы для личной жизни.",
        answer:
          "**[P]** One major drawback of working from home is that it often blurs the boundaries between work and private life. **[E]** When an employee uses a workstation in the living room or bedroom, it is very hard to wind down in the evening. As a result, many remote workers feel that they are expected to be on call late at night, which takes its toll on their health. **[E]** For instance, many IT specialists who work remotely check urgent messages during dinner, so they cannot rest properly after work. **[L]** Therefore, without clear rules and good time management, homeworking can seriously harm an employee's work-life balance. *(102 слова, 5 предложений, 0 сокращений.)*"
      },
      steps: [
        {
          action: "Шаг 1 (P — прямой тезис в Present Simple): `One major drawback of working from home is that it often blurs the boundaries...` (добавили `-s` к `blurs` после `it`).",
          why: "Одна понятная проблема из `vocabulary.md` — размытие границ между работой и домом."
        },
        {
          action: "Шаг 2 (E — 2 простых предложения + пассивная связка Unit 3): связываем `workstation` дома → трудно `wind down` → через `As a result,` вставляем `are expected to be on call` (пассив + зависимый предлог `expected to`, p. 130) и `takes its toll on`.",
          why: "Вся грамматика — чистый Present Simple + один короткий пассив `are expected to`, но при этом задействовано сразу 5 выражений Unit 3."
        },
        {
          action: "Шаг 3 (E — живой бытовой пример): `For instance, many IT specialists who work remotely check urgent messages during dinner, so they cannot rest properly after work.`",
          why: "Максимально понятная фраза уровня A2+/B1 с полной формой `cannot` (без `can't`)."
        },
        {
          action: "Шаг 4 (L — вывод): `Therefore, without clear rules and good time management, homeworking can seriously harm an employee's work-life balance.` Проверяем: 102 слова, 5 предложений, 0 сокращений.",
          why: "Синонимы `working from home → remote workers → homeworking` убирают повторы и сохраняют высокий Lexical Resource."
        }
      ],
      traps: [
        {
          title: "Русская калька в зависимых предлогах",
          detail: "Неправильно: *depend from*, *responsible of*, *fluency on*, *motivated with*. Правильно (p. 130): `depend on`, `responsible for`, `fluency in`, `motivated by`, `experience of`, `report to`."
        },
        {
          title: "Путаница `for` и `since` + `have been knowing`",
          detail: "`for` = сколько времени длится (`for 3 years`), `since` = с какого момента (`since 2023`). Глагол `know` в Continuous не ставится: только `have known`."
        },
        {
          title: "Забыть `been` в Present Perfect Continuous",
          detail: "Ошибка уровня A2: *She has working here for two years.* В формуле строго 3 слова: `has` + **`been`** + `working`."
        }
      ],
      selfCheck: {
        question: "Выберите верные формы и предлоги: `He (has worked / has been working) from home (for / since) 2022, and he is responsible (of / for) a design team, although he (has known / has been knowing) his boss (for / since) only six months.`",
        answer: "`has been working` ... `since` 2022 (процесс с точки старта), `responsible for`, `has known` (`know` — state verb!) ... `for` only six months (отрезок времени)."
      }
    },
    {
      id: "eng-kr-1712-c6",
      kind: "definition",
      title: "Unit 4: Language — Future Forms и First Conditional с нуля, лексика с переводом и PEEL (A2+/B1)",
      prereqs: [
        {
          text: "Каркас PEEL-параграфа и проверка академического стиля без сокращений.",
          termId: "peel-paragraph"
        },
        {
          text: "Понимание зависимых предлогов и фразовых глаголов как цельных единиц.",
          termId: "dependent-preposition"
        }
      ],
      intuition:
        "В Unit 4 (`pp. 36–45, LangRef p. 132` + ДЗ `03 Dec`) две темы, на которых чаще всего спотыкаются на уровне A2: **три разных будущих времени** (в русском у нас одно «буду делать», а в английском прогноз, план и встреча по календарю выражаются по-разному) и **First Conditional**. Запомните золотое правило: союзы `if`, `when`, `as soon as`, `unless` **терпеть не могут `will`** — после них всегда ставится обычный **Present Simple**, даже если по-русски мы переводим будущим временем!",
      formal:
        "**1. Грамматика Unit 4 с нуля «на пальцах» (LangRef p. 132):**\n" +
        "- **Три формы будущего времени (Future Forms):**\n" +
        "  1) **`will + V1` (спонтанное решение прямо сейчас, обещание или прогноз):** маркеры `I think` (я думаю), `probably` (вероятно), `maybe` (возможно), `I am sure` (я уверен). Пример: `I think English will stay popular.` *(Я думаю, английский останется популярным.)*\n" +
        "  2) **`am / is / are + going to + V1` (заранее принятый план / намерение):** маркеры `next week / next year`, `plan to`. Пример: `I am going to take up Spanish next month.` *(Я собираюсь начать учить испанский в следующем месяце — уже решил заранее.)*\n" +
        "  3) **`am / is / are + V-ing` (Present Continuous — твёрдая договорённость с другим человеком + время/место):** маркеры `at 7 p.m.`, `tomorrow morning`, `on Monday`. Пример: `I am meeting my tutor at six.` *(Я встречаюсь с преподавателем в шесть — уже договорились и записали в календарь.)*\n" +
        "- **Контрастная пара будущего:**\n" +
        "  - `I will help you with this exercise!` *(Я помогу тебе с этим упражнением — решил спонтанно в секунду разговора → `will`.)*\n" +
        "  - `We are going to visit London next summer.` *(Мы собираемся поехать в Лондон следующим летом — обдуманный план → `going to`.)*\n" +
        "- **First Conditional (реальное условие на будущее):**\n" +
        "  - *Формула:* $$\\text{If / When / As soon as / Unless} + \\text{Present Simple}, \\quad \\text{will / can / may / should} + V_1$$\n" +
        "  - *Контрастная пара с переводом:*\n" +
        "    - `If you practise every day, your English will improve.` *(Если ты будешь заниматься каждый день, твой английский улучшится — после `If` стоит Present Simple `practise`, БЕЗ `will`!)*\n" +
        "    - `Unless we protect local languages, they will become extinct.` *(Если мы не защитим местные языки, они вымрут — `Unless` уже значит «если не», поэтому `do not` внутри `unless`-части ЗАПРЕЩЁН!)*\n" +
        "  - *Запятая:* если `If / Unless` стоит в начале предложения — запятая ставится; если в середине — запятая не нужна (`Your English will improve if you practise every day`).\n\n" +
        "**2. Вся лексика Unit 4 с русским переводом (учебник pp. 36–41, 132 + `vocabulary.md`):**\n" +
        "- **Language learning (p. 36, 132):** `accent` (акцент), `bilingual` (двуязычный), `dialect` (диалект), `false friend` (ложный друг переводчика), `foreign language` (иностранный язык), `grammar` (грамматика), `native (adj)` (родной — `native language / speaker`), `pronunciation` (произношение), `second language` (второй язык), `slang` (сленг).\n" +
        "- **Phrasal verbs 2 (p. 37, 132 — все 9 с переводом):** `keep up with` (не отставать, идти в ногу с), `pick up` (легко выучить, схватить на лету), `catch on` (понять, уловить суть), `fall behind` (отставать в учёбе/работе), `get by` (объясняться на базовом уровне, справляться), `let (someone) down` (подвести кого-то), `take up` (начать заниматься чем-то новым), `take off` (резко пойти в гору, взлететь), `pay off` (окупиться, принести плоды).\n" +
        "- **Language style & register (p. 40–41, 132):** `appropriate` (уместный), `context` (контекст), `familiar` (знакомый, неформальный), `formal` (официальный), `informal` (неформальный), `friendly` (дружелюбный), `humorous` (шутливый), `medium` (способ/канал общения), `polite` (вежливый), `register` (стиль/регистр речи).\n" +
        "- **6 академических глаголов из ДЗ 03 Dec (`vocabulary.md`):** `resolve (a misunderstanding)` (уладить недопонимание), `venture (into)` (отважиться отправиться в), `enquire (about)` (узнавать, наводить справки о), `render (unnecessary)` (делать ненужным), `seek` (искать, стремиться к), `cope (with / without)` (справляться с / обходиться без).\n" +
        "- **Money idioms (p. 38, 132 — для чтения и аудирования):** `be broke` (быть на мели), `splash out on` (раскошелиться на), `rip someone off` (ободрать, завысить цену), `tighten your belt` (затянуть пояс, экономить), `pass the buck` (переложить ответственность), `a cheapskate` (скупердяй), `go on a spending spree` (устроить безудержный шопинг), `look like a million dollars` (выглядеть на миллион).\n\n" +
        "**3. Универсальные аргументы «за» и «против» (Language):**\n" +
        "- *Учить местный язык vs переводчики:* **За изучение** — помогает `resolve misunderstandings`, `enquire about` еду/аллергии и `get by` без интернета; **Против** — для короткого отпуска приложения и гиды `render` изучение языка ненужным, туристы могут `cope without` него.\n" +
        "- *Глобальный английский vs защита местных языков:* **За английский** — единый язык для науки и работы; **За защиту** — родной язык хранит культурную идентичность (`cultural identity`), а `bilingual` школы сохраняют оба языка.",
      symbolLegend: [
        { symbol: "`will` / `going to` / `V-ing`", meaning: "прогноз или решение сейчас / заранее принятый план / твёрдая договорённость" },
        { symbol: "`If + Pres. S, will + V1`", meaning: "First Conditional: реальное условие на будущее (БЕЗ `will` после `if / when`!)" },
        { symbol: "`Unless` = `if not`", meaning: "«если не»: внутри своей части всегда утвердительный глагол (без `do not`)" },
        { symbol: "`Register`", meaning: "стиль речи: `formal` для академического PEEL, `informal / slang` для друзей" }
      ],
      workedExample: {
        title: "Воспроизводимый PEEL-параграф по Unit 4 (уровень A2+/B1: местный язык в поездках, 96 слов, 5 предложений)",
        problem:
          "Напишите академический абзац PEEL (90–110 слов, уровень A2+/B1, без сокращений) о том, почему учить базовые фразы местного языка всё равно полезно даже при наличии переводчиков.",
        answer:
          "**[P]** Learning basic phrases of a local language clearly pays off when people travel to foreign countries. **[E]** This is because translation apps cannot always resolve simple misunderstandings if the internet stops working or a situation is urgent. Consequently, tourists who pick up a few useful words can get by easily and enquire about local transport or food. **[E]** For instance, a traveller who visits small towns in Spain can safely ask about food allergies and feel much more comfortable with local residents. **[L]** Clearly, spending a little time on foreign language skills makes every trip safer and more enjoyable. *(96 слов, 5 предложений, 0 сокращений.)*"
      },
      steps: [
        {
          action: "Шаг 1 (P — тезис + `when` без `will`): `Learning basic phrases of a local language clearly pays off when people travel to foreign countries.`",
          why: "Короткое понятное предложение в Present Simple сразу использует фразовый глагол `pays off` (p. 37) и правило «после `when` — Present Simple»."
        },
        {
          action: "Шаг 2 (E — 2 ясных предложения с `if` без `will`): `cannot always resolve simple misunderstandings if the internet stops working...` и через `Consequently,` вставляем `pick up`, `get by`, `enquire about`.",
          why: "Опора на `cannot` и `can` делает грамматику безошибочной на уровне A2+, при этом внутри работают 4 целевые единицы Unit 4 + ДЗ `03 Dec`."
        },
        {
          action: "Шаг 3 (E — живой пример): `For instance, a traveller who visits small towns in Spain can safely ask about food allergies and feel much more comfortable with local residents.`",
          why: "Конкретная страна и понятная ситуация (`food allergies` из ДЗ `03 Dec`), без громоздких причастных оборотов."
        },
        {
          action: "Шаг 4 (L — вывод): `Clearly, spending a little time on foreign language skills makes every trip safer and more enjoyable.` Проверяем: 96 слов, 5 предложений, 0 сокращений.",
          why: "Подлежащее-герундий `spending ...` в ед. ч. → глагол `makes` с `-s`; синоним `trip` вместо повторения `travel`."
        }
      ],
      traps: [
        {
          title: "Лишний `will` после `if`, `when`, `as soon as`, `unless`",
          detail: "Неправильно: *If the internet will stop working...* / *When the train will arrive...* Правильно: `If the internet stops working...` / `When the train arrives...`"
        },
        {
          title: "Двойное отрицание после `unless`",
          detail: "Неправильно: *Unless we do not protect languages...* (`unless` уже содержит «не»). Правильно: `Unless we protect languages, they will disappear.`"
        },
        {
          title: "Путаница `take up` vs `take off` и `pick up` vs `keep up with`",
          detail: "`take up` = начать новое хобби/язык; `take off` = резко пойти в гору. `pick up` = легко подхватить на лету; `keep up with` = успевать наравне со всеми (антоним — `fall behind`)."
        }
      ],
      selfCheck: {
        question: "Исправьте 2 ошибки в предложении: `Unless you will not practise speaking, you are going to falling behind in English.`",
        answer: "`Unless you practise speaking, you will fall behind in English.` (или `are going to fall behind`): после `unless` убираем и `will`, и `not`, а после `going to` ставим инфинитив `fall`."
      }
    }
  ]
});
