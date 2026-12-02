const test = require("node:test");
const assert = require("node:assert/strict");
const DataMiningEngine = require("../dm-math.js");
const SmartSearch = require("../smart-search.js");
const ICT324_DATA = require("../study-data.js");
const MOCK_V1 = require("../mock-exam-v1.js");
const MOCK_V2 = require("../mock-exam-v2.js");
const MOCK_V3 = require("../mock-exam-v3.js");

const approx = (actual, expected, tol = 0.01) => {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `Expected ${actual} to be within ${tol} of ${expected}`
  );
};

test("Day 09: RFM scoring and top-to-bottom segments", () => {
  const champ = DataMiningEngine.computeRFM(1, 5, 5, false);
  assert.equal(champ.code, 555);
  assert.equal(champ.segment, "Champion");

  const lost = DataMiningEngine.computeRFM(5, 1, 1, false);
  assert.equal(lost.code, 111);
  assert.equal(lost.segment, "Lost");

  const loyal = DataMiningEngine.computeRFM(4, 4, 3, false); // R=2, F=4, M=3
  assert.equal(loyal.code, 243);
  assert.equal(loyal.segment, "Loyal");
});

test("Day 10: Confusion matrix (Slide 18) & Lift (Slide 20)", () => {
  const m = DataMiningEngine.computeConfusionMetrics(24, 12, 16, 148);
  approx(m.accuracy, 0.86, 0.001);
  approx(m.precision, 0.6667, 0.001);
  approx(m.recall, 0.60, 0.001);
  approx(m.f1, 0.6316, 0.002);

  const lazy = DataMiningEngine.computeConfusionMetrics(0, 0, 268, 500);
  approx(lazy.accuracy, 0.651, 0.002);
  assert.equal(lazy.recall, 0);

  const lift = DataMiningEngine.computeLift(20, 122, 268);
  approx(lift.gain, 0.4552, 0.005);
  approx(lift.lift, 2.276, 0.05);
});

test("Day 10 & 11: Entropy & Information Gain (Weather & Buys Computer)", () => {
  approx(DataMiningEngine.entropy([9, 5]), 0.9403, 0.001);
  approx(DataMiningEngine.entropy([2, 3]), 0.9710, 0.001);
  assert.equal(DataMiningEngine.entropy([4, 0]), 0);
  assert.equal(DataMiningEngine.entropy([2, 2]), 1);

  const outlook = DataMiningEngine.informationGain([
    { name: "sunny", counts: [2, 3] },
    { name: "overcast", counts: [4, 0] },
    { name: "rainy", counts: [3, 2] }
  ]);
  approx(outlook.gain, 0.2467, 0.002);

  const leftStudent = DataMiningEngine.informationGain([
    { name: "no", counts: [0, 3] },
    { name: "yes", counts: [2, 0] }
  ]);
  approx(leftStudent.gain, 0.9710, 0.002);
});

