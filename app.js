/**
 * app.js
 * Object-Oriented controller for ICT 324 DataQuest Exam Study Hub.
 */
class DataQuestApp {
  constructor() {
    this.storageKey = "ict324_dataquest_progress_v1";
    this.lang = "en";
    this.activeView = "lessons";
    this.viewHistory = ["lessons"];
    this.activeLessonId = ICT324_DATA.lessons[0].id;
    this.activeLab = "rfm";
    this.activeQuizDay = "ALL";
    this.nbDatasetKey = "weather";
    this.kmPresetKey = "worksheet";
    this.kmMode = "hand"; // "hand" | "solve"
    this.kmCurrentData = null;
    this.kmIterIndex = 0;
    this.kmStep1Done = false;
    this.kmStep2Done = false;
    this.progress = this.loadProgress();

    this.nbDatasets = {
      weather: {
        title: "Weather / Play Tennis (Day 10 & Day 11 Demo 1)",
        classes: ["yes", "no"],
        classCounts: { yes: 9, no: 5 },
        attributes: {
          outlook: { rainy: { yes: 2, no: 3 }, overcast: { yes: 4, no: 0 }, sunny: { yes: 3, no: 2 } },
          temperature: { hot: { yes: 2, no: 2 }, mild: { yes: 4, no: 2 }, cool: { yes: 3, no: 1 } },
          humidity: { high: { yes: 3, no: 4 }, normal: { yes: 6, no: 1 } },
          windy: { true: { yes: 3, no: 3 }, false: { yes: 6, no: 2 } }
        },
        presets: [
          { label: "Day 11 Case #1: sunny, cool, normal, false (Yes 0.88)", sample: { outlook: "sunny", temperature: "cool", humidity: "normal", windy: "false" } },
          { label: "Day 11 Case #2: rainy, mild, high, false (No 0.57 exact Laplace)", sample: { outlook: "rainy", temperature: "mild", humidity: "high", windy: "false" } },
          { label: "Day 10 Slide 31: sunny, cool, high, true", sample: { outlook: "sunny", temperature: "cool", humidity: "high", windy: "true" } },
          { label: "Zero-Prob Demo: overcast, hot, high, false", sample: { outlook: "overcast", temperature: "hot", humidity: "high", windy: "false" } }
        ]
      },
      computer: {
        title: "Buys Computer (Day 11 Demo 2)",
        classes: ["yes", "no"],
        classCounts: { yes: 9, no: 5 },
        attributes: {
          age: { "<=30": { yes: 2, no: 3 }, "31..40": { yes: 4, no: 0 }, ">40": { yes: 3, no: 2 } },
          income: { high: { yes: 2, no: 2 }, medium: { yes: 4, no: 2 }, low: { yes: 3, no: 1 } },
          student: { no: { yes: 3, no: 4 }, yes: { yes: 6, no: 1 } },
          credit_rating: { excellent: { yes: 3, no: 3 }, fair: { yes: 6, no: 2 } }
        },
        presets: [
          { label: "Day 11 Demo 2: <=30, medium, yes, fair (Yes 0.77)", sample: { age: "<=30", income: "medium", student: "yes", credit_rating: "fair" } },
          { label: "Zero-Prob Demo: 31..40, high, no, excellent", sample: { age: "31..40", income: "high", student: "no", credit_rating: "excellent" } }
        ]
      }
    };

    this.igPresets = {
      outlook: "sunny: 2, 3\novercast: 4, 0\nrainy: 3, 2",
      humidity: "high: 3, 4\nnormal: 6, 1",
      age: "<=30: 2, 3\n31..40: 4, 0\n>40: 3, 2",
      age_left_student: "no: 0, 3\nyes: 2, 0",
      age_right_credit: "excellent: 0, 2\nfair: 3, 0"
    };

    this.kmPresets = {
      worksheet: {
        points: [
          { id: "A", x: 3, y: 2 },
          { id: "B", x: 3, y: 3 },
          { id: "C", x: 5, y: 4 },
          { id: "D", x: 7, y: 8 },
          { id: "E", x: 9, y: 9 }
        ],
        centroids: [{ x: 3, y: 2 }, { x: 5, y: 4 }]
      },
      slide9: {
        points: [
          { id: "A", x: 1, y: 1 },
          { id: "B", x: 1.5, y: 2 },
          { id: "C", x: 3, y: 3.5 },
          { id: "D", x: 5, y: 7 },
          { id: "E", x: 3.5, y: 5 },
          { id: "F", x: 4.5, y: 5 }
        ],
        centroids: [{ x: 1, y: 1 }, { x: 5, y: 7 }]
      },
      mock1: {
        points: [
          { id: "P1", x: 1, y: 1 },
          { id: "P2", x: 1, y: 3 },
          { id: "P3", x: 3, y: 2 },
          { id: "P4", x: 7, y: 7 },
          { id: "P5", x: 9, y: 7 }
        ],
        centroids: [{ x: 1, y: 1 }, { x: 3, y: 2 }]
      },
      mock2: {
        points: [
          { id: "A", x: 0, y: 0 },
          { id: "B", x: 2, y: 0 },
          { id: "C", x: 4, y: 2 },
          { id: "D", x: 8, y: 6 },
          { id: "E", x: 8, y: 8 }
        ],
        centroids: [{ x: 0, y: 0 }, { x: 4, y: 2 }]
      },
      mock3: {
        points: [
          { id: "A", x: 1, y: 2 },
          { id: "B", x: 2, y: 1 },
          { id: "C", x: 2, y: 3 },
          { id: "D", x: 6, y: 6 },
          { id: "E", x: 7, y: 5 },
          { id: "F", x: 8, y: 7 }
        ],
        centroids: [{ x: 1, y: 2 }, { x: 6, y: 6 }]
      }
    };
  }

