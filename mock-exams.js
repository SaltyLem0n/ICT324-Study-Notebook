/**
 * mock-exams.js
 * Object-Oriented 30-Mark Mock Exam Simulator for ICT 324 Final Exam 1/2026.
 * Supports 3 complete versions (V1, V2, V3), Practice vs. Real Exam Mode,
 * 2h 30m countdown timer, self-graded Parts 1-3, auto-graded 60 MCQs, and printing.
 */
class MockExamSimulator {
  constructor() {
    this.storageKey = "ict324_mock_exams_v1";
    this.versions = {
      v1: window.ICT324_MOCK_V1,
      v2: window.ICT324_MOCK_V2,
      v3: window.ICT324_MOCK_V3
    };
    this.lang = "en";
    this.i18n = {
      en: {
        brandSub: "Final Exam 1/2026 · 3 Full Mock Exams",
        dashBtn: "Dashboard",
        backBtn: "← Back",
        cheatBtn: "A4 Cheat Sheet PDF ↗",
        heroKicker: "ICT 324 Final Exam 1/2026 · 3 Dec 2026 · 6:00–8:30 PM",
        heroTitle: "3 Full 30-Mark Mock Exams.<br>Built for No-Calculator Mastery.",
        heroDesc: "Each version mirrors the exact exam guideline: Part 1 (3m RFM + k-Means by hand), Part 2 (4m Confusion Matrix, ROC/AUC, Lift, Threshold), Part 3 (3m Naïve Bayes + Judging an Accuracy Claim), and Part 4 (60 unique MCQs = 20m, no penalty)."
      },
      th: {
        brandSub: "ข้อสอบจำลองปลายภาค 1/2026 · 3 ชุดเต็ม",
        dashBtn: "แดชบอร์ด",
        backBtn: "← ย้อนกลับ",
        cheatBtn: "ชีทสรุป A4 PDF ↗",
        heroKicker: "ICT 324 สอบปลายภาค 1/2026 · 3 ธ.ค. 2026 · 18:00–20:30 น.",
        heroTitle: "ข้อสอบจำลอง 3 ชุดเต็ม (ชุดละ 30 คะแนน)<br>ฝึกทำมือแบบไม่ใช้เครื่องคิดเลข",
        heroDesc: "ตรงตามโครงสร้างข้อสอบจริงเป๊ะ: Part 1 (3 คะแนน RFM + k-Means ทำมือ), Part 2 (4 คะแนน Confusion Matrix, ROC/AUC, Lift, Threshold), Part 3 (3 คะแนน Naïve Bayes + วิจารณ์ค่า Accuracy) และ Part 4 (ข้อสอบช้อยส์ 60 ข้อ = 20 คะแนน ไม่หักคะแนนเมื่อตอบผิด)"
      }
    };

    this.activeVersion = "v1";
    this.examMode = "practice"; // "practice" | "timed"
    this.activeBucket = "ALL";
    this.secondsLeft = 150 * 60;
    this.timerId = null;
    this.state = this.loadState();
  }

  init() {
    this.bindGlobalControls();
    this.renderVersion();
    this.updateScoreboard();
  }

