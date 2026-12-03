const DATA = window.REPORT_DATA;

const state = {
  primary: { type: "full", quality: "strong" },
  secondary: { type: "memo", quality: "strong" },
  compare: false,
  selectedKey: null,
  selectedBase: null,
  selectedPanel: null,
  activeSection: "front"
};

const els = {
  primaryPanel: document.querySelector("#primaryPanel"),
  secondaryPanel: document.querySelector("#secondaryPanel"),
  controlPanel: document.querySelector("#controlPanel"),
  sidebarToggle: document.querySelector("#sidebarToggle"),
  sectionNav: document.querySelector("#sectionNav"),
  matchStatus: document.querySelector("#matchStatus"),
  passageFeedback: document.querySelector("#passageFeedback"),
  comparisonFeedback: document.querySelector("#comparisonFeedback"),
  comparisonLabel: document.querySelector("#comparisonLabel"),
  comparisonText: document.querySelector("#comparisonText"),
  rubricText: document.querySelector("#rubricText"),
  compareToggle: document.querySelector("#compareToggle"),
  compareControls: document.querySelector("#compareControls"),
  secondaryType: document.querySelector("#secondaryType"),
  secondaryQuality: document.querySelector("#secondaryQuality"),
  promptList: document.querySelector("#promptList")
};