test("Day 11: Naive Bayes with Laplace (Demo 1 Weather & Demo 2 Computer)", () => {
  const weather = {
    classes: ["yes", "no"],
    classCounts: { yes: 9, no: 5 },
    attributes: {
      outlook: { rainy: { yes: 2, no: 3 }, overcast: { yes: 4, no: 0 }, sunny: { yes: 3, no: 2 } },
      temperature: { hot: { yes: 2, no: 2 }, mild: { yes: 4, no: 2 }, cool: { yes: 3, no: 1 } },
      humidity: { high: { yes: 3, no: 4 }, normal: { yes: 6, no: 1 } },
      windy: { true: { yes: 3, no: 3 }, false: { yes: 6, no: 2 } }
    }
  };

  const c1 = DataMiningEngine.naiveBayesPredict(weather, { outlook: "sunny", temperature: "cool", humidity: "normal", windy: "false" }, true);
  assert.equal(c1.predicted, "yes");
  approx(c1.classes.yes.posterior, 0.88, 0.01);

  const c2 = DataMiningEngine.naiveBayesPredict(weather, { outlook: "rainy", temperature: "mild", humidity: "high", windy: "false" }, true);
  assert.equal(c2.predicted, "no");
  approx(c2.classes.no.posterior, 0.57, 0.01);

  const zeroNoLaplace = DataMiningEngine.naiveBayesPredict(weather, { outlook: "overcast", temperature: "hot", humidity: "high", windy: "false" }, false);
  assert.equal(zeroNoLaplace.classes.no.likelihood, 0);

  const comp = {
    classes: ["yes", "no"],
    classCounts: { yes: 9, no: 5 },
    attributes: {
      age: { "<=30": { yes: 2, no: 3 }, "31..40": { yes: 4, no: 0 }, ">40": { yes: 3, no: 2 } },
      income: { high: { yes: 2, no: 2 }, medium: { yes: 4, no: 2 }, low: { yes: 3, no: 1 } },
      student: { no: { yes: 3, no: 4 }, yes: { yes: 6, no: 1 } },
      credit_rating: { excellent: { yes: 3, no: 3 }, fair: { yes: 6, no: 2 } }
    }
  };
  const compRes = DataMiningEngine.naiveBayesPredict(comp, { age: "<=30", income: "medium", student: "yes", credit_rating: "fair" }, true);
  assert.equal(compRes.predicted, "yes");
  approx(compRes.classes.yes.posterior, 0.77, 0.01);
});

test("Day 10 & 12: k-NN Scaling, Nested CV, Class Weights, SMOTE, Cost Threshold & t-Test", () => {
  const rawA = DataMiningEngine.euclideanDistance([30, 40000], [31, 52000]);
  const rawB = DataMiningEngine.euclideanDistance([30, 40000], [60, 41000]);
  assert.ok(rawB < rawA);

  const qn = [DataMiningEngine.minMaxScale(30, 20, 70), DataMiningEngine.minMaxScale(40000, 20000, 100000)];
  const an = [DataMiningEngine.minMaxScale(31, 20, 70), DataMiningEngine.minMaxScale(52000, 20000, 100000)];
  const bn = [DataMiningEngine.minMaxScale(60, 20, 70), DataMiningEngine.minMaxScale(41000, 20000, 100000)];
  approx(DataMiningEngine.euclideanDistance(qn, an), 0.151, 0.005);
  approx(DataMiningEngine.euclideanDistance(qn, bn), 0.600, 0.005);

  const ncv = DataMiningEngine.computeNestedCVFits([3, 3], 5, 10);
  assert.equal(ncv.totalInnerFits, 450);
  assert.equal(ncv.totalWithRefits, 460);

  const cw = DataMiningEngine.computeClassWeights(268, 500);
  approx(cw.wPos, 1.433, 0.005);
  approx(cw.wNeg, 0.768, 0.005);

  const sm = DataMiningEngine.computeSMOTE([2, 4], [4, 8], 0.25);
  assert.deepEqual(sm, [2.5, 5.0]);

  approx(DataMiningEngine.computeCostThreshold(1, 5), 0.1667, 0.002);

  const tt = DataMiningEngine.computePairedTTest(1.17, 3.09, 10, 2.262);
  approx(tt.tStat, 1.20, 0.02);
  assert.equal(tt.significant, false);
});