  loadState() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      v1: this.blankVersionState(),
      v2: this.blankVersionState(),
      v3: this.blankVersionState()
    };
  }

  blankVersionState() {
    return { writtenNotes: {}, writtenScores: {}, mcqPicks: {}, submitted: false };
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (_) {}
    this.updateScoreboard();
  }

  get currentExam() {
    return this.versions[this.activeVersion];
  }

  get currentState() {
    if (!this.state[this.activeVersion]) {
      this.state[this.activeVersion] = this.blankVersionState();
    }
    return this.state[this.activeVersion];
  }

  bindGlobalControls() {
    document.getElementById("back-btn")?.addEventListener("click", () => {
      if (window.history.length > 1) window.history.back();
      else window.location.href = "index.html";
    });

    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      this.lang = this.lang === "en" ? "th" : "en";
      const dict = this.i18n[this.lang];
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const k = el.getAttribute("data-i18n");
        if (dict[k]) el.textContent = dict[k];
      });
      document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const k = el.getAttribute("data-i18n-html");
        if (dict[k]) el.innerHTML = dict[k];
      });
    });

    const switchVersion = ver => {
      this.activeVersion = ver;
      document.querySelectorAll("[data-version]").forEach(b => b.classList.toggle("active", b.dataset.version === ver));
      document.querySelectorAll("[data-dock-version]").forEach(b => b.classList.toggle("active", b.dataset.dockVersion === ver));
      this.activeBucket = "ALL";
      this.syncBucketButtons();
      this.renderVersion();
      this.updateScoreboard();
    };

    document.querySelectorAll("[data-version]").forEach(btn => {
      btn.addEventListener("click", () => switchVersion(btn.dataset.version));
    });
    document.querySelectorAll("[data-dock-version]").forEach(btn => {
      btn.addEventListener("click", () => {
        switchVersion(btn.dataset.dockVersion);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const rulesCard = document.getElementById("rules-card");
    if (rulesCard && window.innerWidth <= 680) {
      rulesCard.removeAttribute("open");
    }

    const setMode = mode => {
      this.examMode = mode;
      document.getElementById("mode-practice")?.classList.toggle("active", mode === "practice");
      document.getElementById("mode-timed")?.classList.toggle("active", mode === "timed");
      this.renderMCQs();
    };
    document.getElementById("mode-practice")?.addEventListener("click", () => setMode("practice"));
    document.getElementById("mode-timed")?.addEventListener("click", () => setMode("timed"));

    document.getElementById("submit-mcqs-btn")?.addEventListener("click", () => {
      this.currentState.submitted = true;
      this.saveState();
      this.renderMCQs();
      this.renderGradeBanner();
      document.getElementById("mcq-grade-banner")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    document.getElementById("reset-exam")?.addEventListener("click", () => {
      this.state[this.activeVersion] = this.blankVersionState();
      this.saveState();
      this.renderVersion();
    });

    document.getElementById("print-exam-blank")?.addEventListener("click", () => this.printExam(false));
    document.getElementById("print-exam-key")?.addEventListener("click", () => this.printExam(true));

    // Timer
    const toggleBtn = document.getElementById("timer-toggle");
    toggleBtn?.addEventListener("click", () => {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
        toggleBtn.textContent = "Resume";
      } else {
        toggleBtn.textContent = "Pause";
        this.timerId = setInterval(() => {
          if (this.secondsLeft > 0) this.secondsLeft--;
          this.renderTimer();
        }, 1000);
      }
    });
    document.getElementById("timer-reset")?.addEventListener("click", () => {
      if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
      this.secondsLeft = 150 * 60;
      if (toggleBtn) toggleBtn.textContent = "Start";
      this.renderTimer();
    });

    // Bucket filters & smart-search
    document.querySelectorAll("[data-bucket]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeBucket = btn.dataset.bucket;
        this.syncBucketButtons();
        this.renderMCQs();
      });
    });
    document.getElementById("mcq-search")?.addEventListener("input", () => this.renderMCQs());
  }

  syncBucketButtons() {
    document.querySelectorAll("[data-bucket]").forEach(b => {
      b.classList.toggle("active", b.dataset.bucket === this.activeBucket);
    });
  }

  renderTimer() {
    const hrs = Math.floor(this.secondsLeft / 3600);
    const mins = Math.floor((this.secondsLeft % 3600) / 60);
    const secs = this.secondsLeft % 60;
    const pad = n => String(n).padStart(2, "0");
    const txt = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
    const el = document.getElementById("exam-timer");
    const hud = document.getElementById("hud-timer");
    if (el) el.textContent = txt;
    if (hud) hud.textContent = txt;
  }

  renderVersion() {
    const exam = this.currentExam;
    document.getElementById("version-banner").innerHTML = `
      <div class="note-kicker">Active Mock Exam · 30 Marks Total (2h 30m · No Calculators)</div>
      <h2 style="margin-bottom:.3rem">${exam.title}</h2>
      <p class="muted" style="margin:0">${exam.subtitle}</p>
    `;
    this.renderWrittenParts();
    this.renderGradeBanner();
    this.renderMCQs();
  }

  renderWrittenParts() {
    const container = document.getElementById("written-section");
    const exam = this.currentExam;
    const st = this.currentState;
    container.innerHTML = "";

    exam.writtenParts.forEach(part => {
      const panel = document.createElement("div");
      panel.className = "panel";
      panel.innerHTML = `
        <div class="note-kicker">${part.part} · ${part.marks} Marks · Show Your Work Clearly (No Calculator)</div>
        <h2>${part.title}</h2>
      `;

      part.prompts.forEach(pr => {
        const box = document.createElement("div");
        box.className = "written-prompt";
        const savedNote = st.writtenNotes[pr.id] || "";
        const savedScore = st.writtenScores[pr.id] ?? "";

        const scoreOpts = [];
        for (let s = 0; s <= pr.marks + 1e-9; s += 0.5) {
          const val = Number(s.toFixed(1));
          scoreOpts.push(`<option value="${val}" ${String(savedScore) === String(val) ? "selected" : ""}>${val} / ${pr.marks}</option>`);
        }

        box.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.4rem">
            <h3 style="margin:0">${pr.label}</h3>
            <span class="tag amber">${pr.marks} mark${pr.marks > 1 ? "s" : ""}</span>
          </div>
          <div class="written-q">${pr.question}</div>
          <label for="note-${pr.id}">Your scratch work (or solve on paper first, then compare!):</label>
          <textarea id="note-${pr.id}" rows="4" class="notebook-textarea" placeholder="Write your step-by-step work here...">${savedNote}</textarea>
          <div class="grade-row">
            <button type="button" class="small reveal-btn">Reveal Worked Solution &amp; Rubric</button>
            <div style="display:flex;align-items:center;gap:.5rem">
              <label for="grade-${pr.id}" style="margin:0">Self-Grade:</label>
              <select id="grade-${pr.id}" style="width:auto">
                <option value="">-- score --</option>
                ${scoreOpts.join("")}
              </select>
            </div>
          </div>
          <div class="solution-box" hidden>${pr.solution}</div>
        `;

        box.querySelector(`#note-${pr.id}`).addEventListener("input", e => {
          st.writtenNotes[pr.id] = e.target.value;
          this.saveState();
        });
        box.querySelector(`#grade-${pr.id}`).addEventListener("change", e => {
          const val = e.target.value;
          if (val === "") delete st.writtenScores[pr.id];
          else st.writtenScores[pr.id] = Number(val);
          this.saveState();
        });
        const sol = box.querySelector(".solution-box");
        const revBtn = box.querySelector(".reveal-btn");
        revBtn.addEventListener("click", () => {
          sol.hidden = !sol.hidden;
          revBtn.textContent = sol.hidden ? "Reveal Worked Solution & Rubric" : "Hide Worked Solution";
        });

        panel.appendChild(box);
      });

      container.appendChild(panel);
    });
  }

  renderGradeBanner() {
    const banner = document.getElementById("mcq-grade-banner");
    const exam = this.currentExam;
    const st = this.currentState;
    if (!st.submitted) {
      banner.hidden = true;
      return;
    }

    const buckets = [
      { label: "Q1–15 · Clustering & RFM", start: 0, end: 15 },
      { label: "Q16–30 · Eval, ROC, Lift", start: 15, end: 30 },
      { label: "Q31–45 · Models & CNN", start: 30, end: 45 },
      { label: "Q46–60 · CV, Leak, Imbalance", start: 45, end: 60 }
    ];

    let totalRight = 0;
    let totalBlank = 0;
    const bucketHtml = buckets.map(b => {
      let right = 0;
      for (let i = b.start; i < b.end; i++) {
        const q = exam.mcqs[i];
        const pick = st.mcqPicks[q.id];
        if (pick === undefined) totalBlank++;
        else if (pick === q.correctIndex) { right++; totalRight++; }
      }
      return `<div class="metric-card"><div class="m-label">${b.label}</div><div class="m-val" style="font-size:1.2rem;color:var(--mint)">${right} / 15</div></div>`;
    }).join("");

    const mcqMarks = (totalRight / 60) * 20;
    banner.hidden = false;
    banner.innerHTML = `
      <strong>Part 4 Graded: ${totalRight} / 60 correct → ${mcqMarks.toFixed(2)} / 20.00 marks</strong>
      ${totalBlank > 0 ? ` · <span style="color:var(--butter)">${totalBlank} left blank (remember: NO guessing penalty on the real exam!)</span>` : " · All 60 answered!"}
      <div class="topic-summary">${bucketHtml}</div>
    `;
  }

  renderMCQs() {
    const container = document.getElementById("mcq-list");
    const exam = this.currentExam;
    const st = this.currentState;
    const query = document.getElementById("mcq-search")?.value || "";

    let items = exam.mcqs.map((q, idx) => ({ q, num: idx + 1 }));
    if (this.activeBucket === "A") items = items.filter(x => x.num >= 1 && x.num <= 15);
    else if (this.activeBucket === "B") items = items.filter(x => x.num >= 16 && x.num <= 30);
    else if (this.activeBucket === "C") items = items.filter(x => x.num >= 31 && x.num <= 45);
    else if (this.activeBucket === "D") items = items.filter(x => x.num >= 46 && x.num <= 60);
    else if (this.activeBucket === "UNANSWERED") items = items.filter(x => st.mcqPicks[x.q.id] === undefined);
    else if (this.activeBucket === "WRONG") items = items.filter(x => st.mcqPicks[x.q.id] !== undefined && st.mcqPicks[x.q.id] !== x.q.correctIndex);

    items = SmartSearch.filter(query, items, x => `Q${x.num} ${x.q.topic} ${x.q.question} ${x.q.options.join(" ")}`);

    if (items.length === 0) {
      container.innerHTML = `<div class="panel"><p class="muted" style="text-align:center">No MCQs match this filter.</p></div>`;
      return;
    }

    container.innerHTML = "";
    const showFeedback = (qId) => (this.examMode === "practice" && st.mcqPicks[qId] !== undefined) || st.submitted;

    items.forEach(({ q, num }) => {
      const pick = st.mcqPicks[q.id];
      const reveal = showFeedback(q.id);
      const isRight = pick === q.correctIndex;

      const card = document.createElement("article");
      card.className = `quiz-card ${reveal ? (isRight ? "mastered" : "revisit") : ""}`;

      const statusTag = !reveal
        ? (pick !== undefined ? `<span class="tag purple">Answered (${String.fromCharCode(65 + pick)})</span>` : `<span class="tag">Unanswered</span>`)
        : (isRight ? `<span class="tag green">Correct ✓</span>` : `<span class="tag amber">${pick === undefined ? "Blank" : "Missed"}</span>`);

      card.innerHTML = `
        <div class="quiz-meta">
          <div>
            <span class="tag cyan">Q${num} / 60</span>
            <span class="tag purple">${q.topic}</span>
          </div>
          <div>${statusTag}</div>
        </div>
        <div class="quiz-q">${num}. ${q.question}</div>
        <div class="options-wrap">
          ${q.options.map((opt, oi) => {
            let cls = "option-btn";
            if (reveal) {
              if (oi === q.correctIndex) cls += " good";
              else if (oi === pick && !isRight) cls += " bad";
            } else if (oi === pick) {
              cls += " mcq-selected";
            }
            return `<button type="button" class="${cls}" data-opt="${oi}"><span class="opt-badge">${String.fromCharCode(65 + oi)}</span><span>${opt}</span></button>`;
          }).join("")}
        </div>
        ${reveal ? `<div class="explain-box ${isRight ? "ok" : "err"}"><strong>${isRight ? "Correct!" : `Answer: ${String.fromCharCode(65 + q.correctIndex)}.`}</strong> ${q.explanation}</div>` : ""}
      `;

      card.querySelectorAll(".option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          st.mcqPicks[q.id] = Number(btn.dataset.opt);
          this.saveState();
          this.renderMCQs();
          if (st.submitted) this.renderGradeBanner();
        });
      });

      container.appendChild(card);
    });
  }

  updateScoreboard() {
    const exam = this.currentExam;
    const st = this.currentState;

    let writtenSum = 0;
    exam.writtenParts.forEach(p => {
      p.prompts.forEach(pr => {
        writtenSum += Number(st.writtenScores[pr.id]) || 0;
      });
    });

    let answered = 0;
    let right = 0;
    exam.mcqs.forEach(q => {
      const pick = st.mcqPicks[q.id];
      if (pick !== undefined) {
        answered++;
        if (pick === q.correctIndex) right++;
      }
    });

    const showMcqScore = this.examMode === "practice" || st.submitted;
    const mcqMarks = showMcqScore ? (right / 60) * 20 : 0;
    const total = writtenSum + mcqMarks;

    document.getElementById("score-written").textContent = `${writtenSum.toFixed(1)} / 10`;
    document.getElementById("score-mcq").textContent = showMcqScore ? `${mcqMarks.toFixed(2)} / 20` : `Hidden`;
    document.getElementById("mcq-progress").textContent = `${answered} / 60 answered (${60 - answered} blank)${showMcqScore ? ` · ${right} right` : ""}`;
    document.getElementById("score-total").textContent = `${total.toFixed(2)} / 30`;
    document.getElementById("score-pct").textContent = `${((total / 30) * 100).toFixed(1)}% · Parts 1–3 + Part 4`;
    const hudScore = document.getElementById("hud-score");
    const hudAns = document.getElementById("hud-ans");
    if (hudScore) hudScore.textContent = `${total.toFixed(1)}/30`;
    if (hudAns) hudAns.textContent = `${answered}/60 MCQs`;
  }

  printExam(includeAnswers) {
    const area = document.getElementById("print-area");
    const exam = this.currentExam;
    let html = `<h1>ICT 324 Final Exam 1/2026 — ${exam.title} ${includeAnswers ? "(WORKED ANSWER KEY)" : "(BLANK PAPER · NO CALCULATORS)"}</h1>`;
    html += `<p><strong>Time:</strong> 2h 30m | <strong>Total:</strong> 30 marks | <strong>Rules:</strong> 1 handwritten A4 sheet only, NO calculators, NO penalty on Part 4 MCQs.</p>`;

    exam.writtenParts.forEach(p => {
      html += `<h2>${p.part} (${p.marks} marks): ${p.title}</h2>`;
      p.prompts.forEach(pr => {
        html += `<div class="print-q"><strong>${pr.label}</strong><p style="white-space:pre-wrap">${pr.question}</p>`;
        html += includeAnswers
          ? `<pre style="white-space:pre-wrap;font-size:8.5pt;border-left:2px solid #333;padding-left:6pt">${pr.solution}</pre>`
          : `<div class="work-box" style="height:110pt"></div>`;
        html += `</div>`;
      });
    });

    html += `<h2>Part 4 (20 marks): 60 Multiple-Choice Questions (No Penalty)</h2>`;
    exam.mcqs.forEach((q, i) => {
      html += `<div class="print-q"><strong>Q${i + 1} [${q.topic}].</strong> ${q.question}<ol type="A">${q.options.map(o => `<li>${o}</li>`).join("")}</ol>`;
      if (includeAnswers) {
        html += `<p><strong>Answer: ${String.fromCharCode(65 + q.correctIndex)}.</strong> ${q.explanation}</p>`;
      }
      html += `</div>`;
    });

    area.innerHTML = html;
    window.print();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.mockExamApp = new MockExamSimulator();
  window.mockExamApp.init();
});
