/**
 * dm-math.js
 * Pure Object-Oriented Data Mining Calculation Engine for ICT 324 (Days 09-13).
 * Covers: RFM Scoring, Confusion Matrix & Metrics, Lift, Entropy & Information Gain,
 * Naive Bayes (with/without Laplace), k-NN Normalization & Distance,
 * Class Weights, SMOTE, Cost-based Threshold, Nested CV Fits, Paired t-Test,
 * k-Means Clustering, Silhouette Score, and 1D Hierarchical Clustering (Single/Complete).
 */
class DataMiningEngine {
  static round(value, decimals = 4) {
    if (!Number.isFinite(value)) return 0;
    const factor = Math.pow(10, decimals);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }

  /**
   * Day 09: RFM 3-digit score and business segment classification.
   * Note: rawRecencyBin is 1 (most recent / lowest days) to 5 (least recent / highest days),
   * so reversed R score = 6 - rawRecencyBin. If alreadyReversed is true, use r directly.
   */
  static computeRFM(rInput, fScore, mScore, alreadyReversed = false) {
    const clamp = v => Math.max(1, Math.min(5, Math.round(Number(v) || 1)));
    const rRaw = clamp(rInput);
    const r = alreadyReversed ? rRaw : 6 - rRaw;
    const f = clamp(fScore);
    const m = clamp(mScore);
    const code = r * 100 + f * 10 + m;

    let segment = "Other";
    let action = "Nurture with targeted content and periodic offers.";
    if (r >= 4 && f >= 4 && m >= 4) {
      segment = "Champion";
      action = "Reward loyalty, offer early access, VIP exclusive promotions, and new product recommendations.";
    } else if (f >= 4) {
      segment = "Loyal";
      action = "Enroll in loyalty program, provide special privileges, and upsell higher tiers.";
    } else if (m >= 4) {
      segment = "Big Spender (Whale)";
      action = "Recommend premium products and focus on high-margin upselling.";
    } else if (r <= 2 && f >= 3) {
      segment = "At Risk";
      action = "Send win-back campaign and personalized reactivation offers before they churn.";
    } else if (r <= 2 && f <= 2) {
      segment = "Lost";
      action = "Use low-cost automated reactivation or stop spending marketing budget on them.";
    }

    return {
      rawRecencyBin: alreadyReversed ? 6 - r : rRaw,
      R: r,
      F: f,
      M: m,
      code,
      formula: `(6 - ${alreadyReversed ? 6 - r : rRaw}) * 100 + ${f} * 10 + ${m} = ${code}`,
      segment,
      action
    };
  }

  /**
   * Day 10: Confusion Matrix & Binary Classification Metrics.
   */
  static computeConfusionMetrics(tp, fp, fn, tn) {
    const TP = Math.max(0, Number(tp) || 0);
    const FP = Math.max(0, Number(fp) || 0);
    const FN = Math.max(0, Number(fn) || 0);
    const TN = Math.max(0, Number(tn) || 0);
    const total = TP + FP + FN + TN;

    const accuracy = total > 0 ? (TP + TN) / total : 0;
    const precision = TP + FP > 0 ? TP / (TP + FP) : 0;
    const recall = TP + FN > 0 ? TP / (TP + FN) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const tpr = recall;
    const fpr = FP + TN > 0 ? FP / (FP + TN) : 0;
    const negPrecision = TN + FN > 0 ? TN / (TN + FN) : 0;
    const negRecall = TN + FP > 0 ? TN / (TN + FP) : 0;
    const actualPos = TP + FN;
    const actualNeg = FP + TN;
    const baselineAcc = total > 0 ? Math.max(actualPos, actualNeg) / total : 0;

    return {
      TP, FP, FN, TN, total, actualPos, actualNeg,
      accuracy, precision, recall, f1, tpr, fpr,
      negPrecision, negRecall, baselineAcc
    };
  }

  /**
   * Day 10: Lift and Gain calculation.
   */
  static computeLift(topPercent, positivesFound, totalPositives) {
    const kFrac = (Number(topPercent) || 0) / 100;
    const found = Number(positivesFound) || 0;
    const totalPos = Number(totalPositives) || 1;
    const gain = totalPos > 0 ? found / totalPos : 0;
    const lift = kFrac > 0 ? gain / kFrac : 0;
    return { topPercent: Number(topPercent), gain, lift };
  }

