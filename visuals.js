(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSingleMatrix(step) {
    var rows = step.rows || [];
    var colCount = rows[0] ? rows[0].length : 1;
    var augAfter = typeof step.augAfterCol === "number" ? step.augAfterCol : -1;
    var highlights = step.highlights || [];

    var highlightMap = {};
    highlights.forEach(function (h) {
      highlightMap[h.r + ":" + h.c] = h.kind || "basis";
    });

    var box = document.createElement("div");
    box.className = "matrix-step-box";

    if (step.label) {
      var lbl = document.createElement("div");
      lbl.className = "matrix-step-label";
      lbl.textContent = step.label;
      box.appendChild(lbl);
    }

    var grid = document.createElement("div");
    grid.className = "math-matrix";
    grid.style.gridTemplateColumns = "repeat(" + colCount + ", auto)";

    if (Array.isArray(step.colTags) && step.colTags.length === colCount) {
      step.colTags.forEach(function (tag) {
        var tEl = document.createElement("div");
        var text = typeof tag === "string" ? tag : (tag.label || "");
        var kind = typeof tag === "object" && tag.kind ? tag.kind : "";
        var cls = ["m-col-tag"];
        if (kind === "pivot" || /^гл/i.test(text)) cls.push("m-col-tag--pivot");
        else if (kind === "free" || /^св/i.test(text)) cls.push("m-col-tag--free");
        else if (kind === "rhs" || text === "B") cls.push("m-col-tag--rhs");
        tEl.className = cls.join(" ");
        tEl.textContent = text;
        grid.appendChild(tEl);
      });
    }

    rows.forEach(function (row, rIdx) {
      row.forEach(function (val, cIdx) {
        var cell = document.createElement("div");
        var cls = ["m-cell"];
        var kind = highlightMap[rIdx + ":" + cIdx];
        if (kind === "pivot") cls.push("m-cell--pivot");
        else if (kind === "basis") cls.push("m-cell--basis");
        else if (kind === "changed") cls.push("m-cell--changed");
        else if (String(val).trim() === "0") cls.push("m-cell--zero");

        if (augAfter >= 0 && cIdx === augAfter + 1) {
          cls.push("m-cell--aug");
        }
        cell.className = cls.join(" ");
        cell.textContent = String(val);
        grid.appendChild(cell);
      });
    });

    box.appendChild(grid);
    return box;
  }

  function renderMatrixVisual(spec) {
    var wrap = document.createElement("div");
    wrap.className = "matrix-chain matrix-steps-row";
    var steps = (spec && spec.steps) || [];

    steps.forEach(function (step, idx) {
      if (idx > 0) {
        var arrow = document.createElement("div");
        arrow.className = "m-arrow";
        arrow.innerHTML =
          "<span>" +
          escapeHtml(step.opLabel || "~") +
          "</span><span aria-hidden=\"true\">→</span>";
        wrap.appendChild(arrow);
      }
      wrap.appendChild(renderSingleMatrix(step));
    });
    return wrap;
  }

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs || {}).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
    return el;
  }

  function mountLinearCombination2D(container, config) {
    var v1 = (config && config.v1) || [2, 1];
    var v2 = (config && config.v2) || [-1, 2];
    var c1 = 1;
    var c2 = 1;

    var svg = createSvgEl("svg", {
      viewBox: "0 0 420 260",
      width: "420",
      height: "260",
      role: "img",
      "aria-label": "Интерактивная линейная комбинация двух векторов на плоскости"
    });

    var defs = createSvgEl("defs");
    function addMarker(id, color) {
      var m = createSvgEl("marker", {
        id: id,
        markerWidth: 8,
        markerHeight: 8,
        refX: 6,
        refY: 3,
        orient: "auto"
      });
      m.appendChild(createSvgEl("path", { d: "M0,0 L7,3 L0,6 Z", fill: color }));
      defs.appendChild(m);
    }
    addMarker("arr-v1", "#60A5FA");
    addMarker("arr-v2", "#F59E0B");
    addMarker("arr-res", "#34D399");
    svg.appendChild(defs);

    var ox = 210;
    var oy = 135;
    var scale = 28;

    // Сетка
    for (var gx = -6; gx <= 6; gx++) {
      svg.appendChild(
        createSvgEl("line", {
          x1: ox + gx * scale,
          y1: 15,
          x2: ox + gx * scale,
          y2: 245,
          stroke: gx === 0 ? "#475569" : "#1e2636",
          "stroke-width": gx === 0 ? 1.5 : 1
        })
      );
    }
    for (var gy = -4; gy <= 4; gy++) {
      svg.appendChild(
        createSvgEl("line", {
          x1: 20,
          y1: oy - gy * scale,
          x2: 400,
          y2: oy - gy * scale,
          stroke: gy === 0 ? "#475569" : "#1e2636",
          "stroke-width": gy === 0 ? 1.5 : 1
        })
      );
    }

    var poly = createSvgEl("polygon", {
      fill: "rgba(52, 211, 153, 0.14)",
      stroke: "rgba(52, 211, 153, 0.4)",
      "stroke-dasharray": "4 3"
    });
    var line1 = createSvgEl("line", { stroke: "#60A5FA", "stroke-width": 2.5, "marker-end": "url(#arr-v1)" });
    var line2 = createSvgEl("line", { stroke: "#F59E0B", "stroke-width": 2.5, "marker-end": "url(#arr-v2)" });
    var lineRes = createSvgEl("line", { stroke: "#34D399", "stroke-width": 3, "marker-end": "url(#arr-res)" });

    var txt1 = createSvgEl("text", { fill: "#60A5FA", "font-size": 12, "font-weight": 600 });
    var txt2 = createSvgEl("text", { fill: "#F59E0B", "font-size": 12, "font-weight": 600 });
    var txtR = createSvgEl("text", { fill: "#34D399", "font-size": 12, "font-weight": 700 });

    svg.appendChild(poly);
    svg.appendChild(line1);
    svg.appendChild(line2);
    svg.appendChild(lineRes);
    svg.appendChild(txt1);
    svg.appendChild(txt2);
    svg.appendChild(txtR);

    var readout = document.createElement("div");
    readout.className = "widget-readout";

    var controls = document.createElement("div");
    controls.className = "widget-controls";

    function makeSlider(name, initial, onInput) {
      var label = document.createElement("label");
      label.className = "widget-slider-label";
      var span = document.createElement("span");
      span.textContent = name + " = " + initial.toFixed(1);
      var input = document.createElement("input");
      input.type = "range";
      input.min = "-2";
      input.max = "2";
      input.step = "0.5";
      input.value = String(initial);
      input.addEventListener("input", function () {
        var v = parseFloat(input.value);
        span.textContent = name + " = " + v.toFixed(1);
        onInput(v);
      });
      label.appendChild(span);
      label.appendChild(input);
      controls.appendChild(label);
    }

    function update() {
      var p1x = ox + c1 * v1[0] * scale;
      var p1y = oy - c1 * v1[1] * scale;
      var p2x = ox + c2 * v2[0] * scale;
      var p2y = oy - c2 * v2[1] * scale;
      var rx = c1 * v1[0] + c2 * v2[0];
      var ry = c1 * v1[1] + c2 * v2[1];
      var prx = ox + rx * scale;
      var pry = oy - ry * scale;

      poly.setAttribute("points", ox + "," + oy + " " + p1x + "," + p1y + " " + prx + "," + pry + " " + p2x + "," + p2y);
      line1.setAttribute("x1", ox);
      line1.setAttribute("y1", oy);
      line1.setAttribute("x2", p1x);
      line1.setAttribute("y2", p1y);
      line2.setAttribute("x1", ox);
      line2.setAttribute("y1", oy);
      line2.setAttribute("x2", p2x);
      line2.setAttribute("y2", p2y);
      lineRes.setAttribute("x1", ox);
      lineRes.setAttribute("y1", oy);
      lineRes.setAttribute("x2", prx);
      lineRes.setAttribute("y2", pry);

      txt1.setAttribute("x", p1x + 6);
      txt1.setAttribute("y", p1y - 6);
      txt1.textContent = "c1·v1";
      txt2.setAttribute("x", p2x + 6);
      txt2.setAttribute("y", p2y - 6);
      txt2.textContent = "c2·v2";
      txtR.setAttribute("x", prx + 8);
      txtR.setAttribute("y", pry + 14);
      txtR.textContent = "w(" + rx.toFixed(1) + "; " + ry.toFixed(1) + ")";

      readout.textContent =
        "w = " + c1.toFixed(1) + "·(" + v1[0] + ", " + v1[1] + ") + " +
        c2.toFixed(1) + "·(" + v2[0] + ", " + v2[1] + ") = (" +
        rx.toFixed(1) + ", " + ry.toFixed(1) + ")";
    }

    makeSlider("Коэффициент c₁", c1, function (val) { c1 = val; update(); });
    makeSlider("Коэффициент c₂", c2, function (val) { c2 = val; update(); });

    container.appendChild(svg);
    container.appendChild(readout);
    container.appendChild(controls);
    update();
  }

  function mountDetTransform2D(container) {
    var a11 = 1.5;
    var a12 = 0.5;

    var svg = createSvgEl("svg", {
      viewBox: "0 0 420 240",
      width: "420",
      height: "240",
      role: "img",
      "aria-label": "Интерактивный геометрический смысл определителя 2 на 2"
    });
    var ox = 170;
    var oy = 165;
    var sc = 45;

    svg.appendChild(createSvgEl("line", { x1: 20, y1: oy, x2: 400, y2: oy, stroke: "#475569", "stroke-width": 1.2 }));
    svg.appendChild(createSvgEl("line", { x1: ox, y1: 15, x2: ox, y2: 225, stroke: "#475569", "stroke-width": 1.2 }));
    svg.appendChild(createSvgEl("rect", {
      x: ox, y: oy - sc, width: sc, height: sc,
      fill: "rgba(96, 165, 250, 0.14)", stroke: "#60A5FA", "stroke-dasharray": "4 3"
    }));
    var poly = createSvgEl("polygon", {
      fill: "rgba(245, 158, 11, 0.22)", stroke: "#F59E0B", "stroke-width": 2
    });
    svg.appendChild(poly);

    var readout = document.createElement("div");
    readout.className = "widget-readout";
    var controls = document.createElement("div");
    controls.className = "widget-controls";

    function addSlider(name, min, max, initial, cb) {
      var label = document.createElement("label");
      label.className = "widget-slider-label";
      var span = document.createElement("span");
      span.textContent = name + " = " + initial.toFixed(1);
      var input = document.createElement("input");
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = "0.5";
      input.value = String(initial);
      input.addEventListener("input", function () {
        var v = parseFloat(input.value);
        span.textContent = name + " = " + v.toFixed(1);
        cb(v);
      });
      label.appendChild(span);
      label.appendChild(input);
      controls.appendChild(label);
    }

    function update() {
      var det = a11 * 1 - a12 * 0.5;
      var p1x = ox + a11 * sc;
      var p1y = oy - 0.5 * sc;
      var p2x = ox + a12 * sc;
      var p2y = oy - 1 * sc;
      var p3x = ox + (a11 + a12) * sc;
      var p3y = oy - 1.5 * sc;

      poly.setAttribute("points", ox + "," + oy + " " + p1x + "," + p1y + " " + p3x + "," + p3y + " " + p2x + "," + p2y);
      poly.setAttribute("stroke", Math.abs(det) < 0.01 ? "#F87171" : "#F59E0B");
      readout.textContent =
        "det A = " + det.toFixed(2) +
        (Math.abs(det) < 0.01 ? " (параллелограмм схлопнулся в отрезок — столбцы линейно зависимы!)" : " (площадь образа единичного квадрата)");
    }

    addSlider("Масштаб по X (a₁₁)", -1.5, 2.5, a11, function (v) { a11 = v; update(); });
    addSlider("Сдвиг (a₁₂)", -2, 2, a12, function (v) { a12 = v; update(); });

    container.appendChild(svg);
    container.appendChild(readout);
    container.appendChild(controls);
    update();
  }

  function mountEpsilonLimit(container) {
    var eps = 0.25;
    var svg = createSvgEl("svg", {
      viewBox: "0 0 420 220",
      width: "420",
      height: "220",
      role: "img",
      "aria-label": "Интерактивный ε-коридор предела последовательности"
    });
    var midY = 110;
    var scaleY = 75;
    var band = createSvgEl("rect", { x: 35, width: 370, fill: "rgba(52, 211, 153, 0.14)", stroke: "#34D399", "stroke-dasharray": "4 3" });
    svg.appendChild(band);
    svg.appendChild(createSvgEl("line", { x1: 35, y1: midY, x2: 405, y2: midY, stroke: "#60A5FA", "stroke-width": 1.5 }));

    var dotsGroup = createSvgEl("g");
    svg.appendChild(dotsGroup);

    var readout = document.createElement("div");
    readout.className = "widget-readout";
    var controls = document.createElement("div");
    controls.className = "widget-controls";

    var label = document.createElement("label");
    label.className = "widget-slider-label";
    var span = document.createElement("span");
    span.textContent = "ε = " + eps.toFixed(2);
    var input = document.createElement("input");
    input.type = "range";
    input.min = "0.08";
    input.max = "0.60";
    input.step = "0.02";
    input.value = String(eps);
    label.appendChild(span);
    label.appendChild(input);
    controls.appendChild(label);

    function update() {
      band.setAttribute("y", midY - eps * scaleY);
      band.setAttribute("height", eps * 2 * scaleY);
      dotsGroup.innerHTML = "";
      var N = Math.floor(1 / eps) + 1;
      for (var n = 1; n <= 16; n++) {
        var val = (n % 2 === 0 ? 1 : -1) / n;
        var cx = 35 + n * 22;
        var cy = midY - val * scaleY;
        var inside = Math.abs(val) < eps;
        dotsGroup.appendChild(createSvgEl("circle", {
          cx: cx,
          cy: cy,
          r: 4,
          fill: inside ? "#34D399" : "#F87171"
        }));
      }
      readout.textContent = "Для xₙ = (-1)ⁿ/n при ε = " + eps.toFixed(2) + " все члены начиная с N = " + N + " лежат внутри коридора.";
    }

    input.addEventListener("input", function () {
      eps = parseFloat(input.value);
      span.textContent = "ε = " + eps.toFixed(2);
      update();
    });

    container.appendChild(svg);
    container.appendChild(readout);
    container.appendChild(controls);
    update();
  }

  function mountSluSolutionSpace(container) {
    // Система x1 - 2*x2 = b  =>  X = (b, 0)^T + c1 * (2, 1)^T
    var c1 = 1.0;
    var b = 2.0;

    var W = 520;
    var H = 290;
    var ox = 210;
    var oy = 160;
    var sc = 28;

    var svg = createSvgEl("svg", {
      viewBox: "0 0 " + W + " " + H,
      width: String(W),
      height: String(H),
      role: "img",
      "aria-label": "Интерактивная геометрия общего решения X = X_частн + c1·D1"
    });

    var defs = createSvgEl("defs");
    function addArrow(id, color) {
      var m = createSvgEl("marker", {
        id: id,
        markerWidth: 8,
        markerHeight: 8,
        refX: 6.5,
        refY: 3.5,
        orient: "auto"
      });
      m.appendChild(createSvgEl("path", { d: "M0,0.5 L7,3.5 L0,6.5 Z", fill: color }));
      defs.appendChild(m);
    }
    addArrow("slu-arr-part", "#F59E0B");
    addArrow("slu-arr-hom", "#34D399");

    var clip = createSvgEl("clipPath", { id: "slu-plot-clip" });
    clip.appendChild(createSvgEl("rect", { x: 24, y: 18, width: 472, height: 252 }));
    defs.appendChild(clip);
    svg.appendChild(defs);

    // Рамка графика
    svg.appendChild(createSvgEl("rect", {
      x: 24, y: 18, width: 472, height: 252, rx: 6,
      fill: "#0d111a", stroke: "#262e40", "stroke-width": 1
    }));

    // Сетка
    for (var gx = -6; gx <= 9; gx++) {
      var px = ox + gx * sc;
      if (px > 26 && px < 494) {
        svg.appendChild(createSvgEl("line", {
          x1: px, y1: 18, x2: px, y2: 270,
          stroke: gx === 0 ? "#4b5873" : "#1a2233",
          "stroke-width": gx === 0 ? 1.5 : 1
        }));
      }
    }
    for (var gy = -3; gy <= 4; gy++) {
      var py = oy - gy * sc;
      if (py > 20 && py < 268) {
        svg.appendChild(createSvgEl("line", {
          x1: 24, y1: py, x2: 496, y2: py,
          stroke: gy === 0 ? "#4b5873" : "#1a2233",
          "stroke-width": gy === 0 ? 1.5 : 1
        }));
      }
    }

    // Подписи осей с отступом от краёв
    var axX = createSvgEl("text", { x: 486, y: oy - 8, fill: "#9CA3AF", "font-size": 12, "text-anchor": "end" });
    axX.textContent = "x₁";
    var axY = createSvgEl("text", { x: ox + 8, y: 33, fill: "#9CA3AF", "font-size": 12 });
    axY.textContent = "x₂";
    var ax0 = createSvgEl("text", { x: ox - 12, y: oy + 15, fill: "#7B8498", "font-size": 11 });
    ax0.textContent = "0";
    svg.appendChild(axX);
    svg.appendChild(axY);
    svg.appendChild(ax0);

    var plotGroup = createSvgEl("g", { "clip-path": "url(#slu-plot-clip)" });

    // Однородная прямая x1 - 2x2 = 0 (пунктир)
    var homLine = createSvgEl("line", {
      x1: ox - 10 * sc, y1: oy + 5 * sc,
      x2: ox + 12 * sc, y2: oy - 6 * sc,
      stroke: "#34D399", "stroke-width": 1.8, "stroke-dasharray": "6 4", opacity: 0.75
    });
    // Неоднородная прямая x1 - 2x2 = b
    var nonHomLine = createSvgEl("line", {
      stroke: "#60A5FA", "stroke-width": 2.4
    });

    // Вектор частного решения (0,0) -> (b,0)
    var vecPart = createSvgEl("line", {
      stroke: "#F59E0B", "stroke-width": 2.6, "marker-end": "url(#slu-arr-part)"
    });
    // Вектор сдвига c1*D1 от X_частн к X(c1)
    var vecShift = createSvgEl("line", {
      stroke: "#34D399", "stroke-width": 2.6, "marker-end": "url(#slu-arr-hom)"
    });
    // Точки
    var dotPart = createSvgEl("circle", { r: 4.5, fill: "#F59E0B" });
    var dotCur = createSvgEl("circle", { r: 5.5, fill: "#34D399", stroke: "#10131b", "stroke-width": 1.8 });

    plotGroup.appendChild(homLine);
    plotGroup.appendChild(nonHomLine);
    plotGroup.appendChild(vecPart);
    plotGroup.appendChild(vecShift);
    plotGroup.appendChild(dotPart);
    plotGroup.appendChild(dotCur);
    svg.appendChild(plotGroup);

    // Аккуратные плашки-подписи без наложения
    var lblHom = createSvgEl("text", { x: 36, y: 254, fill: "#34D399", "font-size": 11, "font-weight": 600 });
    lblHom.textContent = "AX = 0 (через O)";
    svg.appendChild(lblHom);

    var lblPartBg = createSvgEl("rect", { rx: 4, height: 18, fill: "#161b26", stroke: "#F59E0B", "stroke-width": 0.8 });
    var lblPart = createSvgEl("text", { fill: "#FCD34D", "font-size": 11, "font-weight": 600, "text-anchor": "middle" });

    var lblCurBg = createSvgEl("rect", { rx: 4, height: 18, fill: "#161b26", stroke: "#34D399", "stroke-width": 0.9 });
    var lblCur = createSvgEl("text", { fill: "#6EE7B7", "font-size": 11, "font-weight": 700, "text-anchor": "middle" });

    svg.appendChild(lblPartBg);
    svg.appendChild(lblPart);
    svg.appendChild(lblCurBg);
    svg.appendChild(lblCur);

    var legend = document.createElement("div");
    legend.className = "widget-legend";
    legend.innerHTML =
      "<span class=\"widget-legend-item\"><span class=\"widget-swatch\" style=\"background:var(--c-int)\"></span>AX = 0 (однородная прямая)</span>" +
      "<span class=\"widget-legend-item\"><span class=\"widget-swatch\" style=\"background:var(--c-thm)\"></span>X<sub>частн</sub> = (b; 0)</span>" +
      "<span class=\"widget-legend-item\"><span class=\"widget-swatch\" style=\"background:var(--c-def)\"></span>AX = B (сдвинутая прямая)</span>";

    var readout = document.createElement("div");
    readout.className = "widget-readout";

    var controls = document.createElement("div");
    controls.className = "widget-controls";

    function addSlider(name, min, max, initial, cb) {
      var label = document.createElement("label");
      label.className = "widget-slider-label";
      var span = document.createElement("span");
      span.textContent = name + " = " + initial.toFixed(1);
      var input = document.createElement("input");
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = "0.5";
      input.value = String(initial);
      input.addEventListener("input", function () {
        var v = parseFloat(input.value);
        span.textContent = name + " = " + v.toFixed(1);
        cb(v);
      });
      label.appendChild(span);
      label.appendChild(input);
      controls.appendChild(label);
    }

    function clamp(v, lo, hi) {
      return Math.max(lo, Math.min(hi, v));
    }

    function update() {
      var pxPart = ox + b * sc;
      var pyPart = oy;

      var xCur = b + 2 * c1;
      var yCur = c1;
      var pxCur = ox + xCur * sc;
      var pyCur = oy - yCur * sc;

      // Прямая x1 - 2x2 = b
      nonHomLine.setAttribute("x1", ox + (b - 10) * sc);
      nonHomLine.setAttribute("y1", oy + 5 * sc);
      nonHomLine.setAttribute("x2", ox + (b + 12) * sc);
      nonHomLine.setAttribute("y2", oy - 6 * sc);

      if (Math.abs(b) > 0.05) {
        vecPart.style.display = "";
        vecPart.setAttribute("x1", ox);
        vecPart.setAttribute("y1", oy);
        vecPart.setAttribute("x2", pxPart);
        vecPart.setAttribute("y2", pyPart);
      } else {
        vecPart.style.display = "none";
      }

      if (Math.abs(c1) > 0.05) {
        vecShift.style.display = "";
        vecShift.setAttribute("x1", pxPart);
        vecShift.setAttribute("y1", pyPart);
        vecShift.setAttribute("x2", pxCur);
        vecShift.setAttribute("y2", pyCur);
      } else {
        vecShift.style.display = "none";
      }

      dotPart.setAttribute("cx", pxPart);
      dotPart.setAttribute("cy", pyPart);
      dotCur.setAttribute("cx", pxCur);
      dotCur.setAttribute("cy", pyCur);

      // Подпись X_частн всегда ниже оси X, с динамической шириной плашки и запасом отступов
      var partText = "Xч(" + b.toFixed(1) + "; 0)";
      var wPart = Math.max(92, Math.round(partText.length * 6.8 + 18));
      var lpX = clamp(pxPart, 26 + wPart / 2, W - 26 - wPart / 2);
      var lpY = oy + 26;
      lblPart.textContent = partText;
      lblPart.setAttribute("x", lpX);
      lblPart.setAttribute("y", lpY);
      lblPartBg.setAttribute("x", lpX - wPart / 2);
      lblPartBg.setAttribute("y", lpY - 13);
      lblPartBg.setAttribute("width", wPart);

      // Подпись X(c1) всегда выше точки (или ниже, если у верхнего края), с динамической шириной
      var curText = "X(" + xCur.toFixed(1) + "; " + yCur.toFixed(1) + ")";
      var wCur = Math.max(96, Math.round(curText.length * 6.8 + 18));
      var lcX = clamp(pxCur, 26 + wCur / 2, W - 26 - wCur / 2);
      var lcY = pyCur < 48 ? pyCur + 24 : pyCur - 14;
      if (Math.abs(lcY - lpY) < 22 && Math.abs(lcX - lpX) < (wPart + wCur) / 2 + 8) {
        lcY = pyCur - 22;
      }
      lcY = clamp(lcY, 34, 260);
      lblCur.textContent = curText;
      lblCur.setAttribute("x", lcX);
      lblCur.setAttribute("y", lcY);
      lblCurBg.setAttribute("x", lcX - wCur / 2);
      lblCurBg.setAttribute("y", lcY - 13);
      lblCurBg.setAttribute("width", wCur);

      var checkVal = xCur - 2 * yCur;
      readout.textContent =
        "X = (" + b.toFixed(1) + "; 0)ᵀ + (" + c1.toFixed(1) + ")·(2; 1)ᵀ = (" +
        xCur.toFixed(1) + "; " + yCur.toFixed(1) + ")ᵀ   |   Проверка: " +
        xCur.toFixed(1) + " − 2·(" + yCur.toFixed(1) + ") = " + checkVal.toFixed(1) + " = b ✓";
    }

    addSlider("Свободный параметр c₁", -2, 2, c1, function (v) { c1 = v; update(); });
    addSlider("Правая часть b (сдвиг)", -2, 3, b, function (v) { b = v; update(); });

    container.appendChild(svg);
    container.appendChild(legend);
    container.appendChild(readout);
    container.appendChild(controls);
    update();
  }

  function mountLineNormal2D(container) {
    var x0 = 1;
    var y0 = 1;
    var a1 = 2;
    var a2 = 1;
    var t = 1;
    var ox = 210;
    var oy = 135;
    var scale = 28;

    var svg = createSvgEl("svg", {
      viewBox: "0 0 420 260",
      width: "420",
      height: "260",
      role: "img",
      "aria-label": "Интерактивная прямая: направляющий вектор a, нормаль n и точка M0 + t·a"
    });

    var defs = createSvgEl("defs");
    function addMarker(id, color) {
      var m = createSvgEl("marker", { id: id, markerWidth: 8, markerHeight: 8, refX: 6, refY: 3, orient: "auto" });
      m.appendChild(createSvgEl("path", { d: "M0,0 L7,3 L0,6 Z", fill: color }));
      defs.appendChild(m);
    }
    addMarker("ln-arr-a", "#60A5FA");
    addMarker("ln-arr-n", "#F87171");
    svg.appendChild(defs);

    var gx;
    var gy;
    for (gx = -6; gx <= 6; gx++) {
      svg.appendChild(createSvgEl("line", { x1: ox + gx * scale, y1: 15, x2: ox + gx * scale, y2: 245, stroke: gx === 0 ? "#475569" : "#1e2636", "stroke-width": gx === 0 ? 1.5 : 1 }));
    }
    for (gy = -4; gy <= 4; gy++) {
      svg.appendChild(createSvgEl("line", { x1: 20, y1: oy - gy * scale, x2: 400, y2: oy - gy * scale, stroke: gy === 0 ? "#475569" : "#1e2636", "stroke-width": gy === 0 ? 1.5 : 1 }));
    }

    var mainLine = createSvgEl("line", { stroke: "#34D399", "stroke-width": 2.5 });
    var aLine = createSvgEl("line", { stroke: "#60A5FA", "stroke-width": 2.5, "marker-end": "url(#ln-arr-a)" });
    var nLine = createSvgEl("line", { stroke: "#F87171", "stroke-width": 2.5, "marker-end": "url(#ln-arr-n)" });
    var m0Dot = createSvgEl("circle", { r: 4, fill: "#E5E7EB" });
    var mDot = createSvgEl("circle", { r: 5, fill: "#F59E0B" });
    var aTxt = createSvgEl("text", { fill: "#60A5FA", "font-size": 12, "font-weight": 700 });
    var nTxt = createSvgEl("text", { fill: "#F87171", "font-size": 12, "font-weight": 700 });
    var mTxt = createSvgEl("text", { fill: "#F59E0B", "font-size": 12, "font-weight": 700 });
    var m0Txt = createSvgEl("text", { fill: "#E5E7EB", "font-size": 12 });
    [mainLine, aLine, nLine, m0Dot, mDot, aTxt, nTxt, mTxt, m0Txt].forEach(function (el) { svg.appendChild(el); });

    var readout = document.createElement("div");
    readout.className = "widget-readout";
    var controls = document.createElement("div");
    controls.className = "widget-controls";

    function px(x) { return ox + x * scale; }
    function py(y) { return oy - y * scale; }

    function update() {
      var zero = (a1 === 0 && a2 === 0);
      var A = a2;
      var B = -a1;
      var C = -a2 * x0 + a1 * y0;
      var mx = x0 + t * a1;
      var my = y0 + t * a2;

      m0Dot.setAttribute("cx", px(x0));
      m0Dot.setAttribute("cy", py(y0));
      m0Txt.setAttribute("x", px(x0) - 40);
      m0Txt.setAttribute("y", py(y0) + 16);
      m0Txt.textContent = "M₀(1; 1)";

      if (zero) {
        [mainLine, aLine, nLine, mDot, aTxt, nTxt, mTxt].forEach(function (el) { el.setAttribute("visibility", "hidden"); });
        readout.textContent = "a = (0, 0) — это не направляющий вектор: прямая не определена. Сдвинь любой ползунок направления.";
        return;
      }
      [mainLine, aLine, nLine, mDot, aTxt, nTxt, mTxt].forEach(function (el) { el.setAttribute("visibility", "visible"); });

      mainLine.setAttribute("x1", px(x0 - 12 * a1));
      mainLine.setAttribute("y1", py(y0 - 12 * a2));
      mainLine.setAttribute("x2", px(x0 + 12 * a1));
      mainLine.setAttribute("y2", py(y0 + 12 * a2));

      aLine.setAttribute("x1", px(x0));
      aLine.setAttribute("y1", py(y0));
      aLine.setAttribute("x2", px(x0 + a1));
      aLine.setAttribute("y2", py(y0 + a2));
      aTxt.setAttribute("x", px(x0 + a1) + 6);
      aTxt.setAttribute("y", py(y0 + a2) - 6);
      aTxt.textContent = "a";

      nLine.setAttribute("x1", px(x0));
      nLine.setAttribute("y1", py(y0));
      nLine.setAttribute("x2", px(x0 + A));
      nLine.setAttribute("y2", py(y0 + B));
      nTxt.setAttribute("x", px(x0 + A) + 6);
      nTxt.setAttribute("y", py(y0 + B) + 14);
      nTxt.textContent = "n";

      mDot.setAttribute("cx", px(mx));
      mDot.setAttribute("cy", py(my));
      mTxt.setAttribute("x", px(mx) + 8);
      mTxt.setAttribute("y", py(my) - 8);
      mTxt.textContent = "M";

      var check = A * mx + B * my + C;
      readout.textContent =
        "a = (" + a1 + ", " + a2 + "),  n = (A, B) = (" + A + ", " + B + "),  C = " + C +
        "  →  " + A + "x + (" + B + ")y + (" + C + ") = 0.   (a, n) = " + (a1 * A + a2 * B) +
        ";  M(" + mx.toFixed(1) + "; " + my.toFixed(1) + "): A·x + B·y + C = " + check.toFixed(1);
    }

    function addSlider(name, min, max, step, initial, cb) {
      var label = document.createElement("label");
      label.className = "widget-slider-label";
      var span = document.createElement("span");
      span.textContent = name + " = " + initial;
      var input = document.createElement("input");
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
      input.value = String(initial);
      input.addEventListener("input", function () {
        var v = parseFloat(input.value);
        span.textContent = name + " = " + v;
        cb(v);
      });
      label.appendChild(span);
      label.appendChild(input);
      controls.appendChild(label);
    }

    addSlider("a₁", -3, 3, 1, a1, function (v) { a1 = v; update(); });
    addSlider("a₂", -3, 3, 1, a2, function (v) { a2 = v; update(); });
    addSlider("Параметр t", -2, 2, 0.5, t, function (v) { t = v; update(); });

    container.appendChild(svg);
    container.appendChild(readout);
    container.appendChild(controls);
    update();
  }

  function mountInteractive(container, widgetId, config) {
    if (widgetId === "linear-combination-2d") {
      mountLinearCombination2D(container, config);
    } else if (widgetId === "det-transform-2d") {
      mountDetTransform2D(container, config);
    } else if (widgetId === "epsilon-limit") {
      mountEpsilonLimit(container, config);
    } else if (widgetId === "slu-solution-space") {
      mountSluSolutionSpace(container, config);
    } else if (widgetId === "line-normal-2d") {
      mountLineNormal2D(container, config);
    } else {
      container.textContent = "Интерактивный виджет: " + widgetId;
    }
  }

  function renderVisualBlock(visual) {
    var fig = document.createElement("figure");
    fig.className = "visual-figure";

    var stage = document.createElement("div");
    stage.className = "visual-stage";

    if (visual.type === "svg" || visual.type === "html") {
      stage.innerHTML = visual.content || "";
    } else if (visual.type === "matrix") {
      stage.appendChild(renderMatrixVisual(visual.spec));
    } else if (visual.type === "interactive") {
      mountInteractive(stage, visual.widgetId, visual.config || {});
    }

    fig.appendChild(stage);

    if (visual.caption) {
      var cap = document.createElement("figcaption");
      cap.className = "visual-caption";
      cap.innerHTML = escapeHtml(visual.caption).replace(/`([^`\n]+)`/g, "<code>$1</code>");
      fig.appendChild(cap);
    }
    return fig;
  }

  window.STUDY_VISUALS = {
    renderVisualBlock: renderVisualBlock,
    renderMatrixVisual: renderMatrixVisual,
    mountInteractive: mountInteractive
  };
})();
