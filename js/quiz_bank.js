window.QUIZ_BANK = [
  // =========================================================================
  // MODULE 1: Classification Performance Evaluation (Aj. Chakarida) — 12 Qs
  // Answer indices target: [2, 0, 1, 3, 2, 1, 0, 3, 1, 3, 0, 2]
  // =========================================================================
  {
    id: "q-m1-01",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในการประเมินโมเดลคัดกรองผู้ป่วยด้วยชุดข้อมูลทดสอบจำนวน \(N = 200\) ราย ได้ผล Confusion Matrix ดังนี้: \(\text{TP} = 90\), \(\text{FN} = 30\), \(\text{FP} = 10\) และ \(\text{TN} = 70\) ข้อใดระบุค่า Precision, Recall (TPR), Specificity (TNR) และ FPR ได้ถูกต้องตามลำดับ?`,
    choices: [
      String.raw`\(\text{Precision} = 0.75,\; \text{Recall} = 0.90,\; \text{Specificity} = 0.875,\; \text{FPR} = 0.125\)`,
      String.raw`\(\text{Precision} = 0.90,\; \text{Recall} = 0.75,\; \text{Specificity} = 0.700,\; \text{FPR} = 0.300\)`,
      String.raw`\(\text{Precision} = 0.90,\; \text{Recall} = 0.75,\; \text{Specificity} = 0.875,\; \text{FPR} = 0.125\)`,
      String.raw`\(\text{Precision} = 0.80,\; \text{Recall} = 0.75,\; \text{Specificity} = 0.875,\; \text{FPR} = 0.250\)`
    ],
    answerIndex: 2,
    explanation: String.raw`คำนวณจากสูตรมาตรฐาน: \(\text{Precision} = \frac{\text{TP}}{\text{TP}+\text{FP}} = \frac{90}{90+10} = 0.90\), \(\text{Recall (TPR)} = \frac{\text{TP}}{\text{TP}+\text{FN}} = \frac{90}{90+30} = 0.75\), \(\text{Specificity (TNR)} = \frac{\text{TN}}{\text{TN}+\text{FP}} = \frac{70}{70+10} = 0.875\) และ \(\text{FPR} = 1 - \text{Specificity} = \frac{\text{FP}}{\text{FP}+\text{TN}} = \frac{10}{80} = 0.125\) (ส่วน \(\text{FNR} = 1 - \text{Recall} = 0.25\))`
  },
  {
    id: "q-m1-02",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`โมเดลตรวจจับโรคร้ายแรงบนข้อมูลที่ไม่สมดุลอย่างหนัก (Imbalanced Data, \(N = 1{,}000\)) ให้ผล \(\text{TP} = 16\), \(\text{FN} = 4\), \(\text{FP} = 64\) และ \(\text{TN} = 916\) จงหาค่า \(F_1\text{-score}\) และ \(F_2\text{-score}\) ตามสูตร \(F_\beta = (1 + \beta^2)\frac{\text{Precision}\cdot\text{Recall}}{(\beta^2 \cdot \text{Precision}) + \text{Recall}}\)`,
    choices: [
      String.raw`\(F_1 = 0.32\) และ \(F_2 = 0.50\) (โดย \(F_2\) สูงกว่าเพราะให้น้ำหนัก Recall มากกว่า Precision)`,
      String.raw`\(F_1 = 0.50\) และ \(F_2 = 0.32\) (โดย \(F_2\) ต่ำกว่าเพราะลงโทษ False Positive หนักขึ้น)`,
      String.raw`\(F_1 = 0.32\) และ \(F_2 = 0.23\) (โดย \(F_2\) ให้น้ำหนัก Precision มากกว่า Recall)`,
      String.raw`\(F_1 = 0.40\) และ \(F_2 = 0.50\) (เพราะ \(F_1\) คือค่าเฉลี่ยเลขคณิตของ Precision และ Recall)`
    ],
    answerIndex: 0,
    explanation: String.raw`ขั้นแรกหา \(\text{Precision} = \frac{16}{16+64} = \frac{16}{80} = 0.20\) และ \(\text{Recall} = \frac{16}{16+4} = \frac{16}{20} = 0.80\) จากนั้น \(F_1 = \frac{2(0.20)(0.80)}{0.20+0.80} = \frac{0.32}{1.00} = 0.32\) (Harmonic Mean ซึ่งเข้าใกล้ค่าที่ต่ำกว่า) ส่วน \(F_2\) (\(\beta = 2\)) คำนวณได้ \((1+4)\frac{0.20 \times 0.80}{4(0.20) + 0.80} = \frac{5 \times 0.16}{0.80 + 0.80} = \frac{0.80}{1.60} = 0.50\) ซึ่งให้น้ำหนักกับ Recall สูงกว่า Precision เหมาะกับงานคัดกรองโรคร้ายแรง`
  },
  {
    id: "q-m1-03",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`กำหนด Cost Matrix \(C(\text{Predicted}\mid\text{Actual})\) ดังนี้: \(C(+\mid+) = -2\), \(C(-\mid+) = 80\), \(C(+\mid-) = 5\) และ \(C(-\mid-) = 0\) เมื่อทดสอบบนชุดข้อมูล \(N = 500\) ราย โมเดล \(M_1\) ได้ \((\text{TP}=120, \text{FN}=30, \text{FP}=50, \text{TN}=300)\) ส่วนโมเดล \(M_2\) ได้ \((\text{TP}=110, \text{FN}=40, \text{FP}=10, \text{TN}=340)\) ข้อใดสรุปการเปรียบเทียบได้ถูกต้อง?`,
    choices: [
      String.raw`เลือก \(M_2\) เพราะมี Accuracy สูงกว่า (\(90\%\) เทียบกับ \(84\%\)) และมี Total Cost ต่ำกว่า (\(2{,}410\) เทียบกับ \(3{,}030\))`,
      String.raw`เลือก \(M_1\) เพราะแม้จะมี Accuracy ต่ำกว่า (\(84\%\) เทียบกับ \(90\%\)) แต่มี Total Cost ต่ำกว่า (\(2{,}410\) เทียบกับ \(3{,}030\))`,
      String.raw`เลือก \(M_2\) เพราะมี Total Cost เท่ากับ \(2{,}980\) ซึ่งต่ำกว่า \(M_1\) ที่มี Total Cost เท่ากับ \(2{,}890\)`,
      String.raw`เลือก \(M_1\) เพราะมีทั้ง Accuracy สูงกว่า (\(88\%\) เทียบกับ \(84\%\)) และมี Total Cost เท่ากับ \(2{,}650\)`
    ],
    answerIndex: 1,
    explanation: String.raw`คำนวณ Accuracy: \(\text{Acc}(M_1) = \frac{120+300}{500} = 84\%\) และ \(\text{Acc}(M_2) = \frac{110+340}{500} = 90\%\) แต่เมื่อคิดต้นทุนรวม \(\text{Total Cost}(M_1) = 120(-2) + 30(80) + 50(5) + 300(0) = -240 + 2{,}400 + 250 = 2{,}410\) ในขณะที่ \(\text{Total Cost}(M_2) = 110(-2) + 40(80) + 10(5) + 340(0) = -220 + 3{,}200 + 50 = 3{,}030\) เนื่องจาก \(\text{FN}\) มีราคาแพงมาก (\(80\)) การที่ \(M_2\) พลาดผู้ป่วยจริงเพิ่มอีก \(10\) รายจึงทำให้ต้นทุนรวมสูงกว่า ดังนั้นต้องเลือก \(M_1\)`
  },
  {
    id: "q-m1-04",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในการจำแนกโรคแบบ Multi-Class จำนวน 3 คลาส (\(N = 50\) ตัวอย่าง) โมเดลทำนายถูกดังนี้: คลาส Covid-19 ทำนายถูก \(24\) จาก \(25\) ราย, คลาส Common Cold ทำนายถูก \(12\) จาก \(15\) ราย และคลาส Tonsillitis ทำนายถูก \(7\) จาก \(10\) ราย จงหาค่า Micro Accuracy และ Macro Accuracy ตามลำดับ`,
    choices: [
      String.raw`\(\text{Micro Accuracy} = 0.82\) และ \(\text{Macro Accuracy} = 0.86\)`,
      String.raw`\(\text{Micro Accuracy} = 0.86\) และ \(\text{Macro Accuracy} = 0.86\)`,
      String.raw`\(\text{Micro Accuracy} = 0.84\) และ \(\text{Macro Accuracy} = 0.80\)`,
      String.raw`\(\text{Micro Accuracy} = 0.86\) และ \(\text{Macro Accuracy} = 0.82\)`
    ],
    answerIndex: 3,
    explanation: String.raw`\(\text{Micro Accuracy}\) คิดรวมทุกตัวอย่างจากแนวทแยงหารด้วยจำนวนทั้งหมด: \(\frac{24 + 12 + 7}{25 + 15 + 10} = \frac{43}{50} = 0.86\) (\(86\%\)) ส่วน \(\text{Macro Accuracy}\) คิดความแม่นยำแยกแต่ละคลาสแล้วนำมาเฉลี่ยเท่ากันโดยไม่ถ่วงน้ำหนักขนาดคลาส: \(\frac{(24/25) + (12/15) + (7/10)}{3} = \frac{0.96 + 0.80 + 0.70}{3} = \frac{2.46}{3} = 0.82\) (\(82\%\))`
  },
  {
    id: "q-m1-05",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ข้อใดจับคู่ประเภทความผิดพลาด (Type I / Type II Error) และการเลือกตัวชี้วัดให้สอดคล้องกับเป้าหมายทางธุรกิจ (Business Alignment) ได้ถูกต้องที่สุด?`,
    choices: [
      String.raw`ระบบคัดกรองอีเมลขยะ (Spam Filter) กังวลเรื่องอีเมลงานสำคัญของลูกค้าถูกย้ายเข้าถังขยะ จึงต้องลด Type II Error (FN) โดยเน้นค่า Recall สูงสุด`,
      String.raw`ระบบพยากรณ์อากาศและ Deep Learning ที่ให้ผลลัพธ์เป็นความน่าจะเป็น (Probability) ควรใช้ Accuracy เพราะลงโทษการทายผิดด้วยความมั่นใจสูงได้อย่างรุนแรง`,
      String.raw`ระบบคัดกรองอีเมลขยะต้องการหลีกเลี่ยงการตีตราอีเมลปกติว่าเป็นสแปม (Type I Error / False Positive) จึงเน้น Precision ส่วนระบบตรวจคัดกรองมะเร็งระยะเริ่มต้นต้องการหลีกเลี่ยงการปล่อยผู้ป่วยจริงหลุดรอด (Type II Error / False Negative) จึงเน้น Recall`,
      String.raw`ระบบตรวจจับธุรกรรมทุจริตบัตรเครดิต (Fraud Detection) ซึ่งมีสัดส่วนคลาส 99.9% ต่อ 0.1% ควรใช้ Accuracy เป็นหลักเพราะสะท้อนค่า True Negative ได้ดีที่สุด`
    ],
    answerIndex: 2,
    explanation: String.raw`\(\text{FP}\) คือ Type I Error (False Alarm) ซึ่งในระบบ Spam Filter หมายถึงอีเมลงานสำคัญถูกบล็อกเป็นสแปม จึงต้องเน้น \(\text{Precision}\) ให้สูง ส่วน \(\text{FN}\) คือ Type II Error (Missed Detection) ซึ่งในงานคัดกรองโรคร้ายแรงหมายถึงตรวจไม่พบผู้ป่วยจริง จึงต้องเน้น \(\text{Recall (Sensitivity)}\) สำหรับงานพยากรณ์ความน่าจะเป็นที่ต้องการลงโทษการทายผิดอย่างมั่นใจต้องใช้ \(\text{Log Loss}\) และข้อมูลทุจริตที่ Imbalance ควรใช้ \(F_1\text{-score}\) หรือ PR/ROC-AUC แทน Accuracy`
  },
  {
    id: "q-m1-06",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`วิศวกร ML สร้างโมเดล Decision Tree สองต้นบนชุดข้อมูลเดียวกัน: ต้นที่ 1 (\(T_1\)) มี 7 โหนดใบ ได้ Training Accuracy \(93.0\%\) และ Validation Accuracy \(91.4\%\) ส่วนต้นที่ 2 (\(T_2\)) มี 85 โหนดใบ ได้ Training Accuracy \(99.8\%\) และ Validation Accuracy \(91.5\%\) ตามหลักการ Occam's Razor ควรตัดสินใจอย่างไร?`,
    choices: [
      String.raw`เลือก \(T_2\) เพราะมี Training Accuracy เกือบเต็ม \(100\%\) แสดงว่าเรียนรู้รายละเอียดของข้อมูลได้สมบูรณ์กว่า`,
      String.raw`เลือก \(T_1\) เพราะเมื่อโมเดลมี Generalization Error บนข้อมูลที่ไม่เคยเห็นใกล้เคียงกัน ควรเลือกโมเดลที่ซับซ้อนน้อยกว่าเพื่อลดความเสี่ยง Overfitting`,
      String.raw`นำผลทำนายของ \(T_1\) และ \(T_2\) มาคำนวณ Accuracy บน Test Set ซ้ำหลายรอบเพื่อปรับแต่งความลึกเพิ่มเติม`,
      String.raw`เลือก \(T_2\) เสมอเพราะ Decision Tree ที่มีโหนดมากขึ้นจะช่วยลด Variance บนข้อมูลชุดใหม่`
    ],
    answerIndex: 1,
    explanation: String.raw`หลักการ Occam's Razor ระบุว่า หากมีโมเดลสองตัวที่ให้ความคลาดเคลื่อนในการวางนัยทั่วไป (Generalization Error / Validation performance) ใกล้เคียงกัน ให้เลือกโมเดลที่เรียบง่ายและซับซ้อนน้อยกว่า (\(T_1\)) เพราะ \(T_2\) มีโหนดมากเกินไปและกำลังจดจำสัญญาณรบกวน (Overfitting: Train \(99.8\%\) แต่ Val ไม่ได้ดีกว่าอย่างมีนัยสำคัญ)`
  },
  {
    id: "q-m1-07",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ตามเนื้อหา Lecture 7 ข้อใดกล่าวถึงสาเหตุของปัญหา Overfitting ใน Decision Tree และความลำเอียงของตัวชี้วัด (Metric Bias) ได้ถูกต้องครบถ้วน?`,
    choices: [
      String.raw`Overfitting เกิดได้ทั้งจากสัญญาณรบกวน/ป้ายกำกับผิด (Noise) และจากการมีตัวอย่างฝึกสอนไม่เพียงพอในบางบริเวณของปริภูมิข้อมูล (Insufficient Examples) และค่า \(F_1\text{-measure}\) เป็นตัวชี้วัดที่ไม่นำค่า \(\text{TN}\) มาคำนวณเลย`,
      String.raw`Overfitting เกิดขึ้นได้เฉพาะกรณีที่ข้อมูลมี Noise เท่านั้น ไม่สามารถเกิดในบริเวณที่มีจำนวนตัวอย่างน้อยได้ และค่า \(F_1\text{-measure}\) คำนึงถึงครบทั้ง \(\text{TP}, \text{FP}, \text{FN}, \text{TN}\)`,
      String.raw`การเพิ่มจำนวนตัวอย่างฝึกสอนให้มากขึ้นจะทำให้เกิด Overfitting รุนแรงขึ้นเสมอ และค่า \(\text{Precision}\) เป็นตัวชี้วัดที่เพิกเฉยเฉพาะค่า \(\text{TN}\) เท่านั้น`,
      String.raw`โครงสร้างต้นไม้ที่ให้ Accuracy \(100\%\) บนชุดข้อมูลฝึกสอนชุดหนึ่งจะมีได้เพียงรูปทรงเดียวเสมอ (Unique Tree) ไม่ขึ้นกับการเลือกรากของต้นไม้`
    ],
    answerIndex: 0,
    explanation: String.raw`ในสไลด์ Lecture 7 ชี้ชัดว่า: (1) Decision Tree หลายต้นที่ต่างกัน (เช่น รากต่างกัน) สามารถฟิตข้อมูลชุดเดียวกันได้ \(100\%\) (Non-uniqueness), (2) สาเหตุหลัก 2 ประการของ Overfitting คือ Noise และ Insufficient Training Examples ในบริเวณที่ข้อมูลเบาบาง และ (3) \(\text{Precision}\) เพิกเฉย \(\text{FN}, \text{TN}\); \(\text{Recall}\) เพิกเฉย \(\text{FP}, \text{TN}\); ส่วน \(F_1 = \frac{2\text{TP}}{2\text{TP}+\text{FP}+\text{FN}}\) เพิกเฉยเฉพาะ \(\text{TN}\)`
  },
  {
    id: "q-m1-08",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ในการพัฒนาโมเดลบนชุดข้อมูลที่มีสัดส่วนคลาสบวกเพียง \(2\%\) และคลาสลบ \(98\%\) ขั้นตอนการแบ่งข้อมูลและทำ Cross-Validation ในข้อใดถูกต้องตามมาตรฐานอุตสาหกรรมและไม่เกิด Data Leakage?`,
    choices: [
      String.raw`สุ่มแบ่งข้อมูลทั้งหมดเป็น 10 Folds แบบธรรมดา ปรับแต่ง Hyperparameters จนได้ค่าเฉลี่ยสูงสุด แล้วรายงานค่าเฉลี่ย 10-Fold นั้นเป็นผลลัพธ์สุดท้ายโดยไม่ต้องมี Holdout Test Set`,
      String.raw`ทำ Oversampling ข้อมูลชุดทั้งหมดก่อนเป็นอันดับแรก แล้วจึงแบ่งเป็น Train \(80\%\) และ Test \(20\%\) เพื่อให้ทั้งสองชุดมีคลาสสมดุลเท่ากัน`,
      String.raw`ใช้ Leave-One-Out CV (LOOCV) บนชุดข้อมูลขนาดใหญ่เสมอ เพราะใช้เวลาประมวลผลน้อยที่สุดและมีความแปรปรวน (Variance) ต่ำที่สุด`,
      String.raw`แยกชุด Test Set (\(20\%\)) เก็บไว้ห้ามแตะต้อง นำชุด Train (\(80\%\)) มาทำ Stratified 10-Fold CV เพื่อรักษาสัดส่วนคลาสในทุก Fold สำหรับเลือก Hyperparameters ที่ดีที่สุด จากนั้นฝึกโมเดลใหม่บน Train (\(80\%\)) ทั้งก้อน แล้วจึงวัดผลบน Test Set (\(20\%\)) เพียงครั้งเดียว`
    ],
    answerIndex: 3,
    explanation: String.raw`มาตรฐานที่ถูกต้องคือ: (1) ต้องกัน Test Set ไว้ต่างหากเพื่อประเมินแบบไม่ลำเอียงเพียงครั้งเดียวในตอนท้าย, (2) ใช้ Stratified \(k\text{-Fold CV}\) (โดยเฉพาะ 10-Fold Stratified CV ซึ่งเป็นมาตรฐานอุตสาหกรรม) เพื่อรับประกันว่าทุก Fold มีสัดส่วนคลาส \(2\%:98\%\) เท่ากับข้อมูลต้นฉบับ, (3) หลังได้ Hyperparameters ที่ดีที่สุดแล้ว ให้ฝึกโมเดลใหม่บนชุด Train ทั้งก้อนก่อนนำไปวัดบน Test Set (การทำ Oversampling ก่อนแบ่ง Train/Test จะทำให้ข้อมูลรั่วไหลหรือ Data Leakage!)`
  },
  {
    id: "q-m1-09",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`เมื่อนำกราฟ ROC Curve (แกนตั้ง = \(\text{TPR}\), แกนนอน = \(\text{FPR}\)) ของโมเดล \(M_1\) และ \(M_2\) มาพล็อตเปรียบเทียบกัน พบว่าเส้นโค้งทั้งสองตัดกัน โดยด้านซ้ายสุดของกราฟเส้นของ \(M_1\) พุ่งชันสูงกว่า \(M_2\) แต่ด้านขวาของกราฟเส้นของ \(M_2\) อยู่สูงกว่า \(M_1\) ข้อใดตีความได้ถูกต้อง?`,
    choices: [
      String.raw`โมเดลที่พยากรณ์ทุกตัวอย่างเป็น Positive ทั้งหมดจะอยู่ตรงมุมซ้ายบน \((\text{FPR}=0, \text{TPR}=1)\) ซึ่งถือเป็นจุดในอุดมคติ`,
      String.raw`ไม่มีโมเดลใดดีกว่าในทุกสภาวะ โดย \(M_1\) มีประสิทธิภาพเหนือกว่าเมื่อระบบยอมรับค่า False Positive Rate (\(\text{FPR}\)) ได้ต่ำมาก ส่วน \(M_2\) เหนือกว่าเมื่อยอมให้มี \(\text{FPR}\) สูงขึ้นได้`,
      String.raw`โมเดลที่มีเส้นอยู่ต่ำกว่าเส้นทแยงมุมหลัก (\(\text{TPR} = \text{FPR}\)) จะให้ค่า \(\text{AUC} = 0.50\) เท่ากับการเดาสุ่มพอดี`,
      String.raw`จุด \((\text{FPR}=0, \text{TPR}=0)\) หมายถึงโมเดลทำนายทุกตัวอย่างเป็นคลาส Positive ทั้งหมด`
    ],
    answerIndex: 1,
    explanation: String.raw`บนกราฟ ROC: จุด \((0,0)\) คือทำนายทุกตัวเป็น Negative, จุด \((1,1)\) คือทำนายทุกตัวเป็น Positive, จุดมุมซ้ายบน \((\text{FPR}=0, \text{TPR}=1)\) คือตัวจำแนกในอุดมคติ (\(\text{AUC}=1.0\)) และเส้นทแยงมุมคือการเดาสุ่ม (\(\text{AUC}=0.5\)) หากเส้น ROC ของสองโมเดลตัดกัน แปลว่าไม่มีตัวใดชนะขาดทุกย่าน: \(M_1\) ที่ชันกว่าทางซ้ายจะดีกว่าที่ย่าน \(\text{FPR}\) ต่ำ (ต้องการ False Alarm น้อยมาก) ส่วน \(M_2\) จะดีกว่าที่ย่าน \(\text{FPR}\) สูง`
  },
  {
    id: "q-m1-10",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`ตามเกณฑ์การแปลผลค่าพื้นที่ใต้กราฟ ROC (AUC Grading Rubric) หากโมเดลจัดอันดับความเสี่ยงสินเชื่อรุ่นทดลองได้ค่า \(\text{AUC} = 0.76\) และอีกรุ่นหนึ่งได้ค่า \(\text{AUC} = 0.43\) ข้อใดระบุระดับคุณภาพและความหมายได้ถูกต้อง?`,
    choices: [
      String.raw`\(\text{AUC} = 0.76\) อยู่ในระดับ Good และ \(\text{AUC} = 0.43\) อยู่ในระดับ Poor แต่ยังดีกว่าการเดาสุ่ม`,
      String.raw`\(\text{AUC} = 0.76\) อยู่ในระดับ Excellent และ \(\text{AUC} = 0.43\) อยู่ในระดับ Failed (เทียบเท่าการโยนเหรียญ)`,
      String.raw`\(\text{AUC} = 0.76\) อยู่ในระดับ Poor และ \(\text{AUC} = 0.43\) หมายถึงข้อมูลทดสอบมีความสมดุลสมบูรณ์`,
      String.raw`\(\text{AUC} = 0.76\) อยู่ในระดับ Fair (\(0.7\text{–}0.8\)) และ \(\text{AUC} = 0.43\) (\(< 0.5\)) แย่กว่าการเดาสุ่ม ซึ่งมักเกิดจากการสลับทิศทางการทำนายคลาสกลับด้าน`
    ],
    answerIndex: 3,
    explanation: String.raw`เกณฑ์มาตรฐานของค่า AUC คือ: \(0.9\text{–}1.0\) = Excellent, \(0.8\text{–}0.9\) = Good, \(0.7\text{–}0.8\) = Fair, \(0.6\text{–}0.7\) = Poor และ \(0.5\text{–}0.6\) = Failed โดยที่ \(\text{AUC} = 0.5\) คือเส้นทแยงมุมของการเดาสุ่ม (No-discrimination) ดังนั้น \(\text{AUC} = 0.76\) จัดอยู่ในระดับ Fair และ \(\text{AUC} = 0.43 < 0.5\) แย่กว่าการเดาสุ่ม (อยู่ใต้เส้นทแยงมุม)`
  },
  {
    id: "q-m1-11",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ระหว่างการฝึกโมเดลไปตามจำนวนรอบ (Epochs) พบค่า Loss ดังนี้: รอบที่ 10 (Train = \(0.42\), Val = \(0.45\)), รอบที่ 25 (Train = \(0.21\), Val = \(0.24\)), รอบที่ 40 (Train = \(0.09\), Val = \(0.31\)) และรอบที่ 60 (Train = \(0.02\), Val = \(0.48\)) ตามเทคนิค Early Stopping ควรหยุดเก็บน้ำหนักโมเดลที่รอบใดและเพราะเหตุใด?`,
    choices: [
      String.raw`หยุดที่รอบที่ 25 เพราะเป็นจุดที่ Validation Loss ต่ำที่สุด (\(0.24\)) ก่อนที่โมเดลจะเริ่มเกิด Overfitting ในรอบถัดๆ ไปแม้ Training Loss จะยังลดลงต่อเนื่องก็ตาม`,
      String.raw`หยุดที่รอบที่ 60 เพราะ Training Loss ต่ำที่สุด (\(0.02\)) แสดงว่าอัลกอริทึมลู่เข้าสู่จุดต่ำสุดของข้อมูลฝึกสอนแล้ว`,
      String.raw`หยุดที่รอบที่ 10 เพราะผลต่างระหว่าง Training Loss และ Validation Loss มีค่าน้อยที่สุดเพียง \(0.03\)`,
      String.raw`ฝึกต่อไปถึงรอบที่ 100 เพื่อให้ Validation Loss ลดกลับลงมาเท่ากับ Training Loss ที่ \(0.00\)`
    ],
    answerIndex: 0,
    explanation: String.raw`หลักการ Early Stopping กำหนดให้เฝ้าดูค่า Validation Loss และหยุดการฝึกทันทีเมื่อ Validation Loss แตะจุดต่ำสุด (รอบที่ 25: \(\text{Val Loss} = 0.24\)) เพราะหลังจากจุดนี้แม้ Training Loss จะลดลงจนเกือบเป็นศูนย์ แต่ Validation Loss กลับพุ่งสูงขึ้น (\(0.31 \to 0.48\)) ซึ่งเป็นสัญญาณชัดเจนของ Overfitting`
  },
  {
    id: "q-m1-12",
    moduleId: "m1",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดเปรียบเทียบวิธีการประมาณค่าประสิทธิภาพ (Bootstrap, LOOCV, Learning Curve) ได้ถูกต้อง?`,
    choices: [
      String.raw`Bootstrap สุ่มตัวอย่างแบบไม่ใส่คืน (Without Replacement) ทำให้ทุกตัวอย่างต้องปรากฏในชุดฝึกสอนอย่างน้อยหนึ่งครั้งเสมอ`,
      String.raw`Leave-One-Out Cross-Validation (LOOCV) คือกรณีพิเศษของ \(k\text{-Fold CV}\) ที่กำหนด \(k = 2\) จึงประหยัดเวลาคำนวณที่สุด`,
      String.raw`Bootstrap สุ่มตัวอย่างแบบใส่คืน (Sampling with Replacement) โดยนำข้อมูลที่ไม่ถูกสุ่มมาเป็นชุดทดสอบ ส่วนกราฟ Learning Curve แสดงให้เห็นว่าเมื่อขนาดข้อมูลฝึกสอนเล็กมาก โมเดลจะมีทั้ง Bias สูง (Accuracy ต่ำ) และ Variance สูง (แถบความคลาดเคลื่อนกว้าง)`,
      String.raw`บนกราฟ Learning Curve เมื่อเพิ่มจำนวนตัวอย่างฝึกสอนมากขึ้นเรื่อยๆ ความแปรปรวนของการประมาณค่า (Variance) จะกว้างขึ้นเรื่อยๆ เสมอ`
    ],
    answerIndex: 2,
    explanation: String.raw`Bootstrap ใช้การสุ่มตัวอย่างแบบใส่คืน (With Replacement) ขนาด \(N\) ครั้ง ทำให้บางตัวอย่างถูกสุ่มซ้ำและตัวอย่างที่ไม่ถูกเลือกเลยจะกลายเป็นชุดทดสอบ; LOOCV คือ \(k\text{-Fold CV}\) ที่ \(k = N\) (ฝึกบน \(N-1\) ตัว ทดสอบ \(1\) ตัว ทำซ้ำ \(N\) รอบ); และ Learning Curve แสดงความสัมพันธ์ระหว่าง Sample Size กับ Accuracy ซึ่งที่ตัวอย่างน้อยจะได้ความแม่นยำต่ำ (High Bias) และความไม่แน่นอนสูง (High Variance)`
  },

  // =========================================================================
  // MODULE 2: Intro to AI & Intelligent Agents (Aj. Chakarida) — 12 Qs
  // Answer indices target: [1, 3, 0, 2, 3, 0, 2, 1, 0, 2, 3, 1]
  // =========================================================================
  {
    id: "q-m2-01",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในสถาปัตยกรรมระบบผู้เชี่ยวชาญ (Expert System) ของยุค Traditional (Symbolic) AI กลไกการอนุมานแบบ Forward Chaining แตกต่างจาก Backward Chaining อย่างไร และต่างจาก Modern AI อย่างไร?`,
    choices: [
      String.raw`Forward Chaining เริ่มจากสมมติฐานเป้าหมายแล้วย้อนหาข้อเท็จจริง ส่วน Backward Chaining เริ่มจากข้อมูลดิบไปหาข้อสรุป โดยทั้งคู่เป็น Black Box เหมือน Deep Learning`,
      String.raw`Forward Chaining ขับเคลื่อนด้วยข้อมูล (Data-driven: เริ่มจาก Facts ไล่ตามกฎ IF-THEN ไปหาข้อสรุป) ส่วน Backward Chaining ขับเคลื่อนด้วยเป้าหมาย (Goal-driven: ตั้งสมมติฐานก่อนแล้วย้อนหา Facts มายืนยัน) ซึ่งโปร่งใสต่างจาก Modern AI ที่ประมวลผลด้วยเวกเตอร์และมักเป็น Black Box`,
      String.raw`Forward Chaining ใช้เฉพาะกับ GPU/TPU ในการคูณเมทริกซ์ ส่วน Backward Chaining คือชื่อเรียกอีกชื่อหนึ่งของอัลกอริทึม Backpropagation ในโครงข่ายประสาทเทียม`,
      String.raw`Expert System ประกอบด้วย 3 ส่วนคือ Sensors, Actuators และ Utility Function โดยไม่มีฐานความรู้ (Knowledge Base) ที่มนุษย์เขียนขึ้น`
    ],
    answerIndex: 1,
    explanation: String.raw`Expert System ประกอบด้วย 3 ส่วนหลักคือ Knowledge Base (Facts + IF-THEN rules), Inference Engine และ User Interface โดย Inference Engine มี 2 แนวทางหลักคือ Forward Chaining (Data-driven: ไล่จากข้อเท็จจริงที่มีไปสู่ผลลัพธ์) และ Backward Chaining (Goal-driven: เริ่มจากเป้าหมาย/สมมติฐาน เช่น สงสัยว่าเป็นโรค X แล้วย้อนตรวจสอบอาการ) ซึ่งเป็น Symbolic AI ที่อธิบายเหตุผลได้ชัดเจน ต่างจาก Modern AI (Signal Processing / Vector) ที่เรียนรู้ค่าน้ำหนักจากข้อมูลมหาศาลจนมักเกิดลักษณะ AI Black Box`
  },
  {
    id: "q-m2-02",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ระบบควบคุมเครื่องปรับอากาศอัจฉริยะและเครื่องซักผ้าที่พัฒนาขึ้นตั้งแต่ช่วงทศวรรษ 1980s ใช้หลักการ Fuzzy Logic แทนตรรกศาสตร์แบบ Boolean ดั้งเดิมเพราะเหตุใด?`,
    choices: [
      String.raw`เพราะ Fuzzy Logic กำหนดให้ตัวแปรทุกตัวต้องมีค่าเป็น \(0\) หรือ \(1\) อย่างเคร่งครัด จึงใช้หน่วยความจำน้อยกว่า Boolean Logic`,
      String.raw`เพราะ Fuzzy Logic ไม่ต้องใช้กฎเกณฑ์ใดๆ เลย แต่ใช้การสุ่มสำรวจสภาพแวดล้อมผ่าน Reinforcement Learning ทั้งหมด`,
      String.raw`เพราะ Fuzzy Logic บังคับให้ผลรวมความน่าจะเป็นของทุกคลาสต้องเท่ากับ \(1.0\) เหมือนฟังก์ชัน Softmax เท่านั้น`,
      String.raw`เพราะ Fuzzy Logic ยอมให้ข้อมูลมีระดับความเป็นสมาชิกแบบต่อเนื่อง \(\mu \in [0, 1]\) (เช่น อุ่นค่อนข้างร้อน \(= 0.72\)) แทนการตัดแบ่งแบบขาวดำ \(\{0, 1\}\) จึงรองรับความคลุมเครือของภาษาและสภาพแวดล้อมจริงได้ดีกว่า`
    ],
    answerIndex: 3,
    explanation: String.raw`Boolean Logic จำกัดค่าความจริงไว้เพียง \(\{0, 1\}\) (True/False แบบเด็ดขาด) ในขณะที่ Fuzzy Logic กำหนดระดับความเป็นสมาชิก (Degree of Membership) เป็นค่าจริงต่อเนื่องในช่วง \([0, 1]\) ทำให้ควบคุมระดับความแรงของมอเตอร์เครื่องซักผ้าหรือคอมเพรสเซอร์แอร์ได้อย่างนุ่มนวลตามสภาวะก้ำกึ่งในโลกจริง`
  },
  {
    id: "q-m2-03",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`เมื่อวิเคราะห์กรอบ PEAS และคุณสมบัติสภาพแวดล้อมของรถแท็กซี่ไร้คนขับ (Automated Taxi) บนถนนสาธารณะเปรียบเทียบกับการเล่นหมากรุกสากล (Chess) โดยไม่จับเวลา ข้อใดระบุคุณสมบัติของสภาพแวดล้อมรถแท็กซี่ไร้คนขับได้ถูกต้องทั้งหมด?`,
    choices: [
      String.raw`Partially observable, Multi-agent, Stochastic, Dynamic และ Continuous`,
      String.raw`Fully observable, Multi-agent, Deterministic, Dynamic และ Continuous`,
      String.raw`Partially observable, Single-agent, Stochastic, Static และ Discrete`,
      String.raw`Fully observable, Single-agent, Stochastic, Dynamic และ Discrete`
    ],
    answerIndex: 0,
    explanation: String.raw`สภาพแวดล้อมของ Automated Taxi เป็นแบบ Partially observable (เซนเซอร์มองไม่เห็นหลังมุมตึกหรือความคิดคนขับคันอื่น), Multi-agent (มีรถและคนเดินถนนรายอื่นร่วมอยู่), Stochastic (คาดเดาผลลัพธ์ของสภาพจราจร/ยางแตกไม่ได้แน่นอน 100%), Dynamic (โลกรอบตัวเปลี่ยนไปตลอดเวลาขณะกำลังคิดตัดสินใจ) และ Continuous (มุมพวงมาลัย ความเร็ว และตำแหน่งเป็นค่าต่อเนื่อง) ซึ่งตรงข้ามกับหมากรุกที่ไม่จับเวลา (Fully observable, Multi-agent, Deterministic, Static, Discrete)`
  },
  {
    id: "q-m2-04",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`ตามกฎ 7 ข้อของการจับคู่ประเภทสภาพแวดล้อมกับการออกแบบเอเจนต์ (7 Rules Mapping Environment Type to Agent Design) ใน Lecture 8 ข้อใดจับคู่ได้ถูกต้องทั้งหมด?`,
    choices: [
      String.raw`Partially observable \(\to\) ต้องสุ่มการกระทำ (Act randomly); Multi-agent \(\to\) ต้องสำรวจกฎฟิสิกส์ (Exploration)`,
      String.raw`Stochastic \(\to\) ไม่ต้องเก็บสถานะภายใน; Static \(\to\) ต้องใช้ตัวควบคุมแบบเวลาต่อเนื่อง (Continuous controller)`,
      String.raw`Partially observable \(\to\) ต้องมีหน่วยความจำเก็บสถานะภายใน (Internal state); Multi-agent \(\to\) อาจต้องสุ่มการกระทำเพื่อเลี่ยงการถูกคู่แข่งดักทาง; Unknown performance measure \(\to\) ต้องสังเกตและโต้ตอบกับมนุษย์เจ้าของงาน (Human principal)`,
      String.raw`Unknown physics \(\to\) มีเวลาคำนวณไม่จำกัด; Continuous time \(\to\) ใช้ตาราง Lookup Table ขนาดจำกัดได้เสมอ`
    ],
    answerIndex: 2,
    explanation: String.raw`กฎเหล็กทั้ง 7 ข้อในสไลด์ Lecture 8 ได้แก่: (1) Partially observable \(\implies\) ต้องมี Memory / Internal state, (2) Stochastic \(\implies\) เตรียมแผนรับมือเหตุไม่คาดฝัน (Contingencies), (3) Multi-agent \(\implies\) อาจต้องสุ่มการกระทำ (Act randomly) ไม่ให้คู่แข่งคาดเดาได้, (4) Static \(\implies\) มีเวลาคำนวณหาทางเลือกที่สมเหตุสมผล, (5) Continuous time \(\implies\) ต้องมี Controller ทำงานต่อเนื่อง, (6) Unknown physics \(\implies\) ต้องทำ Exploration และ (7) Unknown performance measure \(\implies\) ต้องสังเกต/สื่อสารกับ Human principal`
  },
  {
    id: "q-m2-05",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`เหตุใดเอเจนต์แบบ Simple Reflex Agent จึงล้มเหลวในเกม Pac-Man เมื่อในช่องติดกันไม่มีจุดอาหารเลยหรือเมื่อไม่ทราบเวลาที่เหลือของเม็ดพลัง (Power-Pellet Timer) และในกรณีที่รถไร้คนขับต้องชั่งน้ำหนักระหว่างเป้าหมายที่ขัดแย้งกัน เช่น ความเร็ว ความปลอดภัย และความนุ่มนวล ภายใต้ความไม่แน่นอน ควรเลือกสถาปัตยกรรมใด?`,
    choices: [
      String.raw`Simple Reflex ล้มเหลวเพราะไม่มีฟังก์ชันอรรถประโยชน์ จึงต้องเปลี่ยนไปใช้ Lookup-Table Agent ที่มีขนาดตารางเล็กกว่าเสมอ`,
      String.raw`Simple Reflex ล้มเหลวเพราะใช้เฉพาะการรับรู้ในอดีตโดยไม่ดูปัจจุบัน ส่วนรถไร้คนขับควรใช้ Model-Based Reflex Agent เพราะไม่ต้องมีเป้าหมาย`,
      String.raw`Simple Reflex ล้มเหลวเพราะประมวลผลช้าเกินไป ส่วนรถไร้คนขับควรใช้ Goal-Based Agent แบบขาวดำ (ถึง/ไม่ถึงเป้าหมาย) เพราะจัดการเป้าหมายที่ขัดแย้งกันได้ดีกว่า Utility Function`,
      String.raw`Simple Reflex ล้มเหลวเพราะตัดสินใจจาก Percept ปัจจุบันเท่านั้นโดยไม่เก็บประวัติสถานะภายใน (แก้ความไม่สมบูรณ์ของการมองเห็นได้ด้วย Model-Based Reflex Agent) ส่วนการชั่งน้ำหนักหลายเป้าหมายภายใต้ความเสี่ยงต้องใช้ Utility-Based Agent เพื่อหาค่า Expected Utility สูงสุด`
    ],
    answerIndex: 3,
    explanation: String.raw`Simple Reflex Agent จับคู่เฉพาะ Percept ปัจจุบันกับกฎ Condition-Action โดยไม่จำอดีต จึงติดหล่มหรือเดินชนผีเมื่อสภาพแวดล้อมเป็น Partially Observable (ต้องอัปเกรดเป็น Model-Based Reflex Agent ที่มี Internal State + โมเดลการเปลี่ยนแปลงของโลก) ส่วน Goal-Based Agent แยกแยะได้เพียงสถานะบรรลุเป้าหมายหรือไม่บรรลุ แต่เมื่อมีหลายเป้าหมายขัดแย้งกันหรือมีความไม่แน่นอน ต้องใช้ Utility-Based Agent ที่มีฟังก์ชัน \(U(s)\) วัดระดับความพึงพอใจเป็นตัวเลขจริงเพื่อเลือกการกระทำที่ให้ Expected Utility สูงสุด`
  },
  {
    id: "q-m2-06",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`การทดลองทางความคิดเรื่องห้องภาษาจีน (Chinese Room Argument, 1980) ของ John Searle และการเปรียบเทียบเรื่องวิศวกรรมการบินกับนกพิราบในหนังสือของ Russell & Norvig สื่อสารแนวคิดสำคัญใด?`,
    choices: [
      String.raw`Chinese Room ชี้ว่าการเปิดคู่มือจัดการสัญลักษณ์ตามไวยากรณ์จนผ่าน Turing Test ไม่ได้แปลว่าระบบมีความเข้าใจความหมายที่แท้จริง (Semantic Understanding) ส่วนอุปมาเครื่องบินชี้ว่า AI ควรมุ่งออกแบบระบบที่กระทำอย่างสมเหตุสมผล (Acting Rationally) ตามหลักการเหมือนอากาศพลศาสตร์ มากกว่ามุ่งเลียนแบบมนุษย์ให้แนบเนียนเหมือนสร้างเครื่องจักรหลอกนกพิราบ`,
      String.raw`Chinese Room พิสูจน์ว่าคอมพิวเตอร์ที่มีหน่วยความจำขนาดใหญ่พอจะเกิดจิตสำนึก (Consciousness) ได้เองโดยอัตโนมัติเมื่อแปลภาษาจีนได้สำเร็จ`,
      String.raw`อุปมาเครื่องบินกับนกพิราบสรุปว่าแนวทาง Acting Humanly (Turing Test) เป็นแนวทางเดียวที่ถูกต้องที่สุดในการสร้างระบบ AI ยุคใหม่`,
      String.raw`ใน Chinese Room มนุษย์ในห้องเปรียบเสมือน Storage คู่มือกฎภาษาอังกฤษเปรียบเสมือน CPU และกระดาษข้อความภาษาจีนเปรียบเสมือน GPU`
    ],
    answerIndex: 0,
    explanation: String.raw`ใน Chinese Room ของ John Searle (Person = CPU, Rulebook = Program, Paper = Storage) คนในห้องที่ไม่รู้ภาษาจีนเลยสามารถทำตามคู่มือกฎจับคู่สัญลักษณ์จนตอบกลับเหมือนเจ้าของภาษาได้โดยไม่มีความเข้าใจความหมายเลย (Syntax \(\neq\) Semantics) และในกรอบนิยาม \(2\times 2\) ของ Russell & Norvig วิชานี้ยึดแนวทาง Acting Rationally เหมือนวิศวกรสร้างเครื่องบินให้บินได้จริงตามหลักอากาศพลศาสตร์ ไม่ใช่สร้างปีกกระพือไปหลอกนกพิราบตัวอื่น`
  },
  {
    id: "q-m2-07",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ข้อใดกล่าวถึงระดับของปัญญาประดิษฐ์ (ANI, AGI, ASI) และปรากฏการณ์ Moravec's Paradox ได้ถูกต้องตามข้อเท็จจริงในปัจจุบัน?`,
    choices: [
      String.raw`โมเดลพื้นฐานขนาดใหญ่ (Foundational Models เช่น GPT-4) จัดเป็น AGI เต็มรูปแบบแล้ว เพราะสามารถเขียนโค้ดและแต่งบทกวีได้ในโมเดลเดียว`,
      String.raw`Moravec's Paradox ระบุว่างานตรรกะและหมากรุกเป็นสิ่งที่ยากที่สุดสำหรับ AI ในขณะที่ทักษะสามัญสำนึกและการรับรู้ทางกายภาพในชีวิตประจำวันเป็นเรื่องง่ายที่สุดสำหรับ AI`,
      String.raw`ระบบ AI ที่ใช้งานได้จริงทั้งหมดในปัจจุบันจัดเป็น ANI (Narrow / Weak AI) โดย Foundational Models ยังไม่ใช่ AGI ส่วน Moravec's Paradox ชี้ว่างานคำนวณ/ตรรกะที่เป็นทางการนั้นง่ายสำหรับ AI มากกว่าทักษะสามัญสำนึก การเรียนรู้จากตัวอย่างน้อย (Few-shot) หรืออารมณ์ขันของมนุษย์`,
      String.raw`ASI (Artificial Super Intelligence) ถูกพัฒนาสำเร็จแล้วตั้งแต่ปี 2016 เมื่อระบบ AlphaGo เอาชนะแชมป์โลกหมากล้อมได้`
    ],
    answerIndex: 2,
    explanation: String.raw`ระบบ AI ทุกตัวในโลกปัจจุบันยังคงเป็น ANI (Artificial Narrow Intelligence) แม้แต่ Foundational Models ก็ยังไม่ใช่ AGI (ซึ่งต้องเทียบเท่ามนุษย์ในทุกงานทางปัญญาและถ่ายโอนความรู้ข้ามโดเมนได้อิสระ) ส่วน ASI คือระดับที่เหนือกว่ามนุษย์ที่เก่งที่สุดในทุกด้าน (Singularity) และ Moravec's Paradox ชี้ว่างานตรรกะระดับสูงอย่างหมากรุกกลับเขียนโปรแกรมให้ AI เก่งได้ง่ายกว่าทักษะพื้นฐานของมนุษย์อย่างสามัญสำนึก การปรับตัว และการเคลื่อนไหวรับรู้ในโลกจริง`
  },
  {
    id: "q-m2-08",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในหัวข้อโครงสร้างพื้นฐานด้านการประมวลผลและอุตสาหกรรมเซมิคอนดักเตอร์ (Lecture 9 Microsoft AI Notes) ข้อใดเปรียบเทียบ CPU, GPU, TPU และรูปแบบธุรกิจชิปได้ถูกต้อง?`,
    choices: [
      String.raw`CPU เปรียบเหมือนการพิมพ์ทีละหน้า, GPU พิมพ์ทีละตัวอักษร และ NVIDIA เป็นบริษัทแบบ Foundry ที่มีโรงงานผลิตแผ่นเวเฟอร์เองทั้งหมด`,
      String.raw`หากเปรียบกับการพิมพ์: CPU พิมพ์ทีละตัวอักษร (Sequential), GPU พิมพ์ทีละบรรทัด (Parallel) และ TPU พิมพ์ทั้งหน้าในคราวเดียว (Matrix Processing) โดย NVIDIA, Google, Apple เป็นกลุ่ม Fabless (ออกแบบชิปอย่างเดียว) ส่วน TSMC และ Samsung ทำหน้าที่เป็น Foundries รับจ้างผลิต`,
      String.raw`TPU พัฒนาโดยบริษัท Intel สำหรับงานประมวลผลแบบลำดับขั้น ในขณะที่ TSMC เป็นบริษัทแบบ Fabless ที่ไม่รับผลิตชิปให้บริษัทอื่น`,
      String.raw`กฎของมัวร์ (Moore's Law) ระบุว่าจำนวนทรานซิสเตอร์บนชิปจะเพิ่มขึ้นเป็น 10 เท่าทุกๆ 6 เดือน และซูเปอร์คอมพิวเตอร์ระดับ Exascale ประมวลผลได้ \(10^{12}\) คำสั่งต่อวินาที`
    ],
    answerIndex: 1,
    explanation: String.raw`อุปมาการพิมพ์ในสไลด์ Lecture 9: CPU (Sequential) = พิมพ์ทีละตัวอักษร, GPU (Parallel) = พิมพ์ทีละบรรทัด, TPU ของ Google (Matrix Processing) = พิมพ์ทั้งหน้าพร้อมกัน ในห่วงโซ่อุปทานชิป: Fabless (ออกแบบชิป ไม่ผลิตเอง) ได้แก่ NVIDIA, Google, Apple, Microsoft, Amazon; Foundries (โรงงานรับผลิตชิป รวมกันราว \(70\%\) ของโลกคือ TSMC \(\sim 55\%\) + Samsung \(\sim 15\%\)); และ IDMs (ออกแบบและผลิตเอง เช่น Intel, Samsung, IBM) ส่วน Moore's Law คือเพิ่มขึ้นเป็น 2 เท่าทุก \(\sim 2\) ปี และ Exascale = \(10^{18}\) ops/sec`
  },
  {
    id: "q-m2-09",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`องค์กรแห่งหนึ่งต้องการรวมศูนย์ทั้งตารางธุรกรรมที่มีโครงสร้างชัดเจน (Structured Data) และไฟล์ภาพถ่าย วิดีโอ เสียงบันทึกจากคอลเซ็นเตอร์ (Unstructured Data) ไว้ในสถาปัตยกรรมเดียวที่รองรับทั้ง BI Analytics และ Machine Learning ควรเลือกสถาปัตยกรรมใด และหน่วยวัดข้อมูลใดมีขนาดเท่ากับ \(10^{27}\) ไบต์ และ \(10^{30}\) ไบต์ ตามลำดับ?`,
    choices: [
      String.raw`เลือก Data Lakehouse (ผสานจุดเด่นของ Data Warehouse และ Data Lake) โดย \(10^{27}\) ไบต์ คือ Ronnabyte (RB) และ \(10^{30}\) ไบต์ คือ Quettabyte (QB)`,
      String.raw`เลือก Data Warehouse แบบดั้งเดิมเพียงอย่างเดียว โดย \(10^{27}\) ไบต์ คือ Zettabyte (ZB) และ \(10^{30}\) ไบต์ คือ Yottabyte (YB)`,
      String.raw`เลือก Data Lake เพราะเก็บได้เฉพาะตาราง SQL ที่มี Schema ตายตัวเท่านั้น โดย \(10^{27}\) ไบต์ คือ Quettabyte (QB) และ \(10^{30}\) ไบต์ คือ Ronnabyte (RB)`,
      String.raw`เลือก Relational Filing Cabinet โดย \(10^{27}\) ไบต์ คือ Exabyte (EB) และ \(10^{30}\) ไบต์ คือ Petabyte (PB)`
    ],
    answerIndex: 0,
    explanation: String.raw`Data Warehouse เปรียบเสมือนตู้เก็บเอกสารที่มีโครงสร้างชัดเจน (Structured tables), Data Lake เปรียบเสมือนห้องโถงเปิดขนาดใหญ่สำหรับเก็บข้อมูลดิบหลากหลายรูปแบบ (Unstructured / Multi-format) และ Data Lakehouse คือการรวมความสามารถของทั้งสองระบบเข้าด้วยกัน ส่วนหน่วยวัดข้อมูลมาตรฐานใหม่ (ปี 2022) คือ Ronnabyte (\(\text{RB} = 10^{27}\) bytes) และ Quettabyte (\(\text{QB} = 10^{30}\) bytes) ในขณะที่ Zettabyte คือ \(10^{21}\) bytes`
  },
  {
    id: "q-m2-10",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`กำหนดกฎการประมาณค่าโทเคนของภาษาอังกฤษคือ \(1\text{ token} \approx 0.75\text{ words}\) (หรือ \(100\text{ tokens} \approx 75\text{ words}\)) หากโมเดล LLM มีขีดจำกัด Context Window รวมสูงสุดเท่ากับ \(8{,}000\text{ tokens}\) และผู้ใช้ส่ง System Prompt ความยาว \(300\) คำ พร้อมแนบเอกสารภาษาอังกฤษอีก \(4{,}500\) คำ เข้าไปพร้อมกัน โมเดลจะสามารถสร้างคำตอบขาออก (Output) ได้สูงสุดกี่โทเคน และคิดเป็นประมาณกี่คำ?`,
    choices: [
      String.raw`เหลือ Output สูงสุด \(4{,}400\text{ tokens}\) (ประมาณ \(3{,}300\) คำ)`,
      String.raw`เหลือ Output สูงสุด \(3{,}200\text{ tokens}\) (ประมาณ \(2{,}400\) คำ)`,
      String.raw`เหลือ Output สูงสุด \(1{,}600\text{ tokens}\) (ประมาณ \(1{,}200\) คำ)`,
      String.raw`เหลือ Output สูงสุด \(8{,}000\text{ tokens}\) เต็มจำนวน เพราะ Context Window นับเฉพาะฝั่ง Output เท่านั้น`
    ],
    answerIndex: 2,
    explanation: String.raw`จำนวนคำขาเข้ารวม \(= 300 + 4{,}500 = 4{,}800\) คำ แปลงเป็น Input Tokens ได้ \(\frac{4{,}800}{0.75} = 6{,}400\text{ tokens}\) เนื่องจากขีดจำกัด Context Window คิดรวมทั้ง \(\text{Input Tokens} + \text{Output Tokens}\) จึงเหลือพื้นที่สำหรับ Output สูงสุด \(= 8{,}000 - 6{,}400 = 1{,}600\text{ tokens}\) ซึ่งแปลงกลับเป็นจำนวนคำได้ประมาณ \(1{,}600 \times 0.75 = 1{,}200\) คำ`
  },
  {
    id: "q-m2-11",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดเรียงลำดับการวิเคราะห์ข้อมูล 4 ระดับ (4 Levels of Analytics) จาก Hindsight ไปสู่ Foresight ที่สร้างมูลค่าทางธุรกิจสูงสุดได้ถูกต้อง พร้อมระบุความแตกต่างระหว่าง Alignment กับ Guardrails ในระบบ GenAI ได้แม่นยำ?`,
    choices: [
      String.raw`Diagnostic \(\to\) Descriptive \(\to\) Prescriptive \(\to\) Predictive; โดย Alignment คือกฎจำกัดสิทธิ์การเข้าถึง API ทางเทคนิค`,
      String.raw`Predictive \(\to\) Descriptive \(\to\) Diagnostic \(\to\) Prescriptive; โดย Guardrails คือการฝึกโมเดลให้มีค่านิยมทางจริยธรรมตรงกับมนุษย์`,
      String.raw`Descriptive \(\to\) Predictive \(\to\) Diagnostic \(\to\) Cognitive; โดย Alignment และ Guardrails มีความหมายเหมือนกันทุกประการ`,
      String.raw`Descriptive (เกิดอะไรขึ้น) \(\to\) Diagnostic (ทำไมจึงเกิด) \(\to\) Predictive (จะเกิดอะไรขึ้นต่อไป) \(\to\) Prescriptive (เราควรตัดสินใจลงมือทำอย่างไร); โดย Alignment คือการปรับพฤติกรรมโมเดลให้สอดคล้องกับคุณค่าและเจตนารมณ์ของมนุษย์ ส่วน Guardrails คือกฎและตัวกรองความปลอดภัยทางเทคนิคที่ควบคุมขอบเขตการใช้งาน`
    ],
    answerIndex: 3,
    explanation: String.raw`4 ระดับของ Analytics เรียงตามความซับซ้อนและคุณค่าทางธุรกิจจากน้อยไปมากคือ: (1) Descriptive (What happened?), (2) Diagnostic (Why did it happen?), (3) Predictive (What will happen?) และ (4) Prescriptive (How should we act? — ให้คุณค่าสูงสุด) ส่วนในงาน GenAI นั้น Alignment เน้นการจูนเป้าหมายและจริยธรรมของโมเดลให้ตรงกับคุณค่าของมนุษย์ ในขณะที่ Guardrails คือกฎ/กลไกควบคุมด้านเทคนิคและความปลอดภัยป้องกันผลลัพธ์ต้องห้าม`
  },
  {
    id: "q-m2-12",
    moduleId: "m2",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ข้อใดระบุเหตุการณ์สำคัญในประวัติศาสตร์ AI และความแตกต่างระหว่าง Agent Function กับ Agent Program ได้ถูกต้อง?`,
    choices: [
      String.raw`คำว่า 'Artificial Intelligence' บัญญัติขึ้นในปี 1943 โดย McCulloch & Pitts และ Agent Function คือซอร์สโค้ดภาษา Python ที่รันอยู่บนฮาร์ดแวร์จริง`,
      String.raw`คำว่า 'Artificial Intelligence' บัญญัติขึ้นในการประชุม Dartmouth Workshop ปี 1956 (John McCarthy & Claude Shannon), จุดเปลี่ยน Deep Learning บน GPU คือ AlexNet ปี 2012 และ Agent Function คือฟังก์ชันทางคณิตศาสตร์เชิงนามธรรมที่จับคู่ลำดับการรับรู้ไปสู่การกระทำ (\(f: \mathcal{P}^* \to \mathcal{A}\)) ส่วน Agent Program คือโปรแกรมจริงที่นำฟังก์ชันนั้นไปรันบนสถาปัตยกรรมทางกายภาพ`,
      String.raw`IBM Deep Blue เอาชนะแชมป์โลกหมากรุกในปี 1997 ด้วยสถาปัตยกรรม Transformer LLM และ ELIZA (1966) คือหุ่นยนต์เดินสองขาตัวแรกของโลก`,
      String.raw`รางวัล Turing Award ปี 2018 มอบให้แก่ Alan Turing, Charles Babbage และ Ada Lovelace สำหรับการประดิษฐ์ TPU รุ่นแรก`
    ],
    answerIndex: 1,
    explanation: String.raw`ไทม์ไลน์สำคัญ: ปี 1950 Alan Turing เสนอ Turing Test, ปี 1956 Dartmouth Summer Workshop (John McCarthy & Claude Shannon) บัญญัติคำว่า Artificial Intelligence, ปี 1966 ELIZA แชตบอตนักจิตบำบัด, ปี 1997 IBM Deep Blue (Goal-based search) ชนะ Kasparov, ปี 2012 AlexNet + NVIDIA GPUs จุดประกายยุค Deep Learning และปี 2018 Hinton, LeCun, Bengio ได้รับรางวัล Turing Award นอกจากนี้ Agent Function คือนิยามเชิงนามธรรม \(f: \mathcal{P}^* \to \mathcal{A}\) ส่วน Agent Program คือโค้ดรูปธรรมที่ทำงานบนเครื่องจริง`
  },

  // =========================================================================
  // MODULE 3: AI Search & Adversarial Search (Aj. Chakarida) — 12 Qs
  // Answer indices target: [3, 1, 2, 0, 2, 1, 3, 0, 1, 2, 0, 3]
  // =========================================================================
  {
    id: "q-m3-01",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ในการจัดรูปปัญหาการค้นหา (Search Problem Formulation) โครงสร้างข้อมูลของแต่ละโหนด (Node Data Structure) ต้องเก็บข้อมูลพื้นฐาน 4 ส่วนใด และชุด Explored Set มีบทบาทสำคัญอย่างไร?`,
    choices: [
      String.raw`เก็บ (initial state, goal test, heuristic, utility) และ Explored Set ทำหน้าที่เรียงลำดับโหนดตามค่าใช้จ่ายจากมากไปน้อย`,
      String.raw`เก็บ (state, children list, alpha, beta) และ Explored Set ทำหน้าที่ตัดกิ่งของคู่ต่อสู้ในเกมหมากรุกเท่านั้น`,
      String.raw`เก็บ (sensor, actuator, environment, reward) และ Explored Set คือชุดของโหนดที่กำลังรอถูกขยายเป็นลำดับถัดไป`,
      String.raw`เก็บ (state, parent, action, path cost \(g(n)\)) เพื่อย้อนรอยเส้นทางคำตอบจากเป้าหมายกลับสู่จุดเริ่มต้นได้ และ Explored Set เก็บสถานะที่เคยสำรวจไปแล้วเพื่อป้องกันการวนลูปไม่รู้จบ (Infinite Loop) ในกราฟที่มีวัฏจักร`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามโน้ต AI Search (Harvard CS50AI) โครงสร้างข้อมูลของโหนดหนึ่งตัวประกอบด้วย 4 ฟิลด์คือ: (1) state (สถานะปัจจุบัน), (2) parent (โหนดแม่ที่ใช้เดินมาถึงโหนดนี้), (3) action (การกระทำที่ใช้เปลี่ยนจากแม่มาสู่โหนดนี้) และ (4) path cost \(g(n)\) (ต้นทุนสะสมจากจุดเริ่มต้น) โดย Frontier เก็บโหนดที่รอการขยาย ส่วน Explored Set เก็บสถานะที่ตรวจไปแล้วเพื่อไม่ให้เดินกลับไปซ้ำจนเกิดลูปไม่รู้จบ`
  },
  {
    id: "q-m3-02",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในโจทย์คลาสสิก Die Hard 3 Water Jug Riddle มีถังน้ำเปล่าขนาด \(5\) แกลลอน และ \(3\) แกลลอน เริ่มต้นที่สถานะ \((0, 0)\) โดยต้องการตวงน้ำให้เหลือในถังใบใหญ่เท่ากับ \(4\) แกลลอนพอดี ลำดับการเปลี่ยนสถานะ \((x, y)\) ในข้อใดถูกต้องตามกฎการตวงน้ำและใช้จำนวนครั้งของการกระทำน้อยที่สุด?`,
    choices: [
      String.raw`\((0,0) \to (0,3) \to (3,0) \to (3,3) \to (5,1) \to (4,3)\) รวม 5 ขั้นตอน`,
      String.raw`\((0,0) \to (5,0) \to (2,3) \to (2,0) \to (0,2) \to (5,2) \to (4,3)\) รวม 6 ขั้นตอน`,
      String.raw`\((0,0) \to (5,0) \to (5,3) \to (2,3) \to (2,0) \to (4,0)\) รวม 5 ขั้นตอน`,
      String.raw`\((0,0) \to (0,3) \to (3,0) \to (0,3) \to (5,0) \to (4,1)\) รวม 5 ขั้นตอน`
    ],
    answerIndex: 1,
    explanation: String.raw`ลำดับคำตอบที่ถูกต้องตามที่อาจารย์แสดงในคาบเรียนคือ: เริ่ม \((0,0)\) \(\xrightarrow{\text{เติมเต็มถัง 5}}\) \((5,0)\) \(\xrightarrow{\text{เทใส่ถัง 3 จนเต็ม}}\) \((2,3)\) \(\xrightarrow{\text{เทถัง 3 ทิ้ง}}\) \((2,0)\) \(\xrightarrow{\text{เทน้ำ 2 แกลลอนไปถัง 3}}\) \((0,2)\) \(\xrightarrow{\text{เติมเต็มถัง 5}}\) \((5,2)\) \(\xrightarrow{\text{เทเติมถัง 3 ที่ขาดอีก 1 แกลลอน}}\) \((4,3)\) รวมทั้งสิ้น 6 ขั้นตอน (ตัวเลือกอื่นมีขั้นที่ผิดกฎการตวงน้ำ เช่น \((5,1) \to (4,3)\) หรือ \((2,0) \to (4,0)\) ซึ่งทำไม่ได้จริงโดยไม่มีขีดบอกระดับ)`
  },
  {
    id: "q-m3-03",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดเปรียบเทียบอัลกอริทึมการค้นหาแบบไม่มีข้อมูลชี้นำ (Uninformed Search) ระหว่าง Depth-First Search (DFS) และ Breadth-First Search (BFS) ได้ถูกต้องครบถ้วน?`,
    choices: [
      String.raw`DFS ใช้ Queue (FIFO) จึงการันตีคำตอบที่สั้นที่สุดเสมอ ส่วน BFS ใช้ Stack (LIFO) จึงประหยัดหน่วยความจำมากกว่า`,
      String.raw`ทั้ง DFS และ BFS การันตีว่าจะได้ Optimal Solution เสมอในทุกกราฟ แม้แต่ละเส้นเชื่อมจะมีค่าใช้จ่าย (Step Cost) ไม่เท่ากันก็ตาม`,
      String.raw`DFS จัดการ Frontier แบบ Stack (LIFO) ใช้หน่วยความจำน้อย \(O(bm)\) แต่ไม่การันตีความเหมาะสมที่สุด (Not Optimal) ส่วน BFS จัดการ Frontier แบบ Queue (FIFO) ขยายทีละระดับชั้น การันตี Optimal Solution เมื่อทุกก้าวมี Step Cost เท่ากัน แต่ใช้หน่วยความจำสูง \(O(b^d)\)`,
      String.raw`BFS ไม่สามารถหาคำตอบพบได้ (Incomplete) หากรหัสต้นไม้มีปัจจัยการแตกแขนง \(b\) เป็นค่าจำกัด`
    ],
    answerIndex: 2,
    explanation: String.raw`DFS ใช้โครงสร้าง Stack (LIFO: ดึงโหนดใหม่ล่าสุดออกก่อน) มีจุดเด่นคือประหยัดหน่วยความจำ \(O(bm)\) แต่อาจได้เส้นทางอ้อมที่ไม่ Optimal; ในขณะที่ BFS ใช้โครงสร้าง Queue (FIFO: ดึงโหนดเก่าสุดที่ระดับตื้นสุดออกก่อน) มีคุณสมบัติ Complete (เมื่อ \(b\) จำกัด) และ Optimal (เมื่อ Step Cost ทุกก้าวเท่ากัน) แต่แลกมาด้วยการใช้หน่วยความจำมหาศาลระดับ \(O(b^d)\)`
  },
  {
    id: "q-m3-04",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในปัญหาเกมเลื่อนตัวเลข 15-Puzzle (ตารางขนาด \(4 \times 4\) ที่มีตัวเลข 1 ถึง 15 และช่องว่าง 1 ช่อง) จำนวนการกระทำที่ถูกต้องตามกฎ \(\text{Actions}(s)\) เมื่อช่องว่างอยู่ที่มุมกระดาน ที่ขอบด้านข้าง (ที่ไม่ใช่มุม) และที่กลางกระดาน มีค่ากี่รูปแบบตามลำดับ และจำนวนสถานะกระดานที่เข้าถึงได้ทั้งหมดจากสถานะเริ่มต้นหนึ่งๆ มีค่าเท่าใด?`,
    choices: [
      String.raw`มุม = \(2\) รูปแบบ, ขอบด้านข้าง = \(3\) รูปแบบ, กลางกระดาน = \(4\) รูปแบบ และมีสถานะที่เข้าถึงได้ทั้งหมด \(\frac{16!}{2}\) สถานะ`,
      String.raw`มุม = \(3\) รูปแบบ, ขอบด้านข้าง = \(4\) รูปแบบ, กลางกระดาน = \(8\) รูปแบบ และมีสถานะที่เข้าถึงได้ทั้งหมด \(16!\) สถานะ`,
      String.raw`มุม = \(2\) รูปแบบ, ขอบด้านข้าง = \(3\) รูปแบบ, กลางกระดาน = \(4\) รูปแบบ และมีสถานะที่เข้าถึงได้ทั้งหมด \(15^2 = 225\) สถานะ`,
      String.raw`มุม = \(1\) รูปแบบ, ขอบด้านข้าง = \(2\) รูปแบบ, กลางกระดาน = \(4\) รูปแบบ และมีสถานะที่เข้าถึงได้ทั้งหมด \(\frac{15!}{2}\) สถานะ`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามเอกสารประกอบ Lecture 9 (AI Search Notes หน้า 2–3): ในเกม 15-Puzzle บนตาราง \(4 \times 4\) หากช่องว่างอยู่มุมกระดานจะเลื่อนแผ่นป้ายได้ \(2\) ทิศทาง, อยู่ชิดขอบด้านข้างเลื่อนได้ \(3\) ทิศทาง และอยู่บริเวณกลางกระดานเลื่อนได้ \(4\) ทิศทาง โดยมีจำนวนโครงแบบของกระดานที่สามารถเลื่อนไปถึงได้จากสถานะตั้งต้นเท่ากับ \(\frac{16!}{2}\) สถานะ (เนื่องจากความสมมาตรเชิง Parity ครึ่งหนึ่งของ \(16!\))`
  },
  {
    id: "q-m3-05",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`หุ่นยนต์เคลื่อนที่บนตารางพิกัดฉาก (เดินได้เฉพาะแนวตั้งและแนวนอน ก้าวละ 1 หน่วย) มุ่งหน้าไปยังเป้าหมาย \(G = (6, 2)\) โดยใช้ Manhattan Distance \(h(n) = |x_n - x_G| + |y_n - y_G|\) ขณะนี้ใน Frontier มีโหนดรอขยาย 3 โหนด ได้แก่: โหนด \(A\) ที่พิกัด \((3, 1)\) มีต้นทุนสะสม \(g(A) = 2\), โหนด \(B\) ที่พิกัด \((4, 2)\) มีต้นทุนสะสม \(g(B) = 6\) และโหนด \(C\) ที่พิกัด \((2, 2)\) มีต้นทุนสะสม \(g(C) = 3\) อัลกอริทึม Greedy Best-First Search และ A* Search จะเลือกขยายโหนดใดเป็นลำดับถัดไปตามลำดับ?`,
    choices: [
      String.raw`Greedy Best-First เลือกขยายโหนด \(A\) และ A* Search เลือกขยายโหนด \(B\)`,
      String.raw`ทั้ง Greedy Best-First และ A* Search เลือกขยายโหนด \(B\) เหมือนกัน`,
      String.raw`Greedy Best-First เลือกขยายโหนด \(B\) (เพราะ \(h(B)=2\) ต่ำสุด) ส่วน A* Search เลือกขยายโหนด \(A\) (เพราะ \(f(A)=g(A)+h(A)=6\) ต่ำสุด)`,
      String.raw`Greedy Best-First เลือกขยายโหนด \(C\) และ A* Search เลือกขยายโหนด \(A\)`
    ],
    answerIndex: 2,
    explanation: String.raw`คำนวณค่า Manhattan Heuristic ไปยัง \(G=(6,2)\):
\(h(A) = |3-6| + |1-2| = 3 + 1 = 4 \implies f(A) = g(A) + h(A) = 2 + 4 = 6\)
\(h(B) = |4-6| + |2-2| = 2 + 0 = 2 \implies f(B) = g(B) + h(B) = 6 + 2 = 8\)
\(h(C) = |2-6| + |2-2| = 4 + 0 = 4 \implies f(C) = g(C) + h(C) = 3 + 4 = 7\)
Greedy Best-First พิจารณาเฉพาะค่า \(h(n)\) ที่น้อยที่สุด จึงเลือก \(B\) (\(h=2\)) แม้จะเดินอ้อมมาไกลแล้วก็ตาม ส่วน A* พิจารณาค่า \(f(n) = g(n) + h(n)\) ที่น้อยที่สุด จึงเลือก \(A\) (\(f=6\))`
  },
  {
    id: "q-m3-06",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`พิจารณากราฟระบุทิศทางที่มีเส้นเชื่อมและต้นทุนจริงดังนี้: \(A \xrightarrow{3} B\), \(B \xrightarrow{4} G\) และทางตรง \(A \xrightarrow{6} G\) (โดย \(G\) คือโหนดเป้าหมาย) หากนักศึกษาออกแบบฟังก์ชันฮิวริสติกกำหนดให้ \(h(A) = 6\), \(h(B) = 2\) และ \(h(G) = 0\) ข้อใดสรุปคุณสมบัติ Admissibility และ Consistency (Monotonicity) ของฟังก์ชัน \(h\) นี้ได้ถูกต้อง?`,
    choices: [
      String.raw`\(h\) ไม่เป็น Admissible เพราะ \(h(A) = 6\) ประเมินสูงกว่าต้นทุนจริงบนเส้นทางผ่าน \(B\)`,
      String.raw`\(h\) เป็น Admissible (ไม่ประเมินเกินต้นทุนต่ำสุดจริงในทุกโหนด) แต่ไม่เป็น Consistent เพราะบนเส้นเชื่อม \(A \to B\) ค่า \(h(A) = 6 > h(B) + c(A,B) = 2 + 3 = 5\)`,
      String.raw`\(h\) เป็นทั้ง Admissible และ Consistent จึงรับประกันความเหมาะสมที่สุดของ A* แบบ Graph Search ทุกประการ`,
      String.raw`\(h\) เป็น Consistent แต่ไม่เป็น Admissible เพราะ \(h(B) = 2\) มีค่าน้อยกว่าต้นทุนจริง \(h^*(B) = 4\)`
    ],
    answerIndex: 1,
    explanation: String.raw`หาต้นทุนต่ำสุดจริง \(h^*(n)\) ไปยัง \(G\): จาก \(B\) ไป \(G\) มีทางเดียวคือ \(h^*(B) = 4\); จาก \(A\) ไป \(G\) ไปทางตรงใช้ \(6\) และผ่าน \(B\) ใช้ \(3+4=7\) ดังนั้น \(h^*(A) = \min(6, 7) = 6\) และ \(h^*(G)=0\)
ตรวจสอบ Admissible (\(0 \le h(n) \le h^*(n)\)): \(h(A)=6 \le 6\), \(h(B)=2 \le 4\), \(h(G)=0 \le 0\) เป็นจริงทุกโหนด จึงเป็น Admissible!
ตรวจสอบ Consistent (\(h(n) \le h(n') + c(n,n')\)): บนเส้นเชื่อม \(A \xrightarrow{3} B\) ต้องได้ \(h(A) \le h(B) + 3\) แต่ \(6 \le 2 + 3 = 5\) เป็นเท็จ! ดังนั้น \(h\) จึงเป็น Admissible แต่ไม่เป็น Consistent`
  },
  {
    id: "q-m3-07",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ในอัลกอริทึม Minimax สำหรับการค้นหาแบบมีคู่ต่อสู้ (Adversarial Search) เช่น เกม Tic-Tac-Toe ฟังก์ชัน \(\text{Terminal}(s)\) และ \(\text{Utility}(s)\) ทำหน้าที่อะไร และผู้เล่นสองฝ่ายตัดสินใจอย่างไร?`,
    choices: [
      String.raw`\(\text{Terminal}(s)\) คืนค่ารายการช่องว่างที่เดินได้ทั้งหมด ส่วน \(\text{Utility}(s)\) นับจำนวนตาที่เดินผ่านมาแล้ว`,
      String.raw`ทั้งฝ่าย MAX และฝ่าย MIN ต่างพยายามเลือกการกระทำที่ทำให้ค่า \(\text{Utility}(s)\) มีค่าสูงสุด (\(+1\)) เหมือนกัน`,
      String.raw`ฝ่าย MAX จะเรียกใช้ฟังก์ชัน Max-Value ของตาถัดไปซ้ำเสมอโดยไม่ต้องจำลองการตัดสินใจของฝ่าย MIN`,
      String.raw`\(\text{Terminal}(s)\) ตรวจสอบว่าเกมจบลงหรือยัง (ชนะ/แพ้/เสมอ) ส่วน \(\text{Utility}(s)\) คืนค่าคะแนนผลลัพธ์เมื่อเกมจบ (\(+1\) เมื่อ MAX ชนะ, \(0\) เมื่อเสมอ, \(-1\) เมื่อ MIN ชนะ) โดย MAX เลือกตาเดินที่ให้ค่าสูงสุดจากผลตอบสนองของ MIN-Value และ MIN เลือกตาเดินที่กดค่าให้ต่ำสุดจากผลตอบสนองของ MAX-Value`
    ],
    answerIndex: 3,
    explanation: String.raw`องค์ประกอบทางการของ Minimax ประกอบด้วย \(S_0\), \(\text{Players}(s)\), \(\text{Actions}(s)\), \(\text{Result}(s,a)\), \(\text{Terminal}(s)\) (คืนค่า True เมื่อเกมจบ) และ \(\text{Utility}(s)\) (ให้คะแนนตัวเลขของสถานะจบเกม เช่น \(-1, 0, +1\)) โดยผู้เล่น MAX เลือก Action ที่ให้ค่าสูงสุดของ \(\text{Min-Value}(\text{Result}(s,a))\) และผู้เล่น MIN เลือก Action ที่ให้ค่าต่ำสุดของ \(\text{Max-Value}(\text{Result}(s,a))\)`
  },
  {
    id: "q-m3-08",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`พิจารณาต้นไม้เกม Minimax ความลึก 2 ระดับ โดยโหนดรากเป็นตาเดินของผู้เล่น MAX ซึ่งสามารถเลือกเดินไปยังโหนดลูก 3 โหนดของผู้เล่น MIN ได้แก่ \(B_1, B_2\) และ \(B_3\) หากโหนดใบ (Terminal Utility) ใต้ \(B_1\) มีค่า \((6, 12, 8)\), ใต้ \(B_2\) มีค่า \((4, 9, 2)\) และใต้ \(B_3\) มีค่า \((7, 5, 11)\) ค่า Minimax ที่โหนดรากมีค่าเท่าใด และ MAX ควรเลือกเดินไปทางใด?`,
    choices: [
      String.raw`ค่าที่โหนดรากเท่ากับ \(6\) โดย MAX เลือกเดินไปยังกิ่ง \(B_1\)`,
      String.raw`ค่าที่โหนดรากเท่ากับ \(12\) โดย MAX เลือกเดินไปยังกิ่ง \(B_1\)`,
      String.raw`ค่าที่โหนดรากเท่ากับ \(11\) โดย MAX เลือกเดินไปยังกิ่ง \(B_3\)`,
      String.raw`ค่าที่โหนดรากเท่ากับ \(2\) โดย MAX เลือกเดินไปยังกิ่ง \(B_2\)`
    ],
    answerIndex: 0,
    explanation: String.raw`ในระดับของ MIN ผู้เล่นคู่ต่อสู้จะเลือกค่าต่ำสุดในแต่ละกิ่งย่อย:
ค่าของ \(B_1 = \min(6, 12, 8) = 6\)
ค่าของ \(B_2 = \min(4, 9, 2) = 2\)
ค่าของ \(B_3 = \min(7, 5, 11) = 5\)
จากนั้นที่โหนดราก ผู้เล่น MAX จะเลือกค่าสูงสุดจากโหนดลูกทั้งสาม: \(\max(6, 2, 5) = 6\) ดังนั้น MAX จึงเลือกเดินไปยังกิ่ง \(B_1\)`
  },
  {
    id: "q-m3-09",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`พิจารณาต้นไม้เกมที่มีโหนดรากเป็น MAX และมีโหนดลูกระดับถัดไปเป็น MIN จำนวน 3 โหนด (\(B_1, B_2, B_3\)) โดยแต่ละโหนด MIN มีโหนดใบ 3 ใบ (รวมทั้งหมด 9 ใบ) เรียงลำดับการสำรวจจากซ้ายไปขวาดังนี้: \(B_1 = [5, 9, 6]\), \(B_2 = [8, 3, 10]\) และ \(B_3 = [4, 1, 7]\) หากใช้อัลกอริทึม Alpha-Beta Pruning จะมีโหนดใบที่ถูกตัดทิ้ง (Pruned / ไม่ต้องเปิดดูค่า) ทั้งหมดกี่ใบ และค่าที่โหนดรากเป็นเท่าใด?`,
    choices: [
      String.raw`ตัดโหนดใบทิ้ง 2 ใบ และค่าที่โหนดรากเท่ากับ \(5\)`,
      String.raw`ตัดโหนดใบทิ้ง 3 ใบ (ใบที่สามของ \(B_2\) จำนวน 1 ใบ และสองใบหลังของ \(B_3\) จำนวน 2 ใบ) และค่าที่โหนดรากเท่ากับ \(5\)`,
      String.raw`ตัดโหนดใบทิ้ง 4 ใบ และค่าที่โหนดรากเท่ากับ \(8\)`,
      String.raw`ตัดโหนดใบทิ้ง 1 ใบ (เฉพาะใบสุดท้ายของ \(B_3\)) และค่าที่โหนดรากเท่ากับ \(5\)`
    ],
    answerIndex: 1,
    explanation: String.raw`ไล่ตามลำดับจากซ้ายไปขวา:
1. สำรวจกิ่ง \(B_1\) (MIN) ครบทั้ง 3 ใบ: \(\min(5, 9, 6) = 5\) ทำให้ราก MAX การันตีค่าอย่างน้อย \(\alpha = 5\)
2. สำรวจกิ่ง \(B_2\) (MIN): เปิดใบแรกได้ \(8\) (ยังมากกว่า \(5\) จึงต้องดูต่อ) เปิดใบที่สองได้ \(3\) ทำให้ค่าของ \(B_2 \le 3\) ซึ่งน้อยกว่า \(\alpha = 5\) แน่นอน MAX จึงไม่มีวันเลือก \(B_2\) \(\implies\) ตัดทิ้งใบที่สาม (\(10\)) จำนวน 1 ใบ!
3. สำรวจกิ่ง \(B_3\) (MIN): เปิดใบแรกได้ \(4\) ทำให้ค่าของ \(B_3 \le 4 < \alpha = 5\) ทันที \(\implies\) ตัดทิ้งทั้งสองใบที่เหลือ (\(1\) และ \(7\)) จำนวน 2 ใบ!
สรุป: ตัดโหนดใบทิ้งรวม \(1 + 2 = 3\) ใบ และได้ค่าคำตอบที่โหนดรากเท่ากับ \(5\) เท่ากับ Minimax เต็มรูปทุกประการ`
  },
  {
    id: "q-m3-10",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`เพราะเหตุใดโปรแกรมเล่นหมากรุกสากลจึงไม่สามารถรัน Minimax แบบค้นหาจนถึงสถานะจบเกม (\(\text{Terminal}(s)\)) เหมือนเกม Tic-Tac-Toe ได้ และเทคนิค Depth-Limited Minimax แก้ปัญหานี้อย่างไร?`,
    choices: [
      String.raw`เพราะหมากรุกเป็นเกมแบบ Stochastic ที่มีการทอยลูกเต๋า จึงต้องเปลี่ยนไปใช้ Breadth-First Search แทน`,
      String.raw`เพราะหมากรุกเป็นสภาพแวดล้อมแบบ Partially Observable ที่มองไม่เห็นตัวหมากของคู่ต่อสู้บนกระดาน`,
      String.raw`เพราะจำนวนเกมที่เป็นไปได้ในหมากรุกมีมหาศาลระดับ \(\sim 10^{29{,}000}\) (เทียบกับ Tic-Tac-Toe ที่มีเพียง \(255{,}168\) เกม) Depth-Limited Minimax จึงหยุดค้นหาเมื่อครบจำนวนตากำหนดล่วงหน้า แล้วใช้ Evaluation Function ประมาณค่า Expected Utility ของสถานะกระดานที่ยังไม่จบเกม`,
      String.raw`เพราะ Alpha-Beta Pruning ทำให้คำตอบของหมากรุกผิดเพี้ยนไปจากเดิม จึงต้องสุ่มตัดความลึกโดยไม่ประเมินคะแนนกระดาน`
    ],
    answerIndex: 2,
    explanation: String.raw`Tic-Tac-Toe มีจำนวนเกมที่เป็นไปได้ทั้งหมดเพียง \(255{,}168\) รูปแบบ จึงค้นหาจนถึงจุดจบเกมได้สบาย แต่หมากรุกสากลมีปริภูมิสถานะ/เกมที่เป็นไปได้สูงถึงราว \(10^{29{,}000}\) จึงเป็นไปไม่ได้ในทางปฏิบัติที่จะค้นหาจนถึง \(\text{Terminal}(s)\) เทคนิค Depth-Limited Minimax จึงจำกัดความลึกของการมองล่วงหน้าไว้ที่ \(d\) ตา แล้วเรียกใช้ Evaluation Function (เช่น คำนวณจากมูลค่าตัวหมากและตำแหน่งการคุมพื้นที่) เพื่อประมาณค่าอรรถประโยชน์คาดหวังของกระดาน ณ จุดนั้น`
  },
  {
    id: "q-m3-11",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`วิศวกรต้องการสร้างระบบนำทางบนแผนที่ถนนจริง ซึ่งแต่ละช่วงถนนมีระยะทางและเวลาเดินทาง (Step Cost) ไม่เท่ากัน และต้องการรับประกันว่าจะได้เส้นทางที่เร็วที่สุด (Optimal Solution) โดยสำรวจโหนดให้น้อยที่สุดเท่าที่ทำได้ ควรเลือกอัลกอริทึมใดพร้อมเงื่อนไขใด?`,
    choices: [
      String.raw`ใช้ A* Search แบบ Graph Search ร่วมกับฟังก์ชันฮิวริสติก \(h(n)\) เช่น ระยะทางเส้นตรงไปสู่จุดหมาย (ไม่เดินเกินเวลาเดินทางจริง) ที่มีคุณสมบัติทั้ง Admissible และ Consistent`,
      String.raw`ใช้ Breadth-First Search (BFS) เพราะการันตีเส้นทางที่ต้นทุนรวมต่ำที่สุดเสมอแม้แต่ละเส้นถนนจะมีระยะทางไม่เท่ากัน`,
      String.raw`ใช้ Greedy Best-First Search ร่วมกับ \(h(n)\) ที่คูณค่าคงที่ \(100\) เท่า เพื่อให้พุ่งเข้าหาเป้าหมายและได้เส้นทางที่สั้นที่สุดเสมอ`,
      String.raw`ใช้ Depth-First Search (DFS) โดยไม่ต้องมี Explored Set เพื่อประหยัดแรมของอุปกรณ์นำทาง`
    ],
    answerIndex: 0,
    explanation: String.raw`เมื่อแต่ละเส้นเชื่อมมี Step Cost ไม่เท่ากัน BFS จะไม่ได้การันตีต้นทุนรวมต่ำสุดอีกต่อไป (การันตีเพียงจำนวนช่วงถนนน้อยที่สุด) และ Greedy Best-First ไม่การันตีความเหมาะสมที่สุด ส่วนการค้นหาบนกราฟถนนจริงที่ได้คำตอบ Optimal อย่างมีประสิทธิภาพคือ A* Search (\(f(n)=g(n)+h(n)\)) โดยที่ \(h(n)\) ต้องไม่ประเมินเกินความจริง (Admissible) และสอดคล้องกับอสมการสามเหลี่ยม (Consistent)`
  },
  {
    id: "q-m3-12",
    moduleId: "m3",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`ข้อใดกล่าวถูกต้องเกี่ยวกับการเขียนโปรแกรมจัดการ Frontier ในภาษา Python (ตามโค้ดตัวอย่าง CS50AI) และผลกระทบของการทำ Alpha-Beta Pruning?`,
    choices: [
      String.raw`การดึงโหนดด้วยคำสั่ง self.frontier[0] คือการทำงานแบบ Stack (LIFO) สำหรับ DFS และการทำ Alpha-Beta Pruning จะได้คำตอบเป็นค่าประมาณที่อาจต่างจาก Minimax เล็กน้อย`,
      String.raw`การดึงโหนดด้วยคำสั่ง self.frontier[-1] คือการทำงานแบบ Queue (FIFO) สำหรับ BFS และประสิทธิภาพของ Alpha-Beta Pruning ไม่ขึ้นกับลำดับการเรียงกิ่งเลย`,
      String.raw`ทั้ง DFS และ BFS ต้องดึงโหนดออกจากตำแหน่งตรงกลางของลิสต์เสมอเพื่อให้เวลาทำงานเป็น \(O(1)\)`,
      String.raw`การดึงสมาชิกตัวท้ายสุด self.frontier[-1] คือ Stack (LIFO) สำหรับ DFS ส่วนการดึงสมาชิกตัวแรกสุด self.frontier[0] คือ Queue (FIFO) สำหรับ BFS และ Alpha-Beta Pruning จะให้ผลลัพธ์การตัดสินใจที่เหมือนกับ Minimax ต้นฉบับทุกประการเพียงแต่ประหยัดเวลาคำนวณลง`
    ],
    answerIndex: 3,
    explanation: String.raw`ในโค้ด CS50AI คลาส StackFrontier (DFS) ดึงโหนดหลังสุดที่เพิ่งเพิ่มเข้ามาด้วย self.frontier[-1] (LIFO) ส่วนคลาส QueueFrontier (BFS) สืบทอดมาแล้วเปลี่ยนไปดึงโหนดแรกสุดด้วย self.frontier[0] (FIFO) สำหรับ Alpha-Beta Pruning นั้นเป็นเทคนิคการเพิ่มประสิทธิภาพที่ตัดเฉพาะกิ่งที่พิสูจน์ได้ทางคณิตศาสตร์แล้วว่าไม่มีทางถูกเลือก จึงได้คำตอบสุดท้ายตรงกับ Minimax ดั้งเดิม \(100\%\) เสมอ`
  },

  // =========================================================================
  // MODULE 4: Intro to Machine Learning (Aj. Chakarida) — 12 Qs
  // Answer indices target: [0, 2, 1, 3, 0, 3, 2, 1, 3, 1, 2, 0]
  // =========================================================================
  {
    id: "q-m4-01",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ตามคำนิยามทางการของ Tom Mitchell โปรแกรมคอมพิวเตอร์ถือว่าเกิดการเรียนรู้ (Machine Learning) เมื่อใด และงานวิจัยของ Minsky & Papert ในปี 1969 ส่งผลกระทบสำคัญอย่างไรต่อประวัติศาสตร์ ML?`,
    choices: [
      String.raw`เกิดการเรียนรู้จากประสบการณ์ \(E\) เทียบกับงาน \(T\) และตัวชี้วัดประสิทธิภาพ \(P\) หากค่า \(P\) ในการทำงาน \(T\) ดีขึ้นเมื่อได้รับประสบการณ์ \(E\) มากขึ้น; และ Minsky & Papert พิสูจน์ข้อจำกัดของ Perceptron ชั้นเดียวที่ไม่สามารถแยกปัญหาแบบไม่เชิงเส้นอย่าง XOR ได้ จนนำไปสู่ยุค AI Winter ครั้งแรก`,
      String.raw`เกิดการเรียนรู้ก็ต่อเมื่อโปรแกรมเมอร์เขียนกฎ IF-ELSE เพิ่มขึ้นตามเวลา \(E\); และ Minsky & Papert เป็นผู้คิดค้นอัลกอริทึม Backpropagation สำหรับฝึก Deep Neural Network`,
      String.raw`เกิดการเรียนรู้เมื่อคอมพิวเตอร์ผ่านการทดสอบ Chinese Room; และ Minsky & Papert สร้างโปรแกรมเล่นหมากฮอส (Checkers) ชนะมนุษย์ในปี 1959`,
      String.raw`เกิดการเรียนรู้เมื่อจำนวนพารามิเตอร์มากกว่าจำนวนข้อมูลฝึกสอน; และ Minsky & Papert เป็นผู้ก่อตั้งบริษัท NVIDIA ในปี 2012`
    ],
    answerIndex: 0,
    explanation: String.raw`Arthur Samuel (1959) นิยาม ML เชิงแนวคิดจากโปรแกรมหมากฮอส ส่วน Tom Mitchell นิยามเชิงรูปนัยผ่าน \((T, P, E)\) ว่าประสิทธิภาพ \(P\) บนงาน \(T\) ต้องดีขึ้นตามประสบการณ์ \(E\) สำหรับประวัติศาสตร์สำคัญ: ปี 1957 Frank Rosenblatt สร้าง Perceptron แต่ในปี 1969 Minsky & Papert ตีพิมพ์หนังสือ Perceptrons พิสูจน์ว่าโมเดลเชิงเส้นชั้นเดียวแก้ปัญหา XOR ไม่ได้ ทำให้ทุนวิจัยซบเซาเข้าสู่ AI Winter ก่อนที่ Hinton และคณะจะทำให้ Backpropagation แพร่หลายในช่วง 1985–1986`
  },
  {
    id: "q-m4-02",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`จากกราฟ 'Why Now?' (แกนนอน = ปริมาณข้อมูล, แกนตั้ง = ประสิทธิภาพ) ของ Andrew Ng และขั้นตอน 7-Step ML Workflow ของ Univ. of Toronto ข้อใดสรุปได้ถูกต้อง?`,
    choices: [
      String.raw`อัลกอริทึม Traditional ML จะมีประสิทธิภาพพุ่งแซงหน้า Large Neural Network เสมอเมื่อปริมาณข้อมูลเพิ่มขึ้นถึงระดับหลายล้านตัวอย่าง โดยเฉพาะกับข้อมูลวิดีโอ`,
      String.raw`ในการทำโปรเจกต์ ML จริง ควรเริ่มต้นด้วยการสร้าง Deep Neural Network ขนาดใหญ่ที่สุดทันทีโดยห้ามเสียเวลาสร้างโมเดลพื้นฐานอย่าง Logistic Regression`,
      String.raw`เมื่อข้อมูลมีขนาดใหญ่มาก Traditional ML มักเข้าสู่จุดอิ่มตัว (Plateau) ในขณะที่ Large Neural Network ที่ประมวลผลด้วย GPU สามารถไต่ระดับประสิทธิภาพสูงขึ้นอย่างต่อเนื่อง; อย่างไรก็ตาม ในทางปฏิบัติควรเริ่มสร้าง Baseline ด้วยโมเดลคลาสสิกที่เข้าใจง่าย (เช่น Logistic Regression) ก่อนเสมอ และจูน Hyperparameters บน Validation Set`,
      String.raw`ขนาดของโครงข่ายประสาทเทียมไม่มีผลต่อประสิทธิภาพเลย มีเพียงความเร็วอินเทอร์เน็ตเท่านั้นที่เป็นตัวกำหนดเส้นกราฟ`
    ],
    answerIndex: 2,
    explanation: String.raw`กราฟ 'Why Now?' แสดงให้เห็นว่า Traditional ML ให้ผลลัพธ์ถึงทางตัน (Plateau) แม้เติมข้อมูลเพิ่มมหาศาล ในขณะที่ Large DNN + GPU Compute ยุคหลังปี 2012 สามารถใช้ประโยชน์จากข้อมูลขนาดใหญ่ (รวมถึงภาพ/เสียง/วิดีโอ) เพื่อดันประสิทธิภาพขึ้นไปได้เรื่อยๆ กระนั้น ใน 7-Step ML Workflow ก็เน้นย้ำให้สร้างโมเดล Baseline แบบง่าย เช่น Logistic Regression (ซึ่งถูกใช้งานแพร่หลายอันดับต้นๆ ในอุตสาหกรรม) เป็นจุดอ้างอิงก่อนจะขยับไปสู่โมเดลที่ซับซ้อน`
  },
  {
    id: "q-m4-03",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "easy",
    type: "scenario",
    question: String.raw`ตามกฎ '1-Second Rule' ของ Andrew Ng งานในข้อใดเหมาะสมที่จะนำ Supervised Machine Learning มาทำงานอัตโนมัติได้สำเร็จมากที่สุด และหากรถยนต์ไร้คนขับมักสับสนกับสัญญาณมือแบบแปลกๆ ของพนักงานโบกรถเขตก่อสร้าง ควรแก้ไขอย่างไร?`,
    choices: [
      String.raw`การให้ AI อ่านตำราแพทย์ 10 หน้าที่มีภาพประกอบเพียง 10 ภาพ แล้วเขียนบทวิเคราะห์กลไกโรคอุบัติใหม่ที่ไม่เคยมีฐานข้อมูลผู้ป่วยมาก่อน`,
      String.raw`งานรับรู้ที่มนุษย์ใช้เวลาคิดตัดสินใจไม่ถึง 1 วินาทีและมีข้อมูลพร้อมป้ายกำกับจำนวนมาก (เช่น ตรวจรอยร้าวบนแก้วเซรามิก หรือคัดกรองภาพเอกซเรย์ปอดจาก 10,000 ภาพ); ส่วนปัญหารถไร้คนขับแก้โดยเก็บรวบรวมภาพสัญญาณมือกรณีหายาก (Edge Cases) เพิ่มเข้าชุดข้อมูลฝึกสอนแล้วทำการ Retrain โมเดล`,
      String.raw`การคาดการณ์กลยุทธ์ควบรวมกิจการในอีก 10 ปีข้างหน้าจากข้อมูลตารางเพียง 12 แถว; ส่วนปัญหารถไร้คนขับแก้โดยลบชุดข้อมูลภาพรถยนต์ปกติออกทั้งหมด`,
      String.raw`งานที่ไม่มีป้ายกำกับคำตอบใดๆ เลยและผู้เชี่ยวชาญมนุษย์ใช้เวลาวิเคราะห์ 3 สัปดาห์ต่อหนึ่งเคส`
    ],
    answerIndex: 1,
    explanation: String.raw`กฎ 1-Second Rule ของ Andrew Ng ระบุว่า แทบทุกงานที่มนุษย์ทั่วไปสามารถมองหรือฟังแล้วตัดสินใจได้ภายในเวลาไม่ถึง 1 วินาที (เมื่อมีข้อมูลตัวอย่างพร้อมป้ายกำกับปริมาณมากพอ) สามารถนำ Supervised ML มาทำอัตโนมัติได้ดี ในทางกลับกัน ML ไม่สามารถเรียนรู้จากการอ่านคำอธิบายในตำราไม่กี่หน้าได้ และเมื่อโมเดลพลาดในกรณีหายากนอกการแจกแจงเดิม (เช่น ท่าโบกมือเขตก่อสร้าง) วิธีแก้มาตรฐานคือรวบรวมข้อมูล Edge Cases นั้นมาติดป้ายกำกับเพิ่มแล้วฝึกโมเดลซ้ำ (Retrain)`
  },
  {
    id: "q-m4-04",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ข้อใดจำแนกความแตกต่างระหว่างโปรเจกต์ Machine Learning (ML) กับโปรเจกต์ Data Science (DS) ในแผนกต่างๆ ขององค์กรตามสไลด์ของ Andrew Ng ได้ถูกต้องที่สุด?`,
    choices: [
      String.raw`การทำ A/B Testing เปรียบเทียบปุ่มสีฟ้ากับสีเขียวบนเว็บไซต์จัดเป็นโปรเจกต์ ML ส่วนระบบแนะนำสินค้าเฉพาะบุคคลแบบเรียลไทม์จัดเป็นโปรเจกต์ DS`,
      String.raw`โปรเจกต์ ML มีผลลัพธ์สุดท้ายเป็นสไลด์นำเสนอผู้บริหารเสมอ ส่วนโปรเจกต์ DS มีผลลัพธ์เป็นซอฟต์แวร์ฝังตัวในสายพานการผลิตอัตโนมัติ`,
      String.raw`โปรเจกต์ DS นิยมจ้างบริษัทภายนอกทำทั้งหมด (Outsource) ในขณะที่โปรเจกต์ ML ห้ามใช้ซอฟต์แวร์ Open-source เด็ดขาด`,
      String.raw`โปรเจกต์ DS มุ่งวิเคราะห์ข้อมูลเพื่อสกัด Insights และเสนอแนะการตัดสินใจทางธุรกิจ (เช่น วิเคราะห์อุณหภูมิ/ความชื้นเตาเผาเพื่อลดของเสีย หรือปรับปรุง Sales Funnel) ส่วนโปรเจกต์ ML มุ่งสร้างระบบซอฟต์แวร์อัตโนมัติที่รันต่อเนื่อง (เช่น กล้องตรวจคัดแยกแก้วดี/แก้วร้าวอัตโนมัติ หรือจัดลำดับ Lead ลูกค้าอัตโนมัติ)`
    ],
    answerIndex: 3,
    explanation: String.raw`Workflow ของโปรเจกต์ ML คือ Collect data \(\to\) Train model \(\to\) Deploy model (ได้ระบบซอฟต์แวร์อัตโนมัติ เช่น Visual defect inspection, Resume screening, Product recommendation) ส่วน Workflow ของโปรเจกต์ DS คือ Collect data \(\to\) Analyze data \(\to\) Suggest hypotheses/actions (ได้ข้อมูลเชิงลึกเพื่อช่วยผู้บริหารตัดสินใจ เช่น ปรับอุณหภูมิเตาเผาเซรามิก, วิเคราะห์ Sales/Recruiting funnel, ทำ A/B testing โดยงาน DS มักทำโดยทีมภายในองค์กร In-house)`
  },
  {
    id: "q-m4-05",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ข้อใดจับคู่กระบวนทัศน์การเรียนรู้ (Supervised, Unsupervised, Reinforcement Learning) กับตัวอย่างงานจริงได้ถูกต้องทั้งหมด?`,
    choices: [
      String.raw`การพยากรณ์ราคาบ้านเป็นตัวเลขต่อเนื่อง = Supervised (Regression); การจัดกลุ่มหัวข้อข่าว 1.8 ล้านชิ้นของ New York Times โดยไม่มีป้ายกำกับด้วย LDA = Unsupervised; เอเจนต์หัดวิ่งข้ามรั้ว 100 เมตรโดยได้รางวัลเมื่อเข้าเส้นชัยและถูกหักคะแนนเมื่อชนรั้วล้ม = Reinforcement Learning`,
      String.raw`การคัดกรองอีเมลสแปม \((0/1)\) = Unsupervised; การทำ Topic Modeling ด้วย LDA = Supervised; การแปลภาษาอังกฤษเป็นจีน = Reinforcement Learning`,
      String.raw`การตรวจจับตำแหน่งรถคันอื่นจากภาพและเรดาร์ = Unsupervised; การทำนายราคาบ้าน = Classification; การเล่นเกมด้วยระบบคะแนนรางวัล = Supervised`,
      String.raw`การคัดแยกภาพแมวหรือไม่ใช่แมว = Regression; การแบ่งกลุ่มลูกค้าที่ไม่มีป้ายกำกับ = Supervised; การควบคุมหุ่นยนต์ผ่านการลองผิดลองถูก = Unsupervised`
    ],
    answerIndex: 0,
    explanation: String.raw`Supervised Learning เรียนรู้การจับคู่ \(A \to B\) จากข้อมูลที่มีคำตอบกำกับ (หากคำตอบเป็นค่าต่อเนื่อง เช่น ราคาบ้าน เรียกว่า Regression; หากเป็นคลาสไม่ต่อเนื่อง เช่น Spam/Not Spam เรียกว่า Classification) ส่วน Unsupervised Learning ค้นหาโครงสร้างหรือกลุ่มที่ซ่อนอยู่ในข้อมูลที่ไม่มีคำตอบกำกับ (เช่น Topic Modeling ด้วย Latent Dirichlet Allocation — LDA) และ Reinforcement Learning เรียนรู้ผ่านการลองผิดลองถูกจากสัญญาณรางวัลและบทลงโทษ (Rewards & Penalties)`
  },
  {
    id: "q-m4-06",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ในการเลือกและบริหารโปรเจกต์ AI ร่วมกับทีมวิศวกร ข้อใดเป็นแนวปฏิบัติที่ถูกต้องตามหลักการ Technical Diligence, Business Diligence และการกำหนดเกณฑ์ยอมรับงาน (Acceptance Criteria)?`,
    choices: [
      String.raw`ผู้บริหารควรกำหนดเกณฑ์ยอมรับงานที่ Accuracy เท่ากับ \(100.0\%\) เสมอ เพื่อป้องกันความผิดพลาดทุกกรณี`,
      String.raw`ควรรวบรวมข้อมูลดิบภายในองค์กรนาน 3 ปีให้เสร็จก่อน แล้วค่อยโยนข้อมูลก้อนนั้นให้ทีม AI โดยไม่ต้องปรึกษาทีม AI ล่วงหน้า`,
      String.raw`ควรตั้งเป้าหมายแทนที่ตำแหน่งงานทั้งอาชีพ (Automate whole jobs) ในขั้นตอนเดียว มากกว่าเลือกปรับปรุงงานย่อยเฉพาะจุด (Optimize tasks)`,
      String.raw`เลือกโปรเจกต์ที่เป็นจุดตัดระหว่างความเป็นไปได้ทางเทคนิค (Technical Diligence) กับคุณค่าทางธุรกิจ (Business Diligence), มุ่งทำอัตโนมัติระดับงานย่อย (Tasks) ไม่ใช่ทั้งอาชีพ และกำหนด Acceptance Criteria บน Test Set ที่ชัดเจนโดยตระหนักว่าความแม่นยำ \(100\%\) มักเป็นไปไม่ได้จริงเนื่องจากข้อจำกัดของข้อมูล ป้ายกำกับที่ผิดพลาด หรือกรณีที่กำกวม`
    ],
    answerIndex: 3,
    explanation: String.raw`หลักสำคัญในการทำงานกับทีม AI จากสไลด์ Supplement 2 ของ Andrew Ng ได้แก่: (1) ประเมินทั้ง Technical Diligence และ Business Diligence ควบคู่กัน, (2) ดึงทีม AI เข้ามาร่วมตั้งแต่ต้น ('Don't throw data at an AI team and assume it will be valuable'), (3) มุ่งทำอัตโนมัติในระดับ Tasks แทนที่จะหวังยุบทั้ง Jobs และ (4) หลีกเลี่ยงความคาดหวัง \(100\%\) Accuracy เพราะในโลกจริงมีทั้งข้อจำกัดของโมเดล ข้อมูลไม่พอ ป้ายกำกับผิด (Mislabeled) และความกำกวมของขอบเขตปัญหา (เช่น รอยขีดข่วนก้ำกึ่งบนแก้ว)`
  },
  {
    id: "q-m4-07",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`จากแบบฝึกหัดการเตรียมข้อมูลในห้องเรียน (Lecture 10 DataPrep Exercise) ซึ่งมีตารางลูกค้า 50,000 รายการ ประกอบด้วยคอลัมน์ Rec#, Total purchase (เช่น '15K', '4K', '30K', '999') และ Number of purchase (เช่น 5, 2, 7 ครั้ง/ปี) หากต้องการสร้างโมเดล Supervised Binary Classification เพื่อจำแนกลูกค้าชั้นดี ข้อใดคือขั้นตอนการเตรียมข้อมูลที่จำเป็นต้องทำทั้งหมด?`,
    choices: [
      String.raw`ใส่คอลัมน์ Rec# เป็นตัวแปรต้นหลักเพราะมีค่าไม่ซ้ำกันเลย และส่งข้อความ '15K' เข้าโมเดลคำนวณระยะทางได้โดยตรง`,
      String.raw`ลบคอลัมน์ Number of purchase ทิ้งเพราะมีสเกลตัวเลขเล็กกว่า Total purchase และไม่ต้องสร้างคอลัมน์เป้าหมายใดๆ เพิ่ม`,
      String.raw`กำหนดและติดป้ายกำกับคอลัมน์เป้าหมาย (เช่น Customer Class: Good / Bad), ตัดคอลัมน์รหัสลำดับ Rec# ออก, แปลงข้อความอย่าง '15K' ให้เป็นตัวเลขจริง \(15{,}000\), ตรวจสอบค่าผิดปกติหรือรหัสแทนค่าสูญหายอย่าง \(999\) และทำ Feature Normalization ปรับสเกลข้อมูลก่อนฝึกโมเดล`,
      String.raw`แทนที่ค่าสูญหายทุกช่องด้วยรหัส \(999\) เสมอ เพื่อให้โมเดลตีความว่าลูกค้ารายนั้นมียอดซื้อ \(999\) บาทจริง`
    ],
    answerIndex: 2,
    explanation: String.raw`บทเรียนสำคัญจากใบงานเตรียมข้อมูล Lecture 10 คือ: (1) งาน Supervised ML ต้องนิยามและสร้างคอลัมน์ Target Label ให้ชัดเจน (เช่น Good/Bad สำหรับ Binary Classification หรือคะแนน 0–100 สำหรับ Regression/Ranking), (2) ลบคอลัมน์ ID ที่ไม่มีความหมายเชิงทำนาย (Rec#) ออก, (3) ทำความสะอาดข้อมูล แปลงข้อความ '15K' เป็นตัวเลข \(15{,}000\) และระวังรหัสหลอกของ Missing Value เช่น \(999\), Nil, unknown และ (4) ทำ Normalization/Scaling เพราะยอดซื้อหลักหมื่นกับจำนวนครั้งหลักหน่วยมีสเกลต่างกันมหาศาล`
  },
  {
    id: "q-m4-08",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ชุดข้อมูลลูกค้ามีตัวแปรอายุ \(\text{Age} \in [20, 70]\) ปี และรายได้ต่อเดือน \(\text{Income} \in [20{,}000,\, 120{,}000]\) บาท พิจารณาลูกค้า \(P_1 = (25,\, 30{,}000)\) และ \(P_2 = (40,\, 70{,}000)\) หากแปลงตัวแปรทั้งสองให้อยู่ในช่วง \([0, 1]\) ด้วยวิธี Min-Max Normalization \(x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}\) ก่อนคำนวณระยะทาง พิกัดหลังแปลงของ \(P_2\) และระยะทาง Euclidean ระหว่าง \(P'_1\) กับ \(P'_2\) มีค่าเท่าใด?`,
    choices: [
      String.raw`\(P'_2 = (0.57,\, 0.58)\) และระยะทาง Euclidean เท่ากับ \(0.75\)`,
      String.raw`\(P'_2 = (0.40,\, 0.50)\) และระยะทาง Euclidean เท่ากับ \(0.50\)`,
      String.raw`\(P'_2 = (0.30,\, 0.40)\) และระยะทาง Euclidean เท่ากับ \(0.25\)`,
      String.raw`\(P'_2 = (0.40,\, 0.50)\) และระยะทาง Euclidean เท่ากับ \(0.70\)`
    ],
    answerIndex: 1,
    explanation: String.raw`ช่วงของอายุคือ \(70 - 20 = 50\) ปี และช่วงของรายได้คือ \(120{,}000 - 20{,}000 = 100{,}000\) บาท
คำนวณพิกัด Min-Max ของ \(P_1\): \(\text{Age}'_1 = \frac{25-20}{50} = 0.10\), \(\text{Income}'_1 = \frac{30{,}000-20{,}000}{100{,}000} = 0.10 \implies P'_1 = (0.10, 0.10)\)
คำนวณพิกัด Min-Max ของ \(P_2\): \(\text{Age}'_2 = \frac{40-20}{50} = 0.40\), \(\text{Income}'_2 = \frac{70{,}000-20{,}000}{100{,}000} = 0.50 \implies P'_2 = (0.40, 0.50)\)
ระยะทาง Euclidean หลังปรับสเกล \(= \sqrt{(0.40 - 0.10)^2 + (0.50 - 0.10)^2} = \sqrt{0.30^2 + 0.40^2} = \sqrt{0.09 + 0.16} = \sqrt{0.25} = 0.50\)`
  },
  {
    id: "q-m4-09",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในการทำ Z-score Standardization ตามสูตร \(\tilde{x}_j = \frac{x_j - \mu_j}{\sigma_j}\) กำหนดให้ตัวแปรยอดซื้อมีค่าเฉลี่ย \(\mu_1 = 12{,}000\) บาท ส่วนเบี่ยงเบนมาตรฐาน \(\sigma_1 = 4{,}000\) บาท และตัวแปรอายุมีค่าเฉลี่ย \(\mu_2 = 35\) ปี ส่วนเบี่ยงเบนมาตรฐาน \(\sigma_2 = 10\) ปี ลูกค้ารายหนึ่งที่มียอดซื้อ \(20{,}000\) บาท และอายุ \(20\) ปี จะมีค่า Z-score \((\tilde{x}_1, \tilde{x}_2)\) เท่าใด และข้อมูลทั้งคอลัมน์หลังแปลงจะมีค่าเฉลี่ยและส่วนเบี่ยงเบนมาตรฐานเป็นเท่าใด?`,
    choices: [
      String.raw`\((\tilde{x}_1, \tilde{x}_2) = (0.40,\, -0.75)\) โดยคอลัมน์หลังแปลงมีค่าเฉลี่ยเท่ากับ \(0.5\) และส่วนเบี่ยงเบนมาตรฐานเท่ากับ \(1\)`,
      String.raw`\((\tilde{x}_1, \tilde{x}_2) = (+2.0,\, +1.5)\) โดยคอลัมน์หลังแปลงมีค่าอยู่ในช่วง \([0, 1]\) เท่านั้น`,
      String.raw`\((\tilde{x}_1, \tilde{x}_2) = (-2.0,\, +1.5)\) โดยคอลัมน์หลังแปลงมีค่าเฉลี่ยเท่ากับ \(1\) และส่วนเบี่ยงเบนมาตรฐานเท่ากับ \(0\)`,
      String.raw`\((\tilde{x}_1, \tilde{x}_2) = (+2.0,\, -1.5)\) โดยแต่ละคอลัมน์หลังแปลงจะมีค่าเฉลี่ย \(\mu = 0\) และส่วนเบี่ยงเบนมาตรฐาน \(\sigma = 1\)`
    ],
    answerIndex: 3,
    explanation: String.raw`แทนค่าในสูตร Standardization:
\(\tilde{x}_1 = \frac{20{,}000 - 12{,}000}{4{,}000} = \frac{8{,}000}{4{,}000} = +2.0\)
\(\tilde{x}_2 = \frac{20 - 35}{10} = \frac{-15}{10} = -1.5\)
การทำ Z-score Standardization จะปรับให้ทุกฟีเจอร์มีศูนย์กลางอยู่ที่ค่าเฉลี่ย \(\mu = 0\) และมีส่วนเบี่ยงเบนมาตรฐาน \(\sigma = 1\) (สามารถมีค่าติดลบหรือเกิน \(1\) ได้ ต่างจาก Min-Max Scaling)`
  },
  {
    id: "q-m4-10",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`ในการจำแนกข้อมูลด้วยอัลกอริทึม k-Nearest Neighbors (k-NN) ข้อใดอธิบายเรขาคณิตของขอบเขตการตัดสินใจ อิทธิพลของพารามิเตอร์ \(k\) และการลดรูปการคำนวณระยะทาง Euclidean ได้ถูกต้อง?`,
    choices: [
      String.raw`เมื่อ \(k = 1\) ขอบเขตการตัดสินใจจะเป็นเส้นตรงเรียบเพียงเส้นเดียวทำให้เกิด Underfitting ส่วนเมื่อ \(k\) มีค่าใหญ่มากจะเกิด Overfitting`,
      String.raw`เมื่อ \(k = 1\) ปริภูมิข้อมูล \(\mathbb{R}^d\) จะถูกแบ่งออกเป็นเซลล์รูปหลายเหลี่ยม Voronoi Cells ที่มีขอบเขตหยักซับซ้อนและเสี่ยงต่อ Overfitting จาก Noise สูง; เมื่อ \(k\) ใหญ่มากขอบเขตจะเรียบเกินไปจนเกิด Underfitting (นิยมเลือก \(k < \sqrt{n}\)); และการหาเพื่อนบ้านที่ใกล้ที่สุดสามารถตัดรากที่สอง \(\sqrt{\cdot}\) ออกได้เพราะเป็นฟังก์ชันทางเดียว (Monotonic) จึงให้ลำดับ \(\arg\min\) เหมือนเดิม`,
      String.raw`การตัดรากที่สอง \(\sqrt{\cdot}\) ออกจากสูตรระยะทาง Euclidean จะทำให้ลำดับเพื่อนบ้านที่ใกล้ที่สุดเปลี่ยนไปอย่างสิ้นเชิง จึงห้ามทำโดยเด็ดขาด`,
      String.raw`ในงานจำแนก 2 คลาส ควรตั้งค่า \(k\) ให้เป็นเลขคู่เสมอเพื่อป้องกันไม่ให้เกิดผลโหวตเสมอกัน`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามเนื้อหา UofT CSC311 ใน Lecture 10: 1-NN แบ่งปริภูมิออกเป็น Voronoi tessellation ซึ่งมีความซับซ้อนสูงและไวต่อจุดสัญญาณรบกวน (Overfitting) ในขณะที่การใช้ \(k\) ขนาดใหญ่เกินไปจะเกลี่ยขอบเขตจนเรียบและเกิด Underfitting (กฎโดยประมาณคือ \(k < \sqrt{n}\)) นอกจากนี้เนื่องจากฟังก์ชัน \(\sqrt{z}\) เป็นฟังก์ชันเพิ่มโดยแท้สำหรับ \(z \ge 0\) การเปรียบเทียบค่ากำลังสองของระยะทาง \(\|x - x_i\|_2^2\) จึงให้ผลลัพธ์ \(\arg\min\) ตรงกับการถอดรากทุกประการแต่ประหยัดเวลาคำนวณกว่า`
  },
  {
    id: "q-m4-11",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`คำสาปแห่งมิติ (Curse of Dimensionality) ส่งผลกระทบต่ออัลกอริทึมที่อาศัยระยะทางอย่าง k-NN อย่างไร และเหตุใดในทางปฏิบัติ k-NN หรือโมเดลการเรียนรู้จึงยังพอนำไปใช้กับข้อมูลภาพความละเอียดสูงที่มีจำนวนพิกเซลนับล้านมิติได้ในบางกรณี?`,
    choices: [
      String.raw`ในมิติ \(d\) สูง จุดข้อมูลทั้งหมดจะยุบรวมซ้อนทับกันอยู่ที่จุดกำเนิด \((0,0,\dots,0)\) จนระยะทางเป็นศูนย์ทั้งหมด`,
      String.raw`จำนวนจุดที่ต้องใช้เพื่อปูพรมครอบคลุมปริภูมิ \([0, 1]^d\) ด้วยทรงกลมรัศมี \(\epsilon\) จะลดลงแบบเชิงเส้นเมื่อ \(d\) เพิ่มขึ้น`,
      String.raw`เมื่อมิติ \(d\) สูงขึ้น จำนวนข้อมูลที่ต้องใช้เพื่อให้เกิดความหนาแน่นใกล้เคียงจะพุ่งขึ้นแบบเลขชี้กำลัง \(O((1/\epsilon)^d)\) และจุดส่วนใหญ่จะอยู่ห่างกันเกือบเท่าๆ กันหมดจนแนวคิดเพื่อนบ้านใกล้สุดเสื่อมความหมาย; แต่ในข้อมูลภาพธรรมชาติ ข้อมูลมักวางตัวอยู่บนโครงสร้างย่อยที่มีมิติแฝง (Intrinsic Dimension) ต่ำกว่ามิติพิกเซลดิบมาก`,
      String.raw`Curse of Dimensionality เกิดขึ้นเฉพาะเมื่อจำนวนฟีเจอร์ \(d = 1\) หรือ \(d = 2\) เท่านั้น และจะหายไปเองเมื่อเพิ่มฟีเจอร์สุ่มเข้าไปอีก 1,000 คอลัมน์`
    ],
    answerIndex: 2,
    explanation: String.raw`ในปริภูมิความมิติสูง \(d\) ปริมาตรส่วนใหญ่กระจายตัวอยู่ตามขอบมุม ทำให้จุดข้อมูลอยู่ห่างไกลกันและมีระยะห่างเกือบเท่ากันไปหมด โดยการครอบคลุมลูกบาศก์หนึ่งหน่วยด้วยทรงกลมรัศมี \(\epsilon\) ต้องใช้จุดถึงระดับ \(O((1/\epsilon)^d)\) อย่างไรก็ตาม ภาพถ่ายธรรมชาติไม่ได้กระจายสุ่มเต็มทุกพิกเซลเหมือนภาพซ่าทีวี แต่วางตัวอยู่บนโครงสร้างที่มี Intrinsic Dimension ต่ำกว่าจำนวนพิกเซลมาก ทำให้พฤติกรรมเพื่อนบ้านใกล้เคียงขึ้นกับ Intrinsic Dimension แทน`
  },
  {
    id: "q-m4-12",
    moduleId: "m4",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดระบุความซับซ้อนเชิงเวลาและหน่วยความจำของโมเดล k-NN (เมื่อมีข้อมูลฝึกสอน \(N\) ตัวอย่าง มิติ \(D\)) และเปรียบเทียบจุดเน้นของวิชาสถิติ (Statistics) กับ Machine Learning ได้ถูกต้อง?`,
    choices: [
      String.raw`k-NN มีต้นทุนเวลาตอนฝึกสอน (Training Cost) เท่ากับ \(0\) แต่ต้องเก็บข้อมูลทั้งหมดไว้ในหน่วยความจำ \(O(ND)\) และมีต้นทุนเวลาทำนายผลต่อ 1 คำถามสูงถึง \(O(ND) + O(N \log N)\) (สำหรับการคำนวณระยะทางและจัดเรียง); โดยวิชาสถิติให้ความสำคัญกับการตีความและความรัดกุมเชิงทฤษฎีสำหรับมนุษย์ ส่วน ML ให้ความสำคัญกับความแม่นยำในการทำนาย การขยายขนาด และการทำงานอัตโนมัติ`,
      String.raw`k-NN ใช้เวลาฝึกสอน \(O(N^3)\) แต่ใช้เวลาทำนายผลตอนทดสอบเป็น \(O(1)\) โดยไม่ต้องเก็บข้อมูลฝึกสอนไว้ในแรมเลย`,
      String.raw`ทั้ง k-NN และ Logistic Regression จัดเป็น Eager Learners ที่ทิ้งข้อมูลฝึกสอนได้ทันทีและใช้หน่วยความจำ \(O(N^2)\)` ,
      String.raw`วิชาสถิติไม่สนใจการตีความพารามิเตอร์เลย มุ่งเน้นเฉพาะการสร้างระบบขับเคลื่อนอัตโนมัติแบบ Black Box ต่างจาก ML ที่ห้ามใช้ชุดข้อมูลขนาดใหญ่`
    ],
    answerIndex: 0,
    explanation: String.raw`k-NN เป็น Lazy Model ที่แทบไม่ทำอะไรเลยในขั้นตอนการฝึก (Training time \(= 0\)) แต่ผลักภาระทั้งหมดไปที่ขั้นตอนการใช้งานจริง โดยต้องเก็บชุดข้อมูลฝึกสอนไว้ใน RAM ขนาด \(O(ND)\) และเมื่อมีจุดทดสอบเข้ามาต้องคำนวณระยะทางกับทั้ง \(N\) จุดใน \(D\) มิติ ใช้เวลา \(O(ND)\) บวกกับการเรียงลำดับหา \(k\) ลำดับแรกอีก \(O(N \log N)\) (หรือ \(O(N \log k)\)) ส่วนความแตกต่างเชิงปรัชญา (UofT p. 6): Statistics เน้น Interpretability & Mathematical rigor ส่วน ML เน้น Predictive performance, Scalability & Autonomy`
  },

  {
    id: "q-m5-01",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ในการเปรียบเทียบเซลล์ประสาททางชีวภาพกับโครงสร้างของ Artificial Perceptron (Rosenblatt, 1957) ข้อใดจับคู่ส่วนประกอบและหน้าที่ในการคำนวณได้ถูกต้องที่สุด?`,
    choices: [
      String.raw`Dendrite \(\leftrightarrow\) Output (\(y\)), Synapse \(\leftrightarrow\) Input (\(x_i\)), Soma \(\leftrightarrow\) Weight (\(w_i\)), Axon \(\leftrightarrow\) Activation (\(f\))`,
      String.raw`Dendrite \(\leftrightarrow\) Input (\(x_i\)), Synapse \(\leftrightarrow\) Weight (\(w_i\)), Soma \(\leftrightarrow\) Net Summation (\(\Sigma\)), Firing Threshold \(\leftrightarrow\) Activation (\(f\)), Axon \(\leftrightarrow\) Output (\(y\))`,
      String.raw`Dendrite \(\leftrightarrow\) Bias (\(b\)), Synapse \(\leftrightarrow\) Net Summation (\(\Sigma\)), Soma \(\leftrightarrow\) Activation (\(f\)), Axon \(\leftrightarrow\) Weight (\(w_i\))`,
      String.raw`Dendrite \(\leftrightarrow\) Weight (\(w_i\)), Synapse \(\leftrightarrow\) Output (\(y\)), Soma \(\leftrightarrow\) Input (\(x_i\)), Firing Threshold \(\leftrightarrow\) Bias (\(b\))`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามตารางในสไลด์ Lecture 11 หน้า 5: Dendrite รับสัญญาณเข้า (\(x_i\)), Synapse ปรับความแรงของสัญญาณเทียบเท่าค่าน้ำหนัก (\(w_i\)), Soma (ตัวเซลล์) รวมผลคูณถ่วงน้ำหนัก (\(\Sigma\)), Firing Threshold เทียบเท่า Activation Function (\(f\)), Axon ส่งสัญญาณผลลัพธ์ออก (\(y\)) และ Inter-neural connections เทียบเท่า Bias (\(b\))`
  },
  {
    id: "q-m5-02",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`กำหนดให้ Single Perceptron มีอินพุต \(x_1 = 2, x_2 = -1, x_3 = 3\) ค่าน้ำหนัก \(w_1 = 0.5, w_2 = 1.2, w_3 = -0.4\) และค่า Bias \(b = 0.8\) จงหาค่าผลรวมถ่วงน้ำหนัก \(z\) และผลลัพธ์ \(\hat{y}\) เมื่อใช้ Heaviside Step Function (\(\tau(z) = 1\) เมื่อ \(z \ge 0\) มิฉะนั้นเป็น \(0\))`,
    choices: [
      String.raw`\(z = -0.6,\; \hat{y} = 0\)`,
      String.raw`\(z = +0.2,\; \hat{y} = 1\)`,
      String.raw`\(z = -1.4,\; \hat{y} = 0\)`,
      String.raw`\(z = +1.0,\; \hat{y} = 1\)`
    ],
    answerIndex: 0,
    explanation: String.raw`คำนวณผลรวมถ่วงน้ำหนัก: \(z = w_1 x_1 + w_2 x_2 + w_3 x_3 + b = (0.5)(2) + (1.2)(-1) + (-0.4)(3) + 0.8 = 1.0 - 1.2 - 1.2 + 0.8 = -0.6\) เนื่องจาก \(z = -0.6 < 0\) เมื่อผ่าน Heaviside Step Function จึงได้ผลลัพธ์ \(\hat{y} = 0\)`
  },
  {
    id: "q-m5-03",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อจำกัดสำคัญของ Single-Layer Perceptron ที่ Minsky และ Papert (1969) ชี้ให้เห็นจนนำไปสู่ยุค AI Winter ครั้งแรกคืออะไร และแก้ไขได้อย่างไรในยุคปี 1986?`,
    choices: [
      String.raw`ไม่สามารถคำนวณค่าตัวเลขทศนิยมได้ ต้องเปลี่ยนไปใช้โครงข่ายที่ตัดค่าน้ำหนักออกทั้งหมด`,
      String.raw`แบ่งแยกได้เฉพาะข้อมูลที่คั่นด้วยเส้นตรงเพียง 1 เส้น (Linearly Separable เช่น AND, OR) จึงแก้ปัญหา XOR ไม่ได้; แก้ไขด้วยการเพิ่ม Hidden Layer ร่วมกับ Non-linear Activation และฝึกด้วย Backpropagation (MLP)`,
      String.raw`ไม่สามารถเรียนรู้ฟังก์ชันตรรกศาสตร์ AND และ OR ได้เลยแม้มีข้อมูลครบทุกกรณี`,
      String.raw`เกิดปัญหาการจำข้อมูลได้แม่นเกินไปเสมอเพราะมีจำนวนพารามิเตอร์นับพันล้านตัวตั้งแต่ชั้นแรก`
    ],
    answerIndex: 1,
    explanation: String.raw`Single-Layer Perceptron (ไม่มี Hidden Layer) สร้างขอบเขตการตัดสินใจได้เพียงเส้นตรงเดียว (1 Hyperplane) จึงแก้ปัญหา Non-linearly Separable อย่าง XOR ไม่ได้ การแก้ไขคือใช้ Multi-Layer Perceptron (MLP) ที่มีอย่างน้อย 1 Hidden Layer พร้อม Non-linear Activation Function และอัลกอริทึม Error Backpropagation (Rumelhart, Hinton & Williams, 1986)`
  },
  {
    id: "q-m5-04",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`หากนักศึกษาสร้างโครงข่ายประสาทเทียมเชิงลึกที่มี Hidden Layer ซ้อนกันถึง 10 ชั้น แต่กำหนด Activation Function ของทุกชั้นเป็นฟังก์ชันเชิงเส้น \(\phi(z) = z\) (Linear Activation) ผลลัพธ์ทางคณิตศาสตร์จะเป็นอย่างไร?`,
    choices: [
      String.raw`โมเดลจะสร้างขอบเขตการตัดสินใจรูปเกลียว (Spiral) ได้ซับซ้อนขึ้น 10 เท่าและเทรนเร็วที่สุด`,
      String.raw`โมเดลจะแปลงเป็น Decision Tree โดยอัตโนมัติในขั้นตอน Backward Pass`,
      String.raw`การคูณเมทริกซ์เชิงเส้นซ้อนกันทั้งหมดจะยุบรวมกันเหลือเพียงสมการเชิงเส้นชั้นเดียว \(Y = W_{\text{eff}} X + b\) ทำให้ยังติดข้อจำกัดแบ่งได้แค่เส้นตรงเหมือนไม่มี Hidden Layer เลย`,
      String.raw`ค่าเอาต์พุตทุกโหนดจะถูกบีบให้อยู่ในช่วง \((0, 1)\) และรวมกันได้เท่ากับ \(1.0\) พอดี`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามสไลด์ Lecture 11 หน้า 50 และ TensorFlow Playground: หากไม่มี Non-linear Activation Function การนำการแปลงเชิงเส้นมาซ้อนกัน \(W_1 W_2 \dots W_n x + b\) สามารถยุบรวมเป็นเมทริกซ์เดียว \(W_{\text{eff}} x + b\) ได้เสมอ โครงข่ายจึงไม่สามารถเรียนรู้ความสัมพันธ์แบบไม่เป็นเส้นตรงได้เลยไม่ว่าจะเพิ่มกี่ชั้นก็ตาม`
  },
  {
    id: "q-m5-05",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในการออกแบบชั้น Output Layer ของโครงข่ายประสาทเทียม ข้อใดเลือกใช้ Activation Function ให้ตรงกับประเภทของงาน (Task) ได้ถูกต้องครบทั้ง 3 ประเภท?`,
    choices: [
      String.raw`Binary Classification ใช้ ReLU | Multi-class Classification ใช้ Tanh | Regression ใช้ Softmax`,
      String.raw`Binary Classification ใช้ Softmax | Multi-class Classification ใช้ Linear | Regression ใช้ Sigmoid`,
      String.raw`Binary Classification ใช้ Step Function | Multi-class Classification ใช้ ReLU | Regression ใช้ Sign Function`,
      String.raw`Binary Classification ใช้ Sigmoid \((0,1)\) | Multi-class Classification ใช้ Softmax (ผลรวมความน่าจะเป็นเท่ากับ \(1\)) | Regression ใช้ Linear \((-\infty, \infty)\)`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามตารางสรุปในสไลด์ Lecture 11 หน้า 53: งานจำแนก 2 คลาส (Binary) ใช้ Sigmoid เพื่อให้ได้ความน่าจะเป็นในช่วง \((0,1)\), งานจำแนกหลายคลาส (Multi-class เช่น Iris 3 สายพันธุ์) ใช้ Softmax เพื่อให้เอาต์พุตทุกคลาสรวมกันได้ \(1.0\), และงานทำนายค่าต่อเนื่อง (Regression เช่น ราคาบ้าน) ใช้ Linear Activation`
  },
  {
    id: "q-m5-06",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`จากโจทย์คำนวณบนกล้องสดในคาบ Lecture 11 กำหนดค่าน้ำหนักตัวจริง \(y = [64, 77, 67, 71]\) กิโลกรัม และค่าที่โครงข่ายทำนายได้ในรอบแรก \(\hat{y} = [67, 60, 60, 70]\) กิโลกรัม ค่า Sum of Squared Error (SSE) และ Mean Squared Error (MSE) มีค่าเท่าใดตามลำดับ?`,
    choices: [
      String.raw`\(\text{SSE} = 348,\quad \text{MSE} = 87\)`,
      String.raw`\(\text{SSE} = 22,\quad \text{MSE} = 5.5\)`,
      String.raw`\(\text{SSE} = 28,\quad \text{MSE} = 7\)`,
      String.raw`\(\text{SSE} = 484,\quad \text{MSE} = 121\)`
    ],
    answerIndex: 0,
    explanation: String.raw`คำนวณส่วนต่าง \(e_i = y_i - \hat{y}_i\) รายตัว: \((64-67) = -3 \implies (-3)^2 = 9\); \((77-60) = 17 \implies 17^2 = 289\); \((67-60) = 7 \implies 7^2 = 49\); \((71-70) = 1 \implies 1^2 = 1\) ดังนั้น \(\text{SSE} = 9 + 289 + 49 + 1 = 348\) และ \(\text{MSE} = \frac{348}{4} = 87\)`
  },
  {
    id: "q-m5-07",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "easy",
    type: "calculation",
    question: String.raw`ในการฝึกสอนโครงข่ายประสาทเทียมด้วยชุดข้อมูลภาพจำนวน \(N = 55{,}000\) ภาพ โดยกำหนดขนาดกลุ่มย่อย (Batch Size) เท่ากับ \(B = 100\) ภาพ หากฝึกสอนเป็นจำนวน \(10\) Epochs โมเดลจะเกิดการปรับค่าน้ำหนักทั้งหมดกี่ Iterations?`,
    choices: [
      String.raw`\(55\) Iterations`,
      String.raw`\(550\) Iterations`,
      String.raw`\(5{,}500\) Iterations`,
      String.raw`\(11{,}000\) Iterations`
    ],
    answerIndex: 2,
    explanation: String.raw`\(1\) Iteration คือการทำ Forward + Backward Pass บนข้อมูล \(1\) Batch (นับรวมกันเป็น \(1\) รอบ ไม่ใช่ \(2\) รอบ) ดังนั้นใน \(1\) Epoch จะมี \(\frac{N}{B} = \frac{55{,}000}{100} = 550\) Iterations เมื่อฝึกสอนครบ \(10\) Epochs จึงเท่ากับ \(550 \times 10 = 5{,}500\) Iterations`
  },
  {
    id: "q-m5-08",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`เหตุใด Convolutional Neural Network (CNN) จึงเหมาะสมกับข้อมูลรูปภาพมากกว่าการใช้ Fully Connected DNN (MLP) แบบดั้งเดิม?`,
    choices: [
      String.raw`เพราะ CNN บังคับให้ต้องแปลงภาพทุกใบเป็นตาราง CSV ที่มีผู้เชี่ยวชาญสกัดฟีเจอร์ด้วยมือก่อนเสมอ`,
      String.raw`เพราะ CNN ใช้ Local Receptive Fields เชื่อมต่อเฉพาะบริเวณใกล้เคียง และใช้ Weight Sharing เลื่อนตัวกรอง (Filter) ชุดเดิมสแกนทั่วภาพ ทำให้ลดจำนวนพารามิเตอร์ลงมหาศาลและตรวจจับวัตถุได้ไม่ว่าจะอยู่ตำแหน่งใดของภาพ`,
      String.raw`เพราะ CNN เชื่อมต่อทุกพิกเซลเข้ากับทุกโหนดแบบทวีคูณ ทำให้มีจำนวนพารามิเตอร์มากกว่า MLP เสมอ`,
      String.raw`เพราะ CNN มีวงจรป้อนกลับความจำระยะสั้นสำหรับจำลำดับไวยากรณ์ของประโยคโดยเฉพาะ`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ Lecture 11–12: CNN เป็นซับเซตของ DNN ที่ออกแบบมาเพื่องานภาพโดยใช้ Local Connection (Sparse Connectivity / Local Receptive Fields) และ Weight Sharing (ใช้พารามิเตอร์ Filter ชุดเดียวกันสแกนทั่วภาพ) ร่วมกับชั้น MaxPool จึงประหยัดพารามิเตอร์และมีคุณสมบัติ Translational Invariance`
  },
  {
    id: "q-m5-09",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดจับคู่สถาปัตยกรรม Deep Learning กับกลไกหลักและลักษณะงานได้ถูกต้อง?`,
    choices: [
      String.raw`RNN / LSTM: ประมวลผลทุกคำพร้อมกันแบบขนานโดยไม่มีวงจรย้อนกลับ เหมาะกับการบีบอัดภาพ`,
      String.raw`Autoencoder (AE): ใช้เครือข่ายสองตัวแข่งกันหลอกและจับผิดเพื่อจำแนกสแปมแบบมีป้ายกำกับ`,
      String.raw`GANs: บีบอัดข้อมูลผ่านคอขวด Bottleneck แล้วถอดรหัสกลับเป็นตัวเลขราคาหุ้นเพียงค่าเดียว`,
      String.raw`Transformer: ใช้กลไก Attention และ Positional Encoding แทนการใช้ RNN หรือ Convolution ทำให้ประมวลผลแบบขนานได้ดีและจับความสัมพันธ์ระยะไกลของลำดับข้อมูลได้แม่นยำ (เช่น BERT, GPT, T5, ViT)`
    ],
    answerIndex: 3,
    explanation: String.raw`Transformer (Vaswani et al., 2017) ตัดวงจรย้อนกลับของ RNN และการทำ Convolution ออก แล้วใช้ Attention Mechanism ประมวลผลโทเคนทั้งหมดพร้อมกันแบบขนาน ส่วน RNN/LSTM ใช้ Feedback loop สำหรับข้อมูลลำดับ, Autoencoder ใช้ Encoder-Bottleneck-Decoder และ GANs ใช้ Generator แข่งกับ Discriminator`
  },
  {
    id: "q-m5-10",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`จากสมการปรับค่าพารามิเตอร์ของ Gradient Descent: \(\theta_i = \theta_i - \alpha \frac{\partial}{\partial \theta_i} \mathcal{R}(\theta_i)\) และการทดลองบน TensorFlow Playground ข้อใดกล่าวถึงบทบาทของ Learning Rate (\(\alpha\)) และ Regularization (L1 vs. L2) ได้ถูกต้อง?`,
    choices: [
      String.raw`ถ้า \(\alpha\) ใหญ่เกินไป ค่า Loss อาจแกว่งข้ามจุดต่ำสุดหรือระเบิดออก; ส่วน L1 Regularization ช่วยผลักค่าน้ำหนักที่ไม่จำเป็นให้กลายเป็น \(0\) พอดี (Sparsity) ขณะที่ L2 บีบค่าน้ำหนักให้เล็กลงอย่างนุ่มนวล`,
      String.raw`ถ้า \(\alpha\) เล็กมาก โมเดลจะก้าวข้ามจุดต่ำสุดและระเบิดออกทันทีในรอบแรก; ส่วน L1 จะขยายค่าน้ำหนักทุกเส้นให้มีค่าเกิน \(100\)`,
      String.raw`ทั้ง L1 และ L2 Regularization มีไว้เพื่อจงใจทำให้เกิด Overfitting บนข้อมูลที่มีสัญญาณรบกวนสูง`,
      String.raw`พจน์ \(\frac{\partial \mathcal{R}}{\partial \theta_i}\) คือขนาดกลุ่มข้อมูล Batch Size ซึ่งต้องตั้งให้เป็นค่าติดลบเสมอ`
    ],
    answerIndex: 0,
    explanation: String.raw`\(\alpha\) (Learning Rate) กำหนดขนาดก้าวในการเดินลงเขาตามความชันของ Loss หากเล็กเกินไปจะลู่เข้าช้ามาก แต่หากใหญ่เกินไปจะก้าวกระโดดข้ามหุบเขาจน Loss แกว่งหรือลู่ออก ส่วนการแก้ Overfitting ด้วย L1 (Lasso) จะดัน weight ที่ไม่สำคัญให้เป็นศูนย์พอดี (เลือกฟีเจอร์อัตโนมัติ) ขณะที่ L2 (Ridge/Weight decay) จะลดขนาด weight เข้าใกล้ศูนย์ทำให้ขอบเขตเรียบขึ้น`
  },
  {
    id: "q-m5-11",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`เมื่อตรวจสอบกราฟค่าความคลาดเคลื่อนระหว่างการเทรนโครงข่ายประสาทเทียม พบว่าเส้น Training Loss ลดลงต่ำมากเข้าใกล้ \(0\) อย่างต่อเนื่อง แต่เส้น Validation Loss กลับพุ่งสูงขึ้นและถ่างห่างออกจาก Training Loss อย่างชัดเจน (\(\text{validation loss} \gg \text{training loss}\)) สถานการณ์นี้บ่งชี้ถึงปัญหาใดและควรแก้ไขอย่างไร?`,
    choices: [
      String.raw`เกิด Underfitting — ควรลดข้อมูลฝึกสอนลงและตัด Regularization ออกทั้งหมด`,
      String.raw`เกิด Good Fit สมบูรณ์แบบ — ควรเพิ่มจำนวนชั้นซ่อนอีก 20 ชั้นเพื่อให้ช่องว่างกว้างขึ้น`,
      String.raw`เกิด Overfitting — ควรใช้ Early Stopping หยุดเทรนตรงจุดที่ Validation Loss ต่ำสุด, เพิ่มข้อมูลฝึกสอน, ลดความซับซ้อนของโมเดล หรือเพิ่ม L1/L2 Regularization`,
      String.raw`เกิด Data Leakage ที่ทำให้ Validation Loss ต่ำกว่า Training Loss — ไม่ต้องแก้ไขใดๆ`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามกฎการอ่านกราฟ Loss 4 รูปแบบในสไลด์ Lecture 11 หน้า 81–84: เมื่อ \(\text{val\_loss} \gg \text{train\_loss}\) (กราฟถ่างห่างออกจากกัน) แปลว่าโมเดลจดจำสัญญาณรบกวนในชุดฝึกสอนจนเกิด Overfitting วิธีแก้คือหยุดเทรนด้วย Early Stopping, เพิ่ม Regularization (L1/L2/Dropout), ลดขนาดโมเดล หรือหาข้อมูลเพิ่ม`
  },
  {
    id: "q-m5-12",
    moduleId: "m5",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ข้อใดเป็นข้อจำกัดสำคัญของ Artificial Neural Networks ที่อาจารย์เน้นย้ำในสไลด์สรุปท้ายบท Lecture 11?`,
    choices: [
      String.raw`ไม่สามารถประมวลผลแบบขนานบน GPU หรือ TPU ได้เลยเพราะต้องคำนวณทีละบิตตามลำดับเท่านั้น`,
      String.raw`เรียนรู้ได้เฉพาะความสัมพันธ์เชิงสถิติ (ไม่เข้าใจเหตุและผล Causal relations), ต้องใช้ข้อมูลสะอาดจำนวนมหาศาล (Data hungry: Garbage in, garbage out), และหากต้องการเพิ่มคลาสเอาต์พุตใหม่ต้องนำกลับมา Fine-tune/Retrain ใหม่`,
      String.raw`ใช้ข้อมูลฝึกสอนเพียง 2–3 ตัวอย่างก็สามารถเข้าใจตรรกะนามธรรมและสามัญสำนึกของมนุษย์ได้ครบถ้วน`,
      String.raw`อธิบายเหตุผลภายในของโหนดซ่อนทุกตัวได้โปร่งใสชัดเจนกว่า Decision Tree ขนาดเล็กเสมอ`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ Lecture 11 หน้า 76 ("Limits of Neural Networks"): โครงข่ายประสาทเทียมยังไม่สามารถเข้าใจความสัมพันธ์เชิงสาเหตุ (No causal relations), หิวข้อมูลคุณภาพดีจำนวนมาก (Very data hungry), มีต้นทุนการฝึกสูง และไม่ยืดหยุ่นต่อการเปลี่ยนโครงสร้างเอาต์พุตหรือข้อมูลนอกโดเมน (Out-of-domain)`
  },
  {
    id: "q-m6-01",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ในการเปรียบเทียบกระบวนทัศน์ของ AI ยุคใหม่ (Lecture 12 หน้า 9) ข้อใดอธิบายความแตกต่างระหว่าง LLM, Generative AI, AI Agents และ Agentic AI ได้ถูกต้อง?`,
    choices: [
      String.raw`ทั้ง 4 คำมีความหมายเหมือนกันทุกประการ คือหมายถึงโปรแกรมแชตบอตที่ใช้กฎ IF-THEN เท่านั้น`,
      String.raw`LLM ใช้สร้างวิดีโออย่างเดียว, Generative AI ใช้คำนวณตารางบัญชี, AI Agents คือชิปประมวลผล และ Agentic AI คือฐานข้อมูล SQL`,
      String.raw`LLM คือผู้ทำนายข้อความเชิงสถิติ (Statistical text predictor); Generative AI คือผู้สร้างคอนเทนต์ข้ามสื่อหลายรูปแบบ; AI Agents คือผู้ดำเนินการตามเป้าหมายโดยเรียกใช้เครื่องมือ (Tools); และ Agentic AI คือระบบผู้ร่วมงานอัตโนมัติที่วางแผนหลายขั้นและปรับตัวได้เอง`,
      String.raw`Agentic AI คือโมเดลรุ่นเก่าที่สุดที่ไม่สามารถวางแผนหรือใช้เครื่องมือภายนอกได้เลย ต่างจาก LLM ที่ควบคุมหุ่นยนต์โรงงานโดยตรง`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามตารางเปรียบเทียบในสไลด์ Lecture 12 หน้า 9: LLM = Statistical text predictor, Generative AI = Content generator across modalities (ข้อความ ภาพ เสียง วิดีโอ โค้ด), AI Agents = Goal-driven executors using tools, และ Agentic AI = Autonomous collaborators with adaptive intelligence (ซึ่งติดอันดับ #1 ของ Top 10 AI Trends ปี 2026 ด้วย)`
  },
  {
    id: "q-m6-02",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดกล่าวถึงกลไกการทำงานของโมเดลภาษาขนาดใหญ่ (LLM) และโมเดลสร้างภาพแบบ Diffusion ตามเอกสารเสริมของ DeepLearning.AI (Andrew Ng) ได้ถูกต้อง?`,
    choices: [
      String.raw`LLM ฝึกสอนด้วย Reinforcement Learning ล้วนโดยไม่ใช้ข้อมูลข้อความ ส่วน Diffusion สร้างภาพจากการค้นหารูปในอินเทอร์เน็ตมาตัดแปะ`,
      String.raw`LLM ฝึกด้วย Supervised Learning เพื่อทำนายคำ/โทเคนถัดไปซ้ำๆ จากคลังข้อความขนาดใหญ่; ส่วน Diffusion ฝึกด้วยการค่อยๆ เติม Noise ลงในภาพแล้วสอนให้โมเดลทำนายภาพที่สะอาดขึ้นทีละขั้น (Denoising)`,
      String.raw`LLM ประมวลผลตัวอักษรทีละ 10 หน้ากระดาษโดยไม่ต้องตัดเป็น Token ส่วน Diffusion ใช้เวลาสร้างภาพเพียง 1 ขั้นตอนจากภาพขาวดำเท่านั้น`,
      String.raw`ทั้ง LLM และ Diffusion ถูกออกแบบมาเพื่อทำนายข้อมูลตาราง CSV ขนาดเล็กแทนการใช้ Linear Regression`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ Intro to Generative AI ของ Andrew Ng: LLM ใช้ Supervised Learning (\(A \to B\)) เรียนรู้การทำนายคำ/โทเคนถัดไป (Next-token prediction) จากข้อมูลหลายแสนล้านคำ ส่วนโมเดลสร้างภาพตระกูล Diffusion เรียนรู้แบบ Supervised จากคู่ภาพที่เติม Noise เพื่อค่อยๆ ลบสัญญาณรบกวนออกทีละขั้น (ประมาณ 100 ขั้นตอน) จนได้ภาพคมชัดจาก Noise สุ่มและข้อความกำกับ`
  },
  {
    id: "q-m6-03",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`ตามหลักเกณฑ์ "Fresh College Graduate Test" ของ Andrew Ng และข้อจำกัด 5 ประการของ LLM ข้อใดเป็นงานที่ **ไม่ควร** นำ LLM พื้นฐาน (ที่ไม่ได้เชื่อมต่อเครื่องมือเสริม) ไปใช้งานโดยตรงมากที่สุด?`,
    choices: [
      String.raw`ช่วยตรวจทานไวยากรณ์และปรับน้ำเสียงของอีเมลภาษาอังกฤษให้สุภาพขึ้นโดยมีร่างจดหมายแนบให้ใน Prompt`,
      String.raw`ช่วยสรุปประเด็นสำคัญจากบทสนทนาศูนย์บริการลูกค้าที่คัดลอกข้อความแนบเข้าไปใน Prompt`,
      String.raw`ช่วยสกัดหมวดหมู่แผนกรับเรื่องจากข้อความร้องเรียน โดยระบุตัวเลือกแผนกที่อนุญาตไว้ชัดเจนใน Prompt`,
      String.raw`โยนไฟล์ตารางตัวเลขยอดขายรายวันขนาดใหญ่ (Structured Tabular CSV) ให้ LLM ทำนายยอดขายเดือนหน้า และถามข่าวเหตุการณ์ที่เพิ่งเกิดขึ้นเมื่อวานหลังวัน Knowledge Cutoff โดยไม่ให้บริบทเพิ่ม`
    ],
    answerIndex: 3,
    explanation: String.raw`ข้อจำกัดหลัก 5 ข้อของ LLM ได้แก่ (1) Knowledge Cutoff ไม่รู้เหตุการณ์หลังวันตัดรอบการเทรน, (2) Hallucinations, (3) Context Length Limit, (4) ไม่เหมาะกับข้อมูลตาราง Structured/Tabular Data (ควรใช้ Supervised ML มาตรฐานอย่าง Regression/XGBoost แทน), และ (5) Bias & Toxicity`
  },
  {
    id: "q-m6-04",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`จากรายงานแนวโน้ม Stanford HAI AI Index ในสไลด์ Lecture 12 (หน้า 1–4) ข้อสังเกตใดสะท้อนทิศทางของโมเดล AI ยุคปี 2024–2026 ได้ตรงตามข้อมูลจริง?`,
    choices: [
      String.raw`ขนาดพารามิเตอร์ขั้นต่ำของโมเดลที่ทำคะแนน MMLU เกิน 60% เล็กลงกว่า 140 เท่าภายใน 2 ปี (จาก PaLM 540B เหลือระดับ Phi-3-mini 3.8B) และช่องว่างคะแนนระหว่างโมเดลชั้นนำของสหรัฐฯ กับจีนแคบลงมาก`,
      String.raw`โมเดลขนาดเล็กต่ำกว่า 100B พารามิเตอร์ไม่สามารถทำคะแนน MMLU เกิน 20% ได้เลย จึงต้องเพิ่มขนาดโมเดลขึ้นปีละ 1,000 เท่าเท่านั้น`,
      String.raw`ประสิทธิภาพของ AI บนเกณฑ์ทดสอบคณิตศาสตร์ (MATH) และวิทยาศาสตร์ระดับปริญญาเอก (GPQA) ลดลงต่ำกว่าปี 2015 อย่างต่อเนื่อง`,
      String.raw`มีเพียงบริษัทเดียวในโลกที่พัฒนาโมเดลภาษาได้ โดยผู้พัฒนารายอื่นตามหลังอยู่เกิน 80% ในทุกเกณฑ์วัดผล`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามกราฟ Stanford HAI AI Index ในสไลด์ Lecture 12 หน้า 1–4: โมเดลที่มีความสามารถระดับ >60% บน MMLU มีขนาดเล็กลงอย่างก้าวกระโดดจาก PaLM (540B, พ.ค. 2022) เหลือเพียง Phi-3-mini (~3.8B, พ.ค. 2024) อีกทั้งช่องว่างคะแนนบน LMSYS Chatbot Arena ระหว่างโมเดลสหรัฐฯ กับจีน และระหว่างค่ายผู้พัฒนาชั้นนำแคบลงมาก`
  },
  {
    id: "q-m6-05",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ประโยคสำคัญที่ว่า "Ethics defines the principles. Governance operationalizes them." สื่อถึงความแตกต่างระหว่าง AI Ethics กับ AI Governance อย่างไร?`,
    choices: [
      String.raw`AI Ethics คือการเขียนโค้ดทดสอบระบบอัตโนมัติ ส่วน AI Governance คือการเลิกใช้กฎระเบียบทั้งหมดเพื่อให้พัฒนาโมเดลได้เร็วขึ้น`,
      String.raw`AI Ethics ตอบคำถามว่า "เราควรทำอะไร" โดยเน้นหลักการและคุณค่าเพื่อกำหนดทิศทาง (Direction); ส่วน AI Governance ตอบคำถามว่า "เราจะทำให้มั่นใจได้อย่างไรว่ามันเกิดขึ้นจริง" ผ่านนโยบาย การตรวจสอบ การอนุมัติ และหลักฐานที่ทำซ้ำได้ (Repeatability)`,
      String.raw`AI Ethics บังคับใช้เฉพาะกับผู้ใช้งานทั่วไป ส่วน AI Governance บังคับใช้เฉพาะกับฮาร์ดแวร์การ์ดจอเท่านั้น`,
      String.raw`ทั้งสองคำหมายถึงการทำสัญญารักษาความลับทางการค้าเพียงอย่างเดียวโดยไม่เกี่ยวข้องกับความเป็นธรรมหรือความโปร่งใส`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามตารางในสไลด์ Lecture 12 หน้า 14: AI Ethics มุ่งเน้น Principles & Values ("What should we do?" -> Outcome: Direction) ขณะที่ AI Governance นำหลักการเหล่านั้นมาแปลงเป็นระบบควบคุมจริงผ่าน Policies, Controls, Tests, Approvals, Monitoring & Accountability ("How do we make sure it happens?" -> Outcome: Repeatability)`
  },
  {
    id: "q-m6-06",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`จากสถิติของฐานข้อมูลอุบัติการณ์ AI (AI Incident Database) ที่แสดงในสไลด์ Lecture 12 อุตสาหกรรมภาคส่วนใดมีสัดส่วนรายงานผลกระทบและความเสียหายจากการใช้งาน AI สูงที่สุดเป็นอันดับ 1?`,
    choices: [
      String.raw`เกษตรกรรมและการประมง (Agriculture and fishing)`,
      String.raw`การบริหารราชการแผ่นดิน (Public administration — 7.5%)`,
      String.raw`บริการสุขภาพและสังคมสงเคราะห์ (Human health and social work — 5.2%)`,
      String.raw`ข้อมูลข่าวสารและการสื่อสาร (Information and communication — 33.9%) รองลงมาคือการขนส่งและคลังสินค้า (12.1%)`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามแผนภูมิในสไลด์ Lecture 12 หน้า 16: ภาคส่วนที่มีรายงานอุบัติการณ์ AI สูงสุดอันดับ 1 คือ Information and communication คิดเป็น 33.9% (เช่น โซเชียลมีเดีย ระบบค้นหา ข่าวปลอม และ GenAI) ตามด้วยอันดับ 2 คือ Transportation and storage 12.1% (เช่น รถยนต์ไร้คนขับ)`
  },
  {
    id: "q-m6-07",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "scenario",
    question: String.raw`เจ้าหน้าที่สินเชื่อเชื่อถือคำแนะนำของระบบ AI ให้ปฏิเสธคำขอกู้ของลูกค้าทันทีโดยไม่ตรวจสอบเอกสารหลักฐานที่ลูกค้ายื่นโต้แย้ง ทั้งที่มีหลักฐานชัดเจนว่าระบบประมวลผลผิดพลาด พฤติกรรมนี้ตรงกับอคติ (Bias) ชนิดใดใน 8 ประเภทของ AI Bias?`,
    choices: [
      String.raw`Automation Bias (อคติจากการพึ่งพาและหลงเชื่อระบบอัตโนมัติมากเกินไปแม้มีหลักฐานขัดแย้ง)`,
      String.raw`Sampling Bias (อคติจากการสุ่มตัวอย่างข้อมูลฝึกสอนไม่เป็นตัวแทนของประชากร)`,
      String.raw`Reporting Bias (อคติจากการที่ผู้คนมักบันทึกเฉพาะเหตุการณ์แปลกประหลาดมากกว่าเรื่องปกติ)`,
      String.raw`Measurement Bias (อคติจากเครื่องมือวัดหรือตัวแปรแทนที่มีความคลาดเคลื่อน)`
    ],
    answerIndex: 0,
    explanation: String.raw`ในสไลด์ Lecture 12 หน้า 21: Automation Bias คือความโน้มเอียงที่มนุษย์ให้ความไว้วางใจและปฏิบัติตามคำแนะนำของระบบอัตโนมัติอย่างไม่ตั้งคำถาม แม้จะมีข้อมูลหรือหลักฐานอื่นที่ชี้ว่าระบบอาจผิดพลาดก็ตาม`
  },
  {
    id: "q-m6-08",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`หลักจรรยาบรรณวิชาชีพของ ACM Code of Ethics มีหัวใจสำคัญข้อแรกสุดว่าอย่างไร และกล่าวถึงความรับผิดชอบต่อระบบ Machine Learning ไว้อย่างไรในข้อ 2.5?`,
    choices: [
      String.raw`ผลกำไรสูงสุดของผู้ถือหุ้นคือสิ่งสำคัญอันดับแรก และสามารถปล่อยโมเดล ML สู่สาธารณะได้ทันทีโดยไม่ต้องติดตามผล`,
      String.raw`ประโยชน์สุขของสาธารณชนคือสิ่งสำคัญสูงสุด ("The public good is the primary consideration") และต้องประเมินความเสี่ยงของระบบ ML อย่างรอบคอบเป็นพิเศษพร้อมเฝ้าระวังความเสี่ยงต่อเนื่องหลังนำไปใช้งานจริง มิฉะนั้นไม่ควรนำไปใช้งาน`,
      String.raw`นักพัฒนาไม่ต้องรับผิดชอบต่อผลกระทบใดๆ ของซอฟต์แวร์ เพราะความรับผิดชอบทั้งหมดตกเป็นของตัวอัลกอริทึมเอง`,
      String.raw`ห้ามเปิดเผยข้อจำกัดของระบบ AI ให้ลูกค้าทราบเพื่อรักษาความลับทางการค้าในทุกกรณี`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ Lecture 12 หน้า 18 และเว็บ ACM Code of Ethics: หลักการสูงสุดคือ "THE PUBLIC GOOD IS THE PRIMARY CONSIDERATION" และข้อ 2.5 กำหนดให้ต้องประเมินความเสี่ยงของระบบคอมพิวเตอร์อย่างครอบคลุม โดยเฉพาะระบบ Machine Learning ที่พฤติกรรมเปลี่ยนตามข้อมูลต้องได้รับการดูแลและประเมินความเสี่ยงต่อเนื่องหลัง Deploy`
  },
  {
    id: "q-m6-09",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ตามกรอบแนวคิด Responsible AI ของ Prof. Virginia Dignum (Umeå University) ระบบประยุกต์ใช้งาน AI ถูกนิยามว่าเป็นระบบเชิงสังคมและเทคนิค (Socio-Technical System) ที่มีคุณสมบัติหลัก 3 ประการใด?`,
    choices: [
      String.raw`Speed (ความเร็ว), Compression (การบีบอัด), Encryption (การเข้ารหัส)`,
      String.raw`Consciousness (จิตสำนึก), Emotion (อารมณ์), Morality (ศีลธรรมในตัวเอง)`,
      String.raw`Adaptability (การปรับตัวจากข้อมูล/ประสบการณ์), Interaction (การมีปฏิสัมพันธ์กับคนและสภาพแวดล้อม), Autonomy (การตัดสินใจดำเนินการได้เองในสภาพแวดล้อมซับซ้อน)`,
      String.raw`Volume (ปริมาณ), Velocity (ความเร็ว), Variety (ความหลากหลาย)`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามสไลด์ Lecture 12 หน้า 24 และ 43: AI ไม่ใช่แค่อัลกอริทึมหรือ ML เดี่ยวๆ แต่เป็น Socio-Technical System ที่มีคุณสมบัติหลัก 3 ด้านคือ Adaptability, Interaction และ Autonomy ซึ่งต้องถูกห่อหุ้มด้วยหลักจริยธรรมในการออกแบบ`
  },
  {
    id: "q-m6-10",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "medium",
    type: "concept",
    question: String.raw`หลักการ "ART" ในหัวข้อ Ethics IN Design และแกนหลัก 3 ด้านในการตัดสินใจของ AI ("How should AI make decisions?") ของ Prof. Virginia Dignum หมายถึงข้อใด?`,
    choices: [
      String.raw`ART = Accuracy, Recall, Threshold | 3 แกน = Fast, Cheap, Automated`,
      String.raw`ART = Automation, Robotics, Tensor | 3 แกน = Cloud, Edge, Quantum`,
      String.raw`ART = Alignment, Reinforcement, Tokenization | 3 แกน = Input, Hidden, Output`,
      String.raw`ART = Accountability (ตรวจสอบและชี้แจงได้), Responsibility (มีผู้รับผิดชอบชัดเจน), Transparency (โปร่งใสตรวจสอบได้) | 3 แกน = Morally acceptable, Socially accepted, Legally allowed`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามสไลด์ Lecture 12 หน้า 41 และ 43 (ที่อาจารย์ดอกจันสีเขียวเน้นทุกข้อ): การตัดสินใจของ AI ต้องสอดคล้องทั้ง 3 แกนคือ Morally acceptable (รับได้ทางศีลธรรม), Socially accepted (สังคมยอมรับ) และ Legally allowed (ถูกต้องตามกฎหมาย) และในกระบวนการออกแบบต้องมี ART ได้แก่ Accountability, Responsibility และ Transparency`
  },
  {
    id: "q-m6-11",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "hard",
    type: "concept",
    question: String.raw`ข้อใดจำแนกความแตกต่างระหว่าง Ethics IN Design, Ethics BY Design และ Ethics FOR Design(ers) รวมถึงแนวคิด Glass Box Approach ได้ถูกต้อง?`,
    choices: [
      String.raw`IN Design คือกระบวนการวิศวกรรมและธรรมาภิบาล (ART); BY Design คือการฝังค่านิยมลงในพฤติกรรมของ Agent (แปลง Values \(\leftrightarrow\) Norms \(\leftrightarrow\) Functionalities และตรวจสอบด้วย Glass Box ทั้งขั้นตีความและขั้นสังเกตผลจริง); ส่วน FOR Design คือจรรยาบรรณ มาตรฐาน และใบรับรองสำหรับมนุษย์ผู้พัฒนา`,
      String.raw`IN Design คือการเขียนกฎหมายลงโทษผู้ใช้งาน, BY Design คือการปิดซ่อนโค้ดเป็น Black Box และ FOR Design คือการปล่อยให้ AI เขียนจริยธรรมขึ้นเอง`,
      String.raw`ทั้ง 3 คำหมายถึงการเพิ่มค่าความแม่นยำ Accuracy ให้ถึง 99% โดยตัดคำอธิบายผลลัพธ์ทิ้งทั้งหมด`,
      String.raw`Glass Box Approach คือการทำตู้กระจกครอบหุ่นยนต์ในห้างสรรพสินค้าเพื่อไม่ให้ตกบันไดเลื่อนเท่านั้น`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามสไลด์ Lecture 12 หน้า 42, 52–55: Ethics IN Design เน้นกระบวนการออกแบบและกำกับดูแลระบบ (ART); Ethics BY Design เน้นการออกแบบตัวระบบอัตโนมัติให้ยึดโยงกับค่านิยมมนุษย์ผ่านลำดับชั้น Values \(\leftrightarrow\) Norms \(\leftrightarrow\) Functionalities และแนวทาง Glass Box (Doing the right thing = ตีความค่านิยมเป็นข้อกำหนดชัดเจน + Doing it right = เฝ้าสังเกตพฤติกรรมจริงเทียบกับหลักการ); ส่วน Ethics FOR Design(ers) เน้นจรรยาบรรณ มาตรฐาน และการกำกับดูแลมนุษย์ผู้สร้าง`
  },
  {
    id: "q-m6-12",
    moduleId: "m6",
    instructor: "chakarida",
    difficulty: "easy",
    type: "concept",
    question: String.raw`กรณีศึกษาการนำแผ่นสติกเกอร์ขาวดำชิ้นเล็กไปติดบนป้ายจราจร STOP แล้วทำให้โมเดลมองเห็นเป็นป้ายจำกัดความเร็ว 45 ไมล์/ชม. รวมถึงบทสรุปหน้าสุดท้ายของ Lecture 12 ("WE ARE RESPONSIBLE") สะท้อนข้อเท็จจริงใด?`,
    choices: [
      String.raw`AI มีความเข้าใจบริบทและสามัญสำนึกเทียบเท่ามนุษย์แล้ว จึงสามารถรับผิดทางกฎหมายแทนบริษัทผู้ผลิตได้ทั้งหมด`,
      String.raw`AI ไม่ใช่ปัญญาที่แท้จริง (จับเพียงรูปแบบสถิติในข้อมูลจึงเปราะบางต่อ Adversarial Examples และขาด Common-sense reasoning) และเครื่องจักรไม่ใช่ผู้รับผิดชอบ แต่มนุษย์ผู้พัฒนา องค์กร และผู้ใช้งานคือผู้ที่ต้องรับผิดชอบร่วมกัน`,
      String.raw`ป้ายจราจรทุกป้ายควรเปลี่ยนเป็นหน้าจอดิจิทัลเพื่อให้โมเดลไม่ต้องใช้ข้อมูลในการฝึกสอนอีกต่อไป`,
      String.raw`การลงนามรับรองหลักจริยธรรมระดับนานาชาติ (Endorsement) แปลว่าทุกบริษัทปฏิบัติตามกฎหมายครบถ้วน 100% โดยอัตโนมัติ`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ Lecture 12 หน้า 25–28, 33 และ 57: ตัวอย่างแพนด้า+สัญญาณรบกวนกลายเป็นชะนี และป้าย STOP กลายเป็นป้ายความเร็ว 45 พิสูจน์ว่า "AI IS NOT INTELLIGENCE!" (ขาดสามัญสำนึกและความเข้าใจความหมายจริง) อีกทั้ง Endorsement \(\neq\) Compliance และบทสรุปสำคัญที่สุดคือ "WE ARE RESPONSIBLE" — มนุษย์คือผู้กำหนดเป้าหมายและต้องเป็นผู้รับผิดชอบเสมอ`
  },

  {
    id: "q-m7-01",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ตามสไลด์ Classifications and Metrics ของ อ.พรชัย ข้อใดจำแนกกลุ่มอัลกอริทึม Parametric Models และ Non-parametric Models ได้ถูกต้องทั้งหมด?`,
    choices: [
      String.raw`Parametric: Naive Bayes, Logistic Regression, SVM | Non-parametric: K-Nearest Neighbors (KNN), Decision Trees`,
      String.raw`Parametric: KNN, Decision Trees, Random Forest | Non-parametric: Logistic Regression, Naive Bayes`,
      String.raw`Parametric: K-Means, KNN | Non-parametric: SVM, Linear Regression, Logistic Regression`,
      String.raw`ทุกอัลกอริทึมข้างต้นเป็น Non-parametric ทั้งหมดเพราะไม่ต้องสมมติความสัมพันธ์เชิงฟังก์ชันใดๆ`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามสไลด์หน้า 35 ของ อ.พรชัย: Parametric models (สมมติรูปสมการความสัมพันธ์ระหว่างตัวแปรต้นกับตัวแปรตาม) ได้แก่ Naive Bayes (NB), Logistic Regression (LR) และ Support Vector Machine (SVM); ส่วน Non-parametric models (ไม่สมมติรูปฟังก์ชันตายตัวล่วงหน้า) ได้แก่ K-Nearest Neighbors (KNN) และโมเดลตระกูล Decision Tree`
  },
  {
    id: "q-m7-02",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`หากต้องการแก้ปัญหา Multi-class Classification ที่มีคลาสเป้าหมายทั้งหมด \(N = 5\) คลาส โดยแปลงเป็นตัวจำแนกแบบ Binary Classifiers จำนวนโมเดลย่อยที่ต้องสร้างขึ้นด้วยวิธี One-vs-Rest (OvR) และวิธี One-vs-One (OvO) จะมีกี่โมเดลตามลำดับ?`,
    choices: [
      String.raw`OvR = \(10\) โมเดล, OvO = \(5\) โมเดล`,
      String.raw`OvR = \(5\) โมเดล, OvO = \(10\) โมเดล`,
      String.raw`OvR = \(5\) โมเดล, OvO = \(20\) โมเดล`,
      String.raw`OvR = \(4\) โมเดล, OvO = \(15\) โมเดล`
    ],
    answerIndex: 1,
    explanation: String.raw`วิธี One-vs-Rest (OvR เช่นใน Logistic Regression) สร้าง \(N = 5\) โมเดล (แต่ละคลาสเทียบกับคลาสที่เหลือรวมกัน แล้วเลือกโมเดลที่ให้ความน่าจะเป็นสูงสุด) ส่วนวิธี One-vs-One (OvO เช่นใน SVM ที่อาจารย์เขียนกำกับว่า MCQ!) จับคู่ทุกคลาสแบบ \(\binom{N}{2} = \frac{N(N-1)}{2} = \frac{5 \times 4}{2} = 10\) โมเดล แล้วตัดสินด้วยผลโหวตเสียงข้างมาก`
  },
  {
    id: "q-m7-03",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ข้อใดอธิบายความแตกต่างระหว่าง Binary Classification, Multi-class Classification และ Multi-label Classification ได้ถูกต้อง?`,
    choices: [
      String.raw`Multi-class ยอมให้ 1 ตัวอย่างมีได้หลายป้ายกำกับพร้อมกัน ส่วน Multi-label บังคับให้เลือกเพียง 1 ป้ายกำกับเท่านั้น`,
      String.raw`Binary และ Multi-class กำหนดให้แต่ละตัวอย่างได้รับป้ายกำกับเพียง 1 คลาสเท่านั้น (จาก 2 คลาส หรือมากกว่า 2 คลาสที่ไม่ซ้อนทับกัน); ส่วน Multi-label ยอมให้ 1 ตัวอย่างมีป้ายกำกับได้ตั้งแต่ \(0\) หรือหลายป้ายกำกับพร้อมกัน (เช่น ภาพหนึ่งมีทั้งสุนัข แมว และนก)`,
      String.raw`ทั้งสามประเภททำนายค่าตัวเลขทศนิยมต่อเนื่องเหมือนกันทั้งหมด ต่างกันเฉพาะจำนวนตัวแปรต้น`,
      String.raw`Multi-label Classification เป็นอัลกอริทึมแบบ Unsupervised Learning ที่ไม่ต้องใช้ป้ายกำกับในการฝึกสอน`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์หน้า 40 (และลายมืออาจารย์ที่เน้นว่า Multi-class = "only 1 คำตอบ"): Binary เลือก 1 คลาสจาก 2 คลาส; Multi-class เลือก 1 คลาสจากมากกว่า 2 คลาสที่แยกขาดจากกัน; ส่วน Multi-label เป็น Supervised ML ที่ติดป้ายกำกับให้ตัวอย่างหนึ่งได้ศูนย์หรือหลายป้ายพร้อมกัน`
  },
  {
    id: "q-m7-04",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในการสร้าง Decision Tree ด้วยเกณฑ์ Gini Impurity (\(\text{Gini} = 1 - \sum p_i^2\)) กำหนดให้โหนดแม่มีบ้าน \(10\) หลัง (ราคา High \(5\) หลัง, Low \(5\) หลัง) เมื่อทดสอบแบ่งกิ่งด้วยฟีเจอร์ทำเล ได้กิ่งที่ 1 จำนวน \(5\) หลัง (High \(4\), Low \(1\)) และกิ่งที่ 2 จำนวน \(5\) หลัง (High \(1\), Low \(4\)) ค่า Gini ของโหนดแม่ และค่า Weighted Gini หลังการแบ่งมีค่าเท่าใด?`,
    choices: [
      String.raw`\(\text{Gini}_{\text{แม่}} = 1.00,\quad \text{Weighted Gini} = 0.64\)`,
      String.raw`\(\text{Gini}_{\text{แม่}} = 0.50,\quad \text{Weighted Gini} = 0.48\)`,
      String.raw`\(\text{Gini}_{\text{แม่}} = 0.50,\quad \text{Weighted Gini} = 0.32\)`,
      String.raw`\(\text{Gini}_{\text{แม่}} = 0.25,\quad \text{Weighted Gini} = 0.16\)`
    ],
    answerIndex: 2,
    explanation: String.raw`โหนดแม่มีสัดส่วน 5/10 และ 5/10 จึงได้ \(\text{Gini}_{\text{แม่}} = 1 - (0.5^2 + 0.5^2) = 0.50\) กิ่งลูกที่ 1 มีสัดส่วน \(0.8\) และ \(0.2\) ได้ \(\text{Gini}_1 = 1 - (0.8^2 + 0.2^2) = 1 - 0.68 = 0.32\) กิ่งลูกที่ 2 มีสัดส่วน \(0.2\) และ \(0.8\) ได้ \(\text{Gini}_2 = 0.32\) ค่าเฉลี่ยถ่วงน้ำหนัก \(\text{Weighted Gini} = \frac{5}{10}(0.32) + \frac{5}{10}(0.32) = 0.32\) (เลือกฟีเจอร์ที่ทำให้ Weighted Gini ต่ำที่สุด)`
  },
  {
    id: "q-m7-05",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "hard",
    type: "calculation",
    question: String.raw`ในการสร้างต้นไม้ตัดสินใจแบบ ID3 ด้วยค่า Entropy (\(-\sum p_i \log_2 p_i\)) และ Information Gain บนข้อมูล \(12\) รายการ (ซื้อไอศกรีม Yes \(6\), No \(6\) \(\implies \text{Entropy}_{\text{แม่}} = 1.0\)) หากแบ่งด้วยตัวแปรสภาพอากาศได้ 3 กิ่งย่อยคือ Sunny \(4\) รายการ (3 Yes, 1 No; \(\text{Entropy} \approx 0.811\)), Cloudy \(4\) รายการ (3 Yes, 1 No; \(\text{Entropy} \approx 0.811\)) และ Rainy \(4\) รายการ (0 Yes, 4 No; \(\text{Entropy} = 0\)) ค่า Information Gain ของตัวแปรสภาพอากาศเท่ากับเท่าใด?`,
    choices: [
      String.raw`\(\text{IG} \approx 0.541\)`,
      String.raw`\(\text{IG} \approx 0.189\)`,
      String.raw`\(\text{IG} = 0.000\)`,
      String.raw`\(\text{IG} \approx 0.459\)`
    ],
    answerIndex: 3,
    explanation: String.raw`คำนวณ Weighted Entropy ของกิ่งลูก: \(E_{\text{children}} = \frac{4}{12}(0.811) + \frac{4}{12}(0.811) + \frac{4}{12}(0) \approx 0.2703 + 0.2703 + 0 = 0.541\) ดังนั้น \(\text{Information Gain} = \text{Entropy}_{\text{แม่}} - E_{\text{children}} = 1.0 - 0.541 = 0.459\) (ใน ID3 จะเลือกฟีเจอร์ที่ให้ค่า IG สูงที่สุดเป็นโหนดราก)`
  },
  {
    id: "q-m7-06",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`ในการจำแนกด้วย Naïve Bayes หากคำนวณคะแนนดิบก่อนปรับค่า (Unnormalized score) ของตัวอย่างทดสอบ \(X\) ได้ \(P(X \mid \text{Yes})P(\text{Yes}) = 0.005\) และ \(P(X \mid \text{No})P(\text{No}) = 0.020\) ค่าความน่าจะเป็นภายหลังที่ปรับสเกลแล้ว (Normalized Posterior Probability) ของคลาส Yes และ No มีค่าเท่าใด และควรทำนายเป็นคลาสใด?`,
    choices: [
      String.raw`\(P(\text{Yes} \mid X) = 0.20,\; P(\text{No} \mid X) = 0.80\) \(\implies\) ทำนายคลาส No`,
      String.raw`\(P(\text{Yes} \mid X) = 0.25,\; P(\text{No} \mid X) = 0.75\) \(\implies\) ทำนายคลาส No`,
      String.raw`\(P(\text{Yes} \mid X) = 0.80,\; P(\text{No} \mid X) = 0.20\) \(\implies\) ทำนายคลาส Yes`,
      String.raw`\(P(\text{Yes} \mid X) = 0.005,\; P(\text{No} \mid X) = 0.995\) \(\implies\) ทำนายคลาส No`
    ],
    answerIndex: 0,
    explanation: String.raw`ผลรวมคะแนนดิบของทุกคลาสเท่ากับ \(0.005 + 0.020 = 0.025\) นำมาหารปรับค่าเพื่อให้ความน่าจะเป็นรวมกันได้ \(1.0\): \(P(\text{Yes} \mid X) = \frac{0.005}{0.025} = 0.20\) (20%) และ \(P(\text{No} \mid X) = \frac{0.020}{0.025} = 0.80\) (80%) จึงตอบคลาส No (ตรงกับตัวอย่าง Play Golf หน้า 69 ของสไลด์ อ.พรชัย)`
  },
  {
    id: "q-m7-07",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดกล่าวถึง Logistic Regression และ Support Vector Machine (SVM) ได้ถูกต้องตามเนื้อหาสไลด์ของ อ.พรชัย?`,
    choices: [
      String.raw`Logistic Regression ใช้ทำนายค่าตัวเลขต่อเนื่องไม่จำกัดช่วง ส่วน SVM ใช้ได้เฉพาะงานจัดกลุ่มที่ไม่มีป้ายกำกับเท่านั้น`,
      String.raw`Logistic Regression เป็นโมเดลจำแนกประเภทที่ใช้ฟังก์ชัน Sigmoid \(\sigma(z) = \frac{1}{1+e^{-z}} \in [0,1]\) (ฟีเจอร์กลุ่มต้องทำ One-Hot Encoding ก่อน); ส่วน SVM หา Hyperplane ที่ขยาย Margin จากจุด Support Vectors ให้กว้างที่สุด และใช้ Kernel Trick ยกมิติเมื่อข้อมูลไม่เป็นเส้นตรง`,
      String.raw`จุดข้อมูลทุกจุดที่อยู่ไกลจากเส้นแบ่งมากที่สุดใน SVM เรียกว่า Support Vectors และหากลบออกจะทำให้เส้นแบ่งเปลี่ยนทันที`,
      String.raw`ที่ค่า \(z = 0\) ฟังก์ชัน Sigmoid จะให้ค่าเท่ากับ \(0.0\) พอดี และใช้เกณฑ์ตัดสินคลาสที่ค่า \(0.0\)`
    ],
    answerIndex: 1,
    explanation: String.raw`แม้ชื่อจะมีคำว่า Regression แต่ Logistic Regression เป็นโมเดลจำแนกคลาส (Classification) ที่ใช้ Sigmoid บีบค่าให้อยู่ในช่วงความน่าจะเป็น \([0,1]\) โดย \(\sigma(0) = 0.5\) ส่วน SVM หาเส้น/ระนาบแบ่งที่ทำให้ระยะ Margin ถึงจุดที่อยู่ใกล้เส้นแบ่งที่สุด (Support Vectors) มีค่ามากที่สุด และแก้ข้อมูลไม่เป็นเส้นตรงด้วย Kernel Trick เช่น RBF หรือ Polynomial`
  },
  {
    id: "q-m7-08",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในการเลือกใช้วิธีวัดระยะทาง 4 รูปแบบสำหรับ KNN และการเปรียบเทียบ Lazy vs. Eager Learning ข้อใดถูกต้อง?`,
    choices: [
      String.raw`KNN เป็น Eager Learner ที่ใช้เวลาเทรนนานมากแต่ทำนายผลเร็ว และใช้ Euclidean Distance กับตัวแปรข้อความโดยตรง`,
      String.raw`Minkowski Distance ที่กำหนด \(p = 1\) คือ Euclidean Distance และเมื่อ \(p = 2\) คือ Hamming Distance`,
      String.raw`KNN เป็น Lazy Learner (จดจำข้อมูลไว้คำนวณตอนถูกถาม); โดย Euclidean (\(l_2, p=2\)) เหมาะกับตัวเลขหน่วยคล้ายกัน, Manhattan (\(l_1, p=1\)) เหมาะกับตัวเลขต่างหน่วยกัน, และ Hamming Distance ใช้นับจำนวนคุณลักษณะ Categorical/Binary ที่ไม่ตรงกัน`,
      String.raw`Hamming Distance ระหว่างรหัสไบนารี 0100 กับ 1110 มีค่าเท่ากับ \(10\) เพราะนำเลขฐานสิบมาลบกันโดยตรง`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามสไลด์หน้า 58–65: KNN เป็น Lazy Learner (เวลาเทรนแทบเป็นศูนย์ แต่เวลาทดสอบสูง) ส่วน Minkowski Distance \(\left(\sum |x_{1i}-x_{2i}|^p\right)^{1/p}\) เมื่อ \(p=1\) คือ Manhattan (\(l_1\)) และเมื่อ \(p=2\) คือ Euclidean (\(l_2\)) ขณะที่ Hamming Distance นับจำนวนตำแหน่งที่ค่าต่างกัน (เช่น ` + "`0100`" + ` กับ ` + "`1110`" + ` ต่างกันที่หลักที่ 1 และหลักที่ 3 รวมเท่ากับ \(2\))`
  },
  {
    id: "q-m7-09",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`กำหนด Confusion Matrix ของงานจำแนกสายพันธุ์ดอกไอริส 3 คลาส (รวม \(45\) ตัวอย่าง): คลาส Setosa ทายถูก \(16\) จาก \(16\) ต้น, คลาส Versicolor ทายถูก \(17\) จาก \(18\) ต้น (ทายผิดเป็น Virginica \(1\) ต้น), และคลาส Virginica ทายถูก \(11\) จาก \(11\) ต้น ค่า Micro Accuracy และ Macro Accuracy มีค่าเท่าใดตามลำดับ?`,
    choices: [
      String.raw`\(\text{Micro Accuracy} = 0.9815,\quad \text{Macro Accuracy} = 0.9778\)`,
      String.raw`\(\text{Micro Accuracy} = 0.9500,\quad \text{Macro Accuracy} = 0.9500\)`,
      String.raw`\(\text{Micro Accuracy} = 0.9444,\quad \text{Macro Accuracy} = 1.0000\)`,
      String.raw`\(\text{Micro Accuracy} = 0.9778 \;(44/45),\quad \text{Macro Accuracy} = 0.9815 \;((1 + 0.9444 + 1)/3)\)`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามตัวอย่างสไลด์หน้า 49 ของ อ.พรชัย: Micro Accuracy รวมผลทายถูกแนวทแยงทุกคลาสหารด้วยจำนวนตัวอย่างทั้งหมด \(= \frac{16+17+11}{45} = \frac{44}{45} \approx 0.9778\) ส่วน Macro Accuracy คำนวณสัดส่วนทายถูกรายคลาสก่อน (\(16/16 = 1.00\), \(17/18 \approx 0.9444\), \(11/11 = 1.00\)) แล้วนำมาเฉลี่ยให้น้ำหนักเท่ากันทุกคลาส \(= \frac{2.9444}{3} \approx 0.9815\)`
  },
  {
    id: "q-m7-10",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ตามขั้นตอนมาตรฐาน 9 ข้อของการทำ 5-Fold Cross Validation ร่วมกับ Holdout Test Set (80% Train / 20% Test) หลังจากที่เราจูนบน 5 Folds จนได้ชุด Hyperparameters ที่ให้ค่าความแม่นยำเฉลี่ยสูงสุดแล้ว ขั้นตอนถัดไปที่ถูกต้องก่อนนำไปวัดผลบนชุด Test 20% คือข้อใด?`,
    choices: [
      String.raw`นำชุด Hyperparameters ที่ดีที่สุดนั้นมาฝึกสอนโมเดลใหม่ตั้งแต่ต้น (Train from scratch) บนชุดข้อมูล Train ทั้งก้อน 80% อีกหนึ่งครั้งเพื่อให้ได้โมเดลสุดท้าย แล้วจึงนำไปทดสอบกับชุด Test 20% เพียงครั้งเดียว`,
      String.raw`นำชุด Test 20% มารวมเข้ากับ 80% แล้วทำ 5-Fold Cross Validation ซ้ำเพื่อเปลี่ยนค่า Hyperparameters อีกรอบ`,
      String.raw`เลือกเฉพาะ Fold ย่อยก้อนเดียวที่มีขนาด 16% มาเป็นโมเดลสุดท้ายโดยทิ้งข้อมูลอีก 64% ที่เหลือไปเลย`,
      String.raw`ใช้ชุด Test 20% ทดสอบวนซ้ำทุกชุด Hyperparameters แล้วเลือกค่าที่ได้คะแนนบนชุด Test สูงที่สุด`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามสไลด์หน้า 44 ของ อ.พรชัย (ข้อ 6–8): เมื่อได้ชุด Hyperparameters ที่ดีที่สุดจากการทำ 5-Fold CV บนข้อมูล 80% แล้ว ให้นำค่า Hyperparameters นั้นมาเทรนใหม่บนข้อมูล Train ทั้งก้อน 80% (ไม่ต้องแบ่ง Validation แล้ว) เพื่อให้โมเดลสุดท้ายได้เรียนรู้จากข้อมูลมากที่สุด จากนั้นจึงนำไปวัดผลกับชุด Holdout Test 20% ที่เก็บแยกไว้ตอนท้ายสุดเพียงครั้งเดียว`
  },
  {
    id: "q-m7-11",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในการจัดกลุ่มข้อมูลแบบ Unsupervised Learning ข้อใดอธิบายคุณสมบัติของ K-Means และการเลือกอัลกอริทึมทดแทนสำหรับข้อมูลประเภท Categorical หรือข้อมูลแบบผสม (Mixed Data) ได้ถูกต้อง?`,
    choices: [
      String.raw`K-Means รับประกันว่าทุกกลุ่มที่แบ่งได้จะมีจำนวนสมาชิกเท่ากันเสมอ และให้ผลลัพธ์เหมือนเดิม 100% ไม่ว่าจะสุ่มจุดเริ่มต้นอย่างไร`,
      String.raw`K-Means ใช้ย่อค่า WCSS บนข้อมูลตัวเลขที่ผ่านการ Normalize/Scale แล้ว (เลือก \(K\) ด้วย Elbow หรือ Silhouette); หากเป็นข้อมูล Categorical ล้วนควรใช้ K-Modes (ใช้ฐานนิยมและนับค่าที่ไม่ตรงกัน), หากเป็นข้อมูลผสมตัวเลขกับกลุ่มควรใช้ K-Prototypes, และหากยอมให้ 1 จุดสังกัดได้หลายกลุ่มตามน้ำหนักความน่าจะเป็นเรียกว่า Fuzzy C-Means`,
      String.raw`การแปลงตัวแปร Categorical ด้วย One-Hot Encoding ทำให้ K-Means คำนวณระยะทางได้สมบูรณ์แบบโดยไม่ต้องใช้อัลกอริทึมอื่นเลย`,
      String.raw`Fuzzy C-Means คือการจัดกลุ่มแบบ Hard Clustering ที่บังคับให้สมาชิกทุกจุดต้องสังกัดกลุ่มเดียวด้วยค่า 0 หรือ 1 เท่านั้น`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ชุด K-means clustering basics ของ อ.พรชัย: K-Means เป็น Hard clustering แบบ Non-deterministic (สุ่มจุดศูนย์กลางเริ่มต้นต่างกันอาจได้ผลต่างกัน และไม่ได้บังคับให้ขนาดกลุ่มเท่ากัน) ต้องทำ Feature Scaling ก่อนเสมอ เพราะใช้ระยะทาง Euclidean ย่อค่า \(\text{WCSS} = \sum \|x_i^{(j)} - c_j\|^2\) ส่วนข้อมูลกลุ่มล้วนใช้ K-Modes, ข้อมูลผสมตัวเลข+กลุ่มใช้ K-Prototypes และการจัดกลุ่มแบบนุ่มนวล (Soft clustering) ใช้ Fuzzy C-Means`
  },
  {
    id: "q-m7-12",
    moduleId: "m7",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ตามเกณฑ์การแปลผลค่า AUC (Area Under the ROC Curve) ในสไลด์ของ อ.พรชัย และการเลือกใช้คะแนน \(F_\beta\) ข้อใดถูกต้อง?`,
    choices: [
      String.raw`ค่า \(\text{AUC} = 0.55\) จัดอยู่ในเกณฑ์ Good และ \(F_2\) ให้น้ำหนักกับ Precision มากกว่า Recall`,
      String.raw`ค่า \(\text{AUC} = 0.85\) จัดอยู่ในเกณฑ์ Good (\(0.8\text{–}0.9\)), ค่า \(0.9\text{–}1.0\) คือ Excellent, \(0.5\text{–}0.6\) คือ Failed; ส่วน \(F_2\) (\(\beta=2\)) ให้น้ำหนักกับ Recall มากกว่า Precision ขณะที่ \(F_{0.5}\) ให้น้ำหนักกับ Precision มากกว่า Recall`,
      String.raw`ค่า \(\text{AUC} = 0.0\) คือตัวจำแนกที่แม่นยำสมบูรณ์แบบที่สุด ส่วน \(\text{AUC} = 1.0\) คือการทายสุ่มโยนเหรียญ`,
      String.raw`\(F_1\)-Score คำนวณจากค่าเฉลี่ยเลขคณิต \(\frac{\text{Precision}+\text{Recall}}{2}\) จึงให้ค่าสูงแม้ตัวใดตัวหนึ่งเป็นศูนย์`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์หน้า 51–56: ตารางเกรด AUC คือ \(0.9\text{–}1.0\) Excellent, \(0.8\text{–}0.9\) Good, \(0.7\text{–}0.8\) Fair, \(0.6\text{–}0.7\) Poor, \(0.5\text{–}0.6\) Failed; และสูตร \(F_\beta = (1+\beta^2)\frac{PR}{\beta^2 P + R}\) เมื่อ \(\beta = 2\) (\(F_2\)) จะให้ความสำคัญกับ Recall สูงกว่า ส่วน \(\beta = 0.5\) (\(F_{0.5}\)) จะให้ความสำคัญกับ Precision สูงกว่า`
  },
  {
    id: "q-m8-01",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ตามกรอบแนวคิดการทำความเข้าใจภาพข้อมูล 3 ขั้นตอนของ Andy Kirk (2019) ลำดับขั้นที่ถูกต้องจากฝั่งที่ผู้สร้างภาพควบคุมได้ ไปสู่ฝั่งที่ผู้รับชมตีความคุณค่าต่อตนเองคือข้อใด?`,
    choices: [
      String.raw`Comprehending \(\longrightarrow\) Collecting \(\longrightarrow\) Plotting`,
      String.raw`Coding \(\longrightarrow\) Filtering \(\longrightarrow\) Exporting`,
      String.raw`Perceiving ("เห็นอะไร" — Visualiser Control) \(\longrightarrow\) Interpreting ("แปลว่าอะไรในบริบทเรื่องนั้น") \(\longrightarrow\) Comprehending ("มีความหมายต่อฉันอย่างไร / ต้องทำอะไรต่อ" — Viewer Control)`,
      String.raw`Interpreting \(\longrightarrow\) Perceiving \(\longrightarrow\) Memorizing`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามสไลด์ All about visualizations หน้า 16: กระบวนการจากข้อมูลสู่ความเข้าใจมี 3 ขั้นตอนตามลำดับคือ 1) Perceiving (รับรู้ว่าเห็นข้อมูลและรูปทรงอะไร), 2) Interpreting (ตีความว่าจุดเด่นหรือรูปแบบนั้นหมายความว่าอย่างไร), และ 3) Comprehending (เข้าใจคุณค่าต่อตนเองและนำไปตัดสินใจลงมือทำ)`
  },
  {
    id: "q-m8-02",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`ในการแยกแยะคำศัพท์พื้นฐานระหว่าง Graph, Plot และ Chart ตามสไลด์ของ อ.พรชัย ข้อใดกล่าวถูกต้อง?`,
    choices: [
      String.raw`Graph คือการลงจุดข้อมูลกระจายตัว, Plot คือการวาดรูปไอคอนผลไม้ และ Chart คือสมการพีชคณิตเท่านั้น`,
      String.raw`Graph คือการลากเส้นของฟังก์ชันคณิตศาสตร์หรือข้อมูลต่อเนื่อง; Plot คือการลงจุดพิกัดบนระบบแกน (เช่น Scatter plot); ส่วน Chart คือการใช้รูปทรงหรือสัญลักษณ์อื่นๆ แทนข้อมูล (รวมถึง Bar chart, Pie chart, แผนที่ และ Network "graph"/Tree ในทางคอมพิวเตอร์ก็นับเป็น Chart ในนิยามนี้)`,
      String.raw`Network graph และแผนภูมิรูปภาพ (Pictograph) จัดเป็น Plot เท่านั้น ห้ามเรียกว่า Chart`,
      String.raw`ทั้งสามคำห้ามใช้กับข้อมูลเชิงปริมาณและต้องใช้กับข้อมูลข้อความเท่านั้น`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ All about visualizations หน้า 28: Graph = วาดเส้น (ของฟังก์ชันหรือข้อมูลต่อเนื่อง), Plot = ลงจุดบนระบบพิกัด, และ Chart = ใช้รูปทรงและสัญลักษณ์อื่นๆ แทนข้อมูล โดยอาจารย์ระบุข้อยกเว้นชัดเจนว่า Network "graphs" และ "trees" ในวิทยาการคอมพิวเตอร์รวมถึง Maps และ Pictographs จัดอยู่ในหมวด Chart`
  },
  {
    id: "q-m8-03",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดเรียงลำดับความแม่นยำในการรับรู้ Visual Cues ของสายตามนุษย์จาก **แม่นยำที่สุด ไปหา แม่นยำน้อยที่สุด** ได้ถูกต้องตามสไลด์ Data Viz Fundamentals (หน้า 27–28)?`,
    choices: [
      String.raw`Color Hue > Color Saturation > Volume (3D) > Area (2D) > Angle > Length > Position`,
      String.raw`Area (2D) > Volume (3D) > Angle > Color Hue > Position > Length > Direction`,
      String.raw`Length > Angle > Color Hue > Position > Area (2D) > Saturation > Volume (3D)`,
      String.raw`Position > Length > Angle > Direction > Area (2D) > Volume (3D) > Color Saturation > Color Hue`
    ],
    answerIndex: 3,
    explanation: String.raw`ลำดับความแม่นยำในการเปรียบเทียบค่าตัวเลขด้วยสายตามนุษย์จากมากไปน้อยคือ: 1. Position (ตำแหน่ง เช่น Scatter/Dot plot) > 2. Length (ความยาว เช่น Bar chart) > 3. Angle (มุม เช่น Pie chart) > 4. Direction (ทิศทาง/ความชัน) > 5. Area (พื้นที่ 2 มิติ) > 6. Volume (ปริมาตร 3 มิติ) > 7. Color Saturation (ความอิ่มตัวสี) > 8. Color Hue (เฉดสี)`
  },
  {
    id: "q-m8-04",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดกล่าวถึง Visual Cue ที่ใช้อ่าน Pie Chart เทียบกับ Donut Chart และกฎความซื่อตรงในการสร้างกราฟ (Visual Integrity) ได้ถูกต้อง?`,
    choices: [
      String.raw`Pie Chart อ่านค่าจากมุมที่จุดศูนย์กลาง (Angle) และผลรวมทุกชิ้นต้องเท่ากับ 100% พอดี; Donut Chart อ่านค่าจากความยาวส่วนโค้ง (Arc Length) เพราะจุดศูนย์กลางถูกเจาะออก; และ Bar Chart ต้องเริ่มแกนค่าที่ศูนย์ (0) เสมอเพื่อไม่ให้สัดส่วนความสูงบิดเบือนเกินจริง`,
      String.raw`Pie Chart อ่านค่าจากความอิ่มตัวของสี ส่วน Bar Chart ควรตัดแกน Y ให้เริ่มที่ค่าต่ำสุดของข้อมูลเสมอเพื่อให้แท่งดูต่างกันหลายเท่า`,
      String.raw`Donut Chart อ่านค่าจากปริมาตรทรงกลม 3 มิติ และผลรวมสัดส่วนของ Pie Chart สามารถเกิน 180% ได้`,
      String.raw`ทั้ง Pie Chart และ Donut Chart มีความแม่นยำในการอ่านค่าสูงกว่า Bar Chart และ Position Plot เสมอ`
    ],
    answerIndex: 0,
    explanation: String.raw`ตามสไลด์ Data Viz Fundamentals หน้า 21, 22 และ 31: Pie chart ใช้มุม (Angle) เป็นตัวสื่อค่าและผลรวมทุกส่วนต้องครบ 100% เสมอ ส่วน Donut chart ไม่มีจุดยอดมุมตรงกลางจึงเปลี่ยนไปรับรู้ด้วยความยาวส่วนโค้ง (Arc length) และกราฟแท่ง (Bar chart) ห้ามตัดแกนเริ่มที่ค่าอื่นที่ไม่ใช่ 0 เพราะความยาวแท่งจะหลอกตาผู้ชม`
  },
  {
    id: "q-m8-05",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "calculation",
    question: String.raw`เมื่อนำ Boxplot มาเทียบกับการแจกแจงปกติมาตรฐาน (Normal Distribution) ขอบรั้วนอกสุดคำนวณจาก \([Q_1 - 1.5\,\text{IQR},\; Q_3 + 1.5\,\text{IQR}]\) หากชุดข้อมูลที่มีการแจกแจงปกติมีจำนวนตัวอย่างทั้งหมด \(N = 100{,}000\) รายการ จะคาดหมายได้ว่ามีจุดข้อมูลที่อยู่นอกรั้ว (Outliers) รวมทั้งสองฝั่งประมาณกี่จุด?`,
    choices: [
      String.raw`ประมาณ \(0\) จุด เพราะการแจกแจงปกติไม่มี Outliers เลย`,
      String.raw`ประมาณ \(700\) จุด (คิดเป็น \(0.7\%\) ของข้อมูลทั้งหมด แบ่งเป็นฝั่งซ้าย \(0.35\%\) และฝั่งขวา \(0.35\%\))`,
      String.raw`ประมาณ \(5{,}000\) จุด (คิดเป็น \(5.0\%\) ของข้อมูลทั้งหมด)`,
      String.raw`ประมาณ \(24{,}650\) จุด (คิดเป็น \(24.65\%\) ของข้อมูลทั้งหมด)`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์หน้า 51 ของทั้งสองชุด: บนการแจกแจงปกติ กล่องกลาง (\(Q_1\) ถึง \(Q_3\)) กินพื้นที่ \(50\%\), เส้นหนวดซ้ายและขวากินพื้นที่ข้างละ \(24.65\%\) (รวม \(49.3\%\)) และจุดที่หลุดพ้นรั้ว \(\pm 2.698\sigma\) กลายเป็น Outliers จะมีสัดส่วนคงที่เท่ากับ \(0.7\%\) เสมอ (\(0.35\%\) ซ้าย + \(0.35\%\) ขวา) ดังนั้นเมื่อ \(N = 100{,}000\) จะมี Outliers ประมาณ \(100{,}000 \times 0.007 = 700\) จุด (ซึ่งเป็นเหตุผลที่ต้องใช้ Boxenplot สำหรับข้อมูลขนาดใหญ่!)`
  },
  {
    id: "q-m8-06",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดอธิบายจุดเด่นเฉพาะตัวของ Violin Plot และ Boxenplot (Letter-Value Plot) เมื่อเทียบกับ Boxplot มาตรฐานได้ถูกต้อง?`,
    choices: [
      String.raw`Violin Plot ใช้แสดงสัดส่วนงบประมาณที่ไหลข้ามแผนก ส่วน Boxenplot ใช้ระบายสีแผนที่จังหวัดตามความหนาแน่นประชากร`,
      String.raw`Violin Plot ผสาน Boxplot เข้ากับกราฟความหนาแน่น KDE ทั้งสองข้างทำให้มองเห็นการแจกแจงที่มีหลายยอด (Multimodal distribution) ได้; ส่วน Boxenplot ออกแบบมาสำหรับข้อมูลขนาดใหญ่โดยซอยแบ่งครึ่งส่วนหางออกไปเรื่อยๆ (\(1/2, 1/4, 1/8, \dots\)) เพื่อแสดงรูปร่างบริเวณหางแทนการพล็อตจุด Outliers ทับกันดำมืด`,
      String.raw`Boxenplot ใช้ได้เฉพาะกับข้อมูลที่มีจำนวนตัวอย่างน้อยกว่า 10 ตัวเท่านั้น ส่วน Violin Plot ห้ามใช้กับข้อมูลตัวเลขต่อเนื่อง`,
      String.raw`ทั้ง Violin Plot และ Boxenplot ซ่อนค่ามัธยฐานและการกระจายตัวของข้อมูลทั้งหมดเหลือเพียงตัวเลขค่าเฉลี่ยตัวเดียว`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ All about visualizations หน้า 52–56: Boxplot ธรรมดามองไม่เห็นว่าข้อมูลมียอดเดียวหรือสองยอด (Bimodal/Multimodal) จึงใช้ Violin Plot (Boxplot + rotated KDE) เข้ามาช่วย ส่วนในข้อมูลขนาดใหญ่ที่ Boxplot จะแสดงจุด Outliers ทับกันแน่นบริเวณหาง Boxenplot จะแบ่งครึ่งส่วนหางซ้ำๆ เป็นกล่องย่อยตามค่า Letter Values เพื่อให้เห็นรายละเอียดการกระจายที่ปลายหางชัดเจน`
  },
  {
    id: "q-m8-07",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`หากต้องการแสดงการไหลและกระจายตัวของงบประมาณประจำปีจากก้อนใหญ่ไปยังฝ่ายต่างๆ (Marketing, Operations, R&D) แล้วแตกแขนงต่อไปยังหมวดค่าใช้จ่ายย่อย โดยให้ **ความกว้างของแถบเส้นเชื่อมแปรผันตรงกับปริมาณการไหล** ควรเลือกใช้แผนภูมิชนิดใด?`,
    choices: [
      String.raw`Choropleth Map`,
      String.raw`Stem-and-Leaf Plot`,
      String.raw`Sankey Diagram`,
      String.raw`Radar / Spider Chart`
    ],
    answerIndex: 2,
    explanation: String.raw`Sankey Diagram เป็นแผนภูมิแสดงการไหล (Flow visualization) ที่ความกว้างของแถบลูกศรเชื่อมระหว่างแต่ละขั้นแปรผันตามปริมาณหรือขนาดของการไหล เหมาะอย่างยิ่งกับการแสดงการกระจายงบประมาณ พลังงาน หรือการเปลี่ยนผ่านสถานะในระบบ`
  },
  {
    id: "q-m8-08",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ในการแสดงข้อมูลโครงสร้างลำดับชั้น (Hierarchical Data) เช่น มูลค่าตลาดของหุ้นในดัชนี S&P 500 นับร้อยตัวแยกตามกลุ่มอุตสาหกรรมพร้อมแสดงเปอร์เซ็นต์การขึ้นลงของราคาด้วยสีเขียว-แดงในพื้นที่จำกัด แผนภูมิใดเหมาะสมที่สุด และต่างจาก Sunburst Chart อย่างไร?`,
    choices: [
      String.raw`Treemap — ใช้สี่เหลี่ยมผืนผ้าซ้อนกันเป็นลำดับชั้นโดยพื้นที่ใบแทนขนาดตัวเลขและสีแทนตัวแปรอีกมิติ (แสดงรายการนับพันได้คุ้มพื้นที่); ขณะที่ Sunburst Chart แสดงลำดับชั้นแบบวงกลมหลายวงแผ่รัศมีออกจากศูนย์กลางสู่ขอบนอก`,
      String.raw`Rug Plot — ใช้ขีดสั้นๆ ริมแกน X เพื่อแสดงหุ้นนับพันตัวซ้อนกันในมิติเดียว`,
      String.raw`Pareto Chart — ใช้รูปสามเหลี่ยมด้านเท่าแสดงอัตราส่วนของตัวแปร 3 ตัวที่รวมกันได้ค่าคงที่`,
      String.raw`Candlestick Chart — ใช้เจาะจงสำหรับแสดงโครงสร้างต้นไม้ของหมวดหมู่สินค้าโดยไม่มีแกนเวลา`
    ],
    answerIndex: 0,
    explanation: String.raw`จากตัวอย่าง Finviz S&P 500 ในคาบเรียนและสไลด์: Treemap แสดงข้อมูลลำดับชั้นด้วยรูปสี่เหลี่ยมผืนผ้าซ้อนย่อย (พื้นที่ = มูลค่าตลาด Market Cap, สี = % การเปลี่ยนแปลงราคา) ส่วน Sunburst Chart คือแผนภูมิวงกลมหลายระดับ (Multi-level pie chart) ที่ไล่จากโหนดรากวงในออกไปหาใบวงนอก`
  },
  {
    id: "q-m8-09",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดอธิบายความสัมพันธ์และความแตกต่างระหว่าง Mosaic Plot กับ Spine Plot สำหรับข้อมูลเชิงคุณภาพ (Categorical Variables) ได้ถูกต้อง?`,
    choices: [
      String.raw`ทั้งคู่ใช้แสดงความสัมพันธ์ของตัวแปรตัวเลขทศนิยมต่อเนื่อง 3 มิติบนระบบพิกัดทรงกลมเท่านั้น`,
      String.raw`Mosaic Plot ใช้วิเคราะห์ตัวแปรเชิงกลุ่มตั้งแต่ \(2\) ตัวแปรขึ้นไป (เช่น เพศ อายุ และการรอดชีวิตบนเรือไททานิก) โดยทั้งความกว้างและความสูงของช่องสี่เหลี่ยมแปรผันตามสัดส่วนจนพื้นที่แทนจำนวนข้อมูล; ส่วน Spine Plot คือกรณีเฉพาะของ Mosaic Plot สำหรับ \(2\) ตัวแปรเท่านั้น (กราฟแท่งซ้อน 100% ที่ความกว้างแต่ละแท่งแปรผันตามจำนวนรวมและติดชิดกันไร้ช่องว่าง)`,
      String.raw`Spine Plot รองรับตัวแปรเชิงกลุ่มได้ตั้งแต่ 10 ตัวแปรขึ้นไป ส่วน Mosaic Plot ใช้ได้กับตัวแปรเดียวเท่านั้น`,
      String.raw`Mosaic Plot บังคับให้ความกว้างของทุกคอลัมน์ต้องเท่ากันเสมอและเว้นช่องว่างห่างกัน 50%`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์ All about visualizations หน้า 35–36: Mosaic Plot แสดงข้อมูลเชิงคุณภาพตั้งแต่ 2 ตัวแปรขึ้นไปโดยพื้นที่ของแต่ละช่องย่อยแปรผันตรงกับจำนวนตัวอย่างในกลุ่มนั้น ส่วน Spine Plot เป็นกรณีเฉพาะของ Mosaic Plot ที่จำกัดเฉพาะ 2 ตัวแปรเท่านั้น โดยแท่งซ้อน 100% จะมีความกว้างตามขนาดกลุ่มและวางชิดติดกันโดยไม่มีช่องว่าง`
  },
  {
    id: "q-m8-10",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "easy",
    type: "concept",
    question: String.raw`โรงงานหล่อโลหะต้องการจัดลำดับความสำคัญของสาเหตุของเสียที่พบบ่อยที่สุด (ตามหลัก 80/20) โดยแสดงกราฟแท่งเรียงความถี่จากมากไปน้อยควบคู่กับเส้นกราฟเปอร์เซ็นต์สะสม (0–100%) ควรใช้แผนภูมิชนิดใด?`,
    choices: [
      String.raw`Ternary Plot`,
      String.raw`Choropleth Map`,
      String.raw`Waterfall Chart`,
      String.raw`Pareto Chart`
    ],
    answerIndex: 3,
    explanation: String.raw`ตามสไลด์หน้า 44: Pareto Chart ผสมกราฟแท่งที่เรียงลำดับความถี่ของปัญหาจากมากไปน้อยเข้ากับกราฟเส้นแสดงเปอร์เซ็นต์สะสมรวม (Cumulative total %) เพื่อช่วยให้ทีมงานมองเห็นสาเหตุหลักไม่กี่ข้อที่สร้างผลกระทบส่วนใหญ่และจัดลำดับการแก้ไขได้อย่างตรงจุด`
  },
  {
    id: "q-m8-11",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`เมื่อพล็อต Scatter Plot ของข้อมูลสองตัวแปรที่มีจำนวนจุดมหาศาลจนจุดทับซ้อนกันแน่นทึบมองไม่เห็นความหนาแน่นที่แท้จริง (ปัญหา Over-plotting) แผนภูมิกลุ่มใดในสไลด์ถูกออกแบบมาเพื่อแก้ปัญหานี้โดยเฉพาะ และ Stripplot ต่างจาก Swarmplot อย่างไร?`,
    choices: [
      String.raw`ใช้ Pie Chart แก้ปัญหา Over-plotting; ส่วน Stripplot ห้ามมีจุดทับกันแต่ Swarmplot ยอมให้จุดทับกันสนิท`,
      String.raw`ใช้ 2D Histogram (Density Heatmap) หรือ Hexbin Plot แบ่งพื้นที่เป็นช่องสี่เหลี่ยม/หกเหลี่ยมระบายสีตามความหนาแน่นเพื่อแก้ Over-plotting; ส่วนข้อมูลแยกกลุ่มนั้น Stripplot ขยับจุดแบบสุ่ม (Jitter) จึงยังอาจทับกันได้บ้าง ขณะที่ Swarmplot (Beeswarm) จัดวางจุดให้ไม่ทับซ้อนกันเลยแต่ขยายขนาดกับข้อมูลชุดใหญ่ได้ไม่ดี`,
      String.raw`ใช้ Sparkline แก้ปัญหา Over-plotting; ส่วน Swarmplot เหมาะที่สุดสำหรับชุดข้อมูลที่มีขนาดเกิน 10 ล้านจุด`,
      String.raw`ใช้ Funnel Chart แก้ปัญหา Over-plotting และทั้ง Stripplot กับ Swarmplot คือกราฟเส้นค่าเฉลี่ยเคลื่อนที่`
    ],
    answerIndex: 1,
    explanation: String.raw`ตามสไลด์หน้า 46 และ 65–68: 2D Histogram และ Hexbin Plot รวมจุดที่ตกในช่องสี่เหลี่ยมหรือหกเหลี่ยมย่อยแล้วแทนจำนวนด้วยระดับสี ช่วยแก้ปัญหา Over-plotting ใน Scatter plot ขนาดใหญ่ ส่วนการพล็อตจุดตามหมวดหมู่ Stripplot สุ่มขยับตำแหน่งเล็กน้อย (อาจยังซ้อนกัน) ขณะที่ Swarmplot เรียงจุดไม่ให้ทับกันเลย (เหมาะกับข้อมูลขนาดเล็ก-กลาง)`
  },
  {
    id: "q-m8-12",
    moduleId: "m8",
    instructor: "pornchai",
    difficulty: "medium",
    type: "concept",
    question: String.raw`ข้อใดจับคู่ชนิดของภาพข้อมูลเฉพาะทาง (Choropleth Map, Cluster Map, Candlestick Chart, Infographics vs. Dashboards) กับคำอธิบายที่ถูกต้องครบทุกส่วน?`,
    choices: [
      String.raw`Choropleth Map คือแผนที่จุดพิกัดรายบ้าน; Cluster Map คือกราฟแท่งเดี่ยว; และ Dashboard เป็นภาพนิ่งสำหรับอ่านผ่านตาใน 3 วินาที`,
      String.raw`Candlestick Chart ใช้กล่องแสดงค่าสูงสุด-ต่ำสุด และใช้ไส้เทียนแสดงราคาเปิด-ปิด โดยสีแดงแปลว่าราคาปิดสูงกว่าราคาเปิด`,
      String.raw`Choropleth Map ระบายสีขอบเขตพื้นที่ภูมิศาสตร์ตามค่าสถิติรวม ("quantity in area"); Cluster Map คือ Heatmap ที่จัดกลุ่มแถวและคอลัมน์พร้อมต้นไม้ Dendrogram; Candlestick ใช้ตัวกล่องแสดงราคา Open–Close และไส้เทียนแสดง High–Low (สีเขียวเมื่อปิดสูงกว่าเปิด); ส่วน Infographics เน้นเล่าเรื่องให้ผู้บริหารกวาดตาเข้าใจไว ขณะที่ Dashboards เน้นการกดกรองและสำรวจข้อมูลเชิงโต้ตอบ`,
      String.raw`Dendrogram คือแผนภูมิรูปกรวยสำหรับวัดอัตราการหลุดของลูกค้าในเว็บไซต์อีคอมเมิร์ซ`
    ],
    answerIndex: 2,
    explanation: String.raw`ตามสไลด์ All about visualizations หน้า 20–21, 62–63, 73–74 และ 83: Choropleth map แปลตรงตัวว่า "quantity in area" (ระบายสีพื้นที่เช่น 77 จังหวัดของไทยตามอัตราการติดเชื้อ), Cluster map รวม Heatmap เข้ากับ Dendrogram ของการจัดกลุ่มลำดับชั้น, Candlestick แสดง Open-Close ด้วยตัวเทียนและ High-Low ด้วยไส้เทียน (เขียว=ขึ้น, แดง=ลง), และ Infographics ต่างจาก Dashboards ตรงเวลาที่ใช้ดูและความสามารถในการกดกรองสำรวจเชิงโต้ตอบ`
  }
];
