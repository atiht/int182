window.QUIZ_BANK_EN = [
  /* ==================== m1: Classification Performance Evaluation (10 EN Qs) ==================== */
  {
    id: "q-en-m1-01",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In a binary confusion matrix for cancer screening (Positive = Cancer, Negative = Healthy), predicting a cancer patient as Healthy is classified as which error type?`,
    choices: [
      String.raw`False Positive (FP) — Type I Error`,
      String.raw`False Negative (FN) — Type II Error`,
      String.raw`True Negative (TN) — Type I Error`,
      String.raw`False Negative (FN) — Type I Error`
    ],
    answerIndex: 1,
    explanation: String.raw`Actual Positive (Cancer) predicted as Negative (Healthy) is a <strong>False Negative (FN)</strong>, which is a <strong>Type II Error</strong> (missed detection). False Positive (FP) is a Type I Error (false alarm).`
  },
  {
    id: "q-en-m1-02",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`A classifier evaluated on \(N = 200\) test cases produces \(\text{TP}=80\), \(\text{FN}=40\), \(\text{FP}=20\), and \(\text{TN}=60\). What are its Precision and Specificity (TNR), respectively?`,
    choices: [
      String.raw`Precision = 0.80, Specificity = 0.75`,
      String.raw`Precision = 0.67, Specificity = 0.70`,
      String.raw`Precision = 0.75, Specificity = 0.80`,
      String.raw`Precision = 0.80, Specificity = 0.67`
    ],
    answerIndex: 0,
    explanation: String.raw`\(\text{Precision} = \frac{\text{TP}}{\text{TP}+\text{FP}} = \frac{80}{80+20} = 0.80\). \(\text{Specificity (TNR)} = \frac{\text{TN}}{\text{TN}+\text{FP}} = \frac{60}{60+20} = 0.75\).`
  },
  {
    id: "q-en-m1-03",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`Given a Cost Matrix \(C(+|+)=-1\), \(C(-|+)=100\), \(C(+|-)=1\), and \(C(-|-)=0\), compare Model \(M_1\) (\(a=150, b=40, c=60, d=250\)) and Model \(M_2\) (\(a=250, b=45, c=5, d=200\)). Which model should be selected and why?`,
    choices: [
      String.raw`Select \(M_2\) because its Accuracy (90%) is higher than \(M_1\) (80%)`,
      String.raw`Select \(M_1\) because its Total Cost (3,910) is lower than \(M_2\) (4,255)`,
      String.raw`Select \(M_2\) because its Total Cost (3,910) is lower than \(M_1\) (4,255)`,
      String.raw`Both models are equally good because they are tested on the same \(N=500\) samples`
    ],
    answerIndex: 1,
    explanation: String.raw`\(\text{Cost}(M_1) = 150(-1) + 40(100) + 60(1) + 250(0) = 3{,}910\). \(\text{Cost}(M_2) = 250(-1) + 45(100) + 5(1) + 200(0) = 4{,}255\). Always choose the lower total cost (\(M_1\)) even though its accuracy is lower!`
  },
  {
    id: "q-en-m1-04",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`A fraud detection dataset has 9,990 legitimate transactions and only 10 fraudulent ones. Why is standard Accuracy misleading here, and which single metric is best for balancing false alarms and missed fraud?`,
    choices: [
      String.raw`Accuracy is always 0% on imbalanced data; use Specificity instead`,
      String.raw`A trivial model predicting all legitimate achieves 99.9% Accuracy with 0% Recall; use \(F_1\)-score to balance Precision and Recall`,
      String.raw`Accuracy ignores True Negatives; use Error Rate instead`,
      String.raw`Accuracy requires continuous labels; use MSE instead`
    ],
    answerIndex: 1,
    explanation: String.raw`Under severe class imbalance (9,990:10), predicting all negative yields 99.9% Accuracy while catching zero fraud. \(F_1\)-score (harmonic mean of Precision and Recall, ignoring TN) is preferred for imbalanced fraud detection.`
  },
  {
    id: "q-en-m1-05",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`On an ROC curve (Y-axis = TPR, X-axis = FPR), what do the upper-left corner \((0, 1)\) and the diagonal line \(\text{TPR} = \text{FPR}\) represent?`,
    choices: [
      String.raw`\((0, 1)\) = Random guessing; Diagonal = Ideal classifier`,
      String.raw`\((0, 1)\) = Predicts everything negative; Diagonal = Predicts everything positive`,
      String.raw`\((0, 1)\) = Ideal/perfect classifier (\(\text{AUC}=1.0\)); Diagonal = Random guessing baseline (\(\text{AUC}=0.5\))`,
      String.raw`\((0, 1)\) = Worst possible classifier (\(\text{AUC}=0.0\)); Diagonal = Optimal threshold`
    ],
    answerIndex: 2,
    explanation: String.raw`At \((FPR=0, TPR=1)\), the classifier achieves 100% Sensitivity and 0% False Positive Rate (perfect, \(\text{AUC}=1.0\)). The diagonal line represents random coin-flip guessing (\(\text{AUC}=0.5\)).`
  },
  {
    id: "q-en-m1-06",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "scenario",
    question: String.raw`Two models \(M_1\) and \(M_2\) have crossing ROC curves: \(M_1\) rises more steeply on the left (low FPR), while \(M_2\) reaches higher TPR on the right (high FPR). Which conclusion is correct?`,
    choices: [
      String.raw`\(M_1\) strictly dominates \(M_2\) across all possible operating thresholds`,
      String.raw`Neither model consistently dominates: \(M_1\) is better when a small FPR is required, whereas \(M_2\) is better at larger FPR`,
      String.raw`Both models must be discarded because valid ROC curves can never cross`,
      String.raw`\(M_2\) always has a lower AUC than random guessing`
    ],
    answerIndex: 1,
    explanation: String.raw`When ROC curves cross, neither model dominates everywhere. Choose \(M_1\) for strict low-FPR operating regimes and \(M_2\) if higher FPR is tolerable.`
  },
  {
    id: "q-en-m1-07",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`According to Occam's Razor in model selection, if two classifiers achieve very similar generalization error on unseen data, which model should you prefer?`,
    choices: [
      String.raw`The more complex model with more parameters and deeper branches`,
      String.raw`The simpler model, because complex models have a higher risk of accidentally fitting data noise`,
      String.raw`Whichever model has the lower training error, even if it has 10x more nodes`,
      String.raw`The model that takes longer to train on GPUs`
    ],
    answerIndex: 1,
    explanation: String.raw`Occam's Razor states that among models with similar generalization performance, prefer the simpler one to reduce overfitting risk.`
  },
  {
    id: "q-en-m1-08",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which resampling/evaluation method is considered the industry standard in Data Science & ML for preserving class proportions across folds, and how does Bootstrap differ from \(k\)-fold CV?`,
    choices: [
      String.raw`Leave-One-Out CV is the industry standard; Bootstrap never repeats any training sample`,
      String.raw`10-fold Stratified Cross-Validation is the industry standard; Bootstrap uses sampling WITH replacement`,
      String.raw`Single 50/50 Holdout is the industry standard; Bootstrap uses only unlabeled data`,
      String.raw`2-fold CV is the industry standard; Bootstrap partitions data into strictly disjoint equal folds`
    ],
    answerIndex: 1,
    explanation: String.raw`10-fold Stratified CV preserves the exact class ratio in every fold and is the DS/ML industry standard. Bootstrap differs by sampling <strong>with replacement</strong>.`
  },
  {
    id: "q-en-m1-09",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`Which evaluation metric is specifically recommended when a model outputs class probabilities (e.g., weather forecasting or Deep Learning) and you want to heavily penalize confident, incorrect predictions?`,
    choices: [
      String.raw`Accuracy`,
      String.raw`Specificity`,
      String.raw`Log Loss (Cross-Entropy Loss)`,
      String.raw`False Negative Rate`
    ],
    answerIndex: 2,
    explanation: String.raw`From Lecture 7 Business Alignment table: <strong>Log Loss</strong> evaluates probability certainty and heavily penalizes confident wrong predictions (commonly used in Deep Learning and probabilistic forecasting).`
  },
  {
    id: "q-en-m1-10",
    moduleId: "m1",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`In a 12-row dataset (6 Yes, 6 No), how many training rows are used per iteration in (i) 3-fold Stratified CV and (ii) Leave-One-Out CV (LOOCV), and how many Yes/No rows appear in each fold of 3-fold Stratified CV?`,
    choices: [
      String.raw`3-fold Stratified: 8 train rows/round (each 4-row fold has 2 Yes, 2 No); LOOCV: 11 train rows/round across 12 rounds`,
      String.raw`3-fold Stratified: 4 train rows/round (each fold has 4 Yes, 0 No); LOOCV: 6 train rows/round`,
      String.raw`3-fold Stratified: 9 train rows/round; LOOCV: 10 train rows/round across 10 rounds`,
      String.raw`3-fold Stratified: 8 train rows/round (class ratio ignored); LOOCV: 1 train row/round`
    ],
    answerIndex: 0,
    explanation: String.raw`3-fold CV splits 12 rows into 3 folds of 4 rows (train on 2 folds = 8 rows, test on 1 fold = 4 rows). Stratification keeps the 50/50 ratio (2 Yes, 2 No per fold). LOOCV sets \(k = n = 12\), training on \(n-1 = 11\) rows and testing on 1 row each round.`
  },

  /* ==================== m2: Intro to AI & Intelligent Agents (10 EN Qs) ==================== */
  {
    id: "q-en-m2-01",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which historical event in 1956 is recognized as the official birth of the term "Artificial Intelligence", and who coined it?`,
    choices: [
      String.raw`The Turing Paper by Alan Turing`,
      String.raw`The Dartmouth Summer Workshop led by John McCarthy and Claude Shannon`,
      String.raw`IBM Deep Blue defeating Garry Kasparov`,
      String.raw`The ImageNet competition won by AlexNet`
    ],
    answerIndex: 1,
    explanation: String.raw`The term "Artificial Intelligence" was officially coined at the <strong>1956 Dartmouth Summer Workshop</strong> (John McCarthy & Claude Shannon). Alan Turing's Turing Test paper was earlier in 1950.`
  },
  {
    id: "q-en-m2-02",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`In an AI Expert System, how does Backward Chaining differ from Forward Chaining inside the Inference Engine?`,
    choices: [
      String.raw`Forward Chaining starts from a goal/hypothesis and works backward; Backward Chaining starts from raw facts`,
      String.raw`Forward Chaining is data-driven (starts with known facts and applies rules toward a conclusion); Backward Chaining is goal-driven (starts with a hypothesis/goal and checks which facts support it)`,
      String.raw`Forward Chaining requires GPUs and deep learning; Backward Chaining is only for fuzzy logic`,
      String.raw`Both methods ignore the Knowledge Base and train weights via backpropagation`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Forward Chaining</strong> is data-driven (facts \(\to\) rules \(\to\) goal), while <strong>Backward Chaining</strong> is goal-driven (hypothesis \(\to\) check supporting rules/facts, typical in medical diagnosis expert systems).`
  },
  {
    id: "q-en-m2-03",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`All practical AI systems deployed in the real world today — including OCR, spam filters, self-driving cars, and modern LLM chatbots — belong to which capability category?`,
    choices: [
      String.raw`Artificial Narrow Intelligence (ANI / Weak AI)`,
      String.raw`Artificial General Intelligence (AGI / Strong AI)`,
      String.raw`Artificial Super Intelligence (ASI)`,
      String.raw`The Technological Singularity`
    ],
    answerIndex: 0,
    explanation: String.raw`Every AI system currently in practical use is <strong>ANI (Narrow/Weak AI)</strong>, designed for specific tasks. AGI (human-level cross-domain intelligence) does not yet exist.`
  },
  {
    id: "q-en-m2-04",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`In Russell & Norvig's 2x2 framework of AI definitions, which quadrant does this course emphasize, and what is the main point of John Searle's Chinese Room thought experiment?`,
    choices: [
      String.raw`Thinking Humanly; Chinese Room proves computers have genuine consciousness`,
      String.raw`Acting Rationally (designing rational agents that maximize expected utility); Chinese Room argues that manipulating symbols by rules does NOT equal true semantic understanding`,
      String.raw`Acting Humanly (Turing Test); Chinese Room proves Expert Systems are superior to humans`,
      String.raw`Thinking Rationally; Chinese Room proves GPUs are faster than CPUs`
    ],
    answerIndex: 1,
    explanation: String.raw`Russell & Norvig emphasize <strong>Acting Rationally</strong> (avoiding consciousness debates and enabling super-human rationality). Searle's <strong>Chinese Room (1980)</strong> argues that following syntactic rules to output fluent Chinese does not imply real understanding.`
  },
  {
    id: "q-en-m2-05",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`Consider an Automated Taxi driving in city traffic. Which set of environment properties accurately describes its task environment?`,
    choices: [
      String.raw`Fully observable, Single-agent, Deterministic, Static, Discrete`,
      String.raw`Partially observable, Multiagent, Stochastic, Dynamic, Continuous`,
      String.raw`Fully observable, Multiagent, Deterministic, Dynamic, Discrete`,
      String.raw`Partially observable, Single-agent, Deterministic, Static, Continuous`
    ],
    answerIndex: 1,
    explanation: String.raw`An Automated Taxi operates in a <strong>Partially observable</strong> (blind spots/sensors), <strong>Multiagent</strong> (other drivers/pedestrians), <strong>Stochastic</strong> (unpredictable traffic/weather), <strong>Dynamic</strong> (world changes while thinking), and <strong>Continuous</strong> (steering/speed/time) environment.`
  },
  {
    id: "q-en-m2-06",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "concept",
    question: String.raw`According to the 7 Environment-to-Agent Design Rules, if an environment is (1) Partially Observable and (2) has Unknown Physics, what two capabilities MUST the agent design include?`,
    choices: [
      String.raw`(1) Memory / internal state, and (2) Exploration`,
      String.raw`(1) Purely condition-action reflex rules with no memory, and (2) Static offline lookup table`,
      String.raw`(1) Discrete step counter only, and (2) Random action selection`,
      String.raw`(1) One-hot encoding, and (2) Min-Max normalization`
    ],
    answerIndex: 0,
    explanation: String.raw`From Lecture 8 p. 26: <strong>Partially observable \(\implies\) Memory (internal state)</strong> (Model-based agent); <strong>Unknown physics \(\implies\) Exploration</strong>.`
  },
  {
    id: "q-en-m2-07",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Why does a Simple Reflex Agent fail in general Pac-Man mazes, and which agent architecture explicitly chooses actions using a real-valued happiness score \(U(s)\) when goals conflict or outcomes are stochastic?`,
    choices: [
      String.raw`Simple Reflex Agents cannot read current percepts; Goal-based Agents use \(U(s)\)`,
      String.raw`Simple Reflex Agents ignore percept history (cannot track hidden power-pellet timers or navigate when no adjacent dot exists); Utility-based Agents maximize expected utility \(U(s)\)`,
      String.raw`Simple Reflex Agents use too much memory; Model-based Reflex Agents maximize \(U(s)\)`,
      String.raw`Simple Reflex Agents only work in continuous environments; Learning Agents cannot handle goals`
    ],
    answerIndex: 1,
    explanation: String.raw`Simple Reflex Agents act solely on the current percept (get stuck without adjacent dots and cannot track unseen power-pellet timers). <strong>Utility-based Agents</strong> use a utility function \(U(s)\) to maximize expected utility under conflicting goals or uncertainty.`
  },
  {
    id: "q-en-m2-08",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Using the printing-press analogy from the Microsoft/WTTC AI report, how do CPU, GPU, and TPU differ, and what is the role of TSMC in the semiconductor industry?`,
    choices: [
      String.raw`CPU = 1 letter at a time (sequential), GPU = 1 line at a time (parallel — NVIDIA), TPU = 1 whole page at a time (matrix — Google); TSMC is a Foundry (~55% global chip manufacturing)`,
      String.raw`CPU = matrix processing, GPU = sequential processing, TPU = text storage; TSMC is a Fabless software-only company`,
      String.raw`CPU and TPU are identical; GPU is made exclusively by TSMC as an IDM`,
      String.raw`TPU prints 1 letter at a time while CPU prints 1 whole page at a time`
    ],
    answerIndex: 0,
    explanation: String.raw`CPU = sequential (1 letter), GPU = parallel (1 line, NVIDIA is Fabless), TPU = matrix (1 page, Google is Fabless), and <strong>TSMC</strong> is a <strong>Foundry</strong> (~55% global share; together with Samsung ~70%).`
  },
  {
    id: "q-en-m2-09",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which cloud storage architecture stores raw unstructured data (photos, reviews, social posts), and which of the 4 Analytics levels provides the highest business value by answering "HOW should we act?"`,
    choices: [
      String.raw`Data Warehouse; Descriptive Analytics`,
      String.raw`Data Lake; Prescriptive Analytics`,
      String.raw`Data Warehouse; Diagnostic Analytics`,
      String.raw`Data Lake; Predictive Analytics`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Data Lake</strong> stores raw unstructured data (Data Warehouse = structured tables; Lakehouse = both). The 4 analytics tiers are Descriptive (What) \(\to\) Diagnostic (Why) \(\to\) Predictive (What will) \(\to\) <strong>Prescriptive (How to act — highest value)</strong>.`
  },
  {
    id: "q-en-m2-10",
    moduleId: "m2",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`Using the rule of thumb \(1\text{ token} \approx 0.75\text{ words}\), an LLM has a 4,000-token context window. If the user's input prompt is 1,500 words long, what is the maximum number of output tokens and approximate output words remaining?`,
    choices: [
      String.raw`2,500 output tokens (\(\approx 1,875\) words)`,
      String.raw`2,000 output tokens (\(\approx 1,500\) words)`,
      String.raw`1,500 output tokens (\(\approx 1,125\) words)`,
      String.raw`4,000 output tokens (\(\approx 3,000\) words)`
    ],
    answerIndex: 1,
    explanation: String.raw`Input tokens \(= 1{,}500 \div 0.75 = 2{,}000\) tokens. Remaining output tokens \(= 4{,}000 - 2{,}000 = 2{,}000\) tokens, which is \(2{,}000 \times 0.75 = 1{,}500\) words.`
  },

  /* ==================== m3: AI Search & Adversarial Search (10 EN Qs) ==================== */
  {
    id: "q-en-m3-01",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In AI graph search, what 4 pieces of information are stored inside a search <code>node</code>, and what is the primary purpose of maintaining an <code>Explored Set</code>?`,
    choices: [
      String.raw`state, parent, action, path cost \(g(n)\); the Explored Set prevents revisiting states and getting stuck in infinite loops on cyclic graphs`,
      String.raw`weight, bias, gradient, epoch; the Explored Set speeds up matrix multiplication`,
      String.raw`heuristic, utility, alpha, beta; the Explored Set stores only goal states`,
      String.raw`root, leaf, entropy, gini; the Explored Set removes outliers from training data`
    ],
    answerIndex: 0,
    explanation: String.raw`Every search <code>node</code> tracks <code>state</code>, <code>parent</code> (to reconstruct the path), <code>action</code>, and <code>path cost g(n)</code>. The <strong>Explored Set</strong> records visited states to prevent infinite cycles.`
  },
  {
    id: "q-en-m3-02",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which comparison between Depth-First Search (DFS) and Breadth-First Search (BFS) is completely accurate?`,
    choices: [
      String.raw`DFS uses a Queue (FIFO) and is guaranteed optimal; BFS uses a Stack (LIFO) and uses less memory`,
      String.raw`DFS uses a Stack (LIFO), is memory-efficient \(O(bm)\), and is NOT optimal; BFS uses a Queue (FIFO), is optimal for uniform step costs, but consumes high memory \(O(b^d)\)`,
      String.raw`Both DFS and BFS are Informed Search algorithms requiring a heuristic \(h(n)\)`,
      String.raw`DFS is guaranteed complete in infinite state spaces, whereas BFS fails in finite graphs`
    ],
    answerIndex: 1,
    explanation: String.raw`DFS uses a <strong>Stack (LIFO, <code>frontier[-1]</code>)</strong> with low memory \(O(bm)\) but is non-optimal and incomplete in infinite spaces. BFS uses a <strong>Queue (FIFO, <code>frontier[0]</code>)</strong>, is complete and optimal (equal step costs), but uses \(O(b^d)\) memory.`
  },
  {
    id: "q-en-m3-03",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`In a 2D grid maze where movement is restricted to Up, Down, Left, and Right (no diagonals), what is the Manhattan distance heuristic \(h(n)\) from current cell \((2, 7)\) to goal cell \((6, 2)\)?`,
    choices: [
      String.raw`\(h(n) = 5\)`,
      String.raw`\(h(n) = 9\)`,
      String.raw`\(h(n) = 11\)`,
      String.raw`\(h(n) = 20\)`
    ],
    answerIndex: 1,
    explanation: String.raw`Manhattan distance \(h(n) = |x_n - x_g| + |y_n - y_g| = |2 - 6| + |7 - 2| = 4 + 5 = 9\).`
  },
  {
    id: "q-en-m3-04",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`Suppose the frontier contains two nodes: Node \(A\) has actual cost so far \(g(A)=6\) and heuristic \(h(A)=2\); Node \(B\) has \(g(B)=3\) and \(h(B)=4\). Which node will Greedy Best-First Search expand first, and which will A* Search expand first?`,
    choices: [
      String.raw`Greedy expands \(A\) (\(h=2\)); A* expands \(B\) (\(f=3+4=7 < 8\))`,
      String.raw`Greedy expands \(B\) (\(h=4\)); A* expands \(A\) (\(f=8\))`,
      String.raw`Both Greedy and A* expand \(A\) first`,
      String.raw`Both Greedy and A* expand \(B\) first`
    ],
    answerIndex: 0,
    explanation: String.raw`Greedy Best-First minimizes \(h(n)\) only \(\implies\) picks \(A\) (\(2 < 4\)). A* minimizes \(f(n) = g(n) + h(n)\): \(f(A)=8\), \(f(B)=7\) \(\implies\) picks \(B\).`
  },
  {
    id: "q-en-m3-05",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`What two properties must the heuristic function \(h(n)\) satisfy to guarantee that A* Search finds an optimal solution?`,
    choices: [
      String.raw`(1) Admissible: \(h(n)\) never overestimates the true cost to the goal (\(0 \le h(n) \le h^*(n)\)), and (2) Consistent: \(h(n) \le h(n') + c\) for every successor \(n'\) with step cost \(c\)`,
      String.raw`(1) \(h(n)\) always overestimates the true cost, and (2) \(h(n) > g(n)\) for all nodes`,
      String.raw`(1) \(h(n)\) must be negative, and (2) frontier must be a LIFO stack`,
      String.raw`(1) \(h(n)\) must equal the exact number of nodes in the graph, and (2) no explored set is used`
    ],
    answerIndex: 0,
    explanation: String.raw`A* Search is optimal if \(h(n)\) is <strong>Admissible</strong> (never overestimates true cost) and <strong>Consistent/Monotonic</strong> (\(h(n) \le h(n') + c\)).`
  },
  {
    id: "q-en-m3-06",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`In the CS50AI 15-puzzle (4x4 sliding tile board), how many legal actions exist when the empty square is in a corner, and what is the total reachable state space size?`,
    choices: [
      String.raw`2 actions in a corner; state space size = \(16!/2\)`,
      String.raw`4 actions in a corner; state space size = \(15^2\)`,
      String.raw`3 actions in a corner; state space size = \(2^{16}\)`,
      String.raw`1 action in a corner; state space size = \(16!\)`
    ],
    answerIndex: 0,
    explanation: String.raw`From ` + "`INT182-Lecture9-Notes-AI-Search.pdf`" + ` pp. 2–3: In a 15-puzzle, there are 2 moves if the blank is in a corner (3 on a side, 4 in the middle), and the reachable state space has \(16!/2\) configurations.`
  },
  {
    id: "q-en-m3-07",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`In a Minimax game tree, the root is a MAX node with 3 MIN children. Child 1 has leaves \((4, 8, 5)\), Child 2 has leaves \((9, 3, 10)\), and Child 3 has leaves \((2, 7, 6)\). What is the final Minimax value at the root MAX node?`,
    choices: [
      String.raw`\(2\)`,
      String.raw`\(3\)`,
      String.raw`\(4\)`,
      String.raw`\(10\)`
    ],
    answerIndex: 2,
    explanation: String.raw`Each MIN child takes the minimum of its leaves: Child 1 \(= \min(4,8,5) = 4\), Child 2 \(= \min(9,3,10) = 3\), Child 3 \(= \min(2,7,6) = 2\). Root MAX takes \(\max(4, 3, 2) = 4\).`
  },
  {
    id: "q-en-m3-08",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "scenario",
    question: String.raw`In the same game tree above using Alpha-Beta Pruning (evaluating left-to-right), once Child 1 returns \(4\) to the root MAX node and Child 2 evaluates leaves \(9\) then \(3\), why can Alpha-Beta Pruning immediately skip Child 2's third leaf?`,
    choices: [
      String.raw`Because Child 2 is a MIN node whose value is now guaranteed to be \(\le 3\), which is already worse than the \(4\) that MAX has secured from Child 1, regardless of the third leaf`,
      String.raw`Because Alpha-Beta Pruning always skips every third leaf in any tree to save time, even if it changes the optimal answer`,
      String.raw`Because \(9 > 4\), so MAX immediately switches to Child 2 without checking remaining leaves`,
      String.raw`Because Alpha-Beta Pruning only works on single-agent mazes`
    ],
    answerIndex: 0,
    explanation: String.raw`After seeing \(3\) under MIN Child 2, Child 2's final value must be \(\le 3\). Since root MAX already has a guaranteed option of \(4\), MAX will never choose Child 2—pruning the remaining leaf saves work without altering the optimal result.`
  },
  {
    id: "q-en-m3-09",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Why is standard full Minimax infeasible for Chess (\(10^{29000}\) possible games), and how does Depth-Limited Minimax address this?`,
    choices: [
      String.raw`Standard Minimax cannot handle 2 players; Depth-Limited Minimax turns Chess into a single-agent problem`,
      String.raw`Searching all the way to terminal states is computationally impossible; Depth-Limited Minimax stops after a fixed number of moves and uses an Evaluation Function to estimate board utility`,
      String.raw`Standard Minimax uses too little memory; Depth-Limited Minimax expands the entire game tree twice`,
      String.raw`Depth-Limited Minimax ignores the opponent's moves completely`
    ],
    answerIndex: 1,
    explanation: String.raw`Chess has ~\(10^{29000}\) possible games (vs. 255,168 in Tic-Tac-Toe). <strong>Depth-Limited Minimax</strong> cuts off search at a preset depth and estimates non-terminal state value via an <strong>Evaluation Function</strong>.`
  },
  {
    id: "q-en-m3-10",
    moduleId: "m3",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Given a tree with root 0 having children 1, 2, 3 (where 1 has children 4, 5; 2 has child 6; 3 has child 7), what are the traversal orders of DFS (left-to-right) and BFS (level-by-level)?`,
    choices: [
      String.raw`DFS: 0, 1, 2, 3, 4, 5, 6, 7 | BFS: 0, 1, 4, 5, 2, 6, 3, 7`,
      String.raw`DFS: 0, 1, 4, 5, 2, 6, 3, 7 | BFS: 0, 1, 2, 3, 4, 5, 6, 7`,
      String.raw`DFS: 4, 5, 6, 7, 1, 2, 3, 0 | BFS: 0, 3, 2, 1, 7, 6, 5, 4`,
      String.raw`Both DFS and BFS visit 0, 1, 2, 3, 4, 5, 6, 7 in the exact same order`
    ],
    answerIndex: 1,
    explanation: String.raw`From Aj. Chakarida's handwritten tree in Lecture 9: DFS dives deep along each branch first (<code>0, 1, 4, 5, 2, 6, 3, 7</code>), while BFS expands layer-by-layer (<code>0, 1, 2, 3, 4, 5, 6, 7</code>).`
  },

  /* ==================== m4: Introduction to Machine Learning (10 EN Qs) ==================== */
  {
    id: "q-en-m4-01",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In Tom Mitchell's formal definition of Machine Learning, a computer program learns from Experience \(E\) with respect to Task \(T\) and Performance measure \(P\) if:`,
    choices: [
      String.raw`Its performance \(P\) on tasks in \(T\) improves with experience \(E\)`,
      String.raw`Every rule for task \(T\) is manually hard-coded by a programmer`,
      String.raw`The dataset size \(E\) shrinks to zero while \(P\) stays constant`,
      String.raw`It uses only Deep Neural Networks with more than 100 layers`
    ],
    answerIndex: 0,
    explanation: String.raw`Tom Mitchell's T-P-E definition: performance \(P\) at tasks \(T\) improves with experience \(E\) (complementing Arthur Samuel's 1959 definition).`
  },
  {
    id: "q-en-m4-02",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`According to Andrew Ng's "Why Now?" performance-vs-data curve, why have Large Neural Networks overtaken Traditional ML in recent years?`,
    choices: [
      String.raw`Traditional ML cannot run on structured tables`,
      String.raw`Traditional ML performance plateaus early as data grows, whereas Large Neural Networks (DNN/CNN + GPUs) continue scaling up in performance with massive amounts of data`,
      String.raw`Large Neural Networks require zero training data compared to Traditional ML`,
      String.raw`Traditional ML always achieves 0% accuracy on small datasets`
    ],
    answerIndex: 1,
    explanation: String.raw`As data volume grows, traditional ML plateaus quickly, while large neural networks keep improving when paired with massive datasets and GPU compute (e.g., 2012 AlexNet breakthrough).`
  },
  {
    id: "q-en-m4-03",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`Which of the following is a **Data Science** project (rather than a Machine Learning software system) according to Andrew Ng's department comparison?`,
    choices: [
      String.raw`Automated visual inspection camera detecting cracked ceramic mugs on a factory conveyor belt`,
      String.raw`Automated resume screening classifier outputting Yes/No`,
      String.raw`Running A/B testing and analyzing website funnel drop-offs to produce a slide deck of business recommendations`,
      String.raw`Real-time personalized product recommendation engine embedded in an e-commerce app`
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Data Science</strong> outputs human insights & business recommendations (e.g., A/B testing, sales funnel analysis, typically in-house). <strong>Machine Learning</strong> builds automated running software systems.`
  },
  {
    id: "q-en-m4-04",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`When brainstorming and selecting an AI project, Andrew Ng recommends looking at the intersection of which two due-diligence areas, and focusing on automating what?`,
    choices: [
      String.raw`Technical Diligence (what AI can do) \(\cap\) Business Diligence (what creates business value); focus on optimizing specific TASKS rather than automating entire JOBS`,
      String.raw`Hardware Cost \(\cap\) Social Media Hype; focus on replacing entire departments immediately`,
      String.raw`Deep Learning Only \(\cap\) Zero Data Collection; focus only on 100% accuracy guarantees`,
      String.raw`Outsourcing \(\cap\) Unlabeled Data; avoid involving domain experts`
    ],
    answerIndex: 0,
    explanation: String.raw`Good AI projects sit at the intersection of <strong>Technical Diligence</strong> (AI experts) and <strong>Business Diligence</strong> (Domain experts), targeting individual <strong>tasks</strong> rather than whole jobs.`
  },
  {
    id: "q-en-m4-05",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`Which task best fits Andrew Ng's "1-Second Rule" for tasks that Supervised ML can readily automate?`,
    choices: [
      String.raw`Writing a novel 3-paragraph empathetic legal response from only 100 past emails`,
      String.raw`Diagnosing a rare disease by reading 10 pages of a medical textbook`,
      String.raw`Routing an incoming customer email into {Refund, Support, Shipping} or spotting a scratched phone in a photo`,
      String.raw`Predicting next decade's global economic crisis from 5 data points`
    ],
    answerIndex: 2,
    explanation: String.raw`Supervised ML excels at simple perceptual/categorization concepts a human can decide in <strong>less than 1 second</strong> when abundant labeled examples exist.`
  },
  {
    id: "q-en-m4-06",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Why is expecting 100% accuracy from an ML system considered a major pitfall in real-world AI projects?`,
    choices: [
      String.raw`Because ML models can never exceed 50% accuracy on any task`,
      String.raw`Due to fundamental limitations of ML, insufficient data, mislabeled examples, and genuinely ambiguous labels`,
      String.raw`Because test sets are always deleted before evaluation`,
      String.raw`Because Python cannot represent the number 1.00`
    ],
    answerIndex: 1,
    explanation: String.raw`From Andrew Ng Supplement 2 p. 29: 100% accuracy is unrealistic due to (1) Limitations of ML, (2) Insufficient data, (3) Mislabeled data, and (4) Ambiguous labels.`
  },
  {
    id: "q-en-m4-07",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`A feature has values ranging from \(x_{\min} = 20\) to \(x_{\max} = 70\), mean \(\mu = 45\), and standard deviation \(\sigma = 10\). For a sample with \(x = 55\), what are its Min-Max normalized value and Z-score standardized value?`,
    choices: [
      String.raw`Min-Max = \(0.70\), Z-score = \(+1.0\)`,
      String.raw`Min-Max = \(0.55\), Z-score = \(+0.5\)`,
      String.raw`Min-Max = \(0.30\), Z-score = \(-1.0\)`,
      String.raw`Min-Max = \(0.70\), Z-score = \(+2.0\)`
    ],
    answerIndex: 0,
    explanation: String.raw`Min-Max: \(\frac{55-20}{70-20} = \frac{35}{50} = 0.70\). Z-score: \(\frac{55-45}{10} = +1.0\).`
  },
  {
    id: "q-en-m4-08",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "concept",
    question: String.raw`What does the "Curse of Dimensionality" cause in distance-based algorithms like k-NN, and what property of real natural images helps mitigate it?`,
    choices: [
      String.raw`In high dimensions \(d\), covering \([0,1]^d\) requires \(O((1/\epsilon)^d)\) points and most points become nearly equidistant; natural images lie near a low-dimensional manifold with much smaller Intrinsic Dimension`,
      String.raw`In high dimensions \(d\), all distances shrink to zero; adding random noise columns fixes it`,
      String.raw`Curse of Dimensionality only happens when \(d = 2\); increasing \(d\) to 1 million eliminates it`,
      String.raw`In high dimensions, k-NN training time becomes \(O(N^3)\) while test time becomes \(O(1)\)`
    ],
    answerIndex: 0,
    explanation: String.raw`In high \(d\), required points grow exponentially \(O((1/\epsilon)^d)\) and distances concentrate. Real data like images have a low <strong>Intrinsic Dimension</strong>, preserving useful local neighborhoods.`
  },
  {
    id: "q-en-m4-09",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which statement accurately distinguishes Supervised, Unsupervised, and Reinforcement Learning?`,
    choices: [
      String.raw`Supervised learns \(A \to B\) from labeled data; Unsupervised discovers structure (e.g., K-means, LDA topic modeling) from unlabeled data; Reinforcement Learning learns actions via environment rewards and penalties`,
      String.raw`Unsupervised requires ground-truth class labels; Supervised uses only rewards and punishments`,
      String.raw`Reinforcement Learning is strictly for linear regression on CSV tables`,
      String.raw`Topic modeling (LDA) on 1.8M news articles is an example of Supervised binary classification`
    ],
    answerIndex: 0,
    explanation: String.raw`Supervised = labeled \((x,y)\) pairs; Unsupervised = unlabeled structure discovery (e.g., LDA topics, clustering); RL = trial-and-error agent maximizing cumulative reward.`
  },
  {
    id: "q-en-m4-10",
    moduleId: "m4",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Why is computing the mean/min/max across the ENTIRE dataset (including the Test set) before splitting into Train and Test considered a serious mistake?`,
    choices: [
      String.raw`It causes Data Leakage because information from the held-out Test set leaks into the training preprocessing step`,
      String.raw`It turns a classification problem into an unsupervised clustering problem`,
      String.raw`It increases the training dataset size by 50%`,
      String.raw`It makes Min-Max values exceed 100`
    ],
    answerIndex: 0,
    explanation: String.raw`Fitting scalers (min/max/mean/std) on the Test set causes <strong>Data Leakage</strong>, yielding overly optimistic test evaluation. Always fit scalers on Training data only, then apply them to Val/Test.`
  },

  /* ==================== m5: Neural Networks & Deep Learning (10 EN Qs) ==================== */
  {
    id: "q-en-m5-01",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In Frank Rosenblatt's biological-to-Perceptron mapping, which pairs match correctly?`,
    choices: [
      String.raw`Dendrite \(\leftrightarrow\) Input (\(x_i\)), Synapse \(\leftrightarrow\) Weight (\(w_i\)), Soma \(\leftrightarrow\) Net Summation (\(\Sigma\)), Firing Threshold \(\leftrightarrow\) Activation (\(f\)), Axon \(\leftrightarrow\) Output (\(y\))`,
      String.raw`Dendrite \(\leftrightarrow\) Output (\(y\)), Synapse \(\leftrightarrow\) Bias (\(b\)), Soma \(\leftrightarrow\) Input (\(x_i\)), Axon \(\leftrightarrow\) Weight (\(w_i\))`,
      String.raw`Dendrite \(\leftrightarrow\) Activation (\(f\)), Synapse \(\leftrightarrow\) Output (\(y\)), Soma \(\leftrightarrow\) Weight (\(w_i\)), Axon \(\leftrightarrow\) Bias (\(b\))`,
      String.raw`Dendrite \(\leftrightarrow\) Weight (\(w_i\)), Synapse \(\leftrightarrow\) Net Summation (\(\Sigma\)), Soma \(\leftrightarrow\) Output (\(y\)), Axon \(\leftrightarrow\) Input (\(x_i\))`
    ],
    answerIndex: 0,
    explanation: String.raw`Dendrite = Input \(x_i\), Synapse = Weight \(w_i\), Soma (cell body) = Net Summation \(\Sigma\), Firing Threshold = Activation \(f\), Axon = Output \(y\), and Inter-neural connections = Bias \(b\).`
  },
  {
    id: "q-en-m5-02",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`A single neuron receives inputs \(x = [2, 1]\) with weights \(w = [1, -2]\) and bias \(b = -1\). What is the output after applying the ReLU activation function \(\text{ReLU}(z) = \max(0, z)\)?`,
    choices: [
      String.raw`\(-1\)`,
      String.raw`\(0\)`,
      String.raw`\(1\)`,
      String.raw`\(3\)`
    ],
    answerIndex: 1,
    explanation: String.raw`\(z = (2)(1) + (1)(-2) + (-1) = 2 - 2 - 1 = -1\). Applying ReLU: \(\max(0, -1) = 0\).`
  },
  {
    id: "q-en-m5-03",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`What happens mathematically if you stack 5 hidden layers in a Multi-Layer Perceptron (MLP), but use a purely Linear activation function \(\phi(z) = z\) in every layer?`,
    choices: [
      String.raw`The network can easily solve XOR and complex spiral boundaries`,
      String.raw`All stacked linear transformations collapse into a single equivalent linear layer \(Y = W_{\text{eff}}x + b\), so the network remains strictly linear`,
      String.raw`The outputs automatically sum to 1.0 like Softmax`,
      String.raw`Backpropagation becomes unnecessary because weights freeze at 0`
    ],
    answerIndex: 1,
    explanation: String.raw`Without non-linear activations (e.g., ReLU, Tanh, Sigmoid), stacking linear matrices \(W_1 W_2 \dots W_5 x + b\) reduces to one single linear transformation \(W_{\text{eff}} x + b\) and cannot separate non-linear data like XOR.`
  },
  {
    id: "q-en-m5-04",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which output-layer activation function is the standard choice for (i) Binary Classification, (ii) Multi-class Classification, and (iii) Regression, respectively?`,
    choices: [
      String.raw`(i) Sigmoid, (ii) Softmax, (iii) Linear`,
      String.raw`(i) ReLU, (ii) Tanh, (iii) Softmax`,
      String.raw`(i) Softmax, (ii) Linear, (iii) Sigmoid`,
      String.raw`(i) Step, (ii) ReLU, (iii) Tanh`
    ],
    answerIndex: 0,
    explanation: String.raw`From Lecture 11 p. 53: Binary classification \(\to\) <strong>Sigmoid</strong> \((0,1)\); Multi-class \(\to\) <strong>Softmax</strong> (probabilities summing to 1); Regression \(\to\) <strong>Linear</strong> \((-\infty, \infty)\).`
  },
  {
    id: "q-en-m5-05",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`For 4 samples with actual values \(y = [64, 77, 67, 71]\) and network predictions \(\hat{y} = [67, 60, 60, 70]\), what are the Sum of Squared Errors (SSE) and Mean Squared Error (MSE)?`,
    choices: [
      String.raw`SSE = 348, MSE = 87`,
      String.raw`SSE = 22, MSE = 5.5`,
      String.raw`SSE = 28, MSE = 7`,
      String.raw`SSE = 400, MSE = 100`
    ],
    answerIndex: 0,
    explanation: String.raw`Errors: \([-3, 17, 7, 1]\). Squared errors: \(9 + 289 + 49 + 1 = 348\) (SSE). \(\text{MSE} = 348 / 4 = 87\).`
  },
  {
    id: "q-en-m5-06",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`Given a training dataset of \(N = 55{,}000\) images and a Batch Size of \(B = 100\), how many iterations (forward + backward weight updates) occur in **1 Epoch**?`,
    choices: [
      String.raw`100 iterations`,
      String.raw`550 iterations`,
      String.raw`1,100 iterations`,
      String.raw`55,000 iterations`
    ],
    answerIndex: 1,
    explanation: String.raw`\(\text{Iterations per Epoch} = \frac{N}{B} = \frac{55{,}000}{100} = 550\). One iteration counts 1 forward pass + 1 backward pass together as a single batch update.`
  },
  {
    id: "q-en-m5-07",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`Using Gradient Descent \(\theta_{\text{new}} = \theta_{\text{old}} - \alpha \frac{\partial \mathcal{R}}{\partial \theta}\), if current weight \(w = 0.5\), learning rate \(\alpha = 0.1\), and gradient \(\frac{\partial \mathcal{R}}{\partial w} = 2.0\), what is \(w_{\text{new}}\)?`,
    choices: [
      String.raw`\(0.7\)`,
      String.raw`\(0.3\)`,
      String.raw`\(0.1\)`,
      String.raw`\(-1.5\)`
    ],
    answerIndex: 1,
    explanation: String.raw`\(w_{\text{new}} = 0.5 - (0.1)(2.0) = 0.5 - 0.2 = 0.3\). Gradient Descent moves in the opposite direction of the positive gradient.`
  },
  {
    id: "q-en-m5-08",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which two architectural properties allow Convolutional Neural Networks (CNNs) to dramatically reduce parameter counts on images compared to fully connected DNNs?`,
    choices: [
      String.raw`Recurrent feedback loops and Backpropagation Through Time (BPTT)`,
      String.raw`Local Receptive Fields (sparse local connectivity) and Weight Sharing (sliding the same filter across the entire image)`,
      String.raw`Removing all hidden layers and using a single linear threshold`,
      String.raw`Replacing all pixels with text tokens`
    ],
    answerIndex: 1,
    explanation: String.raw`CNNs use <strong>Local Receptive Fields</strong> (connecting each unit only to a small spatial patch) and <strong>Weight Sharing</strong> (reusing the same kernel weights across positions), plus MaxPool downsampling.`
  },
  {
    id: "q-en-m5-09",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which Deep Learning architecture eliminates both recurrence (RNN) and convolution (CNN), relying instead on **Attention mechanisms** and Positional Encoding for parallel sequence processing?`,
    choices: [
      String.raw`Simple Perceptron`,
      String.raw`Generative Adversarial Network (GAN)`,
      String.raw`Transformer (e.g., BERT, GPT, T5, ViT)`,
      String.raw`Denoising Autoencoder`
    ],
    answerIndex: 2,
    explanation: String.raw`Introduced in <em>"Attention Is All You Need"</em> (Vaswani et al., 2017), <strong>Transformers</strong> use Attention + Positional Encoding to process all tokens in parallel and capture long-range dependencies.`
  },
  {
    id: "q-en-m5-10",
    moduleId: "m5",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "scenario",
    question: String.raw`While monitoring training curves across epochs, you observe that Training Loss steadily drops near 0 while Validation Loss rises sharply (\(\text{val\_loss} \gg \text{train\_loss}\)). What does this indicate, and how does L1 Regularization differ from L2 Regularization in fixing it?`,
    choices: [
      String.raw`Underfitting; L1 increases weights while L2 doubles the number of hidden layers`,
      String.raw`Overfitting; L1 (Lasso) drives unhelpful weights to exact 0 (sparsity/feature selection), whereas L2 (Ridge) shrinks weights smoothly toward zero`,
      String.raw`Good fit; no regularization is needed`,
      String.raw`Data leakage; always remove the validation set`
    ],
    answerIndex: 1,
    explanation: String.raw`A large diverging gap (\(\text{val\_loss} \gg \text{train\_loss}\)) signals <strong>Overfitting</strong>. <strong>L1</strong> enforces sparsity (exact zeros), while <strong>L2</strong> smoothly shrinks large weights for smoother decision boundaries.`
  },

  /* ==================== m6: AI Trends, GenAI & AI Ethics (10 EN Qs) ==================== */
  {
    id: "q-en-m6-01",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which term describes autonomous AI collaborators capable of multi-step planning, adaptive reasoning, and multi-agent coordination (highlighted as the #1 AI Trend of 2026 in Lecture 12)?`,
    choices: [
      String.raw`Agentic AI`,
      String.raw`Traditional Expert Systems`,
      String.raw`Linear Regression`,
      String.raw`Optical Character Recognition (OCR)`
    ],
    answerIndex: 0,
    explanation: String.raw`From Lecture 12 pp. 9 & 11: <strong>Agentic AI</strong> (autonomous collaborators with adaptive intelligence) is circled as Trend #1 of Top 10 AI Trends in 2026.`
  },
  {
    id: "q-en-m6-02",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which of the following is NOT one of the 4 common causes of Generative AI Hallucinations listed in Lecture 9/12?`,
    choices: [
      String.raw`The model is not trained on enough data`,
      String.raw`The model is trained on noisy or dirty data`,
      String.raw`The model is not given enough context or constraints in the prompt`,
      String.raw`The model uses a GPU instead of a CPU during inference`
    ],
    answerIndex: 3,
    explanation: String.raw`The 4 causes of GenAI hallucinations are: (1) insufficient training data, (2) noisy/dirty training data, (3) insufficient prompt context, and (4) insufficient prompt constraints.`
  },
  {
    id: "q-en-m6-03",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`According to Andrew Ng's GenAI guidelines, which use case is a **poor fit** for a standalone LLM and should instead be handled by classical Supervised Machine Learning?`,
    choices: [
      String.raw`Proofreading and adjusting the tone of a business email`,
      String.raw`Summarizing customer call transcripts into key bullet points`,
      String.raw`Predicting numerical house prices or customer churn from a large structured tabular CSV file`,
      String.raw`Translating formal English text into conversational Thai`
    ],
    answerIndex: 2,
    explanation: String.raw`One of the 5 key limitations of LLMs is that they are <strong>weak on structured/tabular CSV data</strong> (use classical Supervised ML \(A \to B\) instead) and strong on unstructured text/media.`
  },
  {
    id: "q-en-m6-04",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`How does **AI Ethics** differ from **AI Governance** ("Ethics defines the principles. Governance operationalizes them.")?`,
    choices: [
      String.raw`AI Ethics asks "What should we do?" (principles & values \(\to\) Direction); AI Governance asks "How do we make sure it happens?" (policies, controls, audits \(\to\) Repeatability)`,
      String.raw`AI Ethics is strictly about GPU pricing; AI Governance is about prompt engineering`,
      String.raw`AI Governance ignores accountability; AI Ethics replaces all laws`,
      String.raw`They are completely unrelated to fairness or transparency`
    ],
    answerIndex: 0,
    explanation: String.raw`From Lecture 12 p. 14: Ethics establishes principles/direction; Governance operationalizes them via policies, tests, approvals, and monitoring for repeatability.`
  },
  {
    id: "q-en-m6-05",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`In the AI Incident Database sector breakdown (Lecture 12 p. 16), which industry sector accounts for the largest share of reported AI harms (33.9%)?`,
    choices: [
      String.raw`Human health and social work activities (5.2%)`,
      String.raw`Information and communication (33.9%)`,
      String.raw`Wholesale and retail trade (8.0%)`,
      String.raw`Public administration (7.5%)`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Information and communication (33.9%)</strong> is #1 by far, followed by Transportation and storage (12.1%), Arts/entertainment (10.9%), and Law enforcement (10.9%).`
  },
  {
    id: "q-en-m6-06",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`A human operator blindly accepts an automated AI system's decision even when clear contradictory evidence is visible on screen. Which of the 8 AI Bias types does this illustrate?`,
    choices: [
      String.raw`Sampling Bias`,
      String.raw`Reporting Bias`,
      String.raw`Automation Bias`,
      String.raw`Measurement Bias`
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Automation Bias</strong> is the human tendency to over-rely on and uncritically follow automated AI recommendations despite conflicting evidence.`
  },
  {
    id: "q-en-m6-07",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In Prof. Virginia Dignum's Responsible AI framework, what are the 3 defining properties of an AI Socio-Technical System?`,
    choices: [
      String.raw`Volume, Velocity, Variety`,
      String.raw`Adaptability, Interaction, Autonomy`,
      String.raw`Precision, Recall, Specificity`,
      String.raw`Input, Hidden, Output`
    ],
    answerIndex: 1,
    explanation: String.raw`From Lecture 12 p. 24: Socio-technical AI systems are defined by <strong>Adaptability</strong>, <strong>Interaction</strong>, and <strong>Autonomy</strong>.`
  },
  {
    id: "q-en-m6-08",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`In Dignum's framework, what does the acronym **ART** in Ethics *IN* Design stand for, and what are the 3 axes of acceptable AI decisions?`,
    choices: [
      String.raw`ART = Accountability, Responsibility, Transparency; 3 Axes = Morally acceptable, Socially accepted, Legally allowed`,
      String.raw`ART = Accuracy, Recall, Training; 3 Axes = Fast, Cheap, Scalable`,
      String.raw`ART = Algorithm, Robotics, Tensor; 3 Axes = Supervised, Unsupervised, RL`,
      String.raw`ART = Alignment, Regularization, Tokenization; 3 Axes = ANI, AGI, ASI`
    ],
    answerIndex: 0,
    explanation: String.raw`From Lecture 12 pp. 41 & 43: AI decisions must satisfy <strong>Morally acceptable</strong>, <strong>Socially accepted</strong>, and <strong>Legally allowed</strong>; Responsible design requires <strong>ART: Accountability, Responsibility, Transparency</strong>.`
  },
  {
    id: "q-en-m6-09",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "hard",
    type: "concept",
    question: String.raw`How does the **Glass Box Approach** (Ethics *BY* Design) make Responsible AI verifiable?`,
    choices: [
      String.raw`It hides all system weights and prohibits post-deployment auditing`,
      String.raw`It combines an Interpretation Stage ("Doing the right thing": mapping Values \(\leftrightarrow\) Norms \(\leftrightarrow\) Requirements) with an Observation Stage ("Doing it right": monitoring runtime Input \(\to\) System \(\to\) Output against those principles)`,
      String.raw`It replaces human responsibility with machine legal personhood`,
      String.raw`It removes all transparency to maximize accuracy from 80% to 95%`
    ],
    answerIndex: 1,
    explanation: String.raw`From Lecture 12 pp. 52–53: The <strong>Glass Box Approach</strong> pairs explicit value interpretation (Values \(\leftrightarrow\) Norms \(\leftrightarrow\) Functionalities/Requirements) with continuous runtime observation/verification.`
  },
  {
    id: "q-en-m6-10",
    moduleId: "m6",
    instructor: "chakarida",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`What is the primary tenet of the **ACM Code of Ethics**, and what does the famous adversarial example of adding small stickers to a **STOP sign** (making AI read it as "Speed Limit 45") demonstrate?`,
    choices: [
      String.raw`"The public good is the primary consideration"; the STOP sign example proves AI relies on statistical patterns rather than true human common-sense understanding`,
      String.raw`"Corporate profit is primary"; the STOP sign example proves AI has achieved AGI`,
      String.raw`"Machines bear all legal liability"; the STOP sign example shows Endorsement equals Compliance`,
      String.raw`"Privacy is optional"; the STOP sign example proves CNNs never make mistakes`
    ],
    answerIndex: 0,
    explanation: String.raw`ACM Code's primary principle is <strong>"The public good is the primary consideration"</strong>, and adversarial examples (Panda \(\to\) Gibbon, STOP \(\to\) Speed Limit 45) show why <strong>"AI IS NOT INTELLIGENCE!"</strong> and humans remain responsible.`
  },

  /* ==================== m7: Aj. Pornchai — Classification, DT & Clustering (6 EN Qs) ==================== */
  {
    id: "q-en-m7-01",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`Which group consists strictly of **Parametric** classification models according to Aj. Pornchai's slides?`,
    choices: [
      String.raw`K-Nearest Neighbors (KNN) and Decision Trees`,
      String.raw`Naïve Bayes (NB), Logistic Regression (LR), and Support Vector Machine (SVM)`,
      String.raw`K-Means and Fuzzy C-Means`,
      String.raw`Random Forest and KNN`
    ],
    answerIndex: 1,
    explanation: String.raw`Parametric models assume a functional relationship: <strong>Naïve Bayes, Logistic Regression, SVM</strong>. Non-parametric models: <strong>KNN, Decision Trees</strong>.`
  },
  {
    id: "q-en-m7-02",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`To solve a 4-class classification problem (` + "`red, green, blue, yellow`" + `) using binary classifiers, how many binary models are trained under **One-vs-Rest (OvR)** vs. **One-vs-One (OvO)**?`,
    choices: [
      String.raw`OvR = 4 models, OvO = 6 models`,
      String.raw`OvR = 6 models, OvO = 4 models`,
      String.raw`OvR = 4 models, OvO = 12 models`,
      String.raw`OvR = 3 models, OvO = 8 models`
    ],
    answerIndex: 0,
    explanation: String.raw`OvR builds \(N = 4\) models (highest probability wins). OvO builds \(\binom{4}{2} = \frac{4 \times 3}{2} = 6\) pairwise models (majority vote wins).`
  },
  {
    id: "q-en-m7-03",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`A Decision Tree node has 10 houses (5 High, 5 Low). After splitting into Branch A (4 High, 1 Low) and Branch B (1 High, 4 Low), what is the **Weighted Gini Impurity** of this split?`,
    choices: [
      String.raw`\(0.50\)`,
      String.raw`\(0.32\)`,
      String.raw`\(0.68\)`,
      String.raw`\(0.16\)`
    ],
    answerIndex: 1,
    explanation: String.raw`\(\text{Gini}_A = 1 - (0.8^2 + 0.2^2) = 0.32\); \(\text{Gini}_B = 1 - (0.2^2 + 0.8^2) = 0.32\). Weighted Gini \(= 0.5(0.32) + 0.5(0.32) = 0.32\) (down from root 0.50).`
  },
  {
    id: "q-en-m7-04",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`In the ID3 Decision Tree algorithm, how do Entropy \(H(S)\) and Information Gain guide node splitting, and what is the binary range of Entropy vs. Gini Impurity?`,
    choices: [
      String.raw`ID3 selects the feature with the HIGHEST Information Gain; binary Entropy ranges in \([0, 1]\) while binary Gini ranges in \([0, 0.5]\)`,
      String.raw`ID3 selects the feature with the LOWEST Information Gain; binary Entropy ranges in \([0, 0.5]\)`,
      String.raw`ID3 selects the feature with the HIGHEST Weighted Gini; both range in \([-1, 1]\)`,
      String.raw`Entropy = 1 means perfectly pure and Entropy = 0 means a 50/50 split`
    ],
    answerIndex: 0,
    explanation: String.raw`In binary classification, Gini \(\in [0, 0.5]\) (choose lowest weighted Gini) while Entropy \(\in [0, 1]\) (<code>0</code> = pure, <code>1</code> = 50/50 max mess; ID3 chooses <strong>highest Information Gain</strong>).`
  },
  {
    id: "q-en-m7-05",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Why should standard K-Means NOT be applied directly to unscaled mixed numerical + categorical data, and which clustering algorithms handle categorical, mixed, and soft-membership clustering?`,
    choices: [
      String.raw`Large-scale numeric features dominate Euclidean WCSS and categorical distances are misleading; use K-Modes (categorical), K-Prototypes (mixed), and Fuzzy C-Means (soft clustering)`,
      String.raw`K-Means is a supervised algorithm that requires class labels; use Logistic Regression for clustering`,
      String.raw`K-Means always produces equal-sized clusters; use Naïve Bayes for mixed data`,
      String.raw`One-hot encoding makes K-Means deterministic and immune to feature scaling`
    ],
    answerIndex: 0,
    explanation: String.raw`K-Means minimizes Euclidean WCSS on scaled numeric data (Hard, non-deterministic, unequal cluster sizes allowed). Alternatives: <strong>K-Modes</strong> (categorical), <strong>K-Prototypes</strong> (mixed), <strong>Fuzzy C-Means</strong> (soft membership in \([0,1]\)).`
  },
  {
    id: "q-en-m7-06",
    moduleId: "m7",
    instructor: "pornchai",
    lang: "en",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`In a 3-class Iris confusion matrix (Setosa: 16/16 correct; Versicolor: 17/18 correct; Virginica: 11/11 correct; total \(N=45\)), what are the **Micro Accuracy** and **Macro Accuracy**?`,
    choices: [
      String.raw`Micro Accuracy = \(44/45 \approx 0.9778\); Macro Accuracy = \((1 + 17/18 + 1)/3 \approx 0.9815\)`,
      String.raw`Micro Accuracy = \(0.9815\); Macro Accuracy = \(0.9778\)`,
      String.raw`Both Micro and Macro Accuracy equal \(0.9444\)`,
      String.raw`Micro Accuracy = \(1.0000\); Macro Accuracy = \(0.9000\)`
    ],
    answerIndex: 0,
    explanation: String.raw`Micro Accuracy sums all diagonal correct counts over total \(N\): \(44/45 = 0.9778\). Macro Accuracy averages per-class accuracies equally: \((1 + 0.9444 + 1)/3 = 0.9815\).`
  },

  /* ==================== m8: Aj. Pornchai — Data Visualization (6 EN Qs) ==================== */
  {
    id: "q-en-m8-01",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`Which ranking orders human visual perception cues from **MOST accurate to LEAST accurate** according to Aj. Pornchai's Data Visualization slides?`,
    choices: [
      String.raw`Position > Length > Angle > Direction > Area (2D) > Volume (3D) > Color Saturation > Color Hue`,
      String.raw`Color Hue > Color Saturation > Area > Angle > Length > Position`,
      String.raw`Volume > Area > Angle > Length > Position > Color Hue`,
      String.raw`Angle > Position > Area > Length > Direction > Color Saturation`
    ],
    answerIndex: 0,
    explanation: String.raw`From ` + "`Data Viz. Fundamentals.pdf`" + ` pp. 27–28: <strong>Position > Length > Angle > Direction > Area (2D) > Volume (3D) > Color Saturation > Color Hue</strong>.`
  },
  {
    id: "q-en-m8-02",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`In Andy Kirk's (2019) 3-stage visualization framework, what is the correct progression from Visualizer Control to Viewer Control?`,
    choices: [
      String.raw`Perceiving ("What do I see?") \(\to\) Interpreting ("What does it mean?") \(\to\) Comprehending ("What does it mean to me?")`,
      String.raw`Comprehending \(\to\) Perceiving \(\to\) Interpreting`,
      String.raw`Collecting \(\to\) Plotting \(\to\) Printing`,
      String.raw`Filtering \(\to\) Ranking \(\to\) Exporting`
    ],
    answerIndex: 0,
    explanation: String.raw`Andy Kirk's 3 stages: <strong>1. Perceiving</strong> (Visualizer control) \(\to\) <strong>2. Interpreting</strong> \(\to\) <strong>3. Comprehending</strong> (Viewer control).`
  },
  {
    id: "q-en-m8-03",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "easy",
    type: "concept",
    question: String.raw`What primary visual cue distinguishes a **Pie Chart** from a **Donut Chart**, and what is the mandatory baseline rule for a standard **Bar Chart**?`,
    choices: [
      String.raw`Pie uses Angle (center degrees, must sum to 100%); Donut uses Arc Length; Bar Chart y-axis MUST start at 0`,
      String.raw`Pie uses Color Hue; Donut uses 3D Volume; Bar Chart should always truncate the y-axis`,
      String.raw`Pie uses Position; Donut uses Area; Bar Chart never starts at 0`,
      String.raw`Both Pie and Donut use Length and can sum to 150%`
    ],
    answerIndex: 0,
    explanation: String.raw`Pie charts encode values via <strong>Angle</strong> (slices must sum to 100%); Donut charts cut out the center so viewers read <strong>Arc Length</strong>; Bar charts must start at <strong>0</strong> to avoid visual distortion.`
  },
  {
    id: "q-en-m8-04",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`On a standard Normal Distribution mapped to a Boxplot (\(Q_1 - 1.5\,\text{IQR}\) to \(Q_3 + 1.5\,\text{IQR}\)), what percentage of data falls outside the whiskers as **outliers**, and how many outliers are expected in \(N = 100{,}000\) normal observations?`,
    choices: [
      String.raw`0.7% total (0.35% per tail) \(\implies\) approximately 700 outliers`,
      String.raw`0.0% \(\implies\) 0 outliers`,
      String.raw`5.0% \(\implies\) 5,000 outliers`,
      String.raw`24.65% \(\implies\) 24,650 outliers`
    ],
    answerIndex: 0,
    explanation: String.raw`On a Normal distribution, the IQR box holds 50%, each whisker holds 24.65%, and <strong>0.7%</strong> (0.35% each tail) are always flagged as outliers (\(100{,}000 \times 0.007 = 700\)), motivating Boxenplots for huge datasets.`
  },
  {
    id: "q-en-m8-05",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`Which chart type is best suited for (1) showing the magnitude of budget flow across departments via connecting arrow widths, and (2) displaying thousands of hierarchical S&P 500 stocks by market-cap area and % change color?`,
    choices: [
      String.raw`(1) Sankey Diagram, (2) Treemap`,
      String.raw`(1) Choropleth Map, (2) Rug Plot`,
      String.raw`(1) Pareto Chart, (2) Stem-and-Leaf Plot`,
      String.raw`(1) Candlestick Chart, (2) Radar Chart`
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Sankey Diagrams</strong> encode flow magnitude via arrow/band width; <strong>Treemaps</strong> pack hierarchical rectangles using area (market cap) and color (% change).`
  },
  {
    id: "q-en-m8-06",
    moduleId: "m8",
    instructor: "pornchai",
    lang: "en",
    difficulty: "medium",
    type: "concept",
    question: String.raw`How does a **Violin Plot** improve upon a standard Boxplot, and how do **2D Histograms / Hexbin Plots** solve over-plotting in large scatter plots?`,
    choices: [
      String.raw`Violin Plot adds rotated KDE curves to reveal multimodal peaks; 2D Histograms / Hexbin Plots aggregate dense \((x,y)\) points into colored rectangular or hexagonal bins`,
      String.raw`Violin Plot removes the median; Hexbin Plots convert numeric variables into pie slices`,
      String.raw`Violin Plot only works for categorical maps; 2D Histograms jitter points randomly`,
      String.raw`Both Violin Plots and Hexbin Plots are financial Open-High-Low-Close stock charts`
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Violin Plots</strong> combine a Boxplot with rotated KDE density curves to show multimodal distributions; <strong>2D Histograms / Hexbin Plots</strong> bin dense 2D points into colored tiles/hexagons to prevent over-plotting.`
  }
];