function getReport(selection) {
  return DATA.reports[selection.type][selection.quality];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCites(cites = []) {
  if (!cites.length) return "";
  return `<sup class="cite">${cites.map((cite) => escapeHtml(cite)).join(", ")}</sup>`;
}

function comparisonKey(sectionId, map, cid, occurrence) {
  if (!map) return null;
  return cid || `${sectionId}:${map}:${occurrence}`;
}

function getMappedBlocks(report) {
  const mapped = [];
  for (const section of report.sections) {
    const seen = {};
    for (const block of section.blocks) {
      if (block.type === "richp") {
        for (const part of block.parts) {
          if (!part.map) continue;
          seen[part.map] = (seen[part.map] || 0) + 1;
          mapped.push({
            block: part,
            base: part.map,
            key: comparisonKey(section.id, part.map, part.cid, seen[part.map])
          });
        }
        continue;
      }

      if (block.map) {
        seen[block.map] = (seen[block.map] || 0) + 1;
        mapped.push({
          block,
          base: block.map,
          key: comparisonKey(section.id, block.map, block.cid, seen[block.map])
        });
      }
    }
  }
  return mapped;
}

function hasMapKey(report, key) {
  if (!key) return false;
  return getMappedBlocks(report).some((item) => item.key === key);
}

function hasMapBase(report, base) {
  if (!base) return false;
  return getMappedBlocks(report).some((item) => item.base === base);
}

function getRubricForKey(report, key, base) {
  const match = getMappedBlocks(report).find((item) => item.key === key);
  if (match?.block.rubric) return match.block.rubric;
  return DATA.mapGuide[base] || "Mapped comparison point.";
}

function hasFallbackMapTarget(report, key, base) {
  if (!base) return false;
  return getMappedBlocks(report).some((item) => item.key !== key && item.base === base);
}

function isStrongFullMemoComparison() {
  if (!state.compare) return false;
  const selections = [state.primary, state.secondary];
  return selections.every((selection) => selection.quality === "strong")
    && selections.some((selection) => selection.type === "full")
    && selections.some((selection) => selection.type === "memo");
}

function getGenreInsight(primaryReport, secondaryReport, primaryHas, secondaryHas) {
  if (!state.selectedKey || !isStrongFullMemoComparison()) return "";
  const keyInsight = DATA.genreInsights?.[state.selectedKey];
  if (keyInsight && (primaryHas && secondaryHas || state.selectedBase === "missing-match-demo")) {
    return keyInsight;
  }

  const baseInsight = DATA.genreInsights?.[state.selectedBase];
  const bothHaveBase = hasMapBase(primaryReport, state.selectedBase) && hasMapBase(secondaryReport, state.selectedBase);
  return bothHaveBase ? baseInsight || keyInsight || "" : "";
}

function getQualityInsight() {
  const { compare, primary, secondary, selectedKey } = state;
  if (!compare || primary.type !== secondary.type) return "";
  const qualities = [primary.quality, secondary.quality];
  const strongAndOk = qualities.includes("strong") && qualities.includes("ok");
  return strongAndOk ? DATA.qualityInsights?.[primary.type]?.[selectedKey] || "" : "";
}

function mappedClasses(map, selectionName, key, baseClass = "report-block") {
  const classes = [baseClass];
  if (map) classes.push("mapped");
  if (key && key === state.selectedKey) {
    const report = getReport(state[selectionName]);
    classes.push(hasMapKey(report, key) ? "selected" : "missing");
  }
  return classes.join(" ");
}

function selectedFallbackClass(map, key, selectionName) {
  if (!state.selectedKey || !state.selectedBase || key === state.selectedKey || map !== state.selectedBase) {
    return "";
  }
  const report = getReport(state[selectionName]);
  if (hasMapKey(report, state.selectedKey)) {
    return "";
  }
  return " related-selected";
}

function renderInlinePart(part, selectionName, sectionId, occurrence) {
  if (!part.map) return `${escapeHtml(part.text)}${renderCites(part.cites)}`;
  const key = comparisonKey(sectionId, part.map, part.cid, occurrence);
  const classes = `${mappedClasses(part.map, selectionName, key, "mapped-span")}${selectedFallbackClass(part.map, key, selectionName)}`;
  return `<span class="${classes}" data-map-key="${escapeHtml(key)}" data-map-base="${escapeHtml(part.map)}" tabindex="0" role="button" aria-pressed="${key === state.selectedKey}">${escapeHtml(part.text)}${renderCites(part.cites)}</span>`;
}

function renderXYSvg(block, options = {}) {
  const width = options.width || 560;
  const height = options.height || 300;
  const pad = options.pad || { l: 62, r: 22, t: 18, b: 54 };
  const rawXMin = block.xMin ?? Math.min(...block.series.flatMap((s) => s.points.map((p) => p.x)));
  const rawXMax = block.xMax ?? Math.max(...block.series.flatMap((s) => s.points.map((p) => p.x)));
  const xMin = block.xScale === "log" ? Math.log10(rawXMin) : rawXMin;
  const xMax = block.xScale === "log" ? Math.log10(rawXMax) : rawXMax;
  const rawYMin = block.yMin ?? 0;
  const rawYMax = block.yMax ?? Math.max(...block.series.flatMap((s) => s.points.map((p) => p.y + (p.sd || 0))));
  const yMin = block.yScale === "log" ? Math.log10(Math.max(rawYMin, 0.000001)) : rawYMin;
  const yMax = block.yScale === "log" ? Math.log10(Math.max(rawYMax, 0.000001)) : rawYMax;
  const xValue = (x) => block.xScale === "log" ? Math.log10(Math.max(x, 0.000001)) : x;
  const yValue = (y) => block.yScale === "log" ? Math.log10(Math.max(y, 0.000001)) : y;
  const sx = (x) => pad.l + ((xValue(x) - xMin) / (xMax - xMin)) * (width - pad.l - pad.r);
  const sy = (y) => height - pad.b - ((yValue(y) - yMin) / (yMax - yMin)) * (height - pad.t - pad.b);
  const colors = ["#0f7c80", "#6554c0", "#b86d00"];
  const markers = ["circle", "rect", "triangle"];
  const seriesSvg = block.series.map((serie, si) => {
    const pts = serie.points.map((point) => `${sx(point.x).toFixed(1)},${sy(point.y).toFixed(1)}`).join(" ");
    const color = serie.color || colors[si % colors.length];
    const dash = serie.dash ?? (si ? "7 5" : "0");
    const bandPoints = block.showErrorBand
      ? [
        ...serie.points.filter((point) => point.sd).map((point) => `${sx(point.x).toFixed(1)},${sy(point.y + point.sd).toFixed(1)}`),
        ...serie.points.filter((point) => point.sd).slice().reverse().map((point) => {
          const lowErrorValue = block.yScale === "log" ? Math.max(point.y - point.sd, 0.000001) : point.y - point.sd;
          return `${sx(point.x).toFixed(1)},${sy(lowErrorValue).toFixed(1)}`;
        })
      ].join(" ")
      : "";
    const band = bandPoints ? `<polygon class="error-band" points="${bandPoints}" fill="${color}" />` : "";
    const line = `<polyline class="model-line s${si}" points="${pts}" fill="none" stroke="${color}" stroke-width="${serie.lineWidth || 2}" stroke-dasharray="${dash}" />`;
    const points = serie.points.map((point) => {
      const cx = sx(point.x);
      const cy = sy(point.y);
      const markerSize = serie.markerSize || 4.5;
      const lowErrorValue = block.yScale === "log" ? Math.max(point.y - point.sd, 0.000001) : point.y - point.sd;
      const err = block.showErrorBars && point.sd ? `<line class="error-line" x1="${cx}" x2="${cx}" y1="${sy(point.y + point.sd)}" y2="${sy(lowErrorValue)}"></line><line class="error-cap" x1="${cx - 7}" x2="${cx + 7}" y1="${sy(point.y + point.sd)}" y2="${sy(point.y + point.sd)}"></line><line class="error-cap" x1="${cx - 7}" x2="${cx + 7}" y1="${sy(lowErrorValue)}" y2="${sy(lowErrorValue)}"></line>` : "";
      if (serie.marker === false) return err;
      const marker = markers[si % markers.length];
      const mark = marker === "rect"
        ? `<rect x="${cx - markerSize}" y="${cy - markerSize}" width="${markerSize * 2}" height="${markerSize * 2}" fill="${color}"></rect>`
        : marker === "triangle"
          ? `<polygon points="${cx},${cy - markerSize} ${cx - markerSize},${cy + markerSize} ${cx + markerSize},${cy + markerSize}" fill="${color}"></polygon>`
          : `<circle cx="${cx}" cy="${cy}" r="${markerSize}" fill="${color}"></circle>`;
      return `${err}${mark}`;
    }).join("");
    return `${band}${line}${points}`;
  }).join("");
  const xTicks = block.xTicks ?? (block.xScale === "log" ? [1, 10, 100, 1000, 10000, 30000] : [rawXMin, Math.round((rawXMin + rawXMax) / 2), rawXMax]);
  const yTicks = block.yTicks ?? (block.yScale === "log" ? [rawYMin, 10, 100, 1000, rawYMax].filter((value, index, values) => value > 0 && values.indexOf(value) === index) : [rawYMin, Math.round(rawYMax / 2), rawYMax]);
  const ticks = [
    ...xTicks.map((x) => `<g><line x1="${sx(x)}" x2="${sx(x)}" y1="${height - pad.b}" y2="${height - pad.b + 5}"></line><text x="${sx(x)}" y="${height - pad.b + 21}" text-anchor="middle">${escapeHtml(x.toLocaleString ? x.toLocaleString("en-US") : x)}</text></g>`),
    ...yTicks.map((y) => `<g><line x1="${pad.l - 5}" x2="${pad.l}" y1="${sy(y)}" y2="${sy(y)}"></line><text x="${pad.l - 10}" y="${sy(y) + 4}" text-anchor="end">${escapeHtml(y.toLocaleString ? y.toLocaleString("en-US") : y)}</text></g>`)
  ].join("");
  const renderRefLabel = (line) => {
    if (!line.labelParts) return escapeHtml(line.label || "");
    return line.labelParts.map((part) => {
      const attrs = [
        part.dx !== undefined ? `dx="${part.dx}"` : "",
        part.dy !== undefined ? `dy="${part.dy}"` : "",
        part.size ? `font-size="${part.size}"` : "",
        part.weight ? `font-weight="${part.weight}"` : "",
        part.style ? `style="${part.style}"` : ""
      ].filter(Boolean).join(" ");
      return `<tspan ${attrs}>${escapeHtml(part.text)}</tspan>`;
    }).join("");
  };
  const refLines = (block.refLines || []).map((line) => {
    const style = [
      line.color ? `stroke:${line.color}` : "",
      line.dash ? `stroke-dasharray:${line.dash}` : ""
    ].filter(Boolean).join(";");
    const textStyle = line.color ? ` style="fill:${escapeHtml(line.color)}"` : "";
    const label = renderRefLabel(line);
    if (line.y !== undefined) {
      const y = sy(line.y);
      const xText = line.labelX === "end" ? width - pad.r - 6 : pad.l + 6;
      const anchor = line.labelAnchor || (line.labelX === "end" ? "end" : "start");
      return `<g class="ref-line"><line x1="${pad.l}" x2="${width - pad.r}" y1="${y}" y2="${y}"${style ? ` style="${style}"` : ""}></line><text x="${xText}" y="${y - 6}" text-anchor="${anchor}"${textStyle}>${label}</text></g>`;
    }
    const x = sx(line.x);
    const yText = typeof line.labelY === "number" ? line.labelY : line.labelY === "bottom" ? height - pad.b - 8 : pad.t + 12;
    const xText = x + (line.labelDx ?? 4);
    const anchor = line.labelAnchor || "start";
    return `<g class="ref-line"><line x1="${x}" x2="${x}" y1="${pad.t}" y2="${height - pad.b}"${style ? ` style="${style}"` : ""}></line><text x="${xText}" y="${yText}" text-anchor="${anchor}"${textStyle}>${label}</text></g>`;
  }).join("");
  const legend = block.series.map((serie, si) => {
    const color = serie.color || colors[si % colors.length];
    const dashed = serie.dash && serie.dash !== "0";
    const swatch = dashed
      ? `<i class="legend-line" style="border-top-color:${escapeHtml(color)};border-top-style:dashed"></i>`
      : `<i class="legend-line" style="border-top-color:${escapeHtml(color)}"></i>`;
    return `<span>${swatch}${escapeHtml(serie.name)}</span>`;
  }).join("");
  const title = block.title ? `<text class="panel-title" x="${pad.l}" y="14">${escapeHtml(block.title)}</text>` : "";
  const clipId = options.plotClipId;
  const plot = clipId
    ? `<defs><clipPath id="${clipId}"><rect x="${pad.l}" y="${pad.t}" width="${width - pad.l - pad.r}" height="${height - pad.t - pad.b}"/></clipPath></defs>
       <g clip-path="url(#${clipId})">${seriesSvg}</g>`
    : seriesSvg;
  const svg = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(block.caption || block.title || "XY chart")}">
      ${title}
      <line class="axis" x1="${pad.l}" x2="${width - pad.r}" y1="${height - pad.b}" y2="${height - pad.b}"></line>
      <line class="axis" x1="${pad.l}" x2="${pad.l}" y1="${pad.t}" y2="${height - pad.b}"></line>
      <g class="ticks">${ticks}</g>
      ${refLines}
      ${plot}
      <text class="axis-label" x="${(width + pad.l - pad.r) / 2}" y="${height - 12}" text-anchor="middle">${escapeHtml(block.xLabel)}</text>
      <text class="axis-label" transform="translate(17 ${(height + pad.t - pad.b) / 2}) rotate(-90)" text-anchor="middle">${escapeHtml(block.yLabel)}</text>
    </svg>
  `;
  return { svg, legend };
}

function renderBlock(block, selectionName, sectionId, occurrence) {
  const key = comparisonKey(sectionId, block.map, block.cid, occurrence);
  const mapAttrs = block.map
    ? ` data-map-key="${escapeHtml(key)}" data-map-base="${escapeHtml(block.map)}" tabindex="0" role="button" aria-pressed="${key === state.selectedKey}" aria-label="Compare ${escapeHtml(block.caption || block.text || DATA.mapGuide[block.map] || block.map)}"`
    : "";
  const classes = `${mappedClasses(block.map, selectionName, key)}${selectedFallbackClass(block.map, key, selectionName)}`;

  if (block.type === "p") {
    return `<p class="${classes}"${mapAttrs}>${escapeHtml(block.text)}</p>`;
  }

  if (block.type === "richp") {
    const seen = {};
    const html = block.parts
      .map((part) => {
        const partOccurrence = part.map ? (seen[part.map] = (seen[part.map] || 0) + 1) : 0;
        return renderInlinePart(part, selectionName, sectionId, partOccurrence);
      })
      .join("");
    return `<p class="report-block">${html}</p>`;
  }

  if (block.type === "tagline") {
    return `<p class="tagline">${escapeHtml(block.text)}</p>`;
  }

  if (block.type === "subheading") {
    return `<h4 class="report-subheading">${escapeHtml(block.text)}</h4>`;
  }

  if (block.type === "equation") {
    const label = block.label ? `<div class="equation-label">${escapeHtml(block.label)}</div>` : "";
    const number = block.number ? `<div class="equation-number">${escapeHtml(block.number)}</div>` : "";
    return `<div class="equation-block" tabindex="0">${label}<div class="equation-row"><div class="equation">${block.html}</div>${number}</div></div>`;
  }

  if (block.type === "toc") {
    const items = block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    return `<div class="toc-box"><strong>Front-matter checklist</strong><ol>${items}</ol><p>Full reports should also include page numbers, a table of contents, and lists of figures/tables in the submitted document.</p></div>`;
  }

  if (block.type === "memoHeader") {
    const rows = block.rows
      .map(([label, value]) => `<div><strong>${escapeHtml(label)}:</strong><span>${escapeHtml(value)}</span></div>`)
      .join("");
    return `<div class="memo-header">${rows}</div>`;
  }

  if (block.type === "list") {
    const items = block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    return `<ol class="reference-list">${items}</ol>`;
  }

  if (block.type === "references") {
    const items = block.items.map((item, index) => `<li id="${selectionName}-ref-${index + 1}">${escapeHtml(item)}</li>`).join("");
    return `<ol class="reference-list numbered">${items}</ol>`;
  }

  if (block.type === "apparatus") {
    const weak = block.quality !== "strong";
    if (!weak) {
      return `
        <figure class="apparatus-figure apparatus-svg-figure">
          <div class="apparatus-svg-wrap">
            <img src="assets/packed-bed-apparatus.svg" alt="Labelled computer-generated illustration of a bench-scale horizontal packed-bed column apparatus.">
          </div>
          <figcaption>Figure 1: Labelled computer-generated apparatus figure for the horizontal packed-bed experiment. The illustration shows the feed reservoir, pump, rotameter, tracer injection tee, transparent packed column on supports, pressure taps connected to a differential-pressure gauge, outlet conductivity cell, tubing, flow direction, and waste beaker.</figcaption>
        </figure>
      `;
    }
    return `
      <figure class="apparatus-figure ${weak ? "weak" : ""}">
        <div class="packed-column-diagram" aria-label="Labelled horizontal packed-bed column apparatus schematic">
          <div class="feed-reservoir">Feed reservoir</div>
          <div class="tube tube-feed"></div>
          <div class="pump-box">Pump</div>
          <div class="tube tube-pump"></div>
          <div class="flow-meter">Rotameter</div>
          <div class="tube tube-meter"></div>
          <div class="tracer-inject">Tracer port</div>
          <div class="tracer-syringe">Salt tracer syringe</div>
          <div class="tube tube-column-in"></div>
          <div class="column-stand stand-left"></div>
          <div class="column-stand stand-right"></div>
          <div class="clamp clamp-left"></div>
          <div class="clamp clamp-right"></div>
          <div class="column-shell">
            <div class="packed-bed"></div>
            <div class="inlet-port"></div>
            <div class="outlet-port"></div>
          </div>
          <div class="pressure-up">P1</div>
          <div class="pressure-down">P2</div>
          <div class="tap tap-up"></div>
          <div class="tap tap-down"></div>
          <div class="pressure-line pressure-line-up"></div>
          <div class="pressure-line pressure-line-down"></div>
          <div class="dp-gauge">Differential pressure gauge</div>
          <div class="tube tube-column-out"></div>
          <div class="conductivity-cell">Conductivity cell</div>
          <div class="tube tube-waste"></div>
          <div class="waste-beaker">Waste beaker</div>
          <div class="flow-arrow">Flow -></div>
          <span class="label l1">Transparent horizontal column</span>
          <span class="label l2">Packed section with particles</span>
          <span class="label l3">Upstream/downstream pressure taps</span>
          <span class="label l4">Outlet tracer signal</span>
          <span class="leader leader-l1"></span>
          <span class="leader leader-l2"></span>
          <span class="leader leader-l3"></span>
          <span class="leader leader-l4"></span>
        </div>
        <figcaption>${weak ? "Figure 1: Packed-bed column apparatus." : "Figure 1: Labelled schematic of the horizontal packed-bed apparatus used for hydraulic and tracer measurements. Major components include the feed reservoir, pump, rotameter, tracer injection port, transparent packed column, differential-pressure taps and gauge, outlet conductivity cell, tubing, and waste beaker."}</figcaption>
      </figure>
    `;
  }

  if (block.type === "apparatusPhoto") {
    const labels = block.labels === false ? "" : `
          <span class="photo-label motor-label">Pump</span>
          <span class="photo-label column-label">Column</span>
          <span class="photo-label bed-label">Packed bed</span>
          <span class="photo-label probe-label">Conductivity cell</span>
          <span class="photo-label tap-label">Pressure taps</span>
          <span class="photo-label volume-label">Feed tank</span>`;
    const caption = block.labels === false
      ? "Figure 1: Photograph-style image of a bench-scale packed-bed column apparatus."
      : "Figure 1: Labelled photograph-style apparatus image for the memo. The setup includes a feed tank, pump, packed column, pressure taps, tracer injection point, and outlet conductivity cell.";
    return `
      <figure class="photo-apparatus-figure">
        <div class="photo-label-wrap">
          <img src="${escapeHtml(block.src)}" alt="Bench-scale packed-bed column apparatus with pump, column, pressure taps, and outlet sensor.">
${labels}
        </div>
        <figcaption>${caption}</figcaption>
      </figure>
    `;
  }

  if (block.type === "table") {
    const headers = block.headers.map((header) => `<th scope="col">${escapeHtml(header)}</th>`).join("");
    const rows = block.rows
      .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
      .join("");
    return `
      <figure class="table-figure">
        <figcaption>${escapeHtml(block.caption)}</figcaption>
        <div class="table-wrap" tabindex="0" role="group" aria-label="${escapeHtml(block.caption)}">
          <table>
            <thead><tr>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </figure>
    `;
  }

  if (block.type === "chart") {
    const bars = block.values
      .map((item) => {
        const label = Array.isArray(item) ? item[0] : item.label;
        const value = Array.isArray(item) ? item[1] : item.value;
        const sd = Array.isArray(item) ? null : item.sd;
        const height = Math.max(8, Math.round((Number(value) / block.max) * 100));
        const sdHeight = sd ? Math.max(3, Math.round((Number(sd) / block.max) * 100)) : 0;
        return `
          <div class="bar-group">
            <div class="bar-value">${escapeHtml(value)} s${sd ? `<span>SD ${escapeHtml(sd)}</span>` : ""}</div>
            <div class="bar-track">
              ${sd ? `<div class="errorbar" style="bottom:calc(${height}% - ${sdHeight}%); height:${sdHeight * 2}%"></div>` : ""}
              <div class="bar" style="height:${height}%"></div>
            </div>
            <div class="bar-label">${escapeHtml(label)}</div>
          </div>
        `;
      })
      .join("");
    return `
      <figure class="${classes} chart-figure"${mapAttrs}>
        <div class="chart">${bars}</div>
        <figcaption>${escapeHtml(block.caption)}</figcaption>
      </figure>
    `;
  }

  if (block.type === "conductivityBedCharts") {
    const charts = block.charts
      .map((chart, index) => {
        const { svg } = renderXYSvg({ ...chart, caption: `${block.caption} ${chart.title}` }, {
          width: 600,
          height: 250,
          pad: { l: 54, r: 14, t: 22, b: 44 },
          plotClipId: `conductivity-plot-${selectionName}-${sectionId}-${index}`
        });
        return `<div class="conductivity-bed-chart">${svg}</div>`;
      })
      .join("");
    const flowLegend = block.flows
      .map((item) => `<span><i class="legend-line" style="border-top-color:${escapeHtml(item.color)}"></i>${escapeHtml(item.flow)} L/min</span>`)
      .join("");
    return `
      <figure class="${classes} xy-figure conductivity-figure conductivity-bed-figure"${mapAttrs}>
        <div class="conductivity-bed-charts" role="img" aria-label="${escapeHtml(block.caption)}">
          ${charts}
        </div>
        <div class="conductivity-legend conductivity-flow-legend" aria-label="Flow-rate colors">
          ${flowLegend}
        </div>
        <div class="conductivity-legend" aria-label="Trial line styles">
          <span><i class="legend-line"></i>Trial 1</span>
          <span><i class="legend-line dashed"></i>Trial 2</span>
          <span><i class="legend-line dotted"></i>Trial 3</span>
        </div>
        <figcaption>${escapeHtml(block.caption)}</figcaption>
      </figure>
    `;
  }

  if (block.type === "xyPanelChart") {
    const panelSvgs = block.panels
      .map((panel) => `<div class="xy-panel">${renderXYSvg({ ...panel, caption: `${block.caption} ${panel.title || ""}` }, { width: 520, height: 300 }).svg}</div>`)
      .join("");
    const legend = renderXYSvg(block.panels[0], { width: 520, height: 300 }).legend;
    return `
      <figure class="${classes} xy-figure xy-panel-figure"${mapAttrs}>
        <div class="xy-panel-grid">
          ${panelSvgs}
        </div>
        <div class="legend">${legend}</div>
        <figcaption>${escapeHtml(block.caption)}</figcaption>
      </figure>
    `;
  }

  if (block.type === "xyChart") {
    const rendered = renderXYSvg(block);
    return `
      <figure class="${classes} xy-figure"${mapAttrs}>
        <div class="xy-wrap">
          ${rendered.svg}
          <div class="legend">${rendered.legend}</div>
        </div>
        <figcaption>${escapeHtml(block.caption)}</figcaption>
      </figure>
    `;
  }

  return "";
}

function renderReport(panel, selection, selectionName) {
  const report = getReport(selection);

  const sections = report.sections
    .map((section) => {
      const seen = {};
      const blocks = section.blocks
        .map((block) => {
          const occurrence = block.map ? (seen[block.map] = (seen[block.map] || 0) + 1) : 0;
          return renderBlock(block, selectionName, section.id, occurrence);
        })
        .join("");
      return `
        <section class="report-section" id="${selectionName}-${section.id}" data-section="${section.id}">
          <h3>${escapeHtml(section.heading)}</h3>
          ${blocks}
        </section>
      `;
    })
    .join("");

  panel.innerHTML = `
    <div class="report-heading">
      <p class="report-kicker">${escapeHtml(report.subtitle.replace(" | ", " · "))}</p>
      <h2 id="${selectionName}-title">${escapeHtml(report.title)}</h2>
      ${state.compare ? `<a class="compare-jump" href="#${selectionName === "primary" ? "secondaryPanel" : "primaryPanel"}">${selectionName === "primary" ? "Jump to comparison report" : "Jump to first report"}</a>` : ""}
    </div>
    <p class="score-note">${escapeHtml(report.scoreNote)}</p>
    ${sections}
  `;
}

function renderSectionNav() {
  const report = getReport(state.primary);
  if (!report.sections.some((section) => section.id === state.activeSection)) {
    state.activeSection = report.sections[0]?.id || "";
  }
  els.sectionNav.innerHTML = report.sections
    .map((section) => {
      const current = section.id === state.activeSection ? ' aria-current="location"' : "";
      return `<button${current} data-section-target="${section.id}">${escapeHtml(section.navLabel || section.heading)}</button>`;
    })
    .join("");
}

function renderPrompts() {
  els.promptList.innerHTML = DATA.prompts.map((prompt) => `<li>${escapeHtml(prompt)}</li>`).join("");
}

function renderFeedback() {
  if (!state.selectedKey) {
    els.matchStatus.textContent = "Select underlined text or a figure caption.";
    els.passageFeedback.hidden = true;
    return;
  }

  const primaryReport = getReport(state.primary);
  const secondaryReport = getReport(state.secondary);
  const primaryHas = hasMapKey(primaryReport, state.selectedKey);
  const secondaryHas = state.compare && hasMapKey(secondaryReport, state.selectedKey);
  const primaryFallback = !primaryHas && hasFallbackMapTarget(primaryReport, state.selectedKey, state.selectedBase);
  const secondaryFallback = state.compare && !secondaryHas && hasFallbackMapTarget(secondaryReport, state.selectedKey, state.selectedBase);
  const label = DATA.mapGuide[state.selectedBase] || state.selectedBase;

  let status = "";
  if (!state.compare && primaryHas) {
    status = `Selected: ${label}`;
  } else if (!state.compare) {
    status = "Select underlined text or a figure caption.";
  } else if (primaryHas && secondaryHas) {
    status = `Comparing: ${label}`;
  } else if (primaryFallback || secondaryFallback) {
    status = `Closest related passage shown for: ${label}`;
  } else {
    status = `No matching passage in ${!primaryHas ? "the first report" : "the comparison report"}.`;
  }
  els.matchStatus.textContent = status;

  const useSecondary = state.compare && secondaryHas && (state.selectedPanel === els.secondaryPanel || !primaryHas);
  const panel = useSecondary ? els.secondaryPanel : els.primaryPanel;
  els.passageFeedback.hidden = !primaryHas && !secondaryHas;
  if (els.passageFeedback.hidden) return;
  els.rubricText.textContent = getRubricForKey(useSecondary ? secondaryReport : primaryReport, state.selectedKey, state.selectedBase);
  const quality = getQualityInsight();
  const insight = quality || getGenreInsight(primaryReport, secondaryReport, primaryHas, secondaryHas);
  els.comparisonLabel.textContent = quality ? "Quality difference" : "Genre difference";
  els.comparisonText.textContent = insight;
  els.comparisonFeedback.hidden = !insight;
  panel.querySelector(".selected")?.setAttribute("aria-describedby", insight ? "comparisonText rubricText" : "rubricText");
  els.passageFeedback.closest(".feedback-bar").scrollTop = 0;
}

function render(sourcePanel) {
  renderReport(els.primaryPanel, state.primary, "primary");
  renderReport(els.secondaryPanel, state.secondary, "secondary");
  els.secondaryPanel.hidden = !state.compare;
  els.compareControls.hidden = !state.compare;
  els.compareToggle.checked = state.compare;
  els.secondaryType.value = state.secondary.type;
  els.secondaryQuality.value = state.secondary.quality;
  renderSectionNav();
  renderFeedback();
  syncControlButtons();
  scrollSelectedIntoView(sourcePanel);
}

function syncControlButtons() {
  document.querySelectorAll("[data-set='primary'][data-control]").forEach((button) => {
    const control = button.dataset.control;
    const active = state.primary[control] === button.dataset.value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
}

function selectMap(mapped, restoreFocus) {
  state.selectedKey = mapped.dataset.mapKey;
  state.selectedBase = mapped.dataset.mapBase;
  state.selectedPanel = mapped.closest(".report-panel");
  render(state.selectedPanel);
  if (restoreFocus) {
    state.selectedPanel?.querySelector(".selected")?.focus({ preventScroll: true });
  }
}

function scrollWithinPanel(element, block = "nearest") {
  const panel = element?.closest(".report-panel");
  if (!panel) return;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  if (panel.scrollHeight > panel.clientHeight) {
    const panelBox = panel.getBoundingClientRect();
    const elementBox = element.getBoundingClientRect();
    const top = panel.scrollTop + elementBox.top - panelBox.top - 24;
    panel.scrollTo({ top: Math.max(0, top), behavior });
  } else {
    element.scrollIntoView({ block, behavior });
  }
}

function scrollSelectedIntoView(sourcePanel) {
  if (!state.selectedKey) return;
  requestAnimationFrame(() => {
    document.querySelectorAll(".report-panel:not([hidden])").forEach((panel) => {
      if (panel === sourcePanel) return;
      const target = panel.querySelector(".selected") || panel.querySelector(".related-selected");
      if (target) scrollWithinPanel(target);
    });
  });
}

function jumpToSection(sectionId) {
  state.activeSection = sectionId;
  els.sectionNav.querySelectorAll("button").forEach((button) => {
    if (button.dataset.sectionTarget === sectionId) {
      button.setAttribute("aria-current", "location");
    } else {
      button.removeAttribute("aria-current");
    }
  });
  const section = document.querySelector(`#primary-${sectionId}`);
  scrollWithinPanel(section, "start");
}