  /**
   * Day 10 & 11: Shannon Entropy in bits for an array of class counts.
   */
  static entropy(counts) {
    const clean = counts.map(c => Math.max(0, Number(c) || 0));
    const total = clean.reduce((a, b) => a + b, 0);
    if (total === 0) return 0;
    let h = 0;
    for (const c of clean) {
      if (c > 0) {
        const p = c / total;
        h -= p * Math.log2(p);
      }
    }
    return h;
  }

  /**
   * Day 10 & 11: Information Gain for a categorical split.
   * branches: [{ name: "sunny", counts: [2, 3] }, ...]
   */
  static informationGain(branches) {
    const totals = [0, 0];
    let n = 0;
    const details = branches.map(b => {
      const counts = b.counts.map(c => Math.max(0, Number(c) || 0));
      const size = counts.reduce((acc, v) => acc + v, 0);
      counts.forEach((v, idx) => {
        totals[idx] = (totals[idx] || 0) + v;
      });
      n += size;
      return { name: b.name, counts, size, entropy: this.entropy(counts) };
    });

    const parentEntropy = this.entropy(totals);
    let weightedEntropy = 0;
    for (const d of details) {
      if (n > 0) {
        d.weight = d.size / n;
        weightedEntropy += d.weight * d.entropy;
      } else {
        d.weight = 0;
      }
    }
    const gain = parentEntropy - weightedEntropy;
    return {
      parentCounts: totals,
      totalSamples: n,
      parentEntropy,
      weightedEntropy,
      gain,
      branches: details
    };
  }

  /**
   * Day 10 & 11: Categorical Naive Bayes with optional Laplace (+1) smoothing.
   * dataset: {
   *   classes: ["yes", "no"],
   *   classCounts: { yes: 9, no: 5 },
   *   attributes: {
   *     outlook: { sunny: { yes: 2, no: 3 }, overcast: { yes: 4, no: 0 }, rainy: { yes: 3, no: 2 } },
   *     ...
   *   }
   * }
   * sample: { outlook: "sunny", ... }
   */
  static naiveBayesPredict(dataset, sample, useLaplace = true) {
    const classes = dataset.classes;
    const totalN = classes.reduce((s, c) => s + (dataset.classCounts[c] || 0), 0);
    const results = {};

    for (const cls of classes) {
      const clsCount = dataset.classCounts[cls] || 0;
      const prior = totalN > 0 ? clsCount / totalN : 0;
      let likelihood = prior;
      const terms = [{
        label: `P(${cls})`,
        num: clsCount,
        den: totalN,
        prob: prior
      }];

      for (const [attrName, val] of Object.entries(sample)) {
        const attrTable = dataset.attributes[attrName];
        if (!attrTable || !(val in attrTable)) continue;
        const kValues = Object.keys(attrTable).length;
        const rawCount = attrTable[val][cls] || 0;
        const num = useLaplace ? rawCount + 1 : rawCount;
        const den = useLaplace ? clsCount + kValues : clsCount;
        const prob = den > 0 ? num / den : 0;
        likelihood *= prob;
        terms.push({
          label: `P(${attrName}=${val} | ${cls})`,
          num,
          den,
          prob,
          rawCount
        });
      }
      results[cls] = { prior, likelihood, terms };
    }

    const sumLikelihood = classes.reduce((s, c) => s + results[c].likelihood, 0);
    let predicted = classes[0];
    let bestProb = -1;
    for (const cls of classes) {
      const norm = sumLikelihood > 0 ? results[cls].likelihood / sumLikelihood : 0;
      results[cls].posterior = norm;
      if (norm > bestProb) {
        bestProb = norm;
        predicted = cls;
      }
    }

    return {
      useLaplace,
      predicted,
      bestProb,
      sumLikelihood,
      classes: results
    };
  }

  /**
   * Day 11: Logistic Regression Sigmoid probability P(y=1|z) = 1 / (1 + e^-z).
   */
  static sigmoid(z) {
    const val = Number(z) || 0;
    return 1 / (1 + Math.exp(-val));
  }

