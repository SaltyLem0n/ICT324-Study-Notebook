/**
 * mock-exam-v3.js
 * ICT 324 Final Exam 1/2026 — Mock Exam Version 3 (Final Boss & Edge Cases)
 * Exact 30-mark blueprint: Part 1 (3m), Part 2 (4m), Part 3 (3m), Part 4 (60 MCQs = 20m)
 */
const ICT324_MOCK_V3 = {
  id: "v3",
  title: "Exam Prep V3 · Final Boss & Edge Cases",
  subtitle: "Third complete 30-mark mock exam targeting tricky rule-ordering traps, baseline ties, classic Weather Laplace zero-counts, and deep conceptual distinctions.",
  durationMinutes: 150,
  writtenParts: [
    {
      part: "Part 1",
      marks: 3,
      title: "RFM + k-Means by Hand (No Calculator)",
      prompts: [
        {
          id: "v3-p1a",
          marks: 1,
          label: "1A · RFM Top-to-Bottom Rule Trap (1 mark)",
          question: "Customer Z falls into raw quintile bins Recency_bin = 5 (longest ago), Frequency_bin = 4, and Monetary_bin = 5.\n(i) Compute RFM_score = (6 − R_bin)×100 + F_bin×10 + M_bin.\n(ii) Carefully trace the Day 09 Slide 33 top-to-bottom segment table (Champion → Loyal → Big Spender → At Risk → Lost) to name Customer Z's exact segment and explain WHY it beats Big Spender and At Risk!",
          solution: `Step 1 — Compute RFM_score:
  R = 6 − 5 = 1,  F = 4,  M = 5
  RFM_score = (6 − 5)×100 + 4×10 + 5 = 145

Step 2 — Trace Top-to-Bottom Rules (TRAP!):
  1. Champion (R≥4, F≥4, M≥4)? NO (R = 1 < 4).
  2. Loyal (F≥4)? YES! F = 4 ≥ 4 → matches LOYAL FIRST!
  (Because rules are applied in strict top-to-bottom order, Loyal matches BEFORE Big Spender (M≥4) and At Risk (R≤2, F≥3). In practice, a business could also tailor rules to flag R=1 high-value lapsed customers for VIP win-back!)`
        },
        {
          id: "v3-p1b",
          marks: 2,
          label: "1B · 2D k-Means by Hand + Silhouette Interpretation (2 marks)",
          question: "Cluster 6 points with k = 2: A(1, 2), B(2, 1), C(2, 3), D(6, 6), E(7, 5), F(8, 7).\nStart with centroids c1 = A(1, 2) and c2 = D(6, 6).\n(i) Run k-Means using squared distances d² until convergence and report final clusters & centroids.\n(ii) Suppose a seventh point G is added to Cluster 1 and has average distance a = 4.0 to Cluster 1 and b = 3.0 to Cluster 2. Compute Silhouette s(G) and interpret the sign.",
          solution: `(i) Iteration 1 — Start c1=(1,2), c2=(6,6):
  A(1,2): d1² = 0,               d2² = 5²+4² = 41  → C1
  B(2,1): d1² = 1²+1² = 2,       d2² = 4²+5² = 41  → C1
  C(2,3): d1² = 1²+1² = 2,       d2² = 4²+3² = 25  → C1
  D(6,6): d1² = 41,              d2² = 0           → C2
  E(7,5): d1² = 6²+3² = 45,      d2² = 1²+1² = 2   → C2
  F(8,7): d1² = 7²+5² = 74,      d2² = 2²+1² = 5   → C2
  Clusters: C1 = {A, B, C},  C2 = {D, E, F}

Move Centroids:
  new c1 = ((1+2+2)/3, (2+1+3)/3) = (5/3, 6/3) ≈ (1.67, 2.00)
  new c2 = ((6+7+8)/3, (6+5+7)/3) = (21/3, 18/3) = (7, 6)

Iteration 2 — Re-assign:
  A, B, C all have d1² < 2 vs d2² > 25 → stay C1.
  D, E, F all have d2² ≤ 2 vs d1² > 30 → stay C2.
  Nothing changed → CONVERGED after 1 move!
  Final: C1 = {A, B, C} at (1.67, 2.00) and C2 = {D, E, F} at (7, 6).

(ii) Silhouette of G:
  s(G) = (b − a) / max(a, b) = (3.0 − 4.0) / max(4.0, 3.0) = −1.0 / 4.0 = −0.25.
  Interpretation: s(G) < 0 means G is closer on average to Cluster 2 than to its own cluster (Cluster 1), so G is likely MISPLACED.`
        }
      ]
    },
    {
      part: "Part 2",
      marks: 4,
      title: "Classifier Evaluation — Confusion Matrix, ROC/AUC, Lift, Threshold",
      prompts: [
        {
          id: "v3-p2a",
          marks: 1.5,
          label: "2A · Confusion Matrix vs. Majority Baseline Tie (1.5 marks)",
          question: "A medical screening model is evaluated on 250 patients: TP = 40, FN = 10, FP = 40, TN = 160.\nCompute: (i) Accuracy, (ii) Majority Baseline Accuracy, (iii) Precision, (iv) Recall (TPR), (v) FPR, and (vi) F1.\nNotice Accuracy equals Baseline — is this model useless like the lazy model? Explain!",
          solution: `Total N = 250 (Actual + = 50, Actual − = 200)
  (i)   Accuracy  = (40 + 160) / 250 = 200 / 250 = 80%
  (ii)  Baseline  = 200 / 250 = 80% (lazy model predicting negative gets 0% Recall!)
  (iii) Precision = 40 / (40 + 40) = 40 / 80 = 50%
  (iv)  Recall    = 40 / (40 + 10) = 40 / 50 = 80%
  (v)   FPR       = 40 / (40 + 160) = 40 / 200 = 20%
  (vi)  F1        = 2·40 / (80 + 40 + 10) = 80 / 130 = 8/13 ≈ 61.5%

Is it useless? NO! Although Accuracy ties the 80% lazy baseline, the lazy model catches 0% of sick patients (Recall = 0%), whereas this model catches 80% of sick patients (40 of 50) at a 20% false alarm rate — showing why Accuracy alone is misleading on imbalanced screening data!`
        },
        {
          id: "v3-p2b",
          marks: 1,
          label: "2B · Donor Campaign Lift Table (1 mark)",
          question: "Out of 400 past contacts (80 actual donors), your classifier scores everyone and the top 25% (100 contacts) yields 48 actual donors.\nCalculate Gain and Lift.",
          solution: `Gain = donors found / total donors = 48 / 80 = 6 / 10 = 60%
Lift = Gain / top k% = 60% / 25% = 0.60 / 0.25 = 2.4×
Targeting the top 25% finds 2.4 times as many donors as random mailing.`
        },
        {
          id: "v3-p2c",
          marks: 1.5,
          label: "2C · Balanced Weights, AUC & 9:1 Screening Threshold (1.5 marks)",
          question: "(i) Turning on class_weight='balanced' raised Logistic Regression Recall from 56% to 72%, lowered Accuracy from 77% to 75%, and kept AUC at 82.9%. Why did AUC stay unchanged, and is this trade-off usually better for cancer screening?\n(ii) Missing a cancer case (FN) costs 9, while a follow-up screening test (FP) costs 1. Compute the break-even threshold.",
          solution: `(i) AUC stayed unchanged because re-weighting shifted the operating cutoff (catching more positives at the cost of more false alarms) without meaningfully changing the relative ranking of positive vs. negative scores. For cancer screening, this is usually BETTER because a missed patient (FN) is far costlier than a follow-up test (FP), provided the false-alarm workload is acceptable.
(ii) thr = cost(FP) / (cost(FP) + cost(FN)) = 1 / (1 + 9) = 1 / 10 = 0.10.
    Flag any patient with predicted probability P ≥ 0.10 for follow-up screening.`
        }
      ]
    },
    {
      part: "Part 3",
      marks: 3,
      title: "Naïve Bayes (+ Laplace) & Judging an Accuracy Claim",
      prompts: [
        {
          id: "v3-p3a",
          marks: 1.5,
          label: "3A · Classic Weather Naïve Bayes Zero-Probability Case (1.5 marks)",
          question: "Using the Day 11 Weather table (14 days: 9 Yes, 5 No):\n• Outlook (3 vals): Rainy[2Y,3N], Overcast[4Y,0N], Sunny[3Y,2N]\n• Temp (3 vals): Hot[2Y,2N], Mild[4Y,2N], Cool[3Y,1N]\n• Humidity (2 vals): High[3Y,4N], Normal[6Y,1N]\n• Windy (2 vals): True[3Y,3N], False[6Y,2N]\nPredict {Outlook = Overcast, Temp = Hot, Humidity = High, Windy = True} WITH Laplace (+1) smoothing. Explain what would have happened WITHOUT Laplace!",
          solution: `Without Laplace: P(Overcast | No) = 0/5 = 0 → L(No) = 0 (zero-probability wipeout!).

With Laplace (+1):
  3-val attrs (Outlook, Temp) → Y denom = 9+3 = 12,  N denom = 5+3 = 8
  2-val attrs (Humidity, Windy) → Y denom = 9+2 = 11,  N denom = 5+2 = 7
  Priors unchanged: P(Yes) = 9/14,  P(No) = 5/14.

Likelihoods:
  L(Yes) = (9/14) × (5/12) × (3/12) × (4/11) × (4/11)
         = (9/14) × (5/12) × (1/4) × (16/121) ≈ 0.0089

  L(No)  = (5/14) × (1/8) × (3/8) × (5/7) × (4/7)
         = (5/14) × (3/64) × (20/49) ≈ 0.0068

Normalization:
  Sum ≈ 0.0089 + 0.0068 = 0.0157
  P(Yes) ≈ 0.0089 / 0.0157 ≈ 56.4%  |  P(No) ≈ 43.6%
  Prediction: YES (Play).`
        },
        {
          id: "v3-p3b",
          marks: 1.5,
          label: "3B · Judging an Accuracy Claim (Tuning + Feature-Selection Leak) (1.5 marks)",
          question: "A colleague says: \"On our 300-row dataset with 500 features (70% Class A / 30% Class B), I first selected the top 10 features using ANOVA F on all 300 rows, split 80/20 once, tried 60 SVM (C, gamma) pairs, and achieved 88% accuracy on the 20% test set!\"\nCritique ALL 3 major flaws and state the honest methodology.",
          solution: `1. Feature-Selection Data Leakage (Huge with 500 cols & 300 rows!): Ranking 500 features with ANOVA F on ALL 300 rows peaks at the test labels — exactly like Day 12 Experiment B where pure noise scored 76.7%! Feature selection MUST occur strictly INSIDE each training fold.
2. Tuning on the Test Set (Selection Bias): Trying 60 (C, gamma) combinations and reporting the best test-set accuracy picks the luckiest setting for those 60 test rows, making 88% optimistically inflated. Must use Nested CV (inner loop tunes C & gamma, outer loop reports honest score) or a separate Validation set.
3. Single 80/20 Split & Accuracy-Only Reporting: One split of 60 test rows has huge variance; use 10-fold Stratified CV (fixed seed, mean ± std. dev.), compare to the 70% majority baseline, and report Precision, Recall, F1, AUC, and the Confusion Matrix.`
        }
      ]
    }
  ],
  mcqs: [
    // GROUP A: RFM, k-means, silhouette, hierarchical, DBSCAN (15)
    { id: "v3-q01", topic: "RFM", question: "In Day 09 Slide 16, what 3-digit shorthand codes represent Champion, Loyal Customer, and Whale (Big Spender)?", options: ["555, x5x, xx5", "111, 5xx, x1x", "511, 151, 115", "555, 551, 515"], correctIndex: 0, explanation: "Champion = 555 (high R, F, M), Loyal = x5x (high Frequency), Whale = xx5 (high Monetary)." },
    { id: "v3-q02", topic: "RFM", question: "In Day 09's lab dataset (1,990 customers, Jan 2005–Nov 2008), why was 12/1/2008 chosen as the Recency reference date?", options: ["It was the first day of the dataset", "It is the day immediately after the transaction data ends, so all Recency days are positive", "It makes every customer's Recency equal to 0", "Because Turbo Prep only accepts December dates"], correctIndex: 1, explanation: "Day 09 Slide 32: reference date = day after the data ends (12/1/2008), yielding Recency 2–1,393 days." },
    { id: "v3-q03", topic: "RFM", question: "After Turbo Prep Discretization creates string labels like 'range1', 'range2'..., why do Steps 3(2/6)–(4/6) Replace 'range' with blank and Change Type to number?", options: ["So we can run the arithmetic formula (6−[Recency])*100 + [Frequency]*10 + [Monetary]", "Because Turbo Prep deletes text columns", "To sort customers alphabetically", "To compute Silhouette score"], correctIndex: 0, explanation: "Arithmetic requires numeric 1–5 values rather than text strings like 'range1'." },
    { id: "v3-q04", topic: "RFM", question: "In Day 09 Slide 33, about what share of total revenue came from Champion + Loyal customers combined?", options: ["11%", "29%", "57%", "95%"], correctIndex: 2, explanation: "Champion (29%) + Loyal (28%) = 57% of total revenue." },
    { id: "v3-q05", topic: "k-Means", question: "In Day 13's k=4 k-Means clustering of RFM data (Slide 14), the algorithm output cluster labels 0, 1, 2, 3. Where did names like 'Big Spenders' and 'Lapsed' come from?", options: ["k-Means automatically generated English business names", "Humans inspected the centroid profile table (Recency, Frequency, Monetary means) and named each group", "They came from the label column", "DBSCAN named them"], correctIndex: 1, explanation: "Day 13 Slide 14: 'the names are OUR labels; the algorithm gives only 0–3.'" },
    { id: "v3-q06", topic: "k-Means", question: "Why did Day 13 Slide 15 note that 'segments are a useful simplification, not a discovered truth'?", options: ["Because customer data forms a continuous cloud where clusters touch each other rather than isolated islands", "Because k-Means only works on 10 customers", "Because RFM is supervised", "Because centroids never converge"], correctIndex: 0, explanation: "Real customer distributions rarely form cleanly separated islands; clusters are actionable business partitions." },
    { id: "v3-q07", topic: "k-Means", question: "You are comparing distances without a calculator in k-Means. Point P(4, 5) vs C1(2, 2) and C2(6, 7). Which centroid is closer?", options: ["C1 because d1² = 13 > d2² = 8", "C2 because d2² = (4−6)²+(5−7)² = 8 < d1² = (4−2)²+(5−2)² = 13", "Exact tie (both d² = 10)", "Cannot tell without taking square roots"], correctIndex: 1, explanation: "Since √ is strictly increasing, d2² = 8 < d1² = 13 guarantees C2 is closer — zero square roots needed!" },
    { id: "v3-q08", topic: "Silhouette", question: "In Day 13 Slide 12 (6 points, clusters {A,B,C} and {D,E,F}), point B(1.5,2) has a = 1.62 and b = 4.65. What is its Silhouette score?", options: ["0.35", "0.65", "−0.65", "0.95"], correctIndex: 1, explanation: "s = (4.65 − 1.62) / 4.65 = 3.03 / 4.65 ≈ 0.65." },
    { id: "v3-q09", topic: "Silhouette", question: "On real RFM data (Day 13 Slide 11), the Elbow curve dropped smoothly with no sharp bend, Silhouette peaked at k=3 (0.370) vs k=4 (0.303). What is the best practice for picking k?", options: ["Always pick whichever k maximizes Silhouette even if profiles are useless", "Combine Elbow + Silhouette with checking the actual cluster profiles (Distinct, Stable, Actionable, Sizeable)", "Always pick k = 2", "Pick k = N (every point its own cluster)"], correctIndex: 1, explanation: "Day 13 Slides 11 & 29: 'Decide with the profiles, not the number alone.'" },
    { id: "v3-q10", topic: "Hierarchical", question: "In Complete Linkage hierarchical clustering, how is the distance between cluster {1, 2} and cluster {4} measured?", options: ["min(|1−4|, |2−4|) = 2", "max(|1−4|, |2−4|) = 3", "mean(3, 2) = 2.5", "|1.5 − 4| = 2.5"], correctIndex: 1, explanation: "Complete linkage = distance of the FARTHEST pair of members → max(3, 2) = 3." },
    { id: "v3-q11", topic: "Hierarchical", question: "On a dendrogram, what do LONG vertical lines between two merge heights signify?", options: ["Merging two nearly identical points", "Merging two very different, well-separated groups — making that height a good place to cut", "A calculation bug in Ward linkage", "Noise points removed by DBSCAN"], correctIndex: 1, explanation: "Day 13 Slide 19: long vertical stems indicate a big distance jump between merged clusters." },
    { id: "v3-q12", topic: "Hierarchical", question: "Compared to Single linkage on 1D points {1, 2, 4, 8, 13}, what kind of clusters did Complete linkage produce?", options: ["One huge chain {a,b,c,d} and singleton {e}", "More compact, balanced groups {a,b,c} and {d,e}", "Five singletons", "Identical clusters to Single linkage"], correctIndex: 1, explanation: "Day 13 Slide 22: Complete linkage avoids chaining and forms compact, balanced clusters." },
    { id: "v3-q13", topic: "DBSCAN", question: "Which clustering algorithm automatically marks isolated outliers as 'noise' instead of forcing them into a cluster?", options: ["k-Means", "Ward Hierarchical", "DBSCAN", "RFM Quintiles"], correctIndex: 2, explanation: "DBSCAN labels points that are neither core nor border points as noise, preventing outlier distortion." },
    { id: "v3-q14", topic: "DBSCAN", question: "What is a major weakness of DBSCAN besides choosing eps?", options: ["It requires specifying k upfront", "It struggles when different clusters have very different densities or when there are no density gaps", "It can only find round spherical blobs", "It cannot handle 2D coordinates"], correctIndex: 1, explanation: "A single global eps fails when one cluster is tightly packed and another is loosely spread." },
    { id: "v3-q15", topic: "Clustering Eval", question: "How do you check the 'Stable' business criterion for k-Means clusters (Day 13 Slide 28 & 32)?", options: ["Check if you get similar cluster profiles when re-running with a different random seed or data subsample", "Check if training accuracy is 100%", "Check if raw Silhouette > Z-scored Silhouette", "Check if every cluster has exactly 3 customers"], correctIndex: 0, explanation: "Stability means the same customer segments re-emerge across different random seeds or resamples." },

    // GROUP B: Confusion matrix, precision, recall, ROC/AUC, lift, threshold (15)
    { id: "v3-q16", topic: "Confusion Matrix", question: "If a binary classifier predicts POSITIVE for EVERY single case in a dataset (35% positive, 65% negative), what are its Recall and Precision?", options: ["Recall = 100%, Precision = 35%", "Recall = 35%, Precision = 100%", "Recall = 0%, Precision = 65%", "Recall = 100%, Precision = 100%"], correctIndex: 0, explanation: "Flagging everyone catches all positives (FN=0 → Recall=100%), while only 35% of flagged cases are truly positive (Precision=35%)." },
    { id: "v3-q17", topic: "Confusion Matrix", question: "If a classifier predicts POSITIVE for EVERY single case, where does it sit on the ROC curve?", options: ["Bottom-left (0, 0)", "Top-left (0, 1)", "Top-right (1, 1)", "Center (0.5, 0.5)"], correctIndex: 2, explanation: "Flagging everyone gives TPR = 1 (catches all positives) AND FPR = 1 (falsely flags all negatives) → (1, 1)." },
    { id: "v3-q18", topic: "Confusion Matrix", question: "If a classifier predicts NEGATIVE for EVERY single case (like the diabetes lazy baseline), where does it sit on the ROC curve?", options: ["Bottom-left (0, 0)", "Top-left (0, 1)", "Top-right (1, 1)", "Bottom-right (1, 0)"], correctIndex: 0, explanation: "Flagging nobody gives TPR = 0 and FPR = 0 → (0, 0)." },
    { id: "v3-q19", topic: "Metrics", question: "TP = 10, FP = 10, FN = 0, TN = 80 (N = 100). Using F1 = 2·TP/(2·TP + FP + FN), what is F1?", options: ["50%", "66.7%", "90%", "100%"], correctIndex: 1, explanation: "2·10 / (20 + 10 + 0) = 20 / 30 = 2/3 ≈ 66.7%." },
    { id: "v3-q20", topic: "Metrics", question: "For the matrix TP = 10, FP = 10, FN = 0, TN = 80, what is Negative Class Precision = TN / (TN + FN)?", options: ["80%", "88.9%", "100%", "50%"], correctIndex: 2, explanation: "TN / (TN + FN) = 80 / (80 + 0) = 100% (every time it says negative, it is right!)." },
    { id: "v3-q21", topic: "ROC/AUC", question: "Model A has AUC = 0.20 (worse than 0.50). What does an AUC well below 0.50 indicate?", options: ["The model is actually predicting the exact opposite (inverted labels/scores); flipping its predictions gives AUC = 0.80!", "The model is better than 0.80", "AUC can never be below 0.50", "The model has 0% error"], correctIndex: 0, explanation: "AUC < 0.5 means positives consistently score LOWER than negatives — usually a sign/label flip bug!" },
    { id: "v3-q22", topic: "ROC/AUC", question: "Why is AUC often preferred over Accuracy when comparing two probability-scoring classifiers before deploying?", options: ["AUC evaluates ranking quality across EVERY possible threshold at once and is unaffected by a single arbitrary 0.5 cutoff", "AUC only works at threshold 0.5", "AUC is always higher than Accuracy", "AUC doesn't need ground-truth labels"], correctIndex: 0, explanation: "Day 10 Slide 21: 'ROC curve and AUC: every threshold at once.'" },
    { id: "v3-q23", topic: "Lift", question: "A marketing team only has budget to call 20% of its 1,000 customers. Which evaluation tool directly answers 'who should we call first and how much better is it than random?'", options: ["Dendrogram", "Lift chart / Gains curve", "Silhouette plot", "Elbow plot"], correctIndex: 1, explanation: "Day 10 Slide 19: 'Use [the Lift chart] to decide who to call, mail or screen first.'" },
    { id: "v3-q24", topic: "Lift", question: "As you move from Top 10% → Top 20% → Top 50% → Top 100% in a good Lift table (Day 10 Slide 20), how do Gain and Lift behave?", options: ["Gain rises toward 100%, while Lift decreases monotonically toward 1.0×", "Both Gain and Lift increase to infinity", "Gain drops to 0% while Lift rises", "Both stay constant"], correctIndex: 0, explanation: "As you inspect more people, cumulative positives found (Gain) climbs to 100%, while average concentration above random (Lift) tapers down to 1.0×." },
    { id: "v3-q25", topic: "Threshold", question: "Cost(FN) = 3 and Cost(FP) = 2. What is the break-even probability threshold?", options: ["0.20", "0.40", "0.60", "0.67"], correctIndex: 1, explanation: "thr = cost(FP) / (cost(FP) + cost(FN)) = 2 / (2 + 3) = 2/5 = 0.40." },
    { id: "v3-q26", topic: "Threshold", question: "What happens to the break-even threshold cost(FP)/(cost(FP)+cost(FN)) as the cost of a missed positive (FN) becomes LARGER and LARGER?", options: ["The threshold moves LOWER (closer to 0), flagging more borderline cases", "The threshold moves HIGHER (closer to 1)", "The threshold stays fixed at 0.5", "The threshold becomes negative"], correctIndex: 0, explanation: "Day 12 Slide 20: 'The more a miss costs, the lower the threshold.'" },
    { id: "v3-q27", topic: "Metrics", question: "Which statement is TRUE about the Precision-Recall trade-off?", options: ["It is usually impossible to push Recall near 100% on noisy data without letting in more false positives (lowering Precision)", "Increasing Precision always increases Recall", "Precision and Recall are always identical", "Precision ignores False Positives"], correctIndex: 0, explanation: "Lowering the threshold catches more true positives (Recall ↑) at the expense of more false alarms (Precision ↓)." },
    { id: "v3-q28", topic: "Task Types", question: "A supermarket wants to discover rules like {Diapers} → {Beer} from checkout receipts with no target label. Which task is this?", options: ["Classification", "Regression", "Clustering", "Association Rule Mining (ARM)"], correctIndex: 3, explanation: "Day 10 Slide 3: ARM has no label and finds item co-occurrence in baskets." },
    { id: "v3-q29", topic: "Baseline", question: "On a dataset with 65% negative and 35% positive, Classifier A gets 63% accuracy. What should you conclude immediately?", options: ["Classifier A is worse than the 65% lazy majority baseline — something is seriously wrong", "Classifier A is good because 63% > 50%", "Accuracy doesn't need to beat baseline", "Lower the threshold to fix AUC"], correctIndex: 0, explanation: "Any model scoring below the majority baseline (65%) performs worse than guessing a constant!" },
    { id: "v3-q30", topic: "Evaluation", question: "Why does Day 12 Slide 18 say choosing between Default LR (77.2% Acc, 56.4% Rec) and Balanced LR (75.0% Acc, 71.7% Rec) is 'a decision, not a statistic'?", options: ["Because the better choice depends on real-world domain costs of FN vs. FP, which statistics alone cannot decide", "Because AUC was 0.5", "Because both models had identical Recall", "Because Logistic Regression cannot output probabilities"], correctIndex: 0, explanation: "Error-cost trade-offs are business/clinical value judgments, not pure math." },

    // GROUP C: Decision Tree, Naive Bayes, k-NN, SVM, RF, Boosting, NN/CNN (15)
    { id: "v3-q31", topic: "Decision Tree", question: "A parent node has H = 0.940 bits. Splitting on Attribute X gives weighted child entropy Info_after = 0.788 bits. What is Gain(X)?", options: ["0.152 bits", "0.788 bits", "1.728 bits", "0.246 bits"], correctIndex: 0, explanation: "Gain(X) = 0.940 − 0.788 = 0.152 bits (matches Humidity/Student in Weather/Buys Computer!)." },
    { id: "v3-q32", topic: "Decision Tree", question: "What is a notable weakness of a single Decision Tree even after pruning (Day 10 Slide 23)?", options: ["It is unstable — small changes in the training data can produce a completely different tree structure", "It requires Z-score normalization", "It cannot handle categorical columns", "It is impossible to explain to a manager"], correctIndex: 0, explanation: "High variance / instability is why Random Forest averages many trees together." },
    { id: "v3-q33", topic: "Naïve Bayes", question: "Two features 'Age_in_Years' and 'Age_in_Months' are both included in a dataset. Which classifier is MOST hurt by strongly correlated duplicate features?", options: ["Decision Tree", "Naïve Bayes (double-counts the same evidence due to independence assumption)", "Random Forest", "k-Means with k=1"], correctIndex: 1, explanation: "Naïve Bayes assumes conditional independence; redundant correlated features double-count their probability impact." },
    { id: "v3-q34", topic: "Naïve Bayes", question: "In Naïve Bayes, after multiplying P(class) × Π P(x_i | class), you get L(Yes) = 0.02 and L(No) = 0.06. What is the normalized probability P(Yes)?", options: ["20%", "25%", "33.3%", "75%"], correctIndex: 1, explanation: "P(Yes) = 0.02 / (0.02 + 0.06) = 0.02 / 0.08 = 1/4 = 25%." },
    { id: "v3-q35", topic: "k-NN", question: "In Day 10 Slide 35 (diabetes k-NN curve across k), how did accuracy behave from k = 9 to k = 25?", options: ["It crashed to 0% after k = 10", "The curve flattened out, so any odd k in roughly 9–25 was reasonable (while k=1 was worst)", "k = 1 achieved 100% CV accuracy", "Normalizing made accuracy worse"], correctIndex: 1, explanation: "k=1 memorized noise; from k≈9–25 accuracy plateaued, and Z-score normalization improved k=5 from 71.5% to 73.4%." },
    { id: "v3-q36", topic: "k-NN", question: "Besides unscaled features, what else seriously hurts k-NN performance (Day 10 Slide 33 & 41)?", options: ["Irrelevant / noisy columns (which add useless squared terms to Euclidean distance) and very large datasets (slow prediction)", "Having all numeric columns", "Using odd k", "Stratified cross-validation"], correctIndex: 0, explanation: "Every irrelevant feature dilutes Euclidean distance, and scoring requires scanning all training points." },
    { id: "v3-q37", topic: "Logistic Regression", question: "If a Logistic Regression model computes linear score z = +10 for a patient, what is P(y = 1) = 1 / (1 + e^(−10)) approximately?", options: ["Close to 0.00 (strongly negative)", "Exactly 0.50", "Very close to 1.00 (strongly positive)", "10.0"], correctIndex: 2, explanation: "Large positive z makes e^(−z) tiny → 1/(1+tiny) ≈ 1.0; large negative z → ≈ 0.0; z = 0 → 0.5." },
    { id: "v3-q38", topic: "SVM", question: "In an RBF SVM, what is the effect of making C VERY LARGE?", options: ["The model heavily penalizes every training misclassification (narrow margin → risk of overfitting)", "The model ignores all training errors (wide margin → underfitting)", "The model removes the RBF kernel", "The model stops needing normalization"], correctIndex: 0, explanation: "High C forces strict fitting of training points (low bias, high variance/overfit risk)." },
    { id: "v3-q39", topic: "Random Forest", question: "If you increase n_estimators (number of trees) in a Random Forest from 100 to 500, does it cause severe overfitting like deepening a single tree?", options: ["No — averaging more independent trees stabilizes/reduces variance without overfitting (it mainly costs more compute time)", "Yes, 500 trees always overfit to 0% test accuracy", "Yes, unless you normalize features", "No, because Random Forest only keeps the last tree"], correctIndex: 0, explanation: "Bagging averages independent trees; more trees reduce variance, whereas in Boosting too many rounds CAN overfit." },
    { id: "v3-q40", topic: "Boosting", question: "Compare Random Forest vs. Gradient Boosting on variance/bias and overfitting sensitivity:", options: ["Random Forest is robust out-of-the-box (cuts variance); Gradient Boosting reduces bias for higher tabular accuracy but needs careful tuning of learning_rate, n_estimators, and max_depth", "Gradient Boosting is parallel while Random Forest is sequential", "Random Forest only works on images", "Neither uses Decision Trees"], correctIndex: 0, explanation: "Bagging = parallel variance reduction; Boosting = sequential bias reduction requiring shrinkage/depth control." },
    { id: "v3-q41", topic: "Boosting", question: "What extra regularizers does XGBoost include directly in its objective function to fight overfitting?", options: ["L1 (reg_alpha) and L2 (reg_lambda) penalties on leaf weights", "Single linkage and Complete linkage", "Laplace (+1) smoothing", "Max Pooling"], correctIndex: 0, explanation: "XGBoost regularizes tree leaf weights with L1 & L2 terms alongside shallow max_depth and learning_rate." },
    { id: "v3-q42", topic: "Neural Nets", question: "Which algorithm computes how much each weight in a Neural Network contributed to the loss so Gradient Descent can update it?", options: ["Backpropagation (using the Chain Rule)", "Apriori", "k-Means", "Discretization"], correctIndex: 0, explanation: "Backpropagation propagates loss gradients backward from the output layer through hidden layers." },
    { id: "v3-q43", topic: "Neural Nets", question: "Why are Neural Networks often less ideal than Logistic Regression or Decision Trees on a 400-row medical CSV when doctors demand clear reasons?", options: ["Neural Networks are black-box (low explainability) and typically need larger datasets to shine over simple models", "Neural Networks cannot output binary probabilities", "Decision Trees cannot run on 400 rows", "Logistic Regression is a clustering method"], correctIndex: 0, explanation: "On small tabular data where explainability matters, Logistic Regression, Decision Trees, or Naïve Bayes are often better." },
    { id: "v3-q44", topic: "CNN", question: "What is the role of a Max Pooling layer inside a Convolutional Neural Network (CNN)?", options: ["To down-sample feature maps, reducing spatial size/computation and overfitting while keeping the strongest detected features", "To multiply all pixel values by 100", "To convert images into RFM scores", "To replace the output Softmax layer"], correctIndex: 0, explanation: "Max Pooling takes the maximum activation in each small window (e.g., 2×2), shrinking dimensions while keeping key detections." },
    { id: "v3-q45", topic: "Models", question: "Which classifier requires NO scaling, handles categorical features naturally, and gives managers human-readable IF-THEN rules?", options: ["k-NN", "SVM (RBF)", "Decision Tree", "Neural Network (MLP)"], correctIndex: 2, explanation: "Day 10 Slide 41: Decision Tree = High explainability (rules), No normalization, Handles categorical." },

    // GROUP D: Cross-validation, leakage, tuning, class imbalance (15)
    { id: "v3-q46", topic: "Validation", question: "In 10-fold CV, if a dataset has 1,000 rows, how many rows are used for TRAINING and how many for TESTING in EACH single round?", options: ["500 train / 500 test", "900 train / 100 test", "700 train / 300 test", "1,000 train / 1,000 test"], correctIndex: 1, explanation: "Each round trains on 9 folds (90% = 900 rows) and tests on the held-out 1 fold (10% = 100 rows), repeated 10 times." },
    { id: "v3-q47", topic: "Leakage", question: "You fill missing Insulin values using the MEDIAN computed across the ENTIRE dataset before running 10-fold CV. Is this data leakage?", options: ["No, because median is not the mean", "Yes — test-fold values influenced the imputed median; imputation must be fitted inside each training fold only", "Only if you use k-NN", "No, because Insulin is numeric"], correctIndex: 1, explanation: "Day 12 Slide 3 & 7: scaling, imputing, resampling, and feature selection ALL must happen inside CV folds." },
    { id: "v3-q48", topic: "Leakage", question: "Why can a leaky model score 95% in cross-validation yet fail completely in real-world deployment?", options: ["In deployment, future unseen cases are NOT available beforehand to influence scaling, feature selection, or SMOTE", "Deployment uses a different programming language", "Cross-validation ignores Accuracy", "Models lose weights after saving"], correctIndex: 0, explanation: "Day 12 Slide 3: 'Score looks great, deployment fails' because real future data cannot leak backward into training." },
    { id: "v3-q49", topic: "Tuning", question: "In AI Studio Lab 6 (Nested CV, Day 12 Slide 14), where does 'Optimize Parameters (Grid)' sit?", options: ["Outside the 10-fold Cross Validation", "Inside the TRAINING side of the outer 10-fold Cross Validation, wrapping an inner 5-fold Cross Validation", "Inside the TESTING side after Performance", "Before Set Role"], correctIndex: 1, explanation: "Nested CV places parameter optimization + inner CV inside the outer CV's training subprocess." },
    { id: "v3-q50", topic: "Tuning", question: "A grid searches 2 values of max_depth and 3 values of learning_rate using 5-fold inner CV and 5-fold outer CV. Total inner fits (+ outer refits)?", options: ["30 inner fits (+5 refits = 35)", "150 inner fits (+5 refits = 155)", "300 inner fits (+10 refits = 310)", "60 inner fits (+5 refits = 65)"], correctIndex: 1, explanation: "2 × 3 = 6 combos × 5 inner × 5 outer = 150 inner fits (+5 outer refits = 155)." },
    { id: "v3-q51", topic: "Tuning", question: "Look at the Day 12 Slide 13 SVM grid result: many middle cells (C=1 or 10, gamma=0.01 or 0.1) scored 61.7%–62.6% F1 (within 1 point). What does a 'flat middle' tell you?", options: ["Performance is reasonably stable across sensible settings — don't obsess over a 0.3% grid difference", "The SVM is broken", "You must test 10,000 tiny decimals between C=9.9 and C=10.1", "gamma=1 is always best"], correctIndex: 0, explanation: "Day 12 Slide 13: avoid bad corners (underfit/overfit), while tiny differences in a flat middle are just noise." },
    { id: "v3-q52", topic: "Imbalance", question: "On a dataset with 200 positives and 800 negatives (n = 1,000), balanced weights give w(pos) = 2.5 and w(neg) = 0.625. How many times more does one missed positive hurt than one false alarm?", options: ["2.5×", "4.0×", "0.25×", "1.6×"], correctIndex: 1, explanation: "Ratio = w(pos) / w(neg) = 2.5 / 0.625 = 4.0× (also equals count(neg) / count(pos) = 800 / 200 = 4×!)." },
    { id: "v3-q53", topic: "Imbalance", question: "What is the main downside of random UNDER-sampling the majority class on a small dataset?", options: ["It discards real majority examples, throwing away useful training information", "It creates synthetic duplicates", "It always lowers Recall to 0%", "It leaks test labels"], correctIndex: 0, explanation: "Under-sampling shrinks the majority class by dropping real rows, which can hurt generalization when data is limited." },
    { id: "v3-q54", topic: "Imbalance", question: "When you evaluate a model trained with SMOTE inside each training fold, should the TEST fold also be SMOTE-balanced?", options: ["Yes, balance both train and test folds to 50/50", "NO — the test fold MUST keep the real-world imbalanced class distribution so metrics reflect true deployment performance!", "Only if using Decision Trees", "Yes, to raise Precision"], correctIndex: 1, explanation: "Never touch or resample the test fold; test evaluation must mirror real-world class prevalence." },
    { id: "v3-q55", topic: "Feature Selection", question: "A tree model reports 'Glucose' has the highest feature importance for diabetes. What can you scientifically conclude (Day 12 Slide 23)?", options: ["Glucose is strongly ASSOCIATED with the diabetes label in this data (importance = association, NOT proven causation)", "Glucose is proven to be the sole biological cause of every case", "All other 7 features have zero correlation", "Glucose must be removed"], correctIndex: 0, explanation: "Day 12 Slide 23: 'Importance = association, not cause.'" },
    { id: "v3-q56", topic: "Feature Selection", question: "Which feature-selection family is generally FASTEST and model-agnostic (does not retrain the classifier on every subset)?", options: ["Filter (ANOVA F, chi-square, Information Gain)", "Wrapper (forward/backward selection)", "Nested Grid Search", "DBSCAN"], correctIndex: 0, explanation: "Filter scores each feature statistically once; Wrapper retrains the model repeatedly." },
    { id: "v3-q57", topic: "Model Comparison", question: "In a paired t-test comparing Model A vs. Model B across 10 identical CV folds, what are the degrees of freedom (df) and two-sided 5% critical value?", options: ["df = 10, crit = 1.96", "df = 9, crit = 2.262", "df = 8, crit = 3.00", "df = 1, crit = 0.50"], correctIndex: 1, explanation: "df = k − 1 = 10 − 1 = 9; two-sided α=0.05 critical t = 2.262 (Day 12 Slide 24)." },
    { id: "v3-q58", topic: "Model Comparison", question: "Model A beats Model B on 10 identical folds with d̄ = 3.0%, s = 3.16 (so s/√10 ≈ 1.0). What is t, and what is your conclusion?", options: ["t = 3.00 ≥ 2.262 → statistically significant evidence that Model A beats Model B on this data", "t = 3.00 < 2.262 → comparable", "t = 0.30 → comparable", "Cannot compute without AUC"], correctIndex: 0, explanation: "t = 3.0 / 1.0 = 3.00 ≥ 2.262 → real difference beyond fold noise." },
    { id: "v3-q59", topic: "Reporting", question: "On a 60-MCQ exam with NO penalty for wrong answers (Exam Guideline Part 4), what is the optimal exam strategy if you are unsure on 2 questions with 1 minute left?", options: ["Leave them blank to protect Precision", "Eliminate clearly wrong choices and ALWAYS guess an answer — never leave any MCQ blank!", "Write an essay in the margin instead", "Change all previous answers to B"], correctIndex: 1, explanation: "Zero guessing penalty means leaving a question blank guarantees 0 marks, whereas guessing gives ≥ 25% expected credit!" },
    { id: "v3-q60", topic: "Reporting", question: "Which item from Day 12 Slide 26's Results Checklist prevents 'overclaiming' in a data mining paper or exam critique?", options: ["Limits & Ethics (stating data size, biases, and what the model must NOT be used for)", "Hiding the confusion matrix", "Reporting training accuracy only", "Dropping the majority baseline"], correctIndex: 0, explanation: "Honest reporting always states dataset limitations, potential bias, and boundaries of safe use." }
  ]
};

if (typeof window !== "undefined") window.ICT324_MOCK_V3 = ICT324_MOCK_V3;
if (typeof module !== "undefined" && module.exports) module.exports = ICT324_MOCK_V3;