test("Day 13: k-Means (Worksheet Part A & Slide 9/12 Silhouette) + Hierarchical 1D", () => {
  const ws = DataMiningEngine.runKMeans2D(
    [{ id: "A", x: 3, y: 2 }, { id: "B", x: 3, y: 3 }, { id: "C", x: 5, y: 4 }, { id: "D", x: 7, y: 8 }, { id: "E", x: 9, y: 9 }],
    [{ x: 3, y: 2 }, { x: 5, y: 4 }]
  );
  assert.equal(ws.converged, true);
  assert.deepEqual(ws.finalCentroids[0].members, ["A", "B", "C"]);
  assert.deepEqual(ws.finalCentroids[1].members, ["D", "E"]);

  const s9 = DataMiningEngine.runKMeans2D(
    [{ id: "A", x: 1, y: 1 }, { id: "B", x: 1.5, y: 2 }, { id: "C", x: 3, y: 3.5 }, { id: "D", x: 5, y: 7 }, { id: "E", x: 3.5, y: 5 }, { id: "F", x: 4.5, y: 5 }],
    [{ x: 1, y: 1 }, { x: 5, y: 7 }]
  );
  const silB = s9.silhouettes.find(x => x.id === "B");
  approx(silB.a, 1.62, 0.02);
  approx(silB.s, 0.65, 0.03);

  const pts = [{ id: "a", value: 1 }, { id: "b", value: 2 }, { id: "c", value: 4 }, { id: "d", value: 8 }, { id: "e", value: 13 }];
  const single = DataMiningEngine.runHierarchical1D(pts, "single");
  assert.deepEqual(single.steps.map(s => s.height), [1, 2, 4, 5]);
  assert.deepEqual(single.twoClusters, [["e"], ["a", "b", "c", "d"]]);

  const complete = DataMiningEngine.runHierarchical1D(pts, "complete");
  assert.deepEqual(complete.steps.map(s => s.height), [1, 3, 5, 12]);
  assert.deepEqual(complete.twoClusters, [["a", "b", "c"], ["d", "e"]]);
});

test("Curriculum data & SmartSearch integrity", () => {
  assert.equal(ICT324_DATA.lessons.length, 14);
  assert.equal(ICT324_DATA.quiz.length, 38);
  approx(DataMiningEngine.sigmoid(0), 0.5, 0.0001);
  approx(DataMiningEngine.sigmoid(1.5), 0.8176, 0.001);
  for (const q of ICT324_DATA.quiz) {
    assert.equal(q.options.length, 4, `Quiz ${q.id} must have 4 options`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Quiz ${q.id} valid index`);
    assert.ok(q.hint.length > 5 && q.explanation.length > 10 && q.slideRef.length > 3);
  }
  const filtered = SmartSearch.filter("day 12 smote", ICT324_DATA.formulas, f => `${f.day} ${f.name} ${f.formula}`);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].name, "SMOTE Synthetic Point");
});

test("3 Full Mock Exam Versions (30 marks each, 180 unique MCQs)", () => {
  const exams = [MOCK_V1, MOCK_V2, MOCK_V3];
  const seenIds = new Set();
  const seenQuestions = new Set();

  for (const exam of exams) {
    assert.equal(exam.writtenParts.length, 3, `${exam.id} must have Parts 1-3`);
    const partMarks = exam.writtenParts.map(p => p.marks);
    assert.deepEqual(partMarks, [3, 4, 3], `${exam.id} must match 3/4/3 marks`);
    for (const part of exam.writtenParts) {
      const subSum = part.prompts.reduce((s, p) => s + p.marks, 0);
      assert.equal(subSum, part.marks, `${exam.id} ${part.part} sub-marks must equal ${part.marks}`);
      for (const pr of part.prompts) {
        assert.ok(pr.question.length > 30 && pr.solution.length > 40);
      }
    }

    assert.equal(exam.mcqs.length, 60, `${exam.id} must have exactly 60 MCQs`);
    for (const q of exam.mcqs) {
      assert.ok(!seenIds.has(q.id), `Duplicate MCQ ID: ${q.id}`);
      seenIds.add(q.id);
      const normQ = q.question.trim().toLowerCase();
      assert.ok(!seenQuestions.has(normQ), `Duplicate MCQ question in ${q.id}: ${q.question}`);
      seenQuestions.add(normQ);
      assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `${q.id} valid correctIndex`);
      assert.ok(q.explanation.length > 10, `${q.id} non-empty explanation`);
    }
  }
  assert.equal(seenIds.size, 180);
});