document.addEventListener("click", (event) => {
  const controlButton = event.target.closest("[data-set='primary'][data-control]");
  if (controlButton) {
    const control = controlButton.dataset.control;
    state.primary[control] = controlButton.dataset.value;
    render();
    return;
  }

  const sectionButton = event.target.closest("[data-section-target]");
  if (sectionButton) {
    jumpToSection(sectionButton.dataset.sectionTarget);
    return;
  }

  const mapped = event.target.closest("[data-map-key]");
  if (mapped) {
    selectMap(mapped, mapped === document.activeElement);
  }
});

document.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-map-key]")) {
    event.preventDefault();
    selectMap(event.target, true);
  }
});

els.compareToggle.addEventListener("change", (event) => {
  state.compare = event.target.checked;
  render();
});

els.sidebarToggle.addEventListener("click", () => {
  const hidden = !els.controlPanel.hidden;
  els.controlPanel.hidden = hidden;
  els.sidebarToggle.setAttribute("aria-expanded", !hidden);
  els.sidebarToggle.textContent = hidden ? "Show sidebar" : "Hide sidebar";
});

els.secondaryType.addEventListener("change", (event) => {
  state.secondary.type = event.target.value;
  render();
});

els.secondaryQuality.addEventListener("change", (event) => {
  state.secondary.quality = event.target.value;
  render();
});

renderPrompts();
render();
