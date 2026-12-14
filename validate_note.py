#!/usr/bin/env python3
"""
Валидатор качества конспектов для study-hub/.
Запуск:
    py study-hub/validate_note.py [--strict] <путь_к_файлу.js>

Качество `intuition` (длина, не копия `formal`) по умолчанию даёт WARN;
с флагом --strict (обязателен для НОВЫХ конспектов) — ошибка.
    python study-hub/validate_note.py <путь_к_файлу.js>
"""

import difflib
import json
import os
import re
import shutil
import subprocess
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

# Качество объяснения: по умолчанию WARN (старые файлы не падают), с флагом --strict — ошибка.
MIN_INTUITION_CHARS = 250
MIN_INTUITION_SENTENCES = 3
STRICT_QUALITY = False
WARNINGS: list[str] = []

ALLOWED_KINDS = {"definition", "theorem", "intuition", "trap", "algorithm", "proof"}
ALLOWED_TASK_DIFFICULTIES = {"базовая", "средняя", "сложная", "экзамен"}
ALLOWED_VISUAL_TYPES = {"svg", "matrix", "interactive", "html"}

BANNED_PATTERNS = [
    (r"\bочевидн(?:о|ость|ый|ая|ое|ые|ых|ым|ыми|ом)\b", "очевидно"),
    (r"\bлегко\s+видеть\b", "легко видеть"),
    (r"\bлегко\s+заметить\b", "легко заметить"),
    (r"\bнетрудно\s+заметить\b", "нетрудно заметить"),
    (r"\bтривиально\b", "тривиально"),
    (r"\bкак\s+известно\b", "как известно"),
    (r"\bпропустим\s+выкладки\b", "пропустим выкладки"),
    (r"\bоткуда\s+ясно\b", "откуда ясно"),
]

VISUAL_TOPIC_RE = re.compile(
    r"(матриц|вектор|геометр|плоскост|прям(?:ая|ой|ую|ые|ых)|базис|минор|ранг|"
    r"гаусс|граф|дерев|остов|график|предел|окрестност|подпространств|проекци|"
    r"определител|детерминант|фср|слу)",
    re.IGNORECASE,
)


def is_non_empty_str(val) -> bool:
    return isinstance(val, str) and len(val.strip()) > 0


def scan_banned_phrases(raw_text: str) -> list[str]:
    errors = []
    lines = raw_text.splitlines()
    for line_no, line in enumerate(lines, start=1):
        for pattern, label in BANNED_PATTERNS:
            for match in re.finditer(pattern, line, flags=re.IGNORECASE):
                errors.append(
                    f"Строка {line_no}: запрещённая ленивая фраза «{match.group(0)}» (бан: «{label}»)."
                )
    return errors


