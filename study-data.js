/**
 * study-data.js
 * Comprehensive ICT 324 Data Mining Exam Study Data (Days 09 - 13).
 * Grounded directly in Dr. Kritsada Sriphaew's course slides & Day 13 worksheet.
 */
const ICT324_DATA = {
  i18n: {
    en: {
      brandSub: "Data Mining · Days 09–13",
      dashBtn: "Dashboard",
      backBtn: "← Back",
      cheatBtn: "A4 Cheat Sheet PDF ↗",
      heroEyebrow: "ICT 324 · Final Exam Notebook (Days 09–13)",
      heroTitle: "Cozy notes for every formula.<br>Practice every algorithm by hand.",
      heroDesc: "Your midnight study notebook for RFM Customer Segmentation, Classification (Decision Tree, Naïve Bayes, k-NN), Trustworthy Evaluation (Leakage, Nested CV, Imbalance, Paired t-Test), and Clustering (k-Means, Hierarchical, DBSCAN).",
      tabLessons: "Lessons (Days 09–13)",
      tabLabs: "Math Labs",
      tabRef: "Formulas & Scratchpad",
      tabQuiz: "Practice Quiz & Revisit",
      printBlank: "Print blank worksheet",
      printKey: "Print worked key",
      resetBtn: "Reset progress"
    },
    th: {
      brandSub: "สมุดโน้ตติวสอบ Data Mining · Day 09–13",
      dashBtn: "แดชบอร์ด",
      backBtn: "← ย้อนกลับ",
      cheatBtn: "ชีทสรุป A4 PDF ↗",
      heroEyebrow: "ICT 324 · สมุดโน้ตเตรียมสอบปลายภาค (Day 09–13)",
      heroTitle: "โน้ตอ่านง่ายครบทุกสูตร<br>ฝึกคำนวณจริงทุกอัลกอริทึม",
      heroDesc: "สมุดโน้ตติวสอบโหมดมืด ครอบคลุม RFM Segmentation, การจำแนกประเภท (Decision Tree, Naïve Bayes, k-NN), การประเมินผลแบบไม่หลอกตัวเอง (Leakage, Nested CV, Imbalance, Paired t-Test) และการจัดกลุ่ม (k-Means, Hierarchical, DBSCAN)",
      tabLessons: "สรุปบทเรียน (Day 09–13)",
      tabLabs: "ห้องแล็บคำนวณ",
      tabRef: "สูตร, AI Studio & กระดาษทด",
      tabQuiz: "แบบฝึกหัด & รายการต้องย้ำ",
      printBlank: "พิมพ์ใบงานเปล่า",
      printKey: "พิมพ์เฉลยละเอียด",
      resetBtn: "รีเซ็ตความคืบหน้า"
    }
  },

  lessons: [
    {
      id: "d09-1",
      day: "Day 09",
      title: "CRISP-DM & Segmentation Mixture Model",
      slideRef: "Day 09 · Slides 3–11",
      objective: "Map a business problem through CRISP-DM (ABT) and combine the 4 customer segmentation criteria.",
      summary: "CRISP-DM structures data mining into 6 phases: Business Understanding → Data Understanding → Data Preparation (building an Analytical Base Table, ABT) → Modeling → Evaluation → Deployment. For customer segmentation, relying on a single criterion fails.",
      keyPoints: [
        "<strong>Analytical Base Table (ABT):</strong> 1 row per <em>Unit of Analysis</em> (e.g., Customer ID) and columns = engineered <em>Features/Attributes</em> (e.g., %Before, %Ontime, %After, %Avg. Amount).",
        "<strong>Geographic</strong> (location: province, district) &amp; <strong>Demographic</strong> (age, gender, occupation) = <em>easy-to-use / actionable, but meaningless alone</em>.",
        "<strong>Psychographic</strong> (preferences/values) &amp; <strong>Behavioral</strong> (first-time buyer, top spender) = <em>deeper understanding / meaningful, but difficult-to-apply alone</em>.",
        "<strong>Mixture Model Rule:</strong> Apply Psychographic × Behavioral first (find <em>meaningful</em> targets), then overlay Geographic × Demographic (make it <em>actionable</em>: who they are &amp; how to reach them)."
      ],
      callout: {
        type: "warn",
        title: "Exam Trap",
        text: "Never say Demographic/Geographic alone is enough. The exam specifically tests the contrast: Geo/Demo = actionable but shallow; Psycho/Behavioral = meaningful but hard to target without Geo/Demo."
      }
    },
    {
      id: "d09-2",
      day: "Day 09",
      title: "RFM Analysis, Quintiles & Turbo Prep",
      slideRef: "Day 09 · Slides 12–35",
      objective: "Compute 3-digit RFM scores using quintiles, reverse Recency with (6 − R), and map scores to marketing actions.",
      summary: "RFM estimates customer value from three behavioral metrics on a 1–5 quintile scale (sorting data into 5 equal 20% bins). Because fewer days since last purchase is BETTER, Recency must be reversed.",
      keyPoints: [
        "<strong>Recency (R):</strong> Days since last purchase to reference date (e.g., 12/1/2008). Lower days = better → reverse score: <code>R_score = 6 - R_bin</code>.",
        "<strong>Frequency (F):</strong> Count of purchases (higher = better). Note: ties in discrete counts can make quintile bins slightly unequal.",
        "<strong>Monetary (M):</strong> Total spending = <code>sum(amount * single_price)</code> (higher = better).",
        "<strong>3-Digit RFM Code Formula:</strong> <code>(6 - [Recency]) * 100 + [Frequency] * 10 + [Monetary]</code>. <code>555</code> = Champion; <code>111</code> = Lost/Lowest.",
        "<strong>Turbo Prep 4 Steps:</strong> (1) Load data → (2) Generate <code>total_price</code> &amp; <code>Recency</code>, Pivot by <code>customer_id</code> (min Recency, count customer_id, sum total_price), Rename → (3) Discretize into 5 equal-size bins, Replace <code>range</code> with blank, Change Type to number, Generate <code>RFM_score</code> → (4) Deploy campaigns."
      ],
      table: {
        headers: ["Segment", "Rule (top-to-bottom)", "Action"],
        rows: [
          ["Champion", "R ≥ 4, F ≥ 4, M ≥ 4 (555)", "Reward, early access, exclusive VIP promo"],
          ["Loyal", "F ≥ 4 (x5x)", "Loyalty program, special privilege, upsell"],
          ["Big Spender / Whale", "M ≥ 4 (xx5)", "Premium recommendations, high-margin upselling"],
          ["At Risk", "R ≤ 2, F ≥ 3", "Win-back offer before full churn"],
          ["Lost", "R ≤ 2, F ≤ 2 (111)", "Cheap reactivation or ignore"],
          ["Other", "The rest", "Nurture"]
        ]
      },
      callout: {
        type: "good",
        title: "Why (6 − R)?",
        text: "Discretization assigns Bin 1 to the smallest numbers (fewest days = most recent!) and Bin 5 to the largest numbers (oldest). Doing (6 − R) flips 1→5 and 5→1 so that 5 ALWAYS means best across R, F, and M."
      }
    },
    {
      id: "d10-1",
      day: "Day 10",
      title: "Classification Tasks, Baseline & Overfitting",
      slideRef: "Day 10 · Slides 3–12",
      objective: "Distinguish Classification from Regression/Clustering/ARM, compute the Majority Baseline, and prevent overfitting with 10-fold CV.",
      summary: "Classification is supervised learning that predicts a categorical label (yes/no, fraud/not fraud, A/B/C). Always compare against the lazy majority baseline and evaluate on unseen data via 10-fold stratified cross-validation.",
      keyPoints: [
        "<strong>4 Data Mining Tasks:</strong> Classification (supervised, categorical label) · Regression/Prediction (supervised, numeric label) · Clustering (unsupervised, groups similar cases) · ARM (unsupervised, co-occurrence/baskets).",
        "<strong>Diabetes Dataset Trap:</strong> 768 rows × 8 numeric features, 268 positive (35%) / 500 negative (65%). Zeros in Glucose, BloodPressure, SkinThickness, Insulin (374 rows!), and BMI are <em>hidden missing values</em>.",
        "<strong>Lazy / Majority Baseline:</strong> Always predicts the majority class ('negative'). Accuracy = <code>500 / 768 = 65.1%</code>, Recall = <code>0%</code>. Your model MUST beat the baseline!",
        "<strong>Overfitting:</strong> Deep trees memorize training data (100% train accuracy) while unseen test accuracy drops. Never report training accuracy as performance.",
        "<strong>Hold-out (70/30) vs 10-Fold Stratified CV:</strong> Hold-out depends on one lucky split. 10-fold CV tests every fold once and reports <code>mean ± std. dev.</code> Use <code>stratified</code> sampling and a fixed <code>local_random_seed</code> (e.g., 1992)."
      ],
      callout: {
        type: "warn",
        title: "Accuracy Paradox",
        text: "If 90% of data is negative, a lazy model predicting 'negative' gets 90% accuracy with 0% recall. Always report the majority baseline AND check Recall, Precision, F1, and AUC."
      }
    },
    {
      id: "d10-2",
      day: "Day 10",
      title: "Confusion Matrix, Lift Chart, ROC & AUC",
      slideRef: "Day 10 · Slides 13–21",
      objective: "Calculate Accuracy, Precision, Recall (TPR), FPR, F1, Gain, and Lift by hand, and interpret ROC/AUC curves.",
      summary: "The cost of mistakes determines which metric matters most: missed disease/fraud (FN) → prioritize Recall; false alarm blocking good email (FP) → prioritize Precision.",
      keyPoints: [
        "<strong>Accuracy:</strong> <code>(TP + TN) / (TP + TN + FP + FN)</code> — overall correct rate.",
        "<strong>Precision:</strong> <code>TP / (TP + FP)</code> — 'when I predict positive, how often am I right?' (Key for spam filters).",
        "<strong>Recall (TPR):</strong> <code>TP / (TP + FN)</code> — 'of all real positives, how many did I catch?' (Key for disease/fraud screening).",
        "<strong>F1-Measure:</strong> <code>2 · P · R / (P + R)</code> — harmonic mean balancing Precision and Recall.",
        "<strong>FPR:</strong> <code>FP / (FP + TN)</code> — healthy/negative cases falsely flagged (x-axis of ROC).",
        "<strong>Lift Chart:</strong> Sort by score descending, take top k%. <code>Gain = found / total_positives</code>; <code>Lift = Gain / k%</code>. Example: Top 20% catches 46% of diabetics → <code>Lift = 46/20 = 2.3×</code>.",
        "<strong>ROC &amp; AUC:</strong> Plots TPR vs FPR across all thresholds. Diagonal = coin flip (0.5), 0.7 fair, 0.8 good, 0.9+ excellent. AUC = probability a random positive scores higher than a random negative."
      ],
      callout: {
        type: "good",
        title: "Worked Example (Slide 18)",
        text: "TP=24, FN=16, FP=12, TN=148 (Total=200): Acc = 172/200 = 86%, Precision = 24/36 = 66.7%, Recall = 24/40 = 60.0%, F1 = 63.2%. Try it live in Tab 02!"
      }
    },
    {
      id: "d10-3",
      day: "Day 10",
      title: "Decision Tree, Naïve Bayes & k-NN Overview",
      slideRef: "Day 10 · Slides 22–41",
      objective: "Compare the mechanics, strengths, weaknesses, and scaling requirements of the 3 core classifiers.",
      summary: "Decision Trees split on highest Information Gain; Naïve Bayes multiplies conditional probabilities with Laplace smoothing; k-NN lets the k closest scaled neighbors vote.",
      keyPoints: [
        "<strong>Decision Tree:</strong> Picks attribute with highest <code>Gain(A) = H(D) - Info_A(D)</code>. Explainable if-then rules, handles categorical, <strong>no scaling needed</strong>. Risk: overfitting (control with <code>maximal_depth</code>, <code>minimal_leaf_size</code>).",
        "<strong>Naïve Bayes:</strong> Multiplies <code>P(class) × ∏ P(x_i | class)</code> then normalizes. Very fast, best for small data &amp; text, <strong>no scaling needed</strong>. Risk: assumes feature independence; use <strong>Laplace (+1)</strong> so unseen values don't multiply by 0.",
        "<strong>k-NN:</strong> No training (lazy). Computes Euclidean distance to all points, majority vote of odd k (e.g., 5, 9, 15; k=1 memorizes noise). <strong>MUST normalize first</strong> (Z-score or Min-Max) so large-range features (Salary) don't swamp small-range features (Age)."
      ],
      table: {
        headers: ["Property", "Decision Tree", "Naïve Bayes", "k-NN"],
        rows: [
          ["Explainable to manager", "High (rules)", "Medium (probs)", "Low"],
          ["Needs normalization?", "No", "No", "YES (critical!)"],
          ["Handles categorical?", "Yes", "Yes", "Needs encoding"],
          ["Train / Predict speed", "Fast / Fast", "Very fast / Fast", "None / Slow on big data"],
          ["Main risk", "Overfitting", "Correlated features", "Scale & irrelevant cols"]
        ]
      }
    },
    {
      id: "d11-1",
      day: "Day 11",
      title: "Manual Demo 1: Naïve Bayes with Laplace",
      slideRef: "Day 11 · Slides 1–4",
      objective: "Perform exact hand calculations for Naïve Bayes with Laplace (+1) smoothing and denominator adjustment.",
      summary: "When any attribute value has 0 count in a class (like Overcast|No = 0 or age 31..40|No = 0), multiplying yields 0 probability. Laplace smoothing adds +1 to EVERY attribute-value count and adds the number of distinct attribute values (V) to the class denominator.",
      keyPoints: [
        "<strong>Step 1 (Ignore ID):</strong> Always drop ID columns like <code>RID</code> before counting.",
        "<strong>Step 2 (Add +1 to ALL counts):</strong> For a 3-value attribute (Outlook: Rainy/Overcast/Sunny) with Yes=9, No=5 → new denominators become <code>9 + 3 = 12</code> (Yes) and <code>5 + 3 = 8</code> (No).",
        "<strong>Step 3 (2-value attributes):</strong> Humidity (High/Normal) &amp; Windy (True/False) → new denominators become <code>9 + 2 = 11</code> (Yes) and <code>5 + 2 = 7</code> (No).",
        "<strong>Step 4 (Priors stay unchanged):</strong> <code>P(Yes) = 9/14</code>, <code>P(No) = 5/14</code>.",
        "<strong>Step 5 (Multiply &amp; Normalize):</strong> Compute Likelihood(Yes) and Likelihood(No), then divide each by <code>(L_yes + L_no)</code> so probabilities sum to 1.0."
      ],
      callout: {
        type: "good",
        title: "Exam Checkpoints (Day 11)",
        text: "Weather Case #1 (sunny, cool, normal, false): L_yes=0.0289, L_no=0.0041 → P(Yes)=0.88. Buys Computer (<=30, medium, yes, fair): L_yes=0.0271, L_no=0.0082 → P(Yes)=0.77. Practice any combo in Tab 02!"
      }
    },
    {
      id: "d11-2",
      day: "Day 11",
      title: "Manual Demo 2: Full Decision Tree & Rules",
      slideRef: "Day 11 · Slides 5–14",
      objective: "Build a multi-level Decision Tree by hand using Entropy & Information Gain and convert it into IF-THEN rules.",
      summary: "Recursively pick the attribute with the highest Information Gain at each impure node until all branches are pure (Entropy = 0 bits), then traverse root-to-leaf to extract classification rules.",
      keyPoints: [
        "<strong>Root Split (14 rows, 9 Yes / 5 No):</strong> Parent Entropy <code>H(9/14, 5/14) = 0.940 bits</code>. Gains: <code>age = 0.246</code> (ROOT), <code>student = 0.152</code>, <code>credit_rating = 0.048</code>, <code>income = 0.029</code>.",
        "<strong>Middle Branch (age = 31..40):</strong> <code>[4 Yes, 0 No]</code> → Entropy = 0 bits → pure leaf <strong>Yes</strong>.",
        "<strong>Left Branch (age <= 30, 5 rows [2 Yes, 3 No], H=0.971):</strong> Split on <code>student</code> gives <code>no:[0,3]</code> and <code>yes:[2,0]</code> → Info_after = 0 → <code>Gain = 0.971</code> (pure!).",
        "<strong>Right Branch (age > 40, 5 rows [3 Yes, 2 No], H=0.971):</strong> Split on <code>credit_rating</code> gives <code>fair:[3,0]</code> and <code>excellent:[0,2]</code> → Info_after = 0 → <code>Gain = 0.971</code> (pure!).",
        "<strong>Tree → Rules:</strong> Every path from root to leaf becomes one IF-THEN rule (5 leaves = 5 rules). A tree can ALWAYS be converted to rules, though the reverse is not always possible."
      ],
      callout: {
        type: "warn",
        title: "Handy Entropy Values to Memorize",
        text: "H(pure) = 0 · H(50/50) = 1.000 · H(2,3) = 0.971 · H(9,5) = 0.940 · H(2,1) or H(4,2) = 0.918 · H(3,1) or H(6,2) = 0.811 · H(3,4) = 0.985 · H(6,1) = 0.592."
      }
    },
    {
      id: "d11-3",
      day: "Day 11",
      title: "Classification II: Logistic Regression & SVM",
      slideRef: "Day 11 · Classification II (from Day 10 Slide 41 & Day 11 Lab 4)",
      objective: "Understand Logistic Regression (Sigmoid probabilities) and Support Vector Machines (margins, kernels, C, gamma, and scaling).",
      summary: "Day 11 expands your classifier toolkit beyond Trees, Naïve Bayes, and k-NN to linear/margin models. Logistic Regression predicts calibrated probabilities via the Sigmoid curve; SVM finds the maximum-margin boundary and uses kernels for non-linear shapes.",
      keyPoints: [
        "<strong>Logistic Regression:</strong> Despite the name, it is a <em>classification</em> algorithm. Computes a linear score <code>z = b + w₁x₁ + ... + wₙxₙ</code> and squashes it into <code>[0, 1]</code> with the <strong>Sigmoid</strong> function: <code>P(y=1) = 1 / (1 + e^(−z))</code>. Trained by minimizing <strong>Log Loss</strong> (cross-entropy). Fast, interpretable weights, great baseline; scale features when using L1/L2 regularization.",
        "<strong>Support Vector Machine (SVM):</strong> Finds the separating hyperplane with the <strong>maximum margin</strong> between classes. Only the closest boundary points (<strong>Support Vectors</strong>) determine the fence.",
        "<strong>Kernel Trick:</strong> Maps non-linearly separable data into higher dimensions where a linear boundary works (e.g., <code>linear</code>, <code>poly</code>, <strong><code>RBF</code></strong> radial basis function).",
        "<strong>Key SVM Hyperparameters (linked to Day 12 Grid Search!):</strong> <code>C</code> controls the margin/error trade-off (small C = wider/softer margin, risk underfitting; large C = strict fit, risk overfitting). <code>gamma</code> (for RBF) controls how far one training point's influence reaches (high gamma = wiggly/overfitting).",
        "<strong>Scaling Mandatory for SVM:</strong> SVM uses distances/dot-products → <strong>ALWAYS normalize (Z-score / Min-Max) inside CV</strong> before SVM!"
      ],
      resources: [
        { label: "Google ML Crash Course: Logistic Regression (Sigmoid & Log Loss)", url: "https://developers.google.com/machine-learning/crash-course/logistic-regression" },
        { label: "scikit-learn User Guide: 1.4 Support Vector Machines (SVC, C, gamma)", url: "https://scikit-learn.org/stable/modules/svm.html" },
        { label: "StatQuest: Logistic Regression & SVM Visual Guides", url: "https://statquest.org/video-index/" }
      ],
      callout: {
        type: "warn",
        title: "Day 12 Exam Connection",
        text: "Remember Day 12 Slide 13: SVM with C=0.1, gamma=0.01 predicted almost nobody positive (F1=0.7%, underfit), while gamma=1 overfit (F1=47.8%). Best was C=10, gamma=0.01 (F1=62.6%)."
      }
    },
    {
      id: "d11-4",
      day: "Day 11",
      title: "Classification II: Random Forest, Boosting (XGBoost), Neural Nets & CNN",
      slideRef: "Day 11 · Classification II (from Day 10 Slide 41 & Day 11 Lab 4)",
      objective: "Contrast Bagging (Random Forest) vs. Boosting (Gradient Boosting/XGBoost), explain Neural Networks (MLP), and know when to use a CNN.",
      summary: "Ensemble methods combine many weak trees into a strong predictor. Neural Networks learn layered non-linear representations, while CNNs are specialized strictly for spatial grid data such as images.",
      keyPoints: [
        "<strong>Random Forest (Bagging — Parallel):</strong> Trains many Decision Trees <em>independently</em> on bootstrap samples (random rows with replacement) + random subset of features at each split → combines via majority vote. Fixes single-tree overfitting (reduces variance). <strong>No scaling needed.</strong>",
        "<strong>Gradient Boosting / XGBoost (Boosting — Sequential):</strong> Builds shallow trees <em>one after another</em>; each new tree predicts the <strong>residuals (errors)</strong> of the previous ensemble. <strong>XGBoost</strong> adds L1/L2 regularization, fast histogram splits, and native missing-value handling—often the #1 model on tabular data! Key knobs: <code>learning_rate</code>, <code>n_estimators</code>, <code>max_depth</code>.",
        "<strong>Neural Networks (MLP):</strong> Layers of neurons computing weighted sums + non-linear <strong>activation functions</strong> (<strong>ReLU</strong> in hidden layers; <strong>Sigmoid</strong> for binary output or <strong>Softmax</strong> for multi-class). Trained via <strong>Backpropagation</strong> + Gradient Descent. <strong>MUST normalize inputs!</strong> Needs more data; harder to explain (black-box).",
        "<strong>When to Use a CNN (Convolutional Neural Network):</strong> Use a CNN for <strong>images / 2D spatial grids / audio spectrograms</strong> where neighboring pixels form local patterns (edges → shapes → objects). Uses <strong>Convolutional filters (kernels)</strong> + <strong>Max Pooling</strong> + <strong>Fully Connected</strong> layers. Do <strong>NOT</strong> use a CNN on ordinary tabular CSVs (like diabetes or RFM)—use Gradient Boosting, Random Forest, or Logistic Regression instead!"
      ],
      table: {
        headers: ["Model", "How It Learns", "Scale?", "Best Use Case"],
        rows: [
          ["Logistic Regression", "Linear + Sigmoid probability", "Recommended", "Fast, interpretable binary baseline"],
          ["SVM (RBF)", "Max-margin hyperplane + Kernel", "YES", "Small–medium clean numeric data, non-linear boundaries"],
          ["Random Forest", "Parallel trees (Bagging)", "No", "Strong out-of-the-box tabular model, resists overfitting"],
          ["Gradient Boost / XGBoost", "Sequential trees on residuals", "No", "Top accuracy on structured/tabular datasets"],
          ["Neural Network (MLP)", "Layered weights + ReLU + Backprop", "YES", "Large complex datasets, multi-class patterns"],
          ["CNN", "Sliding Conv filters + Max Pooling", "YES (0–1)", "Images & spatial grids (NOT tabular CSVs!)"]
        ]
      },
      resources: [
        { label: "scikit-learn User Guide: 1.11 Ensembles (Random Forest & Gradient Boosting)", url: "https://scikit-learn.org/stable/modules/ensemble.html" },
        { label: "XGBoost Official Introduction to Boosted Trees", url: "https://xgboost.readthedocs.io/en/stable/tutorials/model.html" },
        { label: "Google ML Crash Course: Neural Networks & CNNs", url: "https://developers.google.com/machine-learning/crash-course/neural-networks" }
      ],
      callout: {
        type: "good",
        title: "Bagging vs. Boosting (Classic Exam Question!)",
        text: "Bagging (Random Forest) = parallel independent trees → reduces variance/overfitting. Boosting (Gradient Boosting / XGBoost) = sequential trees fixing previous residuals → reduces bias & boosts accuracy, but tune learning_rate & max_depth to avoid overfitting."
      }
    },
    {
      id: "d12-1",
      day: "Day 12",
      title: "Data Leakage & Nested Cross-Validation",
      slideRef: "Day 12 · Slides 3–14",
      objective: "Identify data leakage in ML pipelines, wire leakage-safe AI Studio processes, and calculate Nested CV total fits.",
      summary: "Three ways a good score can lie: (1) Leakage (preprocessing on all rows before CV), (2) Tuning hyperparameters on the test set, and (3) Wrong yardstick / noise gap.",
      keyPoints: [
        "<strong>Data Leakage:</strong> Fitting scalers, imputers, SMOTE, or feature selectors on ALL rows before splitting lets test-fold info leak into training. Proof: on pure random noise (500 cols, 120 rows), leaky feature selection scored <strong>76.7%</strong> vs honest <strong>46.7%</strong>!",
        "<strong>AI Studio Leakage-Safe Wiring:</strong> Place <code>Normalize</code> INSIDE the Training side of <code>Cross Validation</code>, wire its <code>pre</code> port + learner <code>mod</code> port into <code>Group Models</code>, then apply the grouped model on the Testing side.",
        "<strong>Three Sets / Nested CV:</strong> Train builds model · Validation picks hyperparameters · Test scores once at the end. Nested CV uses an <strong>Outer loop</strong> (honest score) and an <strong>Inner loop</strong> (picks best settings).",
        "<strong>Nested CV Fit Formula:</strong> <code>Fits = (Grid Combinations) × k_inner × k_outer</code> (+ <code>k_outer</code> refits). Example: 3×3=9 combos × 5 inner × 10 outer = <strong>450 fits</strong> (+10 refits)."
      ],
      callout: {
        type: "warn",
        title: "Exam Favorite",
        text: "Memorize the Nested CV fit count formula! Adding one more hyperparameter multiplies total fits dramatically (e.g., 3×3×4 = 36 combos × 5 × 10 = 1,800 fits)."
      }
    },
    {
      id: "d12-2",
      day: "Day 12",
      title: "Class Imbalance, Cost Threshold, Features & t-Test",
      slideRef: "Day 12 · Slides 15–26",
      objective: "Compute balanced class weights, SMOTE synthetic points, cost-based thresholds, and paired t-tests for model comparison.",
      summary: "When one class is rare, handle imbalance with class weights, in-fold SMOTE, threshold moving, or better metrics. Never declare Model A better than Model B without checking fold variance (paired t-test).",
      keyPoints: [
        "<strong>Balanced Class Weight:</strong> <code>weight(c) = n / (2 × count(c))</code>. Diabetes: pos = <code>768/(2×268) = 1.433</code>, neg = <code>768/(2×500) = 0.768</code>. Raises Recall (56.4%→71.7%), lowers Precision, AUC stays unchanged.",
        "<strong>SMOTE Formula:</strong> <code>new = a + λ·(b − a)</code> where <code>λ ∈ [0, 1]</code>. Creates a point on the line between two real minority neighbors. Must run <em>inside training folds only</em>!",
        "<strong>Cost-Based Threshold:</strong> <code>threshold = cost(FP) / (cost(FP) + cost(FN))</code>. If FN costs 5 and FP costs 1 → <code>1 / (1+5) = 0.167</code>. Lower threshold = higher Recall, lower Precision (model unchanged).",
        "<strong>Feature Selection (3 Families):</strong> <em>Filter</em> (ANOVA F, chi-square, info gain) · <em>Wrapper</em> (forward/backward with model) · <em>Embedded</em> (L1 logistic, tree importance). Always inside CV! Importance ≠ causation.",
        "<strong>Paired t-Test (10 folds):</strong> <code>t = d̄ / (s / √k)</code>, df = k−1 = 9, critical <code>t = 2.262</code> (two-sided 5%). If <code>|t| &lt; 2.262</code>, report models as <strong>comparable</strong> (no evidence of real difference)."
      ]
    },
    {
      id: "d13-1",
      day: "Day 13",
      title: "k-Means Clustering & Silhouette Score",
      slideRef: "Day 13 · Slides 3–15, 21–22",
      objective: "Execute k-Means iterations by hand, explain why normalization is mandatory, and compute Silhouette scores.",
      summary: "k-Means partitions scaled numeric data into k round clusters by alternating two steps—assign each point to its nearest centroid, then move each centroid to the mean of its assigned points—until nothing changes.",
      keyPoints: [
        "<strong>k-Means Algorithm:</strong> (1) Pick k initial centroids → (2) Assign every point to nearest centroid via Euclidean distance → (3) Move centroids to cluster means → (4) Repeat until assignments stop changing (converged).",
        "<strong>Always Scale First:</strong> On RFM data, Monetary (std 752) &amp; Recency (std 263) swamp Frequency (std 2.2) unless Z-scored or 0–1 scaled. Never compare Silhouette scores across different feature spaces (raw 0.396 vs Z-scored 0.303)!",
        "<strong>Silhouette Score:</strong> <code>s(i) = (b − a) / max(a, b)</code> where <code>a</code> = avg distance to own cluster, <code>b</code> = avg distance to nearest OTHER cluster.",
        "<strong>Interpreting Silhouette [-1, +1]:</strong> <code>+1</code> = well-clustered · <code>0</code> = on border · <code>&lt; 0</code> = closer to another cluster (probably misplaced!).",
        "<strong>Choosing k:</strong> Use Elbow (inertia) + Silhouette + <strong>Business Check</strong> (Distinct, Stable, Actionable, Sizeable). Never pick k by Silhouette alone!"
      ],
      callout: {
        type: "good",
        title: "Day 13 Worksheet Part A Answer",
        text: "Points A(3,2), B(3,3), C(5,4), D(7,8), E(9,9), start A & C → Iter 1: {A,B} & {C,D,E} → New centroids (3, 2.5) & (7, 7) → C moves to Cluster 1 (2.50 < 3.61) → Final: {A,B,C} (3.67, 3.00) & {D,E} (8.00, 8.50). Try it interactively in Tab 02!"
      }
    },
    {
      id: "d13-2",
      day: "Day 13",
      title: "Hierarchical Clustering & Linkages",
      slideRef: "Day 13 · Slides 16–22",
      objective: "Trace bottom-up agglomerative merges for Single vs Complete linkage, spot the chaining effect, and cut a dendrogram.",
      summary: "Hierarchical clustering starts with every point as its own cluster and repeatedly merges the two closest clusters into a tree (dendrogram). Cutting across long vertical lines yields well-separated clusters without picking k upfront.",
      keyPoints: [
        "<strong>Single Linkage (min):</strong> Distance between the <em>closest</em> pair of points. Prone to the <strong>chaining effect</strong> (long stringy clusters absorbing points one by one).",
        "<strong>Complete Linkage (max):</strong> Distance between the <em>farthest</em> pair of points. Produces <strong>compact, balanced</strong> clusters.",
        "<strong>Average Linkage:</strong> Mean distance over all cross-cluster pairs.",
        "<strong>Centroid Linkage:</strong> Distance between the two cluster centers.",
        "<strong>Ward Linkage (Lab default):</strong> Merges the pair that adds the <em>least variance/spread</em>.",
        "<strong>Worksheet Part B (1, 2, 4, 8, 13):</strong> Single merges at <code>1, 2, 4, 5</code> → 2 clusters <code>{a,b,c,d}</code> &amp; <code>{e}</code> (chaining!). Complete merges at <code>1, 3, 5, 12</code> → 2 clusters <code>{a,b,c}</code> &amp; <code>{d,e}</code> (compact!)."
      ]
    },
    {
      id: "d13-3",
      day: "Day 13",
      title: "DBSCAN, Cluster Evaluation & RFM vs k-Means",
      slideRef: "Day 13 · Slides 23–30",
      objective: "Choose between k-Means, Hierarchical, DBSCAN, and RFM rules, and apply internal/external/business cluster checks.",
      summary: "DBSCAN grows clusters from dense core points (≥ min_samples within eps) and marks lonely points as noise. It excels on arbitrary shapes and outliers but fails when data is one continuous cloud with no density gaps (like RFM).",
      keyPoints: [
        "<strong>DBSCAN Mechanics:</strong> Core point = at least <code>min_samples</code> neighbors within radius <code>eps</code>. Finds arbitrary shapes (banana/crescent) &amp; outliers; does NOT need k. Weak when densities vary or no gaps exist.",
        "<strong>Internal Evaluation (no labels):</strong> Silhouette (higher better), Inertia/WCSS (lower better), Davies-Bouldin (lower better). Compare ONLY on the same scaled data.",
        "<strong>External Evaluation (with labels / comparing methods):</strong> Adjusted Rand Index (ARI), Purity, NMI. (k-means vs Ward on RFM had ARI = 0.33, moderate agreement).",
        "<strong>4 Business Criteria (KEY):</strong> <strong>Distinct</strong> (1-sentence description) · <strong>Stable</strong> (repeats across seeds/samples) · <strong>Actionable</strong> (unique campaign per group) · <strong>Sizeable</strong> (not tiny 3-customer cluster).",
        "<strong>RFM Rules vs k-Means:</strong> RFM = human-set quintiles, easy to explain in Excel, evaluates R/F/M separately. k-Means = data-driven, uses all columns jointly in one distance, scales to many attributes."
      ]
    }
  ],

  formulas: [
    { day: "Day 09", name: "RFM 3-Digit Score", formula: "(6 - [Recency_bin]) × 100 + [Frequency_bin] × 10 + [Monetary_bin]", note: "Recency reversed because fewer days = better (555 = Champion)" },
    { day: "Day 09", name: "Recency (Days)", formula: "date_diff([date], date_parse(\"12/1/2008\")) / 1000 / 3600 / 24", note: "Turbo Prep returns ms → divide by 86,400,000 for days" },
    { day: "Day 10", name: "Accuracy", formula: "(TP + TN) / (TP + TN + FP + FN)", note: "Misleading on imbalanced data; always compare to majority baseline" },
    { day: "Day 10", name: "Precision (Pos)", formula: "TP / (TP + FP)", note: "Watch when FP hurts most (e.g., spam filter blocking good email)" },
    { day: "Day 10", name: "Recall / TPR", formula: "TP / (TP + FN)", note: "Watch when FN hurts most (e.g., disease screening, fraud)" },
    { day: "Day 10", name: "False Positive Rate", formula: "FP / (FP + TN)", note: "x-axis of ROC curve (healthy people falsely flagged)" },
    { day: "Day 10", name: "F1-Measure", formula: "2 × Precision × Recall / (Precision + Recall)", note: "Harmonic mean balancing Precision and Recall" },
    { day: "Day 10", name: "Gain & Lift", formula: "Gain = found / total_positives ; Lift = Gain / (top k%)", note: "Top 20% finds 46% positives → Lift = 46/20 = 2.3×" },
    { day: "Day 10/11", name: "Entropy H(D)", formula: "− Σ p_i · log₂(p_i)", note: "Pure = 0 bits; 50/50 = 1 bit; [9,5] = 0.940; [2,3] = 0.971" },
    { day: "Day 10/11", name: "Information Gain", formula: "Gain(A) = H(D) − Σ (|D_j| / |D|) · H(D_j)", note: "Decision Tree splits on attribute with HIGHEST Gain" },
    { day: "Day 10/11", name: "Naïve Bayes + Laplace", formula: "P(v|c) = (count(v,c) + 1) / (count(c) + V_attr)", note: "V_attr = distinct values of attribute; prevents zero-prob wipeout" },
    { day: "Day 11", name: "Logistic Regression (Sigmoid)", formula: "P(y=1|x) = 1 / (1 + e^(−z)),  z = b + Σ w_i x_i", note: "Squashes linear score z into [0,1] probability; z=0 → P=0.5" },
    { day: "Day 11", name: "Neural Net Activations", formula: "ReLU(z) = max(0, z) ; Softmax(z_k) = e^(z_k) / Σ e^(z_j)", note: "ReLU for hidden layers; Sigmoid (binary) or Softmax (multi-class) output" },
    { day: "Day 10", name: "Min-Max Scaling", formula: "x' = (x − min) / (max − min)", note: "Maps feature to [0, 1]; required for k-NN / k-Means / SVM / DBSCAN" },
    { day: "Day 10/13", name: "Euclidean Distance", formula: "d(x, y) = √( Σ (x_i − y_i)² )", note: "Used by k-NN and k-Means; dominated by large scales if unnormalized" },
    { day: "Day 12", name: "Nested CV Total Fits", formula: "Fits = Grid_Combinations × k_inner × k_outer (+ k_outer refits)", note: "3×3=9 combos × 5 inner × 10 outer = 450 fits (+10 refits)" },
    { day: "Day 12", name: "Balanced Class Weight", formula: "weight(c) = n / (2 × count(c))", note: "Higher weight on minority class → boosts Recall, AUC unchanged" },
    { day: "Day 12", name: "SMOTE Synthetic Point", formula: "new = a + λ · (b − a),  λ ∈ [0, 1]", note: "Interpolates between two real minority neighbors; INSIDE training folds only" },
    { day: "Day 12", name: "Cost-Based Threshold", formula: "threshold = cost(FP) / (cost(FP) + cost(FN))", note: "FN=5, FP=1 → 1/(1+5) = 0.167; equal cost → 0.5" },
    { day: "Day 12", name: "Paired t-Test (CV)", formula: "t = d̄ / (s / √k)  ;  df = k − 1", note: "10 folds → df=9, critical t = 2.262; |t| < 2.262 → comparable" },
    { day: "Day 13", name: "Silhouette Score s(i)", formula: "s(i) = (b − a) / max(a, b)", note: "a = own cluster avg dist, b = nearest other cluster; <0 = misplaced" }
  ],

  operators: [
    { day: "Day 09", tool: "Turbo Prep", operator: "Generate", setting: "total_price = [amount]*[single_price]; Recency = date_diff(...)/1000/3600/24", purpose: "Create line-item spend and days since last purchase" },
    { day: "Day 09", tool: "Turbo Prep", operator: "Pivot", setting: "Group-By: customer_id; min(Recency), count(customer_id), sum(total_price)", purpose: "Aggregate transactions into 1 row per customer (ABT)" },
    { day: "Day 09", tool: "Turbo Prep", operator: "Discretization", setting: "5 bins, Equal sizes (quintile) on R, F, M", purpose: "Convert raw R, F, M into 1–5 quintile buckets" },
    { day: "Day 10", tool: "AI Studio", operator: "Set Role", setting: "attribute Class → role label (or customer_id → role id)", purpose: "Define target label for classification or exclude ID from distance" },
    { day: "Day 10", tool: "AI Studio", operator: "Split Data", setting: "0.7 / 0.3, stratified sampling", purpose: "Simple hold-out split (keep 30% hidden for testing)" },
    { day: "Day 10", tool: "AI Studio", operator: "Cross Validation", setting: "10 folds, stratified, use_local_random_seed=true (1992)", purpose: "Honest mean ± std. dev. evaluation across 10 folds" },
    { day: "Day 10", tool: "AI Studio", operator: "Performance (Binominal)", setting: "positive class = positive; accuracy, precision, recall, f_measure, AUC", purpose: "Score binary classifier beyond plain accuracy" },
    { day: "Day 12", tool: "AI Studio", operator: "Normalize + Group Models", setting: "Inside CV Training side: Normalize(pre) + Learner(mod) → Group Models", purpose: "Leakage-safe scaling: fits mean/std on training folds only" },
    { day: "Day 12", tool: "AI Studio", operator: "Optimize Parameters (Grid)", setting: "Inside outer CV training side wrapping an inner 5-fold CV", purpose: "Nested CV: tunes C/gamma without leaking outer test fold" },
    { day: "Day 13", tool: "AI Studio", operator: "Clustering (k-Means)", setting: "k=4, max_runs=10, Euclidean distance (after Z-score Normalize)", purpose: "Partition scaled customers into k clusters" },
    { day: "Day 13", tool: "AI Studio", operator: "Cluster Distance Performance", setting: "Connect cluster model + example set", purpose: "Compute average within-cluster distance & Davies-Bouldin index" }
  ],

  algorithms: [
    { name: "RFM Rules", type: "Unsupervised (Rule-based)", needsScale: "No (uses quintiles)", handlesCat: "N/A (R,F,M numeric)", strengths: "Instant, transparent in Excel, directly actionable", weaknesses: "Fixed 3 features; human picks cut-offs" },
    { name: "Decision Tree", type: "Supervised (Classification)", needsScale: "No", handlesCat: "Yes", strengths: "High explainability (IF-THEN rules), mixed features, fast", weaknesses: "Unstable; deep trees overfit (prune with max depth)" },
    { name: "Naïve Bayes", type: "Supervised (Classification)", needsScale: "No", handlesCat: "Yes", strengths: "Very fast, great for small data (<1000) & text, strong baseline", weaknesses: "Assumes independent features; needs Laplace (+1) for zero counts" },
    { name: "k-NN", type: "Supervised (Classification)", needsScale: "YES (critical)", handlesCat: "Needs encoding", strengths: "Zero training, intuitive similarity-based voting", weaknesses: "Slow prediction on big data; hurt by scale & irrelevant columns" },
    { name: "Logistic Regression", type: "Supervised (Classification)", needsScale: "Recommended", handlesCat: "One-hot encode", strengths: "Fast, calibrated probabilities (Sigmoid), interpretable weights", weaknesses: "Linear decision boundary only (unless engineered features)" },
    { name: "SVM (RBF Kernel)", type: "Supervised (Classification)", needsScale: "YES (critical)", handlesCat: "One-hot encode", strengths: "Maximizes margin; RBF kernel captures non-linear boundaries", weaknesses: "Slow on large N; sensitive to C and gamma tuning" },
    { name: "Random Forest", type: "Supervised (Bagging)", needsScale: "No", handlesCat: "Yes / encoded", strengths: "Parallel trees cut overfitting, robust defaults, feature importance", weaknesses: "Less interpretable than 1 tree; larger model size" },
    { name: "Gradient Boost / XGBoost", type: "Supervised (Boosting)", needsScale: "No", handlesCat: "Encoded / native", strengths: "Sequential error-fixing trees; top accuracy on tabular data; L1/L2", weaknesses: "Can overfit if learning_rate or max_depth is too high" },
    { name: "Neural Network (MLP)", type: "Supervised (Deep Learning)", needsScale: "YES (critical)", handlesCat: "One-hot / embed", strengths: "Learns complex non-linear patterns via ReLU & Backpropagation", weaknesses: "Black-box, needs larger datasets, slower to train/tune" },
    { name: "CNN", type: "Supervised (Vision DL)", needsScale: "YES (0–1 pixels)", handlesCat: "Images / grids", strengths: "Conv filters + Max Pooling preserve 2D spatial structure in images", weaknesses: "Not meant for standard tabular CSVs; needs GPU & lots of images" },
    { name: "k-Means", type: "Unsupervised (Clustering)", needsScale: "YES (critical)", handlesCat: "Numeric only", strengths: "Fast, scales to 100k+ rows, good for round customer segments", weaknesses: "Must pick k; struggles with odd shapes & outliers" },
    { name: "Hierarchical (Ward)", type: "Unsupervised (Clustering)", needsScale: "YES", handlesCat: "Numeric only", strengths: "No k needed upfront; visual dendrogram shows merge heights", weaknesses: "Slow on large data (< ~5k); single linkage suffers chaining" },
    { name: "DBSCAN", type: "Unsupervised (Clustering)", needsScale: "YES", handlesCat: "Numeric only", strengths: "Any cluster shape (banana), marks outliers as noise, no k", weaknesses: "Hard to choose eps; fails when no density gaps (RFM cloud)" }
  ],

  // 32 Active Recall Questions across Days 09–13
  quiz: [
    // DAY 09 (6 questions)
    {
      id: "q01", day: "Day 09", topic: "Segmentation Mixture", slideRef: "Day 09 · Slide 11",
      question: "Why does the Customer Segmentation Mixture Model combine Psychographic/Behavioral criteria with Geographic/Demographic criteria?",
      hint: "Think about which pair is 'meaningful' vs which pair is 'actionable'.",
      options: [
        "Geo/Demo alone is easy-to-use but shallow; Psycho/Behavioral gives deep meaning, then Geo/Demo makes campaigns actionable",
        "Geo/Demo is impossible to collect, so Psycho/Behavioral replaces it completely",
        "Behavioral data only works when customers live in Bangkok",
        "CRISP-DM forbids using more than one demographic column"
      ],
      correctIndex: 0,
      explanation: "Geographic/Demographic is easy-to-use (actionable) but meaningless alone; Psychographic/Behavioral gives deep customer understanding (meaningful) but is hard to target alone. Combining them finds meaningful groups AND tells you who they are to take action."
    },
    {
      id: "q02", day: "Day 09", topic: "RFM Scoring", slideRef: "Day 09 · Slides 13, 29, 35",
      question: "In Turbo Prep RFM segmentation, why is Recency scored using the formula (6 − [Recency])?",
      hint: "What does a small number of days since last purchase mean?",
      options: [
        "Because Recency is measured in months instead of days",
        "Because fewer days since last purchase is BETTER, so (6 − R) flips bin 1→5 and bin 5→1 so 5 always means best",
        "Because Turbo Prep cannot discretize into 5 bins",
        "To remove customers with Recency = 0"
      ],
      correctIndex: 1,
      explanation: "Quintile discretization puts the smallest values (fewest days = most recent buyers) into bin 1 and the largest values (longest ago) into bin 5. Reversing via (6 − R) makes 5 = most recent, matching Frequency (5 = most frequent) and Monetary (5 = highest spend)."
    },
    {
      id: "q03", day: "Day 09", topic: "RFM Encoding", slideRef: "Day 09 · Slides 29, 33",
      question: "A customer falls into raw Recency bin 1 (most recent), Frequency bin 5, and Monetary bin 4. Using (6 − R)*100 + F*10 + M, what is their RFM_score and segment?",
      hint: "First compute 6 − 1 for the hundreds digit, then check the segment rules.",
      options: [
        "154 — At Risk",
        "554 — Champion",
        "545 — Big Spender",
        "454 — Loyal"
      ],
      correctIndex: 1,
      explanation: "(6 − 1)*100 + 5*10 + 4 = 554. Since R=5 (≥4), F=5 (≥4), and M=4 (≥4), this customer matches the Champion segment (reward, early access)."
    },
    {
      id: "q04", day: "Day 09", topic: "CRISP-DM ABT", slideRef: "Day 09 · Slide 5",
      question: "In the CRISP-DM Data Preparation phase for Overdue Payment, what is an Analytical Base Table (ABT)?",
      hint: "Look at how transaction rows are transformed before modeling.",
      options: [
        "A raw log of every individual transaction without aggregation",
        "A model-ready table with 1 row per Unit of Analysis (Customer ID) and engineered behavioral features as columns",
        "A visualization dashboard used only during Deployment",
        "A confusion matrix summarizing classification errors"
      ],
      correctIndex: 1,
      explanation: "An Analytical Base Table (ABT) aggregates raw transactional records into one row per Unit of Analysis (e.g., Customer ID) with engineered features (%Before, %Ontime, %After, %Avg. Amount) ready for modeling."
    },
    {
      id: "q05", day: "Day 09", topic: "Turbo Prep Pivot", slideRef: "Day 09 · Slides 23–24",
      question: "When pivoting transaction data by customer_id to build an RFM table, which three aggregations are used?",
      hint: "We want the MOST recent purchase, the NUMBER of purchases, and the TOTAL spend.",
      options: [
        "maximum(Recency), sum(customer_id), average(total_price)",
        "minimum(Recency), count(customer_id), sum(total_price)",
        "average(Recency), minimum(customer_id), maximum(total_price)",
        "count(Recency), sum(Frequency), average(Monetary)"
      ],
      correctIndex: 1,
      explanation: "Minimum(Recency) gives days since the most recent purchase, count(customer_id) gives Frequency (number of purchases), and sum(total_price) gives Monetary (total spend)."
    },
    {
      id: "q06", day: "Day 09", topic: "RFM Segments", slideRef: "Day 09 · Slide 33",
      question: "A customer has RFM scores R=2, F=4, M=3. According to the Day 09 top-to-bottom segment table (Champion → Loyal → Big Spender → At Risk → Lost), which segment rule matches FIRST?",
      hint: "Check the exact top-to-bottom rule order on Slide 33!",
      options: [
        "Champion (R≥4, F≥4, M≥4)",
        "Loyal (F≥4)",
        "At Risk (R≤2, F≥3)",
        "Lost (R≤2, F≤2)"
      ],
      correctIndex: 1,
      explanation: "Rules apply in order from top to bottom: Champion requires R≥4, F≥4, M≥4 (fails on R & M); next is Loyal (F≥4), which matches immediately because F=4!"
    },

    // DAY 10 (8 questions)
    {
      id: "q07", day: "Day 10", topic: "Task Types", slideRef: "Day 10 · Slide 4 (Checkpoint 1)",
      question: "Which of these is a CLASSIFICATION problem?",
      hint: "Classification predicts a discrete category using labeled examples.",
      options: [
        "Predict next month's electricity bill in baht",
        "Group customers into segments without any labels",
        "Decide whether a transaction is fraud or not fraud",
        "Find products that are often bought together"
      ],
      correctIndex: 2,
      explanation: "Fraud vs. not fraud is a categorical label (supervised classification). Electricity bill is Regression, unlabeled customer groups is Clustering, and products bought together is Association Rule Mining (ARM)."
    },
    {
      id: "q08", day: "Day 10", topic: "Lazy Baseline", slideRef: "Day 10 · Slide 9 (Checkpoint 2)",
      question: "The lazy model (always predicting 'negative') scores 65.1% on diabetes data. Your Decision Tree scores 72%. What is the best conclusion?",
      hint: "Does 72% accuracy tell you how many diabetics were caught?",
      options: [
        "72% is above 70%, so the tree is definitely good",
        "Only 7 points above the lazy baseline: check Recall, Precision, F1, and AUC too",
        "Accuracy is the only metric that matters",
        "The tree is useless because 72% is not 100%"
      ],
      correctIndex: 1,
      explanation: "A 7-point gain over the majority baseline is modest, and on imbalanced medical screening data a tree can still have terrible Recall (in Lab 2, default Decision Tree had 71.4% accuracy but only 34% Recall—missing 2 of 3 diabetics!)."
    },
    {
      id: "q09", day: "Day 10", topic: "Confusion Matrix Math", slideRef: "Day 10 · Slide 18",
      question: "Given TP = 24, FN = 16, FP = 12, TN = 148 (200 patients), what are Precision and Recall for the positive class?",
      hint: "Precision = TP/(TP+FP); Recall = TP/(TP+FN).",
      options: [
        "Precision = 60.0%, Recall = 66.7%",
        "Precision = 66.7%, Recall = 60.0%",
        "Precision = 86.0%, Recall = 60.0%",
        "Precision = 66.7%, Recall = 86.0%"
      ],
      correctIndex: 1,
      explanation: "Precision = 24 / (24 + 12) = 24 / 36 = 66.7%. Recall = 24 / (24 + 16) = 24 / 40 = 60.0%. Accuracy is 172 / 200 = 86%."
    },
    {
      id: "q10", day: "Day 10", topic: "Metric Selection", slideRef: "Day 10 · Slide 16",
      question: "In disease screening vs. a spam filter, which error hurts more and which metric should you watch?",
      hint: "Missing a sick patient is FN; deleting a legitimate email is FP.",
      options: [
        "Disease screening: watch Precision (FP hurts); Spam filter: watch Recall (FN hurts)",
        "Disease screening: watch Recall (FN hurts); Spam filter: watch Precision (FP hurts)",
        "Both should optimize Accuracy only",
        "Both should maximize False Positive Rate"
      ],
      correctIndex: 1,
      explanation: "In disease screening, missing a diabetic (FN) is dangerous → watch Recall. In a spam filter, blocking a good email (FP) is costly → watch Precision. The cost of the mistake picks the metric."
    },
    {
      id: "q11", day: "Day 10", topic: "Lift Chart", slideRef: "Day 10 · Slides 19–20",
      question: "In a Lift table of 768 patients (268 diabetic), checking the top 20% highest-scored patients finds 122 diabetics (Gain = 46%). What is the Lift?",
      hint: "Lift = Gain ÷ k%.",
      options: [
        "0.46×",
        "1.22×",
        "2.3×",
        "4.6×"
      ],
      correctIndex: 2,
      explanation: "Gain = 122 / 268 ≈ 45.5% (46%). Random checking of 20% would find 20%. Lift = 46% / 20% = 2.3×."
    },
    {
      id: "q12", day: "Day 10", topic: "ROC & AUC", slideRef: "Day 10 · Slide 21",
      question: "What does an AUC (Area Under the ROC Curve) of 0.85 mean?",
      hint: "AUC measures ranking quality across all thresholds.",
      options: [
        "The model's accuracy at threshold 0.5 is exactly 85%",
        "There is an 85% chance a randomly chosen positive case scores higher than a randomly chosen negative case",
        "85% of the features were normalized",
        "The model is worse than a coin flip (0.5)"
      ],
      correctIndex: 1,
      explanation: "AUC is the probability that a random positive instance receives a higher predicted score than a random negative instance (0.5 = coin flip, 0.7 = fair, 0.8 = good, 0.9+ = excellent)."
    },
    {
      id: "q13", day: "Day 10", topic: "Laplace Correction", slideRef: "Day 10 · Slide 30 (Checkpoint 5)",
      question: "Because of Laplace correction in Naïve Bayes, what happens when a feature value never appeared with class 'yes' in the training data?",
      hint: "Multiplying any chain of probabilities by 0 wipes out the entire class.",
      options: [
        "Nothing, the product becomes 0 and 'yes' is never predicted",
        "That count becomes 1 instead of 0 (and denominator adjusts), so the product is not wiped out",
        "The whole attribute is deleted from the model",
        "The model switches automatically to a Decision Tree"
      ],
      correctIndex: 1,
      explanation: "Laplace smoothing adds +1 to every attribute-value count (and adjusts the denominator by +V), preventing a single unseen feature value from zeroing out the entire class likelihood."
    },
    {
      id: "q14", day: "Day 10", topic: "k-NN Normalization", slideRef: "Day 10 · Slides 34, 36 (Checkpoint 6)",
      question: "You run k-NN on a dataset with Age (20–70) and Salary (20,000–200,000) without normalizing. What is most likely to happen?",
      hint: "Euclidean distance squares the raw differences.",
      options: [
        "Salary dominates the distance so Age is almost completely ignored",
        "Age dominates the distance because its numbers are smaller",
        "Nothing, k-NN is scale-free",
        "The model crashes with a divide-by-zero error"
      ],
      correctIndex: 0,
      explanation: "Because k-NN relies on Euclidean distance, a 10,000 difference in Salary swamps a 30-year difference in Age. Normalizing (Z-score or Min-Max) gives both columns equal weight."
    },

    // DAY 11 (5 questions)
    {
      id: "q15", day: "Day 11", topic: "Laplace Denominator", slideRef: "Day 11 · Slides 1, 3–4",
      question: "In Day 11 Demo 1 (Weather: 9 Yes, 5 No), 'Outlook' has 3 values (Rainy, Overcast, Sunny) and 'Windy' has 2 values (True, False). With Laplace (+1) smoothing, what are the adjusted denominators for class 'No'?",
      hint: "Denominator = class_count + number_of_distinct_values_of_that_attribute.",
      options: [
        "Outlook: 5, Windy: 5",
        "Outlook: 8, Windy: 7",
        "Outlook: 12, Windy: 11",
        "Outlook: 14, Windy: 14"
      ],
      correctIndex: 1,
      explanation: "For class 'No' (5 rows): Outlook has 3 values → 5 + 3 = 8; Windy has 2 values → 5 + 2 = 7. (For class 'Yes' with 9 rows: 9 + 3 = 12 and 9 + 2 = 11.)"
    },
    {
      id: "q16", day: "Day 11", topic: "Information Gain Math", slideRef: "Day 10 Slide 27 · Day 11 Slide 7",
      question: "On the 14-row dataset (9 Yes, 5 No, H = 0.940), splitting on 'age' produces branches <=30 [2,3], 31..40 [4,0], and >40 [3,2]. Given H(2,3) = 0.971 and H(4,0) = 0, what is Gain(age)?",
      hint: "Info_after = (5/14)*0.971 + (4/14)*0 + (5/14)*0.971; then subtract from 0.940.",
      options: [
        "0.694 bits",
        "0.246 bits",
        "0.940 bits",
        "0.029 bits"
      ],
      correctIndex: 1,
      explanation: "Info_after = (5/14)*0.971 + 0 + (5/14)*0.971 = 0.694 bits. Gain(age) = 0.940 − 0.694 = 0.246 bits (highest among all 4 attributes, so 'age' becomes the root)."
    },
    {
      id: "q17", day: "Day 11", topic: "Pure Node Entropy", slideRef: "Day 11 · Slides 7, 10, 12",
      question: "When a Decision Tree branch contains [4 Yes, 0 No] (like age = 31..40), what is its entropy and what happens next?",
      hint: "There is zero uncertainty when all cases belong to one class.",
      options: [
        "Entropy = 1.0 bit; we must split on income next",
        "Entropy = 0 bits; it becomes a leaf node predicting 'Yes'",
        "Entropy = 0.5 bits; apply Laplace smoothing",
        "Entropy is undefined; delete those 4 rows"
      ],
      correctIndex: 1,
      explanation: "A pure subset has Entropy = 0 bits (zero uncertainty), so no further splitting is needed—it immediately becomes a leaf node predicting 'Yes'."
    },
    {
      id: "q18", day: "Day 11", topic: "ID Attribute Rule", slideRef: "Day 11 · Slides 3, 5",
      question: "In Demo 2 (Buys Computer), why do we ignore the 'RID' column when building Naïve Bayes and Decision Trees?",
      hint: "What happens if a tree splits on a unique row identifier?",
      options: [
        "RID is a unique identifier with no generalizable pattern; splitting on it would memorize rows (pure overfitting)",
        "Decision Trees cannot handle integer columns",
        "RID always has missing values",
        "Naïve Bayes requires at least 100 unique values"
      ],
      correctIndex: 0,
      explanation: "An ID column (RID, customer_id) uniquely identifies each row and carries no predictive meaning for unseen cases. Including it causes extreme overfitting in Decision Trees and ruins distances in k-NN/k-Means."
    },
    {
      id: "q19", day: "Day 11", topic: "Tree to Rules", slideRef: "Day 11 · Slide 14",
      question: "Which statement about converting a Decision Tree into IF-THEN classification rules is TRUE?",
      hint: "Check Day 11 Slide 14's exact note.",
      options: [
        "A tree can always be converted into a set of IF-THEN rules (one per root-to-leaf path), though the reverse is not always possible",
        "Rules can always be converted into a tree, but a tree cannot be converted into rules",
        "Each internal node becomes a separate rule",
        "Only binary trees can be converted into rules"
      ],
      correctIndex: 0,
      explanation: "Traversing every path from the root to each leaf generates an exact set of IF-THEN rules (5 leaves → 5 rules). However, an arbitrary set of overlapping rules cannot always be represented as a single tree."
    },

    // DAY 12 (7 questions)
    {
      id: "q20", day: "Day 12", topic: "Data Leakage", slideRef: "Day 12 · Slide 4 (Checkpoint 1)",
      question: "Which of the following is an example of DATA LEAKAGE?",
      hint: "Did test-fold information influence any preprocessing step?",
      options: [
        "Computing mean and std. dev. (or selecting top features) on the whole dataset, then running 10-fold CV",
        "Using stratified folds in Cross Validation",
        "Fixing a local random seed (1992)",
        "Reporting precision and recall next to accuracy"
      ],
      correctIndex: 0,
      explanation: "Computing scaling parameters, imputing, resampling (SMOTE), or selecting features on ALL rows before CV leaks test-fold statistics into training. On pure noise data, leaky feature selection invented a fake 76.7% accuracy!"
    },
    {
      id: "q21", day: "Day 12", topic: "AI Studio Leak-Safe Pipeline", slideRef: "Day 12 · Slides 7–8 (Checkpoint 2)",
      question: "In AI Studio, where must Normalize be placed for a leakage-safe k-NN experiment?",
      hint: "How does the test fold get scaled using only the training fold's mean/std?",
      options: [
        "Before the Cross Validation operator",
        "Inside the Training side of Cross Validation, grouped via Group Models and passed to Apply Model on the Testing side",
        "After the Performance operator",
        "Nowhere, because k-NN does not need scaling"
      ],
      correctIndex: 1,
      explanation: "Normalize goes inside the Training side of Cross Validation. Its preprocessing port ('pre') and the k-NN model ('mod') combine in Group Models so Apply Model scales each test fold using only that fold's training mean/std."
    },
    {
      id: "q22", day: "Day 12", topic: "Nested CV Fit Count", slideRef: "Day 12 · Slides 11–12",
      question: "You run Nested CV for SVM with C ∈ {0.1, 1, 10} and gamma ∈ {0.01, 0.1, 1}, using 5-fold inner CV and 10-fold outer CV. How many inner model fits are trained (excluding the 10 outer refits)?",
      hint: "Combinations × inner folds × outer folds.",
      options: [
        "45 fits",
        "90 fits",
        "450 fits",
        "1,800 fits"
      ],
      correctIndex: 2,
      explanation: "3 × 3 = 9 parameter combinations × 5 inner folds = 45 fits per outer fold × 10 outer folds = 450 inner fits (+10 refits on each outer training split = 460 total)."
    },
    {
      id: "q23", day: "Day 12", topic: "Class Weights & SMOTE", slideRef: "Day 12 · Slides 16–18",
      question: "In Diabetes data (268 positive, 500 negative, n=768), using weight(c) = n / (2 × count(c)), what is the balanced class weight for the positive class, and what happens to AUC?",
      hint: "Compute 768 / (2 × 268). Does re-weighting change the ranking much?",
      options: [
        "Weight = 0.768; AUC jumps by 20%",
        "Weight = 1.433; Recall rises strongly while AUC stays nearly unchanged",
        "Weight = 2.866; Precision jumps to 100%",
        "Weight = 1.000; Accuracy increases to 95%"
      ],
      correctIndex: 1,
      explanation: "weight(pos) = 768 / (2 × 268) = 1.433 vs weight(neg) = 0.768 (~1.9× penalty on missed positives). Recall jumped 56.4% → 71.7%, precision dropped 72.6% → 62.4%, and AUC stayed ~82.8%."
    },
    {
      id: "q24", day: "Day 12", topic: "SMOTE Interpolation", slideRef: "Day 12 · Slide 17",
      question: "Two real minority points are a = (2, 4) and b = (4, 8). With random λ = 0.25, what synthetic point does SMOTE generate?",
      hint: "new = a + λ · (b − a).",
      options: [
        "(3.0, 6.0)",
        "(2.5, 5.0)",
        "(1.5, 3.0)",
        "(3.5, 7.0)"
      ],
      correctIndex: 1,
      explanation: "b − a = (2, 4). new = (2, 4) + 0.25 · (2, 4) = (2 + 0.5, 4 + 1.0) = (2.5, 5.0). Remember: SMOTE must be applied INSIDE training folds only!"
    },
    {
      id: "q25", day: "Day 12", topic: "Cost-Based Threshold", slideRef: "Day 12 · Slide 20",
      question: "A missed diabetic (FN) costs 5 and a false alarm (FP) costs 1. What is the break-even probability threshold to flag a patient?",
      hint: "threshold = cost(FP) / (cost(FP) + cost(FN)).",
      options: [
        "0.500",
        "0.833",
        "0.167",
        "0.200"
      ],
      correctIndex: 2,
      explanation: "Break-even: p×5 ≥ (1−p)×1 → 6p ≥ 1 → p ≥ 1/6 = 0.167. The more a miss (FN) costs, the lower the threshold."
    },
    {
      id: "q26", day: "Day 12", topic: "Paired t-Test", slideRef: "Day 12 · Slides 24–25 (Checkpoint 5)",
      question: "Logistic Regression scores 77.2% and Random Forest 76.1% on the same 10 folds; paired t = 1.20 (two-sided 5% critical value = 2.262 for 9 df). What do you write in your paper?",
      hint: "Compare |t| with the critical value 2.262.",
      options: [
        "No evidence of a real difference between the two on this data (models are comparable)",
        "Logistic Regression is significantly better than Random Forest",
        "Random Forest is better because it is an ensemble",
        "Delete the folds where Random Forest won"
      ],
      correctIndex: 0,
      explanation: "Because |t| = 1.20 < 2.262, the 1.1-point difference is smaller than fold-to-fold noise. Report them as 'comparable', not that LR is better."
    },

    // DAY 13 (6 questions)
    {
      id: "q27", day: "Day 13", topic: "Clustering Problem", slideRef: "Day 13 · Slide 4 (Checkpoint 1)",
      question: "Which question is a CLUSTERING problem?",
      hint: "Clustering has NO target label.",
      options: [
        "Will this customer churn next month?",
        "Which products are bought together?",
        "What natural groups of customers exist in our sales data?",
        "How much will this customer spend next month?"
      ],
      correctIndex: 2,
      explanation: "Finding natural groups without any label is Clustering. Churn is Classification, bought together is ARM, and next month's spend is Regression."
    },
    {
      id: "q28", day: "Day 13", topic: "Scaling in k-Means", slideRef: "Day 13 · Slide 10",
      question: "On raw RFM columns (Monetary std 752, Recency std 263, Frequency std 2.2), k-Means gets Silhouette 0.396, while on Z-scored RFM it gets 0.303. Which run is better?",
      hint: "Can you compare Silhouette across different feature spaces?",
      options: [
        "Raw columns, because 0.396 > 0.303",
        "Z-scored columns: raw ignores Frequency completely, and Silhouette must NEVER be compared across differently scaled feature spaces",
        "Neither; k-Means does not use distance",
        "Remove Frequency and use raw Monetary only"
      ],
      correctIndex: 1,
      explanation: "Without scaling, Monetary and Recency swamp Frequency (std 2.2). A higher Silhouette in a different feature space is NOT a better model—only compare Silhouette on the SAME scaled data."
    },
    {
      id: "q29", day: "Day 13", topic: "Silhouette Interpretation", slideRef: "Day 13 · Slides 12–13 (Checkpoint 3)",
      question: "A customer has a Silhouette score of s = −0.2. What does this mean?",
      hint: "s = (b − a) / max(a, b). When is b − a negative?",
      options: [
        "It is perfectly clustered",
        "It is probably closer to another cluster than to its own (misplaced)",
        "It sits exactly on the border between two clusters",
        "It was automatically removed as an outlier"
      ],
      correctIndex: 1,
      explanation: "s < 0 means a > b: the point's average distance to its own cluster (a) is LARGER than its average distance to the nearest other cluster (b), so it is likely misplaced."
    },
    {
      id: "q30", day: "Day 13", topic: "Single vs Complete Linkage", slideRef: "Day 13 · Slides 20–22 (Worksheet Part B)",
      question: "Clustering 1D points {a=1, b=2, c=4, d=8, e=13} into 2 clusters: how do Single Linkage and Complete Linkage differ?",
      hint: "Single uses closest pair (chaining); Complete uses farthest pair (compact).",
      options: [
        "Single gives {a,b,c,d} & {e} (chaining effect); Complete gives {a,b,c} & {d,e} (compact, balanced)",
        "Single gives {a,b,c} & {d,e}; Complete gives {a,b,c,d} & {e}",
        "Both give identical clusters {a,b} & {c,d,e}",
        "Complete linkage always creates 5 singletons"
      ],
      correctIndex: 0,
      explanation: "Single linkage merges at heights 1, 2, 4, 5—absorbing points one by one into a chain {a,b,c,d} vs {e}. Complete linkage merges {a,b}→{a,b,c} (height 3) and {d,e} (height 5) before joining at 12, yielding compact groups {a,b,c} & {d,e}."
    },
    {
      id: "q31", day: "Day 13", topic: "DBSCAN Use Case", slideRef: "Day 13 · Slides 24–27 (Checkpoint 4)",
      question: "Your dataset has banana-shaped groups and clear outliers. Which clustering algorithm is the best first choice?",
      hint: "Which algorithm handles arbitrary shapes and labels lonely points as noise?",
      options: [
        "k-Means",
        "Naïve Bayes",
        "Apriori",
        "DBSCAN"
      ],
      correctIndex: 3,
      explanation: "DBSCAN finds clusters of arbitrary shape (like bananas/crescents) by expanding dense core regions and automatically labels isolated points as noise—without needing k upfront."
    },
    {
      id: "q32", day: "Day 13", topic: "Choosing k (Business Check)", slideRef: "Day 13 · Slides 28–29 (Checkpoint 5)",
      question: "Silhouette is 0.37 for k = 3 and 0.30 for k = 4, while your manager wants 4 customer segments. How should you decide?",
      hint: "Silhouette is only one internal number—what are the 4 business criteria?",
      options: [
        "Always pick k = 3 because higher Silhouette always wins",
        "Use Silhouette as one input, then inspect the cluster profiles for Distinct, Stable, Actionable, and Sizeable groups",
        "Always pick k = 4 because more groups is always better",
        "Average 3 and 4 to use k = 3.5"
      ],
      correctIndex: 1,
      explanation: "Never choose k by Silhouette alone. Evaluate whether the segments pass the 4 business checks: Distinct (1-sentence label), Stable (across seeds), Actionable (different campaign per group), and Sizeable."
    },

    // DAY 11 CLASSIFICATION II (6 questions)
    {
      id: "q33", day: "Day 11", topic: "Logistic Regression", slideRef: "Day 11 · Classification II",
      question: "What does the Sigmoid function σ(z) = 1 / (1 + e^(−z)) do in Logistic Regression, and what is σ(0)?",
      hint: "Plug z = 0 into 1 / (1 + e^0).",
      options: [
        "It outputs an unbounded dollar amount; σ(0) = 0",
        "It squashes any linear score z into a probability in (0, 1); σ(0) = 0.5",
        "It splits a decision tree into 5 quintiles; σ(0) = 1",
        "It computes Euclidean distance; σ(0) = −1"
      ],
      correctIndex: 1,
      explanation: "Logistic Regression is a classifier: Sigmoid maps any real number z into a probability between 0 and 1. When z = 0, e^0 = 1, so σ(0) = 1 / (1 + 1) = 0.5 (the default decision boundary)."
    },
    {
      id: "q34", day: "Day 11", topic: "SVM Hyperparameters", slideRef: "Day 11 · Classification II & Day 12 Slide 13",
      question: "In an RBF-kernel Support Vector Machine (SVM), what happens if gamma is set too high, and what preprocessing is required before SVM?",
      hint: "High gamma shrinks each support vector's radius of influence; SVM relies on distances/dot-products.",
      options: [
        "High gamma causes overfitting (wiggly boundary around individual points); features MUST be normalized first",
        "High gamma makes the boundary a straight line; no scaling is needed",
        "High gamma deletes all support vectors; only categorical features are allowed",
        "Gamma only applies to Random Forests"
      ],
      correctIndex: 0,
      explanation: "A very high gamma makes each training point's influence tiny, creating tight islands that overfit (as seen on Day 12 Slide 13 where gamma=1 dropped F1 to 47.8%). Because SVM maximizes geometric margin, normalizing features inside CV is essential."
    },
    {
      id: "q35", day: "Day 11", topic: "Bagging vs Boosting", slideRef: "Day 11 · Classification II",
      question: "What is the fundamental difference between Random Forest (Bagging) and Gradient Boosting / XGBoost (Boosting)?",
      hint: "Think parallel independent trees vs. sequential error-correcting trees.",
      options: [
        "Random Forest builds trees sequentially on residuals; Gradient Boosting builds independent trees in parallel",
        "Random Forest builds many independent trees in parallel (bootstrap + random features) to reduce variance; Gradient Boosting builds trees sequentially, each correcting the previous trees' errors/residuals",
        "Both algorithms require Z-score normalization before splitting",
        "Random Forest is unsupervised clustering, while XGBoost is supervised"
      ],
      correctIndex: 1,
      explanation: "Random Forest uses Bagging (parallel, independent trees averaged together) to cut variance/overfitting. Gradient Boosting & XGBoost use Boosting (sequential shallow trees fitting residuals) to reduce bias and achieve top accuracy on tabular data."
    },
    {
      id: "q36", day: "Day 11", topic: "XGBoost Advantages", slideRef: "Day 11 · Classification II",
      question: "Why is XGBoost (Extreme Gradient Boosting) widely preferred over standard Gradient Boosting for tabular classification tasks?",
      hint: "Think about regularization, speed, and missing values.",
      options: [
        "It adds L1/L2 regularization to prevent overfitting, uses fast parallel histogram splits, and natively handles missing values",
        "It converts CSV tables into 2D RGB images automatically",
        "It never requires tuning learning_rate or max_depth",
        "It only trains a single shallow decision stump"
      ],
      correctIndex: 0,
      explanation: "XGBoost improves traditional Gradient Boosting with built-in L1/L2 regularization (reg_alpha, reg_lambda), fast parallelized tree construction, and sparsity-aware split finding for missing values."
    },
    {
      id: "q37", day: "Day 11", topic: "Neural Networks (MLP)", slideRef: "Day 11 · Classification II",
      question: "In a Multi-Layer Perceptron (Neural Network), what is the role of ReLU in hidden layers and Backpropagation during training?",
      hint: "Without non-linear activations, stacked layers collapse into a single linear model.",
      options: [
        "ReLU introduces non-linearity (max(0, z)) so the network can learn complex patterns; Backpropagation computes gradients to update weights via Gradient Descent",
        "ReLU sorts customers into 5 quintiles; Backpropagation prunes decision trees",
        "ReLU normalizes raw features automatically; Backpropagation chooses k in k-Means",
        "ReLU is only used on the output layer for multi-class probabilities"
      ],
      correctIndex: 0,
      explanation: "Non-linear activations like ReLU allow hidden layers to learn complex non-linear boundaries (while Sigmoid/Softmax sit on the output layer). Backpropagation applies the chain rule to pass error gradients backward and update weights."
    },
    {
      id: "q38", day: "Day 11", topic: "When to Use a CNN", slideRef: "Day 11 · Classification II (Day 10 Slide 41)",
      question: "When should you choose a Convolutional Neural Network (CNN) instead of Gradient Boosting or Random Forest?",
      hint: "What kind of structure do convolutional filters (kernels) and max pooling exploit?",
      options: [
        "When predicting diabetes from an 8-column tabular CSV of patient numbers",
        "When classifying images or 2D spatial grids where neighboring pixels form local patterns (edges, textures, shapes)",
        "When segmenting customers using Recency, Frequency, and Monetary columns",
        "When you have only 50 rows and need simple IF-THEN rules for a manager"
      ],
      correctIndex: 1,
      explanation: "CNNs use sliding convolutional filters and pooling layers to exploit 2D spatial locality in images/spectrograms. For ordinary tabular CSV datasets (like diabetes or RFM), tree ensembles (XGBoost, Random Forest) or Logistic Regression are faster, stronger, and more appropriate."
    }
  ]
};

if (typeof window !== "undefined") {
  window.ICT324_DATA = ICT324_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = ICT324_DATA;
}