  /**
   * Day 10 & 13: Euclidean distance between two numeric vectors.
   */
  static euclideanDistance(a, b) {
    let sum = 0;
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      const diff = (Number(a[i]) || 0) - (Number(b[i]) || 0);
      sum += diff * diff;
    }
    return Math.sqrt(sum);
  }

  /**
   * Day 10: Min-Max Normalization for k-NN demonstration.
   */
  static minMaxScale(value, minVal, maxVal) {
    const span = Number(maxVal) - Number(minVal);
    if (span === 0) return 0;
    return (Number(value) - Number(minVal)) / span;
  }

  /**
   * Day 12: Balanced class weights, SMOTE interpolation, Cost-based threshold,
   * Nested CV fit count, and Paired t-Test.
   */
  static computeClassWeights(posCount, negCount) {
    const p = Math.max(1, Number(posCount) || 1);
    const n = Math.max(1, Number(negCount) || 1);
    const total = p + n;
    const wPos = total / (2 * p);
    const wNeg = total / (2 * n);
    return { total, wPos, wNeg, ratio: wPos / wNeg };
  }

  static computeSMOTE(pointA, pointB, lambda) {
    const lam = Math.max(0, Math.min(1, Number(lambda) || 0));
    return pointA.map((val, idx) => val + lam * (pointB[idx] - val));
  }

  static computeCostThreshold(costFP, costFN) {
    const fp = Math.max(0, Number(costFP) || 0);
    const fn = Math.max(0, Number(costFN) || 0);
    const denom = fp + fn;
    return denom > 0 ? fp / denom : 0.5;
  }

  static computeNestedCVFits(gridCounts, innerFolds, outerFolds) {
    const combos = gridCounts.reduce((acc, c) => acc * Math.max(1, Math.round(Number(c) || 1)), 1);
    const kIn = Math.max(1, Math.round(Number(innerFolds) || 1));
    const kOut = Math.max(1, Math.round(Number(outerFolds) || 1));
    const perOuterFold = combos * kIn;
    const totalInnerFits = perOuterFold * kOut;
    const totalWithRefits = totalInnerFits + kOut;
    return { combos, kIn, kOut, perOuterFold, totalInnerFits, refits: kOut, totalWithRefits };
  }

  static computePairedTTest(meanDiff, stdDiff, folds = 10, criticalT = 2.262) {
    const dBar = Number(meanDiff) || 0;
    const s = Math.max(1e-9, Number(stdDiff) || 0);
    const k = Math.max(2, Math.round(Number(folds) || 10));
    const se = s / Math.sqrt(k);
    const tStat = dBar / se;
    const significant = Math.abs(tStat) >= criticalT;
    return {
      meanDiff: dBar,
      stdDiff: s,
      folds: k,
      df: k - 1,
      se,
      tStat,
      criticalT,
      significant,
      verdict: significant
        ? `|t| = ${Math.abs(tStat).toFixed(2)} >= ${criticalT}: statistically significant difference.`
        : `|t| = ${Math.abs(tStat).toFixed(2)} < ${criticalT}: no evidence of a real difference (models are comparable).`
    };
  }

  /**
   * Day 13: Step-by-step 2D k-Means Clustering + Silhouette Score.
   * points: [{ id: "A", x: 3, y: 2 }, ...]
   * initialCentroids: [{ x: 3, y: 2 }, { x: 5, y: 4 }]
   */
  static runKMeans2D(points, initialCentroids, maxIterations = 15) {
    let centroids = initialCentroids.map((c, idx) => ({
      cluster: idx + 1,
      x: Number(c.x),
      y: Number(c.y)
    }));

    const iterations = [];
    let prevAssignmentKey = "";
    let converged = false;

    for (let iter = 1; iter <= maxIterations; iter++) {
      const assignments = points.map(pt => {
        const distances = centroids.map(c => this.euclideanDistance([pt.x, pt.y], [c.x, c.y]));
        let bestIdx = 0;
        for (let i = 1; i < distances.length; i++) {
          if (distances[i] < distances[bestIdx] - 1e-12) {
            bestIdx = i;
          }
        }
        return {
          id: pt.id,
          x: pt.x,
          y: pt.y,
          distances,
          cluster: bestIdx + 1
        };
      });

      const assignmentKey = assignments.map(a => a.cluster).join(",");
      const newCentroids = centroids.map((c, idx) => {
        const members = assignments.filter(a => a.cluster === idx + 1);
        if (members.length === 0) return { ...c };
        const mx = members.reduce((s, m) => s + m.x, 0) / members.length;
        const my = members.reduce((s, m) => s + m.y, 0) / members.length;
        return { cluster: idx + 1, x: mx, y: my, members: members.map(m => m.id) };
      });

      const changed = assignmentKey !== prevAssignmentKey;
      iterations.push({
        iteration: iter,
        startCentroids: centroids.map(c => ({ ...c })),
        assignments,
        newCentroids
      });

      centroids = newCentroids;
      if (!changed) {
        converged = true;
        break;
      }
      prevAssignmentKey = assignmentKey;
    }

    const finalAssignments = iterations[iterations.length - 1].assignments;
    const silhouettes = this.computeSilhouettes(finalAssignments);
    const avgSilhouette = silhouettes.length > 0
      ? silhouettes.reduce((s, item) => s + item.s, 0) / silhouettes.length
      : 0;

    return {
      iterations,
      converged,
      finalCentroids: centroids,
      finalAssignments,
      silhouettes,
      avgSilhouette
    };
  }

  /**
   * Day 13: Silhouette coefficient s(i) = (b - a) / max(a, b) for 2D clustered points.
   */
  static computeSilhouettes(assignments) {
    const clusterIds = [...new Set(assignments.map(a => a.cluster))];
    return assignments.map(pt => {
      const ownOthers = assignments.filter(o => o.cluster === pt.cluster && o.id !== pt.id);
      const a = ownOthers.length > 0
        ? ownOthers.reduce((s, o) => s + this.euclideanDistance([pt.x, pt.y], [o.x, o.y]), 0) / ownOthers.length
        : 0;

      let b = Infinity;
      let nearestCluster = null;
      for (const cid of clusterIds) {
        if (cid === pt.cluster) continue;
        const otherPts = assignments.filter(o => o.cluster === cid);
        if (otherPts.length === 0) continue;
        const avgDist = otherPts.reduce((s, o) => s + this.euclideanDistance([pt.x, pt.y], [o.x, o.y]), 0) / otherPts.length;
        if (avgDist < b) {
          b = avgDist;
          nearestCluster = cid;
        }
      }
      if (!Number.isFinite(b)) b = 0;
      const denom = Math.max(a, b);
      const s = ownOthers.length === 0 ? 0 : (denom > 0 ? (b - a) / denom : 0);
      return { id: pt.id, cluster: pt.cluster, a, b, nearestCluster, s };
    });
  }

  /**
   * Day 13: 1D Agglomerative Hierarchical Clustering (Single or Complete linkage).
   * points: [{ id: "a", value: 1 }, ...]
   */
  static runHierarchical1D(points, linkage = "single") {
    let clusters = points.map(p => ({
      members: [p],
      label: `{${p.id}}`
    }));

    const steps = [];
    const distBetween = (c1, c2) => {
      const dists = [];
      for (const p1 of c1.members) {
        for (const p2 of c2.members) {
          dists.push(Math.abs(p1.value - p2.value));
        }
      }
      if (linkage === "complete") return Math.max(...dists);
      if (linkage === "average") return dists.reduce((s, d) => s + d, 0) / dists.length;
      return Math.min(...dists); // single linkage default
    };

    let stepNum = 1;
    let twoClusterState = null;

    while (clusters.length > 1) {
      if (clusters.length === 2) {
        twoClusterState = clusters.map(c => c.members.map(m => m.id));
      }
      let bestI = 0;
      let bestJ = 1;
      let bestDist = Infinity;

      for (let i = 0; i < clusters.length; i++) {
        for (let j = i + 1; j < clusters.length; j++) {
          const d = distBetween(clusters[i], clusters[j]);
          if (d < bestDist - 1e-12) {
            bestDist = d;
            bestI = i;
            bestJ = j;
          }
        }
      }

      const left = clusters[bestI];
      const right = clusters[bestJ];
      const mergedMembers = [...left.members, ...right.members].sort((a, b) => a.value - b.value);
      const mergedLabel = `{${mergedMembers.map(m => m.id).join(", ")}}`;

      steps.push({
        step: stepNum++,
        left: left.label,
        right: right.label,
        merged: mergedLabel,
        height: bestDist
      });

      clusters.splice(bestJ, 1);
      clusters.splice(bestI, 1);
      clusters.push({ members: mergedMembers, label: mergedLabel });
    }

    return {
      linkage,
      steps,
      twoClusters: twoClusterState || clusters.map(c => c.members.map(m => m.id))
    };
  }
}

if (typeof window !== "undefined") {
  window.DataMiningEngine = DataMiningEngine;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = DataMiningEngine;
}
