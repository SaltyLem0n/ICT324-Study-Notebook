/**
 * mock-exam-v2.js
 * ICT 324 Final Exam 1/2026 — Mock Exam Version 2 (Applied Business & Traps)
 * Exact 30-mark blueprint: Part 1 (3m), Part 2 (4m), Part 3 (3m), Part 4 (60 MCQs = 20m)
 */
const ICT324_MOCK_V2 = {
  id: "v2",
  title: "Exam Prep V2 · Applied Business & Exam Traps",
  subtitle: "Second complete 30-mark mock exam focusing on real-world twists, higher-FP cost thresholds, multi-value Laplace, and tricky MCQs.",
  durationMinutes: 150,
  writtenParts: [
    {
      part: "Part 1",
      marks: 3,
      title: "RFM + k-Means by Hand (No Calculator)",
      prompts: [
        {
          id: "v2-p1a",
          marks: 1,
          label: "1A · RFM Score, Segment & RFM vs. k-Means (1 mark)",
          question: "Customer Y has raw quintile bins Recency_bin = 4, Frequency_bin = 3, and Monetary_bin = 2.\n(i) Compute RFM_score = (6 − R_bin)×100 + F_bin×10 + M_bin.\n(ii) Assign the segment using Day 09 top-to-bottom rules and state 1 action.\n(iii) Give ONE key difference between RFM rules and k-Means clustering.",
          solution: `Step 1 — Compute RFM_score:
  R = 6 − 4 = 2,  F = 3,  M = 2
  RFM_score = (6 − 4)×100 + 3×10 + 2 = 232

Step 2 — Segment & Action (Top-to-Bottom Rules):
  Champion (R≥4,F≥4,M≥4)? No. Loyal (F≥4)? No. Big Spender (M≥4)? No.
  At Risk (R≤2, F≥3)? YES (R=2 and F=3) → At Risk.
  Action: Send a targeted win-back offer / discount before they churn completely.

Step 3 — RFM vs. k-Means (any 1 clear contrast):
  • RFM uses human-chosen quintile cutoffs/rules (easy to explain in Excel, evaluates R, F, M separately).
  • k-Means lets the algorithm discover groups jointly via Euclidean distance (scales to many columns, MUST normalize first).`
        },
        {
          id: "v2-p1b",
          marks: 2,
          label: "1B · 2D k-Means by Hand (2 marks)",
          question: "Cluster these 5 points with k = 2: A(0, 0), B(2, 0), C(4, 2), D(8, 6), E(8, 8).\nStart with centroids c1 = A(0, 0) and c2 = C(4, 2).\nShow every iteration clearly using squared distances d² until convergence. State the final clusters and final centroids.",
          solution: `Iteration 1 — Start c1=(0,0), c2=(4,2):
  A(0,0): d1² = 0,               d2² = 4²+2² = 20   → C1
  B(2,0): d1² = 2²+0² = 4,       d2² = 2²+2² = 8    → C1
  C(4,2): d1² = 4²+2² = 20,      d2² = 0            → C2
  D(8,6): d1² = 8²+6² = 100,     d2² = 4²+4² = 32   → C2
  E(8,8): d1² = 8²+8² = 128,     d2² = 4²+6² = 52   → C2
  Clusters: C1 = {A, B},  C2 = {C, D, E}

Move Centroids:
  new c1 = ((0+2)/2, (0+0)/2) = (1, 0)
  new c2 = ((4+8+8)/3, (2+6+8)/3) = (20/3, 16/3) ≈ (6.67, 5.33)

Iteration 2 — Re-assign with c1=(1,0), c2=(6.67, 5.33):
  A(0,0), B(2,0): clearly nearest to c1(1,0) → C1
  C(4,2): d1² = (4−1)² + (2−0)² = 9 + 4 = 13
          d2² = (4−6.67)² + (2−5.33)² = 2.67² + 3.33² ≈ 7.1 + 11.1 = 18.2
          13 < 18.2 → C MOVES to C1!
  D(8,6), E(8,8): clearly nearest to c2(6.67, 5.33) → C2
  Clusters: C1 = {A, B, C},  C2 = {D, E}

Move Centroids Again:
  final c1 = ((0+2+4)/3, (0+0+2)/3) = (2, 2/3) ≈ (2.00, 0.67)
  final c2 = ((8+8)/2, (6+8)/2) = (8, 7)

Iteration 3 — Convergence Check:
  C(4,2) to c1(2, 0.67): d1² = 4 + 1.78 = 5.78 vs to c2(8,7): d2² = 16 + 25 = 41 → stays C1.
  No point moves → CONVERGED!
  Final: C1 = {A, B, C} at (2.00, 0.67) and C2 = {D, E} at (8, 7).`
        }
      ]
    },
    {
      part: "Part 2",
      marks: 4,
      title: "Classifier Evaluation — Confusion Matrix, ROC/AUC, Lift, Threshold",
      prompts: [
        {
          id: "v2-p2a",
          marks: 1.5,
          label: "2A · Spam Filter Confusion Matrix (1.5 marks)",
          question: "A spam filter is evaluated on 200 emails (Positive = Spam): TP = 30, FN = 10, FP = 10, TN = 150.\nCompute Accuracy, Precision, Recall (TPR), FPR, and F1. Explain which metric (Precision or Recall) matters MORE for a spam filter and why.",
          solution: `Total N = 200 (Actual Spam = 40, Actual Ham = 160)
  Accuracy  = (30 + 150) / 200 = 180 / 200 = 90%
  Precision = 30 / (30 + 10)   = 30 / 40   = 75%
  Recall    = 30 / (30 + 10)   = 30 / 40   = 75%
  FPR       = 10 / (10 + 150)  = 10 / 160  = 1/16 = 6.25%
  F1        = 2·30 / (60 + 10 + 10) = 60 / 80 = 75%

Metric Priority: PRECISION matters more for a spam filter, because a False Positive (FP) sends a legitimate, important email to the spam folder, which hurts users much more than a missed spam email (FN) landing in the inbox.`
        },
        {
          id: "v2-p2b",
          marks: 1,
          label: "2B · Marketing Lead Lift Calculation (1 mark)",
          question: "Out of 500 sales leads (50 actual buyers), your model ranks all leads and the top 10% (50 leads) contains 15 actual buyers.\nCalculate Gain and Lift. Is this ranking useful compared to random calling?",
          solution: `Gain = buyers found / total buyers = 15 / 50 = 30%
Lift = Gain / top k% = 30% / 10% = 3.0×
Yes — Lift = 3.0× (> 1.0×), meaning the gains curve sits well above the random diagonal: calling the top 10% finds 3× as many buyers as random selection.`
        },
        {
          id: "v2-p2c",
          marks: 1.5,
          label: "2C · ROC/AUC & High-FP Cost Threshold (1.5 marks)",
          question: "(i) Model X has AUC = 0.50 and Model Y has AUC = 0.91. Interpret both values and state where a perfect classifier lies on the ROC plot.\n(ii) Blocking a legitimate email (FP) costs 3, while letting a spam email into the inbox (FN) costs 1. Compute the break-even probability threshold to block an email as spam.",
          solution: `(i) Model X (AUC = 0.50) performs no better than random coin flipping (diagonal line). Model Y (AUC = 0.91) is excellent: a random positive scores higher than a random negative 91% of the time. A perfect classifier sits at the top-left corner (FPR = 0, TPR = 1, AUC = 1.0).
(ii) Break-even: expected cost of letting through (FN) ≥ cost of blocking (FP)
    p × cost(FN) ≥ (1 − p) × cost(FP)
    p × 1 ≥ (1 − p) × 3  →  p ≥ 3 − 3p  →  4p ≥ 3  →  p ≥ 3/4 = 0.75.
    Formula check: thr = cost(FP) / (cost(FP) + cost(FN)) = 3 / (3 + 1) = 0.75.
    (Because FP costs more than FN, we require higher confidence ≥ 0.75 before flagging!)`
        }
      ]
    },
    {
      part: "Part 3",
      marks: 3,
      title: "Naïve Bayes (+ Laplace) & Judging an Accuracy Claim",
      prompts: [
        {
          id: "v2-p3a",
          marks: 1.5,
          label: "3A · Naïve Bayes with Different Attribute Cardinalities (1.5 marks)",
          question: "Loan dataset (10 applicants: 4 Approve, 6 Reject):\n• Income (3 values: High / Med / Low): Approve = [3 H, 1 M, 0 L], Reject = [1 H, 2 M, 3 L]\n• History (2 values: Good / Bad): Approve = [3 G, 1 B], Reject = [2 G, 4 B]\nPredict a new applicant {Income = Low, History = Good} using Laplace (+1) smoothing. Show adjusted denominators carefully!",
          solution: `Why Laplace? Income=Low has 0 count in Approve → would wipe out L(Approve) to 0.

Adjusted Denominators (WATCH V_attr!):
  Income has V = 3 values → Approve denom = 4 + 3 = 7  |  Reject denom = 6 + 3 = 9
  History has V = 2 values → Approve denom = 4 + 2 = 6 |  Reject denom = 6 + 2 = 8
  Priors stay unchanged: P(Approve) = 4/10 = 2/5,  P(Reject) = 6/10 = 3/5.

Likelihoods:
  L(Approve) = (4/10) × (0+1)/7 × (3+1)/6
             = (2/5) × (1/7) × (4/6) = (2/5) × (1/7) × (2/3) = 4 / 105 ≈ 0.0381

  L(Reject)  = (6/10) × (3+1)/9 × (2+1)/8
             = (3/5) × (4/9) × (3/8) = 36 / 360 = 1 / 10 = 0.1000

Normalization:
  Sum ≈ 0.0381 + 0.1000 = 0.1381
  P(Approve) ≈ 0.0381 / 0.1381 ≈ 27.6%   |   P(Reject) ≈ 0.1000 / 0.1381 ≈ 72.4%
  Prediction: REJECT (0.1000 is more than 2.5× larger than 0.0381).`
        },
        {
          id: "v2-p3b",
          marks: 1.5,
          label: "3B · Judging an Accuracy Claim (SMOTE Leak + Paired t-Test) (1.5 marks)",
          question: "A project team writes: \"Because churn was only 5% (50 of 1,000 rows), we applied SMOTE to the entire dataset to make it 50/50 balanced, then ran 10-fold CV and got 92% accuracy. Also, Logistic Regression (78.0%) beat XGBoost (77.1%) on the same 10 folds with paired t = 1.15 (critical value = 2.262), proving Logistic Regression is significantly better.\"\nIdentify ALL 3 major errors in their claim.",
          solution: `1. Severe SMOTE Data Leakage: Applying SMOTE BEFORE 10-fold CV generates synthetic minority points interpolated from rows that end up split across train and test folds, leaking test information and artificially inflating the 92% CV score. SMOTE MUST be applied strictly INSIDE each training fold only (while test folds keep the real 5% churn distribution!).
2. Accuracy on Imbalanced / Resampled Data is Misleading: Even after fixing SMOTE, reporting only accuracy hides real-world performance on the 5% minority class; they must report Majority Baseline (95%), Confusion Matrix, Recall, Precision, F1, and PR-AUC/ROC-AUC on untouched real test folds.
3. Misinterpreting the Paired t-Test: Because |t| = 1.15 < 2.262 (critical value for 9 df, 5% two-sided), there is NO statistical evidence of a real difference between Logistic Regression and XGBoost. The 0.9% gap is smaller than fold-to-fold noise — they must write "comparable", NOT "significantly better".`
        }
      ]
    }
  ],
  mcqs: [
    // GROUP A: RFM, k-means, silhouette, hierarchical, DBSCAN (15)
    { id: "v2-q01", topic: "RFM", question: "In the Day 09 Overdue Payment case, why did calling every overdue customer hurt the credit card company?", options: ["It lowered the number of features in the ABT", "Good customers who usually pay on time became dissatisfied and churned, while call/SMS costs stayed high", "K-Means cannot segment overdue payments", "NPL dropped to zero automatically"], correctIndex: 1, explanation: "Day 09 Slide 3: reminding usually-on-time customers caused churn while serial late payers caused NPL and high follow-up expense." },
    { id: "v2-q02", topic: "RFM", question: "In Turbo Prep, why do we divide date_diff([date], date_parse(\"12/1/2008\")) by 1000 / 3600 / 24?", options: ["To convert Thai Baht into USD", "Because date_diff returns milliseconds, so dividing converts it into days", "To normalize Recency to [0, 1]", "To reverse Recency into (6 − R)"], correctIndex: 1, explanation: "1000 ms/sec × 3600 sec/hr × 24 hr/day converts milliseconds to days." },
    { id: "v2-q03", topic: "RFM", question: "In the Day 09 top-to-bottom RFM rule table, a customer with R=5, F=2, M=5 belongs to which segment?", options: ["Champion (R≥4, F≥4, M≥4)", "Loyal (F≥4)", "Big Spender (M≥4)", "At Risk (R≤2, F≥3)"], correctIndex: 2, explanation: "Fails Champion (F=2<4) and Loyal (F=2<4); matches Big Spender (M≥4) next!" },
    { id: "v2-q04", topic: "RFM", question: "In Day 09's Mixture Model, which pairing is described as 'deep customer understanding, meaningful, but difficult to apply alone'?", options: ["Geographic × Demographic", "Psychographic × Behavioral", "Recency × Monetary", "Single × Complete linkage"], correctIndex: 1, explanation: "Psycho × Behavioral finds meaningful customers (e.g., top spender who loves beaches), then Geo × Demo tells you who/where they are." },
    { id: "v2-q05", topic: "k-Means", question: "Why do we set max_runs = 10 (multiple random starts) in AI Studio's Clustering (k-Means)?", options: ["To force 10 clusters regardless of k", "Because k-Means depends on initial centroids, so multiple runs find a better local optimum", "To turn k-Means into 10-fold Cross Validation", "To automatically detect outliers as noise"], correctIndex: 1, explanation: "Day 13 Slide 6: different random starting centroids can yield different local solutions; more runs pick the best one." },
    { id: "v2-q06", topic: "k-Means", question: "When does k-Means perform WEAKLY?", options: ["On large datasets (100,000+ rows)", "On round, similar-sized scaled customer blobs", "On odd/non-spherical shapes (like bananas), strong outliers, or when k is unknown", "When features are Z-scored"], correctIndex: 2, explanation: "k-Means assumes spherical clusters around means, so odd shapes and extreme outliers distort centroids." },
    { id: "v2-q07", topic: "k-Means", question: "For heavy-tailed monetary columns (e.g., a few billionaires among ordinary buyers), what extra transform does Day 13 Slide 10 recommend BEFORE scaling?", options: ["Multiplying by 100", "Applying a log transform first", "Applying Laplace (+1) smoothing", "Converting Monetary to an ID role"], correctIndex: 1, explanation: "Day 13 Slide 10: 'Heavy-tailed money columns: consider log first.'" },
    { id: "v2-q08", topic: "Silhouette", question: "A cluster evaluation gives Silhouette = −0.35 for Customer #42. What does this mean?", options: ["Customer #42 is closer to another cluster than to its own assigned cluster", "Customer #42 is at the exact centroid of its cluster", "Customer #42 has 35% recall", "The model has converged perfectly"], correctIndex: 0, explanation: "Negative silhouette means a > b (farther from own cluster than from nearest other cluster → misplaced)." },
    { id: "v2-q09", topic: "Clustering Eval", question: "In AI Studio's Cluster Distance Performance operator, for Davies-Bouldin index, which direction is BETTER?", options: ["Higher Davies-Bouldin is better", "Lower Davies-Bouldin is better", "Exactly 0.5 is ideal", "Only negative values are valid"], correctIndex: 1, explanation: "Day 13 Slide 28: Silhouette → higher is better; Inertia & Davies-Bouldin → lower is better." },
    { id: "v2-q10", topic: "Clustering Eval", question: "Which metric did Day 13 Slide 19 & 28 use to measure agreement between k-Means clusters and Ward Hierarchical clusters (scoring 0.33)?", options: ["F1-measure", "Adjusted Rand Index (ARI)", "Information Gain", "Paired t-test"], correctIndex: 1, explanation: "External metrics (ARI, Purity, NMI) compare clusters against labels or compare two clustering methods against each other." },
    { id: "v2-q11", topic: "Hierarchical", question: "Given 1D points {1, 2, 6, 8, 15}, using SINGLE linkage, what are the 4 merge heights in order (Day 13 Slide 20)?", options: ["1, 2, 4, 7", "1, 3, 5, 12", "2, 4, 6, 8", "1, 2, 6, 8"], correctIndex: 0, explanation: "{1}+{2} at 1; {6}+{8} at 2; {1,2}+{6,8} at |6−2|=4; +{15} at |15−8|=7. Big jump 4→7 suggests 2 clusters." },
    { id: "v2-q12", topic: "Hierarchical", question: "Which hierarchical linkage merges the pair of clusters that adds the LEAST total variance/spread (and is used in Day 13's lab)?", options: ["Single linkage", "Complete linkage", "Ward linkage", "Random linkage"], correctIndex: 2, explanation: "Ward linkage minimizes within-cluster variance increase at each merge." },
    { id: "v2-q13", topic: "Hierarchical", question: "Why is Hierarchical clustering generally limited to smaller datasets (< ~5,000 rows)?", options: ["It requires computing and updating pairwise distances across all points/clusters", "It cannot handle numeric columns", "It requires choosing k before starting", "It only works in 1D"], correctIndex: 0, explanation: "Day 13 Slide 27: Hierarchical is best for small datasets (< ~5k) due to O(N²)/O(N³) pairwise distance cost." },
    { id: "v2-q14", topic: "DBSCAN", question: "Why did DBSCAN fail to find useful segments on the 1,990-customer RFM dataset (Day 13 Slide 25)?", options: ["RFM has categorical labels", "RFM customers form one continuous cloud with no real density gaps (eps=0.3 called 23% noise; eps=0.8 merged everything into 1 cluster)", "DBSCAN cannot work on 3 columns", "DBSCAN requires specifying k = 4"], correctIndex: 1, explanation: "DBSCAN needs real density gaps; on a continuous cloud it either fragments with huge noise or merges everything into 1 blob." },
    { id: "v2-q15", topic: "DBSCAN", question: "How do practitioners choose a good value for 'eps' in DBSCAN (Day 13 Slide 25)?", options: ["From a k-distance plot", "Using (6 − R)", "Using Laplace (+1)", "By setting eps = 0.5 always"], correctIndex: 0, explanation: "Day 13 Slide 25: 'Choose eps from a k-distance plot, or use DBSCAN for data with real density gaps and outliers.'" },

    // GROUP B: Confusion matrix, precision, recall, ROC/AUC, lift, threshold (15)
    { id: "v2-q16", topic: "Task Types", question: "Which of the following is a REGRESSION (prediction) problem rather than classification?", options: ["Predicting whether a loan will default (Yes/No)", "Predicting a house's sale price in Thai Baht", "Grouping shoppers with no labels", "Finding items frequently bought together"], correctIndex: 1, explanation: "Regression predicts a continuous numeric target; Classification predicts a category." },
    { id: "v2-q17", topic: "Metrics", question: "In a confusion matrix with TP = 9, FN = 1, FP = 41, TN = 49 (N = 100), what are Recall and Precision?", options: ["Recall = 90%, Precision = 18%", "Recall = 18%, Precision = 90%", "Recall = 58%, Precision = 90%", "Recall = 90%, Precision = 58%"], correctIndex: 0, explanation: "Recall = 9/(9+1) = 90%; Precision = 9/(9+41) = 9/50 = 18%." },
    { id: "v2-q18", topic: "Metrics", question: "What is the Negative Class Recall (Specificity) formula shown on Day 10 Slide 15 & 17?", options: ["TN / (TN + FP)", "TN / (TN + FN)", "TP / (TP + FN)", "FP / (FP + TN)"], correctIndex: 0, explanation: "Negative Recall = TN / (TN + FP) = 1 − FPR (fraction of actual negatives correctly cleared)." },
    { id: "v2-q19", topic: "Metrics", question: "In Lab 2 on diabetes data (Day 10 Slide 40), why did Naïve Bayes (75.5% Acc, 60.8% Recall) beat default Decision Tree (71.4% Acc, 34.0% Recall) for medical screening?", options: ["Because 75.5% is 4 points higher so std dev doesn't matter", "Because the Decision Tree missed 2 out of every 3 diabetics (only 34% Recall), whereas screening prioritizes Recall", "Because Naïve Bayes does not use probability", "Because Decision Trees had 0% precision"], correctIndex: 1, explanation: "Accuracy std dev was ±4.7% so 71% vs 75% alone wasn't decisive—the real clinical win was Recall (60.8% vs 34.0%)." },
    { id: "v2-q20", topic: "Metrics", question: "Why is F1-measure computed as the HARMONIC mean 2PR/(P+R) instead of the simple average (P+R)/2?", options: ["Because harmonic mean punishes extreme imbalance between P and R (e.g., P=100%, R=0% gives F1=0%, not 50%)", "Because (P+R)/2 can exceed 100%", "Because harmonic mean ignores TP", "Only because it requires a calculator"], correctIndex: 0, explanation: "If Recall = 0% and Precision = 100%, arithmetic mean gives 50%, hiding total failure; harmonic mean (F1) rightly gives 0%." },
    { id: "v2-q21", topic: "ROC/AUC", question: "An AUC of 0.72 is categorized by Day 10 Slide 21 as:", options: ["Coin flip", "Fair", "Good", "Excellent"], correctIndex: 1, explanation: "Day 10 Slide 21: 0.5 coin flip, 0.7 fair, 0.8 good, 0.9+ excellent." },
    { id: "v2-q22", topic: "ROC/AUC", question: "Each individual point along an ROC curve represents:", options: ["One training fold in 10-fold CV", "One specific decision probability threshold (trading higher TPR for higher FPR)", "One feature in the dataset", "One cluster centroid"], correctIndex: 1, explanation: "Sweeping the probability threshold from 1.0 down to 0.0 traces the ROC curve from (0,0) to (1,1)." },
    { id: "v2-q23", topic: "ROC/AUC", question: "Suppose you multiply every model's predicted probability score by 0.5 (keeping the exact same ranking order). What happens to AUC?", options: ["AUC is cut in half", "AUC stays 100% unchanged", "AUC doubles", "AUC becomes 0.5"], correctIndex: 1, explanation: "AUC depends ONLY on the ranking order of positive vs. negative scores." },
    { id: "v2-q24", topic: "Lift", question: "On a gains curve, what does the 45-degree diagonal line represent?", options: ["A perfect oracle classifier", "Random selection without a model (checking top k% finds k% of positives → Lift = 1.0×)", "Overfitting on training data", "Zero false positives"], correctIndex: 1, explanation: "Random selection captures k% of positives in k% of contacts; any curve above the diagonal adds lift." },
    { id: "v2-q25", topic: "Lift", question: "If Top 25% of ranked customers catches 50% of responders, what is the Lift?", options: ["0.5×", "1.25×", "2.0×", "4.0×"], correctIndex: 2, explanation: "Lift = Gain / k% = 50% / 25% = 2.0×." },
    { id: "v2-q26", topic: "Threshold", question: "Raising the probability threshold from 0.5 to 0.8 generally causes:", options: ["Higher Precision and lower Recall (fewer predictions flagged positive)", "Lower Precision and higher Recall", "Higher FPR and higher Recall", "A new set of decision tree splits"], correctIndex: 0, explanation: "Requiring higher confidence flags fewer cases → fewer false alarms (Precision ↑) but misses more real positives (Recall ↓)." },
    { id: "v2-q27", topic: "Threshold", question: "A missed equipment failure (FN) costs $900, while an unnecessary inspection (FP) costs $100. What is the cost-based break-even threshold?", options: ["0.90", "0.10", "0.50", "0.11"], correctIndex: 1, explanation: "thr = cost(FP) / (cost(FP) + cost(FN)) = 100 / (100 + 900) = 100 / 1000 = 0.10." },
    { id: "v2-q28", topic: "Threshold", question: "When Day 12 Slide 19 moved Logistic Regression's threshold down from 0.5 to 0.2 on diabetes data, Recall jumped to 90% while Precision dropped to 52%. Did the underlying trained weights change?", options: ["Yes, the model was retrained with SMOTE", "No — the model did not change at all; only the decision cutoff changed", "Yes, k-NN replaced Logistic Regression", "Yes, 4 features were dropped"], correctIndex: 1, explanation: "Moving the threshold requires zero retraining; it only changes the decision rule applied to predicted probabilities." },
    { id: "v2-q29", topic: "Metrics", question: "Which metric is especially informative (alongside Recall, Precision, F1) when the positive class is very rare (e.g., 1% fraud) (Day 12 Slide 16)?", options: ["Training accuracy", "PR-AUC (Precision-Recall AUC)", "Davies-Bouldin index", "Euclidean distance"], correctIndex: 1, explanation: "On extreme class imbalance (1–5% positive), ROC-AUC can look optimistic because TN is huge; PR-AUC focuses directly on the rare positive class." },
    { id: "v2-q30", topic: "Baseline", question: "Why should you ALWAYS report the majority-class baseline next to your classifier's accuracy?", options: ["To prove your model actually learned something useful beyond guessing the most frequent class", "Because AI Studio refuses to run without it", "Because baseline accuracy is always 50%", "To calculate Laplace smoothing"], correctIndex: 0, explanation: "Day 10 Slide 8: 'Your model must beat the baseline before its accuracy means anything.'" },

    // GROUP C: Decision Tree, Naive Bayes, k-NN, SVM, RF, Boosting, NN/CNN (15)
    { id: "v2-q31", topic: "Decision Tree", question: "If a split creates two child nodes [4 Yes, 0 No] and [0 Yes, 6 No], what is the weighted entropy AFTER the split?", options: ["1.000 bits", "0.971 bits", "0.000 bits", "0.500 bits"], correctIndex: 2, explanation: "Both child nodes are 100% pure (H=0), so Info_after = (4/10)*0 + (6/10)*0 = 0 bits!" },
    { id: "v2-q32", topic: "Decision Tree", question: "Which statement about Decision Trees vs. IF-THEN Rules (Day 11 Slide 14) is TRUE?", options: ["A tree can ALWAYS be converted to IF-THEN rules, but an arbitrary rule set cannot always be converted back into a tree", "Rules can always become a tree, but trees cannot become rules", "Decision Trees require Min-Max scaling before calculating Information Gain", "Decision Trees cannot handle categorical attributes"], correctIndex: 0, explanation: "Root-to-leaf paths directly yield mutually exclusive IF-THEN rules; arbitrary overlapping rules may not form a single tree." },
    { id: "v2-q33", topic: "Decision Tree", question: "Why does a Decision Tree NOT need feature normalization (e.g., Z-score or Min-Max)?", options: ["It uses Euclidean distance", "Threshold splits (e.g., Glucose > 120) depend only on rank/order within each single column, not distances across columns", "It automatically deletes large numbers", "Entropy only works on integers"], correctIndex: 1, explanation: "Monotonic scaling doesn't change the ordering of values along a single axis, so tree split quality is unaffected." },
    { id: "v2-q34", topic: "Naïve Bayes", question: "In Naïve Bayes, which scenario is it ESPECIALLY strong at (Day 10 Slide 29 & 41)?", options: ["Small datasets (< 1,000 rows), text classification, and as a fast baseline", "Image recognition with 1 million RGB pixels", "Strongly correlated numeric columns with zero smoothing", "Unsupervised customer clustering"], correctIndex: 0, explanation: "Naïve Bayes is ultra-fast, works great on small data and high-dimensional text (spam/NLP), and makes a strong baseline." },
    { id: "v2-q35", topic: "Naïve Bayes", question: "In Laplace smoothing, do the class PRIOR probabilities P(Yes) and P(No) get +1 added to them in Dr. Kritsada's Day 11 demo?", options: ["Yes, priors become 10/16 and 6/16", "No — only attribute-value conditional counts get +1 (priors remain 9/14 and 5/14)", "Priors are always set to 0.5", "Priors are deleted"], correctIndex: 1, explanation: "Check Day 11 Slides 1–4: Priors stay 9/14 and 5/14 while conditional attribute tables get +1 and +V_attr." },
    { id: "v2-q36", topic: "k-NN", question: "Why is k-NN called a 'lazy learner' and what is its speed profile (Day 10 Slide 33 & 41)?", options: ["Fast training / fast prediction", "No training step (just stores data) / SLOW prediction on big data (must compute distance to every stored row)", "Slow training / instant prediction", "Only uses 1 training row"], correctIndex: 1, explanation: "k-NN does zero work at train time, pushing all distance computation to prediction time." },
    { id: "v2-q37", topic: "k-NN", question: "In Day 10 Slide 34 (Query Age 30, Income 40k vs A(31, 52k) and B(60, 41k)), why did raw Euclidean distance pick the 60-year-old B as 'closest'?", options: ["Because Age 60 is closer to 30 than 31", "Because Income's 12,000 difference swamped Age's 30-year difference in raw units", "Because Min-Max scaling broke the distance", "Because k was set to 15"], correctIndex: 1, explanation: "Unnormalized Income differences (thousands) completely drown out Age differences (tens)." },
    { id: "v2-q38", topic: "Logistic Regression", question: "What loss function is Logistic Regression trained to minimize?", options: ["Euclidean Inertia (WCSS)", "Log Loss (binary cross-entropy)", "Davies-Bouldin Index", "Silhouette Loss"], correctIndex: 1, explanation: "Logistic Regression optimizes Log Loss, which heavily penalizes confident wrong probability predictions." },
    { id: "v2-q39", topic: "SVM", question: "In an SVM, what does a VERY SMALL value of C (like C = 0.1 with small gamma on Day 12 Slide 13) risk doing?", options: ["Underfitting (too soft/wide margin, predicting almost nobody positive)", "Memorizing every single training point", "Deleting the RBF kernel", "Turning SVM into Random Forest"], correctIndex: 0, explanation: "Day 12 Slide 13: C=0.1, gamma=0.01 produced F1=0.7% (severe underfitting, almost all predicted negative)." },
    { id: "v2-q40", topic: "SVM", question: "Which data points actually determine the position of the SVM decision boundary?", options: ["Every point in the dataset equally", "Only the closest boundary points called Support Vectors", "Only the negative class mean", "Only the farthest outliers"], correctIndex: 1, explanation: "Points far from the margin can move without changing the hyperplane; only the support vectors anchor the margin." },
    { id: "v2-q41", topic: "Random Forest", question: "In Random Forest, what are the TWO sources of randomness that decorrelate the individual trees?", options: ["Laplace smoothing and Sigmoid", "Bootstrapping training rows (with replacement) AND choosing a random subset of features at each split", "Shuffling test labels and removing centroids", "Max Pooling and Stride"], correctIndex: 1, explanation: "Bootstrap sampling + random feature subsampling (max_features) ensures trees don't all look identical." },
    { id: "v2-q42", topic: "Boosting", question: "In Gradient Boosting / XGBoost, what does the 'learning_rate' (eta) hyperparameter control?", options: ["How many folds are in Cross Validation", "Shrinkage applied to each new sequential tree's contribution (smaller learning_rate prevents overfitting but needs more trees)", "The radius eps around core points", "The number of RFM quintiles"], correctIndex: 1, explanation: "Lower learning_rate makes smaller, more careful updates per boosting round, trading off against n_estimators." },
    { id: "v2-q43", topic: "Neural Nets", question: "Why do hidden layers in a Neural Network use a non-linear activation function like ReLU(z) = max(0, z)?", options: ["Without non-linearity, stacking multiple linear layers collapses into a single linear model unable to learn complex curves", "To convert probabilities into negative numbers", "To avoid scaling input features", "To compute Information Gain"], correctIndex: 0, explanation: "Non-linear activations unlock complex, non-linear decision boundaries across hidden layers." },
    { id: "v2-q44", topic: "CNN", question: "Why does feeding a raw 2D image directly into a standard dense Neural Network (MLP) work poorly compared to a CNN?", options: ["Flattening an image destroys 2D pixel neighborhood/spatial structure and explodes the number of weights", "Dense networks cannot use ReLU", "Images have no numeric pixel values", "CNNs do not use backpropagation"], correctIndex: 0, explanation: "CNNs share small sliding filter weights across 2D space, preserving edges/textures with far fewer parameters." },
    { id: "v2-q45", topic: "CNN", question: "Your project dataset is a 5,000-row CSV table of customer age, income, clicks, and tenure to predict churn. Should you use a CNN?", options: ["Yes, CNNs are always best for every dataset", "No — CNNs are for spatial/image grids; use Gradient Boosting (XGBoost), Random Forest, or Logistic Regression for tabular CSVs", "Yes, if you set k = 5", "Only if you disable normalization"], correctIndex: 1, explanation: "Classic Day 11 'when to use a CNN' rule: CNNs excel on images/grids; tree ensembles & linear models dominate tabular data." },

    // GROUP D: Cross-validation, leakage, tuning, class imbalance (15)
    { id: "v2-q46", topic: "Validation", question: "What does 'stratified' sampling mean in 10-fold Stratified Cross-Validation?", options: ["Sorting rows by ID before splitting", "Keeping the same class proportion (e.g., 35% positive / 65% negative) inside every single fold", "Deleting the minority class from test folds", "Running k-Means before classification"], correctIndex: 1, explanation: "Stratification guarantees every fold reflects the dataset's true class ratio—vital on imbalanced data." },
    { id: "v2-q47", topic: "Validation", question: "In Day 10 Slide 10, as a Decision Tree's depth increases on diabetes data, training accuracy climbs toward 100% while 10-fold CV accuracy drops. This is the classic signature of:", options: ["Underfitting", "Overfitting", "Data Leakage", "Convergence"], correctIndex: 1, explanation: "High train score + falling unseen CV score = overfitting (memorizing training noise)." },
    { id: "v2-q48", topic: "Leakage", question: "Which of these pipelines is 100% LEAKAGE-SAFE?", options: ["Replace Missing Values (mean on all rows) → 10-fold CV → SVM", "10-fold CV → inside Training side: Replace Missing Values → Normalize → Feature Selection → SVM → Group Models → Test side: Apply Model", "SMOTE on all rows → 10-fold CV → Random Forest", "Select top 10 features by ANOVA F on all rows → 10-fold CV → Logistic Regression"], correctIndex: 1, explanation: "EVERY preprocessing step that learns from data (imputing, scaling, resampling, feature selection) must fit strictly inside each training fold." },
    { id: "v2-q49", topic: "Leakage", question: "In Day 12 Experiment A (k-NN on diabetes), why was the leakage gap only 0.3 points (74.1% leaky vs 73.8% safe), yet leakage is STILL dangerous?", options: ["Because 0.3 points is small here only because 8 cols/768 rows barely reveal the test mean; with high-dimensional feature selection or SMOTE, leakage can invent a fake 76.7% model on pure noise!", "Because k-NN never suffers from leakage", "Because 74.1% is lower than 65.1%", "Because diabetes data has no test set"], correctIndex: 0, explanation: "Day 12 Slide 6: 'Small here ≠ small always.' Experiment B proved leakage creates fake models from pure noise." },
    { id: "v2-q50", topic: "Tuning", question: "What is the purpose of a three-way split (Training / Validation / Test)?", options: ["Train builds the model, Validation chooses hyperparameters, Test is touched ONCE at the very end for the honest final score", "All three sets are merged before scoring", "Test picks C and gamma while Train scores", "Validation replaces the need for labels"], correctIndex: 0, explanation: "Day 12 Slide 10: keeping Test completely untouched during tuning prevents optimistic bias." },
    { id: "v2-q51", topic: "Tuning", question: "If a 3×3 SVM grid (9 combos) in 5-inner × 10-outer Nested CV takes 450 fits, and you add a THIRD hyperparameter with 4 values, how many inner fits does it take now (Day 12 Slide 12)?", options: ["454 fits", "900 fits", "1,800 fits", "3,600 fits"], correctIndex: 2, explanation: "3 × 3 × 4 = 36 combinations × 5 inner × 10 outer = 1,800 inner fits! That's why coarse-to-fine log grids or random search matter." },
    { id: "v2-q52", topic: "Tuning", question: "When grid search becomes too slow (e.g., a neural net taking 10 seconds per fit), what budget strategy does Day 12 Slide 12 recommend?", options: ["Tune directly on the test set", "Start with a coarse grid on a log scale and zoom in around the winner, or use random search with a fixed budget", "Drop cross-validation and use training accuracy", "Set all hyperparameters to 0"], correctIndex: 1, explanation: "Coarse log-scale grid + zoom in, or fixed-budget random search saves hours without cheating." },
    { id: "v2-q53", topic: "Imbalance", question: "What are the FOUR main techniques for handling an imbalanced label taught on Day 12 Slide 16?", options: ["k-Means, DBSCAN, Ward, RFM", "Class weights, Resampling (under/over/SMOTE inside fold), Moving the threshold, and Better metrics", "Single linkage, Complete linkage, Silhouette, Inertia", "Laplace, Entropy, Gain, Pivot"], correctIndex: 1, explanation: "Start with class_weight='balanced', consider in-fold resampling/SMOTE, adjust threshold, and always report Recall/Precision/F1/PR-AUC." },
    { id: "v2-q54", topic: "Imbalance", question: "In Day 12 Slide 17, why is SMOTE synthetic data NOT truly 'new information'?", options: ["It interpolates new points strictly on the line segment between two existing minority neighbors (a + λ(b−a))", "It duplicates the majority class", "It deletes half the columns", "It sets all labels to positive"], correctIndex: 0, explanation: "Because SMOTE interpolates existing minority points, running it before splitting puts near-copies across train and test." },
    { id: "v2-q55", topic: "Imbalance", question: "Which imbalance technique is usually the EASIEST first thing to try (Day 12 Slide 16)?", options: ["Building a CNN", "Class weights (e.g., class_weight = 'balanced')", "Collecting 10 million new rows", "Deleting the label column"], correctIndex: 1, explanation: "Day 12 Slide 16: 'Easiest. Start here (class_weight=\"balanced\").'" },
    { id: "v2-q56", topic: "Feature Selection", question: "Forward selection and backward elimination (which repeatedly train the model on different feature subsets) belong to which family?", options: ["Filter", "Wrapper", "Embedded", "Unsupervised"], correctIndex: 1, explanation: "Wrapper methods wrap around the learning algorithm to evaluate candidate feature subsets." },
    { id: "v2-q57", topic: "Feature Selection", question: "On diabetes data (Day 12 Slide 23), keeping the top 4 features (Pregnancies, Glucose, BMI, Age) gave 77.1% CV accuracy vs. 77.2% with all 8. What is the key takeaway?", options: ["Half the columns gave virtually the same accuracy — cheaper data collection & easier explanation (remove only if it doesn't hurt)", "Those 4 features are proven to CAUSE diabetes", "All 8 features must always be deleted", "Feature selection should be done before CV"], correctIndex: 0, explanation: "Also remember Day 12 Slide 23's warning: Feature importance = association, NOT causation!" },
    { id: "v2-q58", topic: "Model Comparison", question: "Why does Day 12 Slide 24 add a caution that the 10-fold paired t-test is slightly optimistic?", options: ["Because the 10 training folds overlap heavily (sharing 8/9 of training data), violating strict independence; repeated CV helps", "Because 10 folds has 100 degrees of freedom", "Because t-tests only work on k-Means", "Because critical t is 0.5"], correctIndex: 0, explanation: "Overlapping training folds create slight correlation; repeated CV (e.g., 5×10-fold) stabilizes estimates." },
    { id: "v2-q59", topic: "Reporting", question: "According to the Day 12 Slide 26 Results Checklist, what is the typical mistake when reporting Hyperparameter Tuning?", options: ["Using Nested CV", "Reporting the best grid cell's validation/test score directly (optimistic selection bias)", "Documenting the search space", "Fixing a random seed"], correctIndex: 1, explanation: "Reporting the highest cell from a grid search on the test set is optimistic; use Nested CV for the honest score." },
    { id: "v2-q60", topic: "AI Studio", question: "In AI Studio Auto Model (Day 10 Slide 38), why can you NOT directly compare Auto Model's accuracy against your manual 10-fold CV table?", options: ["Auto Model usually validates with a hold-out split rather than identical 10-fold CV folds (and doesn't include k-NN)", "Auto Model only runs DBSCAN", "Auto Model does not compute accuracy", "Auto Model deletes the label column"], correctIndex: 0, explanation: "Day 10 Slide 38: Auto Model uses a hold-out split—compare models within Auto Model to each other, not against a different CV split." }
  ]
};

if (typeof window !== "undefined") window.ICT324_MOCK_V2 = ICT324_MOCK_V2;
if (typeof module !== "undefined" && module.exports) module.exports = ICT324_MOCK_V2;