def parse_notes_with_node(file_path: Path) -> tuple[list, str | None]:
    node_exe = shutil.which("node")
    if not node_exe:
        return [], "node_not_found"

    js_runner = r"""
const fs = require('fs');
const vm = require('vm');
const filePath = process.argv[1];
const code = fs.readFileSync(filePath, 'utf8');
const sandbox = {
  window: { STUDY_NOTES: [], STUDY_GLOSSARY: [], PRACTICE_BANK: [] },
  console: { log: () => {}, warn: () => {}, error: () => {} }
};
sandbox.globalThis = sandbox;
sandbox.self = sandbox;
try {
  vm.runInNewContext(code, sandbox, { filename: filePath, timeout: 3000 });
  if (!Array.isArray(sandbox.window.STUDY_NOTES)) {
    process.stderr.write('window.STUDY_NOTES должен быть массивом.');
    process.exit(2);
  }
  process.stdout.write(JSON.stringify(sandbox.window.STUDY_NOTES));
} catch (err) {
  process.stderr.write(String(err && err.stack ? err.stack : err));
  process.exit(3);
}
"""
    proc = subprocess.run(
        [node_exe, "-e", js_runner, str(file_path)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if proc.returncode != 0:
        return [], f"Ошибка JS-синтаксиса или выполнения:\n{proc.stderr.strip()}"

    try:
        data = json.loads(proc.stdout)
        return data, None
    except json.JSONDecodeError as exc:
        return [], f"Не удалось сериализовать разобранные данные конспекта: {exc}"


def parse_notes_fallback_python(raw_text: str) -> tuple[list, str | None]:
    m = re.search(r"window\.STUDY_NOTES\.push\s*\(\s*(\{.*\})\s*\)\s*;?", raw_text, flags=re.DOTALL)
    if not m:
        return [], "Не найдена конструкция window.STUDY_NOTES.push({...})."
    try:
        note = json.loads(m.group(1))
        return [note], None
    except json.JSONDecodeError as exc:
        return [], (
            f"Node.js не найден, а Python JSON-парсер не смог разобрать JS-объект ({exc}). "
            "Установите Node.js или используйте валидный JSON внутри push()."
        )


def validate_visual_obj(visual, context: str, require_caption: bool) -> list[str]:
    errs = []
    if not isinstance(visual, dict):
        return [f"{context}: поле `visual` должно быть объектом."]
    vtype = visual.get("type")
    if vtype not in ALLOWED_VISUAL_TYPES:
        errs.append(
            f"{context}: `visual.type` должен быть одним из {sorted(ALLOWED_VISUAL_TYPES)}, получено {vtype!r}."
        )
    if require_caption and not is_non_empty_str(visual.get("caption")):
        errs.append(f"{context}: `visual.caption` не должен быть пустым.")
    if vtype in ("svg", "html"):
        content = visual.get("content")
        if not is_non_empty_str(content):
            errs.append(f"{context}: `visual.content` для типа `{vtype}` пуст.")
        elif vtype == "svg" and "<svg" not in content.lower():
            errs.append(f"{context}: `visual.content` для типа `svg` должен содержать тег `<svg`.")
    elif vtype == "matrix":
        spec = visual.get("spec")
        if not isinstance(spec, dict) or not isinstance(spec.get("steps"), list) or len(spec["steps"]) == 0:
            errs.append(f"{context}: `visual.spec.steps` для типа `matrix` должен быть непустым списком.")
    elif vtype == "interactive":
        if not is_non_empty_str(visual.get("widgetId")):
            errs.append(f"{context}: `visual.widgetId` для типа `interactive` не должен быть пустым.")
    return errs


def needs_visual(note: dict) -> bool:
    if note.get("subjectId") == "linalg":
        return True
    chunks = [
        str(note.get("title", "")),
        str(note.get("summary", "")),
        " ".join(str(t) for t in note.get("tags", []) if t),
    ]
    for card in note.get("cards", []):
        if isinstance(card, dict):
            chunks.append(str(card.get("title", "")))
            chunks.append(str(card.get("intuition", "")))
            chunks.append(str(card.get("formal", "")))
    combined = " ".join(chunks)
    return bool(VISUAL_TOPIC_RE.search(combined))


def validate_steps_list(steps, field_name: str, context: str) -> list[str]:
    errs = []
    if not isinstance(steps, list) or len(steps) == 0:
        return [f"{context}: обязательный список `{field_name}` отсутствует или пуст."]
    for idx, step in enumerate(steps, start=1):
        s_ctx = f"{context} -> {field_name}[{idx}]"
        if not isinstance(step, dict):
            errs.append(f"{s_ctx}: шаг должен быть объектом {{ action, why }}.")
            continue
        if not is_non_empty_str(step.get("action")):
            errs.append(f"{s_ctx}: отсутствует или пусто поле `action` (что делаем).")
        if not is_non_empty_str(step.get("why")):
            errs.append(f"{s_ctx}: отсутствует или пусто поле `why` (почему имеем право / откуда число).")
    return errs


def validate_task_card(card: dict, c_ctx: str, is_linalg: bool) -> tuple[list[str], bool]:
    errs = []
    has_valid_visual = False

    if card.get("kind") != "task":
        errs.append(f"{c_ctx}: в семинаре/домашке поле `kind` должно быть `'task'`, получено {card.get('kind')!r}.")

    for req_str in ("id", "title", "source", "condition", "hint1", "hint2", "answer"):
        if not is_non_empty_str(card.get(req_str)):
            errs.append(f"{c_ctx}: обязательное поле `{req_str}` отсутствует или пусто.")

    diff = card.get("difficulty")
    if diff not in ALLOWED_TASK_DIFFICULTIES:
        errs.append(
            f"{c_ctx}: поле `difficulty` должно быть из {sorted(ALLOWED_TASK_DIFFICULTIES)}, получено {diff!r}."
        )

    errs.extend(validate_steps_list(card.get("steps"), "steps", c_ctx))

    traps = card.get("traps")
    if not isinstance(traps, list) or len(traps) == 0:
        errs.append(f"{c_ctx}: обязательное поле `traps` отсутствует или пусто.")
    else:
        for t_idx, tr in enumerate(traps, start=1):
            tr_ok = is_non_empty_str(tr) or (
                isinstance(tr, dict) and (is_non_empty_str(tr.get("detail")) or is_non_empty_str(tr.get("text")))
            )
            if not tr_ok:
                errs.append(f"{c_ctx} -> traps[{t_idx}]: ловушка пуста (нужен `detail` или строка).")

    if "visual" in card and card["visual"] is not None:
        v_errs = validate_visual_obj(card["visual"], c_ctx, require_caption=is_linalg)
        errs.extend(v_errs)
        if not v_errs:
            has_valid_visual = True

    return errs, has_valid_visual


def strip_math(text: str) -> str:
    text = re.sub(r"\$\$.*?\$\$", " ", text, flags=re.DOTALL)
    text = re.sub(r"\$[^$]*\$", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def count_sentences(text: str) -> int:
    parts = re.split(r"(?<=[.!?…])\s+|\n+", text)
    return sum(1 for p in parts if len(re.findall(r"[A-Za-zА-Яа-яЁё]{2,}", p)) >= 3)


def check_explanation_quality(card: dict, c_ctx: str) -> list[str]:
    """Проверка, что intuition — настоящее объяснение, а не отписка и не копия formal."""
    issues = []
    intu = card.get("intuition")
    if not is_non_empty_str(intu):
        return issues
    prose = strip_math(intu)
    n_chars = len(prose)
    n_sent = count_sentences(prose)
    if n_chars < MIN_INTUITION_CHARS and n_sent < MIN_INTUITION_SENTENCES:
        issues.append(
            f"{c_ctx}: `intuition` слишком короткое ({n_chars} симв. текста без формул, {n_sent} предл.): "
            f"нужно ≥{MIN_INTUITION_CHARS} символов или ≥{MIN_INTUITION_SENTENCES} содержательных предложений — "
            "связное объяснение зачем это нужно и как работает, а не однострочное определение."
        )
    formal = card.get("formal")
    if is_non_empty_str(formal):
        ratio = difflib.SequenceMatcher(None, re.sub(r"\s+", " ", intu.strip()), re.sub(r"\s+", " ", formal.strip())).ratio()
        if ratio > 0.8:
            issues.append(f"{c_ctx}: `intuition` почти совпадает с `formal` (сходство {ratio:.0%}) — объяснение подменено формулировкой.")
        elif n_chars < MIN_INTUITION_CHARS and len(strip_math(formal)) > 2 * max(n_chars, 1) and n_sent < MIN_INTUITION_SENTENCES + 1:
            issues.append(f"{c_ctx}: `formal` содержательнее `intuition` — объяснение должно идти первым и быть главным.")
    return issues


def validate_note(note: dict, note_idx: int) -> tuple[list[str], int]:
    errs = []
    n_ctx = f"Конспект #{note_idx} ({note.get('id', 'без id')})"
    if not isinstance(note, dict):
        return [f"{n_ctx}: элемент STUDY_NOTES должен быть объектом."], 0

    for req_field in ("id", "subjectId", "title", "summary"):
        if not is_non_empty_str(note.get(req_field)):
            errs.append(f"{n_ctx}: обязательное поле `{req_field}` отсутствует или пусто.")

    sources = note.get("sources")
    if not isinstance(sources, list) or len(sources) == 0 or not all(is_non_empty_str(s) for s in sources):
        errs.append(f"{n_ctx}: поле `sources` должно быть непустым списком путей к исходным файлам.")

    cards = note.get("cards")
    if not isinstance(cards, list) or len(cards) == 0:
        errs.append(f"{n_ctx}: поле `cards` должно быть непустым списком карточек.")
        return errs, 0

    category = note.get("category") or "lecture"
    is_practice_note = category in ("seminar", "homework")
    if is_practice_note:
        tags = note.get("tags")
        if not isinstance(tags, list) or len(tags) == 0 or not all(is_non_empty_str(t) for t in tags):
            errs.append(f"{n_ctx}: для категории `{category}` поле `tags` должно быть непустым списком тегов.")

    valid_visual_count = 0
    is_linalg = note.get("subjectId") == "linalg"
    quality_issues: list[str] = []

    for c_idx, card in enumerate(cards, start=1):
        c_ctx = f"{n_ctx} -> карточка #{c_idx} ({card.get('id', 'без id') if isinstance(card, dict) else '?'})"
        if not isinstance(card, dict):
            errs.append(f"{c_ctx}: карточка должна быть объектом.")
            continue

        if is_practice_note:
            c_errs, has_vis = validate_task_card(card, c_ctx, is_linalg=is_linalg)
            errs.extend(c_errs)
            if has_vis:
                valid_visual_count += 1
            continue

        for req_str in ("id", "title", "intuition", "formal"):
            if not is_non_empty_str(card.get(req_str)):
                errs.append(f"{c_ctx}: обязательное поле `{req_str}` отсутствует или пусто.")

        kind = card.get("kind")
        if kind not in ALLOWED_KINDS:
            errs.append(f"{c_ctx}: поле `kind` должно быть из {sorted(ALLOWED_KINDS)}, получено {kind!r}.")

        # prereqs: устарело, полностью игнорируется (в карточках больше не рендерится).

        # качество объяснения (intuition) и честность formal
        quality_issues.extend(check_explanation_quality(card, c_ctx))

        # symbolLegend
        legend = card.get("symbolLegend")
        if not isinstance(legend, list) or len(legend) == 0:
            errs.append(f"{c_ctx}: обязательное поле `symbolLegend` отсутствует или пусто.")
        else:
            for l_idx, item in enumerate(legend, start=1):
                if not isinstance(item, dict) or not is_non_empty_str(item.get("symbol")) or not is_non_empty_str(item.get("meaning")):
                    errs.append(f"{c_ctx} -> symbolLegend[{l_idx}]: требуются непустые `symbol` и `meaning`.")

        # workedExample
        ex = card.get("workedExample")
        ex_ok = is_non_empty_str(ex) or (isinstance(ex, dict) and is_non_empty_str(ex.get("problem")))
        if not ex_ok:
            errs.append(f"{c_ctx}: обязательное поле `workedExample` отсутствует или не содержит `problem`.")

        # steps (action + why)
        errs.extend(validate_steps_list(card.get("steps"), "steps", c_ctx))

        # proofSteps (optional, but if present must satisfy action + why)
        if "proofSteps" in card and card["proofSteps"] is not None:
            errs.extend(validate_steps_list(card["proofSteps"], "proofSteps", c_ctx))

        # traps
        traps = card.get("traps")
        if not isinstance(traps, list) or len(traps) == 0:
            errs.append(f"{c_ctx}: обязательное поле `traps` отсутствует или пусто.")
        else:
            for t_idx, tr in enumerate(traps, start=1):
                tr_ok = is_non_empty_str(tr) or (
                    isinstance(tr, dict) and (is_non_empty_str(tr.get("detail")) or is_non_empty_str(tr.get("text")))
                )
                if not tr_ok:
                    errs.append(f"{c_ctx} -> traps[{t_idx}]: ловушка пуста (нужен `detail` или строка).")

        # selfCheck
        sc = card.get("selfCheck")
        if not isinstance(sc, dict) or not is_non_empty_str(sc.get("question")) or not is_non_empty_str(sc.get("answer")):
            errs.append(f"{c_ctx}: поле `selfCheck` должно содержать непустые `question` и `answer`.")

        # visual (if present, validate; also count for visual-topic check)
        if "visual" in card and card["visual"] is not None:
            v_errs = validate_visual_obj(card["visual"], c_ctx, require_caption=is_linalg)
            errs.extend(v_errs)
            if not v_errs:
                valid_visual_count += 1

    if not is_practice_note and needs_visual(note) and valid_visual_count == 0:
        errs.append(
            f"{n_ctx}: тема связана с геометрией/матрицами/векторами/графиками/графами — "
            "необходима хотя бы одна валидная визуализация (`visual`) в карточках."
        )

    if STRICT_QUALITY:
        errs.extend(quality_issues)
    else:
        WARNINGS.extend(quality_issues)

    return errs, len(cards)


def main() -> int:
    global STRICT_QUALITY
    args = [a for a in sys.argv[1:] if a != "--strict"]
    STRICT_QUALITY = len(args) != len(sys.argv) - 1
    if len(args) < 1:
        print("Использование: py study-hub/validate_note.py [--strict] <путь_к_файлу.js>")
        return 2

    target = Path(args[0])
    if not target.is_file():
        print(f"ОШИБКА: файл не найден: {target}")
        return 1

    raw_text = target.read_text(encoding="utf-8", errors="replace")
    all_errors = scan_banned_phrases(raw_text)

    notes, parse_err = parse_notes_with_node(target)
    if parse_err == "node_not_found":
        notes, parse_err = parse_notes_fallback_python(raw_text)

    if parse_err:
        all_errors.append(parse_err)
    elif not notes:
        all_errors.append("Файл не зарегистрировал ни одного конспекта в `window.STUDY_NOTES`.")
    else:
        total_cards = 0
        for idx, note in enumerate(notes, start=1):
            n_errs, count = validate_note(note, idx)
            all_errors.extend(n_errs)
            total_cards += count

    if all_errors:
        print(f"VALIDATION FAILED: {target}")
        for err in all_errors:
            print(f"  - {err}")
        return 1

    if WARNINGS:
        print(f"WARN: {target}: {len(WARNINGS)} замечаний по качеству объяснения (файл стоит переписать; --strict сделает их ошибками)")
        for w in WARNINGS[:15]:
            print(f"  ~ {w}")
        if len(WARNINGS) > 15:
            print(f"  ~ ... и ещё {len(WARNINGS) - 15}")
    print(f"OK: {target} ({total_cards} cards validated)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
