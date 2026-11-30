window.STUDY_MODULES = window.STUDY_MODULES || [];

window.STUDY_MODULES.push(
  // =========================================================================
  // MODULE 1: LECTURE 07 — Classification Performance Evaluation
  // =========================================================================
  {
    id: "m1",
    order: 1,
    code: "LEC 07",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "Classification Performance Evaluation",
    subtitle: "Confusion Matrix, Precision/Recall/F1, Cost Matrix, Cross-Validation & ROC-AUC",
    icon: "📊",
    summaryPoints: [
      String.raw`แยกแยะขั้นตอน Induction (สร้างโมเดลจาก Training Set) และ Deduction (นำโมเดลไปทำนาย Test Set) พร้อมเข้าใจปัญหา Overfitting จาก Noise หรือข้อมูลเบาบาง และหลัก Occam's Razor (ถ้าแม่นพอกัน ให้เลือกโมเดลที่ซับซ้อนน้อยกว่า)`,
      String.raw`แม่นยำโครงสร้าง Confusion Matrix (\(2 \times 2\)): แยกแยะ FP (Type I Error / เตือนหลอก) กับ FN (Type II Error / พลาดตรวจไม่เจอ) และคำนวณครบทั้ง 8 ค่า (Accuracy, Error Rate, Precision, Recall/TPR, \(F_1\), Specificity/TNR, FPR, FNR)`,
      String.raw`ระวังกับดัก Class Imbalance ที่ได้ Accuracy สูงลวงตา (เช่น 99.9%) แต่ Recall = 0% และรู้ว่า \(F_1\)-score ไม่สนใจค่า TN (\(d\)) เพียงตัวเดียว`,
      String.raw`คำนวณ Cost Matrix \(C(i|j)\) ได้แม่นยำ: โมเดลที่มี Accuracy ต่ำกว่าอาจชนะหากให้ Total Cost ต่ำกว่า (เช่น \(M_1 = 3{,}910\) ชนะ \(M_2 = 4{,}255\)) พร้อมจับคู่ Metric ให้ตรงโจทย์ธุรกิจ`,
      String.raw`เข้าใจการแบ่ง Train/Validation/Test, มาตรฐานอุตสาหกรรม 10-Fold Stratified Cross-Validation, LOOCV, Bootstrap และการอ่านกราฟ ROC-AUC ทั้งพิกัดมุมและกรณีเส้นกราฟตัดกัน (Crossing Curves)`
    ],
    sections: [
      {
        id: "m1-s1",
        title: "พื้นฐาน Classification, Overfitting 2 สาเหตุ & Occam's Razor",
        badge: "Concept",
        html: String.raw`
          <p>ความสัมพันธ์ภาพรวมของศาสตร์ข้อมูลคือ \(\text{AI} \supset \text{ML} \supset \text{DL}\) โดยมี <strong>Data Science (DS)</strong> ซ้อนทับอยู่กับทั้งสามวงเพื่อสกัดความรู้เชิงลึก (Insights) จากข้อมูลทั้งแบบมีโครงสร้างและไร้โครงสร้างมาช่วย <strong>ตัดสินใจทางธุรกิจได้ดีขึ้น</strong> ขณะที่ฝั่งวิศวกรรม ML/AI ยังมุ่งสร้างระบบอัตโนมัติเต็มรูปแบบ เช่น หุ่นยนต์สำรวจดาวอังคาร (Mars Rover) หรือระบบคัดกรองเบาหวานขึ้นตา 5 ระยะ (5-stage Diabetic Retinopathy)</p>

          <h4>1) กระบวนการจำแนกประเภทข้อมูล (Classification: Tan, Steinbach, Kumar)</h4>
          <ul>
            <li><strong>Induction (<code>Learn Model</code>):</strong> ขั้นตอนเรียนรู้และสร้างตัวจำแนก (Classifier) จากข้อมูลที่มีเฉลย (<strong>Training Set</strong>)</li>
            <li><strong>Deduction (<code>Apply Model</code>):</strong> ขั้นตอนนำโมเดลที่สร้างเสร็จไปทำนายคลาสของข้อมูลใหม่ที่ไม่เคยเห็นมาก่อน (<strong>Unseen Test Set</strong>)</li>
            <li><strong>ประเภทของคลาสเป้าหมาย:</strong> แบ่งเป็น <strong>Binary Classification</strong> (2 คลาส เช่น <code>Spam / Not Spam</code>) และ <strong>Multi-Class Classification</strong> (มากกว่า 2 คลาส เช่น แยกโรค <code>Covid-19 / Common cold / Tonsillitis</code> หรือระดับความรุนแรงเบาหวานขึ้นตา 5 ระยะ)</li>
          </ul>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์: Decision Tree ไม่จำเป็นต้องมีเพียงต้นเดียว (Cheat Tax Dataset)</strong>
            <p>ข้อมูลผู้เสียภาษีชุดเดียวกันสามารถสร้าง Decision Tree ที่แตกต่างกัน (เช่น ต้นที่ 1 ใช้ <code>Refund</code> เป็นราก vs ต้นที่ 2 ใช้ <code>MarSt</code> เป็นราก) แต่ได้ Accuracy 100% บน Training Set เหมือนกันทุกประการ! ตัวอย่างการไล่สาย <strong>Deduction</strong> เมื่อพบข้อมูลใหม่ <code>(Refund = No, MarSt = Married, TaxInc = 80K)</code>: เริ่มจากราก <code>Refund = No</code> \(\to\) ลงมากิ่ง <code>MarSt = Married</code> \(\to\) ตกที่ใบคำตอบ <strong><code>Cheat = No</code></strong> ทันที</p>
          </div>

          <h4>2) Underfitting vs. Generalized vs. Overfitting</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>สภาวะของโมเดล</th>
                  <th>ลักษณะความซับซ้อน</th>
                  <th>Training Error</th>
                  <th>Test Error</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Underfitting</strong></td>
                  <td>โมเดลเรียบง่ายเกินไป (กิ่งน้อยเกินไป) จับรูปแบบหลักไม่ได้</td>
                  <td>สูง</td>
                  <td>สูง</td>
                </tr>
                <tr>
                  <td><strong>Generalized (เหมาะสม)</strong></td>
                  <td>ความซับซ้อนพอดี จับรูปแบบจริงได้โดยไม่จำสัญญาณรบกวน</td>
                  <td>ต่ำ</td>
                  <td>ต่ำที่สุด</td>
                </tr>
                <tr>
                  <td><strong>Overfitting</strong></td>
                  <td>โมเดลซับซ้อนเกินไป (แตกกิ่งถี่ยิบ) ท่องจำข้อมูลเทรน</td>
                  <td>ต่ำมาก (\(\to 0\))</td>
                  <td>พุ่งสูงขึ้น!</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>สาเหตุหลัก 2 ประการของ Overfitting ใน Decision Tree:</strong></p>
          <ol>
            <li><strong>Overfitting due to Noise:</strong> มีจุดข้อมูลที่ป้ายกำกับผิดพลาดหรือเป็นสัญญาณรบกวน ทำให้ต้นไม้พยายามแตกกิ่งย่อยพิเศษเพื่อล้อมจับจุด Noise เหล่านั้น</li>
            <li><strong>Overfitting due to Insufficient Examples:</strong> บางบริเวณของปริภูมิข้อมูลมีตัวอย่างน้อยเกินไปหรือว่างเปล่า ทำให้โหนดใบตัดสินใจจากเรคคอร์ดจำนวนหยิบมือที่ไม่เป็นตัวแทนของประชากรจริง</li>
          </ol>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: หลักมีดโกนของอ็อกแคม (Occam's Razor)</strong>
            <p>เมื่อเปรียบเทียบ 2 โมเดลที่มีค่าความคลาดเคลื่อนในการวางนัยทั่วไปใกล้เคียงกัน (<strong>Similar generalization errors</strong>) ให้เลือก <strong>โมเดลที่ซับซ้อนน้อยกว่าเสมอ</strong> (<em>"ถ้า model ทำนายเก่งพอกัน \(\to\) เลือก model ที่ซับซ้อนน้อย"</em>) ดังนั้นการประเมินโมเดลที่ดีต้องคำนึงถึงความซับซ้อนของโมเดลควบคู่ไปด้วย</p>
          </div>
        `
      },
      {
        id: "m1-s2",
        title: "Confusion Matrix (2×2), Type I/II Errors & สูตรวัดผลครบ 8 ตัว",
        badge: "Formula",
        html: String.raw`
          <p>ตามมาตรฐานในสไลด์เรียน ตาราง <strong>Confusion Matrix</strong> ขนาด \(2 \times 2\) กำหนดให้ <strong>แถว (Rows) = คลาสจริง (Actual Class)</strong> และ <strong>คอลัมน์ (Columns) = คลาสที่ทำนาย (Predicted Class)</strong>:</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Actual \ Predicted</th>
                  <th>Predicted: Yes (+)</th>
                  <th>Predicted: No (-)</th>
                  <th>รวมตามคลาสจริง</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Actual: Yes (+)</strong></td>
                  <td>\(a = \mathbf{TP}\) (True Positive)<br><em>ทายบวกถูก</em></td>
                  <td>\(b = \mathbf{FN}\) (False Negative)<br><em><strong>Type II Error</strong> (Missed detection)</em></td>
                  <td>\(\#\text{Positives} = a + b\)</td>
                </tr>
                <tr>
                  <td><strong>Actual: No (-)</strong></td>
                  <td>\(c = \mathbf{FP}\) (False Positive)<br><em><strong>Type I Error</strong> (False alarm)</em></td>
                  <td>\(d = \mathbf{TN}\) (True Negative)<br><em>ทายลบถูก</em></td>
                  <td>\(\#\text{Negatives} = c + d\)</td>
                </tr>
                <tr>
                  <td><strong>รวมตามคลาสที่ทาย</strong></td>
                  <td>\(\text{Pred Pos} = a + c\)</td>
                  <td>\(\text{Pred Neg} = b + d\)</td>
                  <td>\(N = a + b + c + d\)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout tip">
            <strong>💡 เทคนิคจำไว: แยก Type I กับ Type II Error ไม่ให้สลับกัน</strong>
            <ul>
              <li><strong>FP = Type I Error (False Alarm / กระต่ายตื่นตูม):</strong> ของจริงเป็นลบ แต่โมเดลร้องเตือนว่าเป็นบวก (เช่น อีเมลงานปกติถูกตีเป็นสแปม)</li>
              <li><strong>FN = Type II Error (Missed Detection / หลุดรอด):</strong> ของจริงเป็นบวก แต่โมเดลบอกปกติ (เช่น ผู้ป่วยมะเร็งจริงแต่ตรวจไม่พบ — อันตรายถึงชีวิต!)</li>
            </ul>
          </div>

          <div class="formula-box">
            <h4>สรุปสูตรการวัดประสิทธิภาพทั้ง 8 ตัวชี้วัด</h4>
            \[
              \text{Accuracy} = \frac{\text{TP} + \text{TN}}{N}, \qquad
              \text{Error Rate} = \frac{\text{FP} + \text{FN}}{N} = 1 - \text{Accuracy}
            \]
            \[
              \text{Precision} = \frac{\text{TP}}{\text{TP} + \text{FP}} \quad \text{(ในบรรดาที่ทายว่าบวก บวกจริงกี่ส่วน)}
            \]
            \[
              \text{Recall (Sensitivity / TPR)} = \frac{\text{TP}}{\text{TP} + \text{FN}} \quad \text{(ในบรรดาของจริงที่เป็นบวกทั้งหมด ตามจับเจอได้กี่ส่วน)}
            \]
            \[
              F_1\text{ Score} = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2\text{TP}}{2\text{TP} + \text{FP} + \text{FN}}
            \]
            \[
              \text{Specificity (TNR)} = \frac{\text{TN}}{\text{TN} + \text{FP}} \quad \text{(ในบรรดาของจริงที่เป็นลบทั้งหมด คัดกรองออกถูกกี่ส่วน)}
            \]
            \[
              \text{FPR} = \frac{\text{FP}}{\text{FP} + \text{TN}} = 1 - \text{Specificity}, \qquad
              \text{FNR} = \frac{\text{FN}}{\text{FN} + \text{TP}} = 1 - \text{Recall}
            \]
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: ตัวชี้วัดใดเพิกเฉยช่องไหนในตาราง? (Metric Cost Biases)</strong>
            <ul>
              <li><strong>Precision</strong> ไม่นำค่า <code>FN</code> และ <code>TN</code> มาคำนวณเลย</li>
              <li><strong>Recall</strong> ไม่นำค่า <code>FP</code> และ <code>TN</code> มาคำนวณเลย</li>
              <li><strong>\(F_1\)-measure</strong> รวมทั้ง TP, FP, FN เข้าด้วยกัน จึง <strong>เพิกเฉยเฉพาะค่า <code>TN</code> (\(d\)) เพียงตัวเดียวเท่านั้น!</strong> จึงเหมาะมากเมื่อคลาสลบมีจำนวนมหาศาล</li>
            </ul>
          </div>
        `
      },
      {
        id: "m1-s3",
        title: "โจทย์คำนวณจากสไลด์ (N=200, N=12, มะเร็ง N=10,000) & กับดัก Imbalance",
        badge: "Worked Example",
        html: String.raw`
          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ที่ 1: คำนวณครบ 8 ค่า (\(N = 200\))</strong>
            <p>กำหนดให้ \(\text{TP} = 80,\; \text{FN} = 40,\; \text{FP} = 20,\; \text{TN} = 60\) (รวม \(N = 200\), บวกจริง \(= 120\), ลบจริง \(= 80\)):</p>
            <ul>
              <li>\(\text{Accuracy} = \frac{80 + 60}{200} = \frac{140}{200} = \mathbf{0.70}\) (70%) และ \(\text{Error Rate} = 1 - 0.70 = \frac{60}{200} = \mathbf{0.30}\) (30%)</li>
              <li>\(\text{Precision} = \frac{80}{80 + 20} = \frac{80}{100} = \mathbf{0.80}\) (80%)</li>
              <li>\(\text{Recall (TPR / Sensitivity)} = \frac{80}{80 + 40} = \frac{80}{120} \approx \mathbf{0.667}\) (66.7%)</li>
              <li>\(F_1 = \frac{2 \times 0.80 \times 0.6667}{0.80 + 0.6667} = \frac{160}{160 + 20 + 40} = \frac{160}{220} \approx \mathbf{0.727}\) (72.7%)</li>
              <li>\(\text{Specificity (TNR)} = \frac{60}{60 + 20} = \frac{60}{80} = \mathbf{0.75}\) (75%)</li>
              <li>\(\text{FPR} = 1 - 0.75 = \frac{20}{80} = \mathbf{0.25}\) และ \(\text{FNR} = 1 - 0.667 = \frac{40}{120} \approx \mathbf{0.333}\)</li>
            </ul>
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ที่ 2 & 3: แบบฝึกหัด 12 แถว และระบบคัดกรองมะเร็ง (\(N = 10{,}000\))</strong>
            <ul>
              <li><strong>แบบฝึกหัด 12 เรคคอร์ด (สไลด์หน้า 29):</strong> นับได้ \(\text{TP}=4,\; \text{FN}=2,\; \text{FP}=2,\; \text{TN}=4\) จะได้ค่าสมมาตรเท่ากันหมดคือ \(\text{Accuracy} = \frac{8}{12} = \mathbf{66.7\%}\) และ \(\text{Precision} = \text{Recall} = \text{Specificity} = F_1 = \frac{4}{6} = \mathbf{66.7\%}\)</li>
              <li><strong>โจทย์คัดกรองมะเร็ง (Cancer Classifier, \(N = 10{,}000\), สไลด์หน้า 36):</strong> กำหนด \(\text{TP}=90,\; \text{FN}=210,\; \text{FP}=140,\; \text{TN}=9{,}560\)
                <ul>
                  <li>\(\text{Accuracy} = \frac{90 + 9{,}560}{10{,}000} = \frac{9{,}650}{10{,}000} = \mathbf{96.5\%}\) (Error Rate \(= \mathbf{3.5\%}\)) — <em>ดูเผินๆ เหมือนแม่นมาก!</em></li>
                  <li>\(\text{Sensitivity (Recall)} = \frac{90}{90 + 210} = \frac{90}{300} = \mathbf{30.0\%}\) — <em>จับผู้ป่วยมะเร็งจริงได้แค่ 30% หลุดรอดไปถึง 70%!</em></li>
                  <li>\(\text{Specificity} = \frac{9{,}560}{9{,}560 + 140} = \frac{9{,}560}{9{,}700} = \mathbf{98.56\%}\)</li>
                  <li>\(\text{Precision} = \frac{90}{90 + 140} = \frac{90}{230} = \mathbf{39.13\%}\)</li>
                  <li>\(F_1\text{ Score} = \frac{2(90)}{2(90) + 140 + 210} = \frac{180}{530} = \mathbf{33.96\%}\)</li>
                </ul>
              </li>
            </ul>
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: กับดัก Class Imbalance Accuracy Trap</strong>
            <p>สมมติชุดข้อมูลมี Class 0 จำนวน <strong>9,990 ตัว</strong> และ Class 1 (คลาสสำคัญที่สนใจ) เพียง <strong>10 ตัว</strong> หากสร้างโมเดลที่มักง่ายทายว่า <code>Class 0</code> ทุกเคส จะได้ \(\text{Accuracy} = \frac{9{,}990}{10{,}000} = \mathbf{99.9\%}\) ทันที แต่มี <strong>Recall ของ Class 1 = 0%</strong> (ใช้งานจริงไม่ได้เลย!) ดังนั้นเมื่อข้อมูลไม่สมดุล ห้ามดูแค่ Accuracy เด็ดขาด ให้พิจารณา Precision, Recall และ \(F_1\)</p>
          </div>
        `
      },
      {
        id: "m1-s4",
        title: "Cost Matrix C(i|j) & Weighted Accuracy (M1 = 3,910 vs M2 = 4,255)",
        badge: "Worked Example",
        html: String.raw`
          <p>ในงานจริงความผิดพลาดแต่ละประเภทมีราคาความเสียหายไม่เท่ากัน เราจึงนิยามตารางต้นทุน <strong>Cost Matrix \(C(i|j)\)</strong> แทนต้นทุนของการทำนายว่าเป็นคลาส \(i\) เมื่อคลาสจริงคือ \(j\) (หากต้นทุนติดลบ หมายถึงได้รับรางวัลหรือผลประโยชน์ตอบแทน)</p>

          <div class="formula-box">
            <h4>สูตรคำนวณต้นทุนรวม (Total Cost) และความแม่นยำถ่วงน้ำหนัก (Weighted Accuracy)</h4>
            \[
              \text{Total Cost} = a \cdot C(+|+) + b \cdot C(-|+) + c \cdot C(+|-) + d \cdot C(-|-)
            \]
            \[
              \text{Weighted Accuracy} = \frac{w_1 a + w_4 d}{w_1 a + w_2 b + w_3 c + w_4 d}
            \]
            <p>โดยที่ \(a=\text{TP},\; b=\text{FN},\; c=\text{FP},\; d=\text{TN}\) และเป้าหมายคือเลือกโมเดลที่ให้ <strong>Total Cost ต่ำที่สุด</strong></p>
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์: เปรียบเทียบโมเดล \(M_1\) vs \(M_2\) ด้วย Cost Matrix</strong>
            <p>กำหนดตารางต้นทุน: \(C(+|+) = -1\), \(C(-|+) = 100\) (พลาด FN แพงมาก!), \(C(+|-) = 1\), \(C(-|-) = 0\) บนข้อมูลทดสอบ \(N = 500\) ตัว:</p>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>โมเดล</th>
                    <th>TP (\(a\))</th>
                    <th>FN (\(b\))</th>
                    <th>FP (\(c\))</th>
                    <th>TN (\(d\))</th>
                    <th>Accuracy</th>
                    <th>การคำนวณ Total Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>โมเดล \(M_1\)</strong></td>
                    <td>150</td>
                    <td>40</td>
                    <td>60</td>
                    <td>250</td>
                    <td>\(\frac{400}{500} = \mathbf{80\%}\)</td>
                    <td>\(150(-1) + 40(100) + 60(1) + 250(0) = -150 + 4{,}000 + 60 = \mathbf{3{,}910}\)</td>
                  </tr>
                  <tr>
                    <td><strong>โมเดล \(M_2\)</strong></td>
                    <td>250</td>
                    <td>45</td>
                    <td>5</td>
                    <td>200</td>
                    <td>\(\frac{450}{500} = \mathbf{90\%}\)</td>
                    <td>\(250(-1) + 45(100) + 5(1) + 200(0) = -250 + 4{,}500 + 5 = \mathbf{4{,}255}\)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p><strong>สรุปผลการตัดสินใจ:</strong> ต้องเลือก <strong>โมเดล \(M_1\)</strong> แม้จะมี Accuracy เพียง 80% (ต่ำกว่า \(M_2\) ที่ได้ 90%) เพราะ \(M_1\) เกิด FN น้อยกว่า 5 เคส จึงประหยัดต้นทุนรวมได้มากกว่า (\(3{,}910 < 4{,}255\))</p>
          </div>
        `
      },
      {
        id: "m1-s5",
        title: "ตาราง Business Alignment — เลือก Metric ให้ตรงเป้าหมายธุรกิจ",
        badge: "Exam Trap",
        html: String.raw`
          <p>ข้อสอบมักยกสถานการณ์ธุรกิจหรือการแพทย์มาให้ แล้วถามว่าควรเลือกใช้ตัวชี้วัดใดเป็นหลัก สรุปหลักการจับคู่จากสไลด์ได้ดังนี้:</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ตัวชี้วัด (Metric)</th>
                  <th>เงื่อนไขที่เหมาะสมที่สุด</th>
                  <th>ตัวอย่างงานจริง (Use Cases)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Accuracy</strong></td>
                  <td>สัดส่วนคลาสสมดุลกัน (Balanced data) และต้นทุนความผิดพลาดของ FP กับ FN เท่ากัน</td>
                  <td>จำแนกภาพแมว vs สุนัข ที่มีสัดส่วนข้อมูล 50/50</td>
                </tr>
                <tr>
                  <td><strong>Precision</strong></td>
                  <td>ต้นทุนของ <strong>FP สูงมาก</strong> — ต้องการหลีกเลี่ยง False Alarm (ถ้าทายว่าบวก ต้องชัวร์จริงๆ)</td>
                  <td><strong>ระบบกรองอีเมลขยะ (Spam Filter)</strong> — ห้ามส่งอีเมลติดต่องานสำคัญลงถังขยะเด็ดขาด</td>
                </tr>
                <tr>
                  <td><strong>Recall (Sensitivity)</strong></td>
                  <td>ต้นทุนของ <strong>FN สูงมาก</strong> — ห้ามปล่อยให้เคสบวกหลุดรอดไปได้แม้แต่รายเดียว</td>
                  <td><strong>คัดกรองโรคร้ายแรง / มะเร็งระยะเริ่มต้น</strong> — ยอมตรวจซ้ำดีกว่าปล่อยผู้ป่วยกลับบ้าน</td>
                </tr>
                <tr>
                  <td><strong>\(F_1\) Score</strong></td>
                  <td>ข้อมูลไม่สมดุลอย่างหนัก (Highly imbalanced) และต้องการสมดุลระหว่างทั้ง Precision และ Recall</td>
                  <td><strong>ตรวจจับธุรกรรมทุจริตบัตรเครดิต (Fraud Detection)</strong></td>
                </tr>
                <tr>
                  <td><strong>ROC-AUC</strong></td>
                  <td>ต้องการวัดความสามารถในการจัดลำดับคะแนนและแยกแยะคลาสในภาพรวม <strong>ครอบคลุมทุกค่า Threshold</strong></td>
                  <td><strong>การจัดอันดับเครดิตสินเชื่อ (Credit Scoring)</strong></td>
                </tr>
                <tr>
                  <td><strong>Log Loss</strong></td>
                  <td>โมเดลส่งค่าออกเป็นความน่าจะเป็น (Probabilities) โดยจะ <strong>ลงโทษหนักมากหากทายผิดด้วยความมั่นใจสูง</strong></td>
                  <td><strong>พยากรณ์อากาศ</strong>, การเทรนโมเดล Deep Learning</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m1-s6",
        title: "การแบ่งชุดข้อมูล (3-Way Split), Learning Curve & Cross-Validation 6 วิธี",
        badge: "Concept",
        html: String.raw`
          <h4>1) การแบ่งข้อมูลมาตรฐาน 3 ส่วน (3-Way Split) & Learning Curve</h4>
          <ul>
            <li><strong>Training Set (70–80%):</strong> ใช้สอนโมเดลเพื่อปรับค่าพารามิเตอร์ภายใน (เช่น น้ำหนัก หรือเงื่อนไขแตกกิ่ง)</li>
            <li><strong>Validation / Dev Set (10–15%):</strong> ใช้จูน <strong>Hyperparameters</strong> และเปรียบเทียบคัดเลือกโมเดลที่ดีที่สุด</li>
            <li><strong>Test Set (10–15%):</strong> เก็บซ่อนไว้ประเมินประสิทธิภาพสุดท้าย <strong>เพียงครั้งเดียว</strong> เพื่อวัดผลอย่างเป็นกลางไม่ลำเอียง</li>
            <li><strong>Learning Curve (กราฟ Accuracy เทียบกับขนาดตัวอย่าง Sample Size):</strong> เมื่อข้อมูลมีขนาดเล็ก โมเดลจะมีทั้งความคลาดเคลื่อนสูง (Accuracy ต่ำ) และความแปรปรวนสูง (Error bars กว้าง) เมื่อเพิ่มจำนวนตัวอย่าง กราฟจะค่อยๆ ลู่เข้าสู่ระดับความแม่นยำสูงสุดของโมเดลนั้น</li>
            <li><strong>การรับมือข้อมูลไม่สมดุลในระดับข้อมูล:</strong> ใช้การสุ่มเพิ่มคลาสน้อย (<strong>Oversampling</strong>) หรือสุ่มลดคลาสใหญ่ (<strong>Undersampling</strong>)</li>
          </ul>

          <h4>2) เปรียบเทียบวิธีการประมาณค่าประสิทธิภาพ 6 วิธี (Estimation Methods)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>วิธีประเมินผล</th>
                  <th>หลักการทำงาน</th>
                  <th>จุดเด่น / ข้อสังเกตสำคัญ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Holdout</strong></td>
                  <td>แบ่งข้อมูลครั้งเดียวเป็นชุด Train (เช่น \(2/3\)) และชุด Test (เช่น \(1/3\))</td>
                  <td>ทำง่ายและเร็วที่สุด แต่ผลลัพธ์แกว่งตามจังหวะการสุ่มแบ่ง และเสียข้อมูลส่วนหนึ่งไม่ได้ใช้เทรน</td>
                </tr>
                <tr>
                  <td><strong>2. Random Subsampling</strong></td>
                  <td>ทำซ้ำวิธี Holdout จำนวน \(m\) รอบโดยสุ่มใหม่ทุกรอบ แล้วนำค่า Accuracy มาหาค่าเฉลี่ย</td>
                  <td>เสถียรกว่า Holdout ครั้งเดียว แต่บางข้อมูลอาจถูกสุ่มซ้ำหลายรอบขณะบางตัวไม่ถูกเลือกเลย</td>
                </tr>
                <tr>
                  <td><strong>3. \(k\)-Fold Cross-Validation</strong></td>
                  <td>แบ่งข้อมูล \(n\) ตัวออกเป็น \(k\) ก้อนเท่าๆ กัน (ขนาด \(n/k\)) แบบไม่ซ้ำกัน ใช้ \(k-1\) ก้อนเทรน และ 1 ก้อนเทสต์ วนจนครบ \(k\) รอบแล้วเฉลี่ยผล</td>
                  <td>ทุกตัวอย่างได้ทำหน้าที่เป็น Test พอดี 1 ครั้ง และเป็น Train จำนวน \(k-1\) ครั้ง</td>
                </tr>
                <tr>
                  <td><strong>4. Stratified \(k\)-Fold CV</strong></td>
                  <td>เหมือน \(k\)-Fold CV แต่บังคับให้ <strong>ทุกๆ Fold รักษาสัดส่วนคลาสเท่ากับข้อมูลชุดเต็มเป๊ะ</strong></td>
                  <td><strong>10-Fold Stratified CV คือมาตรฐานอุตสาหกรรมของงาน DS/ML!</strong> ลดอคติเมื่อคลาสไม่สมดุล</td>
                </tr>
                <tr>
                  <td><strong>5. LOOCV (Leave-One-Out)</strong></td>
                  <td>กรณีสุดโต่งของ \(k\)-Fold โดยกำหนด \(k = n\) (เทรนด้วย \(n-1\) ตัว เทสต์แค่ 1 ตัว ทำซ้ำ \(n\) รอบ)</td>
                  <td>ใช้ข้อมูลเทรนได้มากที่สุดต่อรอบ เหมาะกับชุดข้อมูลขนาดเล็กมาก แต่คำนวณช้ามหาศาลหาก \(n\) ใหญ่</td>
                </tr>
                <tr>
                  <td><strong>6. Bootstrap</strong></td>
                  <td>สุ่มตัวอย่างขนาด \(n\) แบบ <strong>ใส่คืน (Sampling with replacement)</strong> มาเป็นชุดเทรน ส่วนตัวที่ไม่ถูกสุ่มหยิบเลยใช้เป็นชุดเทสต์</td>
                  <td>เหมาะกับชุดข้อมูลขนาดเล็ก ตัวอย่างหนึ่งอาจปรากฏซ้ำในชุดเทรนได้หลายครั้ง (โอกาสไม่ถูกหยิบเลย \(\approx 36.8\%\))</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m1-s7",
        title: "กราฟ ROC Curve, พิกัดสำคัญทั้ง 4 จุด, AUC & กรณีเส้นกราฟตัดกัน",
        badge: "Exam Trap",
        html: String.raw`
          <p><strong>ROC (Receiver Operating Characteristic) Curve</strong> แสดงความสัมพันธ์ระหว่างอัตราการจับบวกจริงกับอัตราการเตือนหลอกเมื่อปรับเปลี่ยนค่าจุดตัด (Classification Threshold \(t\)):</p>
          <ul>
            <li><strong>แกนตั้ง (Y-axis):</strong> \(\text{TPR (Sensitivity / Recall)} = \frac{\text{TP}}{\text{TP}+\text{FN}}\)</li>
            <li><strong>แกนนอน (X-axis):</strong> \(\text{FPR} = 1 - \text{Specificity} = \frac{\text{FP}}{\text{FP}+\text{TN}}\)</li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ตำแหน่งบนกราฟ ROC</th>
                  <th>ความหมายเชิงพฤติกรรมของโมเดล</th>
                  <th>ค่า AUC (พื้นที่ใต้กราฟ)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>พิกัด <code>(FPR=0, TPR=0)</code></strong> (มุมซ้ายล่าง)</td>
                  <td>ทำนายทุกตัวอย่างเป็น <strong>Negative ทั้งหมด</strong> (ไม่เกิด FP เลย แต่ก็จับ TP ไม่ได้เลย)</td>
                  <td>จุดปลายเริ่มต้น</td>
                </tr>
                <tr>
                  <td><strong>พิกัด <code>(FPR=1, TPR=1)</code></strong> (มุมขวาบน)</td>
                  <td>ทำนายทุกตัวอย่างเป็น <strong>Positive ทั้งหมด</strong> (จับ TP ครบ 100% แต่โดน FP เต็ม 100% เช่นกัน)</td>
                  <td>จุดปลายสิ้นสุด</td>
                </tr>
                <tr>
                  <td><strong>พิกัด <code>(FPR=0, TPR=1)</code></strong> (มุมซ้ายบนสุด)</td>
                  <td><strong>Ideal / Perfect Classifier</strong> — จำแนกสมบูรณ์แบบ จับบวกครบโดยไม่มีเตือนหลอกเลย</td>
                  <td><strong><code>AUC = 1.0</code></strong></td>
                </tr>
                <tr>
                  <td><strong>เส้นทแยงมุม (<code>TPR = FPR</code>)</strong></td>
                  <td><strong>Random Guessing</strong> — การเดาสุ่มโดยไม่มีความรู้ในการแยกแยะคลาส</td>
                  <td><strong><code>AUC = 0.5</code></strong></td>
                </tr>
                <tr>
                  <td><strong>พื้นที่ใต้เส้นทแยงมุม (<code>TPR &lt; FPR</code>)</strong></td>
                  <td>แย่กว่าการเดาสุ่ม (ทำนายสลับขั้วกับความจริง)</td>
                  <td><code>AUC &lt; 0.5</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: เมื่อเส้น ROC ของสองโมเดลตัดกัน (Crossing ROC Curves)</strong>
            <p>หากเส้น ROC ของโมเดล \(M_1\) และ \(M_2\) <strong>ตัดกัน</strong> แปลว่า <strong>ไม่มีโมเดลใดดีกว่าอีกโมเดลในทุกสภาวะ!</strong></p>
            <ul>
              <li>โมเดลที่เส้นกราฟพุ่งชันกว่าทางซ้ายมือ (\(M_1\)) จะดีกว่าเมื่อระบบต้องการควบคุมให้ <strong>FPR ต่ำๆ (Small FPR)</strong></li>
              <li>โมเดลที่เส้นกราฟอยู่สูงกว่าทางด้านขวามือ (\(M_2\)) จะดีกว่าเมื่อระบบยอมรับ <strong>FPR ที่สูงขึ้นได้ (Large FPR)</strong> เพื่อแลกกับ TPR สูงสุด</li>
            </ul>
          </div>
        `
      }
    ]
  },

  // =========================================================================
  // MODULE 2: LECTURES 08–09 — Introduction to AI & Intelligent Agents
  // =========================================================================
  {
    id: "m2",
    order: 2,
    code: "LEC 08–09",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "Introduction to AI & Intelligent Agents",
    subtitle: "ประวัติ AI, Symbolic vs Modern AI, Expert Systems, Fuzzy Logic, Agents & PEAS, ANI/AGI/ASI, CPU/GPU/TPU",
    icon: "🤖",
    summaryPoints: [
      String.raw`เข้าใจนิยาม AI 4 มุมมองของ Russell & Norvig (เน้น Acting Rationally), ข้อโต้แย้งห้องภาษาจีน (Chinese Room), Moravec's Paradox และองค์ประกอบหลัก 3 ส่วนของ AI (Algorithms + Data + Compute)`,
      String.raw`แม่นยำไทม์ไลน์ประวัติศาสตร์ AI ตั้งแต่ Turing Test (1950), Dartmouth Workshop (1956), ยุค AI Winters, Expert Systems, Deep Blue (1997), AlexNet+GPU (2012) จนถึงยุค LLM & Agentic AI`,
      String.raw`เปรียบเทียบ Traditional AI (Symbolic / กฎ IF-THEN / โปร่งใส) กับ Modern AI (Signal-Vector / เรียนรู้จากข้อมูล / Black Box สู่ X-AI) พร้อมกลไก Forward vs Backward Chaining และ Fuzzy Logic \(\mu \in [0,1]\)`,
      String.raw`วิเคราะห์กรอบ PEAS, คุณสมบัติสภาพแวดล้อม 7 มิติ + กฎทองออกแบบ Agent 7 ข้อ และสถาปัตยกรรม Agent ทั้ง 5 ระดับ (Simple Reflex, Model-Based, Goal-Based, Utility-Based, Learning) รวมถึงระดับสติปัญญา ANI / AGI / ASI`,
      String.raw`เชี่ยวชาญโครงสร้างพื้นฐานยุคใหม่: Big Data 4V's (RB \(=10^{27}\), QB \(=10^{30}\)), Data Warehouse/Lake/Lakehouse, ชิป CPU/GPU/TPU (Fabless vs Foundry vs IDM), Analytics 4 ระดับ, สาเหตุ Hallucination 4 ข้อ และกฎ \(1\text{ token} \approx 0.75\text{ words}\)`
    ],
    sections: [
      {
        id: "m2-s1",
        title: "นิยาม AI (2×2 Russell & Norvig), Chinese Room, Moravec's Paradox & 3 องค์ประกอบหลัก",
        badge: "Concept",
        html: String.raw`
          <h4>1) องค์ประกอบหลัก 3 ประการของ AI (3 Core Elements of AI)</h4>
          <ul>
            <li><strong>Algorithms (Brains / สมอง):</strong> โมเดลทางคณิตศาสตร์และตรรกะการเรียนรู้</li>
            <li><strong>Data (Fuel / เชื้อเพลิง):</strong> ข้อมูลขนาดใหญ่สำหรับฝึกสอนและปรับปรุงโมเดล</li>
            <li><strong>Compute / Cloud Compute (Machines / เครื่องจักร):</strong> พลังประมวลผลชิป GPUs/TPUs หน่วยความจำ เครือข่าย และระบบจัดเก็บข้อมูล</li>
          </ul>

          <h4>2) กรอบนิยาม AI แบบ \(2 \times 2\) ของ Russell & Norvig</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มิติการนิยาม</th>
                  <th>ยึดมนุษย์เป็นเกณฑ์ (Humanly)</th>
                  <th>ยึดความสมเหตุสมผลในอุดมคติ (Rationally)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>กระบวนการคิดภายใน (Thinking)</strong></td>
                  <td><strong>Thinking Humanly</strong><br>จำลองกระบวนการคิดตามสมองมนุษย์ (Cognitive modeling)</td>
                  <td><strong>Thinking Rationally</strong><br>คิดตามกฎตรรกศาสตร์ที่ถูกต้อง (Laws of thought / Syllogisms)</td>
                </tr>
                <tr>
                  <td><strong>พฤติกรรมการกระทำ (Acting)</strong></td>
                  <td><strong>Acting Humanly</strong><br>แสดงพฤติกรรมเหมือนมนุษย์จนแยกไม่ออก (<strong>Turing Test</strong>)</td>
                  <td><strong>Acting Rationally ⭐ (แนวทางหลักของวิชานี้)</strong><br>สร้าง <strong>Rational Agent</strong> ที่ตัดสินใจกระทำเพื่อบรรลุผลลัพธ์คาดหวังดีที่สุด</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>ทำไมวิชานี้จึงยึดแนวทาง Acting Rationally?</strong> เพราะไม่ต้องเสียเวลาถกเถียงเรื่องจิตสำนึกภายใน และเปิดทางให้สร้าง AI ที่ตัดสินใจได้เก่งเกินขีดจำกัดมนุษย์ ดังคำเปรียบเทียบ <strong>Pigeon Analogy</strong>: <em>วิศวกรการบินสร้างเครื่องบินที่บินได้ด้วยหลักอากาศพลศาสตร์ ไม่ได้พยายามสร้างเครื่องจักรที่กระพือปีกหลอกนกพิราบตัวอื่นว่าเป็นนกจริง!</em></p>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: การทดลองทางความคิด Chinese Room & Moravec's Paradox</strong>
            <ul>
              <li><strong>John Searle's Chinese Room (1980):</strong> ชายคนหนึ่งที่ไม่รู้ภาษาจีนเลยขังตัวอยู่ในห้อง พร้อมคู่มือภาษาอังกฤษ (<code>Rulebook = Program</code>) คอยเทียบสัญลักษณ์จากกระดาษคำถามภาษาจีน (<code>Paper = Storage</code>) แล้วส่งคำตอบออกมานอกห้อง (<code>Person = CPU</code>) จนคนข้างนอกนึกว่ารู้ภาษาจีนจริง ชี้ให้เห็นว่าการผ่าน Turing Test ด้วยการจัดการสัญลักษณ์ตามกฎ <strong>ไม่ได้แปลว่ามีความเข้าใจความหมายที่แท้จริง (Zero semantic understanding)</strong></li>
              <li><strong>Moravec's Paradox:</strong> งานตรรกะชั้นสูงที่มีกฎกติกาชัดเจน (เช่น หมากรุก พิสูจน์ทฤษฎีบท) กลับง่ายสำหรับ AI มากกว่าทักษะการรับรู้และการเคลื่อนไหวในชีวิตประจำวันของเด็กเล็ก! ปัจจุบันมนุษย์ยังคงเหนือกว่า AI ในด้าน <strong>สามัญสำนึก (Common sense), การเรียนรู้จากตัวอย่างน้อย (Few-shot learning), การประเมินและปรับตัวระดับเมตา (Meta-adaptation), การเปรียบเทียบข้ามบริบท (Analogical transfer), การอธิบายเหตุผล และอารมณ์ขัน (Humor)</strong></li>
            </ul>
          </div>
        `
      },
      {
        id: "m2-s2",
        title: "7 ศาสตร์รากฐาน & เส้นเวลาประวัติศาสตร์ AI (1842–2026)",
        badge: "Concept",
        html: String.raw`
          <p><strong>รากฐานก่อนกำเนิด AI ทั้ง 7 สาขาวิชา (7 Prehistory Disciplines):</strong> ปรัชญา (Philosophy), คณิตศาสตร์ (Mathematics), ประสาทวิทยาศาสตร์ (Neuroscience), เศรษฐศาสตร์ (Economics), ทฤษฎีระบบควบคุม (Control theory), จิตวิทยา (Psychology) และภาษาศาสตร์ (Linguistics)</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ปี ค.ศ.</th>
                  <th>เหตุการณ์สำคัญ / บุคคลสำคัญในประวัติศาสตร์ AI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1842</strong></td>
                  <td><strong>Charles Babbage & Ada Lovelace</strong> วางรากฐานเครื่องคำนวณเชิงวิเคราะห์และแนวคิดการเขียนโปรแกรมยุคแรก</td>
                </tr>
                <tr>
                  <td><strong>1943</strong></td>
                  <td><strong>McCulloch & Pitts</strong> เสนอแบบจำลองวงจรประสาทเทียมเชิงตรรกะบูลีน (Boolean brain circuit) รุ่นแรก</td>
                </tr>
                <tr>
                  <td><strong>1950</strong></td>
                  <td><strong>Alan Turing</strong> ตีพิมพ์ <em>Computing Machinery and Intelligence</em> เสนอการทดสอบ <strong>Turing Test</strong> (ผู้สร้างเครื่องถอดรหัส Enigma สมัย WWII และที่มาชื่อรางวัลสูงสุดด้านคอมพิวเตอร์ Turing Award)</td>
                </tr>
                <tr>
                  <td><strong>1956</strong></td>
                  <td><strong>Dartmouth Summer Workshop</strong> — <strong>John McCarthy & Claude Shannon</strong> บัญญัติคำว่า <strong>"Artificial Intelligence"</strong> อย่างเป็นทางการ</td>
                </tr>
                <tr>
                  <td><strong>1965–1966</strong></td>
                  <td><strong>1965:</strong> Robinson คิดค้นอัลกอริทึมการให้เหตุผลแบบ Resolution | <strong>1966:</strong> <strong>ELIZA</strong> (Joseph Weizenbaum) แชทบอทจำลองนักจิตบำบัดตัวแรก</td>
                </tr>
                <tr>
                  <td><strong>1970s</strong></td>
                  <td><strong>1st AI Winter</strong> (เช่น รายงาน <strong>Lighthill Report ปี 1973</strong>) ทุนวิจัยถูกตัดหลังความคาดหวังสูงเกินขีดจำกัดฮาร์ดแวร์และอัลกอริทึมยุคแรก</td>
                </tr>
                <tr>
                  <td><strong>1980–1988</strong></td>
                  <td>ยุคทองของ <strong>Expert Systems</strong> ในภาคธุรกิจ และปี <strong>1985</strong> เริ่มนำ <strong>Fuzzy Logic</strong> ไปใช้ในเครื่องใช้ไฟฟ้า (ระบบปรับอากาศ HVAC, เครื่องซักผ้า)</td>
                </tr>
                <tr>
                  <td><strong>1988–1993</strong></td>
                  <td><strong>2nd AI Winter</strong> หลังฟองสบู่ตลาดเครื่องคอมพิวเตอร์เฉพาะทางและ Expert Systems แตก (แต่ปี <strong>1991</strong> ระบบวางแผนโลจิสติกส์ AI ของ DARPA ในวิกฤตอ่าวเปอร์เซียช่วยประหยัดงบจนคืนทุนวิจัย AI ทั้งหมดของ DARPA ตั้งแต่อดีต!)</td>
                </tr>
                <tr>
                  <td><strong>1997</strong></td>
                  <td><strong>IBM Deep Blue</strong> (Goal-based chess search) เอาชนะแชมป์โลกหมากรุกสากล Garry Kasparov ได้สำเร็จ</td>
                </tr>
                <tr>
                  <td><strong>2011–2012</strong></td>
                  <td><strong>2011:</strong> <strong>IBM Watson</strong> ชนะรายการตอบคำถาม <em>Jeopardy!</em> | <strong>2012:</strong> <strong>AlexNet + NVIDIA GPUs</strong> ชนะการแข่งขัน ImageNet จุดระเบิดยุค Deep Learning</td>
                </tr>
                <tr>
                  <td><strong>2016–2018</strong></td>
                  <td><strong>2016:</strong> <strong>AlphaGo</strong> ชนะแชมป์หมากล้อมโลก | <strong>2017:</strong> CMU <strong>Libratus</strong> ชนะโป๊กเกอร์ (เกมข้อมูลไม่สมบูรณ์) | <strong>2018:</strong> รางวัล Turing Award มอบแก่ <strong>Hinton, LeCun, Bengio</strong> ("Godfathers of AI")</td>
                </tr>
                <tr>
                  <td><strong>2020–2026</strong></td>
                  <td><strong>2020:</strong> GPT-3 | <strong>ปลายปี 2022:</strong> ChatGPT | <strong>2023:</strong> GPT-4 & หุ่นยนต์ <strong>CyberRunner</strong> เลี้ยงลูกเหล็กเขาวงกตจริง | <strong>2024:</strong> รางวัลโนเบลสาขาฟิสิกส์แก่ <strong>Hinton & Hopfield</strong> | <strong>2025–2026:</strong> ยุค Multimodal & Agentic AI</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m2-s3",
        title: "Traditional (Symbolic) AI vs. Modern AI, Expert Systems & Fuzzy Logic",
        badge: "Concept",
        html: String.raw`
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ประเด็นเปรียบเทียบ</th>
                  <th>Traditional AI ("Symbol Processing")</th>
                  <th>Modern AI ("Signal Processing")</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ช่วงเวลา & ชิปหลัก</strong></td>
                  <td>ค.ศ. 1950s–2000s | รันบน <strong>CPU</strong></td>
                  <td>ค.ศ. 2010s–ปัจจุบัน | รันบน <strong>GPU / TPU</strong></td>
                </tr>
                <tr>
                  <td><strong>ตัวแทนความรู้ & ภาษา</strong></td>
                  <td>สัญลักษณ์และกฎชัดเจน <code>IF-THEN-ELSE</code> (<code>Symbol ≈ Word</code>) | ภาษา <strong>Prolog, Lisp</strong></td>
                  <td>เรียนรู้ค่าน้ำหนักและเวกเตอร์จากข้อมูลมหาศาล (<code>Signal = Vector</code>) | ภาษา <strong>Python</strong></td>
                </tr>
                <tr>
                  <td><strong>เทคโนโลยีเด่น</strong></td>
                  <td>Expert Systems, Fuzzy Logic, Classical Search</td>
                  <td>Machine Learning, DNN, LLMs, Reinforcement Learning</td>
                </tr>
                <tr>
                  <td><strong>ความโปร่งใสในการอธิบาย</strong></td>
                  <td>โปร่งใส ตรวจสอบย้อนรอยกฎได้ง่าย (Interpretable)</td>
                  <td>มักเป็น <strong>AI 'Black Box'</strong> \(\to\) เป้าหมายวิจัยปัจจุบันคือพัฒนาสู่ <strong>AI 'Glass Box' (Explainable AI / X-AI)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>เจาะลึกระบบผู้เชี่ยวชาญ (Expert Systems) — 3 องค์ประกอบหลัก</h4>
          <ol>
            <li><strong>Knowledge Base (ฐานความรู้):</strong> เก็บรวบรวมข้อเท็จจริง (Facts) และกฎ <code>IF-THEN</code> ที่ถอดความรู้มาจากผู้เชี่ยวชาญที่เป็นมนุษย์</li>
            <li><strong>Inference Engine (กลไกการอนุมาน):</strong> สมองประมวลผลจับคู่กฎ แบ่งออกเป็น 3 รูปแบบคือ:
              <ul>
                <li><strong>Forward Chaining (Data-driven / ขับเคลื่อนด้วยข้อมูล):</strong> เริ่มต้นจาก <em>ข้อเท็จจริงที่มีอยู่</em> แล้วไล่ยิงกฎไปข้างหน้าจนกว่าจะได้ข้อสรุปหรือเป้าหมาย</li>
                <li><strong>Backward Chaining (Goal-driven / ขับเคลื่อนด้วยเป้าหมาย):</strong> เริ่มต้นจาก <em>สมมติฐานหรือเป้าหมายที่ต้องการพิสูจน์</em> แล้วไล่ย้อนกลับไปตรวจสอบว่ามีข้อเท็จจริงมารองรับครบหรือไม่ (เช่น ระบบวินิจฉัยโรค)</li>
                <li><strong>Hybrid Chaining:</strong> ผสมผสานทั้งสองทิศทางเข้าด้วยกัน</li>
              </ul>
            </li>
            <li><strong>User Interface (ส่วนติดต่อผู้ใช้):</strong> รับข้อมูลอาการ/คำถามจากผู้ใช้และแสดงคำอธิบายผลลัพธ์</li>
          </ol>

          <div class="formula-box">
            <h4>ตรรกศาสตร์คลุมเครือ (Fuzzy Logic)</h4>
            <p>แทนที่จะตัดสินความจริงแบบขาว-ดำเด็ดขาดตามตรรกศาสตร์บูลีนดั้งเดิม \(\{0, 1\}\) (เช่น ร้อน = 1, ไม่ร้อน = 0) <strong>Fuzzy Logic</strong> ยอมให้มี <strong>ระดับความเป็นสมาชิกแบบต่อเนื่อง (Continuous degree of membership)</strong> \(\mu \in [0, 1]\) เช่น อุณหภูมิ 28°C อาจมีความเป็น "อุ่น" 0.7 และ "ร้อน" 0.3 ช่วยควบคุมเครื่องปรับอากาศและเครื่องซักผ้าให้นุ่มนวลประหยัดพลังงาน</p>
          </div>
        `
      },
      {
        id: "m2-s4",
        title: "PEAS, คุณสมบัติสภาพแวดล้อม 7 มิติ & กฎทองออกแบบ Agent 7 ข้อ",
        badge: "Exam Trap",
        html: String.raw`
          <p><strong>Agent</strong> รับรู้สภาพแวดล้อมผ่าน <strong>Sensors</strong> และส่งผลการกระทำออกทาง <strong>Actuators (หรือเรียกว่า Effectors)</strong> โดยต้องแยกความแตกต่างระหว่าง:</p>
          <ul>
            <li><strong>Agent Function (\(f: \mathcal{P}^* \to \mathcal{A}\)):</strong> ฟังก์ชันคณิตศาสตร์เชิงนามธรรมที่จับคู่ลำดับการรับรู้ทั้งหมดในอดีต (Percept sequence) ไปสู่การกระทำ</li>
            <li><strong>Agent Program:</strong> โค้ดโปรแกรมที่เป็นรูปธรรมซึ่งทำงานอยู่บนสถาปัตยกรรมเครื่องจริงเพื่อทำให้เกิด Agent Function นั้น</li>
          </ul>

          <h4>1) กรอบการนิยามงานด้วย PEAS (Performance, Environment, Actuators, Sensors)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ระบบ Agent</th>
                  <th>P — Performance Measure (เป้าหมาย)</th>
                  <th>E — Environment</th>
                  <th>A — Actuators (Effectors)</th>
                  <th>S — Sensors</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Pac-Man</strong></td>
                  <td>คะแนนสูงสุด (กินจุด/ผี, รอดชีวิต, ใช้เวลาน้อย)</td>
                  <td>เขาวงกต, จุดอาหาร, Power pellets, ผี</td>
                  <td>การเคลื่อนที่ ขึ้น/ลง/ซ้าย/ขวา</td>
                  <td>สถานะตารางเขาวงกตและตำแหน่งบนหน้าจอ</td>
                </tr>
                <tr>
                  <td><strong>Automated Taxi</strong></td>
                  <td>ปลอดภัย, ถึงที่หมายเร็ว, ถูกกฎจราจร, ผู้โดยสารนั่งสบาย, กำไร</td>
                  <td>ถนน, รถคันอื่น, คนเดินเท้า, สภาพอากาศ, ลูกค้า</td>
                  <td>พวงมาลัย, คันเร่ง, เบรก, ไฟเลี้ยว, แตร, จอพูดคุย</td>
                  <td>กล้อง, LiDAR/เรดาร์, GPS, มาตรวัดความเร็ว, ไมโครโฟน</td>
                </tr>
                <tr>
                  <td><strong>Medical Diagnosis</strong></td>
                  <td>ผู้ป่วยหายป่วย, ลดต้นทุนการตรวจรักษา, ไม่ถูกฟ้องร้อง</td>
                  <td>ผู้ป่วย, โรงพยาบาล, บุคลากรทางการแพทย์</td>
                  <td>หน้าจอแสดงผลการวินิจฉัย, คำแนะนำการรักษา/ส่งตรวจซ้ำ</td>
                  <td>แป้นพิมพ์/หน้าจอรับข้อมูลอาการ ประวัติ และผลตรวจแล็บ</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>2) มิติของสภาพแวดล้อม & กฎทอง 7 ข้อในการออกแบบ Agent (สไลด์หน้า 26 — ออกสอบบ่อย!)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มิติสภาพแวดล้อม (เปรียบเทียบ Chess vs Taxi)</th>
                  <th>กฎการออกแบบ Agent เมื่อเผชิญฝั่งที่ยากกว่า</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Fully observable</strong> (Chess) vs <strong>Partially observable</strong> (Taxi, Poker, วินิจฉัยโรค)</td>
                  <td>ถ้ามองเห็นไม่ครบถ้วน \(\implies\) Agent <strong>ต้องมีหน่วยความจำภายใน (Memory / Internal state)</strong></td>
                </tr>
                <tr>
                  <td><strong>2. Deterministic</strong> (Chess, Rubik's) vs <strong>Stochastic</strong> (ทอยเต๋า Backgammon, Taxi)</td>
                  <td>ถ้าผลลัพธ์มีความสุ่มไม่แน่นอน \(\implies\) ต้องเตรียมแผนรับมือหลายเหตุการณ์ (<strong>Prepare for contingencies</strong>)</td>
                </tr>
                <tr>
                  <td><strong>3. Single-agent</strong> (เขาวงกต/อักษรไขว้) vs <strong>Multi-agent</strong> (Chess, Taxi)</td>
                  <td>ถ้ามีเอเจนต์อื่นแข่งขัน \(\implies\) อาจต้อง <strong>สุ่มการกระทำ (Act randomly)</strong> เพื่อไม่ให้คู่แข่งดักทางได้</td>
                </tr>
                <tr>
                  <td><strong>4. Static</strong> (Chess — โลกหยุดรอตอนคิด) vs <strong>Dynamic</strong> (Taxi — รถวิ่งตลอดเวลา)</td>
                  <td>ถ้าสภาพแวดล้อมเป็น <strong>Static</strong> \(\implies\) Agent มีเวลาคำนวณหาการตัดสินใจที่สมเหตุสมผลได้อย่างเต็มที่</td>
                </tr>
                <tr>
                  <td><strong>5. Discrete</strong> (ตาเดินหมากรุก) vs <strong>Continuous</strong> (เวลา/ความเร็ว/องศาพวงมาลัย Taxi)</td>
                  <td>ถ้าเวลาต่อเนื่อง (<strong>Continuous time</strong>) \(\implies\) ต้องใช้ตัวควบคุมที่ทำงานต่อเนื่อง (<strong>Continuously operating controller</strong>)</td>
                </tr>
                <tr>
                  <td><strong>6. Known physics</strong> vs <strong>Unknown physics</strong> (ไม่รู้กติกาของโลก)</td>
                  <td>ถ้าไม่รู้กฎฟิสิกส์หรือผลของการกระทำ \(\implies\) ต้องออกสำรวจทดลอง (<strong>Requires exploration</strong>)</td>
                </tr>
                <tr>
                  <td><strong>7. Known</strong> vs <strong>Unknown performance measure</strong> (ไม่รู้ความต้องการที่แท้จริง)</td>
                  <td>ถ้าไม่รู้ฟังก์ชันเป้าหมายชัดเจน \(\implies\) ต้องสังเกตและสื่อสารเรียนรู้จากมนุษย์ (<strong>Observe/interact with human principal</strong>)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m2-s5",
        title: "สถาปัตยกรรม Agent ทั้ง 5 แบบ & ระดับสติปัญญา ANI / AGI / ASI",
        badge: "Concept",
        html: String.raw`
          <h4>1) สถาปัตยกรรมของ Intelligent Agent ทั้ง 5 ประเภท</h4>
          <ol>
            <li><strong>Simple Reflex Agent:</strong> ใช้เพียง <strong>การรับรู้ในปัจจุบันขณะเท่านั้น (Current percept only)</strong> จับคู่กับกฎ <code>Condition-Action Rules</code> โดยไม่สนใจประวัติที่ผ่านมา (หากจะสร้างตาราง Lookup เก็บทุกลำดับเหตุการณ์จะมีขนาดใหญ่แบบ Exponential จนเป็นไปไม่ได้) — <em>พังในเกม Pac-Man</em> เมื่อช่องติดกันไม่มีจุดอาหารเลย หรือเพราะมองไม่เห็นเวลาที่เหลือของสถานะกินผี (Power-pellet timer)</li>
            <li><strong>Model-Based Reflex Agent ("Reflex Agent with State"):</strong> เพิ่มการเก็บ <strong>สถานะภายใน (Internal State)</strong> ร่วมกับความรู้ว่า <em>โลกเปลี่ยนแปลงไปอย่างไร</em> และ <em>การกระทำของเราส่งผลอย่างไร</em> เพื่อรับมือโลกแบบ <strong>Partially observable</strong> ก่อนส่งเข้ากฎ Condition-Action</li>
            <li><strong>Goal-Based Agent:</strong> จำลองอนาคตว่า <em>"โลกจะเป็นอย่างไรหากทำ Action A"</em> แล้วเทียบกับ <strong>เป้าหมาย (Goals)</strong> ที่กำหนดไว้ชัดเจน โดยใช้กระบวนการ <strong>Search & Planning</strong> (เช่น IBM Deep Blue)</li>
            <li><strong>Utility-Based Agent:</strong> เมื่อมีหลายเป้าหมายที่ขัดแย้งกัน (เช่น ความเร็ว vs ความปลอดภัย) หรือมีความเสี่ยงแบบสุ่ม จึงใช้ <strong>Utility Function \(U(s)\)</strong> แปลงความพึงพอใจของสถานะเป็นตัวเลขจริง เพื่อเลือกทางที่ให้ <strong>Expected Utility สูงสุด</strong></li>
            <li><strong>Learning Agent:</strong> พัฒนาตัวเองได้ ประกอบด้วย 4 ส่วนย่อยคือ <strong>Performance element</strong> (ตัวเลือกแอ็กชัน), <strong>Critic</strong> (ตัวประเมินผลเทียบเกณฑ์), <strong>Learning element</strong> (ตัวปรับปรุงโมเดล) และ <strong>Problem generator</strong> (ตัวแนะแนวทางสำรวจสิ่งใหม่)</li>
          </ol>

          <h4>2) การแบ่งระดับขีดความสามารถของ AI: ANI vs. AGI vs. ASI</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ระดับของ AI</th>
                  <th>นิยามและขอบเขตความสามารถ</th>
                  <th>สถานะในโลกความเป็นจริง</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ANI (Artificial Narrow / Weak AI)</strong></td>
                  <td>เชี่ยวชาญเฉพาะ <strong>1 งานเจาะจง</strong> (เช่น OCR, กรองสแปม, ขับรถอัตโนมัติ, แชทบอทยุคปัจจุบัน) ไม่สามารถโอนย้ายความเข้าใจข้ามโดเมนที่ไม่เกี่ยวข้องได้เอง</td>
                  <td><strong>AI ที่ใช้งานจริงทั้งหมดในปัจจุบันล้วนเป็น ANI!</strong></td>
                </tr>
                <tr>
                  <td><strong>AGI (Artificial General / Strong AI)</strong></td>
                  <td>มีสติปัญญาระดับเดียวกับมนุษย์ใน <strong>ทุกงานทางปัญญา</strong> เรียนรู้และประยุกต์แก้ปัญหาข้ามโดเมนได้อย่างยืดหยุ่น</td>
                  <td><strong>ยังไม่เกิดขึ้นจริง</strong> (ข้อควรระวัง: <em>Foundational Models \(\neq\) AGI</em>)</td>
                </tr>
                <tr>
                  <td><strong>ASI (Artificial Super Intelligence)</strong></td>
                  <td>ฉลาดล้ำหน้าเหนือมนุษย์ที่เก่งที่สุดในทุกสาขาวิชา (วิทยาศาสตร์ ความคิดสร้างสรรค์ ทักษะสังคม)</td>
                  <td>แนวคิดอนาคต เชื่อมโยงกับจุดเปลี่ยน <strong>The Singularity</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m2-s6",
        title: "Big Data (4V's, RB/QB), Data Lakehouse, ชิป CPU/GPU/TPU & Analytics 4 ระดับ",
        badge: "Concept",
        html: String.raw`
          <h4>1) Big Data 4 V's, หน่วยวัดขนาดข้อมูลใหม่ & สถาปัตยกรรมการจัดเก็บ</h4>
          <ul>
            <li><strong>Big Data 4 V's:</strong> <strong>Volume</strong> (ปริมาณมหาศาล — คาดแตะ 175 Zettabytes \(= 10^{21}\) bytes ในปี 2025), <strong>Velocity</strong> (ความเร็วในการไหลของข้อมูล), <strong>Variety</strong> (ความหลากหลายของรูปแบบ), <strong>Veracity</strong> (ความถูกต้องน่าเชื่อถือของข้อมูล)</li>
            <li><strong>หน่วยข้อมูลระดับสูงสุดที่ประกาศเพิ่มในปี 2022:</strong> <strong>Ronnabyte (RB)</strong> \(= 10^{27}\text{ bytes}\) และ <strong>Quettabyte (QB)</strong> \(= 10^{30}\text{ bytes}\)</li>
            <li><strong>เปรียบเทียบแหล่งเก็บข้อมูล 3 สถาปัตยกรรม:</strong>
              <ul>
                <li><strong>Data Warehouse:</strong> เก็บข้อมูลที่มีโครงสร้างชัดเจนเป็นตาราง (Structured) เปรียบเหมือน <em>"ตู้เก็บเอกสารที่จัดหมวดหมู่เรียบร้อย"</em></li>
                <li><strong>Data Lake:</strong> เก็บข้อมูลดิบไร้โครงสร้างหรือหลากหลายฟอร์แมต (Raw unstructured / multi-format) เปรียบเหมือน <em>"ห้องโถงเปิดโล่งขนาดใหญ่"</em></li>
                <li><strong>Data Lakehouse:</strong> สถาปัตยกรรมยุคใหม่ที่หลอมรวมความยืดหยุ่นของ <strong>Data Lake</strong> เข้ากับระบบบริหารจัดการตารางของ <strong>Data Warehouse</strong> ไว้ในที่เดียว</li>
              </ul>
            </li>
          </ul>

          <h4>2) Analytics 4 ระดับ (จาก Hindsight \(\to\) Insight \(\to\) Foresight)</h4>
          <ol>
            <li><strong>Descriptive Analytics:</strong> ตอบว่า <em>เกิดอะไรขึ้น / ที่ไหน / เมื่อไหร่?</em> (สรุปรายงานย้อนหลัง)</li>
            <li><strong>Diagnostic Analytics:</strong> ตอบว่า <em>ทำไมสิ่งนั้นจึงเกิดขึ้น?</em> (วิเคราะห์หาสาเหตุ)</li>
            <li><strong>Predictive Analytics:</strong> ตอบว่า <em>มีแนวโน้มจะเกิดอะไรขึ้นในอนาคต?</em> (ใช้โมเดลพยากรณ์)</li>
            <li><strong>Prescriptive Analytics:</strong> ตอบว่า <em>เราควรตัดสินใจลงมือทำอย่างไรจึงจะดีที่สุด?</em> (สร้างมูลค่าทางธุรกิจสูงสุด)</li>
          </ol>

          <h4>3) เซมิคอนดักเตอร์ & พลังประมวลผล: CPU vs. GPU vs. TPU</h4>
          <p><strong>กฎของมัวร์ (Moore's Law):</strong> จำนวนทรานซิสเตอร์บนชิปจะเพิ่มขึ้นเป็น 2 เท่าทุกๆ ประมาณ <strong>2 ปี</strong> และเครื่องซูเปอร์คอมพิวเตอร์ระดับ <strong>Exascale</strong> สามารถประมวลผลได้ถึง \(10^{18}\) คำสั่งต่อวินาที (1 ExaFLOP)</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ประเภทชิป</th>
                  <th>รูปแบบการประมวลผล</th>
                  <th>อุปมาการพิมพ์หนังสือ (Microsoft Report)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>CPU</strong></td>
                  <td><strong>Sequential processing</strong> — ประมวลผลตามลำดับทีละงานเก่งงานทั่วไป</td>
                  <td>พิมพ์ทีละ <strong>1 ตัวอักษร</strong></td>
                </tr>
                <tr>
                  <td><strong>GPU</strong> (เช่น NVIDIA)</td>
                  <td><strong>Parallel processing</strong> — ประมวลผลขนานหลายพันคอร์พร้อมกัน</td>
                  <td>พิมพ์พร้อมกันทีละ <strong>1 บรรทัด</strong></td>
                </tr>
                <tr>
                  <td><strong>TPU</strong> (Google)</td>
                  <td><strong>Matrix processing</strong> — ออกแบบเฉพาะสำหรับการคูณเมทริกซ์ของ AI (TPU v5 ~400 ล้านล้านคำสั่ง/วินาที)</td>
                  <td>พิมพ์ลงมาพร้อมกัน <strong>ทั้งหน้ากระดาษในครั้งเดียว!</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>โครงสร้างธุรกิจอุตสาหกรรมชิป 3 รูปแบบ:</strong>
              <ul>
                <li><strong>Fabless (ออกแบบชิปอย่างเดียว ไม่มีโรงงานผลิตเอง):</strong> NVIDIA, Google, Apple, Microsoft, Amazon</li>
                <li><strong>Foundries (โรงงานรับจ้างผลิตชิปตามแบบ):</strong> <strong>TSMC (~55%) + Samsung (~15%)</strong> เพียงสองรายครองส่วนแบ่งการผลิตชิปทั่วโลกรวมกันราว <strong>~70%</strong></li>
                <li><strong>IDMs (Integrated Device Manufacturers — ออกแบบและผลิตเองครบวงจร):</strong> Intel, Samsung, IBM</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        id: "m2-s7",
        title: "Generative AI, สาเหตุ Hallucination 4 ข้อ, กฎคำนวณ Token & คำศัพท์สำคัญ",
        badge: "Exam Trap",
        html: String.raw`
          <p><strong>ลำดับชั้นวิวัฒนาการโมเดลยุคใหม่:</strong> \(\text{Neural Networks (NN)} \to \text{Deep Neural Networks (DNN)} \to \text{Large Language Models (LLM)} \to \text{Generative AI}\)</p>
          <p><strong>การทำ Fine-tuning:</strong> คือการนำโมเดลขนาดใหญ่ที่ผ่านการฝึกฝนความรู้ทั่วไปมาแล้ว (Pre-trained model) มาปรับจูนเพิ่มเติมด้วยข้อมูลเฉพาะของบริษัทหรือโดเมน ทำให้ได้โมเดลผู้เชี่ยวชาญเฉพาะด้านโดยใช้เวลาและต้นทุนการประมวลผลต่ำกว่าการเทรนใหม่ตั้งแต่ศูนย์มหาศาล</p>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: AI Hallucination (อาการหลอนของ AI) & 4 สาเหตุหลัก</strong>
            <p><strong>นิยาม:</strong> การที่ Generative AI สร้างคำตอบออกมาด้วยน้ำเสียงมั่นใจและสละสลวยน่าเชื่อถือ แต่เนื้อหา <strong>ถูกกุขึ้นเองหรือไม่ตรงตามข้อเท็จจริง</strong> มีสาเหตุหลัก 4 ประการ:</p>
            <ol>
              <li><strong>Not enough training data:</strong> ข้อมูลที่ใช้ฝึกสอนในเรื่องนั้นมีไม่เพียงพอ</li>
              <li><strong>Noisy / dirty training data:</strong> ข้อมูลที่ใช้ฝึกสอนมีความคลาดเคลื่อน ปนเปื้อน หรือผิดข้อเท็จจริง</li>
              <li><strong>Not enough prompt context:</strong> ผู้ใช้ให้บริบทแวดล้อมในคำสั่ง (Prompt) ไม่เพียงพอ</li>
              <li><strong>Not enough constraints:</strong> ผู้ใช้ไม่ได้กำหนดกรอบข้อจำกัดหรือเงื่อนไขควบคุมที่ชัดเจนใน Prompt</li>
            </ol>
          </div>

          <div class="formula-box">
            <h4>กฎการแปลงหน่วย Token & โครงสร้าง Prompt Engineering</h4>
            \[
              1\text{ token} \approx 0.75\text{ words} \qquad (\text{นั่นคือ } 100\text{ tokens} \approx 75\text{ คำภาษาอังกฤษ})
            \]
            <ul>
              <li><strong>เพดาน Context Window Limit:</strong> นับรวมทั้ง <strong><code>Input tokens + Output tokens</code></strong> เข้าด้วยกัน</li>
              <li><strong>สูตรเขียน Prompt Engineering ที่ดี:</strong> ต้องระบุครบ 3 องค์ประกอบคือ <strong><code>Task (งานที่สั่ง) + Context (บริบท) + Constraints (ข้อจำกัด/รูปแบบคำตอบ)</code></strong></li>
            </ul>
          </div>

          <h4>คลังคำศัพท์สำคัญเพิ่มเติมจากรายงาน Microsoft AI</h4>
          <ul>
            <li><strong>AlphaFold:</strong> โมเดล AI ของ DeepMind สำหรับทำนายโครงสร้าง 3 มิติของการพับตัวของโปรตีน (3D protein folding)</li>
            <li><strong>Embodiment:</strong> การมอบร่างกายทางกายภาพ (หุ่นยนต์) หรือร่างเสมือนให้ AI สามารถโต้ตอบกับโลกได้</li>
            <li><strong>Alignment vs. Guardrails:</strong> <strong>Alignment</strong> คือการปรับเป้าหมายและพฤติกรรมของ AI ให้สอดคล้องกับค่านิยมและจริยธรรมของมนุษย์ ส่วน <strong>Guardrails</strong> คือกฎตัวกรองทางเทคนิคและการจำกัดสิทธิ์ความปลอดภัยเพื่อสกัดกั้นคำตอบที่เป็นอันตรายหรือไม่เหมาะสม</li>
          </ul>
        `
      }
    ]
  },

  // =========================================================================
  // MODULE 3: LECTURE 09 — AI Search & Adversarial Search
  // =========================================================================
  {
    id: "m3",
    order: 3,
    code: "LEC 09",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "AI Search & Adversarial Search",
    subtitle: "State Space, DFS vs BFS, Heuristic Search (Greedy & A*), Minimax & Alpha-Beta Pruning",
    icon: "🧭",
    summaryPoints: [
      String.raw`เข้าใจการจัดรูปปัญหาการค้นหา (State Space, Actions, Transition Model, Goal Test, Path Cost), โจทย์ตวงน้ำ Die Hard 3 (ได้ 4 แกลลอน) และขนาดปริภูมิ 15-Puzzle เท่ากับ \(16! / 2\)`,
      String.raw`จำแม่นโครงสร้างข้อมูล Node ทั้ง 4 ฟิลด์ (<code>state</code>, <code>parent</code>, <code>action</code>, <code>path cost</code> \(g(n)\)) รวมถึงบทบาทของ Frontier และ Explored Set ในการกันลูปไม่รู้จบ`,
      String.raw`เปรียบเทียบ Uninformed Search: DFS (Stack LIFO — ประหยัดแรม \(O(bm)\) แต่ไม่ Optimal) กับ BFS (Queue FIFO — การันตี Optimal เมื่อ Step Cost เท่ากัน แต่กินแรม \(O(b^d)\))`,
      String.raw`คำนวณ Manhattan Distance และแยกแยะ Greedy Best-First (\(f(n)=h(n)\)) ออกจาก A* Search (\(f(n)=g(n)+h(n)\)) พร้อมเงื่อนไขความเหมาะสมที่สุด: Admissible และ Consistent`,
      String.raw`เชี่ยวชาญ Adversarial Search: กลไก Minimax (MAX เลือกค่าสูงสุด vs MIN กดค่าต่ำสุด), การไล่ตัดกิ่ง Alpha-Beta Pruning และการใช้ Evaluation Function ใน Depth-Limited Minimax สำหรับเกมขนาดใหญ่อย่างหมากรุก (\(10^{29000}\))`
    ],
    sections: [
      {
        id: "m3-s1",
        title: "Problem Formulation, โจทย์ถังน้ำ Die Hard 3 & ปริภูมิของเกม 15-Puzzle",
        badge: "Concept",
        html: String.raw`
          <p>ในหลักสูตร Harvard CS50AI (7 เสาหลัก: <em>Search, Knowledge, Uncertainty, Optimization, Learning, Neural Networks, Language</em>) หัวข้อ <strong>Search</strong> คือการค้นหาลำดับของการกระทำที่พาเอเจนต์จากสถานะเริ่มต้นไปสู่สถานะเป้าหมาย</p>

          <h4>องค์ประกอบมาตรฐานของการนิยามปัญหา (Problem Formulation)</h4>
          <ul>
            <li><strong>Initial State:</strong> สถานะตั้งต้นที่เอเจนต์เริ่มต้นอยู่</li>
            <li><strong>Actions \(\text{ACTIONS}(s)\):</strong> เซตของการกระทำที่เป็นไปได้ทั้งหมดเมื่ออยู่ในสถานะ \(s\)</li>
            <li><strong>Transition Model \(\text{RESULT}(s, a)\):</strong> คืนค่าสถานะใหม่ที่เกิดขึ้นหลังจากกระทำ \(a\) ในสถานะ \(s\)</li>
            <li><strong>State Space:</strong> ปริภูมิสถานะทั้งหมดที่เข้าถึงได้จากจุดเริ่มต้น (แทนได้ด้วยกราฟที่มีโหนดคือ State และเส้นเชื่อมคือ Action)</li>
            <li><strong>Goal Test:</strong> เงื่อนไขตรวจสอบว่าสถานะปัจจุบันใช่เป้าหมายที่ต้องการหรือไม่</li>
            <li><strong>Path Cost:</strong> ผลรวมต้นทุนตัวเลขตลอดเส้นทาง (หากทุกก้าวมีน้ำหนักเท่ากับ 1 จะเรียกว่า Uniform step cost)</li>
            <li><strong>Solution vs. Optimal Solution:</strong> Solution คือลำดับการกระทำใดๆ ที่พาไปถึงเป้าหมาย ส่วน <strong>Optimal Solution</strong> คือคำตอบที่มี <strong>Path Cost ต่ำที่สุด</strong> ในบรรดาคำตอบทั้งหมด</li>
          </ul>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์: ปริศนาถังน้ำ Die Hard 3 & เกมเลื่อนตัวเลข 15-Puzzle</strong>
            <ul>
              <li><strong>ปริศนาถังน้ำ Die Hard 3 (มีถังขนาด 5 แกลลอน และ 3 แกลลอน ต้องการตวงให้ได้ 4 แกลลอนเป๊ะ):</strong> เขียนสถานะเป็นคู่อันดับ \((\text{ถัง 5 แกลลอน}, \text{ถัง 3 แกลลอน})\) ลำดับการแก้ปัญหา 6 ขั้นตอนคือ:
                \[
                  (0,0) \xrightarrow{\text{เติมเต็มถัง 5}} (5,0) \xrightarrow{\text{เทใส่ถัง 3 จนเต็ม}} (2,3) \xrightarrow{\text{เทถัง 3 ทิ้ง}} (2,0) \xrightarrow{\text{ย้าย 2 แกลลอนไปถัง 3}} (0,2) \xrightarrow{\text{เติมเต็มถัง 5}} (5,2) \xrightarrow{\text{เทเติมถัง 3 อีก 1}} \mathbf{(4,3)}
                \]
              </li>
              <li><strong>เกมกระดาน 15-Puzzle (ตาราง \(4 \times 4\)):</strong>
                <ul>
                  <li>จำนวนทางเลือก \(\text{Actions}(s)\) ขึ้นกับตำแหน่งของช่องว่าง: เลื่อนได้ <strong>4 ทิศ</strong> (เมื่อช่องว่างอยู่กลางกระดาน), <strong>3 ทิศ</strong> (เมื่อติดขอบด้านข้าง) และ <strong>2 ทิศ</strong> (เมื่ออยู่มุมกระดาน)</li>
                  <li>ขนาดของ State Space ที่สามารถเลื่อนไปถึงได้จริงจากสถานะเริ่มต้นหนึ่งๆ มีจำนวนเท่ากับ <strong>\(\frac{16!}{2}\)</strong> รูปแบบกระดาน!</li>
                </ul>
              </li>
            </ul>
          </div>
        `
      },
      {
        id: "m3-s2",
        title: "โครงสร้างข้อมูล Node (4 ฟิลด์), Frontier & Explored Set",
        badge: "Concept",
        html: String.raw`
          <p>ในการเขียนโปรแกรมอัลกอริทึมการค้นหา แต่ละโหนด (<code>node</code>) ในต้นไม้ค้นหาไม่ได้เก็บแค่ชื่อสถานะ แต่ต้องเก็บข้อมูลครบ <strong>4 ฟิลด์หลัก</strong> เพื่อให้สามารถย้อนรอยกลับไปสร้างเส้นทางคำตอบและคำนวณต้นทุนได้:</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ฟิลด์ของ <code>node</code></th>
                  <th>หน้าที่และความสำคัญ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. <code>state</code></strong></td>
                  <td>สถานะของโลก ณ โหนดนั้นๆ (เช่น พิกัดช่องในเขาวงกต หรือปริมาณน้ำในถัง)</td>
                </tr>
                <tr>
                  <td><strong>2. <code>parent</code></strong></td>
                  <td>ตัวชี้ไปยังโหนดแม่ที่สร้างโหนดนี้ขึ้นมา (ใช้ไล่ย้อนรอย Backtrack จาก Goal กลับไปหา Initial State เพื่อสรุปลำดับคำตอบ)</td>
                </tr>
                <tr>
                  <td><strong>3. <code>action</code></strong></td>
                  <td>การกระทำที่ใช้เปลี่ยนจากสถานะของ <code>parent</code> มาเป็นสถานะของโหนดนี้</td>
                </tr>
                <tr>
                  <td><strong>4. <code>path cost</code> \(g(n)\)</strong></td>
                  <td>ต้นทุนสะสมรวมตั้งแต่สถานะเริ่มต้น (Initial State) เดินมาจนถึงโหนด \(n\) ปัจจุบัน</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>กลไกหลักของลูปการค้นหา: Frontier และ Explored Set</h4>
          <ul>
            <li><strong>Frontier (พรมแดนการค้นหา):</strong> โครงสร้างข้อมูลเก็บโหนดที่ค้นพบแล้วแต่กำลัง <strong>รอคิวถูกหยิบขึ้นมาขยายผล (Waiting to be expanded)</strong> เริ่มต้นด้วยการบรรจุโหนดของ Initial State เพียงตัวเดียว หาก Frontier ว่างเปล่าลงก่อนเจอ Goal แปลว่าปัญหานี้ <em>ไม่มีคำตอบ (No solution)</em></li>
            <li><strong>Explored Set (เซตของสถานะที่สำรวจแล้ว):</strong> เก็บรายการสถานะที่เคยดึงออกจาก Frontier ไปขยายแล้ว <strong>จำเป็นอย่างยิ่งในกราฟที่มีทางเดินย้อนกลับได้ (Cyclic graphs)</strong> เช่น เขาวงกตที่เดินไป-กลับระหว่าง \(A \leftrightarrow B\) ได้ เพราะถ้าไม่เช็ก Explored Set โปรแกรมจะเกิด <strong>Infinite Loop (วนลูปไม่รู้จบ)</strong>!</li>
          </ul>
        `
      },
      {
        id: "m3-s3",
        title: "Uninformed ('Blind') Search: เปรียบเทียบ DFS vs. BFS & ลำดับการท่องกราฟ",
        badge: "Exam Trap",
        html: String.raw`
          <p><strong>Uninformed Search (การค้นหาแบบมืดบอด / ไม่ใช้ความรู้ช่วยนำทาง)</strong> ไม่มีความรู้เลยว่าโหนดไหนอยู่ใกล้เป้าหมายมากกว่ากัน ความแตกต่างระหว่าง <strong>DFS</strong> กับ <strong>BFS</strong> อยู่ที่วิธีกำหนดโครงสร้างของ <strong>Frontier</strong> เพียงจุดเดียว!</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>คุณสมบัติเปรียบเทียบ</th>
                  <th>Depth-First Search (DFS)</th>
                  <th>Breadth-First Search (BFS)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>โครงสร้าง Frontier</strong></td>
                  <td><strong>Stack (LIFO — เข้าทีหลังออกก่อน)</strong></td>
                  <td><strong>Queue (FIFO — เข้าก่อนออกก่อน)</strong></td>
                </tr>
                <tr>
                  <td><strong>โค้ด Python ตอนดึงโหนด</strong></td>
                  <td>หยิบตัวท้ายสุด: <code>node = self.frontier[-1]</code><br><code>self.frontier = self.frontier[:-1]</code></td>
                  <td>หยิบตัวแรกสุด: <code>node = self.frontier[0]</code><br><code>self.frontier = self.frontier[1:]</code></td>
                </tr>
                <tr>
                  <td><strong>พฤติกรรม & ลำดับโหนดในสไลด์</strong></td>
                  <td>ดิ่งลึกสุดของสายหนึ่งก่อนค่อยย้อนกลับ<br>ลำดับ: <strong><code>0, 1, 4, 5, 2, 6, 3, 7</code></strong></td>
                  <td>กวาดแผ่ขยายทีละชั้นความลึก (Layer-by-layer)<br>ลำดับ: <strong><code>0, 1, 2, 3, 4, 5, 6, 7</code></strong></td>
                </tr>
                <tr>
                  <td><strong>Completeness (รับประกันเจอคำตอบไหม?)</strong></td>
                  <td><strong>ใช่</strong> ในปริภูมิจำกัด (เมื่อมี Explored Set)<br>แต่ <strong>ไม่ Complete</strong> หากปริภูมิเป็นอนันต์</td>
                  <td><strong>Complete เสมอ</strong> (ตราบใดที่จำนวนกิ่งลูก \(b\) จำกัด)</td>
                </tr>
                <tr>
                  <td><strong>Optimality (การันตีทางสั้นที่สุดไหม?)</strong></td>
                  <td><strong>ไม่ Optimal!</strong> (อาจบังเอิญมุดไปเจอทางอ้อมที่ลึกกว่าก่อนทางสั้น)</td>
                  <td><strong>Optimal!</strong> (เมื่อทุกก้าวมีต้นทุนเท่ากัน / Uniform step cost)</td>
                </tr>
                <tr>
                  <td><strong>การใช้หน่วยความจำ & เวลา</strong></td>
                  <td><strong>ข้อดีเด่น: ประหยัดหน่วยความจำมาก</strong> \(O(bm)\)<br>ถ้าโชคดีจะเจอคำตอบเร็วที่สุด แต่แย่สุดคือสำรวจทุกทาง</td>
                  <td><strong>ข้อเสียหลัก: กินหน่วยความจำมหาศาล</strong> \(O(b^d)\)<br>และแทบจะใช้เวลานานกว่าเวลาขั้นต่ำเสมอ</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p><em>หมายเหตุตัวแปร:</em> \(b\) = Branching factor (จำนวนกิ่งแยกสูงสุดต่อโหนด), \(d\) = ความลึกของคำตอบที่ตื้นที่สุด, \(m\) = ความลึกสูงสุดของปริภูมิสถานะ</p>
        `
      },
      {
        id: "m3-s4",
        title: "Informed ('Heuristic') Search: Manhattan Distance, Greedy Best-First & A* Search",
        badge: "Formula",
        html: String.raw`
          <p><strong>Informed Search</strong> ใช้ความรู้เฉพาะของปัญหามาสร้างฟังก์ชันนำทางที่เรียกว่า <strong>Heuristic Function \(h(n)\)</strong> เพื่อประมาณการต้นทุนที่เหลือจากสถานะ \(n\) ไปยังเป้าหมาย (ยิ่ง \(h(n)\) น้อย แปลว่าดูเหมือนอยู่ใกล้เส้นชัย)</p>

          <div class="formula-box">
            <h4>Manhattan Distance & สมการเลือกโหนดของ Greedy เทียบกับ A* Search</h4>
            <p>สำหรับตารางกริดที่อนุญาตให้เดินเฉพาะแนวตั้งและแนวนอน (ห้ามเดินทแยงมุม) นิยมใช้ระยะทางแมนฮัตตัน:</p>
            \[
              h(n) = |x_n - x_{\text{goal}}| + |y_n - y_{\text{goal}}|
            \]
            <ul>
              <li><strong>Greedy Best-First Search:</strong> ขยายโหนดที่มีค่า <strong>\(f(n) = h(n)\)</strong> ต่ำที่สุดก่อนเสมอ — <em>ข้อดี:</em> พุ่งหาเป้าหมายเร็วกว่า BFS มาก <em>ข้อเสีย:</em> <strong>ไม่ Optimal!</strong> เพราะมองแต่อนาคตโดยไม่สนว่าเดินอ้อมสะสมต้นทุนมามากเท่าใดแล้ว (อาจหลงเข้าซอยที่ดูใกล้เส้นชัยแต่บังคับให้อ้อมยาวทีหลัง)</li>
              <li><strong>A* (A-Star) Search:</strong> ขยายโหนดที่มีค่าผลรวม <strong>\(f(n) = g(n) + h(n)\)</strong> ต่ำที่สุดก่อน!
                \[
                  f(n) = \underbrace{g(n)}_{\text{ต้นทุนจริงที่เดินสะสมมาแล้ว}} + \underbrace{h(n)}_{\text{ต้นทุนประมาณการที่เหลือสู่เป้าหมาย}}
                \]
                เมื่อเส้นทางหนึ่งเริ่มมีค่า \(g(n)+h(n)\) สูงเกินกว่าทางเลือกอื่นใน Frontier อัลกอริทึม A* จะพักเส้นทางที่แพงกว่าไว้แล้วสลับไปสำรวจทางเลือกที่คุ้มค่ากว่าแทน
              </li>
            </ul>
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: เงื่อนไข 2 ข้อที่ทำให้ A* การันตี Optimal Solution</strong>
            <ol>
              <li><strong>Admissible Heuristic (สำหรับ Tree Search):</strong> ฟังก์ชัน \(h(n)\) ต้อง <strong>ไม่ประเมินค่าสูงเกินกว่าต้นทุนจริงที่สั้นที่สุดเด็ดขาด</strong> (มองโลกในแง่ดีเสมอ):
                \[
                  0 \le h(n) \le h^*(n) \quad \text{สำหรับทุกโหนด } n
                \]
              </li>
              <li><strong>Consistent / Monotonic Heuristic (สำหรับ Graph Search ที่มี Explored Set):</strong> สำหรับทุกโหนด \(n\) และโหนดถัดไป \(n'\) ที่มีต้นทุนการก้าวเดิน \(c\) ต้องสอดคล้องกับอสมการสามเหลี่ยม:
                \[
                  h(n) \le h(n') + c
                \]
                <em>(หมายเหตุ: Heuristic ที่มีความ Consistent ทุกตัวจะเป็น Admissible โดยอัตโนมัติ)</em>
              </li>
            </ol>
          </div>
        `
      },
      {
        id: "m3-s5",
        title: "Adversarial Search: อัลกอริทึม Minimax สำหรับเกมที่มีคู่ต่อสู้",
        badge: "Concept",
        html: String.raw`
          <p>เมื่อ AI ต้องเผชิญหน้ากับคู่แข่งที่ฉลาดและมีเป้าหมายตรงกันข้าม (เช่น เกม OX / Tic-Tac-Toe หรือหมากรุก) เราใช้ <strong>Adversarial Search</strong> โดยมีอัลกอริทึมพื้นฐานคือ <strong>Minimax</strong> ซึ่งแปลงผลแพ้ชนะตอนจบเกมเป็นค่าตัวเลข เช่น <strong><code>-1</code></strong> (ผู้เล่น MIN ชนะ), <strong><code>0</code></strong> (เสมอกัน) และ <strong><code>+1</code></strong> (ผู้เล่น MAX ชนะ)</p>

          <h4>6 องค์ประกอบทางการของเกม (ตัวอย่าง Tic-Tac-Toe)</h4>
          <ul>
            <li><strong>\(S_0\):</strong> สถานะเริ่มต้น (กระดานขนาด \(3 \times 3\) ที่ว่างเปล่า)</li>
            <li><strong>\(\text{Players}(s)\):</strong> คืนค่าว่าตาเดินปัจจุบันเป็นของผู้เล่นคนใด (<code>X</code> หรือ <code>O</code>)</li>
            <li><strong>\(\text{Actions}(s)\):</strong> คืนค่าตำแหน่งช่องว่างทั้งหมดที่สามารถลงหมากได้อย่างถูกกติกาในสถานะ \(s\)</li>
            <li><strong>\(\text{Result}(s, a)\):</strong> คืนค่าสถานะกระดานใหม่หลังจากลงหมาก \(a\) บนกระดาน \(s\)</li>
            <li><strong>\(\text{Terminal}(s)\):</strong> คืนค่า <code>True</code> หากเกมจบลงแล้ว (มีฝ่ายใดชนะ 3 ช่องเรียง หรือกระดานเต็มเสมอกัน) มิฉะนั้นคืนค่า <code>False</code></li>
            <li><strong>\(\text{Utility}(s)\):</strong> คืนค่าคะแนนตัวเลขสุดท้าย (<code>-1</code>, <code>0</code> หรือ <code>+1</code>) ของกระดานที่จบเกมแล้ว</li>
          </ul>

          <div class="formula-box">
            <h4>ตรรกะการเรียกซ้ำสลับชั้นของ Minimax (Recursive Pseudocode)</h4>
            <ul>
              <li><strong>ผู้เล่น MAX (สามเหลี่ยมชี้ขึ้น \(\triangle\)):</strong> เลือกแอ็กชัน \(a\) ที่ให้ค่าสูงสุดจากผลตอบสนองของ MIN:
                <br><code>Max-Value(state)</code>: ถ้า <code>Terminal(state)</code> คืนค่า <code>Utility(state)</code>; ตั้งต้น \(v = -\infty\); วนทุก \(a \in \text{Actions}(state)\) คำนวณ \(v = \max(v, \text{Min-Value}(\text{Result}(state, a)))\); คืนค่า \(v\)</li>
              <li><strong>ผู้เล่น MIN (สามเหลี่ยมชี้ลง \(\triangledown\)):</strong> เลือกแอ็กชัน \(a\) ที่กดคะแนนให้ต่ำที่สุดจากผลตอบสนองของ MAX:
                <br><code>Min-Value(state)</code>: ถ้า <code>Terminal(state)</code> คืนค่า <code>Utility(state)</code>; ตั้งต้น \(v = +\infty\); วนทุก \(a \in \text{Actions}(state)\) คำนวณ \(v = \min(v, \text{Max-Value}(\text{Result}(state, a)))\); คืนค่า \(v\)</li>
            </ul>
            <p><em>ตัวอย่างจากสไลด์หน้า 10:</em> เมื่อโหนดลูกระดับ MIN ทั้ง 3 กิ่งคำนวณค่าได้ <code>5</code>, <code>3</code> และ <code>9</code> ตามลำดับ โหนดรากซึ่งเป็น <strong>MAX</strong> จะเลือกกิ่งขวาสุดเพราะ \(\max(5, 3, 9) = \mathbf{9}\)</p>
          </div>
        `
      },
      {
        id: "m3-s6",
        title: "Alpha-Beta Pruning (ไล่สเต็ปตัดกิ่งจากสไลด์) & Depth-Limited Minimax",
        badge: "Worked Example",
        html: String.raw`
          <p><strong>Alpha-Beta Pruning</strong> คือเทคนิคเพิ่มประสิทธิภาพของ Minimax โดย <strong>หยุดสำรวจ (ตัดกิ่ง / Prune) กิ่งย่อยที่พิสูจน์ได้แล้วว่าแย่กว่าทางเลือกที่ดีที่สุดที่มีอยู่ในมือแน่นอน</strong> ช่วยลดเวลาคำนวณลงอย่างมากโดยได้คำตอบเหมือน Minimax แบบเต็มทุกประการ!</p>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ (หน้า 11): ไล่สเต็ปตัดกิ่ง Alpha-Beta Pruning ทีละขั้น</strong>
            <p>สมมติโหนดรากคือ <strong>MAX</strong> มีกิ่งลูกระดับ <strong>MIN</strong> อยู่ 3 กิ่ง (แต่ละกิ่งมีใบย่อย 3 ใบ เรียงจากซ้ายไปขวา):</p>
            <ol>
              <li><strong>สำรวจกิ่งที่ 1 (ซ้ายสุด — โหนด MIN):</strong> เปิดดูใบทั้งสามคือ <code>4, 8, 5</code> เนื่องจาก MIN เลือกค่าน้อยสุด กิ่งที่ 1 จึงมีค่าเท่ากับ \(\min(4, 8, 5) = \mathbf{4}\) <br>\(\implies\) ตอนนี้ราก <strong>MAX การันตีคะแนนในมือได้อย่างน้อย \(\ge 4\)</strong> แล้ว!</li>
              <li><strong>สำรวจกิ่งที่ 2 (ตรงกลาง — โหนด MIN):</strong> เปิดใบแรกได้ <code>9</code>, เปิดใบที่สองเจอ <strong><code>3</code></strong>! <br>\(\implies\) เนื่องจากโหนดนี้คือ MIN ซึ่งจ้องเลือกค่าต่ำสุด ไม่ว่าใบที่ 3 จะเป็นเลขสูงอย่าง <code>10</code> (ได้ \(\min=3\)) หรือเลขติดลบอย่าง <code>-10</code> (ได้ \(\min=-10\)) ค่าสรุปของกิ่งที่ 2 จะต้อง <strong>\(\le 3\) อย่างแน่นอน</strong> ซึ่งน้อยกว่า <code>4</code> ที่ MAX มีอยู่ในมือแล้ว (\(\le 3 < 4\)) MAX จึงไม่มีวันเลือกกิ่งที่ 2 เด็ดขาด \(\implies\) <strong>ตัดทิ้ง (Prune) ใบที่ 3 ของกิ่งกลางทันที ไม่ต้องเสียเวลาคำนวณ!</strong></li>
              <li><strong>สำรวจกิ่งที่ 3 (ขวาสุด — โหนด MIN):</strong> เปิดใบแรกปุ๊บเจอเลข <strong><code>2</code></strong>! <br>\(\implies\) ค่าสรุปของกิ่งที่ 3 ต้อง <strong>\(\le 2\) อย่างแน่นอน</strong> ซึ่งแพ้ค่า <code>4</code> ในมือ MAX ทันที (\(\le 2 < 4\)) \(\implies\) <strong>ตัดทิ้ง (Prune) ใบที่เหลืออีกทั้ง 2 ใบของกิ่งขวาสุดทันที!</strong> สรุปราก MAX เลือกกิ่งที่ 1 รับคะแนน <strong><code>4</code></strong></li>
            </ol>
          </div>

          <h4>Depth-Limited Minimax & Evaluation Function (เมื่อเกมใหญ่เกินค้นจนจบ)</h4>
          <ul>
            <li>เกม <strong>Tic-Tac-Toe</strong> มีจำนวนเกมที่เป็นไปได้ทั้งหมดเพียง <strong><code>255,168</code></strong> เกม คอมพิวเตอร์จึงรัน Minimax ไล่จนถึงกระดานจบเกม (Terminal state) ได้สบาย</li>
            <li>แต่เกม <strong>หมากรุกสากล (Chess)</strong> มีจำนวนเกมที่เป็นไปได้สูงถึง <strong>\(10^{29000}\)</strong> รูปแบบ! จึงเป็นไปไม่ได้เลยที่จะค้นหาลงไปจนจบเกม</li>
            <li><strong>ทางแก้ — Depth-Limited Minimax:</strong> กำหนดเพดานความลึกล่วงหน้า (เช่น มองล่วงหน้า \(d\) ตาเดิน) แล้วหยุดโดยไม่รอให้เกมจบ จากนั้นใช้ <strong>Evaluation Function (ฟังก์ชันประเมินค่ากระดาน)</strong> เพื่อประมาณค่า Expected Utility ของกระดาน ณ จุดนั้น (เช่น คำนวณจากจำนวนและมูลค่าตัวหมากที่เหลือบวกกับความได้เปรียบเชิงตำแหน่ง) — <em>ยิ่งออกแบบ Evaluation Function ได้แม่นยำเท่าไหร่ AI ก็ยิ่งเล่นหมากรุกเก่งขึ้นเท่านั้น!</em></li>
          </ul>
        `
      }
    ]
  },

  // =========================================================================
  // MODULE 4: LECTURE 10 — Introduction to Machine Learning
  // =========================================================================
  {
    id: "m4",
    order: 4,
    code: "LEC 10",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "Introduction to Machine Learning",
    subtitle: "Supervised/Unsupervised/RL, ML vs DS Workflow, Data Pitfalls, Normalization & k-NN Pitfalls",
    icon: "🧠",
    summaryPoints: [
      String.raw`แม่นยำนิยาม ML ของ Arthur Samuel (1959) และนิยามเชิงทางการของ Tom Mitchell (Task \(T\), Performance \(P\), Experience \(E\)) พร้อมอธิบายกราฟ "Why Now?" ว่าทำไม Deep Learning จึงพุ่งทะยานแซง Traditional ML เมื่อข้อมูลและ GPU มหาศาล`,
      String.raw`จำแนก 3 รูปแบบการเรียนรู้: Supervised Learning (6 ตัวอย่างคลาสสิกของ Andrew Ng, Regression vs Classification), Unsupervised Learning (จัดกลุ่มข้อมูลไร้ป้ายกำกับ เช่น LDA Topic Modeling) และ Reinforcement Learning (เรียนรู้ผ่าน Reward/Penalty)`,
      String.raw`ใช้กฎ "1-Second Rule" ของ Andrew Ng ประเมินงานที่ทำอัตโนมัติได้ และเข้าใจข้อจำกัดของ ML เมื่อเจอข้อมูลน้อยหรือเคสนอกเหนือประสบการณ์ (Out-of-distribution edge cases)`,
      String.raw`เปรียบเทียบ ML Project (สร้างระบบซอฟต์แวร์อัตโนมัติ) กับ DS Project (วิเคราะห์หา Insight เพื่อตัดสินใจ) ครบทั้ง 5 แผนกธุรกิจ, หลัก Technical + Business Diligence และ 4 สาเหตุที่ไม่ควรคาดหวัง Accuracy 100%`,
      String.raw`จัดการข้อมูลสกปรก (Missing code <code>999</code>, ค่าผิดปกติ, แปลง <code>"15K"</code>, ตัด <code>Rec#</code>), คำนวณเหตุผลที่ต้องทำ Normalization จากตัวอย่าง Age vs Income และรู้ทัน 3 กับดักหลักของอัลกอริทึม k-NN`
    ],
    sections: [
      {
        id: "m4-s1",
        title: "นิยาม ML (Samuel & Mitchell T-P-E), เส้นเวลาประวัติศาสตร์ & กราฟ 'Why Now?'",
        badge: "Concept",
        html: String.raw`
          <h4>1) นิยามคลาสสิก & นิยามเชิงคณิตศาสตร์ของ Machine Learning</h4>
          <ul>
            <li><strong>Arthur Samuel (1959 — ผู้สร้างโปรแกรมหมากฮอส Checkers):</strong> <em>"สาขาวิชาที่มอบความสามารถให้คอมพิวเตอร์เรียนรู้ได้ด้วยตนเอง โดยไม่ต้องเขียนโปรแกรมสั่งกฎเกณฑ์อย่างตายตัว (without being explicitly programmed)"</em></li>
            <li><strong>Tom Mitchell's Formal Definition (Univ. of Toronto slides):</strong> โปรแกรมคอมพิวเตอร์ถือว่าเรียนรู้จาก <strong>ประสบการณ์ \(E\) (Experience)</strong> ในการทำงาน <strong>\(T\) (Task)</strong> เมื่อวัดด้วยเกณฑ์ประสิทธิภาพ <strong>\(P\) (Performance measure)</strong> หากค่าประสิทธิภาพ \(P\) ในการทำงาน \(T\) <strong>ปรับตัวดีขึ้นตามประสบการณ์ \(E\) ที่เพิ่มขึ้น</strong></li>
            <li><strong>ความแตกต่างระหว่าง ML กับ Statistics (สถิติ):</strong> วิชาสถิติให้ความสำคัญสูงสุดกับ <strong>การตีความได้และความรัดกุมเชิงทฤษฎี (Interpretability & rigor)</strong> เพื่อให้มนุษย์สรุปความสัมพันธ์ ส่วน ML มุ่งเน้น <strong>ประสิทธิภาพการทำนายสูงสุด การรองรับข้อมูลขนาดใหญ่ และการทำงานอัตโนมัติ (Predictive performance, scalability & autonomy)</strong></li>
          </ul>

          <h4>2) หมุดหมายสำคัญในประวัติศาสตร์ Machine Learning</h4>
          <ul>
            <li><strong>1957:</strong> <strong>Frank Rosenblatt</strong> ประดิษฐ์วงจรฮาร์ดแวร์ <strong>Perceptron</strong> รุ่นแรก</li>
            <li><strong>1959:</strong> <strong>Arthur Samuel</strong> พัฒนาโปรแกรมเล่น Checkers ที่เก่งขึ้นจากการเล่นเอง</li>
            <li><strong>1969:</strong> <strong>Minsky & Papert</strong> ตีพิมพ์หนังสือ <em>Perceptrons</em> (MIT) พิสูจน์ข้อจำกัดของโมเดลเชิงเส้นที่ไม่สามารถแยกปัญหาไม่เชิงเส้นอย่าง <strong>XOR</strong> ได้ \(\to\) จุดชนวนยุค AI Winter</li>
            <li><strong>1984:</strong> Leslie Valiant วางรากฐานทฤษฎี PAC Learning</li>
            <li><strong>1985 / 1988:</strong> <strong>Geoffrey Hinton และคณะ</strong> เผยแพร่อัลกอริทึม <strong>Backpropagation</strong> สำหรับฝึกโครงข่ายหลายชั้น และปี <strong>1988</strong> <strong>Judea Pearl</strong> เสนอ Bayesian Networks ในหนังสือ <em>Probabilistic Reasoning in Intelligent Systems</em></li>
            <li><strong>ปลายทศวรรษ 1980s–1990s:</strong> แม้ทุนวิจัย AI กระแสหลักซบเซา แต่ <strong>Statistical ML เติบโตอย่างก้าวกระโดด</strong> (กำเนิด Kernel methods / SVMs, Boosting, MCMC, Variational inference, CNN ยุคแรก และ RL)</li>
            <li><strong>2010–2012:</strong> จุดเปลี่ยน <strong>DNN / CNN + NVIDIA GPUs (AlexNet 2012)</strong> ตามด้วย <strong>AlphaGo (2016)</strong> และยุค <strong>GenAI / LLMs (2018–ปัจจุบัน)</strong></li>
          </ul>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: กราฟ "Why Now?" (Amount of Data vs. Performance)</strong>
            <p>เมื่อพล็อตกราฟโดยให้แกนนอน X = <strong>ปริมาณข้อมูล (Amount of data)</strong> และแกนตั้ง Y = <strong>ประสิทธิภาพ (Performance)</strong> เส้นกราฟ 4 ระดับเรียงจากล่างขึ้นบนคือ:</p>
            <ol>
              <li><strong>Traditional AI / Traditional ML (ยุค 1950s+):</strong> เมื่อข้อมูลน้อยอาจสูสี แต่เมื่อข้อมูลเพิ่มขึ้นกราฟจะ <strong>อิ่มตัวแบนราบอย่างรวดเร็ว (Plateaus early)</strong> และรับมือข้อมูลภาพ/วิดีโอได้ไม่ดี (<code>≠ VDO</code>)</li>
              <li><strong>Small Neural Net (1959)</strong> \(\to\) <strong>3. Medium Neural Net (1980s, Backprop 1985):</strong> เพดานประสิทธิภาพขยับสูงขึ้นตามขนาดโครงข่าย</li>
              <li><strong>Large Neural Net / DNN & CNN + NVIDIA GPU (2012+):</strong> กราฟ <strong>พุ่งทะยานขึ้นอย่างต่อเนื่องไม่หยุด</strong> เมื่อได้รับข้อมูลมหาศาลควบคู่กับพลังประมวลผล GPU และเชี่ยวชาญข้อมูลไร้โครงสร้างอย่างภาพและวิดีโอ (<code>✓✓ VDO</code>)!</li>
            </ol>
            <p><em>ทำไมยังต้องเรียน Classical ML ก่อน?</em> เพราะช่วยปูรากฐานสำคัญ (Representation, Loss, Generalization, Normalization) และในงานอุตสาหกรรมจริง <strong>ควรทดลองรันโมเดลคลาสสิกอย่าง Logistic Regression เป็น Baseline อันดับแรกเสมอ</strong> ก่อนสร้าง Deep Neural Network ที่ซับซ้อน!</p>
          </div>
        `
      },
      {
        id: "m4-s2",
        title: "3 รูปแบบการเรียนรู้หลัก: Supervised, Unsupervised & Reinforcement Learning",
        badge: "Concept",
        html: String.raw`
          <h4>1) Supervised Learning (การเรียนรู้แบบมีผู้สอน / มีต้นแบบเฉลย)</h4>
          <p>เรียนรู้ฟังก์ชันจับคู่จากข้อมูลนำเข้า \(A\) ไปยังผลลัพธ์เป้าหมาย \(B\) (\(A \to B\)) โดยฝึกจากคู่ข้อมูลที่มีป้ายกำกับเฉลย \((x, y)\) แบ่งย่อยตามชนิดของคำตอบเป็น 2 งานหลัก:</p>
          <ul>
            <li><strong>Regression:</strong> ทำนายค่าตัวเลขต่อเนื่อง (เช่น พื้นที่บ้าน <code>sq ft</code> + จำนวนห้องนอน \(\to\) ราคาขายบ้านเป็นหลักพันดอลลาร์)</li>
            <li><strong>Classification:</strong> ทำนายป้ายคลาสที่ไม่ต่อเนื่อง (เช่น ภาพถ่าย \(\to\) <code>cat</code> หรือ <code>not cat</code>)</li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ข้อมูลนำเข้า Input (\(A\))</th>
                  <th>ผลลัพธ์ที่ทำนาย Output (\(B\))</th>
                  <th>การประยุกต์ใช้งาน (6 ตัวอย่างหลักของ Andrew Ng)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>เนื้อหาอีเมล (Email)</td>
                  <td>เป็นสแปมหรือไม่? (<code>0 / 1</code>)</td>
                  <td><strong>Spam Filtering</strong> (การกรองอีเมลขยะ)</td>
                </tr>
                <tr>
                  <td>คลื่นเสียงพูด (Audio clip)</td>
                  <td>ข้อความถอดเทป (Text transcript)</td>
                  <td><strong>Speech Recognition</strong> (ระบบรู้จำเสียงพูด เช่น Alexa/Echo)</td>
                </tr>
                <tr>
                  <td>ประโยคภาษาอังกฤษ</td>
                  <td>ประโยคภาษาจีน (หรือภาษาอื่น)</td>
                  <td><strong>Machine Translation</strong> (การแปลภาษาอัตโนมัติ)</td>
                </tr>
                <tr>
                  <td>โฆษณา + ข้อมูลผู้ใช้</td>
                  <td>จะกดคลิกหรือไม่? (<code>0 / 1</code>)</td>
                  <td><strong>Online Advertising (CTR)</strong> (ธุรกิจทำเงินหลักของแพลตฟอร์มออนไลน์!)</td>
                </tr>
                <tr>
                  <td>ภาพจากกล้องหน้า + สัญญาณเรดาร์</td>
                  <td>ตำแหน่งของรถยนต์คันอื่นรอบข้าง</td>
                  <td><strong>Self-Driving Car</strong> (ระบบขับขี่อัตโนมัติ)</td>
                </tr>
                <tr>
                  <td>ภาพถ่ายโทรศัพท์มือถือ/สินค้าบนสายพาน</td>
                  <td>มีรอยตำหนิหรือไม่? (<code>0 / 1</code>)</td>
                  <td><strong>Visual Inspection</strong> (การตรวจสอบคุณภาพสินค้าในโรงงาน)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>2) Unsupervised Learning (การเรียนรู้แบบไม่มีผู้สอน / ไม่มีเฉลย)</h4>
          <p>ค้นหารูปแบบโครงสร้างแฝงหรือจัดกลุ่ม (Clustering) จาก <strong>ข้อมูลที่ไม่มีป้ายกำกับคำตอบ \(B\) เลย (Unlabeled data)</strong> ตัวอย่างเด่นในสไลด์คือ <strong>Topic Modeling ด้วยอัลกอริทึม LDA (Latent Dirichlet Allocation)</strong> ที่อ่านบทความข่าว New York Times กว่า 1.8 ล้านชิ้น แล้วจัดกลุ่มคำศัพท์ที่มักปรากฏร่วมกันออกเป็นหมวดหมู่หัวข้อข่าวโดยอัตโนมัติ <em>(หมายเหตุวิวัฒนาการ NLP: ยุคดั้งเดิม <code>NLP ≈ Rules</code> \(\to\) ยุคใหม่ขับเคลื่อนด้วย <code>LLM</code> โดยไม่ต้องเขียนกฎไวยากรณ์ด้วยมือ)</em></p>

          <h4>3) Reinforcement Learning — RL (การเรียนรู้แบบเสริมกำลัง)</h4>
          <p>เอเจนต์เรียนรู้ผ่านการโต้ตอบลองผิดลองถูก (Trial-and-error) กับสภาพแวดล้อม โดยใช้สัญญาณ <strong>รางวัล (Rewards) และบทลงโทษ (Punishments / Penalties)</strong> เป็นตัวชี้นำพฤติกรรม ตัวอย่างในห้องเรียนคือ <strong>AI ฝึกวิ่งกระโดดข้ามรั้ว 100 เมตร</strong> ซึ่งจะถูกหักคะแนนทันทีหากลำตัวแตะพื้นล้มลง หรือใช้เวลาวิ่งเข้าเส้นชัยเกิน 15 วินาที จนค่อยๆ ค้นพบท่วงท่าการกระโดดข้ามรั้วที่สมบูรณ์เอง</p>
        `
      },
      {
        id: "m4-s3",
        title: "กฎ '1-Second Rule', เมื่อไหร่ควรใช้ ML & กรณีศึกษาข้อจำกัดของ ML",
        badge: "Exam Trap",
        html: String.raw`
          <div class="callout tip">
            <strong>💡 เทคนิคจำไว: กฎเหล็ก "1-Second Rule" ของ Andrew Ng</strong>
            <p><strong>"งานการรับรู้หรือการคิดตัดสินใจใดๆ ที่มนุษย์ทั่วไปสามารถทำเสร็จได้ภายในเวลาไม่เกิน 1 วินาที"</strong> (เช่น มองภาพแล้วรู้ว่ามีรถข้างหน้า ฟังเสียงพูดสั้นๆ ดูรอยร้าวบนแก้ว) มีแนวโน้มสูงมากที่จะนำ <strong>Supervised ML</strong> มาสร้างระบบอัตโนมัติได้สำเร็จในปัจจุบัน!</p>
          </div>

          <h4>เมื่อไหร่ควรใช้ ML แทนการเขียนโปรแกรมแบบกฎตายตัว (Hand-coded Rules)?</h4>
          <ul>
            <li>งานที่ซับซ้อนเกินกว่ามนุษย์จะเขียนกฎ <code>IF-THEN</code> ดักได้ครบ (เช่น คอมพิวเตอร์วิทัศน์, การรู้จำเสียงพูด)</li>
            <li>สภาพแวดล้อมเปลี่ยนแปลงตลอดเวลาต้องปรับตัวตามข้อมูลใหม่ (เช่น สแปมเมอร์เปลี่ยนคำหลบเลี่ยงทุกสัปดาห์)</li>
            <li>งานจัดอันดับและปรับแต่งเฉพาะบุคคลในสเกลระดับล้านรายการ (Ranking & Personalization)</li>
          </ul>

          <h4>สิ่งที่ ML ทำได้ดี (Works Well) vs. ทำได้แย่ (Works Poorly)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ML ทำงานได้ดีเยี่ยมเมื่อ...</th>
                  <th>ML ทำงานได้ย่ำแย่เมื่อ...</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>เรียนรู้แนวคิดที่ตรงไปตรงมา (&lt; 1 วินาทีของมนุษย์) และมีข้อมูลเทรนพร้อมเฉลยจำนวนมากที่มาจาก <strong>การแจกแจงเดียวกับข้อมูลใช้งานจริง (In-distribution)</strong></td>
                  <td>ต้องวิเคราะห์หาเหตุผลซับซ้อนหลายชั้นจากข้อมูลตัวอย่างเพียงเล็กน้อย หรือเผชิญ <strong>ข้อมูลรูปแบบใหม่ที่ไม่เคยเห็นในชุดเทรน (Out-of-distribution)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์: กรณีศึกษารถยนต์ไร้คนขับ & ฟิล์มเอกซเรย์ปอด</strong>
            <ul>
              <li><strong>รถยนต์ไร้คนขับ (Self-driving car):</strong> ตรวจจับรถยนต์และเส้นเลนถนนได้แม่นยำมากเพราะมีข้อมูลมหาศาล แต่มักสับสนกับ <strong>ท่าทางภาษากายมนุษย์ที่พบน้อย (Rare edge cases)</strong> เช่น พนักงานก่อสร้างยกมือโบกให้หยุด, คนโบกขอติดรถ (Hitchhiker) หรือนักปั่นจักรยานยื่นแขนซ้ายให้สัญญาณเลี้ยว \(\to\) <em>วิธีแก้ไขทางวิศวกรรม:</em> ตามเก็บข้อมูลภาพ Edge cases เหล่านั้นมาติดป้ายกำกับ เพิ่มเข้า Training set แล้ว <strong>Retrain โมเดลใหม่</strong></li>
              <li><strong>การวินิจฉัยโรคปอดบวมจากภาพ Chest X-ray:</strong> AI สามารถเรียนรู้ได้เก่งมากหากป้อน <strong>ภาพเอกซเรย์ที่มีป้ายกำกับ 10,000 ภาพ</strong> แต่ AI <strong>ไม่สามารถ</strong> เรียนรู้ได้ด้วยการให้อ่านตำราแพทย์ที่มีคำอธิบายพร้อมภาพประกอบเพียง <strong>10 ภาพ</strong> เหมือนนักศึกษาแพทย์ที่เป็นมนุษย์!</li>
            </ul>
          </div>
        `
      },
      {
        id: "m4-s4",
        title: "ML vs. Data Science Workflow, ตาราง 5 แผนกธุรกิจ & การบริหารโปรเจกต์ AI",
        badge: "Concept",
        html: String.raw`
          <h4>1) เปรียบเทียบขั้นตอนการทำงานของ ML Project vs. Data Science Project (Andrew Ng Supplement 2)</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มิติเปรียบเทียบ</th>
                  <th>Machine Learning (ML) Project</th>
                  <th>Data Science (DS) Project</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ผลลัพธ์ปลายทาง</strong></td>
                  <td><strong>ระบบซอฟต์แวร์ AI อัตโนมัติ</strong> ที่รันทำนายผลแบบ <code>real-time</code></td>
                  <td><strong>ความรู้เชิงลึก (Insights) / สไลด์ข้อเสนอแนะ</strong> เพื่อช่วยผู้บริหารตัดสินใจ</td>
                </tr>
                <tr>
                  <td><strong>วงจรหลัก 3 ขั้นตอน</strong></td>
                  <td>1. Collect data \(\to\) 2. <strong>Train model</strong> (วนซ้ำหลายรอบจนแม่นพอ) \(\to\) 3. <strong>Deploy model</strong> (รับข้อมูลจริงกลับมาดูแลและอัปเดตโมเดล)</td>
                  <td>1. Collect data \(\to\) 2. <strong>Analyze data</strong> (วนซ้ำหาสมมติฐานและ Insight) \(\to\) 3. <strong>Suggest hypotheses/actions</strong> (ปรับหน้างานจริงแล้ววิเคราะห์ซ้ำเป็นระยะ)</td>
                </tr>
                <tr>
                  <td><strong>ตัวอย่างวงจรธุรกิจ</strong></td>
                  <td>ระบบรู้จำเสียงลำโพงอัจฉริยะ Echo/Alexa, กล้องจับรถรอบคัน</td>
                  <td>แก้คอขวด E-commerce Funnel (<code>Visit -&gt; Product -&gt; Cart -&gt; Checkout</code>) หรือลดของเสียโรงงานแก้วเซรามิก (ปรับอุณหภูมิ/ความชื้นเตาเผา Kiln)</td>
                </tr>
                <tr>
                  <td><strong>แนวทาง Build vs. Buy</strong></td>
                  <td>พัฒนาเองในองค์กร (In-house) หรือจ้างภายนอก (Outsourced) ก็ได้ (หลีกเลี่ยงการเขียนเครื่องมือมาตรฐานซ้ำจากศูนย์)</td>
                  <td>มักต้องทำ <strong>In-house</strong> เป็นหลัก เพราะต้องเข้าใจบริบทธุรกิจเชิงลึกของบริษัทตนเอง</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>2) ตัวอย่างโจทย์ DS vs. ML ใน 5 แผนกธุรกิจหลัก</h4>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>แผนกธุรกิจ</th>
                  <th>โปรเจกต์ฝั่ง Data Science (หา Insight ตัดสินใจ)</th>
                  <th>โปรเจกต์ฝั่ง Machine Learning (สร้างระบบอัตโนมัติ)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Sales (การขาย)</strong></td>
                  <td>วิเคราะห์ปรับปรุง Sales Funnel</td>
                  <td>ระบบคัดกรองจัดลำดับลูกค้ามุ่งหวังอัตโนมัติ (<code>Automated lead sorting: High/Med/Low</code>)</td>
                </tr>
                <tr>
                  <td><strong>Manufacturing (การผลิต)</strong></td>
                  <td>วิเคราะห์หาค่าอุณหภูมิและเวลาอบที่เหมาะสมในสายการผลิต</td>
                  <td>กล้องตรวจสอบรอยร้าวแก้วเซรามิกอัตโนมัติ (<code>Automated visual inspection</code>)</td>
                </tr>
                <tr>
                  <td><strong>Recruiting (ทรัพยากรบุคคล)</strong></td>
                  <td>วิเคราะห์ปรับปรุงขั้นตอนการสรรหาพนักงาน (Recruiting funnel)</td>
                  <td>ระบบคัดกรองเรซูเม่อัตโนมัติเบื้องต้น (<code>Automated resume screening</code>)</td>
                </tr>
                <tr>
                  <td><strong>Marketing (การตลาด)</strong></td>
                  <td>ทำ <strong>A/B Testing</strong> เปรียบเทียบปุ่มหรือแคมเปญ</td>
                  <td>ระบบแนะนำสินค้าเฉพาะบุคคล (<code>Customized product recommendation</code>)</td>
                </tr>
                <tr>
                  <td><strong>Agriculture (เกษตรกรรม)</strong></td>
                  <td>วิเคราะห์ข้อมูลผลผลิตและสภาพดินฟ้าอากาศ (Crop analytics)</td>
                  <td>หุ่นยนต์ฉีดกำจัดวัชพืชเฉพาะจุดอย่างแม่นยำ (<code>Precision weed killing</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4>3) 7 ขั้นตอนทางเทคนิค (UofT), การคัดเลือกโปรเจกต์ & กับดัก Accuracy 100%</h4>
          <ul>
            <li><strong>7-Step ML Workflow (UofT):</strong> (1) ประเมินว่าจำเป็นต้องใช้ ML หรือไม่ \(\to\) (2) เก็บ/ทำความสะอาด/สำรวจข้อมูล \(\to\) (3) <strong>สร้างโมเดล Baseline ก่อน</strong> (เช่น Logistic Regression) \(\to\) (4) เลือกสถาปัตยกรรม/Loss/Regularization \(\to\) (5) รัน Optimization \(\to\) (6) <strong>จูน Hyperparameter บนชุด Validation Set</strong> \(\to\) (7) ทำ Error Analysis แล้ววนปรับปรุง</li>
            <li><strong>การเลือกโปรเจกต์ AI ที่ดี:</strong> ต้องอยู่ในจุดตัดของ <strong>Technical Diligence</strong> (ประเมินโดยผู้เชี่ยวชาญ AI ว่าทำได้จริงไหม ข้อมูลพอไหม ใช้เวลาพัฒนานานเท่าใด) และ <strong>Business Diligence</strong> (ประเมินโดยผู้รู้โดเมนว่าช่วยลดต้นทุน เพิ่มรายได้ หรือเปิดธุรกิจใหม่คุ้มค่าไหม) โดยมีกฎสำคัญคือ <strong>ให้มุ่งเพิ่มประสิทธิภาพของ "งานย่อย (Tasks)" แทนที่จะพยายามแทนที่ "ทั้งอาชีพ (Jobs)"</strong> (และแม้ข้อมูลยิ่งมากยิ่งสร้างความได้เปรียบที่คู่แข่งเลียนแบบยาก แต่ชุดข้อมูลขนาดเล็กก็เริ่มสร้างผลงานได้ เช่น ตรวจรอยตำหนิแก้ว)</li>
            <li><strong>4 คุณลักษณะของ AI Company แท้จริง:</strong> เก็บข้อมูลเชิงกลยุทธ์, มีคลังข้อมูลรวมศูนย์ (Unified data warehouse), ขับเคลื่อนระบบอัตโนมัติทั่วองค์กร และมีตำแหน่งงานยุคใหม่ เช่น MLE (แผนเปลี่ยนผ่าน 5 ก้าว: <em>Pilot projects \(\to\) In-house AI team \(\to\) Broad training \(\to\) AI strategy \(\to\) External/internal communications</em>)</li>
            <li><strong>เครื่องมือมาตรฐานในระบบนิเวศ AI:</strong> เฟรมเวิร์ก Open-source (TensorFlow, PyTorch, Keras, Scikit-learn, R, Weka ฯลฯ), แหล่งเปเปอร์วิจัย <strong>Arxiv</strong>, คลังโค้ด <strong>GitHub</strong> และการเลือกประมวลผล Cloud vs On-premises</li>
          </ul>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: ทำไมจึงห้ามคาดหวัง Accuracy 100%!</strong>
            <p>ก่อนเริ่มงานกับทีม AI ต้องกำหนด <strong>เกณฑ์การยอมรับ (Acceptance Criteria)</strong> บน Test Set ให้ชัดเจนล่วงหน้า (เช่น ตรวจจับของเสียได้แม่นยำ \(\ge 95\%\)) เพราะความแม่นยำ <strong>100% มักเป็นไปไม่ได้จริง</strong> จาก 4 สาเหตุ:</p>
            <ol>
              <li><strong>Limitations of ML:</strong> ขีดจำกัดโดยธรรมชาติของอัลกอริทึม</li>
              <li><strong>Insufficient data:</strong> ข้อมูลตัวอย่างครอบคลุมไม่ครบทุกกรณี</li>
              <li><strong>Mislabeled data:</strong> ข้อมูลเฉลยมีความผิดพลาดจากการติดป้ายกำกับของคน</li>
              <li><strong>Ambiguous labels:</strong> กรณีก้ำกึ่งที่แม้แต่ผู้เชี่ยวชาญมนุษย์สองคนก็ตัดสินไม่ตรงกัน (เช่น รอยขีดข่วนจางๆ บนแก้วว่านับเป็นของเสียหรือไม่)</li>
            </ol>
          </div>
        `
      },
      {
        id: "m4-s5",
        title: "การเตรียมข้อมูล, กับดักข้อมูลสกปรก & ตัวอย่าง Normalization (Age vs. Income)",
        badge: "Worked Example",
        html: String.raw`
          <h4>1) ประเภทข้อมูล, การได้มาซึ่งข้อมูล & กับดัก "Garbage In, Garbage Out"</h4>
          <ul>
            <li><strong>Structured Data:</strong> ข้อมูลตารางที่มีคอลัมน์ความหมายชัดเจน (เช่น พื้นที่บ้าน, จำนวนห้อง, อุณหภูมิ, ความดัน)</li>
            <li><strong>Unstructured Data:</strong> ข้อมูลดิบอย่าง ภาพถ่าย เสียง ข้อความ วิดีโอ (คอมพิวเตอร์มองภาพเป็นอาร์เรย์ตัวเลขความเข้มแสงพิกเซล <code>[0–255]</code> ซึ่งถูกคลี่แปลงเป็นเวกเตอร์ในปริภูมิ \(\mathbb{R}^d\))</li>
            <li><strong>3 ช่องทางหลักในการเก็บข้อมูล:</strong> (1) ใช้คนติดป้ายกำกับเอง (Manual labeling), (2) ดักเก็บจากพฤติกรรมผู้ใช้หรือเซนเซอร์ IoT (คลิกซื้อของ, log อุณหภูมิเครื่องจักรชำรุด), (3) ดาวน์โหลดจากเว็บไซต์สาธารณะหรือพันธมิตร (เช่น Kaggle) — <em>ข้อควรระวัง: "อย่าโยนก้อนข้อมูลดิบให้ทีม AI แล้วทึกทักเอาเองว่าจะมีประโยชน์" ต้องดึงทีม AI ร่วมออกแบบตั้งแต่ก่อนเริ่มเก็บข้อมูล!</em></li>
            <li><strong>ปัญหาข้อมูลสกปรกในโลกจริง (Data is Messy):</strong>
              <ul>
                <li><strong>ป้ายกำกับผิด / ค่าผิดปกติสุดโต่ง (Corrupt outliers):</strong> เช่น ราคาบ้านถูกบันทึกผิดเป็น <code>0.001</code></li>
                <li><strong>ค่าสูญหาย (Missing values):</strong> อาจมาในรูป <code>unknown</code>, <code>Nil</code>, <code>Null</code>, <code>missing</code> หรือ <strong>รหัสตัวเลขแฝงอย่าง <code>999</code></strong> (ซึ่งถ้าไม่ล้างออก โมเดลจะคำนวณเป็นตัวเลขจริง 999 ทันที!)</li>
                <li><strong>ชนิดข้อมูลปะปนกัน:</strong> ตัวเลขปนข้อความหน่วยวัดในคอลัมน์เดียวกัน</li>
              </ul>
            </li>
          </ul>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ & แบบฝึกหัด Excel DataPrep (50K เรคคอร์ด)</strong>
            <p><strong>ส่วนที่ 1 — แบบฝึกหัดเตรียมข้อมูลลูกค้า 50,000 รายการ (<code>Rec# | Total purchase: 15K, 4K, 30K | Number of purchase: 5, 2, 7</code>):</strong></p>
            <ol>
              <li><strong>สร้างคอลัมน์เฉลย (Target Label) สำหรับ Supervised ML:</strong> หากทำ Binary Classification ต้องนิยามคอลัมน์ <code>Customer Class (Good / Bad)</code> หากทำ Regression/Ranking ต้องนิยามคะแนน <code>Customer value score [0–100]</code></li>
              <li><strong>ทำความสะอาดและคัดเลือกคอลัมน์:</strong> แปลงสตริง <code>"15K"</code>, <code>"4K"</code>, <code>"30K"</code> ให้เป็นตัวเลขล้วน <code>15000, 4000, 30000</code> จัดการค่าว่าง/Outliers และ <strong>ตัดคอลัมน์รหัสลำดับ <code>Rec#</code> ทิ้ง</strong> เพราะเป็น ID ที่ไม่มีความหมายเชิงพยากรณ์</li>
              <li><strong>ปรับสเกลตัวแปร (Normalization):</strong> เพราะยอดซื้อหลักหมื่นบาทกับจำนวนครั้งหลักหน่วยมีสเกลต่างกันลิบลับ</li>
            </ol>
            <hr>
            <p><strong>ส่วนที่ 2 — ตัวอย่างคลาสสิกที่ อ.ชาคริดา เน้นย้ำในห้องเรียน (Age vs. Income):</strong></p>
            <ul>
              <li>ตัวแปรที่ 1: \(\text{Age} \in [1, 130]\) ปี \(\implies\) คนอายุ 30 ปี กับ 60 ปี ต่างกัน \(\Delta \text{Age} = 30\) ปี <strong>(ในชีวิตจริงถือว่าต่างกันมาก คนละเจเนอเรชัน!)</strong></li>
              <li>ตัวแปรที่ 2: \(\text{Income} \in [10{,}000,\; 500{,}000]\) บาท \(\implies\) คนเงินเดือน 12,000 กับ 14,000 บาท ต่างกัน \(\Delta \text{Income} = 2{,}000\) บาท <strong>(ในช่วงเงินเดือนถึงห้าแสน ถือว่าใกล้เคียงกันมาก!)</strong></li>
              <li><strong>ผลเสียหากไม่ทำ Normalization:</strong> เมื่อนำเข้าสมการหาระยะทาง (เช่น k-NN) หรือปรับความชัน (Neural Network) ตัวเลข \(\Delta \text{Income} = 2{,}000\) จะมีค่าใหญ่กลบ \(\Delta \text{Age} = 30\) จนมิด ทำให้โมเดลละเลยอายุไปอย่างผิดพลาด! จึงต้องแปลงทุกฟีเจอร์ให้อยู่ในช่วงเดียวกัน เช่น <strong>Min-Max Normalization สู่ \([0, 1]\)</strong> หรือทำ <strong>Z-score Standardization</strong>:
                \[
                  x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}} \in [0, 1], \qquad \tilde{x}_j = \frac{x_j - \mu_j}{\sigma_j} \;(\mu=0, \sigma=1)
                \]
              </li>
            </ul>
          </div>
        `
      },
      {
        id: "m4-s6",
        title: "เจาะลึกอัลกอริทึม k-Nearest Neighbors (k-NN) & 3 กับดักสำคัญ (Pitfalls)",
        badge: "Exam Trap",
        html: String.raw`
          <p><strong>k-Nearest Neighbors (k-NN)</strong> ทำนายคลาสของจุดทดสอบใหม่โดยค้นหาจุดข้อมูลเทรนที่อยู่ใกล้ที่สุดจำนวน \(k\) จุด (เช่น วัดด้วยระยะทาง Euclidean \(L_2\)) แล้วโหวตเสียงข้างมาก:</p>
          <ul>
            <li><strong>รูปทรงเรขาคณิตของ 1-NN:</strong> แบ่งปริภูมิ \(\mathbb{R}^d\) ออกเป็นเขตพื้นที่รูปหลายเหลี่ยมรอบจุดเทรนแต่ละจุด เรียกว่า <strong>Voronoi Cells / Voronoi Diagram</strong> (และในทางปฏิบัติ ตอนหา \(\arg\min\) ของระยะทาง \(L_2\) สามารถตัดเครื่องหมายรากที่สอง \(\sqrt{\cdot}\) ทิ้งเพื่อคิดแค่กำลังสองได้ เพราะ \(\sqrt{\cdot}\) เป็นฟังก์ชันเพิ่มทางเดียว Monotonic จึงไม่เปลี่ยนลำดับความใกล้ไกล)</li>
            <li><strong>อิทธิพลของค่า \(k\) ต่อ Overfitting / Underfitting:</strong>
              <ul>
                <li><strong>ค่า \(k\) น้อยเกินไป (เช่น \(k = 1\)):</strong> เส้นแบ่งเขตคลาสจะหยักซับซ้อนเกาะตามจุดผิดปกติทุกเม็ด \(\implies\) <strong>Overfitting</strong> ต่อสัญญาณรบกวน (High variance)</li>
                <li><strong>ค่า \(k\) มากเกินไป (เช่น \(k = 151\)):</strong> เส้นแบ่งเขตถูกเกลี่ยจนเรียบเกินไป \(\implies\) <strong>Underfitting</strong> (High bias)</li>
                <li><strong>แนวทางเลือกค่า \(k\):</strong> นิยมใช้กฎเบื้องต้น <strong>\(k < \sqrt{n}\)</strong> และจูนหาค่าที่ดีที่สุดบน Validation Set (เชิงทฤษฎีจะลู่เข้าสู่คำตอบอุดมคติเมื่อ \(k \to \infty\) พร้อมกับ \(k/n \to 0\))</li>
              </ul>
            </li>
          </ul>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ: 3 ข้อจำกัดและกับดักใหญ่ของ k-NN (3 Major Pitfalls)</strong>
            <ol>
              <li><strong>Curse of Dimensionality (คำสาปของมิติข้อมูลสูง):</strong> เมื่อจำนวนฟีเจอร์/มิติ \(d\) สูงขึ้น ปริมาตรของปริภูมิจะขยายตัวแบบเลขชี้กำลัง ทำให้จุดข้อมูลส่วนใหญ่กระจายอยู่ห่างกันมากและมีระยะห่างเกือบเท่ากันไปหมด! หากต้องการวางจุดให้ครอบคลุมลูกบาศก์ \([0,1]^d\) ในระยะไม่เกิน \(\epsilon\) ต้องใช้จำนวนข้อมูลพุ่งสูงถึง <strong>\(O\left((1/\epsilon)^d\right)\)</strong> จุด <em>(อย่างไรก็ตาม ในข้อมูลธรรมชาติเช่นภาพถ่ายความละเอียดเมกะพิกเซลที่มี ~3 ล้านมิติพิกเซล หรือ Ambient dimension สูง มักบรรเทาปัญหานี้ลงได้หากข้อมูลวางตัวอยู่บนโครงสร้างย่อยที่มี <strong>Intrinsic Dimension</strong> ต่ำกว่ามาก)</em></li>
              <li><strong>Feature Scale Sensitivity (ความอ่อนไหวต่อหน่วยและสเกลของตัวแปร):</strong> การเปลี่ยนหน่วยวัด (เช่น นิ้ว เป็น ฟุต หรือ บาท เป็น พันบาท) เปลี่ยนลำดับเพื่อนบ้านทันที จึงต้องทำ <strong>Z-score Standardization หรือ Normalization</strong> ก่อนใช้ k-NN เสมอ</li>
              <li><strong>Lazy Model Inference & Memory Cost (ไม่เสียเวลาเทรน แต่ช้าและกินแรมตอนใช้งานจริง):</strong> k-NN เป็น <em>Lazy Learner</em> คือตอนเทรนแทบไม่ต้องคำนวณอะไรเลย (<strong>Training cost \(= 0\)</strong>) แต่ต้องแบกข้อมูลเทรนทั้งหมดเก็บไว้ในหน่วยความจำตลอดเวลา (<strong>RAM \(= O(ND)\)</strong>) และทุกครั้งที่มีข้อมูลใหม่เข้ามาให้ทำนายจะต้องคำนวณระยะห่างกับทุกจุดใหม่ทั้งหมด (<strong>Test query cost \(= O(ND) + O(N \log N)\)</strong>) จึงช้ามากเมื่อฐานข้อมูลมีขนาดใหญ่!</li>
            </ol>
          </div>
        `
      }
    ]
  }
);