  init() {
    this.bindNavigation();
    this.renderLessons();
    this.renderReferenceTables();
    this.initLabs();
    this.initScratchpad();
    this.renderQuiz();
    this.updateStats();
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          viewedLessons: Array.isArray(parsed.viewedLessons) ? parsed.viewedLessons : [],
          quizState: parsed.quizState || {}
        };
      }
    } catch (_) {}
    return { viewedLessons: [], quizState: {} };
  }

  saveProgress() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.progress));
    } catch (_) {}
    this.updateStats();
  }

  updateStats() {
    const totalLessons = ICT324_DATA.lessons.length;
    const viewed = this.progress.viewedLessons.length;
    const totalQuiz = ICT324_DATA.quiz.length;
    let mastered = 0;
    let revisit = 0;
    for (const q of ICT324_DATA.quiz) {
      const st = this.progress.quizState[q.id];
      if (st?.mastered) mastered++;
      if (st?.revisit) revisit++;
    }
    const elL = document.getElementById("stat-lessons");
    const elM = document.getElementById("stat-mastered");
    const elR = document.getElementById("stat-revisit");
    const elRF = document.getElementById("revisit-filter-btn");
    if (elL) elL.textContent = `${viewed} / ${totalLessons}`;
    if (elM) elM.textContent = `${mastered} / ${totalQuiz}`;
    if (elR) elR.textContent = String(revisit);
    if (elRF) elRF.textContent = `Revisit List Only (${revisit})`;
    const bar = document.getElementById("mastery-bar");
    if (bar) {
      const pct = Math.round(((viewed + mastered) / (totalLessons + totalQuiz)) * 100);
      bar.style.width = `${pct}%`;
    }
  }

  bindNavigation() {
    document.querySelectorAll(".tabs button[data-view]").forEach(btn => {
      btn.addEventListener("click", () => this.switchView(btn.dataset.view, true));
    });

    document.querySelectorAll("[data-dock-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.switchView(btn.dataset.dockView, true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Auto-collapse sticky exam scope card on narrow phones to prioritize content
    const scopeCard = document.getElementById("exam-scope-card");
    if (scopeCard && window.innerWidth <= 680) {
      scopeCard.removeAttribute("open");
    }

    document.getElementById("dash-btn")?.addEventListener("click", () => {
      this.switchView("lessons", true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("brand-home")?.addEventListener("click", e => {
      e.preventDefault();
      this.switchView("lessons", true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("back-btn")?.addEventListener("click", () => {
      if (this.viewHistory.length > 1) {
        this.viewHistory.pop();
        const prev = this.viewHistory[this.viewHistory.length - 1];
        this.switchView(prev, false);
      } else {
        this.switchView("lessons", false);
      }
    });

    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      this.lang = this.lang === "en" ? "th" : "en";
      this.applyLanguage();
    });

    document.getElementById("reset-progress")?.addEventListener("click", () => {
      this.progress = { viewedLessons: [], quizState: {} };
      this.saveProgress();
      this.renderLessons();
      this.renderQuiz();
    });

    document.getElementById("print-blank")?.addEventListener("click", () => this.printWorksheet(false));
    document.getElementById("print-key")?.addEventListener("click", () => this.printWorksheet(true));
  }

  switchView(viewName, recordHistory = true) {
    this.activeView = viewName;
    if (recordHistory && this.viewHistory[this.viewHistory.length - 1] !== viewName) {
      this.viewHistory.push(viewName);
    }
    document.querySelectorAll(".tabs button[data-view]").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelectorAll("[data-dock-view]").forEach(b => {
      b.classList.toggle("active", b.dataset.dockView === viewName);
    });
    document.querySelectorAll("section.view").forEach(sec => {
      sec.hidden = sec.id !== `view-${viewName}`;
    });
  }

  applyLanguage() {
    const dict = ICT324_DATA.i18n[this.lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });
  }

  // ---- MICRO-LESSONS ----
  renderLessons() {
    const nav = document.getElementById("lesson-nav");
    if (!nav) return;
    nav.innerHTML = "";
    ICT324_DATA.lessons.forEach(lesson => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isViewed = this.progress.viewedLessons.includes(lesson.id);
      if (lesson.id === this.activeLessonId) btn.classList.add("active");
      if (isViewed) btn.classList.add("viewed");
      btn.innerHTML = `<span class="nav-day">${lesson.day} ${isViewed ? "✓" : ""}</span><span>${lesson.title}</span>`;
      btn.addEventListener("click", () => {
        this.activeLessonId = lesson.id;
        this.markLessonViewed(lesson.id);
        this.renderLessons();
      });
      nav.appendChild(btn);
    });
    this.markLessonViewed(this.activeLessonId);
    this.renderActiveLesson();
  }

  markLessonViewed(id) {
    if (!this.progress.viewedLessons.includes(id)) {
      this.progress.viewedLessons.push(id);
      this.saveProgress();
    }
  }

  renderActiveLesson() {
    const container = document.getElementById("lesson-content");
    const idx = ICT324_DATA.lessons.findIndex(l => l.id === this.activeLessonId);
    const lesson = ICT324_DATA.lessons[idx] || ICT324_DATA.lessons[0];
    if (!container || !lesson) return;

    let tableHtml = "";
    if (lesson.table) {
      const ths = lesson.table.headers.map(h => `<th>${h}</th>`).join("");
      const trs = lesson.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("");
      tableHtml = `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
    }

    let calloutHtml = "";
    if (lesson.callout) {
      calloutHtml = `<div class="callout ${lesson.callout.type}"><strong>${lesson.callout.title}:</strong> ${lesson.callout.text}</div>`;
    }

    let resourcesHtml = "";
    if (Array.isArray(lesson.resources) && lesson.resources.length > 0) {
      resourcesHtml = `
        <h3>Curated Internet Study Resources</h3>
        <ul class="key-list">${lesson.resources.map(r => `<li><a href="${r.url}" target="_blank" rel="noopener">${r.label} ↗</a></li>`).join("")}</ul>
      `;
    }

    const prevLesson = idx > 0 ? ICT324_DATA.lessons[idx - 1] : null;
    const nextLesson = idx < ICT324_DATA.lessons.length - 1 ? ICT324_DATA.lessons[idx + 1] : null;

    container.innerHTML = `
      <article class="panel">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
          <span class="tag cyan">${lesson.day}</span>
          <span class="tag">${lesson.slideRef}</span>
        </div>
        <h2 style="margin-top:.5rem">${lesson.title}</h2>
        <p class="muted"><strong>Objective:</strong> ${lesson.objective}</p>
        <p>${lesson.summary}</p>
        <h3>Key Exam Concepts</h3>
        <ul class="key-list">${lesson.keyPoints.map(p => `<li>${p}</li>`).join("")}</ul>
        ${tableHtml}
        ${resourcesHtml}
        ${calloutHtml}
        <div style="display:flex;justify-content:space-between;margin-top:1.2rem;flex-wrap:wrap;gap:.5rem">
          <button type="button" class="small" id="prev-lesson-btn" ${prevLesson ? "" : "disabled"}>← Previous Lesson</button>
          <button type="button" class="small primary" id="jump-quiz-btn">Practice ${lesson.day} Quiz →</button>
          <button type="button" class="small" id="next-lesson-btn" ${nextLesson ? "" : "disabled"}>Next Lesson →</button>
        </div>
      </article>
    `;

    document.getElementById("prev-lesson-btn")?.addEventListener("click", () => {
      if (prevLesson) { this.activeLessonId = prevLesson.id; this.renderLessons(); }
    });
    document.getElementById("next-lesson-btn")?.addEventListener("click", () => {
      if (nextLesson) { this.activeLessonId = nextLesson.id; this.renderLessons(); }
    });
    document.getElementById("jump-quiz-btn")?.addEventListener("click", () => {
      this.activeQuizDay = lesson.day;
      this.switchView("quiz", true);
      this.syncQuizFilterButtons();
      this.renderQuiz();
    });
  }

  // ---- INTERACTIVE LABS ----
  initLabs() {
    document.querySelectorAll(".lab-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeLab = btn.dataset.lab;
        document.querySelectorAll(".lab-tab").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".lab-pane").forEach(p => { p.hidden = p.id !== `lab-${this.activeLab}`; });
      });
    });

    // Lab 1: RFM
    ["rfm-r", "rfm-f", "rfm-m"].forEach(id => document.getElementById(id)?.addEventListener("input", () => this.updateRFMLab()));
    document.querySelectorAll("[data-rfm-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [r, f, m] = btn.dataset.rfmPreset.split(",");
        document.getElementById("rfm-r").value = r;
        document.getElementById("rfm-f").value = f;
        document.getElementById("rfm-m").value = m;
        this.updateRFMLab();
      });
    });
    this.updateRFMLab();

    // Lab 2: Confusion Matrix + Cost/Weights/SMOTE
    ["cm-tp", "cm-fp", "cm-fn", "cm-tn"].forEach(id => document.getElementById(id)?.addEventListener("input", () => this.updateConfusionLab()));
    document.querySelectorAll("[data-cm-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [tp, fp, fn, tn] = btn.dataset.cmPreset.split(",");
        document.getElementById("cm-tp").value = tp;
        document.getElementById("cm-fp").value = fp;
        document.getElementById("cm-fn").value = fn;
        document.getElementById("cm-tn").value = tn;
        this.updateConfusionLab();
      });
    });
    ["cost-fp", "cost-fn", "cw-pos", "cw-neg", "sm-a", "sm-b", "sm-l"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", () => this.updateImbalanceLab());
    });
    this.updateConfusionLab();
    this.updateImbalanceLab();

    // Lab 3: Entropy & Info Gain
    document.getElementById("ig-input")?.addEventListener("input", () => this.updateEntropyLab());
    document.querySelectorAll("[data-ig-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("ig-input").value = this.igPresets[btn.dataset.igPreset];
        this.updateEntropyLab();
      });
    });
    this.updateEntropyLab();

    // Lab 4: Naive Bayes
    document.querySelectorAll("[data-nb-dataset]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.nbDatasetKey = btn.dataset.nbDataset;
        document.querySelectorAll("[data-nb-dataset]").forEach(b => b.classList.toggle("active", b === btn));
        this.renderNBControls();
      });
    });
    document.getElementById("nb-laplace")?.addEventListener("change", () => this.updateNBLab());
    this.renderNBControls();

    // Lab 5: k-NN, Nested CV, Paired t-Test
    ["knn-q-age", "knn-q-inc", "knn-a-age", "knn-a-inc", "knn-b-age", "knn-b-inc"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", () => this.updateKNNLab());
    });
    ["ncv-grid", "ncv-in", "ncv-out"].forEach(id => document.getElementById(id)?.addEventListener("input", () => this.updateNestedCVLab()));
    ["sig-z", "sig-thr"].forEach(id => document.getElementById(id)?.addEventListener("input", () => this.updateSigmoidLab()));
    ["tt-dbar", "tt-s", "tt-k"].forEach(id => document.getElementById(id)?.addEventListener("input", () => this.updateTTestLab()));
    this.updateKNNLab();
    this.updateNestedCVLab();
    this.updateSigmoidLab();
    this.updateTTestLab();

    // Lab 6: Clustering (k-Means by Hand + Full Solver + Hierarchical)
    const setKmMode = mode => {
      this.kmMode = mode;
      document.getElementById("km-mode-hand")?.classList.toggle("active", mode === "hand");
      document.getElementById("km-mode-solve")?.classList.toggle("active", mode === "solve");
      const handStage = document.getElementById("km-hand-stage");
      const solveOut = document.getElementById("km-output");
      if (handStage) handStage.hidden = mode !== "hand";
      if (solveOut) solveOut.hidden = mode !== "solve";
      this.updateKMeansLab();
    };
    document.getElementById("km-mode-hand")?.addEventListener("click", () => setKmMode("hand"));
    document.getElementById("km-mode-solve")?.addEventListener("click", () => setKmMode("solve"));

    document.querySelectorAll("[data-km-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.kmPresetKey = btn.dataset.kmPreset;
        document.querySelectorAll("[data-km-preset]").forEach(b => b.classList.toggle("active", b === btn));
        this.loadKMeansDataset(this.kmPresets[this.kmPresetKey]);
      });
    });

    document.getElementById("km-random-btn")?.addEventListener("click", () => {
      document.querySelectorAll("[data-km-preset]").forEach(b => b.classList.remove("active"));
      this.loadKMeansDataset(this.generateRandomKMeans());
    });

    document.getElementById("km-apply-custom")?.addEventListener("click", () => {
      const parsed = this.parseCustomKMeans();
      if (parsed) {
        document.querySelectorAll("[data-km-preset]").forEach(b => b.classList.remove("active"));
        this.loadKMeansDataset(parsed);
      }
    });

    document.querySelectorAll("[data-hc-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-hc-preset]").forEach(b => b.classList.toggle("active", b === btn));
        document.getElementById("hc-input").value = btn.dataset.hcPreset === "worksheet" ? "1, 2, 4, 8, 13" : "1, 2, 6, 8, 15";
        this.updateHierarchicalLab();
      });
    });
    document.getElementById("hc-input")?.addEventListener("input", () => this.updateHierarchicalLab());
    this.loadKMeansDataset(this.kmPresets[this.kmPresetKey]);
    this.updateHierarchicalLab();
  }

  updateRFMLab() {
    const r = document.getElementById("rfm-r").value;
    const f = document.getElementById("rfm-f").value;
    const m = document.getElementById("rfm-m").value;
    const res = DataMiningEngine.computeRFM(r, f, m, false);
    document.getElementById("rfm-output").innerHTML = `
      <div class="grid-3">
        <div class="metric-card"><div class="m-label">3-Digit RFM Score</div><div class="m-val">${res.code}</div><div class="m-sub">R=${res.R} (from 6−${res.rawRecencyBin}), F=${res.F}, M=${res.M}</div></div>
        <div class="metric-card"><div class="m-label">Assigned Segment</div><div class="m-val" style="color:var(--mint)">${res.segment}</div><div class="m-sub">Top-to-bottom rule match</div></div>
        <div class="metric-card"><div class="m-label">Recommended Action</div><div style="font-size:.9rem;margin-top:.3rem">${res.action}</div></div>
      </div>
      <div class="step-box">Formula: ${res.formula}</div>
    `;
  }

  updateConfusionLab() {
    const tp = document.getElementById("cm-tp").value;
    const fp = document.getElementById("cm-fp").value;
    const fn = document.getElementById("cm-fn").value;
    const tn = document.getElementById("cm-tn").value;
    const m = DataMiningEngine.computeConfusionMetrics(tp, fp, fn, tn);
    const pct = v => `${(v * 100).toFixed(1)}%`;

    document.getElementById("cm-output").innerHTML = `
      <div class="grid-4">
        <div class="metric-card"><div class="m-label">Accuracy</div><div class="m-val">${pct(m.accuracy)}</div><div class="m-sub">Baseline: ${pct(m.baselineAcc)}</div></div>
        <div class="metric-card"><div class="m-label">Precision (Pos)</div><div class="m-val" style="color:var(--lavender)">${pct(m.precision)}</div><div class="m-sub">${m.TP} / (${m.TP}+${m.FP})</div></div>
        <div class="metric-card"><div class="m-label">Recall / TPR</div><div class="m-val" style="color:var(--mint)">${pct(m.recall)}</div><div class="m-sub">${m.TP} / (${m.TP}+${m.FN})</div></div>
        <div class="metric-card"><div class="m-label">F1-Measure</div><div class="m-val" style="color:var(--butter)">${pct(m.f1)}</div><div class="m-sub">FPR = ${pct(m.fpr)}</div></div>
      </div>
      <div class="step-box">Total = ${m.total} (Actual +: ${m.actualPos}, Actual −: ${m.actualNeg})
Accuracy  = (${m.TP} + ${m.TN}) / ${m.total} = ${pct(m.accuracy)}  (Lazy Majority Baseline = ${pct(m.baselineAcc)})
Precision = ${m.TP} / (${m.TP} + ${m.FP}) = ${pct(m.precision)}   |   Neg Precision = ${pct(m.negPrecision)}
Recall    = ${m.TP} / (${m.TP} + ${m.FN}) = ${pct(m.recall)}   |   Neg Recall    = ${pct(m.negRecall)}
F1        = 2 · P · R / (P + R) = ${pct(m.f1)}   |   FPR = ${m.FP}/(${m.FP}+${m.TN}) = ${pct(m.fpr)}</div>
    `;
  }

  updateImbalanceLab() {
    const cfp = document.getElementById("cost-fp").value;
    const cfn = document.getElementById("cost-fn").value;
    const thr = DataMiningEngine.computeCostThreshold(cfp, cfn);
    document.getElementById("cost-output").textContent =
      `threshold = ${cfp} / (${cfp} + ${cfn}) = ${thr.toFixed(3)}\nFlag positive when P >= ${thr.toFixed(3)}`;

    const pos = document.getElementById("cw-pos").value;
    const neg = document.getElementById("cw-neg").value;
    const cw = DataMiningEngine.computeClassWeights(pos, neg);
    document.getElementById("cw-output").textContent =
      `n = ${cw.total}\nw(+) = ${cw.wPos.toFixed(3)}  |  w(−) = ${cw.wNeg.toFixed(3)}\nMiss hurts ${cw.ratio.toFixed(2)}× as much as FP`;

    const parsePt = s => String(s).split(",").map(v => Number(v.trim()) || 0);
    const a = parsePt(document.getElementById("sm-a").value);
    const b = parsePt(document.getElementById("sm-b").value);
    const lam = Number(document.getElementById("sm-l").value) || 0;
    const pt = DataMiningEngine.computeSMOTE(a, b, lam);
    document.getElementById("smote-output").textContent =
      `new = (${a.join(", ")}) + ${lam}·(${b.map((v, i) => (v - a[i]).toFixed(1)).join(", ")})\n    = (${pt.map(v => v.toFixed(2)).join(", ")})`;
  }

  updateEntropyLab() {
    const raw = document.getElementById("ig-input").value.trim().split("\n").filter(Boolean);
    const branches = raw.map((line, i) => {
      const [namePart, countsPart] = line.includes(":") ? line.split(":") : [`Branch ${i + 1}`, line];
      const counts = (countsPart || "").split(",").map(x => Number(x.trim()) || 0);
      return { name: namePart.trim(), counts: counts.length >= 2 ? counts : [0, 0] };
    });
    const res = DataMiningEngine.informationGain(branches);
    const branchLines = res.branches.map(b =>
      `  ${b.name.padEnd(12)} [${b.counts.join(", ")}] (n=${b.size}): H = ${b.entropy.toFixed(3)} bits  →  weight ${b.size}/${res.totalSamples} · ${b.entropy.toFixed(3)} = ${(b.weight * b.entropy).toFixed(3)}`
    ).join("\n");

    document.getElementById("ig-output").innerHTML = `
      <div class="grid-3">
        <div class="metric-card"><div class="m-label">Parent Entropy H(D)</div><div class="m-val">${res.parentEntropy.toFixed(3)}</div><div class="m-sub">Counts [${res.parentCounts.join(", ")}], n=${res.totalSamples}</div></div>
        <div class="metric-card"><div class="m-label">Weighted Info After</div><div class="m-val" style="color:var(--lavender)">${res.weightedEntropy.toFixed(3)}</div><div class="m-sub">bits</div></div>
        <div class="metric-card"><div class="m-label">Information Gain</div><div class="m-val" style="color:var(--mint)">${res.gain.toFixed(3)}</div><div class="m-sub">H(D) − Info_after</div></div>
      </div>
      <div class="step-box">Before split: H([${res.parentCounts.join(", ")}]) = ${res.parentEntropy.toFixed(3)} bits\nBranches:\n${branchLines}\nInfo after = ${res.weightedEntropy.toFixed(3)} bits\nGain = ${res.parentEntropy.toFixed(3)} − ${res.weightedEntropy.toFixed(3)} = ${res.gain.toFixed(3)} bits</div>
    `;
  }

  renderNBControls() {
    const ds = this.nbDatasets[this.nbDatasetKey];
    const controls = document.getElementById("nb-controls");
    const presets = document.getElementById("nb-presets");
    controls.innerHTML = "";
    for (const [attr, vals] of Object.entries(ds.attributes)) {
      const div = document.createElement("div");
      const options = Object.keys(vals).map(v => `<option value="${v}">${v}</option>`).join("");
      div.innerHTML = `<label for="nb-attr-${attr}">${attr}</label><select id="nb-attr-${attr}" data-nb-attr="${attr}">${options}</select>`;
      controls.appendChild(div);
    }
    controls.querySelectorAll("select").forEach(sel => sel.addEventListener("change", () => this.updateNBLab()));

    presets.innerHTML = "";
    ds.presets.forEach(p => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "small";
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        for (const [k, v] of Object.entries(p.sample)) {
          const el = document.getElementById(`nb-attr-${k}`);
          if (el) el.value = v;
        }
        this.updateNBLab();
      });
      presets.appendChild(btn);
    });

    // Load first preset
    const first = ds.presets[0].sample;
    for (const [k, v] of Object.entries(first)) {
      const el = document.getElementById(`nb-attr-${k}`);
      if (el) el.value = v;
    }
    this.updateNBLab();
  }

  updateNBLab() {
    const ds = this.nbDatasets[this.nbDatasetKey];
    const useLaplace = document.getElementById("nb-laplace").checked;
    const sample = {};
    document.querySelectorAll("[data-nb-attr]").forEach(sel => {
      sample[sel.dataset.nbAttr] = sel.value;
    });
    const res = DataMiningEngine.naiveBayesPredict(ds, sample, useLaplace);

    const lines = ds.classes.map(cls => {
      const c = res.classes[cls];
      const fracs = c.terms.map(t => `${t.num}/${t.den}`).join(" × ");
      return `Class "${cls.toUpperCase()}":\n  Likelihood = ${fracs} = ${c.likelihood.toFixed(4)}\n  Normalized P(${cls}) = ${c.likelihood.toFixed(4)} / ${res.sumLikelihood.toFixed(4)} = ${(c.posterior * 100).toFixed(1)}% (${c.posterior.toFixed(2)})`;
    }).join("\n\n");

    document.getElementById("nb-output").innerHTML = `
      <div class="grid-3">
        <div class="metric-card"><div class="m-label">Predicted Class</div><div class="m-val" style="color:var(--mint)">${res.predicted.toUpperCase()}</div><div class="m-sub">${useLaplace ? "Laplace (+1) ON" : "No Laplace (raw counts)"}</div></div>
        <div class="metric-card"><div class="m-label">P(Yes)</div><div class="m-val">${(res.classes.yes.posterior * 100).toFixed(1)}%</div><div class="m-sub">L = ${res.classes.yes.likelihood.toFixed(4)}</div></div>
        <div class="metric-card"><div class="m-label">P(No)</div><div class="m-val" style="color:var(--lavender)">${(res.classes.no.posterior * 100).toFixed(1)}%</div><div class="m-sub">L = ${res.classes.no.likelihood.toFixed(4)}</div></div>
      </div>
      <div class="step-box">${lines}</div>
    `;
  }

  updateKNNLab() {
    const q = [Number(document.getElementById("knn-q-age").value), Number(document.getElementById("knn-q-inc").value)];
    const a = [Number(document.getElementById("knn-a-age").value), Number(document.getElementById("knn-a-inc").value)];
    const b = [Number(document.getElementById("knn-b-age").value), Number(document.getElementById("knn-b-inc").value)];

    const rawA = DataMiningEngine.euclideanDistance(q, a);
    const rawB = DataMiningEngine.euclideanDistance(q, b);
    const qn = [DataMiningEngine.minMaxScale(q[0], 20, 70), DataMiningEngine.minMaxScale(q[1], 20000, 100000)];
    const an = [DataMiningEngine.minMaxScale(a[0], 20, 70), DataMiningEngine.minMaxScale(a[1], 20000, 100000)];
    const bn = [DataMiningEngine.minMaxScale(b[0], 20, 70), DataMiningEngine.minMaxScale(b[1], 20000, 100000)];
    const normA = DataMiningEngine.euclideanDistance(qn, an);
    const normB = DataMiningEngine.euclideanDistance(qn, bn);

    document.getElementById("knn-output").textContent =
      `RAW Euclidean:\n  d(Query, A) = ${rawA.toFixed(2)}\n  d(Query, B) = ${rawB.toFixed(2)}  → Nearest: ${rawA < rawB ? "A" : "B"}\n\n` +
      `MIN-MAX Normalized (Age 20–70, Inc 20k–100k):\n` +
      `  Query=(${qn[0].toFixed(2)}, ${qn[1].toFixed(4)})  A=(${an[0].toFixed(2)}, ${an[1].toFixed(4)})  B=(${bn[0].toFixed(2)}, ${bn[1].toFixed(4)})\n` +
      `  d_norm(A) = ${normA.toFixed(3)}  |  d_norm(B) = ${normB.toFixed(3)}  → Nearest: ${normA < normB ? "A" : "B"}`;
  }

  updateNestedCVLab() {
    const grids = document.getElementById("ncv-grid").value.split(",").map(x => Number(x.trim()) || 1);
    const kIn = Number(document.getElementById("ncv-in").value) || 5;
    const kOut = Number(document.getElementById("ncv-out").value) || 10;
    const r = DataMiningEngine.computeNestedCVFits(grids, kIn, kOut);
    document.getElementById("ncv-output").textContent =
      `Combinations = ${grids.join(" × ")} = ${r.combos}\n` +
      `Per outer fold = ${r.combos} × ${r.kIn} = ${r.perOuterFold} (+1 refit)\n` +
      `Total fits = ${r.totalInnerFits} inner fits (+${r.refits} refits = ${r.totalWithRefits})`;
  }

  updateSigmoidLab() {
    const zEl = document.getElementById("sig-z");
    const tEl = document.getElementById("sig-thr");
    const out = document.getElementById("sig-output");
    if (!zEl || !tEl || !out) return;
    const z = Number(zEl.value) || 0;
    const thr = Number(tEl.value) || 0.5;
    const p = DataMiningEngine.sigmoid(z);
    out.textContent = `σ(${z}) = 1 / (1 + e^(${(-z).toFixed(2)})) = ${p.toFixed(4)} (${(p * 100).toFixed(1)}%)\nPrediction (thr ${thr}): ${p >= thr ? "POSITIVE (1)" : "NEGATIVE (0)"}`;
  }

  updateTTestLab() {
    const dBar = document.getElementById("tt-dbar").value;
    const s = document.getElementById("tt-s").value;
    const k = document.getElementById("tt-k").value;
    const r = DataMiningEngine.computePairedTTest(dBar, s, k, 2.262);
    document.getElementById("tt-output").textContent =
      `SE = ${r.stdDiff} / √${r.folds} = ${r.se.toFixed(3)}\n` +
      `t  = ${r.meanDiff} / ${r.se.toFixed(3)} = ${r.tStat.toFixed(2)} (df=${r.df}, crit=${r.criticalT})\n` +
      `Verdict: ${r.verdict}`;
  }

  parseNumOrFrac(raw) {
    const s = String(raw ?? "").trim();
    if (!s) return NaN;
    if (s.includes("/")) {
      const [num, den] = s.split("/").map(Number);
      if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) return num / den;
      return NaN;
    }
    return Number(s);
  }

  generateRandomKMeans() {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const bx = rand(1, 3), by = rand(1, 3);
    const tx = rand(7, 9), ty = rand(6, 9);
    const pts = [
      { id: "A", x: bx, y: by },
      { id: "B", x: bx + rand(0, 1), y: by + rand(1, 2) },
      { id: "C", x: bx + 2, y: by + rand(1, 2) },
      { id: "D", x: tx - rand(0, 1), y: ty - rand(0, 1) },
      { id: "E", x: tx + rand(0, 1), y: ty + rand(0, 1) }
    ];
    return {
      points: pts,
      centroids: [{ x: pts[0].x, y: pts[0].y }, { x: pts[2].x, y: pts[2].y }]
    };
  }

  parseCustomKMeans() {
    const rawPts = (document.getElementById("km-custom-pts")?.value || "").trim().split("\n").filter(Boolean);
    const points = [];
    rawPts.forEach((line, idx) => {
      const [idPart, coordPart] = line.includes(":") ? line.split(":") : [String.fromCharCode(65 + idx), line];
      const [x, y] = (coordPart || "").split(",").map(v => Number(v.trim()));
      if (Number.isFinite(x) && Number.isFinite(y)) {
        points.push({ id: idPart.trim() || `P${idx + 1}`, x, y });
      }
    });
    const parsePair = str => {
      const [x, y] = String(str || "").split(",").map(v => Number(v.trim()));
      return (Number.isFinite(x) && Number.isFinite(y)) ? { x, y } : null;
    };
    const c1 = parsePair(document.getElementById("km-custom-c1")?.value);
    const c2 = parsePair(document.getElementById("km-custom-c2")?.value);
    if (points.length < 3 || !c1 || !c2) return null;
    return { points, centroids: [c1, c2] };
  }

  loadKMeansDataset(dataset) {
    this.kmCurrentData = {
      points: dataset.points.map(p => ({ ...p })),
      centroids: dataset.centroids.map(c => ({ ...c }))
    };
    this.kmIterIndex = 0;
    this.kmStep1Done = false;
    this.kmStep2Done = false;

    const ptsEl = document.getElementById("km-custom-pts");
    const c1El = document.getElementById("km-custom-c1");
    const c2El = document.getElementById("km-custom-c2");
    if (ptsEl) ptsEl.value = this.kmCurrentData.points.map(p => `${p.id}: ${p.x}, ${p.y}`).join("\n");
    if (c1El) c1El.value = `${this.kmCurrentData.centroids[0].x}, ${this.kmCurrentData.centroids[0].y}`;
    if (c2El) c2El.value = `${this.kmCurrentData.centroids[1].x}, ${this.kmCurrentData.centroids[1].y}`;
    this.updateKMeansLab();
  }

  renderKMeansSVG(preset, res, activeIt) {
    const w = 380, h = 240, pad = 34;
    const xs = preset.points.map(p => p.x);
    const ys = preset.points.map(p => p.y);
    const maxX = Math.max(...xs, 6) + 1.5;
    const maxY = Math.max(...ys, 6) + 1.5;
    const sx = x => pad + (x / maxX) * (w - pad * 1.6);
    const sy = y => h - pad - (y / maxY) * (h - pad * 1.6);

    const colors = { 1: "#ffb3c1", 2: "#95e8c8" };
    const showAssigned = this.kmMode === "solve" || this.kmStep1Done;
    const displayAssignments = this.kmMode === "solve" ? res.finalAssignments : activeIt.assignments;
    const displayCentroids = this.kmMode === "solve"
      ? res.finalCentroids
      : (this.kmStep2Done ? activeIt.newCentroids : activeIt.startCentroids);

    let svg = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="230" role="img" aria-label="k-Means 2D scatter plot">`;
    svg += `<line x1="${pad}" y1="${h - pad}" x2="${w - 15}" y2="${h - pad}" stroke="#41395c" stroke-width="1.5"/>`;
    svg += `<line x1="${pad}" y1="${h - pad}" x2="${pad}" y2="15" stroke="#41395c" stroke-width="1.5"/>`;

    displayAssignments.forEach(pt => {
      const cx = sx(pt.x), cy = sy(pt.y);
      const fill = showAssigned ? colors[pt.cluster] : "#cbb9ff";
      svg += `<circle cx="${cx}" cy="${cy}" r="6" fill="${fill}" />`;
      svg += `<text x="${cx + 9}" y="${cy + 4}" fill="#f4f0fb" font-size="11" font-family="JetBrains Mono,monospace">${pt.id}(${pt.x},${pt.y})</text>`;
    });
    displayCentroids.forEach((c, idx) => {
      const cx = sx(c.x), cy = sy(c.y);
      svg += `<rect x="${cx - 5.5}" y="${cy - 5.5}" width="11" height="11" fill="none" stroke="#ffe69a" stroke-width="2.2" transform="rotate(45 ${cx} ${cy})"/>`;
      svg += `<text x="${cx - 18}" y="${cy - 10}" fill="#ffe69a" font-size="10" font-family="JetBrains Mono,monospace">C${idx + 1}(${Number(c.x).toFixed(2).replace(/\.00$/, "")},${Number(c.y).toFixed(2).replace(/\.00$/, "")})</text>`;
    });
    svg += `</svg>`;
    const svgEl = document.getElementById("km-svg");
    if (svgEl) svgEl.innerHTML = svg;
  }

  updateKMeansLab() {
    const preset = this.kmCurrentData || this.kmPresets[this.kmPresetKey];
    const res = DataMiningEngine.runKMeans2D(preset.points, preset.centroids);
    const activeIt = res.iterations[Math.min(this.kmIterIndex, res.iterations.length - 1)];

    this.renderKMeansSVG(preset, res, activeIt);

    // Auto-solution full text log (with BOTH d² and d!)
    let log = "";
    res.iterations.forEach(it => {
      log += `--- Iteration ${it.iteration} ---\n`;
      log += `Start centroids: C1(${it.startCentroids[0].x.toFixed(2)}, ${it.startCentroids[0].y.toFixed(2)}), C2(${it.startCentroids[1].x.toFixed(2)}, ${it.startCentroids[1].y.toFixed(2)})\n`;
      it.assignments.forEach(a => {
        const d1sq = Math.pow(a.distances[0], 2);
        const d2sq = Math.pow(a.distances[1], 2);
        log += `  ${a.id}(${a.x},${a.y}): d1²=${d1sq.toFixed(2)} (d=${a.distances[0].toFixed(2)}), d2²=${d2sq.toFixed(2)} (d=${a.distances[1].toFixed(2)}) → C${a.cluster}\n`;
      });
      log += `New centroids: C1(${it.newCentroids[0].x.toFixed(2)}, ${it.newCentroids[0].y.toFixed(2)}) {${(it.newCentroids[0].members || []).join(",")}} | C2(${it.newCentroids[1].x.toFixed(2)}, ${it.newCentroids[1].y.toFixed(2)}) {${(it.newCentroids[1].members || []).join(",")}}\n\n`;
    });
    log += `Converged: ${res.converged ? "YES (no point changed cluster)" : "NO"}\n`;
    log += `Silhouette Scores (avg = ${res.avgSilhouette.toFixed(2)}):\n`;
    res.silhouettes.forEach(s => {
      log += `  ${s.id} (C${s.cluster}): a=${s.a.toFixed(2)}, b=${s.b.toFixed(2)} → s = ${s.s.toFixed(2)}\n`;
    });
    document.getElementById("km-output").textContent = log;

    if (this.kmMode === "hand") {
      this.renderKMeansByHand(res, activeIt);
    }
  }

  renderKMeansByHand(res, it) {
    const stage = document.getElementById("km-hand-stage");
    if (!stage) return;
    const c1 = it.startCentroids[0];
    const c2 = it.startCentroids[1];
    const fmt = v => Number(v.toFixed(2)).toString();
    const isFinalCheck = this.kmIterIndex === res.iterations.length - 1;

    const rowsHtml = it.assignments.map((a, idx) => `
      <tr>
        <td><strong>${a.id}</strong>(${a.x},${a.y})</td>
        <td><input type="text" inputmode="decimal" class="km-mini-input" id="km-d1-${idx}" placeholder="d1²"></td>
        <td><input type="text" inputmode="decimal" class="km-mini-input" id="km-d2-${idx}" placeholder="d2²"></td>
        <td>
          <select class="km-pick-select" id="km-cl-${idx}">
            <option value="">?</option>
            <option value="1">C1</option>
            <option value="2">C2</option>
          </select>
        </td>
      </tr>
    `).join("");

    stage.innerHTML = `
      <div class="km-hand-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.4rem">
          <span class="tag cyan">Iteration ${it.iteration} of ${res.iterations.length}</span>
          <span class="tag amber">C1(${fmt(c1.x)}, ${fmt(c1.y)}) · C2(${fmt(c2.x)}, ${fmt(c2.y)})</span>
        </div>
        <p class="muted" style="font-size:.86rem;margin:.45rem 0">
          <strong>Step 1 · Assign Points:</strong> Compute squared distances <code>d² = (x−cx)² + (y−cy)²</code> (no √ needed!) and pick the nearer cluster.
        </p>
        <div class="table-wrap">
          <table class="km-hand-table">
            <thead><tr><th>Point</th><th>d1² to C1</th><th>d2² to C2</th><th>Cluster</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <div style="display:flex;gap:.45rem;flex-wrap:wrap;margin-top:.55rem">
          <button type="button" class="small primary" id="km-check-s1">Check Step 1</button>
          <button type="button" class="small" id="km-fill-s1">Fill / Hint Step 1</button>
        </div>
        <div id="km-s1-msg" style="margin-top:.55rem;font-size:.88rem"></div>
      </div>

      <div class="km-hand-card" id="km-step2-card">
        <p class="muted" style="font-size:.86rem;margin:0 0 .5rem">
          <strong>Step 2 · Move Centroids (Means):</strong> Average the x and y coordinates of each cluster (decimals like <code>1.67</code> or fractions like <code>5/3</code> both work!).
        </p>
        <div class="grid-2" style="gap:.6rem">
          <div>
            <label>New C1 (x, y)</label>
            <div style="display:flex;gap:.4rem">
              <input type="text" class="km-mini-input" id="km-nc1-x" placeholder="x">
              <input type="text" class="km-mini-input" id="km-nc1-y" placeholder="y">
            </div>
          </div>
          <div>
            <label>New C2 (x, y)</label>
            <div style="display:flex;gap:.4rem">
              <input type="text" class="km-mini-input" id="km-nc2-x" placeholder="x">
              <input type="text" class="km-mini-input" id="km-nc2-y" placeholder="y">
            </div>
          </div>
        </div>
        <div style="display:flex;gap:.45rem;flex-wrap:wrap;margin-top:.65rem;align-items:center">
          <button type="button" class="small primary" id="km-check-s2">Check Centroids</button>
          <button type="button" class="small" id="km-fill-s2">Fill / Hint Step 2</button>
          ${!isFinalCheck
            ? `<button type="button" class="small mint-btn" id="km-next-iter" ${this.kmStep2Done ? "" : "disabled"}>Next Iteration (${it.iteration + 1}) →</button>`
            : `<button type="button" class="small" id="km-restart-iter">↻ Restart Iteration 1</button>`}
        </div>
        <div id="km-s2-msg" style="margin-top:.55rem;font-size:.88rem"></div>
      </div>
    `;

    const checkStep1 = () => {
      let allOk = true;
      it.assignments.forEach((a, idx) => {
        const exp1 = Math.pow(a.distances[0], 2);
        const exp2 = Math.pow(a.distances[1], 2);
        const i1 = document.getElementById(`km-d1-${idx}`);
        const i2 = document.getElementById(`km-d2-${idx}`);
        const sel = document.getElementById(`km-cl-${idx}`);

        const v1 = this.parseNumOrFrac(i1.value);
        const v2 = this.parseNumOrFrac(i2.value);
        const ok1 = Number.isFinite(v1) && Math.abs(v1 - exp1) <= 0.08;
        const ok2 = Number.isFinite(v2) && Math.abs(v2 - exp2) <= 0.08;
        const okC = Number(sel.value) === a.cluster;

        i1.classList.toggle("ok", ok1); i1.classList.toggle("err", !ok1);
        i2.classList.toggle("ok", ok2); i2.classList.toggle("err", !ok2);
        sel.classList.toggle("ok", okC); sel.classList.toggle("err", !okC);
        if (!ok1 || !ok2 || !okC) allOk = false;
      });

      const msg = document.getElementById("km-s1-msg");
      if (allOk) {
        this.kmStep1Done = true;
        this.renderKMeansSVG(this.kmCurrentData || this.kmPresets[this.kmPresetKey], res, it);
        const m1 = (it.newCentroids[0].members || []).join(", ");
        const m2 = (it.newCentroids[1].members || []).join(", ");
        msg.innerHTML = `<div class="explain-box ok"><strong>Step 1 Correct!</strong> C1 = {${m1}}, C2 = {${m2}}.${isFinalCheck ? " <strong>No point changed cluster — CONVERGED!</strong>" : " Now compute the new centroids in Step 2!"}</div>`;
      } else {
        msg.innerHTML = `<div class="explain-box err">Some values are off (highlighted in red). Remember: <code>d² = (x − cx)² + (y − cy)²</code>, then pick the smaller one.</div>`;
      }
    };

    const fillStep1 = () => {
      it.assignments.forEach((a, idx) => {
        document.getElementById(`km-d1-${idx}`).value = fmt(Math.pow(a.distances[0], 2));
        document.getElementById(`km-d2-${idx}`).value = fmt(Math.pow(a.distances[1], 2));
        document.getElementById(`km-cl-${idx}`).value = String(a.cluster);
      });
      checkStep1();
    };

    const checkStep2 = () => {
      const nc1 = it.newCentroids[0];
      const nc2 = it.newCentroids[1];
      const fields = [
        { el: document.getElementById("km-nc1-x"), exp: nc1.x },
        { el: document.getElementById("km-nc1-y"), exp: nc1.y },
        { el: document.getElementById("km-nc2-x"), exp: nc2.x },
        { el: document.getElementById("km-nc2-y"), exp: nc2.y }
      ];
      let allOk = true;
      fields.forEach(f => {
        const val = this.parseNumOrFrac(f.el.value);
        const ok = Number.isFinite(val) && Math.abs(val - f.exp) <= 0.04;
        f.el.classList.toggle("ok", ok);
        f.el.classList.toggle("err", !ok);
        if (!ok) allOk = false;
      });
      const msg = document.getElementById("km-s2-msg");
      if (allOk) {
        this.kmStep2Done = true;
        this.renderKMeansSVG(this.kmCurrentData || this.kmPresets[this.kmPresetKey], res, it);
        const nextBtn = document.getElementById("km-next-iter");
        if (nextBtn) nextBtn.disabled = false;
        msg.innerHTML = isFinalCheck
          ? `<div class="explain-box ok"><strong>🎉 k-Means Converged!</strong> Final C1(${fmt(nc1.x)}, ${fmt(nc1.y)}) = {${(nc1.members || []).join(", ")}} &amp; Final C2(${fmt(nc2.x)}, ${fmt(nc2.y)}) = {${(nc2.members || []).join(", ")}}. Average Silhouette = ${res.avgSilhouette.toFixed(2)}.</div>`
          : `<div class="explain-box ok"><strong>Centroids Correct!</strong> New C1(${fmt(nc1.x)}, ${fmt(nc1.y)}) and C2(${fmt(nc2.x)}, ${fmt(nc2.y)}). Click <strong>Next Iteration →</strong> to check if any point moves!</div>`;
      } else {
        msg.innerHTML = `<div class="explain-box err">Check your cluster means! Sum x's and divide by cluster count (fractions like <code>5/3</code> are accepted).</div>`;
      }
    };

    const fillStep2 = () => {
      document.getElementById("km-nc1-x").value = fmt(it.newCentroids[0].x);
      document.getElementById("km-nc1-y").value = fmt(it.newCentroids[0].y);
      document.getElementById("km-nc2-x").value = fmt(it.newCentroids[1].x);
      document.getElementById("km-nc2-y").value = fmt(it.newCentroids[1].y);
      checkStep2();
    };

    document.getElementById("km-check-s1")?.addEventListener("click", checkStep1);
    document.getElementById("km-fill-s1")?.addEventListener("click", fillStep1);
    document.getElementById("km-check-s2")?.addEventListener("click", checkStep2);
    document.getElementById("km-fill-s2")?.addEventListener("click", fillStep2);
    document.getElementById("km-next-iter")?.addEventListener("click", () => {
      if (this.kmIterIndex < res.iterations.length - 1) {
        this.kmIterIndex++;
        this.kmStep1Done = false;
        this.kmStep2Done = false;
        this.updateKMeansLab();
      }
    });
    document.getElementById("km-restart-iter")?.addEventListener("click", () => {
      this.kmIterIndex = 0;
      this.kmStep1Done = false;
      this.kmStep2Done = false;
      this.updateKMeansLab();
    });
  }

  updateHierarchicalLab() {
    const nums = document.getElementById("hc-input").value
      .split(",")
      .map(s => Number(s.trim()))
      .filter(n => Number.isFinite(n));
    const letters = "abcdefghijklmnopqrstuvwxyz";
    const pts = nums.map((v, i) => ({ id: `${letters[i] || "p" + i}=${v}`, value: v }));
    if (pts.length < 2) {
      document.getElementById("hc-output").innerHTML = `<p class="muted">Enter at least 2 numbers separated by commas.</p>`;
      return;
    }
    const single = DataMiningEngine.runHierarchical1D(pts, "single");
    const complete = DataMiningEngine.runHierarchical1D(pts, "complete");

    const fmt = (title, res, note) => {
      const rows = res.steps.map(s => `  Step ${s.step}: ${s.left} + ${s.right} → ${s.merged}  (height = ${s.height})`).join("\n");
      const cut2 = res.twoClusters.map(c => `{${c.join(", ")}}`).join("  and  ");
      return `<div class="step-box"><strong>${title}</strong>\n${rows}\nCut into 2 clusters: ${cut2}\nNote: ${note}</div>`;
    };

    document.getElementById("hc-output").innerHTML =
      fmt("SINGLE Linkage (Closest Pair / Min)", single, "Tends to absorb points one-by-one (chaining effect).") +
      fmt("COMPLETE Linkage (Farthest Pair / Max)", complete, "Produces compact, more balanced groups.");
  }

  // ---- REFERENCE TABLES & SCRATCHPAD ----
  renderReferenceTables() {
    document.getElementById("ref-formulas-body").innerHTML = ICT324_DATA.formulas.map(f =>
      `<tr class="ref-row"><td><span class="tag cyan">${f.day}</span></td><td><strong>${f.name}</strong></td><td><code>${f.formula}</code></td><td class="muted">${f.note}</td></tr>`
    ).join("");

    document.getElementById("ref-algo-body").innerHTML = ICT324_DATA.algorithms.map(a =>
      `<tr class="ref-row"><td><strong>${a.name}</strong></td><td>${a.type}</td><td>${a.needsScale}</td><td>${a.handlesCat}</td><td>${a.strengths}</td><td class="muted">${a.weaknesses}</td></tr>`
    ).join("");

    document.getElementById("ref-ops-body").innerHTML = ICT324_DATA.operators.map(o =>
      `<tr class="ref-row"><td><span class="tag purple">${o.day}</span></td><td>${o.tool}</td><td><strong>${o.operator}</strong></td><td><code>${o.setting}</code></td><td class="muted">${o.purpose}</td></tr>`
    ).join("");

    document.getElementById("ref-search")?.addEventListener("input", e => {
      SmartSearch.filterTableRows(e.target.value, ".ref-row");
    });
  }

  initScratchpad() {
    const canvas = document.getElementById("scratchpad-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let drawing = false;
    let mode = "pen";

    const getPos = e => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
    };

    const start = e => {
      drawing = true;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    };
    const move = e => {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (mode === "eraser") {
        ctx.strokeStyle = "#14111f";
        ctx.lineWidth = 18;
      } else if (mode === "amber") {
        ctx.strokeStyle = "rgba(255, 230, 154, 0.48)";
        ctx.lineWidth = 10;
      } else {
        ctx.strokeStyle = "#ffb3c1";
        ctx.lineWidth = 2.4;
      }
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    };
    const stop = () => { drawing = false; };

    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", stop);
    canvas.addEventListener("touchstart", start, { passive: false });
    canvas.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", stop);

    const setMode = (m, activeId) => {
      mode = m;
      ["pad-pen", "pad-amber", "pad-eraser"].forEach(id => {
        document.getElementById(id)?.classList.toggle("active", id === activeId);
      });
    };
    document.getElementById("pad-pen")?.addEventListener("click", () => setMode("pen", "pad-pen"));
    document.getElementById("pad-amber")?.addEventListener("click", () => setMode("amber", "pad-amber"));
    document.getElementById("pad-eraser")?.addEventListener("click", () => setMode("eraser", "pad-eraser"));
    document.getElementById("pad-clear")?.addEventListener("click", () => ctx.clearRect(0, 0, canvas.width, canvas.height));
  }

  // ---- ACTIVE RECALL QUIZ ----
  syncQuizFilterButtons() {
    document.querySelectorAll("[data-qday]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.qday === this.activeQuizDay);
    });
  }

  renderQuiz() {
    document.querySelectorAll("[data-qday]").forEach(btn => {
      if (!btn.dataset.bound) {
        btn.dataset.bound = "1";
        btn.addEventListener("click", () => {
          this.activeQuizDay = btn.dataset.qday;
          this.syncQuizFilterButtons();
          this.renderQuiz();
        });
      }
    });

    const searchInput = document.getElementById("quiz-search");
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = "1";
      searchInput.addEventListener("input", () => this.renderQuiz());
    }

    const query = searchInput ? searchInput.value : "";
    let list = ICT324_DATA.quiz.filter(q => {
      if (this.activeQuizDay === "ALL") return true;
      if (this.activeQuizDay === "REVISIT") return Boolean(this.progress.quizState[q.id]?.revisit);
      return q.day === this.activeQuizDay;
    });
    list = SmartSearch.filter(query, list, q => `${q.day} ${q.topic} ${q.slideRef} ${q.question} ${q.options.join(" ")}`);

    const container = document.getElementById("quiz-container");
    if (!container) return;
    if (list.length === 0) {
      container.innerHTML = `<div class="panel"><p class="muted" style="text-align:center">No matching questions in this filter.</p></div>`;
      return;
    }

    container.innerHTML = "";
    list.forEach((q, idx) => {
      const st = this.progress.quizState[q.id] || {};
      const card = document.createElement("article");
      card.className = `quiz-card ${st.revisit ? "revisit" : ""} ${st.mastered ? "mastered" : ""}`;

      const statusTag = st.mastered
        ? `<span class="tag green">Mastered ✓</span>`
        : st.revisit
          ? `<span class="tag amber">Revisit</span>`
          : `<span class="tag">Unseen</span>`;

      card.innerHTML = `
        <div class="quiz-meta">
          <div>
            <span class="tag cyan">${q.day}</span>
            <span class="tag purple">${q.topic}</span>
            <span class="tag">${q.slideRef}</span>
          </div>
          <div style="display:flex;gap:.4rem;align-items:center">
            ${statusTag}
            <button type="button" class="small revisit-btn">${st.revisit ? "★ In Revisit" : "☆ Flag Revisit"}</button>
            <button type="button" class="small hint-btn">Show Hint</button>
          </div>
        </div>
        <div class="quiz-q">${idx + 1}. ${q.question}</div>
        <div class="options-wrap">
          ${q.options.map((opt, oi) => `<button type="button" class="option-btn" data-opt="${oi}"><span class="opt-badge">${String.fromCharCode(65 + oi)}</span><span>${opt}</span></button>`).join("")}
        </div>
        <div class="hint-box" hidden><strong>Hint:</strong> ${q.hint}</div>
        <div class="explain-box" hidden></div>
      `;

      const hintBox = card.querySelector(".hint-box");
      const explainBox = card.querySelector(".explain-box");
      let usedHint = false;

      card.querySelector(".hint-btn").addEventListener("click", () => {
        hintBox.hidden = !hintBox.hidden;
        usedHint = true;
      });

      card.querySelector(".revisit-btn").addEventListener("click", () => {
        const cur = this.progress.quizState[q.id] || {};
        cur.revisit = !cur.revisit;
        this.progress.quizState[q.id] = cur;
        this.saveProgress();
        this.renderQuiz();
      });

      card.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.dataset.opt);
          const correct = picked === q.correctIndex;
          card.querySelectorAll(".option-btn").forEach((ob, oi) => {
            ob.classList.remove("good", "bad");
            if (oi === q.correctIndex) ob.classList.add("good");
            else if (oi === picked && !correct) ob.classList.add("bad");
          });
          explainBox.hidden = false;
          explainBox.className = `explain-box ${correct ? "ok" : "err"}`;
          explainBox.innerHTML = `<strong>${correct ? "Correct!" : "Not quite."}</strong> ${q.explanation}`;

          const cur = this.progress.quizState[q.id] || {};
          if (correct && !usedHint) {
            cur.mastered = true;
            cur.revisit = false;
          } else if (!correct) {
            cur.revisit = true;
          }
          this.progress.quizState[q.id] = cur;
          this.saveProgress();
        });
      });

      container.appendChild(card);
    });
  }

  printWorksheet(includeAnswers) {
    const area = document.getElementById("print-area");
    if (!area) return;
    const title = includeAnswers ? "ICT 324 Data Mining — Worked Answer Key (Days 09–13)" : "ICT 324 Data Mining — Practice Worksheet (Days 09–13)";
    area.innerHTML = `<h1>${title}</h1>` + ICT324_DATA.quiz.map((q, i) => `
      <div class="print-q">
        <div><strong>Q${i + 1} [${q.day} · ${q.topic} · ${q.slideRef}]</strong></div>
        <p>${q.question}</p>
        <ol type="A">${q.options.map(o => `<li>${o}</li>`).join("")}</ol>
        ${includeAnswers
          ? `<p><strong>Answer: ${String.fromCharCode(65 + q.correctIndex)}.</strong> ${q.explanation}</p>`
          : `<div class="work-box"></div>`}
      </div>
    `).join("");
    window.print();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.dataQuestApp = new DataQuestApp();
  window.dataQuestApp.init();
});
