window.REPORT_DATA = (() => {
  const bedRaw = [
    ["Small glass beads", "1.5", "0.38", "0.5", "3.4", "3.7", "3.5", "3.5", "0.2", "0.0170", "29", "3.3"],
    ["Small glass beads", "1.5", "0.38", "1.0", "9.1", "9.9", "9.5", "9.5", "0.4", "0.0340", "57", "8.8"],
    ["Small glass beads", "1.5", "0.38", "1.5", "18.8", "20.0", "19.2", "19.3", "0.6", "0.0509", "86", "16.6"],
    ["Small glass beads", "1.5", "0.38", "2.0", "34.4", "35.7", "33.9", "34.7", "0.9", "0.0679", "114", "26.6"],
    ["Small glass beads", "1.5", "0.38", "2.5", "50.2", "53.1", "51.4", "51.6", "1.5", "0.0849", "143", "39.0"],
    ["Large glass beads", "3.0", "0.41", "0.5", "0.7", "0.9", "0.8", "0.8", "0.1", "0.0170", "57", "0.8"],
    ["Large glass beads", "3.0", "0.41", "1.0", "2.5", "2.9", "2.7", "2.7", "0.2", "0.0340", "114", "2.5"],
    ["Large glass beads", "3.0", "0.41", "1.5", "5.1", "5.4", "5.7", "5.4", "0.3", "0.0509", "171", "5.0"],
    ["Large glass beads", "3.0", "0.41", "2.0", "8.6", "9.3", "8.8", "8.9", "0.4", "0.0679", "228", "8.4"],
    ["Large glass beads", "3.0", "0.41", "2.5", "12.9", "13.8", "13.2", "13.3", "0.5", "0.0849", "285", "12.7"],
    ["Irregular ceramic packing", "2.0", "0.34", "0.5", "4.7", "5.5", "5.0", "5.1", "0.4", "0.0170", "38", "3.2"],
    ["Irregular ceramic packing", "2.0", "0.34", "1.0", "13.1", "14.9", "13.8", "13.9", "0.9", "0.0340", "76", "8.8"],
    ["Irregular ceramic packing", "2.0", "0.34", "1.5", "27.8", "29.6", "28.2", "28.5", "0.9", "0.0509", "114", "17.1"],
    ["Irregular ceramic packing", "2.0", "0.34", "2.0", "48.0", "51.8", "49.1", "49.6", "2.0", "0.0679", "152", "27.8"],
    ["Irregular ceramic packing", "2.0", "0.34", "2.5", "75.2", "82.4", "78.9", "78.8", "3.6", "0.0849", "190", "41.1"]
  ];

  const rtRaw = [
    ["Small glass beads", "0.5", "17.4", "18.1", "17.9", "17.8"],
    ["Small glass beads", "1.0", "8.7", "9.2", "9.0", "9.0"],
    ["Small glass beads", "1.5", "5.8", "6.2", "6.0", "6.0"],
    ["Small glass beads", "2.0", "4.3", "4.7", "4.5", "4.5"],
    ["Small glass beads", "2.5", "3.4", "3.8", "3.6", "3.6"],
    ["Large glass beads", "0.5", "11.3", "11.9", "11.6", "11.6"],
    ["Large glass beads", "1.0", "5.6", "6.0", "5.8", "5.8"],
    ["Large glass beads", "1.5", "3.7", "4.0", "3.9", "3.9"],
    ["Large glass beads", "2.0", "2.8", "3.1", "2.9", "2.9"],
    ["Large glass beads", "2.5", "2.2", "2.5", "2.3", "2.3"],
    ["Irregular ceramic packing", "0.5", "8.4", "9.8", "8.9", "9.0"],
    ["Irregular ceramic packing", "1.0", "4.1", "5.1", "4.6", "4.6"],
    ["Irregular ceramic packing", "1.5", "2.7", "3.5", "3.1", "3.1"],
    ["Irregular ceramic packing", "2.0", "2.0", "2.8", "2.4", "2.4"],
    ["Irregular ceramic packing", "2.5", "1.5", "2.3", "1.9", "1.9"]
  ];

  const bedProps = [
    ["Small glass beads", "1.5", "0.38", "Spherical soda-lime glass beads, narrow size range; minor compaction and local constrictions possible"],
    ["Large glass beads", "3.0", "0.41", "Spherical soda-lime glass beads, lower hydraulic resistance"],
    ["Irregular ceramic packing", "2.0", "0.34", "Angular aluminosilicate ceramic particles, lower sphericity and less ideal packing"]
  ];
  const bedPropertyRows = [
    ["Small glass beads", "1.5", "2.50", "228.3", "0.000491", "0.300", "0.38", "Mesa Scientific Supply; supplier certificate of analysis"],
    ["Large glass beads", "3.0", "2.50", "217.2", "0.000491", "0.300", "0.41", "Mesa Scientific Supply; supplier certificate of analysis"],
    ["Irregular ceramic packing", "2.0 nominal", "2.35", "228.7", "0.000491", "0.300", "0.34", "Sonoran Process Media; product data sheet"]
  ];
  const measurementUncertainties = [
    ["Packed particle mass", "mₚ", "±0.1 g", "Analytical balance"],
    ["Particle density", "ρₚ", "±0.02 g/cm³", "Supplier data sheet"],
    ["Column inside diameter", "D꜀", "±0.1 mm", "Caliper"],
    ["Bed length", "L", "±1 mm", "Ruler on packed section"]
  ];
  const rawBedRows = [
    ["Small glass beads", "1.5", "2.50", "228.3", "25.0", "300", "Mesa Scientific Supply; supplier certificate of analysis"],
    ["Large glass beads", "3.0", "2.50", "217.2", "25.0", "300", "Mesa Scientific Supply; supplier certificate of analysis"],
    ["Irregular ceramic packing", "2.0 nominal", "2.35", "228.7", "25.0", "300", "Sonoran Process Media; product data sheet"]
  ];
  const rawPressureRows = bedRaw.map((r) => [r[0], r[3], r[4], r[5], r[6]]);
  const rawTracerRows = [
    ["0.0", "0.020", "0.020", "0.020"],
    ["1.0", "0.025", "0.045", "0.090"],
    ["2.0", "0.040", "0.135", "0.270"],
    ["3.0", "0.075", "0.310", "0.510"],
    ["4.0", "0.135", "0.505", "0.600"],
    ["5.0", "0.220", "0.575", "0.540"],
    ["6.0", "0.325", "0.500", "0.435"],
    ["7.0", "0.440", "0.380", "0.345"],
    ["8.0", "0.525", "0.270", "0.270"],
    ["9.0", "0.560", "0.185", "0.205"],
    ["10.0", "0.520", "0.125", "0.155"],
    ["11.0", "0.430", "0.085", "0.115"],
    ["12.0", "0.320", "0.060", "0.090"]
  ];
  const epsilonRows = [
    ["Small glass beads", "0.380", "0.007"],
    ["Large glass beads", "0.410", "0.007"],
    ["Irregular ceramic packing", "0.339", "0.008"]
  ];

  const summaryRows = bedRaw.map((r) => [r[0], r[3], r[7], r[8], r[9], r[10], r[11]]);
  const calcMean = (vals) => vals.reduce((sum, val) => sum + val, 0) / vals.length;
  const calcSd = (vals) => {
    const mean = calcMean(vals);
    return Math.sqrt(vals.reduce((sum, val) => sum + (val - mean) ** 2, 0) / (vals.length - 1));
  };
  const epsByBed = { "Small glass beads": 0.38, "Large glass beads": 0.41, "Irregular ceramic packing": 0.34 };
  const expectedResidence = (bed, flowLpm) => epsByBed[bed] * 0.000491 * 0.300 / (Number(flowLpm) * 1e-3 / 60);
  const rtSummaryRows = rtRaw.map((r) => {
    const vals = r.slice(2, 5).map(Number);
    return [r[0], r[1], calcMean(vals).toFixed(1), calcSd(vals).toFixed(1)];
  });
  const residenceAnalysisRows = rtRaw.map((r) => {
    const vals = r.slice(2, 5).map(Number);
    const mean = calcMean(vals);
    const expected = expectedResidence(r[0], r[1]);
    return [r[0], r[1], mean.toFixed(1), calcSd(vals).toFixed(1), expected.toFixed(1), (((mean - expected) / expected) * 100).toFixed(0)];
  });
  const colors = {
    small: "#0f7c80",
    large: "#6554c0",
    irregular: "#b86d00"
  };
  const residencePoints = (bed, yIndex, sdIndex = null) => residenceAnalysisRows
    .filter((r) => r[0] === bed)
    .map((r) => ({ x: Number(r[1]), y: Number(r[yIndex]), sd: sdIndex === null ? undefined : Number(r[sdIndex]) }));
  const expectedResidenceCurve = (bed) => Array.from({ length: 41 }, (_, i) => {
    const flow = 0.5 + i * 0.05;
    return { x: Number(flow.toFixed(2)), y: Number(expectedResidence(bed, flow).toFixed(2)) };
  });
  const residenceTimeSeries = [
    { name: "Small measured tₘ", color: colors.small, dash: "0", points: residencePoints("Small glass beads", 2, 3) },
    { name: "Small expected tₑₓₚ", color: colors.small, dash: "6 4", marker: false, lineWidth: 1.8, points: expectedResidenceCurve("Small glass beads") },
    { name: "Large measured tₘ", color: colors.large, dash: "0", points: residencePoints("Large glass beads", 2, 3) },
    { name: "Large expected tₑₓₚ", color: colors.large, dash: "6 4", marker: false, lineWidth: 1.8, points: expectedResidenceCurve("Large glass beads") },
    { name: "Irregular measured tₘ", color: colors.irregular, dash: "0", points: residencePoints("Irregular ceramic packing", 2, 3) },
    { name: "Irregular expected tₑₓₚ", color: colors.irregular, dash: "6 4", marker: false, lineWidth: 1.8, points: expectedResidenceCurve("Irregular ceramic packing") }
  ];
  const rowPoints = (bed, yIndex, sdIndex = null, scaleY = 1, xIndex = 9) => bedRaw
    .filter((r) => r[0] === bed)
    .map((r) => ({ x: Number(r[xIndex]), y: Number(r[yIndex]) * scaleY, sd: sdIndex === null ? undefined : Number(r[sdIndex]) * scaleY }));
  const pressureByFlowSeries = [
    { name: "Small beads", color: colors.small, dash: "0", points: rowPoints("Small glass beads", 7, 8, 1, 3) },
    { name: "Large beads", color: colors.large, dash: "0", points: rowPoints("Large glass beads", 7, 8, 1, 3) },
    { name: "Irregular packing", color: colors.irregular, dash: "0", points: rowPoints("Irregular ceramic packing", 7, 8, 1, 3) }
  ];
  const pressureByReSeries = [
    { name: "Small beads", color: colors.small, dash: "0", points: rowPoints("Small glass beads", 7, 8, 1, 10) },
    { name: "Large beads", color: colors.large, dash: "0", points: rowPoints("Large glass beads", 7, 8, 1, 10) },
    { name: "Irregular packing", color: colors.irregular, dash: "0", points: rowPoints("Irregular ceramic packing", 7, 8, 1, 10) }
  ];
  const memoPressureSeries = [
    { name: "Small beads", color: colors.small, dash: "0", points: rowPoints("Small glass beads", 7, 8, 1, 3) },
    { name: "Large beads", color: colors.large, dash: "0", points: rowPoints("Large glass beads", 7, 8, 1, 3) },
    { name: "Irregular packing", color: colors.irregular, dash: "0", points: rowPoints("Irregular ceramic packing", 7, 8, 1, 3) }
  ];
  const parityPoints = (bed) => bedRaw
    .filter((r) => r[0] === bed)
    .map((r) => ({ x: Number(r[11]), y: Number(r[7]), sd: Number(r[8]) }));
  const paritySeries = [
    { name: "Small beads", color: colors.small, points: parityPoints("Small glass beads") },
    { name: "Large beads", color: colors.large, points: parityPoints("Large glass beads") },
    { name: "Irregular packing", color: colors.irregular, points: parityPoints("Irregular ceramic packing") },
    { name: "1:1 agreement", color: "#415268", dash: "4 4", marker: false, lineWidth: 1.6, points: [{ x: 0, y: 0 }, { x: 90, y: 90 }] }
  ];
  const tracerSd = {
    "Small beads": {
      0: 0.00, 0.5: 0.01, 1: 0.01, 1.5: 0.02, 2: 0.02, 2.5: 0.03, 3: 0.03, 3.5: 0.03, 4: 0.04, 4.5: 0.04, 5: 0.04, 5.5: 0.04, 6: 0.04, 6.5: 0.05, 7: 0.05, 7.5: 0.05, 8: 0.05, 8.5: 0.05, 9: 0.05, 9.5: 0.05, 10: 0.05, 10.5: 0.05, 11: 0.04, 11.5: 0.04, 12: 0.04
    },
    "Large beads": {
      0: 0.00, 0.5: 0.01, 1: 0.01, 1.5: 0.01, 2: 0.02, 2.5: 0.02, 3: 0.03, 3.5: 0.03, 4: 0.03, 4.5: 0.04, 5: 0.04, 5.5: 0.04, 6: 0.04, 6.5: 0.04, 7: 0.04, 7.5: 0.03, 8: 0.03, 8.5: 0.03, 9: 0.03, 9.5: 0.02, 10: 0.02, 10.5: 0.02, 11: 0.02, 11.5: 0.02, 12: 0.02
    },
    "Irregular packing": {
      0: 0.00, 0.5: 0.02, 1: 0.03, 1.5: 0.05, 2: 0.06, 2.5: 0.07, 3: 0.07, 3.5: 0.07, 4: 0.08, 4.5: 0.08, 5: 0.08, 5.5: 0.07, 6: 0.07, 6.5: 0.06, 7: 0.06, 7.5: 0.06, 8: 0.05, 8.5: 0.05, 9: 0.05, 9.5: 0.04, 10: 0.04, 10.5: 0.04, 11: 0.03, 11.5: 0.03, 12: 0.03
    }
  };
  const tracerPoints = (name, rows) => rows.map(([x, y]) => ({ x, y, sd: tracerSd[name][x] }));
  let tracerSeries = [
    { name: "Small beads", color: colors.small, points: tracerPoints("Small beads", [[0,0.00],[0.5,0.00],[1.0,0.01],[1.5,0.02],[2.0,0.04],[2.5,0.07],[3.0,0.12],[3.5,0.18],[4.0,0.26],[4.5,0.35],[5.0,0.45],[5.5,0.56],[6.0,0.66],[6.5,0.76],[7.0,0.85],[7.5,0.92],[8.0,0.98],[8.5,1.00],[9.0,0.96],[9.5,0.88],[10.0,0.76],[10.5,0.62],[11.0,0.48],[11.5,0.36],[12.0,0.26]]) },
    { name: "Large beads", color: colors.large, points: tracerPoints("Large beads", [[0,0.00],[0.5,0.01],[1.0,0.03],[1.5,0.08],[2.0,0.16],[2.5,0.28],[3.0,0.43],[3.5,0.58],[4.0,0.73],[4.5,0.86],[5.0,0.96],[5.5,1.00],[6.0,0.94],[6.5,0.82],[7.0,0.68],[7.5,0.53],[8.0,0.40],[8.5,0.30],[9.0,0.22],[9.5,0.16],[10.0,0.11],[10.5,0.08],[11.0,0.06],[11.5,0.04],[12.0,0.03]]) },
    { name: "Irregular packing", color: colors.irregular, points: tracerPoints("Irregular packing", [[0,0.00],[0.5,0.04],[1.0,0.12],[1.5,0.28],[2.0,0.48],[2.5,0.70],[3.0,0.88],[3.5,0.98],[4.0,1.00],[4.5,0.90],[5.0,0.76],[5.5,0.64],[6.0,0.54],[6.5,0.46],[7.0,0.39],[7.5,0.33],[8.0,0.28],[8.5,0.24],[9.0,0.20],[9.5,0.17],[10.0,0.14],[10.5,0.12],[11.0,0.10],[11.5,0.08],[12.0,0.07]]) }
  ];
  const tracerTargetMeanByName = { "Small beads": 9.0, "Large beads": 5.8, "Irregular packing": 4.6 };
  const normalizedTracerMean = (points) => {
    const totals = points.reduce((acc, point) => ({
      weighted: acc.weighted + point.x * point.y,
      signal: acc.signal + point.y
    }), { weighted: 0, signal: 0 });
    return totals.signal ? totals.weighted / totals.signal : 0;
  };
  tracerSeries = tracerSeries.map((serie) => {
    const targetMean = tracerTargetMeanByName[serie.name];
    const currentMean = normalizedTracerMean(serie.points);
    const timeScale = currentMean ? targetMean / currentMean : 1;
    return {
      ...serie,
      points: serie.points.map((point) => ({ ...point, x: Number((point.x * timeScale).toFixed(2)) }))
    };
  });
  const conductivityBeds = [
    { key: "Small glass beads", label: "Small glass beads", shortLabel: "Small beads", color: colors.small },
    { key: "Large glass beads", label: "Large glass beads", shortLabel: "Large beads", color: colors.large },
    { key: "Irregular ceramic packing", label: "Irregular ceramic packing", shortLabel: "Irregular packing", color: colors.irregular }
  ];
  const conductivityFlows = ["0.5", "1.0", "1.5", "2.0", "2.5"];
  const conductivityFlowColors = {
    "0.5": "#2563eb",
    "1.0": "#0f7c80",
    "1.5": "#2f855a",
    "2.0": "#b86d00",
    "2.5": "#b83280"
  };
  const tracerByBed = {
    "Small glass beads": tracerSeries[0].points,
    "Large glass beads": tracerSeries[1].points,
    "Irregular ceramic packing": tracerSeries[2].points
  };
  const conductivityScaleByBed = {
    "Small glass beads": { baseline: 0.020, peak: 0.560 },
    "Large glass beads": { baseline: 0.020, peak: 0.575 },
    "Irregular ceramic packing": { baseline: 0.020, peak: 0.600 }
  };
  const extendTracerTail = (points) => {
    const extended = points.map((point) => ({ x: point.x, y: point.y }));
    let x = extended[extended.length - 1].x;
    let y = extended[extended.length - 1].y;
    while (y > 0.01 && x < 28) {
      x += 2;
      y *= 0.55;
      extended.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(3)) });
    }
    return extended;
  };
  const seededNoise = (key) => {
    let hash = 2166136261;
    for (let i = 0; i < key.length; i += 1) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return ((hash >>> 0) / 4294967295) * 2 - 1;
  };
  const weightedMeanTime = (points, baseline) => {
    const totals = points.reduce((acc, point) => {
      const signal = Math.max(0, point.y - baseline);
      return {
        weighted: acc.weighted + point.x * signal,
        signal: acc.signal + signal
      };
    }, { weighted: 0, signal: 0 });
    return totals.signal ? totals.weighted / totals.signal : 0;
  };
  const baseResidenceByBed = Object.fromEntries(rtRaw.filter((r) => r[1] === "1.0").map((r) => [r[0], Number(r[5])]));
  const reconstructConductivitySeries = (bed, flow, trials) => trials.map((time, index) => {
    const trialNumber = index + 1;
    const traceKey = `${bed.key}|${flow}|${trialNumber}`;
    const isReferenceFlow = flow === "1.0";
    const timeJitter = 1 + seededNoise(`${traceKey}|time`) * (isReferenceFlow ? 0.06 : 0.18);
    const amplitudeJitter = 1 + seededNoise(`${traceKey}|amp`) * (isReferenceFlow ? 0.025 : 0.045);
    const baselineJitter = seededNoise(`${traceKey}|base`) * 0.002;
    const scale = (Number(time) / baseResidenceByBed[bed.key]) * timeJitter;
    const conductivityScale = conductivityScaleByBed[bed.key];
    return {
      name: `${flow} L/min Trial ${trialNumber}`,
      color: conductivityFlowColors[flow],
      dash: index === 0 ? "0" : index === 1 ? "5 4" : "2 4",
      marker: false,
      lineWidth: 1.7,
      points: (() => {
        const baseline = conductivityScale.baseline + baselineJitter;
        const noisyPoints = extendTracerTail(tracerByBed[bed.key]).map((point, pointIndex) => {
        const pointTimeNoise = seededNoise(`${traceKey}|x|${pointIndex}`) * (isReferenceFlow ? 0.12 : 0.35) * Math.min(1, point.x / 4);
        const pointConductivityNoise = seededNoise(`${traceKey}|y|${pointIndex}`) * (isReferenceFlow ? 0.005 : 0.012) * Math.max(0.25, point.y);
        const normalizedSignal = Math.max(0, point.y * amplitudeJitter + pointConductivityNoise);
        const conductivity = baseline + normalizedSignal * (conductivityScale.peak - conductivityScale.baseline);
        return {
          x: Number(Math.max(0, point.x * scale + pointTimeNoise).toFixed(2)),
          y: Number(Math.max(0, conductivity).toFixed(3))
        };
        });
        const meanTime = weightedMeanTime(noisyPoints, baseline);
        const targetTime = Number(time);
        const anchorScale = meanTime ? targetTime / meanTime : 1;
        return noisyPoints.map((point) => ({
          x: Number((point.x * anchorScale).toFixed(2)),
          y: point.y
        }));
      })()
    };
  });
  const reconstructedConductivityCharts = conductivityBeds.map((bed) => ({
    title: bed.label,
    xLabel: "Time (s)",
    yLabel: "Conductivity (mS/cm)",
    xMin: 0,
    xMax: 30,
    yMin: 0,
    yMax: 0.65,
    xTicks: [0, 10, 20, 30],
    yTicks: [0, 0.15, 0.30, 0.45, 0.60],
    series: conductivityFlows.flatMap((flow) => {
      const row = rtRaw.find((r) => r[0] === bed.key && r[1] === flow);
      return reconstructConductivitySeries(bed, flow, row.slice(2, 5));
    })
  }));
  const tracerMeanLines = [
    { x: 4.6, color: colors.irregular, dash: "4 3", labelY: 32, labelDx: 5, labelParts: [{ text: "t", style: "font-style:italic" }, { text: "m", dy: 4, size: 9 }, { text: " = 4.6 s", dy: -4 }] },
    { x: 5.8, color: colors.large, dash: "4 3", labelY: 205, labelDx: 5, labelParts: [{ text: "t", style: "font-style:italic" }, { text: "m", dy: 4, size: 9 }, { text: " = 5.8 s", dy: -4 }] },
    { x: 9.0, color: colors.small, dash: "4 3", labelY: 230, labelDx: -6, labelAnchor: "end", labelParts: [{ text: "t", style: "font-style:italic" }, { text: "m", dy: 4, size: 9 }, { text: " = 9.0 s", dy: -4 }] }
  ];

  const references = [
    "Ergun S. Fluid flow through packed columns. Chem Eng Prog. 1952;48:89-94.",
    "McCabe WL, Smith JC, Harriott P. Unit Operations of Chemical Engineering. 7th ed. McGraw-Hill; 2005.",
    "Perry RH, Green DW. Perry's Chemical Engineers' Handbook. 8th ed. McGraw-Hill; 2008.",
    "Bird RB, Stewart WE, Lightfoot EN. Transport Phenomena. 2nd ed. Wiley; 2002.",
    "Wakao N, Kaguei S. Heat and Mass Transfer in Packed Beds. Gordon and Breach; 1982.",
    "Carman PC. Flow of Gases Through Porous Media. Academic Press; 1956.",
    "Erdim E, Akgiray O, Demir I. A revisit of pressure drop-flow rate correlations for packed beds of spheres. Powder Technol. 2015;283:488-504.",
    "Levenspiel O. Chemical Reaction Engineering. 3rd ed. Wiley; 1999.",
    "Patil VA, et al. Experimental and numerical investigation to elucidate the fluid flow through packed beds with structured particle packings. arXiv:2309.15677. 2023.",
    "Demir E, Sadowski G, di Mare F. Modelling of pressure drop in periodic square-bar packed beds. arXiv:2601.04023. 2026."
  ];
  const memoReferences = [
    ...references.slice(0, 5),
    ...references.slice(7),
    "Rezaei E, Zeinalzadeh K, Ghanbarian B. Effects of particle shape and size distribution on hydraulic properties of grain packs: an experimental study. arXiv:2111.01288. 2021.",
    "Mesa Scientific Supply. Soda-lime glass bead certificate of analysis: nominal 1.5 mm and 3.0 mm media. 2026.",
    "Sonoran Process Media. Irregular aluminosilicate ceramic packing product data sheet: nominal 2.0 mm media. 2026.",
    "McIntyre CC, et al. Modelling the pulsatile flow rate and pressure response of a roller-type peristaltic pump. arXiv:2011.13167. 2020."
  ];

  const labels = {
    "purpose-statement": "Purpose and scope",
    "memo-audience": "Memo audience framing",
    "technical-motivation": "Why the experiment matters",
    "ergun-theory": "Ergun equation and assumptions",
    "reynolds-interpretation": "Particle Reynolds number interpretation",
    "method-critical-condition": "Critical experimental condition",
    "safety-control": "Safety and operability",
    "pressure-result": "Pressure-drop result",
    "tracer-result": "Tracer residence-time result",
    "sd-interpretation": "Standard deviation and repeatability",
    "regression-interpretation": "Trend interpretation",
    "literature-comparison": "Literature comparison",
    "engineering-meaning": "Engineering meaning",
    "conclusion-engineering-meaning": "Conclusion tied to evidence",
    "recommendation": "Recommendation",
    "missing-match-demo": "Technical limitation or missing evidence"
  };

  const qualityInsights = {
    full: {
      "front:motivation:1": "Strong opens its abstract with the contact benefit and added pump demand. OK introduces the applications in its introduction, leaving the engineering tension implicit at the start.",
      "front:purpose:1": "OK names the responses and tested flow range. Strong also separates particle size, particle shape, and flow rate as the influences being tested, making the purpose easier to trace through the results.",
      "front:method:1": "Strong's abstract identifies the media, nominal sizes, and replication. OK gives useful apparatus dimensions in Methods, so the scope of the comparison takes longer to establish.",
      "front:pressure:1": "Both abstracts give the same 2.5 L/min ranking. Strong reports sample variability alongside the means, giving readers immediate context for the size of the differences.",
      "front:ergun:1": "OK tells readers which beds matched Ergun better. Strong quantifies the departures and names plausible causes, so readers can judge how much confidence to place in the model for each bed.",
      "front:tracer:1": "OK states the small-bead residence-time advantage. Strong reports the means and replicate spread for all three beds, then flags early breakthrough and tailing as a separate concern.",
      "front:recommendation:1": "Both recommend large beads when pump head governs. Strong also states what small beads buy and what they cost hydraulically, making the conditional choice clear in the abstract.",
      "intro:background:1": "OK gives familiar applications and mentions surface area. Strong connects the applications to how fluid contacts the solids and why bed resistance matters for operation.",
      "intro:motivation:1": "OK introduces packed-bed applications. Strong frames the unresolved contact-versus-pressure-drop tradeoff, giving the reader a reason to care about both sets of measurements.",
      "intro:ergun:1": "OK lists the inputs to the Ergun equation. Strong explains its viscous and inertial terms and where its assumptions become unreliable, preparing readers to interpret model disagreement.",
      "intro:reynolds-regime:1": "Strong uses the observed Reynolds-number range to bound its flow-regime claim. OK mentions Reynolds number in its analysis but offers no corresponding interpretation of the tested regime.",
      "intro:purpose:1": "OK's abstract states the comparison broadly. Strong's introduction separates the controlled inputs from the measured and calculated responses, giving each later analysis a defined role.",
      "intro:tracer:1": "OK reports a tracer result at 1.0 L/min. Strong also specifies what the tracer method can support, which keeps the discussion within the scope of the measurements.",
      "methods:bed:1": "Both give column dimensions and name the media. Strong also explains which beds isolate size and which introduce shape effects, and records how void fraction was estimated.",
      "methods:flow:1": "OK identifies the apparatus and tested range. Strong explains how flow was set and why that range was chosen, making the hydraulic comparisons easier to repeat and interpret.",
      "methods:tracer:1": "OK mentions a salt pulse and outlet conductivity. Strong specifies the injection and acquisition procedure and explains how the signal becomes a mean residence time.",
      "methods:safety:1": "OK covers goggles, leaks, and depressurization. Strong ties controls to specific steps and equipment, including the supports, pressure fittings, and electrical connections.",
      "results:overview:1": "OK previews the main pressure-drop ranking. Strong explains how bed properties, hydraulic response, model agreement, and tracer response build on one another in the results.",
      "results:bed-properties:1": "OK gives the pressure-drop ranking and some bed properties elsewhere. Strong puts size, shape, and measured void fraction together before interpreting the ranking.",
      "results:pressure-intro:1": "OK states the high-flow ranking. Strong explains what readers learn from viewing the same measurements by flow rate and by Reynolds number.",
      "results:pressure-figure:1": "OK gives the pressure-drop numbers and a table. Strong plots the full flow range with error bars, making the upward curvature and growing separation between beds easier to see.",
      "results:ergun-parity-intro:1": "OK summarizes which beds agreed more closely with Ergun. Strong distinguishes the observed pressure-drop trend from model accuracy, so the reader can evaluate each claim separately.",
      "results:ergun-parity-figure:1": "OK gives a model comparison at one flow rate. Strong uses a parity plot with a reference diagonal and measured error bars to show how disagreement changes across conditions.",
      "results:tracer-intro:1": "OK identifies the longer residence time for small beads. Strong explains why curve shape matters too, since pressure drop alone says little about whether water uses the packed volume uniformly.",
      "results:tracer-figure:1": "Both plot the tracer responses and show replicate variability. Strong adds mean-time markers and distinguishes peak timing, mean residence time, and tailing in the interpretation.",
      "results:tracer-mean:1": "OK reports mean residence times and identifies the broad tradeoff. Strong compares the three means with their replicate spread and with ideal pore-volume estimates.",
      "results:residence-flow-intro:1": "OK's highlighted summary discusses the tracer result at 1.0 L/min. Strong connects that example to all five flow rates so readers can assess where the pattern holds.",
      "results:residence-flow-figure:1": "OK tabulates mean residence times. Strong plots measured and expected times with replicate spread, making it easier to see how each bed departs from the ideal trend.",
      "discussion:ergun:1": "OK recognizes that measured pressure drop follows the general Ergun trend. Strong explains why size and void fraction affect resistance and uses the differences to bound the model's usefulness.",
      "discussion:pressure-compare:1": "OK reports which bed had the lowest pressure drop. Strong explains that particle size, shape, and porosity changed together across the three beds, so the ranking cannot be attributed to diameter alone.",
      "discussion:reynolds:1": "Strong explains what the Reynolds-number plot adds and limits the flow-regime inference. OK has no corresponding dimensional-scaling discussion.",
      "discussion:ergun:2": "OK gives a useful bed-to-bed model ranking. Strong compares measured values against the same reference across flow rates to distinguish systematic disagreement from a general trend.",
      "discussion:epsilon-uncertainty:1": "OK comments on the spread of repeat pressure readings. Strong separately considers propagated void-fraction uncertainty, explaining why an uncertain model input matters even when readings repeat well.",
      "discussion:sd:1": "Both compare replicate scatter with differences among beds. Strong supports the interpretation with concrete values and distinguishes repeatability from other uncertainties.",
      "discussion:literature:1": "Strong uses published packed-bed results to explain where shape and wall effects can alter model agreement. OK cites background references but has no corresponding discussion that puts its own results in that context.",
      "discussion:tradeoff:1": "OK recognizes the pressure-drop and residence-time tradeoff. Strong makes it an engineering decision by comparing the gain and the hydraulic cost at the same flow rate.",
      "discussion:nonideal-flow:1": "OK summarizes which bed had the longer residence time. Strong explains how curve shape distinguishes distributed contact in small beads from possible bypassing and slow zones in irregular packing.",
      "discussion:tracer-expected:1": "OK reports the observed residence-time ranking. Strong compares the measurements with a pore-volume prediction to separate the effect of flow rate from deviations linked to the bed.",
      "discussion:limits:1": "Strong names measurement and packing limitations and proposes targeted follow-up checks. OK has no comparable limitations passage explaining which findings are safe to carry into scale-up.",
      "conclusions:main:1": "OK concludes with the pump-limited recommendation. Strong first synthesizes how flow, size, and shape affected the hydraulic and tracer results, then uses that synthesis to support the choice.",
      "conclusions:recommendation:1": "OK sensibly calls for testing irregular particles before use. Strong also sets conditions for choosing between the glass beads, making the alternatives and tradeoff explicit.",
      "conclusions:limits:1": "Strong closes by stating the evidence needed for a recommendation and checks required before extrapolating Ergun. OK lacks a comparable final boundary on how the results should be used.",
      "appendix:void:1": "OK summarizes Ergun agreement in its abstract. Strong supplies the measured inputs and a worked void-fraction calculation so a reader can check one reason for that agreement.",
      "appendix:velocity:1": "Strong shows the conversion from volumetric flow to superficial velocity and then to Reynolds number. OK lists Reynolds numbers but has no corresponding worked conversion.",
      "appendix:ergun:1": "OK includes an Ergun calculation outline. Strong shows the substitutions and units for an individual run, allowing the reader to reproduce the reported prediction.",
      "appendix:expected-rt:1": "OK reports a tracer finding. Strong works through the separate pore-volume estimate so a reader can check the theoretical benchmark used to interpret that finding.",
      "appendix:tracer:1": "OK reports measured residence time. Strong documents the signal weighting and shows a sample calculation so the reported mean can be traced to the conductivity data.",
      "methods:conditions:1": "OK specifies the column dimensions, beds, and flow range. Strong's scope statement also identifies the nominal sizes and replicated measurements, clarifying what evidence the report collects.",
      "results:pressure:1": "OK's table establishes the rise in pressure drop and the bed ranking. Strong foregrounds means and replicate spread together so the reader can see whether the key differences are large relative to scatter.",
      "results:tracer-table:1": "OK's table provides useful mean times across the beds and flows. Strong also reports scatter alongside the 1.0 L/min means and explains what curve shape tells readers beyond the averages.",
      "results:ergun-table:1": "OK's model table gives a snapshot at 2.5 L/min. Strong quantifies relative discrepancies and carries the model comparison across the tested range.",
      "results:tracer:1": "OK correctly notes the later small-bead peak. Strong adds the measured mean times and discusses early breakthrough and tailing, showing why peak order alone gives an incomplete interpretation.",
      "discussion:tracer:1": "OK connects longer residence with higher pressure demand. Strong adds replicate spread and the irregular bed's curve behavior, giving the tradeoff a firmer experimental basis.",
      "discussion:synthesis:1": "OK identifies the evidence to combine. Strong actually weighs the residence gain against the pressure penalty at the same operating point, showing how that evidence supports a conditional choice."
    },
    memo: {
      "front:recommendation:1": "Both lead with large beads for pump-limited service. Strong calls that choice a baseline and states when more demanding media should be reconsidered, giving the recommendation an actionable boundary.",
      "front:pressure:1": "Both give the same high-flow readings. Strong translates them into the additional head each alternative consumes before the rest of the system is considered.",
      "front:tracer:1": "OK says the large beads offer moderate residence time. Strong states what the small beads gain and flags the irregular bed's early breakthrough and tailing, making clear why each alternative needs a different check.",
      "front:motivation:1": "Strong explains why both contact and flow matter across packed-bed applications. OK starts closer to the test itself and offers no comparable statement of broader operating relevance.",
      "intro:background:1": "Strong frames the task as protecting pump margin while meeting a contact requirement. OK introduces the experiment without a similarly explicit pair of decision criteria.",
      "intro:motivation:1": "Strong asks whether the contact gain pays for added pressure drop, upkeep, and operating burden. OK gives a usable recommendation but has no similarly developed decision question.",
      "intro:motivation:2": "Strong turns the tested bead sizes into a general selection principle. OK keeps the recommendation centered on the tested media and provides no corresponding guidance for other diameters.",
      "intro:ergun:1": "OK names Ergun and Reynolds number as supporting theory. Strong explains which variables change pump demand and what the model can contribute to a screening decision.",
      "front:ergun:1": "OK names the model. Strong defines it as a screening tool and explains when measured resistance should take priority, especially for less uniform beds.",
      "intro:reynolds-regime:1": "Strong explains why greater inertial losses at higher flow matter to operating margin. OK names Reynolds number without a corresponding passage connecting the flow regime to that risk.",
      "discussion:reynolds:1": "Strong uses Reynolds number to flag when idealized predictions become less useful for packing selection. OK has no matching interpretation that turns Reynolds number into an operating check.",
      "front:purpose:1": "Strong gives the media and tested flow range together with the evidence used to decide. OK provides test details in parts of the memo but has no mapped statement that sets the same decision scope.",
      "intro:purpose:1": "Strong names changes that trigger retesting, including bed height, fluid viscosity, supplier, and contact target. OK calls for a production check but offers no comparable list of conditions for reopening the decision.",
      "intro:tracer:1": "OK describes the large beads' residence time as moderate. Strong states what the conductivity and residence measurements can establish, limiting how far the decision can rely on them.",
      "front:method:1": "OK confirms replicated pressure readings. Strong also gives the column geometry upfront, helping the reader judge whether the bench results transfer to another system.",
      "methods:bed:1": "OK names the tested media and repeats. Strong explains the reason for choosing the beds, helping the reader separate effects of bead size from those of irregular shape.",
      "results:bed-properties:1": "OK's pressure readings establish the ranking. Strong connects those readings to particle diameter, shape, and void fraction, informing selection when a supplier offers different media.",
      "methods:flow:1": "OK gives a general account of the tests and replicates. Strong explains why the range was chosen and separates what the bench pump could test from what a production pump must deliver.",
      "methods:tracer:1": "OK states the residence-time implication. Strong briefly explains the pulse, sampling interval, and processing, making the tracer evidence traceable enough to support the decision.",
      "methods:safety:1": "Both cover basic hazards. Strong specifies secured column clamps and dry conductivity connections, tying controls to equipment someone would actually handle.",
      "results:overview:1": "OK presents the key pressures. Strong tells the reader how pressure, contact behavior, and operating cost will be used together to make the choice.",
      "results:pressure-intro:1": "OK lists selected pressure-drop values. Strong walks through the plot across flow rates, showing why the pump penalty becomes more important at higher throughput.",
      "results:pressure:1": "OK establishes that large beads rank lowest at both listed flows. Strong calculates the extra head demanded by the alternatives and explains that tubing, fittings, and fouling require additional allowance.",
      "results:pump-cost:1": "OK gives the high-flow measurements. Strong links the added head to energy and equipment cost, explaining why a higher-resistance bed needs a demonstrated process benefit.",
      "results:pump-selection:1": "OK gives a pressure comparison. Strong describes how to use the total system losses, actual pump curve, and pressure ratings to check whether a candidate setup can run.",
      "results:pressure-figure:1": "OK presents selected operating points in a table. Strong plots the full range with error bars, so a reader can see how much head is saved over the expected operating window.",
      "results:tracer-intro:1": "OK says the large beads may give moderate residence time. Strong brings in the curve evidence to show why a low-pressure option still needs to meet a contact requirement.",
      "results:tracer:1": "OK summarizes residence time in qualitative terms. Strong uses the later peak, broader response, and irregular-bed tailing to distinguish potential contact benefit from flow maldistribution.",
      "results:tracer-figure:1": "Both show the tracer curves with replicate variability. Strong marks the mean residence times and interprets the curve shapes against the operating recommendation.",
      "results:tracer-mean:1": "OK calls the large-bead result moderate. Strong gives all three means with spread at the same flow, making it possible to compare the contact gain before deciding whether it is worth paying for.",
      "discussion:tradeoff:1": "OK identifies that smaller beads increase residence time. Strong quantifies the gain and the pressure penalty at the same flow, making the tradeoff usable for a selection decision.",
      "discussion:nonideal-flow:1": "OK gives a general residence-time assessment. Strong checks how the curves change with flow and flags persistent early breakthrough and tailing as reasons to verify irregular packing separately.",
      "results:residence-flow-intro:1": "OK's highlighted passage describes the large beads qualitatively. Strong links the single-flow example to the full operating window so the decision is grounded across the tested flows.",
      "discussion:tracer-expected:1": "OK describes the large-bead time as moderate. Strong uses the persistent small-bead advantage across the tested range to justify considering smaller media when a measured contact target calls for them.",
      "results:residence-flow-figure:1": "OK summarizes the contact evidence. Strong shows measured and expected residence time across flow rates and includes replicate spread, making the operating-range tradeoff easier to assess.",
      "results:recommendation-screen:1": "OK leads with a usable recommendation. Strong adds a side-by-side selection screen so a reader can see what would justify each option.",
      "discussion:pressure-compare:1": "OK's values show that the irregular bed consumes more head. Strong explains why its shape and nonuniform flow warrant a separate test before substitution.",
      "results:capital-planning:1": "OK picks large beads on pressure evidence. Strong considers whether the alternative would force a pump or component change, making the purchase implications explicit.",
      "results:ergun-parity-intro:1": "OK invokes Ergun as support. Strong explains why the large beads should have relatively low resistance and distinguishes that expectation from the measured evidence used to choose them.",
      "results:ergun-parity-figure:1": "OK names model agreement as context. Strong uses the measured departures to decide how much weight to give the model before accepting a higher-resistance packing.",
      "discussion:ergun:1": "OK cites the model and Reynolds number. Strong spells out how smaller particles and tighter packing increase resistance, tying the theory to the choice of a low-head baseline.",
      "discussion:ergun:2": "OK mentions the theory check. Strong explains when plant decisions should rely on measured pressure drop, giving a practical response to model disagreement.",
      "discussion:literature:1": "Strong uses outside evidence to support caution about irregular particle geometry. OK offers no comparable literature-based check on whether the bench results transfer to other packings.",
      "results:limitations:1": "Strong says the tracer result compares contact behavior and still requires product testing. OK calls for a contact-time target elsewhere but provides no comparable limit on what its tracer evidence can establish.",
      "discussion:limits:1": "Strong names removal, conversion, or breakthrough as targets to verify before scale-up. OK calls for defining contact time but has no counterpart that ties the check to these process outcomes.",
      "results:staged-path:1": "OK gives a useful initial choice. Strong sequences the next checks so plant staff can verify pump margin and product performance before changing packing.",
      "results:sd:1": "Both mention replicate variability. Strong explicitly compares that spread with the differences between options so readers can judge whether scatter could change the recommendation.",
      "discussion:sd:1": "OK says the ranking is probably repeatable. Strong gives the standard deviations and the relevant pressure gaps, supporting that judgment with a scale comparison.",
      "discussion:epsilon-uncertainty:1": "OK addresses repeat readings. Strong adds the separate risk from void fraction and repacking, identifying a source of installation variability that repeatability alone misses.",
      "conclusions:main:1": "OK recommends large beads for this setup when pump head governs. Strong extends that to a general sizing rule and gives a reason to select smaller particles when product testing justifies them.",
      "conclusions:recommendation:1": "OK calls for confirming the contact target before production. Strong also states when to retest irregular packing, giving the operator a distinct rule for substitutions.",
      "conclusions:limits:1": "Strong states what evidence the recommendation rests on and limits extrapolation. OK has no matching synthesis that explains why pressure drop by itself cannot settle the choice.",
      "appendix:void:1": "OK names Ergun as decision support. Strong makes a key model input traceable through measured mass, density, and bed volume, so it can be checked when packing changes.",
      "appendix:velocity:1": "Strong works through the flow conversion needed to compare operating conditions. OK mentions Reynolds number but offers no counterpart that someone could reuse for a different flow or column.",
      "appendix:ergun:1": "OK outlines the Ergun check. Strong shows the actual inputs and substitutions, so staff can reproduce the result or replace the inputs for a candidate packing.",
      "appendix:expected-rt:1": "OK describes what the tracer showed. Strong supplies a pore-volume baseline so the reader can see which observations exceed the ideal residence-time expectation.",
      "appendix:tracer:1": "OK states the contact-time implication. Strong shows how the reported mean is obtained from the signal, making the evidence behind the recommendation auditable.",
      "front:engineering:1": "OK identifies why the contact advantage must be weighed against pressure demand. Strong compares the residence gain and hydraulic cost at the same flow, making that decision easier to quantify.",
      "intro:memo-audience:1": "OK tells readers what background it assumes. Strong has no equivalent audience statement and instead gives the amount of operating and test context needed to act on the recommendation.",
      "methods:conditions:1": "OK gives the number of pressure readings per test condition. Strong adds dimensions and preparation context so someone evaluating the evidence can judge how comparable another setup would be.",
      "results:ergun:1": "OK finds that irregular packing runs above the predicted pressure. Strong explains which inputs and packing properties affect the model, then converts the disagreement into a reason to verify a proposed substitution.",
      "results:recommendation-boundary:1": "OK recognizes that smaller beads might be worthwhile under some conditions. Strong specifies when to reconsider the baseline, using demonstrated contact performance and available operating margin."
    }
  };

  const genreInsights = {
    "front:recommendation:1": "The memo leads with the recommended action because workplace readers need the decision immediately. The full report includes a recommendation in the abstract, but still develops the evidence before returning to the final conclusion.",
    "front:pressure:1": "The memo foregrounds the pressure-drop number as decision evidence. The full report uses the same number as part of a broader technical claim about particle size, shape, and model agreement.",
    "front:tracer:1": "The memo uses tracer behavior to support an operating choice. The full report treats tracer response as a second measured performance criterion that must be interpreted alongside hydraulics.",
    "front:motivation:1": "The full report abstract opens with technical context so the study has a disciplinary reason. The memo summary opens closer to the action because its job is to support a decision quickly.",
    "front:purpose:1": "The full report states the experimental purpose in abstract form. The memo states purpose through the recommendation and decision boundary.",
    "front:method:1": "The full report abstract includes enough method detail to establish technical scope. The memo moves most method detail later and keeps the summary focused on action.",
    "front:ergun:1": "The full report brings model agreement into the abstract to preview technical interpretation. The memo saves most model discussion for the decision-support section.",
    "intro:background:1": "The full report background builds technical context before narrowing to the experiment. The memo uses background only to define the operating decision.",
    "intro:motivation:1": "Both genres name the same engineering tradeoff, but the full report frames it as a technical problem to analyze. The memo frames it as a decision about pump margin, contact behavior, operating cost, and risk.",
    "intro:motivation:2": "The memo broadens the same technical tradeoff into a particle-selection rule: larger particles preserve operating flexibility, while smaller particles need a measurable process benefit. The full report spends more space establishing the technical basis before making that kind of recommendation.",
    "intro:ergun:1": "The full technical report develops the model because the audience needs to evaluate technical validity. The memo uses the same model more briefly as a screening tool for pump demand, purchase decisions, and scale-up risk.",
    "intro:reynolds-regime:1": "The full report explains Re_p and inertial effects as part of the transport interpretation. The memo translates that idea into operating risk: high-flow operation is more sensitive to packing defects and extrapolation.",
    "intro:purpose:1": "The full report states scope as an experiment to test variables and responses. The memo states scope as evidence for a bounded recommendation.",
    "intro:tracer:1": "The full report carefully limits the tracer analysis so students do not overclaim reactor behavior. The memo keeps the same limit but connects it to whether the recommendation is trustworthy.",
    "methods:bed:1": "The full report gives enough bed-property detail for reproducibility and grading of assumptions. The memo keeps the supplier and density information only to the extent needed to trust the void-fraction and pressure-drop comparison.",
    "methods:flow:1": "The full report separates hydraulic and tracer procedures so another engineer could repeat the test. The memo keeps the method details needed to trust the pump-margin decision without documenting every procedural step.",
    "methods:conditions:1": "The memo gives a compact method summary because the reader mainly needs to trust the decision. Compared with the full report, it sacrifices some reproducibility for economy of words.",
    "methods:tracer:1": "The full report gives more tracer-procedure detail for reproducibility. The memo includes the tracer steps needed to trust residence-time comparisons.",
    "methods:safety:1": "Both strong examples include safety controls, but the full report is more procedural. The memo keeps safety concise so it does not interrupt the decision logic.",
    "results:overview:1": "The full report previews the analytical sequence for a technical reader. The memo relies more on headings and direct claims to move quickly from evidence to decision.",
    "results:bed-properties:1": "The full report explicitly ties bed properties to later figures because the model comparison depends on them. The memo folds that setup into the decision narrative.",
    "results:pressure-intro:1": "The full report uses the pressure-drop result to teach both the operator view and the dimensionless transport view. The memo uses pressure drop more directly as a pump-head margin and particle-selection screen.",
    "results:pressure:1": "The memo turns the pressure-drop trend into an operating and cost constraint immediately. The full report spends more space separating measured trends from theory and interpretation.",
    "results:pump-cost:1": "This memo-only passage makes the business implication explicit: pressure drop affects pump selection, energy use, fouling margin, and equipment cost. The full report treats those ideas more cautiously as engineering interpretation.",
    "results:pump-selection:1": "The memo connects the pressure-drop data to pump-curve behavior and implementation risk. The full report focuses more on whether the hydraulic measurements and model comparison are technically defensible.",
    "results:pressure-figure:1": "The full report figure teaches analysis with multiple panels and theory context. The memo figure is simpler because it is designed to support a specific operating recommendation.",
    "results:ergun-parity-intro:1": "The full report separates measured pressure drop from model agreement so the reader can judge theory fit. The memo compresses that comparison into recommendation support.",
    "results:ergun-parity-figure:1": "The full report uses this figure to evaluate model agreement visually. The memo does not need the same separate parity figure because its purpose is a shorter decision screen.",
    "results:tracer-intro:1": "The full report interprets tracer shape as a separate technical result. The memo uses tracer behavior as secondary evidence for whether the low-pressure-drop choice has a defensible contact-time tradeoff.",
    "results:tracer:1": "The memo explains tracer behavior only as much as needed for the recommendation. The full report gives the reader more room to judge peak timing, tailing, and residence behavior.",
    "results:tracer-mean:1": "Both strong examples use the same residence-time numbers, but the memo immediately asks whether the added contact is worth the pump and cost penalty. The full report uses the numbers to support a fuller transport interpretation.",
    "results:residence-flow-intro:1": "The memo uses the flow-range residence-time trend to define when smaller particles are a deliberate upgrade. The full report uses the same trend to analyze residence behavior across the independent variable.",
    "results:residence-flow-figure:1": "Both strong examples use residence-time trends across flow rate. The full report emphasizes interpretation across the variable; the memo uses the trend to define the operating choice.",
    "results:tracer-figure:1": "Both genres can include the same tracer evidence, but the caption and surrounding text serve different purposes: technical interpretation in the report, decision support in the memo.",
    "results:ergun:1": "The memo translates Ergun agreement and outside literature into confidence in the recommendation. The full report uses the model comparison to evaluate assumptions, deviations, and physical causes.",
    "results:limitations:1": "The memo states limitations only when they affect a purchase or scale-up decision. The full report includes a broader technical limitations discussion.",
    "results:recommendation-screen:1": "The memo turns the figures into a compact decision screen. The full report gives the reader more underlying analysis before asking for an engineering judgment.",
    "results:capital-planning:1": "The memo names implementation costs that matter to a manager, such as pump changes and pressure-rated hardware. The full report keeps cost implications secondary to technical interpretation.",
    "results:staged-path:1": "The memo gives a staged action path because the output is a decision. The full report is more cautious and closes with what the experiment supports technically.",
    "results:sd:1": "The memo uses standard deviation to reassure the manager that the recommendation is not replicate noise. The full report more explicitly compares variability to effect size.",
    "discussion:ergun:1": "The full report uses discussion space to connect Ergun theory to particle size, porosity, and shape. The memo turns the same idea into a practical selection warning.",
    "discussion:pressure-compare:1": "The full report carefully separates size, porosity, and shape effects. The memo compresses those distinctions into purchasing and operating implications.",
    "discussion:reynolds:1": "The full report uses Reynolds number to avoid overclaiming the flow regime. The memo uses Reynolds effects mainly as a warning about high-flow extrapolation.",
    "discussion:ergun:2": "The full report explains why model agreement differs by bed type. The memo cites that difference only as much as needed to support the packing choice.",
    "discussion:epsilon-uncertainty:1": "The full report discusses void-fraction uncertainty because it affects the calculation trail. The memo omits that detail unless it affects the decision.",
    "discussion:sd:1": "The full report explains uncertainty as part of evidence quality. The memo should mention repeatability only when it changes confidence in the decision.",
    "discussion:literature:1": "The full report uses outside studies to position the result technically. The memo uses outside evidence to strengthen practical confidence in the recommendation.",
    "discussion:tradeoff:1": "The full report develops the hydraulic/contact tradeoff as an engineering interpretation. The memo turns that tradeoff into a particle-selection rule.",
    "discussion:nonideal-flow:1": "The full report distinguishes different nonideal tracer behaviors. The memo keeps that distinction only where it changes whether a packing is attractive.",
    "discussion:tracer-expected:1": "The full report compares measured and ideal residence time to analyze nonideal behavior. The memo uses the comparison to bound the recommendation.",
    "discussion:limits:1": "The full report lists limitations that affect technical validity. The memo states limitations when they affect scale-up, purchasing, or operating risk.",
    "conclusions:main:1": "The full report conclusion restates the technical finding. The memo conclusion turns the same evidence into a selected action.",
    "conclusions:recommendation:1": "The full report recommendation is evidence-based and bounded after the discussion. The memo recommendation is more direct and tied to pump selection, cost, and operating risk.",
    "conclusions:limits:1": "This is a full-report-style limitation: it protects the technical claim by stating where the model should not be extrapolated. A memo may include the same caution only if it affects the immediate decision.",
    "appendix:void:1": "The full report appendix supports reproducibility by showing calculation setup. The memo appendix keeps calculations available without making them central to the decision.",
    "appendix:velocity:1": "Appendix calculations help readers audit the hydraulic analysis. They matter more in the full report than in the memo body.",
    "appendix:ergun:1": "The appendix shows the model calculation trail. The memo relies on the result unless a reader needs to inspect the calculation.",
    "appendix:expected-rt:1": "The appendix documents the ideal residence-time calculation used by both strong examples. The memo uses the result mainly as decision support.",
    "appendix:tracer:1": "The appendix documents how tracer mean residence time was calculated. The memo uses that calculation to support the contact-time tradeoff.",
    "technical-motivation": "The full report expands motivation into a technical problem. The memo uses motivation to explain why the reader should act.",
    "ergun-theory": "Full reports should show enough theory for technical evaluation. Memos should keep theory brief and translate it into operating implications.",
    "reynolds-interpretation": "The full report can develop the dimensionless interpretation. The memo should keep Re_p discussion tied to risk, extrapolation, or the recommendation.",
    "method-critical-condition": "The full report emphasizes reproducibility. The memo emphasizes only the method details needed to trust the recommendation.",
    "pressure-result": "The full report interprets pressure drop as data plus theory. The memo treats it as a decision-critical constraint.",
    "tracer-result": "The full report treats tracer behavior as a technical response. The memo uses it as a concise check on contact/residence performance.",
    "sd-interpretation": "The full report discusses variability as evidence quality. The memo mentions variability when it affects confidence in the action.",
    "recommendation": "The memo moves quickly toward action. The full report makes the recommendation after building the analytical case.",
    "missing-match-demo": "This kind of limitation or missing-evidence note belongs naturally in the full technical report. In a memo, include it only when it changes the recommended action."
  };

  const p = (parts) => ({ type: "richp", parts });
  const sub = (text) => ({ type: "subheading", text });
  const s = (text, map, cid, rubric, cites = []) => ({ text, map, cid, rubric, cites });
  const t = (text, cites = []) => ({ text, cites });
  const table = (caption, headers, rows) => ({ type: "table", caption, headers, rows });
  const eq = (label, html, number = "") => ({ type: "equation", label, html, number });
  const apparatus = (quality = "strong") => ({ type: "apparatus", quality });
  const xy = (caption, xLabel, yLabel, series, opts = {}) => ({ type: "xyChart", caption, xLabel, yLabel, series, ...opts });
  const xyPanels = (caption, panels, opts = {}) => ({ type: "xyPanelChart", caption, panels, ...opts });
  const conductivityCharts = (caption) => ({
    type: "conductivityBedCharts",
    caption,
    charts: reconstructedConductivityCharts,
    flows: conductivityFlows.map((flow) => ({ flow, color: conductivityFlowColors[flow] }))
  });
  const refs = (quality, items = null) => ({ type: "references", quality, items: items || (quality === "strong" ? references : quality === "ok" ? references.slice(0, 4) : ["Wikipedia page about packed beds.", "A web video about filtration columns."]) });

  const commonSections = {
    refsStrong: { id: "refs", heading: "References", blocks: [refs("strong")] },
    refsStrongMemo: { id: "refs", heading: "References", blocks: [refs("strong", memoReferences)] },
    refsOk: { id: "refs", heading: "References", blocks: [refs("ok")] },
    refsPoor: { id: "refs", heading: "References", blocks: [refs("poor")] },
    notation: { id: "notation", heading: "Notation", blocks: [table("Notation used in the synthetic reports.", ["Symbol", "Meaning", "Units"], [["A꜀", "Column cross-sectional area", "m²"], ["D꜀", "Column inside diameter", "m"], ["dₚ", "Particle diameter", "m"], ["L", "Packed-bed length", "m"], ["Q", "Volumetric flow rate", "m³/s"], ["Reₚ", "Particle Reynolds number", "dimensionless"], ["uₛ", "Superficial velocity", "m/s"], ["ΔP", "Pressure drop across bed", "Pa or kPa"], ["ε", "Bed void fraction", "dimensionless"], ["uε", "Uncertainty in void fraction", "dimensionless"], ["μ", "Dynamic viscosity", "Pa s"], ["ρ", "Fluid density", "kg/m³"], ["ρₚ", "Particle density", "g/cm³"], ["tₘ", "Measured mean tracer residence time", "s"], ["tₑₓₚ", "Ideal pore-volume residence time", "s"]])] }
  };

  const rawDataSection = (quality) => ({
    id: "appendix-a",
    heading: "Appendix A: Raw Data",
    blocks: quality === "poor"
      ? [
        p([t("Table A1 shows the pressure readings from the runs we used to check the differences between the beds.")]),
        table("Table A1: Partial pressure-drop data.", ["Bed", "Flow (L/min)", "Trial pressure drops (kPa)"], [["Small glass beads", "1.0", "9.1, 9.9, 9.5"], ["Large glass beads", "1.0", "2.5, 2.9, 2.7"], ["Irregular ceramic packing", "1.0", "13.1, 14.9, 13.8"], ["Irregular ceramic packing", "2.5", "75.2, 82.4, 78.9"]])
      ]
      : [
        table("Table A1: Raw bed-property measurements.", ["Bed", "dₚ (mm)", "ρₚ (g/cm³)", "Packed mass (g)", "Column ID (mm)", "Bed length (mm)", "Density source"], rawBedRows),
        table("Table A2: Raw triplicate pressure-drop measurements.", ["Bed", "Q (L/min)", "Trial 1 ΔP (kPa)", "Trial 2 ΔP (kPa)", "Trial 3 ΔP (kPa)"], rawPressureRows),
        table("Table A3: Representative raw outlet-conductivity data at 1.0 L/min, Trial 1.", ["Time (s)", "Small beads conductivity (mS/cm)", "Large beads conductivity (mS/cm)", "Irregular packing conductivity (mS/cm)"], rawTracerRows)
      ]
  });

  const sampleCalcSection = (quality, includeNotation = false) => {
    const notationBlock = includeNotation ? [commonSections.notation.blocks[0]] : [];
    const blocks = quality === "strong"
      ? [
        ...notationBlock,
        p([s("For the small glass-bead bed at 1.0 L/min, the measured pressure drops were 9.1, 9.9, and 9.5 kPa.", "sd-interpretation", "appendix:sd:1", "Sample calculation shows how the reported mean and SD were obtained."), t(" The mean and sample standard deviation were calculated from the three independent trials.")]),
        eq("Mean pressure drop", "<span class=\"overbar\">&Delta;<i>P</i></span> = <span class=\"frac\"><span>9.1 + 9.9 + 9.5</span><span>3</span></span> = 9.5 kPa"),
        eq("Sample standard deviation", "<i>s</i> = \\sqrt{<span class=\"frac\"><span>&Sigma;(&Delta;<i>P</i><sub>i</sub> - <i>\\bar{&Delta;P}</i>)<sup>2</sup></span><span><i>n</i> - 1</span></span>} = 0.4 kPa"),
        p([s("Void fraction was measured from the packed-bed bulk volume and the solid particle volume, not inferred from particle diameter alone.", "ergun-theory", "appendix:void:1", "Void fraction calculation is explicit and experimentally based.")]),
        eq("Void fraction", "&epsilon; = 1 - <span class=\"frac\"><span><i>V</i><sub>s</sub></span><span><i>V</i><sub>bed</sub></span></span> = 1 - <span class=\"frac\"><span><i>m</i><sub>p</sub>/&rho;<sub>p</sub></span><span><i>A</i><sub>c</sub><i>L</i></span></span> = 1 - <span class=\"frac\"><span>228.3 g / (2.50 g cm<sup>-3</sup>)</span><span>(0.000491 m<sup>2</sup>)(0.300 m)(10<sup>6</sup> cm<sup>3</sup> m<sup>-3</sup>)</span></span> = 0.38"),
        p([s("The flow rate was converted to superficial velocity using the 2.5 cm column inside diameter.", "reynolds-interpretation", "appendix:velocity:1", "Velocity calculation is traceable.")]),
        eq("Superficial velocity", "<i>u</i><sub>s</sub> = <span class=\"frac\"><span><i>Q</i></span><span><i>A</i><sub>c</sub></span></span> = <span class=\"frac\"><span>1.0 &times; 10<sup>-3</sup> m<sup>3</sup> min<sup>-1</sup> / 60</span><span>&pi;(0.025 m)<sup>2</sup>/4</span></span> = 0.0340 m s<sup>-1</sup>"),
        eq("Particle Reynolds number", "<i>Re</i><sub>p</sub> = <span class=\"frac\"><span>&rho;<i>u</i><sub>s</sub><i>d</i><sub>p</sub></span><span>&mu;</span></span> = <span class=\"frac\"><span>(997)(0.0340)(0.0015)</span><span>0.00089</span></span> = 57"),
        p([s("The Ergun prediction used the measured bed porosity and particle diameter for the same condition.", "ergun-theory", "appendix:ergun:1", "Sample calculation includes the governing equation and substitutions.")]),
        eq("Ergun equation", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>150(1 - &epsilon;)<sup>2</sup>&mu;<i>u</i><sub>s</sub></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub><sup>2</sup></span></span> + <span class=\"frac\"><span>1.75(1 - &epsilon;)&rho;<i>u</i><sub>s</sub><sup>2</sup></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub></span></span>"),
        eq("Ergun result", "&Delta;<i>P</i> = (29.3 kPa m<sup>-1</sup>)(0.30 m) = 8.8 kPa"),
        p([s("The two Ergun terms were also separated to interpret the flow-regime trend without claiming a complete laminar-to-turbulent transition.", "reynolds-interpretation", "appendix:ergun-terms:1", "Sample calculation connects Reₚ to viscous and inertial contributions.")]),
        eq("Small beads at 0.5 L/min", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span><sub>viscous</sub> = 6.3 kPa m<sup>-1</sup>, &nbsp; <span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span><sub>inertial</sub> = 4.6 kPa m<sup>-1</sup>; &nbsp; &Delta;<i>P</i> = (10.9 kPa m<sup>-1</sup>)(0.30 m) = 3.3 kPa"),
        eq("Low-flow term fractions", "Viscous contribution = <span class=\"frac\"><span>6.3</span><span>10.9</span></span>(100%) = 58%, &nbsp; inertial contribution = <span class=\"frac\"><span>4.6</span><span>10.9</span></span>(100%) = 42%"),
        eq("Small beads at 2.5 L/min", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span><sub>viscous</sub> = 31.4 kPa m<sup>-1</sup>, &nbsp; <span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span><sub>inertial</sub> = 98.6 kPa m<sup>-1</sup>; &nbsp; &Delta;<i>P</i> = (130.0 kPa m<sup>-1</sup>)(0.30 m) = 39.0 kPa"),
        eq("High-flow term fractions", "Viscous contribution = <span class=\"frac\"><span>31.4</span><span>130.0</span></span>(100%) = 24%, &nbsp; inertial contribution = <span class=\"frac\"><span>98.6</span><span>130.0</span></span>(100%) = 76%"),
        p([s("The mean tracer residence time was calculated as a weighted-average time from the normalized outlet-conductivity response.", "tracer-result", "appendix:tracer:1", "Tracer calculation stays useful without advanced transport modeling.")]),
        eq("Mean tracer residence time", "<i>t</i><sub>m</sub> = <span class=\"frac\"><span>&Sigma;<i>t</i><sub>i</sub><i>C</i><sub>i</sub>&Delta;<i>t</i></span><span>&Sigma;<i>C</i><sub>i</sub>&Delta;<i>t</i></span></span> = 9.0 s for the small-bead bed at 1.0 L/min")
      ]
      : quality === "ok"
        ? [
          ...notationBlock,
          p([s("The report uses the Ergun equation and Reₚ, but it does not show enough intermediate substitutions to make checking easy.", "ergun-theory", "appendix:ergun:1", "Formula is present but calculation trail is thin."), t(" Void fraction is listed but the uncertainty and measurement trail are not handled carefully.")]),
          eq("Superficial velocity", "<i>u</i><sub>s</sub> = <span class=\"frac\"><span><i>Q</i></span><span><i>A</i><sub>c</sub></span></span> = 0.0340 m s<sup>-1</sup>"),
          eq("Ergun pressure drop", "&Delta;<i>P</i> = 8.8 kPa")
        ]
        : [
          p([t("We used flow and particle size to estimate Reynolds number for the comparison.")]),
          eq("Reynolds number", "<i>Re</i><sub>p</sub> = flow &times; particle size")
        ];
    return { id: "appendix-b", heading: "Appendix B: Sample Calculations", blocks };
  };

  const strongFrontMatter = {
    id: "front-matter",
    heading: "Front Matter",
    navLabel: "Front Matter",
    blocks: [
      table("List of Figures.", ["Figure", "Title"], [
        ["Figure 1", "Labelled schematic of the horizontal packed-bed apparatus"],
        ["Figure 2", "Hydraulic response of the three packed beds"],
        ["Figure 3", "Ergun model-agreement plot"],
        ["Figure 4", "Normalized outlet tracer response at 1.0 L/min"],
        ["Figure 5", "Measured and expected residence time versus flow rate"],
        ["Appendix Figure A1", "Outlet-conductivity responses by bed"]
      ]),
      table("List of Tables.", ["Table", "Title"], [
        ["Table 1", "Bed properties used in Ergun and Reynolds-number calculations"],
        ["Appendix Table A1", "Raw bed-property measurements and uncertainty sources"],
        ["Appendix Table A2", "Raw triplicate pressure-drop measurements"],
        ["Appendix Table A3", "Measurement uncertainties used for void-fraction propagation"],
        ["Appendix Table B1", "Analyzed hydraulic data"],
        ["Appendix Table B2", "Analyzed hydraulic data"],
        ["Appendix Table B3", "Analyzed tracer residence-time data"]
      ]),
      commonSections.notation.blocks[0]
    ]
  };

  const strongAppendixA = {
    id: "appendix-a",
    heading: "Appendix A: Raw Data",
    blocks: [
      p([t("Appendix A contains only measured or source-input values. Calculated quantities such as mean, standard deviation, void fraction, Reynolds number, Ergun pressure drop, and expected residence time are reported in Appendix B.")]),
      table("Table A1: Raw bed-property measurements and uncertainty sources.", ["Bed", "dₚ (mm)", "ρₚ (g/cm³)", "Packed mass (g)", "Column ID (mm)", "Bed length (mm)", "Density source"], rawBedRows),
      table("Table A2: Raw triplicate pressure-drop measurements.", ["Bed", "Q (L/min)", "Trial 1 ΔP (kPa)", "Trial 2 ΔP (kPa)", "Trial 3 ΔP (kPa)"], rawPressureRows),
      p([t("Appendix Figure A1 presents the outlet-conductivity response pattern graphically instead of as a table. Grouping the responses by bed makes the flow-rate compression and trial-to-trial repeatability easier to inspect while keeping the appendix compact.")]),
      conductivityCharts("Appendix Figure A1: Outlet-conductivity responses grouped by bed. Each chart overlays all five flow rates and three trials; conductivity data points were collected approximately every 0.5 s during each tracer test."),
      table("Table A3: Measurement uncertainties used for void-fraction propagation.", ["Measured quantity", "Symbol", "Uncertainty", "Source"], measurementUncertainties)
    ]
  };

  const strongAppendixB = {
    id: "appendix-b",
    heading: "Appendix B: Analyzed Data",
    blocks: [
      table("Table B1: Void fraction with propagated measurement uncertainty.", ["Bed", "ε", "uε"], epsilonRows),
      table("Table B2: Analyzed hydraulic data.", ["Bed", "Q (L/min)", "Mean ΔP (kPa)", "Sample SD ΔP (kPa)", "uₛ (m/s)", "Reₚ", "Ergun ΔP (kPa)"], summaryRows),
      table("Table B3: Analyzed tracer residence-time data.", ["Bed", "Q (L/min)", "Measured tₘ (s)", "Sample SD tₘ (s)", "tₑₓₚ (s)", "Measured vs expected difference (%)"], residenceAnalysisRows)
    ]
  };

  const strongAppendixC = {
    id: "appendix-c",
    heading: "Appendix C: Sample Calculations",
    blocks: [
      p([s("Void fraction was calculated from measured particle mass, particle density, column cross-sectional area, and packed-bed length.", "ergun-theory", "appendix:void:1", "Void fraction calculation is explicit and experimentally based.")]),
      eq("Void fraction", "&epsilon; = 1 - <span class=\"frac\"><span><i>m</i><sub>p</sub>/&rho;<sub>p</sub></span><span><i>A</i><sub>c</sub><i>L</i></span></span> = 1 - <span class=\"frac\"><span>228.3 g / (2.50 g cm<sup>-3</sup>)</span><span>(0.000491 m<sup>2</sup>)(0.300 m)(10<sup>6</sup> cm<sup>3</sup> m<sup>-3</sup>)</span></span> = 0.380"),
      eq("Void-fraction uncertainty", "<i>u</i><sub>&epsilon;</sub> = \\sqrt{<span class=\"frac\"><span>&part;&epsilon;</span><span>&part;<i>m</i><sub>p</sub></span></span><sup>2</sup><i>u</i><sub>m</sub><sup>2</sup> + <span class=\"frac\"><span>&part;&epsilon;</span><span>&part;&rho;<sub>p</sub></span></span><sup>2</sup><i>u</i><sub>&rho;p</sub><sup>2</sup> + <span class=\"frac\"><span>&part;&epsilon;</span><span>&part;<i>D</i><sub>c</sub></span></span><sup>2</sup><i>u</i><sub>D</sub><sup>2</sup> + <span class=\"frac\"><span>&part;&epsilon;</span><span>&part;<i>L</i></span></span><sup>2</sup><i>u</i><sub>L</sub><sup>2</sup>} = 0.007"),
      p([s("For the small glass-bead bed at 1.0 L/min, the flow rate was converted to superficial velocity using the 2.5 cm column inside diameter.", "reynolds-interpretation", "appendix:velocity:1", "Velocity calculation is traceable.")]),
      eq("Superficial velocity", "<i>u</i><sub>s</sub> = <span class=\"frac\"><span><i>Q</i></span><span><i>A</i><sub>c</sub></span></span> = <span class=\"frac\"><span>1.0 &times; 10<sup>-3</sup> m<sup>3</sup> min<sup>-1</sup> / 60</span><span>&pi;(0.025 m)<sup>2</sup>/4</span></span> = 0.0340 m s<sup>-1</sup>"),
      eq("Particle Reynolds number", "<i>Re</i><sub>p</sub> = <span class=\"frac\"><span>&rho;<i>u</i><sub>s</sub><i>d</i><sub>p</sub></span><span>&mu;</span></span> = <span class=\"frac\"><span>(997)(0.0340)(0.0015)</span><span>0.00089</span></span> = 57"),
      p([s("The Ergun prediction used the measured bed porosity and particle diameter for the same condition.", "ergun-theory", "appendix:ergun:1", "Sample calculation includes the governing equation and substitutions.")]),
      eq("Ergun equation", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>150(1 - &epsilon;)<sup>2</sup>&mu;<i>u</i><sub>s</sub></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub><sup>2</sup></span></span> + <span class=\"frac\"><span>1.75(1 - &epsilon;)&rho;<i>u</i><sub>s</sub><sup>2</sup></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub></span></span>"),
      eq("Ergun result", "&Delta;<i>P</i> = (29.3 kPa m<sup>-1</sup>)(0.30 m) = 8.8 kPa"),
      eq("Percent deviation from Ergun prediction", "% deviation = <span class=\"frac\"><span>&Delta;<i>P</i><sub>measured</sub> - &Delta;<i>P</i><sub>Ergun</sub></span><span>&Delta;<i>P</i><sub>Ergun</sub></span></span>(100%)"),
      eq("Relative standard deviation", "Relative <i>s</i> = <span class=\"frac\"><span><i>s</i></span><span><span class=\"overbar\"><i>x</i></span></span></span>(100%)"),
      p([s("The ideal expected residence time was calculated as liquid pore volume divided by volumetric flow rate.", "tracer-result", "appendix:expected-rt:1", "Expected residence time is a simple physical baseline.")]),
      eq("Expected pore-volume residence time", "<i>t</i><sub>expected</sub> = <span class=\"frac\"><span>&epsilon;<i>A</i><sub>c</sub><i>L</i></span><span><i>Q</i></span></span> = <span class=\"frac\"><span>(0.380)(0.000491 m<sup>2</sup>)(0.300 m)</span><span>1.0 &times; 10<sup>-3</sup> m<sup>3</sup> min<sup>-1</sup>/60</span></span> = 3.4 s"),
      p([s("The measured tracer mean residence time was calculated as a weighted-average time from the outlet-conductivity response.", "tracer-result", "appendix:tracer:1", "Tracer calculation stays useful without advanced transport modeling.")]),
      eq("Measured mean tracer residence time", "<i>t</i><sub>m</sub> = <span class=\"frac\"><span>&Sigma;<i>t</i><sub>i</sub><i>C</i><sub>i</sub>&Delta;<i>t</i></span><span>&Sigma;<i>C</i><sub>i</sub>&Delta;<i>t</i></span></span> = 9.0 s for the small-bead bed at 1.0 L/min")
    ]
  };
  const strongAppendices = [strongAppendixA, strongAppendixB, strongAppendixC];

  const strongFull = {
    title: "Hydraulic Resistance and Tracer Residence Behavior in Packed Beds",
    subtitle: "Synthetic Strong Example | Team Full Technical Report",
    scoreNote: "Model-level full technical report: strong theory, traceable calculations, integrated figures, and bounded conclusions, with a few realistic local refinements still possible.",
    sections: [
      { id: "abstract", heading: "Abstract", blocks: [p([s("Packed beds are widely used for filtration, adsorption, and catalytic contacting, but improved contact often increases pressure drop and pump demand.", "technical-motivation", "front:motivation:1", "Abstract begins with background and motivation."), t(" "), s("This study quantified how particle size, particle shape, and water flow rate affected hydraulic resistance and tracer residence behavior in a bench-scale packed-bed column.", "purpose-statement", "front:purpose:1", "Clear variables, response, apparatus, and fluid."), t(" "), s("The material scope was limited to three water-saturated bench-scale packings: 1.5 mm spherical glass beads, 3.0 mm spherical glass beads, and nominal 2.0 mm irregular ceramic particles, each tested at 0.5-2.5 L/min with triplicate pressure-drop measurements and pulse-tracer conductivity responses.", "method-critical-condition", "front:method:1", "The abstract gives enough method context."), t(" "), s("At 2.5 L/min, the mean pressure drop was 51.6 ± 1.5 kPa for small beads, 13.3 ± 0.5 kPa for large beads, and 78.8 ± 3.6 kPa for irregular packing.", "pressure-result", "front:pressure:1", "Quantitative result compares the key factor directly and includes uncertainty."), t(" "), s("The large glass-bead measurements stayed within about 5% of the Ergun prediction at the highest flow rate, while small beads and irregular packing were about 32% and 92% above prediction, respectively, because particle-size effects, angularity, local constrictions, and wall effects increased hydraulic resistance.", "ergun-theory", "front:ergun:1", "Theory appears in the abstract only as much as needed.", [1, 2, 3]), t(" "), s("At 1.0 L/min, tracer-derived mean residence time was 9.0 ± 0.3 s for small beads, 5.8 ± 0.2 s for large beads, and 4.6 ± 0.5 s for irregular packing; the irregular bed also showed earlier breakthrough and tailing.", "tracer-result", "front:tracer:1", "Tracer evidence is quantitatively represented in the abstract."), t(" "), s("The large glass-bead bed is recommended when pressure-drop limit is the controlling constraint, while the small glass-bead bed provides longer tracer residence time at a higher pump-head cost.", "recommendation", "front:recommendation:1", "Recommendation is bounded by tradeoff.")])] },
      { id: "keywords", heading: "Keywords", blocks: [{ type: "tagline", text: "packed bed, Ergun equation, particle Reynolds number, pressure drop, tracer residence time" }] },
      strongFrontMatter,
      { id: "intro", heading: "Introduction", blocks: [
        p([s("Packed beds are common in chemical engineering because many processes require a fluid to move through a stationary solid phase.", "technical-motivation", "intro:background:1", "Background moves from broad applications to this system."), t(" Industrial examples include filtration, adsorption, ion exchange, catalytic contacting, and packed heat-transfer services.", [2, 4, 5]), t(" These units are useful because fluid-solid contact controls how effectively the bed can filter particles, transfer heat, adsorb solutes, or support catalytic reaction. The same particle network that improves contact can also make the bed harder to pump through, so pressure drop matters because it sets pump-head demand, energy use, operating margin, and the risk of exceeding equipment limits.")]),
        p([s("The central engineering tradeoff is that tighter or less uniform packing can increase residence/contact behavior but also increase the pump head required to move water through the bed.", "technical-motivation", "intro:motivation:1", "Motivation identifies the design tradeoff.", [2, 4, 5]), t(" This experiment matters because a packing that looks attractive for contact time can become impractical if its hydraulic resistance is too high, while a low-pressure-drop packing may fail if it allows early breakthrough or poor use of bed volume.")]),
        p([s("The Ergun equation, developed by Sabri Ergun in 1952, was used as the primary theoretical model because it combines the low-velocity viscous contribution and the higher-velocity inertial contribution to pressure drop in packed beds.", "ergun-theory", "intro:ergun:1", "Relevant theory is introduced before the data.", [1, 2, 4, 6]), t(" It is most reliable as an engineering correlation for reasonably uniform beds with well-characterized particle diameter and void fraction; deviations are expected when particles are nonspherical, wall effects are important, or the effective flow path differs from the nominal packed geometry.", [1, 3, 6, 7])]),
        eq("Superficial velocity", "<i>u</i><sub>s</sub> = <span class=\"frac\"><span><i>Q</i></span><span><i>A</i><sub>c</sub></span></span>", "(1)"),
        p([s("The tested particle Reynolds numbers were approximately 29-285, so the data should be described as intermediate or transitional packed-bed flow rather than a complete laminar-to-turbulent transition.", "reynolds-interpretation", "intro:reynolds-regime:1", "Strong report avoids overclaiming flow regime."), t(" Reₚ was calculated from superficial velocity, particle diameter, and fluid properties to compare the different beds on a dimensionless basis rather than by flow rate alone.")]),
        eq("Particle Reynolds number", "<i>Re</i><sub>p</sub> = <span class=\"frac\"><span>&rho;<i>u</i><sub>s</sub><i>d</i><sub>p</sub></span><span>&mu;</span></span>", "(2)"),
        p([t("The Ergun equation then predicts pressure drop per bed length from the same measured quantities. The first term represents viscous losses and varies linearly with superficial velocity, while the second term represents inertial losses and varies with the square of superficial velocity. Void fraction was measured from particle mass and packed-bed volume rather than inferred from particle size alone, because porosity enters both Ergun terms as ε cubed and strongly affects the predicted pressure drop.")]),
        eq("Ergun equation", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>150(1 - &epsilon;)<sup>2</sup>&mu;<i>u</i><sub>s</sub></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub><sup>2</sup></span></span> + <span class=\"frac\"><span>1.75(1 - &epsilon;)&rho;<i>u</i><sub>s</sub><sup>2</sup></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub></span></span>", "(3)"),
        p([t("Equations (1)-(3) support the hydraulic analysis by connecting the controlled flow rate to measured pressure drop, particle-size effects, and the Ergun model-agreement plot. Tracer studies were included because pressure drop alone does not show whether liquid uses the bed volume uniformly. A conservative tracer pulse gives a residence-time distribution signal: later, broader responses can indicate longer distributed contact, while early breakthrough with tailing can indicate channeling, stagnant regions, or maldistribution.", [2, 5, 8])]),
        eq("Expected pore-volume residence time", "<i>t</i><sub>expected</sub> = <span class=\"frac\"><span>&epsilon;<i>A</i><sub>c</sub><i>L</i></span><span><i>Q</i></span></span> = <span class=\"frac\"><span>&epsilon;<i>L</i></span><span><i>u</i><sub>s</sub></span></span>", "(4)"),
        p([t("The measured tracer mean residence time was then calculated as the weighted-average time of the baseline-corrected, normalized outlet conductivity response. Each time point was weighted by its normalized conductivity signal, so time points with more tracer at the outlet contributed more strongly to the mean. Comparing Equations (4) and (5) shows whether the tracer response follows the ideal pore-volume trend or is shifted by nonuniform flow paths, injection width, detector placement, or other bench-scale holdup not included in the ideal estimate.", [5, 8])]),
        eq("Weighted-average tracer residence time", "<i>t</i><sub>m</sub> = <span class=\"frac\"><span>&Sigma;<i>t</i><sub>i</sub><i>C</i><sub>i</sub>&Delta;<i>t</i></span><span>&Sigma;<i>C</i><sub>i</sub>&Delta;<i>t</i></span></span>", "(5)"),
        p([s("The objective was to determine how flow rate and particle bed type affect pressure drop and simple tracer residence behavior for three synthetic packed beds.", "purpose-statement", "intro:purpose:1", "Scope is specific and includes both outcomes."), t(" The experiment compared small glass beads, large glass beads, and irregular ceramic packing at 0.5-2.5 L/min, then evaluated measured pressure drop, Ergun-predicted pressure drop, particle Reynolds number, and tracer-derived residence behavior. "), s("The tracer analysis was intentionally limited to normalized outlet conductivity, weighted-average mean residence time, and qualitative curve shape; the study does not attempt a reactor-model or axial-dispersion analysis.", "tracer-result", "intro:tracer:1", "Tracer scope is explicit and bounded."), t(" This interpretation assumes that NaCl behaved as a conservative aqueous tracer over the short experiment, that conductivity was proportional to tracer concentration after baseline correction, and that the same injection volume and probe location were used for each bed.")])
      ] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [
        p([s("A 2.5 cm inside-diameter transparent acrylic column was packed horizontally to a 30 cm bed length with one of three beds selected to isolate particle-size and particle-shape effects.", "method-critical-condition", "methods:bed:1", "Independent variables and bed-selection rationale are explicit."), t(" The 1.5 mm and 3.0 mm soda-lime glass beads were purchased from Mesa Scientific Supply so that two nearly spherical packings could be compared while changing particle diameter. The irregular aluminosilicate ceramic packing from Sonoran Process Media was included to test how nonspherical particle shape and less uniform packing change pressure drop and tracer response. Particle densities came from the Mesa Scientific Supply certificate of analysis and the Sonoran Process Media product data sheet, and bed void fractions were measured from packed mass, particle density, column area, and bed height before hydraulic testing.")]),
        apparatus("strong"),
        p([s("Deionized water at room temperature was pumped from a feed reservoir through the packed column using a variable-speed positive-displacement pump, and flow rate was set with a rotameter before each run.", "method-critical-condition", "methods:flow:1", "Flow-rate choice, hardware, and replicate logic are justified."), t(" The 0.5, 1.0, 1.5, 2.0, and 2.5 L/min settings were chosen because they spanned low-to-high bench-scale operation while remaining within the pump and differential-pressure gauge limits. These flow rates were also wide enough to produce measurable pressure-drop differences among the three beds and to show the increasing inertial contribution in the Ergun calculation.")]),
        p([t("Differential pressure was measured between upstream and downstream pressure taps with a digital differential-pressure gauge after the rotameter reading and gauge signal were steady for at least 20 s. Each bed-flow condition was measured in triplicate without changing the nominal bed height, and the triplicates were used to calculate the mean pressure drop and sample standard deviation plotted in the results.")]),
        p([s("Tracer tests used a 2 mL pulse of 1.0 M NaCl dissolved in deionized water injected through the inlet port after the target flow rate stabilized.", "tracer-result", "methods:tracer:1", "Tracer measurement is tied to the reported analyzed quantity."), t(" Outlet conductivity was measured with an inline conductivity probe connected to a laptop data-acquisition interface, and conductivity data points were collected approximately every 0.5 s. Each tracer run continued until the outlet conductivity had passed its peak and returned close to the pre-injection baseline, so the recorded response captured both breakthrough and tailing before the run was stopped. The conductivity response was baseline-corrected and normalized by the maximum signal so curve timing and shape could be compared across beds. Mean residence time was calculated from the normalized conductivity response using the weighted-average time formula shown in Appendix C.")]),
        p([s("Safety controls included securing the column and support clamps before pressurization, checking tubing and pressure-tap fittings before each run, watching continuously for leaks, keeping pump and conductivity-probe electrical connections dry, collecting discharge in a waste beaker, wiping spills promptly to reduce slip and trip hazards, and depressurizing the line before changing particles.", "safety-control", "methods:safety:1", "Safety names hazard-control pairs.")])
      ] },
      { id: "results", heading: "Results", blocks: [
        p([s("The results first define the bed properties used for all model comparisons, then compare hydraulic behavior, model agreement, and tracer response.", "pressure-result", "results:overview:1", "Results section starts with orienting text before tabular data."), t(" This order keeps the particle-size, void-fraction, and shape differences visible before the pressure-drop and residence-time figures are interpreted.")]),
        table("Table 1: Bed properties used in Ergun and Reynolds-number calculations.", ["Bed", "dₚ (mm)", "Void fraction, ε ± uε", "Particle description"], bedProps.map((r) => {
          const eps = epsilonRows.find((erow) => erow[0] === r[0]);
          return [r[0], r[1], `${eps[1]} ± ${eps[2]}`, r[3]];
        })),
        p([s("Table 1 provides the bed properties needed to interpret the hydraulic and tracer results before the figures are compared.", "pressure-result", "results:bed-properties:1", "Results text links the table to the figures."), t(" The two glass beds isolate particle diameter because they use the same spherical material but different bead sizes; reducing diameter increases the surface area and constriction frequency per bed length and usually lowers void-space uniformity. The irregular ceramic bed separates shape effects from simple diameter effects: angular particles pack with a lower measured void fraction, create less uniform pore throats, and make the effective flow path harder to represent with one nominal particle diameter. Figure 2 then shows the main hydraulic result in two complementary ways: pressure drop versus the operator-controlled flow rate and pressure drop versus particle Reynolds number.")]),
        p([s("The first panel of Figure 2 emphasizes the practical pump-head consequence of increasing flow rate, while the second panel shows how the same data scale with the dimensionless flow condition.", "pressure-result", "results:pressure-intro:1", "Figure is introduced before it appears."), t(" The pressure-drop curves bent upward rather than increasing by a constant amount for each 0.5 L/min flow increment; for example, irregular-packing pressure drop rose by 8.8 kPa from 0.5 to 1.0 L/min but by 29.2 kPa from 2.0 to 2.5 L/min. At 2.5 L/min, the irregular packing required 78.8 ± 3.6 kPa, the small beads required 51.6 ± 1.5 kPa, and the large beads required only 13.3 ± 0.5 kPa, so the irregular bed required 5.9 times the large-bead pressure drop and the small beads required 3.9 times the large-bead pressure drop. At 0.5 L/min those absolute gaps were only 4.3 and 2.7 kPa relative to large beads; by 2.5 L/min they grew to 65.5 and 38.3 kPa.")]),
        xyPanels("Figure 2: Hydraulic response of the three packed beds. (A) Measured pressure drop as a function of volumetric flow rate. (B) The same measured pressure drops plotted against particle Reynolds number. Markers show experimental means, and vertical error bars represent one sample standard deviation from triplicate pressure-drop measurements.", [
          { title: "A. Controlled variable", xLabel: "Flow rate, L/min", yLabel: "Pressure drop, kPa", series: pressureByFlowSeries, xMin: 0.4, xMax: 2.6, yMax: 90, xTicks: [0.5, 1.0, 1.5, 2.0, 2.5], yTicks: [0, 15, 30, 45, 60, 75, 90], showErrorBars: true },
          { title: "B. Dimensionless interpretation", xLabel: "Particle Reynolds number, Reₚ", yLabel: "Pressure drop, kPa", series: pressureByReSeries, xMin: 20, xMax: 300, yMax: 90, xTicks: [25, 75, 125, 175, 225, 275], yTicks: [0, 15, 30, 45, 60, 75, 90], showErrorBars: true }
        ], { map: "pressure-result", cid: "results:pressure-figure:1" }),
        p([s("Figure 3 uses the same pressure-drop data as Figure 2 but asks a different question: how closely the measurements agree with Ergun theory.", "ergun-theory", "results:ergun-parity-intro:1", "The figure is not just included; the text explains what question it answers and how it supports the claim."), t(" Points on the dashed 1:1 line indicate exact agreement; points above the dashed line indicate measured pressure drop greater than predicted. At 2.5 L/min, the large beads were only about 5% above the Ergun prediction, while small beads were about 32% high and irregular packing was about 92% high. This means Figure 2 identifies the practical hydraulic penalty, while Figure 3 shows that the penalty is not equally well predicted for every bed type.")]),
        xy("Figure 3: Ergun model-agreement plot comparing experimental mean pressure drop with Ergun-predicted pressure drop. The dashed diagonal line represents exact agreement. The x- and y-axes use the same range and tick spacing to make deviations from prediction visually comparable. Vertical error bars represent one sample standard deviation from triplicate pressure-drop measurements; Ergun predictions are calculated values and do not have error bars.", "Ergun-predicted pressure drop, kPa", "Experimental mean pressure drop, kPa", paritySeries, { map: "ergun-theory", cid: "results:ergun-parity-figure:1", xMin: 0, xMax: 90, yMax: 90, xTicks: [0, 15, 30, 45, 60, 75, 90], yTicks: [0, 15, 30, 45, 60, 75, 90], showErrorBars: true }),
        p([s("Figure 4 adds tracer evidence because a packing decision should consider both hydraulic cost and how uniformly water contacts the packed volume.", "tracer-result", "results:tracer-intro:1", "Tracer figure is separate from pressure-drop analysis."), t(" Pressure-drop data identify pump demand, but they do not reveal whether part of the liquid bypasses the bed or whether contact is distributed through many pore paths. At 1.0 L/min, the curve position and width show non-ideal residence behavior that is not visible in Figures 2 and 3. The peak time is the time of maximum outlet concentration, whereas tₘ is the weighted-average time of the entire tracer curve; therefore, right-side tailing can shift tₘ later than the peak. The small-bead bed peaked latest and had the broadest main response, consistent with smaller pore passages and greater tortuosity. The irregular packing peaked earliest and tailed longer, which is characteristic of maldistribution: some tracer moved through preferential fast paths while some tracer remained in slower or stagnant regions.")]),
        xy("Figure 4: Normalized outlet tracer response at 1.0 L/min. Conductivity signals were baseline-corrected and divided by the maximum signal for each run. Shaded uncertainty bands represent one sample standard deviation from triplicate normalized tracer responses at each plotted time point; colored dashed vertical lines mark the measured tₘ for each bed.", "Time after injection, s", "Normalized outlet signal, C/Cmax", tracerSeries, { map: "tracer-result", cid: "results:tracer-figure:1", xMin: 0, xMax: 14, yMax: 1.1, xTicks: [0, 2, 4, 6, 8, 10, 12, 14], yTicks: [0, 0.25, 0.5, 0.75, 1.0], showErrorBand: true, refLines: tracerMeanLines }),
        table("Table 2: Residence-time comparison at 1.0 L/min.", ["Bed", "Measured tₘ ± s (s)", "tₑₓₚ (s)", "Measured vs expected difference (%)"], residenceAnalysisRows.filter((r) => r[1] === "1.0").map((r) => [r[0], `${r[2]} ± ${r[3]}`, r[4], r[5]])),
        p([s("The weighted-average mean residence times at 1.0 L/min were 9.0 ± 0.3 s for the small glass beads, 5.8 ± 0.2 s for the large glass beads, and 4.6 ± 0.5 s for the irregular ceramic packing.", "tracer-result", "results:tracer-mean:1", "The analyzed value is interpreted in the text, so the reader can trace it from calculation to engineering meaning."), t(" The small-bead measured residence time was 55% higher than the large-bead value and 96% higher than the irregular-packing value. The corresponding ideal pore-volume residence times were 3.4 s, 3.6 s, and 3.0 s, respectively, so the tracer data show more separation than the ideal holdup calculation alone would predict.")]),
        p([s("Figure 5 extends the residence-time comparison across all five flow rates and links the single-flow tracer curves in Figure 4 back to the experimental independent variable.", "tracer-result", "results:residence-flow-intro:1", "Residence behavior is compared across the independent variable."), t(" Both measured tₘ and calculated tₑₓₚ decreased as flow rate increased because the same pore volume was displaced more rapidly at higher Q. Relative deviations from the ideal pore-volume estimate were nearly constant for each bed across the flow range: small beads were about 165-168% higher than ideal, large beads were about 60-62% higher, and irregular packing was about 50-60% higher. The measured small-bead curve stayed above the large-bead and irregular-packing curves at every flow rate, showing that the smaller, more tortuous packing increased contact time. The key result is a tradeoff: small beads produced the longest tracer residence time in Figure 5, but they also required much higher pressure drop in Figure 2.")]),
        xy("Figure 5: Measured and expected residence time versus flow rate. Solid lines show tracer-derived measured tₘ values, and dashed lines show calculated ideal pore-volume tₑₓₚ values using the same bed colors. Vertical error bars on measured tₘ represent one sample standard deviation from triplicate tracer-derived residence-time measurements; expected tₑₓₚ values are calculated and do not have error bars.", "Flow rate, L/min", "Residence time, s", residenceTimeSeries, { map: "tracer-result", cid: "results:residence-flow-figure:1", xMin: 0.4, xMax: 2.6, yMax: 20, xTicks: [0.5, 1.0, 1.5, 2.0, 2.5], yTicks: [0, 5, 10, 15, 20], showErrorBars: true })
      ] },
      { id: "discussion", heading: "Discussion", blocks: [
        sub("Pressure-Drop Trends and Ergun Theory"),
        p([s("The pressure-drop trends agree with Ergun-equation expectations: smaller particle diameter and lower void fraction increase resistance because fluid must pass through narrower, more tortuous passages.", "ergun-theory", "discussion:ergun:1", "Theory is tied directly to the plotted data.", [1, 2, 4]), t(" The large glass beads had the lowest pressure drop because their larger 3.0 mm diameter reduced the viscous loss term, 150(1 - ε)²μuₛ/(ε³dₚ²), and opened larger flow paths. The small glass beads had the same spherical material but half the diameter, so the viscous loss term increased strongly through its dₚ squared dependence. The irregular packing had an intermediate nominal diameter but the lowest measured void fraction, and its angular shape likely reduced effective sphericity; in packed-bed correlations, reducing sphericity from 1.0 to 0.8 would increase the laminar resistance factor by about 1/0.8², or 56%, before any wall or local-channeling effects are added.", [2, 6, 7])]),
        p([s("The bed-to-bed ranking is therefore best interpreted as a combined particle-size, porosity, and shape effect rather than as a particle-diameter result alone.", "pressure-result", "discussion:pressure-compare:1", "Discussion synthesizes the data rather than restating every result."), t(" The Results section shows that the absolute pressure-drop gaps widened strongly at high flow. Mechanistically, that widening is expected because the viscous term scales with uₛ while the inertial term scales with uₛ²; once velocity increases, constricted passages and nonspherical packing defects become more costly than they are at low flow.")]),
        p([s("Figure 2B should be interpreted as a dimensionless scaling view, not as evidence that the experiment fully crossed from laminar to turbulent packed-bed flow.", "reynolds-interpretation", "discussion:reynolds:1", "Reynolds-number interpretation is precise."), t(" The measured Reₚ range is intermediate, but the rising curvature with flow rate is consistent with a larger inertial contribution to pressure drop at higher Reₚ. The Appendix C term split shows this directly: for the small glass-bead bed, the inertial Ergun contribution increased from about 42% at 0.5 L/min to about 76% at 2.5 L/min. If the experiment were extended to a more strongly turbulent or inertial packed-bed regime, the uₛ² term would dominate even more, so pressure drop would become more sensitive to high-flow operation, particle shape, and local constrictions; the Ergun equation could still provide a screening estimate, but scale-up would need measured confirmation.")]),
        sub("Model Agreement, Uncertainty, and Literature Comparison"),
        p([t("Experimental studies show the same geometry-sensitive behavior: Patil et al. measured packed-bed velocity fields at particle Reynolds numbers of 200, 300, and 400, while Demir et al. found that square-bar packing geometry changed friction behavior over Reₚ = 100-200.", [9, 10]), t(" Those ranges overlap the high end of this experiment (Reₚ up to about 285), where the irregular ceramic bed showed the largest model breakdown at about 92% above the Ergun prediction.")]),
        p([s("The model-agreement plot strengthens the theory comparison by separating the measured pressure-drop trend from the model-agreement question.", "ergun-theory", "discussion:ergun:2", "Deviation mechanisms are named explicitly.", [1, 3, 6, 7]), t(" Large-bead points remained closest to the dashed 1:1 line, which is consistent with Ergun assumptions for nearly spherical particles and a more open bed. The small-bead and irregular-packing deviations grew at high flow; by 2.5 L/min the small-bead measurement was about 32% above prediction and the irregular-packing measurement was about 92% above prediction. Packed-bed references and pressure-drop correlation reviews report that Ergun-style predictions are less exact when particle sphericity, wall-to-particle diameter ratio, local voidage, or effective particle diameter are uncertain, which matches the direction of the irregular-packing deviation in this experiment.")]),
        p([s("The propagated void-fraction uncertainties were small in absolute terms but important conceptually because ε appears in both Ergun terms as ε cubed.", "sd-interpretation", "discussion:epsilon-uncertainty:1", "Uncertainty is connected to theory."), t(" The calculated values were 0.380 ± 0.007 for small beads, 0.410 ± 0.007 for large beads, and 0.339 ± 0.008 for irregular packing. These uncertainties do not explain the full irregular-packing deviation from the Ergun prediction, but they show why bed-property measurements must be documented rather than treated as exact constants.")]),
        p([s("The standard deviations were small compared with differences among beds, so the major conclusions are not driven by replicate scatter.", "sd-interpretation", "discussion:sd:1", "Uncertainty is compared with the effect size instead of being reported as decoration."), t(" At 2.5 L/min, the large-bead pressure drop was 13.3 ± 0.5 kPa, while the small-bead and irregular beds were 51.6 ± 1.5 kPa and 78.8 ± 3.6 kPa, respectively. The relative standard deviations at that flow rate were 3.8%, 2.9%, and 4.6%, which are far smaller than the bed-to-bed differences.")]),
        p([s("The literature comparison is qualitative rather than exact because Ergun behavior depends on particle sphericity, wall-to-particle diameter ratio, local porosity, and how porosity is measured.", "literature-comparison", "discussion:literature:1", "Strong discussion compares to literature without overstating agreement.", [1, 3, 5, 7]), t(" Literature examples of expected deviation include nonspherical particles, beds where wall regions have higher local voidage than the core, and packings where one nominal particle diameter does not represent the hydraulic diameter of the pore network. Measured void fraction improves the model input, but it does not remove shape and wall effects. The large-bead data are close enough to the dashed 1:1 line to support the measurement approach, while the larger deviations for small and irregular particles are consistent with literature cautions that nonspherical particles require effective diameter or shape corrections.")]),
        sub("Tracer Residence Behavior and Non-Ideal Flow"),
        p([s("The tracer results add a second engineering criterion: the bed with the lowest pressure drop is not automatically the best contactor.", "engineering-meaning", "discussion:tradeoff:1", "Discussion reaches a practical implication."), t(" The small-bead bed produced the longest measured residence time because smaller particles create narrower interstitial passages and more tortuous pore paths, which broadened the inert-tracer response. At 1.0 L/min, the small-bead tₘ was 9.0 s, compared with 5.8 s for large beads and 4.6 s for irregular packing. That residence-time gain came with a pressure-drop cost: at the same flow rate, small beads required 9.5 kPa compared with 2.7 kPa for large beads.")]),
        p([s("The residence data show two different kinds of non-ideal behavior, so the small-bead and irregular beds should not be interpreted the same way.", "tracer-result", "discussion:nonideal-flow:1", "Discussion distinguishes residence-time deviation from channeling.", [5, 8]), t(" The small-bead bed had the largest departure from the ideal pore-volume residence-time estimate, which is reasonable for a bed with smaller pore throats and more tortuous distributed flow paths. By contrast, the irregular packing showed the clearest channeling or maldistribution signature: although its nominal particle size was between the two glass beds, its tracer response peaked earliest and tailed longer. This combination suggests that some liquid moved quickly through preferential high-permeability channels while other tracer remained in slow or stagnant regions. The larger residence-time sample standard deviation (SD) for irregular packing, 0.5 s at 1.0 L/min compared with 0.2-0.3 s for the glass beds, is consistent with less repeatable local packing structure. Because the early peak represents first breakthrough rather than the average molecule path, it should not be used by itself to rank contact behavior.")]),
        p([s("Comparing measured residence time with tₑₓₚ shows that ideal pore-volume residence time captures the 1/Q trend but not the non-ideal flow pattern.", "tracer-result", "discussion:tracer-expected:1", "Discussion compares measured data to theory.", [5, 8]), t(" At 1.0 L/min, the measured-to-expected ratios were about 2.6 for small beads, 1.6 for large beads, and 1.5 for irregular packing. Across the full tested flow range, those ratios stayed roughly 2.65-2.68, 1.60-1.62, and 1.50-1.60, respectively, so flow rate mainly compressed the residence-time scale while bed geometry controlled the deviation from ideality. The small-bead ratio was highest because the tracer sampled a more tortuous pore network, and that deviation from ideality can be useful when it reflects distributed contact rather than stagnant dead volume. The irregular bed ratio was lower despite its long tail because part of the tracer traveled through faster channels. Therefore, Figure 5 should be interpreted together with Figure 4: tₘ summarizes the curve, but curve shape reveals whether the residence behavior is useful distributed contact or problematic non-ideal flow.")]),
        sub("Limitations and Scale-Up Caution"),
        p([s("The main limitations were pressure-tap losses, rotameter reading uncertainty, imperfect bed repacking, possible trapped air, and uncertainty in the effective diameter of irregular particles.", "missing-match-demo", "discussion:limits:1", "Limitations and error sources are explicit."), t(" These limitations do not change the qualitative non-ideal-flow interpretation, but they would matter for scale-up. Future work should measure particle sphericity, quantify bed-to-wall diameter ratio, and repeat tracer tests after controlled repacking to separate reproducible packing effects from random bed defects.")])
      ] },
      { id: "conclusions", heading: "Conclusions", blocks: [
        p([s("Flow rate, particle size, and particle shape jointly controlled packed-bed pressure drop and tracer response.", "conclusion-engineering-meaning", "conclusions:main:1", "Conclusion answers the objective."), t(" At 2.5 L/min, the mean pressure drop increased from 13.3 kPa for large glass beads to 51.6 kPa for small glass beads and 78.8 kPa for irregular ceramic packing. The nonlinear pressure-drop increase with flow rate was consistent with the increasing inertial contribution in the Ergun equation as Reₚ increased.")]),
        p([s("Use the large glass-bead bed when the operating priority is staying below a 30 kPa pump-head limit, and use the small glass-bead bed only if additional residence/contact behavior justifies the higher pressure drop.", "recommendation", "conclusions:recommendation:1", "Recommendation is evidence-based and bounded."), t(" The irregular ceramic packing should not be selected for this service without redesign because it combined the highest pressure drop with earlier tracer breakthrough and the largest deviation from Ergun prediction.")]),
        p([s("The main lesson from the experiment was that a packed-bed recommendation requires replicated measurements, uncertainty, theory comparison, and residence evidence rather than pressure drop alone.", "missing-match-demo", "conclusions:limits:1", "Strong full report states technical limits.", [1, 3]), t(" Ergun calculations were useful for interpreting trends, but they should not be extrapolated to other packings without checking measured void fraction, particle shape, wall effects, and the pressure-drop range.")])
      ] },
      commonSections.refsStrong,
      ...strongAppendices
    ]
  };

  const okFull = {
    title: "Pressure Drop and Tracer Results for Packed Beds",
    subtitle: "Synthetic OK Example | Team Full Technical Report",
    scoreNote: "Mostly complete but uneven example: the right report pieces are present, but figures, calculations, uncertainty, and conclusions are not consistently connected.",
    sections: [
      { id: "abstract", heading: "Abstract", blocks: [p([s("This experiment compared pressure drop and simple tracer residence behavior for three water-saturated packed beds over 0.5-2.5 L/min.", "purpose-statement", "front:purpose:1", "Scope is present but less precise than Strong."), t(" "), s("The large glass beads produced the lowest pressure drop; at 2.5 L/min they required 13.3 kPa compared with 51.6 kPa for small beads and 78.8 kPa for irregular ceramic packing.", "pressure-result", "front:pressure:1", "Quantitative detail is present."), t(" "), s("Tracer analysis at 1.0 L/min showed longer mean residence time for the small beads than for the large beads, but the pressure-drop penalty was substantial.", "tracer-result", "front:tracer:1", "Tracer tradeoff is included but not fully interpreted."), t(" "), s("The Ergun equation was used as a theory check, and the large beads matched the prediction better than the irregular packing.", "ergun-theory", "front:ergun:1", "Theory is present but thin.", [1, 2]), t(" "), s("The large beads are recommended when pump head is the main design constraint, although the contact-time requirement should be defined before final selection.", "recommendation", "front:recommendation:1", "Plausible but less bounded than Strong.")])] },
      { id: "keywords", heading: "Keywords", blocks: [{ type: "tagline", text: "packed bed, pressure drop, Ergun equation, tracer" }] },
      { id: "intro", heading: "Introduction", blocks: [p([s("Packed beds are common in filtration, adsorption, and other contacting operations because they provide high surface area in a simple column.", "technical-motivation", "intro:motivation:1", "Motivation is real but broad."), t(" The important operating tradeoff is that smaller or less uniform particles may improve contact behavior but can also increase pressure drop and pump cost. The purpose of this experiment was to compare three particle beds and identify which bed gives a practical balance of pressure drop and tracer residence behavior over the tested flow range.")]), p([s("The Ergun equation relates pressure drop to superficial velocity, particle diameter, void fraction, fluid properties, and bed length.", "ergun-theory", "intro:ergun:1", "Theory is mostly correct but not fully developed.", [1, 2]), t(" The particle Reynolds number was also calculated to compare the beds on a dimensionless basis. The expected residence time was estimated from packed-bed pore volume, and the tracer mean residence time was calculated from the normalized conductivity response. This report gives the correct theory pieces, but it does not clearly separate the viscous and inertial Ergun contributions, and it does not fully explain why the tracer mean can differ from the ideal pore-volume estimate.")])] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [p([s("A transparent packed column with a 2.5 cm inside diameter and 30 cm packed length was filled with small glass beads, large glass beads, or irregular ceramic particles and tested from 0.5 to 2.5 L/min.", "method-critical-condition", "methods:conditions:1", "Important values are provided."), t(" The glass beads were Mesa Scientific Supply soda-lime media, and the ceramic packing was Sonoran Process Media irregular aluminosilicate media. These materials were chosen to compare particle-size effects for nearly spherical beads with particle-shape effects for irregular packing. Supplier density values and packed mass were used to estimate void fraction, but the report does not fully document the uncertainty in those values.")]), apparatus("ok"), p([s("Pressure drop was measured in triplicate after each flow rate stabilized, and a salt tracer pulse was injected at 1.0 L/min while outlet conductivity was recorded.", "tracer-result", "methods:tracer:1", "Tracer measurement exists but processing is less clear than Strong."), t(" The conductivity response was normalized and reduced to a mean residence time, and the report states that the same data file was used to create the tracer figure. However, the weighted-average calculation is not shown clearly enough for a reader to audit, and the report does not explain how baseline correction changed the raw conductivity trace. "), s("Goggles were worn, tubing was checked for leaks, and the column was depressurized before changing particles.", "safety-control", "methods:safety:1", "Safety hazards are present but incomplete.")])] },
      { id: "results", heading: "Results", blocks: [p([s("Table 1 shows that pressure drop increased with flow rate for all beds and was lowest for the large glass beads.", "pressure-result", "results:pressure:1", "The table is referenced and the main trend is stated, but the report does not fully explain why the trend matters."), t(" At 2.5 L/min, the large-bead pressure drop was 13.3 kPa, compared with 51.6 kPa for small beads and 78.8 kPa for irregular packing. The standard deviations were much smaller than the bed-to-bed differences, so the pressure-drop ranking is likely reliable. For example, the 2.5 L/min large-bead value was more than 25 standard deviations below the small-bead value if only the reported replicate scatter is considered. The report mentions this reliability check but does not connect it as directly to the recommendation as the Strong report does.")]), table("Table 1: Summary pressure-drop data.", ["Bed", "Q (L/min)", "Mean ΔP (kPa)", "Sample SD (kPa)", "Reₚ", "Ergun ΔP (kPa)"], summaryRows.map((r) => [r[0], r[1], r[2], r[3], r[5], r[6]])), p([s("Table 2 reports mean tracer residence times, which helps show that the bed with the lowest pressure drop was not the bed with the longest contact time. At 1.0 L/min, small beads had a reported mean residence time of 9.0 s compared with 5.8 s for large beads and 4.6 s for irregular packing.", "tracer-result", "results:tracer-table:1", "The analyzed data are present, but the report does not connect them strongly to the recommendation.")]), table("Table 2: Mean tracer residence times.", ["Bed", "Q (L/min)", "Mean tₘ (s)"], rtSummaryRows.map((r) => [r[0], r[1], r[2]])), p([s("Table 3 gives a limited Ergun comparison at the highest tested flow rate, which helps the reader see that model agreement varied by bed type.", "ergun-theory", "results:ergun-table:1", "A model comparison is present, but it is limited to selected values.")]), table("Table 3: Selected Ergun comparison at 2.5 L/min.", ["Bed", "Measured ?P (kPa)", "Ergun ?P (kPa)", "Comment"], [["Large glass beads", "13.3", "14.1", "close"], ["Small glass beads", "51.6", "43.8", "measured high"], ["Irregular ceramic packing", "78.8", "54.2", "measured much high"]]), p([s("Figure 2 shows the tracer curves with conventional error bars, and the small-bead curve peaks later than the large-bead curve at 1.0 L/min.", "tracer-result", "results:tracer:1", "The figure is included and captioned, but the text does not fully use peak timing, tailing, or uncertainty to support a claim."), t(" The irregular packing shows an earlier peak and more tailing, but this observation is not developed enough in the Results section. The report also does not clearly state whether the plotted error bars are large enough to affect the interpretation of peak timing.")]), xy("Figure 2: Normalized tracer response at 1.0 L/min. Vertical error bars represent one sample standard deviation from triplicate normalized tracer responses at each plotted time point.", "Time after injection, s", "Normalized outlet signal, C/Cmax", tracerSeries, { map: "tracer-result", cid: "results:tracer-figure:1", xMin: 0, xMax: 12, yMax: 1.1, xTicks: [0, 2, 4, 6, 8, 10, 12], yTicks: [0, 0.25, 0.5, 0.75, 1.0], showErrorBars: true })] },
      { id: "discussion", heading: "Discussion", blocks: [p([s("The standard deviations were smaller than the differences among bed types, so the pressure-drop comparison appears repeatable.", "sd-interpretation", "discussion:sd:1", "The report mentions reliability, but it does not quantify the comparison as carefully as the Strong example."), t(" For example, the 2.5 L/min pressure-drop gap between large beads and small beads was 38.3 kPa, while their sample standard deviations were 0.5 and 1.5 kPa. This supports the bed ranking, but the discussion does not consistently use this uncertainty logic for the tracer results.")]), p([s("The Ergun equation followed the same general trend as the measured data.", "ergun-theory", "discussion:ergun:1", "The theory connection is present, but the mechanism is under-explained."), t(" The large beads were closest to the prediction, and the irregular packing was higher than predicted at larger flow rates. A reasonable explanation is that irregular particles create a less uniform bed with lower effective void space, local constrictions, and shape effects that are not captured well by using one particle diameter. However, the report still does not clearly discuss why inertial losses become more important at higher flow or why the small beads also deviate more at high flow.", [1])]), p([s("The tracer data show the main tradeoff: small beads gave longer residence time, while large beads gave much lower pressure drop.", "tracer-result", "discussion:tracer:1", "The result is noticed but not synthesized with the pressure-drop evidence."), t(" The irregular bed's early peak with tailing suggests non-ideal flow, but the report does not explain channeling or stagnant regions well enough to make the tracer interpretation convincing.")]), p([s("Overall, the discussion has the correct ingredients but stops short of showing how the pressure-drop table, tracer figure, uncertainty, and Ergun comparison work together.", "engineering-meaning", "discussion:synthesis:1", "This is the archive-calibrated OK pattern: pieces are present, but the argument is uneven."), t(" The recommendation is plausible, but a reader still has to infer the final decision boundary because the report never states the minimum acceptable contact time or maximum allowable pressure-drop margin beyond the general pump-limit idea. A stronger discussion would explicitly compare the 9.0 s small-bead residence time to a required contact target and then decide whether the 51.6 kPa pressure drop at 2.5 L/min is worth paying.")])] },
      { id: "conclusions", heading: "Conclusions", blocks: [p([s("The large beads had the lowest pressure drop and are recommended for operation when pump head is limited.", "conclusion-engineering-meaning", "conclusions:main:1", "Conclusion is accurate but not deeply synthesized."), t(" The small beads gave longer residence time and could be preferred if the process requires more contact, but this report did not define the contact-time requirement needed to justify the higher pressure drop.")]), p([s("The irregular particles should not be selected without additional testing because they produced the highest pressure drop and the least uniform tracer response.", "recommendation", "conclusions:recommendation:1", "Recommendation has caution but lacks quantitative target.")])] },
      commonSections.refsOk,
      rawDataSection("ok"),
      sampleCalcSection("ok", true)
    ]
  };

  const poorFull = {
    title: "Packed Bed Lab",
    subtitle: "Synthetic Poor Example | Team Full Technical Report",
    scoreNote: "Limited example: recognizable structure and selected data are present, but calculations, figures, uncertainty, and conclusions are not traceably connected.",
    sections: [
      { id: "abstract", heading: "Abstract", blocks: [
        p([s("We ran water through three packed beds to see which one would work best at different flow rates.", "purpose-statement", "front:purpose:1", "Scope exists but is vague."), t(" "), s("The pressure drop was higher for smaller and rougher particles, with the large beads giving 13.3 kPa at 2.5 L/min and the irregular packing giving 78.8 kPa.", "pressure-result", "front:pressure:1", "Trend is present and partly quantified."), t(" "), s("We also ran a tracer through the column and got the longest time with the small beads.", "tracer-result", "front:tracer:1", "Tracer is mentioned but weakly connected."), t(" We compared the pressures with the Ergun equation and the large beads came out pretty close."), t(" "), s("Overall we would use the large beads because they had the lowest pressure drop.", "recommendation", "front:recommendation:1", "Recommendation ignores tracer tradeoff.")])
      ] },
      { id: "keywords", heading: "Keywords", blocks: [{ type: "tagline", text: "packed bed, flow, particles" }] },
      { id: "intro", heading: "Introduction", blocks: [
        p([s("Packed beds are used in engineering when liquid flows through particles.", "technical-motivation", "intro:motivation:1", "Motivation is present but thin."), t(" A filter is one example since water can get through the empty spaces in the packing. There are different kinds of particles that could go in the same column and some might make it harder to get the same amount of water through. We wanted to see if there was much of a difference between the kinds we had in the lab.")]),
        p([s("We used the Ergun equation and Reynolds number to look at the resistance of the different beds.", "ergun-theory", "intro:ergun:1", "Theory is mentioned but poorly explained.", [1]), t(" We expected the smaller beads to take more pressure because the water has less room between them. We also thought the irregular pieces would make it harder for the water because they have edges. The salt tracer was another way to see what happened in the column. We thought the water could also take more time to pass through if it had to go around more particles.")])
      ] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [
        p([s("We put the small glass beads, large glass beads, and irregular ceramic packing in the column separately and pumped water through each one at different flow settings.", "method-critical-condition", "methods:conditions:1", "Some method detail exists but is not reproducible."), t(" We started at the lower end of the flow settings and turned the flow up as we went. Once the gauge looked steady, we wrote down the pressure drop and checked it again for the other trials. We emptied the column between bed types and filled it with the next material. For the tracer part we put salt solution in at the inlet and watched the conductivity at the outlet. We recorded the response and used the time results as another way to compare the beds. The tracer times discussed below are from 1.0 L/min. For each bed we left the rest of the setup in the same places. That made it easier to go through the settings again without moving everything.")]),
        p([s("The main safety issues were leaks, pressure, and spilled water near the electrical equipment.", "safety-control", "methods:safety:1", "Some safety information is present."), t(" We wore goggles, kept the area around the pump dry, and made sure the tubing was connected before turning on the water.")]),
        apparatus("poor")
      ] },
      { id: "results", heading: "Results", blocks: [
        p([s("Table 1 shows the pressure drops we used to compare the packings, along with the tracer times.", "pressure-result", "results:pressure:1", "A table is present, but it gives selected values without showing the calculation trail or reliability of the comparison."), t(" At 1.0 L/min the large beads were already lower than the small beads. The separation was much bigger at 2.5 L/min. At that setting the large beads had 13.3 kPa, the small ones had 51.6 kPa, and the irregular packing had 78.8 kPa.")]),
        table("Table 1: Selected results.", ["Bed", "Flow", "Pressure drop", "Tracer result used"], [["Small glass beads", "1.0 L/min", "9.5 kPa", "tₘ = 9.0 s"], ["Large glass beads", "1.0 L/min", "2.7 kPa", "tₘ = 5.8 s"], ["Irregular ceramic packing", "1.0 L/min", "14.2 kPa", "tₘ = 4.6 s"], ["Small glass beads", "2.5 L/min", "51.6 kPa", "not shown"], ["Large glass beads", "2.5 L/min", "13.3 kPa", "not shown"], ["Irregular ceramic packing", "2.5 L/min", "78.8 kPa", "not shown"]]),
        table("Table 2: Measured and predicted pressure drop.", ["Bed", "Measured ΔP at 2.5 L/min", "Predicted ΔP", "Observation"], [["Large glass beads", "13.3 kPa", "about 14 kPa", "close"], ["Small glass beads", "51.6 kPa", "about 44 kPa", "higher than expected"], ["Irregular packing", "78.8 kPa", "about 54 kPa", "much higher than expected"]]),
        p([s("The small beads had the longest tracer time at 1.0 L/min, while the large beads gave much lower pressure drop.", "tracer-result", "results:tracer:1", "The observation is traceable to selected numbers but not to a complete figure or calculation."), t(" The small beads took 9.0 s compared with 5.8 s for the large beads and 4.6 s for the irregular packing. We put the predictions beside the high-flow pressure readings in Table 2. The readings and predictions were in the same order for the three beds.")])
      ] },
      { id: "discussion", heading: "Discussion", blocks: [
        p([s("The Ergun equation gave higher pressure drops with higher flow, and we expected more pressure drop from the smaller beads.", "ergun-theory", "discussion:ergun:1", "Theory conclusion is plausible but unsupported because the equation variables and prediction values are not connected to the table."), t(" This was basically what we saw. The measured number for the large beads was close to the calculated number. The irregular packing was higher than we expected, probably because the way the pieces sat in the column made the water go around them. The small beads were also higher than the prediction, possibly because they packed together more tightly.")]),
        p([s("The tracer time was longer for the small beads, so they might be better if the water needs extra contact with the particles.", "tracer-result", "discussion:tracer:1", "Tracer interpretation is superficial and does not support the recommendation."), t(" There could have been a path through the irregular bed where the water went faster. That might explain why it had the shortest time even though it was the hardest bed to pump through. The large beads were in the middle on time and had the biggest advantage on pressure, which is why we concentrated on them.")]),
        p([s("The repeat readings were fairly close for the beds we looked at, so we think the ordering in Table 1 would stay the same if we did the runs again.", "sd-interpretation", "discussion:sd:1", "The reader cannot evaluate whether the reported differences are large relative to measurement variability."), t(" The pressure gauge did move around a little when we changed the flow, which might explain some of the differences between readings.")])
      ] },
      { id: "conclusions", heading: "Conclusions", blocks: [
        p([s("The large beads were the best option for keeping the pressure drop low.", "conclusion-engineering-meaning", "conclusions:main:1", "Conclusion is too narrow."), t(" The small beads gave the water more time in the column, but the large beads still gave some contact time and were much easier to pump through.")]),
        p([s("We would use the large beads unless another test showed that the small beads were needed.", "recommendation", "conclusions:recommendation:1", "Recommendation is still overgeneralized and weakly supported."), t(" In another run we could repeat the comparison and see if the same thing happened.")])
      ] },
      commonSections.refsPoor,
      rawDataSection("poor"),
      sampleCalcSection("poor", true)
    ]
  };

  const strongMemo = {
    title: "MEMORANDUM: Packed-Bed Particle Selection Under Pump-Head Limits",
    subtitle: "Synthetic Strong Example | Individual Technical Memo",
    scoreNote: "Model-level technical memo: concise, quantitative, decision-oriented, and clear about recommendation basis, with minor local refinements still possible.",
    sections: [
      { id: "front", heading: "Summary", blocks: [{ type: "memoHeader", rows: [["Date", "April 17, 2026"], ["To", "Operations Manager, Pilot Plant"], ["From", "Student Name, CHE352"], ["Subject", "Recommended packed-bed particles for water service"]] }, p([s("Use the large glass-bead bed as the baseline choice for the current pump-limited service because it produced the lowest pressure drop across the tested flow range.", "recommendation", "front:recommendation:1", "Memo opens with the action."), t(" "), s("At 2.5 L/min, the large beads required 13.3 kPa, compared with 51.6 kPa for small beads and 78.8 kPa for irregular ceramic packing.", "pressure-result", "front:pressure:1", "Summary gives decision-critical numbers."), t(" "), s("Small beads increased measured residence time but with a large pump-head penalty; irregular packing showed early tracer breakthrough and tailing, which is the stronger warning sign for channeling.", "tracer-result", "front:tracer:1", "Tracer result supports the recommendation.")]), p([t("The broader implication is that bead size should be selected from a pressure-drop/contact tradeoff, not from size alone. Larger beads are safer when throughput, pump margin, fouling tolerance, and operating cost dominate. Smaller beads are justified only when a verified removal, conversion, heat-transfer, or mass-transfer target is worth the added head loss. Irregular packing should be treated as a separate hydraulic design, not a drop-in substitute, because shape can raise resistance without producing a cleaner contact pattern.")]), p([t("For a manager, the decision is economic as well as technical: lower pressure drop reduces pump-capacity requirements, power demand, and the chance that normal fouling forces a flow reduction. A smaller-particle choice should therefore be tied to a measurable product benefit, not just to the assumption that longer residence time is automatically better. If the product target can be met with larger uniform particles, the lower-resistance option protects future operating flexibility and usually carries the lower implementation risk.")])] },
      { id: "intro", heading: "Introduction", blocks: [
        p([s("Packed beds are used in filtration, adsorption, ion exchange, catalytic contacting, and other services where liquid must contact a fixed particle bed.", "technical-motivation", "front:motivation:1", "Memo background establishes the operating problem."), t(" Their value depends on contact performance without excessive pump head, energy use, or downtime. "), s("The selection question is which packing provides useful contact behavior while preserving pump-head margin.", "technical-motivation", "intro:background:1", "Memo narrows the background to the operating decision.")]),
        p([s("The decision is whether smaller or irregular particles provide enough residence/contact benefit to justify the higher pressure drop, maintenance risk, and loss of operating margin.", "technical-motivation", "intro:motivation:1", "Memo motivation is decision-focused."), t(" Higher pressure drop can require a larger pump, increase power demand, reduce flow flexibility, and leave less margin for fouling or scale-up. Those effects become operating costs: more energy, more restrictive startup limits, and less ability to absorb normal bed aging without changing throughput.")]),
        p([s("The bead-size lesson is broader than these two glass-bead diameters.", "technical-motivation", "intro:motivation:2", "Memo generalizes the result into a particle-selection principle."), t(" Larger particles generally protect flow capacity and make a bed more forgiving when the service is dirty, variable, or throughput-driven. Smaller particles are a process-performance choice: they can improve contact, but only if the process value of that contact exceeds the extra pump duty, pressure-rated hardware, cleaning frequency, and operating attention. This memo therefore treats particle selection as a business decision supported by hydraulics, not as a simple ranking of residence time.")]),
        p([s("Pressure drop depends on flow rate, particle diameter, void fraction, fluid properties, and particle shape.", "ergun-theory", "intro:ergun:1", "Memo gives theory as a concise decision tool.", [1, 2, 3, 4]), t(" "), s("The Ergun equation is included to show which variables drive pump demand; it is a screening check, not an exact prediction for a nonuniform or irregular bed.", "ergun-theory", "front:ergun:1", "Memo previews model agreement as decision support."), t(" In practice, the equation is most useful for identifying which packing changes need measured pressure-drop confirmation before purchase or scale-up.")]),
        eq("Ergun pressure-drop model", "<span class=\"frac\"><span>&Delta;<i>P</i></span><span><i>L</i></span></span> = <span class=\"frac\"><span>150(1 - &epsilon;)<sup>2</sup>&mu;<i>u</i><sub>s</sub></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub><sup>2</sup></span></span> + <span class=\"frac\"><span>1.75(1 - &epsilon;)&rho;<i>u</i><sub>s</sub><sup>2</sup></span><span>&epsilon;<sup>3</sup><i>d</i><sub>p</sub></span></span>", "(1)"),
        p([s("At higher flow, inertial losses and packing defects become more important.", "reynolds-interpretation", "intro:reynolds-regime:1", "Memo translates the Reynolds-number idea into operating language."), t(" "), s("Reₚ flags when irregular particles are most likely to consume pump margin and measured data should outweigh idealized prediction.", "reynolds-interpretation", "discussion:reynolds:1", "Memo keeps the dimensionless interpretation tied to risk.")]),
        eq("Particle Reynolds number", "<i>Re</i><sub>p</sub> = <span class=\"frac\"><span>&rho;<i>u</i><sub>s</sub><i>d</i><sub>p</sub></span><span>&mu;</span></span>", "(2)"),
        p([t("The tracer calculation checks contact behavior. Expected pore-volume residence time estimates the ideal bed-void-volume timescale if the packed section alone controlled the response.", [2, 5, 6])]),
        eq("Expected pore-volume residence time", "<i>t</i><sub>expected</sub> = <span class=\"frac\"><span>&epsilon;<i>A</i><sub>c</sub><i>L</i></span><span><i>Q</i></span></span>", "(3)"),
        p([t("Baseline-corrected outlet conductivity was normalized, then reduced to a measured mean residence time using a weighted average. Comparing it with Equation (3) indicates whether nonuniform flow paths or bench-scale holdup affect the recommendation.", [5, 6])]),
        eq("Weighted-average tracer residence time", "<i>t</i><sub>m</sub> = <span class=\"frac\"><span>&Sigma;<i>t</i><sub>i</sub><i>C</i><sub>i</sub>&Delta;<i>t</i></span><span>&Sigma;<i>C</i><sub>i</sub>&Delta;<i>t</i></span></span>", "(4)"),
        p([s("This memo compares small glass beads, large glass beads, and irregular ceramic packing over 0.5-2.5 L/min.", "purpose-statement", "front:purpose:1", "Summary-level purpose identifies the variables and range."), t(" The decision uses pressure drop, pump-head margin, Ergun comparison, Reₚ, and simple tracer residence evidence. "), s("Retest before changing bed height, fluid viscosity, packing supplier, or contact target.", "purpose-statement", "intro:purpose:1", "Scope is decision-oriented."), t(" "), s("Tracer interpretation is limited to normalized outlet response and mean residence time, not a detailed transport model.", "tracer-result", "intro:tracer:1", "Memo bounds tracer evidence efficiently.")])
      ] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [
        p([s("Triplicate pressure-drop measurements were collected in a 2.5 cm inside-diameter transparent acrylic column packed to a 30 cm bed height.", "method-critical-condition", "front:method:1", "Memo gives enough setup to trust the evidence."), t(" "), s("The three beds were chosen to separate particle-size and particle-shape effects.", "method-critical-condition", "methods:bed:1", "Concise but sufficient method with rationale."), t(" "), s("The 1.5 mm and 3.0 mm glass beads compared spherical media at different diameters, while irregular aluminosilicate ceramic packing represented a nonspherical bed.", "pressure-result", "results:bed-properties:1", "Memo gives the bed-property logic needed to interpret the figures."), t(" Supplier density values and packed mass were used to calculate void fraction.")]),
        apparatus("strong"),
        p([s("The 0.5-2.5 L/min flow-rate range was selected because it stayed within the bench-scale pump and pressure-gauge operating capability while producing measurable hydraulic differences among beds.", "method-critical-condition", "methods:flow:1", "Memo keeps the method rationale tied to pump-margin interpretation."), t(" A peristaltic pump supplied water through a rotameter, and a digital differential pressure gauge measured packed-section pressure drop. Because no pump curve, maximum discharge pressure, tubing rating, or full system-loss calculation is included, results are interpreted by comparative pump-head demand rather than by a single allowable pressure-drop value. For production selection, those missing pump and component limits would have to be checked before accepting a higher-resistance bed. Pressure drop was recorded after at least 20 s of stable flow. "), s("For tracer tests, a 2 mL NaCl pulse was injected after stabilization; conductivity data were collected approximately every 0.5 s, baseline-corrected, normalized, and reduced to weighted-average mean residence time.", "tracer-result", "methods:tracer:1", "Tracer method stays concise but complete.")]),
        p([t("Pressure-drop and tracer data were replicated operating evidence. Conductivity collection continued until the signal returned close to baseline so tailing could distinguish delayed distributed contact from likely maldistribution. The point is not to reproduce a full plant design, but to identify which media would increase pump burden, operating cost, or scale-up risk. In a plant decision, these bench data would be paired with the pump curve, estimated line and fitting losses, expected fouling allowance, and pressure ratings for tubing, seals, fittings, and the column or vessel. That information determines whether a higher-resistance medium is practical at the required flow rate or whether it forces pump upsizing, lower throughput, or a wider/shorter bed geometry.")]),
        p([s("Safety controls focused on leak checks, secured tubing and column clamps, dry conductivity connections, splash protection, and depressurizing the bed before changing particles.", "safety-control", "methods:safety:1", "Safety remains concise but names controls.")])
      ] },
      { id: "results", heading: "Results and Discussion", blocks: [
        sub("Pressure Drop, Contact Behavior, and Pump Margin"),
        p([s("The results connect bed properties, pressure drop, residence behavior, and operating cost before making the recommendation.", "pressure-result", "results:overview:1", "Memo previews the evidence sequence."), t(" "), s("Figure 2 shows the operating constraint directly: pressure drop increased with flow rate for every packing, but the large beads required much less pump head than the smaller or irregular media.", "pressure-result", "results:pressure-intro:1", "The memo uses the figure to justify an action, not simply to display data."), t(" "), s("At 2.5 L/min, small beads added 38.3 kPa and irregular packing added 65.5 kPa over large beads before tubing, fittings, fouling, or scale-up allowance.", "pressure-result", "results:pressure:1", "Key pressure-drop comparison is quantified."), t(" Packed-bed pressure drop is part of total back pressure, so higher resistance can lower available flow or require a larger pump, higher speed, and higher energy cost.", [2])]),
        p([s("This is the main cost result.", "pressure-result", "results:pump-cost:1", "Memo translates pressure drop into cost and pump-selection consequences."), t(" Large beads keep the pump closer to an easy operating region and leave reserve for fouling, viscosity changes, or normal repacking variation. That reserve matters because packed beds rarely stay as clean and uniform in service as they are during a short bench test. Small beads may be worth the cost if added contact improves product quality, conversion, or contaminant removal, but without a contact target they create avoidable pump capacity and energy penalties. Irregular packing is worse because it increases pressure drop without giving the reassuring tracer shape expected from uniformly distributed contact.")]),
        p([s("The pump consequence is broader than whether the bench pump could run the test.", "pressure-result", "results:pump-selection:1", "Memo connects the experimental trend to real pump selection."), t(" A selected pump operates where its curve intersects the system resistance curve, and the packed bed is one part of that resistance. Increasing bed resistance can move the operating point to a lower flow, require a higher pump speed, or require a larger pump. It also reduces the margin available for fouling and for scale-up differences such as longer beds, additional fittings, nonideal distributor performance, or more viscous fluids. Therefore, the large-bead pressure-drop advantage should be read as operating flexibility, not merely as a smaller laboratory number.")]),
        xy("Figure 2: Packed-bed pressure drop versus flow rate. Markers show measured means, and vertical error bars represent one sample standard deviation from triplicate pressure-drop measurements; lower pressure drop indicates less pump-head demand at the same flow rate.", "Flow rate, L/min", "Pressure drop, kPa", memoPressureSeries, { map: "pressure-result", cid: "results:pressure-figure:1", xMin: 0.4, xMax: 2.6, yMax: 90, xTicks: [0.5, 1.0, 1.5, 2.0, 2.5], yTicks: [0, 15, 30, 45, 60, 75, 90], showErrorBars: true }),
        sub("Residence-Time Tradeoff"),
        p([s("Figure 3 shows the simple tracer evidence at 1.0 L/min, so the recommendation is not based only on pump head.", "tracer-result", "results:tracer-intro:1", "Tracer evidence is introduced as a second criterion."), t(" "), s("Small beads had a later, broader response, indicating longer contact through smaller, more tortuous pore passages.", "tracer-result", "results:tracer:1", "Tracer result is manager-facing."), t(" Irregular packing peaked earliest and tailed longer, warning of channeling or stagnant regions. Small beads can buy residence time, but Figure 2 shows that they spend much more pump head to do it.")]),
        xy("Figure 3: Normalized tracer response at 1.0 L/min for the three packed beds. Shaded uncertainty bands represent one sample standard deviation from triplicate normalized tracer responses at each plotted time point; colored dashed vertical lines mark the measured tₘ for each bed.", "Time after injection, s", "Normalized outlet signal, C/Cmax", tracerSeries, { map: "tracer-result", cid: "results:tracer-figure:1", xMin: 0, xMax: 14, yMax: 1.1, xTicks: [0, 2, 4, 6, 8, 10, 12, 14], yTicks: [0, 0.25, 0.5, 0.75, 1.0], showErrorBand: true, refLines: tracerMeanLines }),
        table("Table 1: Residence-time comparison at 1.0 L/min.", ["Bed", "Measured tₘ ± s (s)", "tₑₓₚ (s)", "Measured vs expected difference (%)"], residenceAnalysisRows.filter((r) => r[1] === "1.0").map((r) => [r[0], `${r[2]} ± ${r[3]}`, r[4], r[5]])),
        p([s("The corresponding mean residence times at 1.0 L/min were 9.0 ± 0.3 s for small beads, 5.8 ± 0.2 s for large beads, and 4.6 ± 0.5 s for irregular packing.", "tracer-result", "results:tracer-mean:1", "The memo gives only the tracer numbers needed to bound the recommendation."), t(" "), s("The 55% small-bead residence gain over large beads came with pressure drop of 9.5 kPa instead of 2.7 kPa.", "engineering-meaning", "discussion:tradeoff:1", "Memo states the hydraulic/contact tradeoff directly."), t(" That is the clearest case where smaller particles might be justified: if the operation is contact-limited and the added residence time measurably improves the product or removal target. If the target is already met, the same result argues against small beads because the extra head loss buys performance the process does not need. "), s("Appendix conductivity traces support the same pattern across trials: lower flow gives later, broader responses; higher flow compresses them; irregular packing keeps the early-breakthrough/tailing warning.", "tracer-result", "discussion:nonideal-flow:1", "Memo ties raw-trace behavior to the recommendation.")]),
        p([s("Figure 4 shows that the same residence-time tradeoff persists across the tested flow range and connects the single tracer curves in Figure 3 to the full operating window.", "tracer-result", "results:residence-flow-intro:1", "Memo connects residence time to the recommendation."), t(" "), s("The small-bead curve stays above the large-bead and irregular-packing curves, so smaller media should be treated as a deliberate contact-performance upgrade, not the default choice.", "tracer-result", "discussion:tracer-expected:1", "Memo uses measured-versus-expected residence behavior to bound the decision."), t(" For real equipment, this means particle size should be selected after defining the minimum acceptable residence/contact performance. If the process is throughput-limited, larger particles preserve flow and pump margin; if the process is removal- or conversion-limited, smaller particles may be selected, but the budget should include higher pump duty and less fouling tolerance.")]),
        xy("Figure 4: Measured and expected residence time versus flow rate. Solid lines show tracer-derived measured tₘ values, and dashed lines show calculated ideal pore-volume tₑₓₚ values using the same bed colors. Vertical error bars on measured tₘ represent one sample standard deviation from triplicate tracer-derived residence-time measurements; expected tₑₓₚ values are calculated and do not have error bars.", "Flow rate, L/min", "Residence time, s", residenceTimeSeries, { map: "tracer-result", cid: "results:residence-flow-figure:1", xMin: 0.4, xMax: 2.6, yMax: 20, xTicks: [0.5, 1.0, 1.5, 2.0, 2.5], yTicks: [0, 5, 10, 15, 20], showErrorBars: true }),
        table("Table 2: Particle-selection screen synthesized from Figures 2-4.", ["Packing trend", "General use case", "Evidence from this test", "Real-world implication"], [["Larger spherical media", "Pump-limited or high-throughput service", "13.3 kPa at 2.5 L/min", "Smaller pump/back-pressure burden; more fouling and scale-up margin"], ["Smaller spherical media", "Contact-limited service with a quantified target", "51.6 kPa at 2.5 L/min", "May require higher pump capacity, higher speed, or reduced flow"], ["Irregular media", "Specialized use only after hydraulic verification", "78.8 kPa at 2.5 L/min", "Verify pump curve, pressure ratings, and breakthrough behavior before use"]]),
        p([s("Table 2 combines Figures 2-4 into the manager's screen:", "recommendation", "results:recommendation-screen:1", "Memo synthesizes the figures into a decision screen."), t(" choose larger particles when pressure drop, energy use, fouling margin, or schedule reliability dominate; choose smaller particles only when extra contact justifies pump or throughput penalties. "), s("Irregular packing is not simply between the two bead sizes because shape and packing uniformity change both hydraulic resistance and tracer behavior.", "pressure-result", "discussion:pressure-compare:1", "Memo preserves the particle-size, porosity, and shape distinction."), t(" In budget terms, the large-bead option is the low-risk baseline; the small-bead option is a performance upgrade that must pay for extra pumping cost; the irregular option needs redesign evidence before purchase. The decision should therefore be framed as total operating value: contact benefit minus added pump capacity, energy demand, maintenance sensitivity, and lost room for future fouling.")]),
        p([s("For capital planning, the safest recommendation is the one that avoids a hidden equipment change.", "recommendation", "results:capital-planning:1", "Memo names cost consequences that affect implementation."), t(" If a smaller particle bed pushes the system close to the selected pump curve or component pressure rating, the apparent media improvement can trigger a larger pump, stronger tubing, more robust fittings, or lower flow. Those are real costs even when the bench data look technically successful. Conversely, if product testing shows that larger particles miss a quality target, the small-particle option becomes easier to defend because the added pressure drop is linked to a specific revenue, compliance, or performance benefit.")]),
        p([s("The Ergun comparison supports the recommendation because the large-bead bed is expected to have lower resistance from its larger particle diameter and higher void fraction.", "ergun-theory", "results:ergun-parity-intro:1", "Memo uses model agreement to support the recommendation.", [1, 2]), t(" "), s("The model-agreement evidence is used here as a decision check rather than as a separate parity-plot discussion.", "ergun-theory", "results:ergun-parity-figure:1", "Memo maps the full report's parity-plot evidence to concise decision text."), t(" "), s("Smaller particle diameter and lower void fraction increase resistance, so the large-bead bed is the expected low-pressure baseline.", "ergun-theory", "discussion:ergun:1", "Memo translates Ergun theory into a selection rule."), t(" "), s("When measured pressure drop departs from prediction, measured data should outweigh idealized prediction for purchasing and scale-up.", "ergun-theory", "discussion:ergun:2", "Memo turns model deviation into a practical warning."), t(" "), s("Literature points the same way: Patil et al. studied packed beds at Reₚ = 200, 300, and 400; Demir et al. found geometry-sensitive friction over Reₚ = 100-200; and Rezaei et al. showed that shape and size distribution changed hydraulic properties in glass-bead and angular-sand packs.", "literature-comparison", "discussion:literature:1", "Memo uses outside evidence to support the recommendation.", [7, 8, 9])]),
        p([s("The main limitation is that the tracer residence time is comparative rather than a stand-alone product-quality criterion.", "missing-match-demo", "results:limitations:1", "Memo states limitations near the recommendation."), t(" "), s("Verify bead-size choice against the actual removal, conversion, or breakthrough target before scale-up.", "missing-match-demo", "discussion:limits:1", "Memo states limitations that affect scale-up decisions."), t(" For purchasing, require pressure-drop data at design flow plus supplier documentation on particle-size range, density, shape, and size distribution; the glass-bead certificate and ceramic-packing sheet show why nominal size alone is not enough.", [10, 11])]),
        p([s("The recommended path is staged.", "recommendation", "results:staged-path:1", "Memo gives an action sequence rather than only a conclusion."), t(" Start with larger, uniform spherical media when the service is pump-limited, the fluid may foul, or the contact target is not quantified. If product testing shows contact is limiting, evaluate smaller media at lower flow, with added pump capacity, or with a shorter/wider bed that recovers pressure-drop margin. That choice should come with an explicit cost tradeoff: a smaller-particle bed may reduce product loss or improve removal, but it can also increase equipment size, power demand, pressure-rated component requirements, and troubleshooting burden. Do not treat irregular media as a shortcut unless pressure-drop and breakthrough data support it.")]),
        p([s("The sample standard deviations were small compared with bed-to-bed differences, so the recommendation is not driven by random replicate scatter.", "sd-interpretation", "results:sd:1", "SD supports the recommendation."), t(" "), s("At 2.5 L/min, the large-, small-, and irregular-bed standard deviations were 0.5, 1.5, and 3.6 kPa, far smaller than the 38.3 and 65.5 kPa gaps from the large beads.", "sd-interpretation", "discussion:sd:1", "Memo compares variability with the effect size."), t(" "), s("Void-fraction and repacking uncertainty still matter because small packing changes can shift pressure drop.", "sd-interpretation", "discussion:epsilon-uncertainty:1", "Memo keeps uncertainty tied to operating risk."), t(" Larger, more uniform media also simplify troubleshooting because rising pressure drop more likely indicates fouling, trapped air, or flow-meter drift than an inherently restrictive packing.")])
      ] },
      { id: "conclusions", heading: "Conclusion", blocks: [p([s("For pump-limited packed beds, select the largest practical uniform particle size unless product testing proves that smaller media are needed for contact performance.", "conclusion-engineering-meaning", "conclusions:main:1", "Conclusion is actionable."), t(" Larger beads protected pump margin; smaller beads improved residence behavior at much higher head-loss cost. The practical decision is therefore not largest versus smallest bead in isolation; it is whether the added contact value exceeds the pump, energy, equipment, and operating-flexibility cost. "), s("Do not substitute irregular packing without retesting pressure drop because particle shape caused the largest deviation from ideal Ergun behavior.", "recommendation", "conclusions:recommendation:1", "Recommendation gives a caution and reason."), t(" "), s("The recommendation depends on replicated measurements, uncertainty, model comparison, and residence evidence, not pressure drop alone.", "missing-match-demo", "conclusions:limits:1", "Memo keeps the full report's caution as a decision limit."), t(" For the manager, the next decision is to define the required contact outcome, then price the media choice against pump capacity, power demand, pressure-rated components, fouling allowance, and scale-up risk. Final media selection should compare bed pressure drop plus system losses against the pump curve, maximum discharge pressure, tubing limits, and pressure-rated components; peristaltic-pump response can depend on the pump-tubing system rather than the pump alone.", [12])])] },
      commonSections.refsStrongMemo,
      commonSections.notation,
      ...strongAppendices
    ]
  };

  const okMemo = {
    title: "MEMORANDUM: Packed-Bed Results",
    subtitle: "Synthetic OK Example | Individual Technical Memo",
    scoreNote: "Mostly complete but uneven memo: the recommendation and data are present, but the decision boundary, figure meaning, uncertainty, and theory support need sharper synthesis.",
    sections: [
      { id: "front", heading: "Summary", blocks: [{ type: "memoHeader", rows: [["Date", "April 17, 2026"], ["To", "Operations Manager"], ["From", "Student Name"], ["Subject", "Packed-bed pressure drop"]] }, p([s("This memo recommends using the large glass beads for a pump-limited service because they had the lowest pressure drop at every tested flow rate.", "recommendation", "front:recommendation:1", "Recommendation is early and useful, but the basis is narrower than in the Strong memo."), t(" "), s("At 2.5 L/min, large beads had 13.3 kPa pressure drop, while small beads had 51.6 kPa and irregular packing had 78.8 kPa.", "pressure-result", "front:pressure:1", "Key numbers are present."), t(" "), s("At 1.0 L/min, the small beads gave a longer mean residence time than the large beads, so the recommendation depends on pressure-drop margin more than maximum contact time. The memo does not fully define how much residence time is enough for the process.", "engineering-meaning", "front:engineering:1", "Weakness is target ambiguity.")])] },
      { id: "intro", heading: "Introduction", blocks: [p([s("The reader is assumed to remember basic packed-bed pressure-drop ideas but not the details of this test.", "memo-audience", "intro:memo-audience:1", "Audience framing is appropriate."), t(" Packed beds are useful for contacting and filtration, but the chosen packing must stay within pump-head limits while still providing enough liquid-particle contact. The purpose was to choose a bed that did not create too much pressure drop over the 0.5-2.5 L/min operating range while still giving reasonable tracer residence behavior. The memo frames the decision correctly, but it does not state a formal operating requirement such as a required residence time or allowed pressure-drop reserve.")]), p([s("Ergun equation and Reynolds number were used to support the recommendation.", "ergun-theory", "intro:ergun:1", "Theory reminder is useful but brief.", [1]), t(" The memo correctly identifies particle size, porosity, and flow rate as important variables, but it does not show the equations or assumptions clearly enough for a manager to audit the calculation trail. It also mentions Ergun agreement qualitatively, without reporting the measured-versus-predicted differences that would make the model comparison more convincing.")])] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [p([s("Three packed beds were tested at several flow rates, and pressure drop was measured three times at each condition.", "method-critical-condition", "methods:conditions:1", "Method is concise and mostly sufficient."), t(" The memo identifies the glass beads as Mesa Scientific Supply media and the ceramic particles as Sonoran Process Media packing, but it does not clearly document the density data sheets or void-fraction uncertainty. Salt tracer was injected at 1.0 L/min, outlet conductivity was recorded, and the curves were normalized. The memo says mean residence time was calculated from the tracer response, but it does not explain the weighted-average calculation clearly. It also does not say how the representative tracer run in Figure 2 was selected from the triplicate trials.")]), apparatus("ok"), p([s("The main safety controls were leak checks, secured tubing, splash protection, and depressurizing the column before repacking.", "safety-control", "methods:safety:1", "Safety is present but compact.")])] },
      { id: "results", heading: "Results and Discussion", blocks: [p([s("Table 1 supports the pressure-drop recommendation because large beads had the lowest measured pressure drop at both the moderate and high flow conditions shown.", "pressure-result", "results:pressure:1", "The memo uses a table but does not integrate all evidence as strongly as Strong."), t(" At 2.5 L/min, the large-bead bed was 38.3 kPa lower than the small-bead bed and 65.5 kPa lower than irregular packing. This is the strongest evidence in the memo because the gaps are much larger than the listed pressure-drop standard deviations.")]), table("Table 1: Summary data used for the recommendation.", ["Bed", "Q (L/min)", "Mean ΔP (kPa)", "Sample SD (kPa)", "Mean tₘ (s)"], summaryRows.filter((r) => r[1] === "1.0" || r[1] === "2.5").map((r) => [r[0], r[1], r[2], r[3], (rtSummaryRows.find((trow) => trow[0] === r[0] && trow[1] === r[1]) || ["", "", ""])[2]])), table("Table 2: Brief decision screen.", ["Criterion", "Large beads", "Small beads", "Irregular packing"], [["Pressure drop at 2.5 L/min", "best", "too high", "too high"], ["Tracer time at 1.0 L/min", "moderate", "highest", "lowest"], ["Model agreement", "best", "fair", "weak"]]), p([s("The standard deviations are small enough that the pressure-drop comparison is probably reliable.", "sd-interpretation", "results:sd:1", "SD is used, but the memo does not compare variability to the full bed-to-bed effect size."), t(" The memo notices that replicate scatter is smaller than the bed-to-bed differences, but it does not use uncertainty to qualify the tracer comparison.")]), p([s("The Ergun equation showed the same general trend, but the irregular packing was higher than expected.", "ergun-theory", "results:ergun:1", "Theory idea is present but incomplete."), t(" The memo mentions porosity and particle shape, but it does not explain how these factors change the operating risk or why deviations grow at high flow.")]), p([s("The tracer data suggest the large beads still give moderate residence time, although the acceptable target is not stated.", "tracer-result", "results:tracer:1", "Tracer result is useful but under-bounded."), t(" Figure 2 shows that small beads hold tracer longer and irregular packing has an earlier peak, but the memo only partly explains why early breakthrough matters for a real operation. The memo should connect early breakthrough to possible bypassing or poor use of bed volume, instead of treating the curve as a secondary observation.")]), xy("Figure 2: Normalized tracer response at 1.0 L/min. Vertical error bars represent one sample standard deviation from triplicate normalized tracer responses at each plotted time point.", "Time after injection, s", "Normalized outlet signal, C/Cmax", tracerSeries, { map: "tracer-result", cid: "results:tracer-figure:1", xMin: 0, xMax: 12, yMax: 1.1, xTicks: [0, 2, 4, 6, 8, 10, 12], yTicks: [0, 0.25, 0.5, 0.75, 1.0], showErrorBars: true }), p([s("The recommendation is reasonable for a pump-limited system, but the memo does not clearly state what performance would justify selecting the small beads instead.", "recommendation", "results:recommendation-boundary:1", "This is the archive-calibrated OK weakness: useful action, incomplete decision boundary."), t(" A better memo would state the maximum allowed pressure drop and minimum acceptable residence/contact time in the same decision sentence. It would also state whether the small-bead increase from 5.8 s to 9.0 s at 1.0 L/min is operationally meaningful enough to justify the higher pressure drop.")])] },
      { id: "conclusions", heading: "Conclusion", blocks: [p([s("Use large glass beads for this packed-bed setup when pump head is the controlling constraint.", "conclusion-engineering-meaning", "conclusions:main:1", "Actionable but not fully bounded."), t(" They had the lowest pressure drop and acceptable-looking tracer behavior in the tested range, but the memo does not prove a minimum contact-time requirement. "), s("Before production use, define the needed contact time and check that larger beads still meet the process requirement.", "recommendation", "conclusions:recommendation:1", "Good practical caution, but less quantitative than Strong.")])] },
      commonSections.refsOk,
      commonSections.notation,
      rawDataSection("ok"),
      sampleCalcSection("ok")
    ]
  };

  const poorMemo = {
    title: "MEMORANDUM: Packed Bed",
    subtitle: "Synthetic Poor Example | Individual Technical Memo",
    scoreNote: "Limited memo: recognizable recommendation and selected data are present, but the reader cannot trace the decision through calculations, figures, uncertainty, and tradeoffs.",
    sections: [
      { id: "front", heading: "Summary", blocks: [
        { type: "memoHeader", rows: [["Date", "Spring 2026"], ["To", "Operations Manager"], ["From", "Student"], ["Subject", "Packed bed"]] },
        p([s("The large beads worked best for pressure drop because they only required 13.3 kPa at 2.5 L/min.", "pressure-result", "front:pressure:1", "Trend is present but too general."), t(" "), s("I recommend using the large glass beads in the column because they let us run at the higher flow with less pressure drop.", "recommendation", "front:recommendation:1", "Recommendation ignores tradeoffs."), t(" The small beads kept the tracer in the column longer, which could be useful in some cases. For this setup I think the lower pressure drop is the main thing to go by.")])
      ] },
      { id: "intro", heading: "Introduction", blocks: [
        p([s("Packed beds are used in plants for jobs where water needs to flow through some kind of solid media.", "memo-audience", "intro:memo-audience:1", "Audience is not really used."), t(" "), s("The reason for doing the test was to see how each of the three packings would behave and pick one to run with.", "purpose-statement", "intro:purpose:1", "Purpose exists but is not specific enough."), t(" The glass beads were round and came in two sizes. The third material had an irregular shape. We wanted to see whether those differences would be noticeable during operation.")]),
        p([s("I used Ergun and Reynolds number to think about how much resistance the pump would have to work against.", "ergun-theory", "intro:ergun:1", "Theory is mentioned but poorly explained."), t(" I expected the smaller material to have more resistance because the spaces for the water to go through are smaller.")])
      ] },
      { id: "methods", heading: "Materials, Methods and Safety", blocks: [
        p([s("Water was pumped through the small beads, large beads, and irregular pieces while we measured pressure drop.", "method-critical-condition", "methods:conditions:1", "Some method detail exists but is not reproducible."), t(" We worked through the flow settings for one bed before changing the packing. We waited until the gauge looked steady and made repeat readings. For the tracer check, we added salt solution at the inlet and followed the conductivity at the outlet. We used the time result for each bed to compare them.")]),
        p([s("We checked the tubing for leaks and stopped the pump before changing the material.", "safety-control", "methods:safety:1", "Some safety information is present."), t(" We also kept spilled water away from the electrical connections.")])
      ] },
      { id: "results", heading: "Results and Discussion", blocks: [
        table("Table 1: Selected results.", ["Bed", "Flow", "Pressure drop", "Tracer note"], [["Large glass beads", "1.0 L/min", "2.7 kPa", "tₘ = 5.8 s"], ["Small glass beads", "1.0 L/min", "9.5 kPa", "tₘ = 9.0 s"], ["Irregular packing", "1.0 L/min", "14.2 kPa", "tₘ = 4.6 s"], ["Large glass beads", "2.5 L/min", "13.3 kPa", "lowest pressure"], ["Small glass beads", "2.5 L/min", "51.6 kPa", "more pressure"], ["Irregular packing", "2.5 L/min", "78.8 kPa", "highest pressure"]]),
        table("Table 2: Packing selection notes.", ["Question", "Answer", "Comment"], [["Which bed has lowest pressure?", "Large beads", "easier on the pump"], ["Which bed has longest tracer time?", "Small beads", "might help with contact"], ["Does theory agree?", "generally", "same overall trend"]]),
        p([s("Table 1 shows that large beads had the lowest pressure drop at both listed flows and that small beads had the longest tracer time at 1.0 L/min.", "pressure-result", "results:pressure:1", "Basic comparison is present but not well explained, and the table gives selected values without reliability, full flow-range evidence, or calculation support."), t(" At 2.5 L/min the small beads needed 51.6 kPa, and the irregular packing was even higher at 78.8 kPa. That is quite a bit above the large beads at the same setting. Keeping that pressure down seems like a good way to avoid making the pump work harder.")]),
        p([s("The tracer stayed in the small beads for 9.0 s compared with 5.8 s for the large beads at 1.0 L/min.", "tracer-result", "results:tracer:1", "Tracer mention is weak because the memo lists mean residence time but does not interpret curve shape or connect the result to a decision limit."), t(" The extra time might help for some jobs, although five or six seconds still seems like a reasonable amount of contact. The irregular packing did not seem to offer an advantage on either measurement.")]),
        p([s("The trials looked close enough to use the results for picking a bed.", "sd-interpretation", "results:missing-support:1", "The decision is not traceable from evidence to action."), t(" The smaller beads did give more pressure drop like we expected, which also makes me think the measurements show what would happen again.")])
      ] },
      { id: "conclusions", heading: "Conclusion", blocks: [
        p([s("I would start with the large beads because of the lower pressure drop.", "conclusion-engineering-meaning", "conclusions:main:1", "Recommendation has some useful content."), t(" They are a good starting point and could be put in the column for another run."), t(" "), s("If the water does not get enough contact, the small beads could be tried later to see whether they improve it.", "recommendation", "conclusions:recommendation:1", "Acknowledges limits but too late."), t(" I would leave the irregular packing out for now since it needed the highest pressure and gave the shortest tracer time.")])
      ] },
      commonSections.refsPoor,
      { id: "notation", heading: "Notation", blocks: [table("Notation.", ["Symbol", "Meaning"], [["ΔP", "Pressure drop"], ["Reₚ", "Particle Reynolds number"]])] },
      rawDataSection("poor"),
      sampleCalcSection("poor")
    ]
  };

  return {
    reportTypes: { full: "Full Technical Report", memo: "Technical Memo" },
    qualities: { strong: "Strong", ok: "OK", poor: "Poor" },
    sections: [
      { id: "front", label: "Front Matter" },
      { id: "intro", label: "Introduction" },
      { id: "methods", label: "Methods & Safety" },
      { id: "results", label: "Results & Discussion" },
      { id: "conclusions", label: "Conclusions" },
      { id: "refs", label: "References" },
      { id: "notation", label: "Notation" },
      { id: "appendix", label: "Appendix" }
    ],
    mapGuide: labels,
    genreInsights,
    qualityInsights,
    reports: {
      full: { strong: strongFull, ok: okFull, poor: poorFull },
      memo: { strong: strongMemo, ok: okMemo, poor: poorMemo }
    },
    prompts: [
      "Trace one number from raw data or Appendix B into a figure, then into a conclusion. Where does the Strong example make that path easiest to follow?",
      "Click a figure interpretation in Strong, OK, and Poor. Which examples actually use the figure to support a claim rather than only include it?",
      "Compare the standard-deviation discussion across quality levels. Where is uncertainty compared with the size of the bed-to-bed difference?",
      "Compare the Strong full report and memo recommendations. How does the same evidence become a workplace decision in the memo?",
      "Switch from Strong to OK and Poor while an Ergun or tracer sentence is selected. What connection between theory, data, and conclusion gets weaker?"
    ]
  };
})();
