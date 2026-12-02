/**
 * mock-exam-v1.js
 * ICT 324 Final Exam 1/2026 — Mock Exam Version 1 (Core Exam Simulation)
 * Exact 30-mark blueprint: Part 1 (3m), Part 2 (4m), Part 3 (3m), Part 4 (60 MCQs = 20m)
 */
const ICT324_MOCK_V1 = {
  id: "v1",
  title: "Exam Prep V1 · Core Final Simulation",
  subtitle: "Matches the exact 30-mark structure (Parts 1–3 by hand without calculator + 60 MCQs).",
  durationMinutes: 150,
  writtenParts: [
    {
      part: "Part 1",
      marks: 3,
      title: "RFM + k-Means by Hand (No Calculator)",
      prompts: [
        {
          id: "v1-p1a",
          marks: 1,
          label: "1A · RFM Score & Segment (1 mark)",
          question: "After quintile discretization (bins 1–5) in Turbo Prep, Customer X falls into raw Recency bin = 2, Frequency bin = 5, and Monetary bin = 4.\n(i) Compute RFM_score = (6 − R_bin)×100 + F_bin×10 + M_bin.\n(ii) Explain in one sentence why Recency uses (6 − R_bin).\n(iii) Assign Customer X's segment using the Day 09 top-to-bottom rules and state 1 business action.",
          solution: `Step 1 — Reverse Recency & Compute Code:
  R = 6 − 2 = 4,  F = 5,  M = 4
  RFM_score = (6 − 2)×100 + 5×10 + 4 = 454

Step 2 — Why (6 − R_bin)?
  Fewer days since the last purchase is BETTER, but quintile binning puts the smallest day counts into bin 1. Subtracting from 6 flips 1→5 and 5→1 so score 5 ALWAYS means best across R, F, and M.

Step 3 — Segment & Action (Top-to-Bottom Rules):
  R=4 (≥4), F=5 (≥4), M=4 (≥4) → Champion.
  Action: Reward loyalty with VIP perks, early access, or exclusive new-product offers.`
        },
        {
          id: "v1-p1b",
          marks: 2,
          label: "1B · 2D k-Means by Hand (2 marks)",
          question: "Cluster these 5 points with k = 2: P1(1, 1), P2(1, 3), P3(3, 2), P4(7, 7), P5(9, 7).\nStart with centroids c1 = P1(1, 1) and c2 = P3(3, 2).\nShow your work clearly (tip: compare squared distances d² without a calculator!) until k-means converges. State the final clusters and final centroids.",
          solution: `Iteration 1 — Start c1=(1,1), c2=(3,2):
  P1(1,1): d1² = 0,               d2² = 2²+1² = 5   → C1
  P2(1,3): d1² = 0²+2² = 4,       d2² = 2²+1² = 5   → C1
  P3(3,2): d1² = 2²+1² = 5,       d2² = 0           → C2
  P4(7,7): d1² = 6²+6² = 72,      d2² = 4²+5² = 41  → C2
  P5(9,7): d1² = 8²+6² = 100,     d2² = 6²+5² = 61  → C2
  Clusters: C1 = {P1, P2},  C2 = {P3, P4, P5}

Move Centroids:
  new c1 = ((1+1)/2, (1+3)/2) = (1, 2)
  new c2 = ((3+7+9)/3, (2+7+7)/3) = (19/3, 16/3) ≈ (6.33, 5.33)

Iteration 2 — Re-assign with c1=(1,2), c2=(6.33, 5.33):
  P1(1,1): d1² = 1,  clearly closer to c1 → C1
  P2(1,3): d1² = 1,  clearly closer to c1 → C1
  P3(3,2): d1² = (3−1)² + (2−2)² = 4
           d2² = (3−6.33)² + (2−5.33)² = 3.33² + 3.33² ≈ 22.2 → P3 MOVES to C1!
  P4(7,7): d2² ≈ 0.67² + 1.67² ≈ 3.24 < d1²=61 → C2
  P5(9,7): d2² ≈ 2.67² + 1.67² ≈ 9.9  < d1²=89 → C2
  Clusters: C1 = {P1, P2, P3},  C2 = {P4, P5}

Move Centroids Again:
  final c1 = ((1+1+3)/3, (1+3+2)/3) = (5/3, 2) ≈ (1.67, 2.00)
  final c2 = ((7+9)/2, (7+7)/2) = (8, 7)

Iteration 3 — Convergence Check:
  P3(3,2) to c1(1.67,2): d1² ≈ 1.78 vs to c2(8,7): d2² = 25+25 = 50 → stays C1.
  No point changes cluster → CONVERGED!
  Final: C1 = {P1, P2, P3} at (1.67, 2.00) and C2 = {P4, P5} at (8, 7).`
        }
      ]
    },
    {
      part: "Part 2",
      marks: 4,
      title: "Classifier Evaluation — Confusion Matrix, ROC/AUC, Lift, Threshold",
      prompts: [
        {
          id: "v1-p2a",
          marks: 1.5,
          label: "2A · Confusion Matrix & Metrics (1.5 marks)",
          question: "A fraud detector is tested on 100 transactions: TP = 15, FN = 5, FP = 10, TN = 70.\nCompute: (i) Accuracy, (ii) Majority Baseline Accuracy, (iii) Precision, (iv) Recall (TPR), (v) FPR, and (vi) F1-measure (show your fraction steps!).",
          solution: `Total N = 15 + 5 + 10 + 70 = 100 (Actual + = 20, Actual − = 80)
  (i)   Accuracy  = (15 + 70) / 100 = 85 / 100 = 85%
  (ii)  Baseline  = max(20, 80) / 100 = 80 / 100 = 80% (always predict negative)
  (iii) Precision = TP / (TP + FP) = 15 / (15 + 10) = 15 / 25 = 3/5 = 60%
  (iv)  Recall    = TP / (TP + FN) = 15 / (15 + 5)  = 15 / 20 = 3/4 = 75%
  (v)   FPR       = FP / (FP + TN) = 10 / (10 + 70) = 10 / 80 = 1/8 = 12.5%
  (vi)  F1 (no-calc shortcut) = 2·TP / (2·TP + FP + FN)
                              = 30 / (30 + 10 + 5) = 30 / 45 = 2/3 ≈ 66.7%`
        },
        {
          id: "v1-p2b",
          marks: 1,
          label: "2B · Lift Chart Calculation (1 mark)",
          question: "Out of 200 customers (40 actual churners), you rank everyone by predicted churn probability and inspect the top 20% (40 customers), finding 20 actual churners.\nCompute Gain and Lift, and interpret what the Lift number means in plain English.",
          solution: `Gain = positives found / total positives = 20 / 40 = 0.50 = 50%
Lift = Gain / top k% = 50% / 20% = 2.5×
Interpretation: Calling the top 20% ranked by the model catches 2.5 times as many churners as calling 20% of customers at random (random would catch only 20%).`
        },
        {
          id: "v1-p2c",
          marks: 1.5,
          label: "2C · ROC/AUC & Cost-Based Threshold (1.5 marks)",
          question: "(i) A classifier has AUC = 0.84. What does 0.84 mean? If you lower the decision threshold from 0.5 to 0.3, what happens to Recall, Precision, and AUC?\n(ii) Missing a fraudulent transaction (FN) costs 4, while investigating a false alarm (FP) costs 1. Derive the break-even probability threshold.",
          solution: `(i) AUC = 0.84 (good) means there is an 84% probability that a randomly selected positive (fraud) scores higher than a randomly selected negative (normal).
    Lowering threshold 0.5 → 0.3 flags more cases: Recall INCREASES, Precision DECREASES (more FP), and AUC stays UNCHANGED (because the model's ranking did not change—only the cutoff moved).
(ii) Break-even rule: expected cost of ignoring ≥ cost of flagging
    p × cost(FN) ≥ (1 − p) × cost(FP)
    4p ≥ (1 − p) × 1  →  5p ≥ 1  →  p ≥ 1/5 = 0.20.
    Formula check: thr = cost(FP) / (cost(FP) + cost(FN)) = 1 / (1 + 4) = 0.20.`
        }
      ]
    },
    {
      part: "Part 3",
      marks: 3,
      title: "Naïve Bayes (+ Laplace) & Judging an Accuracy Claim",
      prompts: [
        {
          id: "v1-p3a",
          marks: 1.5,
          label: "3A · Naïve Bayes with Laplace Smoothing (1.5 marks)",
          question: "Training set of 10 emails (6 Spam, 4 Ham):\n• HasLink (Yes / No): Spam = [5 Yes, 1 No], Ham = [0 Yes, 4 No]\n• FreeWord (Yes / No): Spam = [4 Yes, 2 No], Ham = [1 Yes, 3 No]\nPredict the class of a new email {HasLink = Yes, FreeWord = No} using Laplace (+1) smoothing. Show likelihoods, normalization, and why Laplace was necessary.",
          solution: `Why Laplace? HasLink=Yes appeared 0 times in Ham → without Laplace, L(Ham) becomes 0 and wipes out the class.

Adjusted Denominators (both attributes have V = 2 values):
  Spam denom = 6 + 2 = 8  |  Ham denom = 4 + 2 = 6  |  Priors stay 6/10 and 4/10!

Likelihoods (simplify fractions first!):
  L(Spam) = P(Spam) × P(HasLink=Yes|Spam) × P(FreeWord=No|Spam)
          = (6/10) × (5+1)/8 × (2+1)/8
          = (3/5) × (6/8) × (3/8) = (3/5) × (3/4) × (3/8) = 27 / 160 ≈ 0.1688

  L(Ham)  = P(Ham) × P(HasLink=Yes|Ham) × P(FreeWord=No|Ham)
          = (4/10) × (0+1)/6 × (3+1)/6
          = (2/5) × (1/6) × (4/6) = (2/5) × (1/6) × (2/3) = 4 / 90 = 2 / 45 ≈ 0.0444

Normalization:
  Sum ≈ 0.1688 + 0.0444 = 0.2132
  P(Spam) ≈ 0.1688 / 0.2132 ≈ 79.2%   |   P(Ham) ≈ 20.8%
  Prediction: SPAM (clearly larger likelihood: 27/160 > 2/45).`
        },
        {
          id: "v1-p3b",
          marks: 1.5,
          label: "3B · Judging an Accuracy Claim (1.5 marks)",
          question: "A student reports: \"My Decision Tree reached 96% accuracy on a 10,000-row rare-disease dataset (only 4% positive), evaluated on the full dataset after Z-score normalizing all rows before splitting. It beat Random Forest (95.4%) by 0.6%, so our Decision Tree is clearly the best model.\"\nIdentify at least 3 distinct methodological flaws and state what must be reported instead.",
          solution: `Any 3–5 of these clear flaws earn full marks:
1. Majority Baseline / Accuracy Paradox: Since 96% of patients are negative, a lazy model predicting "negative" for everyone already gets 96% accuracy with 0% Recall! The tree did not even beat the baseline.
2. Wrong Metric for Imbalanced Medical Screening: Accuracy hides missed sick patients (FN). Must report Confusion Matrix, Recall (priority for screening!), Precision, F1, and AUC.
3. Evaluating on Training/Full Data (Overfitting): Scoring on the full/training dataset measures memorization, not generalization. Must evaluate on unseen data via 10-fold Stratified Cross-Validation (mean ± std. dev.).
4. Data Leakage: Normalizing ALL rows before splitting leaks test-fold mean/std into training. Scaling must be placed INSIDE each training fold (and note: Decision Trees don't even need scaling!).
5. Unjustified Winner on 0.6% Gap: A 0.6% gap is likely fold noise. Must check mean ± std. dev. and a paired t-test (10 folds, crit 2.262); if |t| < 2.262, report models as "comparable".`
        }
      ]
    }
  ],
  mcqs: [
    // GROUP A: RFM, k-means, silhouette, hierarchical, DBSCAN (15)
    { id: "v1-q01", topic: "RFM", question: "In CRISP-DM, which phase produces the Analytical Base Table (ABT) with one row per customer?", options: ["Business Understanding", "Data Preparation", "Evaluation", "Deployment"], correctIndex: 1, explanation: "Data Preparation transforms raw transactional records into the model-ready ABT (1 row = Unit of Analysis, columns = engineered Features)." },
    { id: "v1-q02", topic: "RFM", question: "In the Customer Segmentation Mixture Model, Demographic and Geographic criteria alone are described as:", options: ["Meaningful but impossible to collect", "Easy-to-use / actionable, but meaningless alone", "Deep behavioral insight, hard to apply", "Only usable for clustering"], correctIndex: 1, explanation: "Geo/Demo (e.g., 'Female in BKK') is easy to target (actionable) but shallow; mix Psycho×Behavioral first for meaning, then overlay Geo×Demo." },
    { id: "v1-q03", topic: "RFM", question: "Customer A is in raw Recency quintile bin 1 (most recent), Frequency bin 4, Monetary bin 5. What is their RFM_score using (6−R)×100 + F×10 + M?", options: ["145", "545", "554", "455"], correctIndex: 1, explanation: "(6 − 1)×100 + 4×10 + 5 = 545." },
    { id: "v1-q04", topic: "RFM", question: "Why might quintile bins for Frequency not contain exactly 20% of customers each?", options: ["Frequency is always negative", "Discrete purchase counts have many ties", "Quintiles always create 4 bins", "Monetary overwrites Frequency"], correctIndex: 1, explanation: "Day 09 Slide 13: Frequency has only ~13 distinct integer values, so ties prevent exact 20% equal splits." },
    { id: "v1-q05", topic: "RFM", question: "In Turbo Prep RFM preparation, which Pivot aggregation computes Recency per customer?", options: ["maximum(Recency)", "average(Recency)", "minimum(Recency)", "sum(Recency)"], correctIndex: 2, explanation: "minimum(Recency) gives the fewest days since the customer's MOST RECENT purchase." },
    { id: "v1-q06", topic: "k-Means", question: "What is the correct repeating loop of the k-Means algorithm?", options: ["Merge closest pair → cut dendrogram → repeat", "Assign each point to nearest centroid → move centroids to cluster means → repeat until unchanged", "Count core neighbors within eps → mark noise", "Split attribute with highest gain → prune leaves"], correctIndex: 1, explanation: "k-Means alternates assigning points to nearest centroids and recomputing centroid means until assignments stop changing (convergence)." },
    { id: "v1-q07", topic: "k-Means", question: "On raw RFM columns (Monetary std 752, Recency std 263, Frequency std 2.2), what happens if you run k-Means without normalizing?", options: ["Frequency dominates the Euclidean distance", "Frequency is almost completely ignored because Monetary and Recency dominate distance", "k-Means automatically Z-scores numeric columns", "All customers are marked as noise"], correctIndex: 1, explanation: "Euclidean distance is dominated by large-variance columns (Monetary & Recency), effectively ignoring Frequency." },
    { id: "v1-q08", topic: "k-Means", question: "Why should customer_id be assigned the 'ID' role (or excluded) before running k-Means in AI Studio?", options: ["To speed up CSV file saving", "So arbitrary ID numbers are not used in Euclidean distance calculations", "Because k-Means requires an ID column to choose k", "To convert k-Means into classification"], correctIndex: 1, explanation: "ID numbers carry no behavioral similarity; including them distorts Euclidean distances." },
    { id: "v1-q09", topic: "Silhouette", question: "In the Silhouette formula s(i) = (b − a) / max(a, b), what does 'b' represent?", options: ["Average distance from point i to all other points in its OWN cluster", "Average distance from point i to points in the NEAREST OTHER cluster", "Distance from point i to the origin (0,0)", "Number of clusters k"], correctIndex: 1, explanation: "a = average distance within own cluster; b = average distance to the nearest neighboring cluster." },
    { id: "v1-q10", topic: "Silhouette", question: "A point has a = 2.0 (own cluster) and b = 5.0 (nearest other cluster). What is its Silhouette score s?", options: ["+0.60", "−0.60", "+0.40", "+1.50"], correctIndex: 0, explanation: "s = (5.0 − 2.0) / max(2.0, 5.0) = 3.0 / 5.0 = +0.60." },
    { id: "v1-q11", topic: "Silhouette", question: "What does a Silhouette score of s = 0 indicate?", options: ["The point is perfectly centered in its cluster", "The point sits on the border between two clusters", "The point is guaranteed to be an outlier", "k must equal 1"], correctIndex: 1, explanation: "When a = b, s = 0, meaning the point is equally close to its own cluster and the nearest neighboring cluster (on the boundary)." },
    { id: "v1-q12", topic: "Hierarchical", question: "In a hierarchical clustering dendrogram, how do you obtain k clusters?", options: ["Run a horizontal cut across the tree so it intersects k vertical branches", "Take the k points with the smallest x-coordinate", "Run Naïve Bayes on the leaf nodes", "Remove the k highest-distance merges"], correctIndex: 0, explanation: "A horizontal cut across long vertical lines splits the dendrogram into k well-separated clusters." },
    { id: "v1-q13", topic: "Hierarchical", question: "Which hierarchical linkage method is famous for causing the 'chaining effect'?", options: ["Ward linkage", "Complete linkage", "Single linkage", "Centroid linkage"], correctIndex: 2, explanation: "Single linkage uses only the closest pair of points between clusters, letting a bridge of intermediate points chain everything into one elongated group." },
    { id: "v1-q14", topic: "DBSCAN", question: "In DBSCAN, what defines a 'core point'?", options: ["A point located at the exact mean of all data", "A point with at least min_samples neighbors within distance eps", "Any point with Silhouette > 0.5", "A point that is farthest from all other points"], correctIndex: 1, explanation: "DBSCAN defines core points as points having ≥ min_samples neighbors inside radius eps; lonely points become noise." },
    { id: "v1-q15", topic: "Clustering Eval", question: "Which of the following is NOT one of the 4 key business checks for evaluating customer clusters (Day 13 Slide 28)?", options: ["Distinct", "Stable", "Actionable", "Zero training error"], correctIndex: 3, explanation: "The 4 business checks are Distinct, Stable, Actionable, and Sizeable (clustering has no labels, so 'zero training error' doesn't apply)." },

    // GROUP B: Confusion matrix, precision, recall, ROC/AUC, lift, threshold (15)
    { id: "v1-q16", topic: "Confusion Matrix", question: "Which error corresponds to a healthy patient falsely flagged as diabetic by a screening model?", options: ["True Positive (TP)", "False Positive (FP)", "False Negative (FN)", "True Negative (TN)"], correctIndex: 1, explanation: "Actual = Negative (healthy), Predicted = Positive (diabetic) → False Positive (false alarm)." },
    { id: "v1-q17", topic: "Confusion Matrix", question: "In a spam filter, accidentally sending an important job-offer email to the Spam folder is an example of:", options: ["False Positive (FP) — so watch Precision", "False Negative (FN) — so watch Recall", "True Negative (TN)", "Data Leakage"], correctIndex: 0, explanation: "Good email flagged as Spam = FP; minimizing FP means keeping Precision high." },
    { id: "v1-q18", topic: "Metrics", question: "Given TP = 20, FP = 5, FN = 20, TN = 55, what is Precision?", options: ["50%", "75%", "80%", "20%"], correctIndex: 2, explanation: "Precision = TP / (TP + FP) = 20 / (20 + 5) = 20/25 = 80%." },
    { id: "v1-q19", topic: "Metrics", question: "Using the same matrix (TP = 20, FP = 5, FN = 20, TN = 55), what is Recall (TPR)?", options: ["50%", "75%", "80%", "91.7%"], correctIndex: 0, explanation: "Recall = TP / (TP + FN) = 20 / (20 + 20) = 20/40 = 50%." },
    { id: "v1-q20", topic: "Metrics", question: "Which formula is algebraically identical to F1 = 2·P·R / (P + R) and faster without a calculator?", options: ["(TP + TN) / N", "2·TP / (2·TP + FP + FN)", "TP / (FP + FN)", "(P + R) / 2"], correctIndex: 1, explanation: "Substituting P=TP/(TP+FP) and R=TP/(TP+FN) simplifies directly to 2·TP / (2·TP + FP + FN)." },
    { id: "v1-q21", topic: "Metrics", question: "What is the formula for False Positive Rate (FPR) plotted on the x-axis of the ROC curve?", options: ["FP / (TP + FP)", "FP / (FP + TN)", "FN / (TP + FN)", "TN / (FP + TN)"], correctIndex: 1, explanation: "FPR = FP / (FP + TN) = fraction of actual negatives falsely flagged as positive." },
    { id: "v1-q22", topic: "Baseline", question: "A dataset has 100 positives and 900 negatives. What are the Accuracy and Recall of the lazy majority baseline?", options: ["Accuracy = 90%, Recall = 90%", "Accuracy = 90%, Recall = 0%", "Accuracy = 10%, Recall = 100%", "Accuracy = 50%, Recall = 50%"], correctIndex: 1, explanation: "Always predicting negative gets 900/1000 = 90% accuracy but catches 0 positives (0% recall)." },
    { id: "v1-q23", topic: "ROC/AUC", question: "What are the two axes of a Receiver Operating Characteristic (ROC) curve?", options: ["y = Precision, x = Recall", "y = TPR (Recall), x = FPR", "y = Accuracy, x = Tree Depth", "y = Inertia, x = k"], correctIndex: 1, explanation: "ROC plots True Positive Rate (Recall) on the y-axis against False Positive Rate on the x-axis across all thresholds." },
    { id: "v1-q24", topic: "ROC/AUC", question: "Where does a PERFECT classifier sit on an ROC curve, and what is its AUC?", options: ["Bottom-right (1, 0), AUC = 0.0", "On the diagonal, AUC = 0.5", "Top-left (0, 1), AUC = 1.0", "Top-right (1, 1), AUC = 0.5"], correctIndex: 2, explanation: "FPR = 0 (zero false alarms) and TPR = 1 (100% recall) is the top-left corner (0, 1), giving AUC = 1.0." },
    { id: "v1-q25", topic: "ROC/AUC", question: "An AUC of 0.50 corresponds to:", options: ["An excellent model", "Random guessing / a coin flip", "A model that needs more trees to reach 100%", "Perfect precision"], correctIndex: 1, explanation: "AUC = 0.50 is the diagonal line of random guessing." },
    { id: "v1-q26", topic: "Lift", question: "In a Lift table, if the top 10% highest-scored patients contain 30% of all actual diabetics, what is the Lift?", options: ["0.3×", "1.3×", "3.0×", "30×"], correctIndex: 2, explanation: "Lift = Gain / k% = 30% / 10% = 3.0×." },
    { id: "v1-q27", topic: "Lift", question: "At the 'Top 100%' row of ANY Lift table, what must Gain and Lift ALWAYS equal?", options: ["Gain = 50%, Lift = 0.5×", "Gain = 100%, Lift = 1.0×", "Gain = 100%, Lift = 2.0×", "It depends on the model"], correctIndex: 1, explanation: "Inspecting 100% of cases finds 100% of positives → Gain = 100%, Lift = 100%/100% = 1.0×." },
    { id: "v1-q28", topic: "Threshold", question: "Lowering the classification probability threshold from 0.5 to 0.2 (without retraining) will:", options: ["Increase Precision and decrease Recall", "Increase Recall, decrease Precision, and leave AUC unchanged", "Increase AUC dramatically", "Retrain the model from scratch"], correctIndex: 1, explanation: "Lowering the cutoff flags more positives → catches more true positives (Recall ↑) and more false alarms (Precision ↓), while the ranking (AUC) stays identical." },
    { id: "v1-q29", topic: "Threshold", question: "If a false negative (FN) and a false positive (FP) have EQUAL cost (cost(FN) = cost(FP)), what is the break-even threshold?", options: ["0.25", "0.50", "0.75", "1.00"], correctIndex: 1, explanation: "cost(FP) / (cost(FP) + cost(FN)) = c / (2c) = 0.50." },
    { id: "v1-q30", topic: "Threshold", question: "Where should you choose the operating decision threshold to avoid optimistic bias?", options: ["On the held-out test set after seeing test accuracy", "On training/validation data (or from domain cost assumptions) BEFORE touching the final test set", "Always fixed at 0.5 regardless of cost", "By choosing whichever threshold makes precision 100% on test data"], correctIndex: 1, explanation: "Day 12 Slides 16 & 20: choose threshold from training data or stated cost assumptions, never by tuning on the test set." },

    // GROUP C: Decision Tree, Naive Bayes, k-NN, SVM, RF, Boosting, NN/CNN (15)
    { id: "v1-q31", topic: "Decision Tree", question: "What is the Shannon entropy H([5, 5]) of a node with 5 Yes and 5 No examples?", options: ["0.0 bits", "0.5 bits", "1.0 bits", "0.940 bits"], correctIndex: 2, explanation: "A 50/50 binary split has maximum uncertainty: −0.5·log2(0.5) − 0.5·log2(0.5) = 1.0 bit." },
    { id: "v1-q32", topic: "Decision Tree", question: "When building a Decision Tree with Information Gain, which attribute is chosen as the root?", options: ["The attribute with the lowest Information Gain", "The attribute with the highest Information Gain (largest entropy drop)", "The ID column because it has the most unique values", "The attribute with the highest mean"], correctIndex: 1, explanation: "Information Gain = H(before) − Info(after); the highest Gain gives the cleanest separation." },
    { id: "v1-q33", topic: "Decision Tree", question: "Which two AI Studio Decision Tree parameters help prevent overfitting by stopping deep memorization?", options: ["eps and min_samples", "maximal_depth and minimal_leaf_size", "C and gamma", "k and learning_rate"], correctIndex: 1, explanation: "Day 10 Slide 23: maximal_depth and minimal_leaf_size prune/limit tree growth." },
    { id: "v1-q34", topic: "Naïve Bayes", question: "What is the 'naïve' assumption made by the Naïve Bayes classifier?", options: ["All features must be normalized to [0, 1]", "Features are conditionally independent given the class label", "The dataset has no missing values", "Classes must be 50/50 balanced"], correctIndex: 1, explanation: "Naïve Bayes multiplies P(x_i | class) assuming features are independent given the class—making it weaker when features are strongly correlated." },
    { id: "v1-q35", topic: "Naïve Bayes", question: "In Naïve Bayes with Laplace (+1) smoothing, how does the denominator change for a 3-value attribute in a class with 9 rows?", options: ["Stays 9", "Becomes 9 + 1 = 10", "Becomes 9 + 3 = 12", "Becomes 14 + 3 = 17"], correctIndex: 2, explanation: "Adding +1 to each of the 3 distinct attribute values increases the class denominator by +V = +3 → 9 + 3 = 12." },
    { id: "v1-q36", topic: "k-NN", question: "Why is k = 1 usually a poor choice in k-Nearest Neighbours (Day 10 Slide 35)?", options: ["It takes longer to train than k = 15", "It memorizes individual noisy points (overfits)", "It cannot compute Euclidean distance", "It always predicts the majority class"], correctIndex: 1, explanation: "With k = 1, every noisy outlier creates its own pocket, hurting cross-validation accuracy." },
    { id: "v1-q37", topic: "k-NN", question: "Why do we normally pick an ODD value of k (such as 5, 9, 15) for binary k-NN classification?", options: ["Even numbers cannot be divided by 2", "To avoid tie votes between the two classes", "Because Euclidean distance requires odd k", "To avoid normalizing features"], correctIndex: 1, explanation: "An odd k prevents 50/50 voting ties in binary classification." },
    { id: "v1-q38", topic: "Logistic Regression", question: "Which type of data mining task is Logistic Regression used for?", options: ["Unsupervised clustering", "Supervised classification (predicting class probabilities via Sigmoid)", "Association rule mining", "Continuous regression of unbounded house prices"], correctIndex: 1, explanation: "Despite 'Regression' in its name, Logistic Regression predicts class probabilities in (0, 1) using the Sigmoid function." },
    { id: "v1-q39", topic: "SVM", question: "What geometric goal does a Support Vector Machine (SVM) optimize?", options: ["Minimizing tree depth", "Maximizing the margin between separating classes using support vectors", "Minimizing k-Means inertia", "Maximizing prior probability"], correctIndex: 1, explanation: "SVM finds the hyperplane with the widest margin between classes; only the closest support vectors define it." },
    { id: "v1-q40", topic: "SVM", question: "What does the 'kernel trick' (e.g., RBF kernel) allow an SVM to do?", options: ["Handle missing values without imputation", "Learn non-linear decision boundaries by implicitly mapping data to a higher dimension", "Avoid normalizing numeric features", "Run in O(1) time on 10 million rows"], correctIndex: 1, explanation: "Kernels like RBF project non-linearly separable data into higher dimensions where a linear separator works." },
    { id: "v1-q41", topic: "Random Forest", question: "How does Random Forest improve over a single Decision Tree?", options: ["It builds many independent trees in parallel on bootstrap samples + random feature subsets (Bagging) to cut variance/overfitting", "It sorts customers into 5 quintiles", "It converts every feature into a Sigmoid score", "It uses only 1 feature per tree"], correctIndex: 0, explanation: "Bagging + random feature subsampling decorrelates trees, dramatically reducing overfitting compared to a single deep tree." },
    { id: "v1-q42", topic: "Boosting", question: "How do trees learn in Gradient Boosting / XGBoost?", options: ["All trees are trained independently in parallel", "Trees are built sequentially, where each new tree fits the residuals (errors) left by previous trees", "Trees are merged bottom-up into a dendrogram", "Only one tree of depth 50 is trained"], correctIndex: 1, explanation: "Boosting is sequential: each weak learner focuses on fixing the remaining errors (negative gradients/residuals)." },
    { id: "v1-q43", topic: "Neural Nets", question: "In a multi-class Neural Network (e.g., 5 classes), which activation function is normally used on the OUTPUT layer?", options: ["ReLU", "Softmax", "Laplace", "Euclidean"], correctIndex: 1, explanation: "Softmax turns raw output scores into probabilities across all mutually exclusive classes summing to 1.0." },
    { id: "v1-q44", topic: "CNN", question: "What are the two core building blocks that give a CNN spatial awareness for images?", options: ["Pivot tables and Discretization", "Convolutional layers (sliding filters/kernels) and Pooling layers (e.g., Max Pooling)", "Bootstrapping and Bagging", "Single linkage and Ward linkage"], correctIndex: 1, explanation: "Conv filters extract local patterns (edges/textures) and Pooling down-samples feature maps while preserving spatial structure." },
    { id: "v1-q45", topic: "Models", question: "Which group of algorithms ALL require feature scaling (normalization) before training?", options: ["Decision Tree, Random Forest, XGBoost", "k-NN, SVM, Neural Networks, k-Means, DBSCAN", "Naïve Bayes, RFM Rules, Decision Tree", "Decision Tree, k-NN, Random Forest"], correctIndex: 1, explanation: "Distance-, margin-, and gradient-based models (k-NN, SVM, NN, k-Means, DBSCAN) require scaling; tree models do not." },

    // GROUP D: Cross-validation, leakage, tuning, class imbalance (15)
    { id: "v1-q46", topic: "Validation", question: "Why is 10-fold Stratified Cross-Validation preferred over a single 70/30 hold-out split?", options: ["It is always 10× faster", "Every fold serves as test once, preserving class ratios and giving an honest mean ± std. dev.", "It eliminates the need for a test set", "It guarantees 100% accuracy"], correctIndex: 1, explanation: "A single split can be lucky or unlucky; 10-fold stratified CV averages across 10 balanced test folds and reports variance." },
    { id: "v1-q47", topic: "Validation", question: "What does setting use_local_random_seed = true (e.g., 1992) in Cross Validation achieve?", options: ["Higher recall on minority classes", "Reproducible fold splits so different models are compared fairly on the exact same folds", "Automatic feature scaling", "Removes outliers from the dataset"], correctIndex: 1, explanation: "Fixing the random seed ensures identical train/test splits across runs and across models." },
    { id: "v1-q48", topic: "Leakage", question: "In Day 12 Experiment B (120 rows, 500 pure random noise columns, random labels), why did leaky feature selection achieve 76.7% CV accuracy?", options: ["The model discovered a real pattern in noise", "Selecting the 'best' 10 columns on ALL rows used test-fold labels before splitting, inventing a fake model", "Stratified CV always inflates accuracy to 76.7%", "k-NN cannot run on 500 columns"], correctIndex: 1, explanation: "Selecting features on all rows peeks at test labels; inside-fold selection dropped honestly back to 46.7% (~50% chance)." },
    { id: "v1-q49", topic: "Leakage", question: "In AI Studio, which operator combines Normalize's preprocessing output ('pre') with the trained learner ('mod') inside CV?", options: ["Pivot", "Group Models", "Set Role", "Discretize"], correctIndex: 1, explanation: "Group Models bundles the training-fold scaler and model so Apply Model transforms the test fold using ONLY training mean/std." },
    { id: "v1-q50", topic: "Tuning", question: "Why is tuning 50 hyperparameter settings directly on the test set a form of cheating?", options: ["You pick whichever setting got lucky on that test set, making the reported score optimistically biased", "It causes a syntax error in Python", "Test sets cannot accept SVM parameters", "It lowers training accuracy to 0%"], correctIndex: 0, explanation: "Day 12 Slide 3 & 10: you need a separate validation split (or Nested CV) to choose hyperparameters; test data must be touched once." },
    { id: "v1-q51", topic: "Tuning", question: "In Nested CV, what are the roles of the Outer loop and the Inner loop?", options: ["Outer picks hyperparameters; Inner reports final score", "Outer estimates the honest generalization score; Inner picks the best hyperparameters inside each outer training split", "Both loops test on the same held-out row", "Inner loop replaces normalization"], correctIndex: 1, explanation: "Choose inside (inner loop), score outside (outer loop) — zero tuning leakage." },
    { id: "v1-q52", topic: "Tuning", question: "A grid tests 4 values of C and 3 values of gamma using 5-fold inner CV and 10-fold outer CV. How many inner model fits are trained?", options: ["60", "120", "600", "1,200"], correctIndex: 2, explanation: "4 × 3 = 12 combinations × 5 inner folds × 10 outer folds = 600 inner fits (+10 outer refits)." },
    { id: "v1-q53", topic: "Imbalance", question: "Using balanced class weights w(c) = n / (2 × count(c)) on 1,000 rows (100 positive, 900 negative), what is w(positive)?", options: ["0.556", "5.000", "10.000", "0.100"], correctIndex: 1, explanation: "w(pos) = 1000 / (2 × 100) = 1000 / 200 = 5.0." },
    { id: "v1-q54", topic: "Imbalance", question: "Where MUST SMOTE oversampling be applied during cross-validation?", options: ["Before splitting the dataset into folds", "Inside each training fold ONLY (never on the validation/test fold)", "Only on the test fold", "After computing the confusion matrix"], correctIndex: 1, explanation: "Running SMOTE before splitting puts near-duplicate synthetic neighbors across train and test folds — severe data leakage!" },
    { id: "v1-q55", topic: "Imbalance", question: "Given two minority points a = (1, 2) and b = (5, 10) with λ = 0.5, what synthetic point does SMOTE create?", options: ["(2, 4)", "(3, 6)", "(4, 8)", "(6, 12)"], correctIndex: 1, explanation: "new = (1, 2) + 0.5 · (4, 8) = (3, 6) — the exact midpoint." },
    { id: "v1-q56", topic: "Imbalance", question: "When Day 12 added class_weight='balanced' to Logistic Regression on diabetes data, what happened to Recall, Precision, and AUC?", options: ["Recall ↑, Precision ↓, AUC stayed nearly unchanged", "Recall ↓, Precision ↑, AUC doubled", "All three dropped to 50%", "Accuracy rose to 99%"], correctIndex: 0, explanation: "Day 12 Slide 18: Recall jumped 56.4%→71.7%, Precision fell 72.6%→62.4%, AUC stayed ~82.8%." },
    { id: "v1-q57", topic: "Feature Selection", question: "Ranking columns by ANOVA F-score or Information Gain and keeping the top k is which family of feature selection?", options: ["Filter", "Wrapper", "Embedded", "Bagging"], correctIndex: 0, explanation: "Filter methods rank features independently using a statistical score (ANOVA F, chi-square, info gain)." },
    { id: "v1-q58", topic: "Feature Selection", question: "L1 Logistic Regression and Decision Tree feature importance belong to which feature-selection family?", options: ["Filter", "Wrapper", "Embedded", "Unsupervised"], correctIndex: 2, explanation: "Embedded methods select features naturally as part of model training." },
    { id: "v1-q59", topic: "Model Comparison", question: "On 10 identical CV folds, mean accuracy difference d̄ = 1.0%, std dev of differences s = 3.16 (so s/√10 ≈ 1.0). What is t, and is the difference significant at α=0.05 (crit = 2.262)?", options: ["t = 1.00 → NOT significant (models are comparable)", "t = 1.00 → significantly different", "t = 3.16 → significantly different", "t = 10.0 → significantly different"], correctIndex: 0, explanation: "t = 1.0 / 1.0 = 1.00; since |1.00| < 2.262, there is no statistical evidence of a real difference." },
    { id: "v1-q60", topic: "Data Quality", question: "In the Pima diabetes dataset (Day 10 Slide 5), why is Insulin = 0 in 374 of 768 rows a major data trap?", options: ["Zero insulin is physically impossible — those zeros are hidden missing values", "Insulin must always be negative", "It proves 374 patients are Champions", "Decision Trees cannot read the number 0"], correctIndex: 0, explanation: "Biologically impossible zeros in Glucose, BloodPressure, SkinThickness, Insulin, and BMI are encoded missing values." }
  ]
};

if (typeof window !== "undefined") window.ICT324_MOCK_V1 = ICT324_MOCK_V1;
if (typeof module !== "undefined" && module.exports) module.exports = ICT324_MOCK_V1;
