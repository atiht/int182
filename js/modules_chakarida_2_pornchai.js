window.STUDY_MODULES = window.STUDY_MODULES || [];

window.STUDY_MODULES.push(
  // ============================================================================
  // MODULE 5: Neural Networks & Deep Learning (Aj. Chakarida — Lec 11–12)
  // ============================================================================
  {
    id: "m5",
    order: 5,
    code: "LEC 11–12",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "Neural Networks & Deep Learning",
    subtitle: "Perceptron, MLP/DNN/CNN/RNN/Transformer/Diffusion/GANs, Activation Functions, Loss & Gradient Descent",
    icon: "🕸️",
    summaryPoints: [
      String.raw`Perceptron (Rosenblatt, 1957) มี 0 Hidden Layer แบ่งคลาสได้ด้วยเส้นตรงเพียง 1 เส้น (Linearly Separable) จึงแก้ปัญหา XOR ไม่ได้ (Minsky & Papert, 1969) ต้องใช้ MLP (\(\ge 1\) Hidden Layer + Non-linear Activation + Backpropagation)`,
      String.raw`จำแนกสถาปัตยกรรม: MLP (1 Hidden), DNN (\(\ge 2\) Hidden ทำ Auto Feature Extraction), CNN (Local Receptive Field + Weight Sharing + MaxPool สำหรับภาพ), RNN/LSTM/GRU (ลำดับ/ข้อความ), Transformer (Self-Attention ขนานได้), GANs (Generator แข่ง Discriminator) และ Diffusion (เติมแล้วลด Noise ทีละขั้น)`,
      String.raw`ห้ามลืม Normalization ข้อมูลตัวเลขก่อนเข้า NN เสมอ! เช่น บ้าน 14 ฟีเจอร์สเกลหลักล้านปนหลักหน่วย หรือ Iris 4 ฟีเจอร์ก่อนเข้า MLP 4→5→3 ที่ให้เอาต์พุต Softmax รวมกันได้ 1.0 เช่น [0.7, 0.2, 0.1]`,
      String.raw`ถ้าซ้อนหลายชั้นแต่ใช้ Linear Activation ทั้งหมด โมเดลจะยุบรวมเหลือเมทริกซ์เชิงเส้นตัวเดียว \(W_{\text{eff}}x + b\)! ชั้นซ่อนนิยมใช้ ReLU ส่วนชั้นเอาต์พุตเลือกตามงาน: Linear (Regression), Sigmoid (Binary), Softmax (Multi-class)`,
      String.raw`ฝึกคำนวณ SSE/MSE แม่นๆ (ตัวอย่างน้ำหนักตัว 4 คน: \(9 + 289 + 49 + 1 = 348\), \(\text{MSE} = 87\)) และสูตร \(\text{Iterations per Epoch} = N / B\) (เช่น \(55{,}000 / 100 = 550\) รอบต่อ 1 Epoch)`,
      String.raw`วิเคราะห์กราฟ Loss 4 รูปแบบ (Good Fit, Overfitting, Underfitting, Val < Train) และจำความต่าง L1 Regularization (กดน้ำหนักที่ไม่สำคัญเป็น 0 พอดี = Feature Selection) กับ L2 (บีบน้ำหนักเข้าใกล้ 0 อย่างนุ่มนวล)`
    ],
    sections: [
      {
        id: "m5-s1",
        title: "1. เซลล์ประสาทชีวภาพสู่ Perceptron และข้อจำกัด Linear Separability (XOR)",
        badge: "Concept",
        html: String.raw`
          <p>แนวคิดโครงข่ายประสาทเทียมพัฒนามาจากการเลียนแบบสมองมนุษย์ ตั้งแต่ยุคทฤษฎีจิตวิทยาประสาทของ <strong>Bain (1873)</strong> และ <strong>James (1890)</strong> สู่โมเดลตรรกะ <strong>McCulloch &amp; Pitts (1943)</strong> จนกระทั่ง <strong>Frank Rosenblatt (1957/1958)</strong> สร้างวงจรฮาร์ดแวร์ <strong>Perceptron</strong> สำเร็จ แต่ในปี <strong>1969 Minsky &amp; Papert</strong> (หนังสือ <em>Perceptrons</em>, MIT) พิสูจน์ว่า Perceptron ชั้นเดียวแก้ปัญหาที่ไม่แยกเชิงเส้นอย่าง <strong>XOR</strong> ไม่ได้ นำไปสู่ <em>1st AI Winter</em> ก่อนจะฟื้นคืนชีพในปี <strong>1986</strong> เมื่อ <strong>Rumelhart, Hinton &amp; Williams</strong> เสนอ <strong>MLP + Backpropagation</strong> และก้าวกระโดดในปี <strong>2012</strong> ด้วย <strong>DNN/CNN (AlexNet) + NVIDIA GPUs</strong></p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>องค์ประกอบชีวภาพ (Biological Neuron)</th>
                  <th>พารามิเตอร์ใน Perceptron</th>
                  <th>สัญลักษณ์</th>
                  <th>หน้าที่สำคัญ (Role)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Dendrite (เดนไดรต์)</strong></td>
                  <td><strong>Input Signal</strong></td>
                  <td>\(x_i\)</td>
                  <td>รับค่าฟีเจอร์หรือสัญญาณดิบเข้าสู่เซลล์</td>
                </tr>
                <tr>
                  <td><strong>2. Synapse (ไซแนปส์)</strong></td>
                  <td><strong>Weight (ค่าน้ำหนัก)</strong></td>
                  <td>\(w_i\)</td>
                  <td>กำหนดระดับความสำคัญ/อิทธิพลของแต่ละฟีเจอร์ที่เรียนรู้ได้</td>
                </tr>
                <tr>
                  <td><strong>3. Soma / Cell Body (ตัวเซลล์)</strong></td>
                  <td><strong>Net Summation</strong></td>
                  <td>\(\Sigma\)</td>
                  <td>รวมผลคูณถ่วงน้ำหนักของทุกอินพุตบวกกับค่า Bias</td>
                </tr>
                <tr>
                  <td><strong>4. Firing Threshold (ขีดเริ่มเปลี่ยน)</strong></td>
                  <td><strong>Activation Function</strong></td>
                  <td>\(f(\cdot)\)</td>
                  <td>ตัดสินว่าผลรวมสัญญาณแรงพอจะกระตุ้นส่งเอาต์พุตออกไปหรือไม่</td>
                </tr>
                <tr>
                  <td><strong>5. Axon (แอกซอน)</strong></td>
                  <td><strong>Output Signal</strong></td>
                  <td>\(y\)</td>
                  <td>ส่งค่าผลลัพธ์สุดท้ายออกไปยังเซลล์ชั้นถัดไปหรือเป็นคำตอบ</td>
                </tr>
                <tr>
                  <td><strong>6. Inter-neural connections (<code>+/-</code>)</strong></td>
                  <td><strong>Bias (ค่าไบแอส)</strong></td>
                  <td>\(b\)</td>
                  <td>เลื่อนจุดตัดขอบเขตการตัดสินใจ (Offset decision boundary ซ้าย/ขวา โดยไม่ต้องผ่านจุดกำเนิด)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="formula-box">
            <strong>สมการพื้นฐานของ Perceptron:</strong>
            \[ z = \sum_{i=1}^{n} w_i x_i + b = \mathbf{w}^T \mathbf{x} + b \quad (\text{โดยกำหนด } x_0 = 1, w_0 = b), \qquad y = f(z) \]
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ:</strong>
            <ul>
              <li><strong>Single-Layer Perceptron (0 Hidden Layers)</strong> แบ่งคลาสได้โดยใช้ <strong>เส้นตรงเพียง 1 เส้นเท่านั้น</strong> (<em>Must divide class โดยใช้ได้แค่ 1 เส้นตรง</em>) จึงแก้ตรรกะ <code>AND</code> และ <code>OR</code> ได้ แต่ <strong>ล้มเหลวกับ <code>XOR</code></strong> รวมถึงข้อมูลรูปวงกลมซ้อนกัน (Concentric circles) หรือรูปตัวยู (U-shape)</li>
              <li><strong>วิธีแก้:</strong> ใช้ <strong>Multi-Layer Perceptron (MLP)</strong> ที่มี <strong>\(\ge 1\) Hidden Layer + Non-Linear Activation Function</strong> ฝึกด้วย <strong>Backpropagation</strong></li>
              <li><strong>Universal Approximation Theorem:</strong> ทางทฤษฎี MLP ที่มีเพียง <strong>1 Hidden Layer</strong> (ที่มีจำนวนนิวรอนมากพอ) สามารถประมาณฟังก์ชันต่อเนื่องใดๆ ได้แม่นยำตามต้องการ (\(\varepsilon\)) แต่ในทางปฏิบัติการใช้โครงข่ายลึกหลายชั้น (Deep) ประหยัดจำนวนพารามิเตอร์มากกว่ามหาศาล</li>
            </ul>
          </div>
        `
      },
      {
        id: "m5-s2",
        title: "2. สถาปัตยกรรม MLP, DNN, CNN และ RNN/LSTM/GRU พร้อมตัวอย่างจากสไลด์",
        badge: "Concept",
        html: String.raw`
          <p>ความแตกต่างหัวใจสำคัญระหว่าง <strong>Traditional ML</strong> กับ <strong>Deep Learning (DL)</strong> คือ Traditional ML ต้องอาศัยคนสกัดฟีเจอร์เอง (<em>Manual Feature Extraction</em> → เหมาะกับข้อมูลตารางขนาดเล็ก ตีความง่าย เทรนไว) ขณะที่ DL เรียนรู้แบบ <strong>End-to-End Automatic Feature Extraction + Classification</strong> จากข้อมูลดิบขนาดใหญ่ (เช่น ImageNet 14 ล้านภาพ ใช้ GPU หนัก และมีลักษณะเป็น Black-box) โดยสร้างฟีเจอร์เชิงลำดับขั้น (Hierarchical Features): <code>Pixels → Edges (เส้นขอบ) → Combinations of edges → Facial parts (ตา จมูก ปาก) → Whole face identity</code></p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>สถาปัตยกรรม</th>
                  <th>จำนวนชั้น / โครงสร้างเด่น</th>
                  <th>ประเภทข้อมูล &amp; งานที่เหมาะสม</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Perceptron (1957)</strong></td>
                  <td><code>0</code> Hidden Layer (เชิงเส้นล้วน)</td>
                  <td>ข้อมูลที่แยกด้วยเส้นตรง 1 เส้นได้ (Linearly separable)</td>
                </tr>
                <tr>
                  <td><strong>MLP (~1986) &amp; RBF</strong></td>
                  <td><code>1</code> Hidden Layer (Feed-Forward)</td>
                  <td>ข้อมูลตารางทั่วไป ขอบเขตไม่เชิงเส้นระดับพื้นฐาน</td>
                </tr>
                <tr>
                  <td><strong>DNN / DFF</strong></td>
                  <td><code>&ge; 2</code> Hidden Layers (Dense / Fully Connected)</td>
                  <td>เรียนรู้ Representation อัตโนมัติทั้ง Classification &amp; Regression</td>
                </tr>
                <tr>
                  <td><strong>CNN (\(\subset\) DNN, LeNet 1989)</strong></td>
                  <td><code>[Conv2d + ReLU → MaxPool] × k → FC → Output</code></td>
                  <td>ภาพ / Grid 2D (OCR, แยกหมาแมว, ตรวจลายเซ็น)</td>
                </tr>
                <tr>
                  <td><strong>RNN / LSTM / GRU</strong></td>
                  <td>มีวงจรป้อนกลับ (Feedback Loop = Short-term memory) เทรนด้วย BPTT</td>
                  <td>ข้อมูลลำดับ / อนุกรมเวลา / ข้อความ (Sequential &amp; Time-series)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ (MLP &amp; DNN 3 เคสที่ต้องจำ!):</strong>
            <ol>
              <li><strong>ดอกไม้ Iris MLP (<code>4 → 5 → 3</code>):</strong> ข้อมูล 150 แถว มี 4 ฟีเจอร์ (<code>Sepal L/W, Petal L/W</code>) → ต้องทำ <strong>Normalization</strong> → ชั้น Input 4 โหนด → Hidden 5 โหนด (\(\mathbf{y}_1 = f(\mathbf{W}_1 \mathbf{x} + \mathbf{b}_1)\)) → Output 3 โหนด (Setosa, Versicolor, Virginica) ผ่าน <strong>Softmax</strong> ได้ความน่าจะเป็น เช่น <code>[0.7, 0.2, 0.1]</code> (รวมเท่ากับ <code>1.0</code> ตอบคลาสแรกที่มีค่าสูงสุด <code>0.7</code>)</li>
              <li><strong>การแปลงภาพเข้า Dense DNN (Flattening):</strong> ภาพขนาด <code>25 × 25</code> พิกเซล เมื่อนำเข้า Fully Connected DNN ต้องคลี่ (Flatten) เป็นเวกเตอร์อินพุตขนาด <code>1 × 625</code> โหนด (\(25 \times 25 = 625\)) ซึ่งทำให้พารามิเตอร์บวมและเสียโครงสร้างเชิงพื้นที่</li>
              <li><strong>ทำนายราคาบ้าน (House Price Regression DNN):</strong> มี <strong>14 ฟีเจอร์ตาราง</strong> บางตัวหลักล้าน (<code>1M–20M</code>) บางตัวหลักหน่วย → <strong>บังคับทำ Normalization สู่ช่วง <code>[0, 1]</code></strong> ก่อนเข้า BPNN (2 Hidden Layers) → เอาต์พุต 1 โหนดต่อเนื่องทำนาย <code>Price/m²</code> (ทำนองเดียวกับตัวอย่าง อ.ชาคริดา เรื่อง <code>Age [1–130]</code> เทียบ <code>Income [10,000–500,000]</code> ที่ถ้าไม่ Normalize ค่าเงินเดือนที่ต่างกันแค่ 2,000 บาทจะกลบอายุที่ต่างกันถึง 30 ปี!)</li>
            </ol>
          </div>

          <div class="callout tip">
            <strong>💡 เทคนิคจำไว — ทำไม CNN และ RNN ถึงเก่งเฉพาะทาง?</strong>
            <ul>
              <li><strong>CNN เหนือกว่า Fully Connected DNN บนภาพเพราะ 2 กลไก:</strong> (1) <strong>Local Receptive Fields (Sparse Connectivity)</strong> เชื่อมเฉพาะพื้นที่ย่อยเล็กๆ ไม่โยงทุกพิกเซลมั่ว และ (2) <strong>Weight Sharing</strong> ใช้ชุดฟิลเตอร์ (Kernel) น้ำหนักเดิมเลื่อนสแกนทั่วภาพ + <strong>MaxPooling</strong> ย่อขนาด → ลดจำนวนพารามิเตอร์มหาศาลและเกิด <strong>Translational Invariance</strong> (วัตถุขยับไปมุมไหนของภาพก็ตรวจเจอ!)</li>
              <li><strong>RNN กับภาษาไทย (ตัวอย่างในห้องเรียน):</strong> เมื่อเห็นคำกริยา <code>"กิน"</code> ความจำระยะสั้นจะคาดเดาคำนามถัดไปเป็น <code>"ข้าว"</code> หรือ <code>"กาแฟ"</code> แต่ถ้าเปลี่ยนตัวหน้าเป็น <code>"เก็บ"</code> คำถัดไปจะเปลี่ยนทันที ส่วนประโยคยาวๆ ต้องอัปเกรดเป็น <strong>LSTM</strong> หรือ <strong>GRU</strong> ที่มีประตูกั้น (Gates) จำบริบทระยะยาวและลดปัญหา Vanishing Gradient</li>
            </ul>
          </div>
        `
      },
      {
        id: "m5-s3",
        title: "3. สถาปัตยกรรมยุคใหม่: Autoencoder/VAE, GANs, Transformer, Diffusion, GNN & Geometric DL",
        badge: "Concept",
        html: String.raw`
          <p>นอกจาก CNN และ RNN แล้ว สไลด์ Lecture 11 และ Serokell Guide ยังรวบรวมสถาปัตยกรรม Deep Learning สมัยใหม่ที่เป็นรากฐานของ Generative AI และงานวิทยาศาสตร์เชิงโครงสร้างไว้ครบถ้วน ดังนี้:</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>สถาปัตยกรรม</th>
                  <th>กลไกการทำงานหลัก (Core Mechanism)</th>
                  <th>ตัวอย่างโมเดล &amp; การประยุกต์ใช้</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Autoencoder (AE / Denoising AE / VAE)</strong></td>
                  <td>ทรงนาฬิกาทราย: <code>Input → Encoder → Bottleneck (Latent Code) → Decoder → Reconstructed Output</code> เรียนรู้การบีบอัดสาระสำคัญโดยไม่ต้องมีป้ายกำกับ</td>
                  <td>ลดมิติข้อมูล, ลบสัญญาณรบกวนภาพ (Denoising), และ <strong>VAE (Variational AE)</strong> ใช้สร้างข้อมูลใหม่ในกลุ่ม GenAI</td>
                </tr>
                <tr>
                  <td><strong>GANs (Generative Adversarial Networks)</strong></td>
                  <td>โครงข่าย 2 ตัวแข่งกัน (Zero-sum game): <strong>Generator (G)</strong> สร้างภาพปลอมเพื่อหลอก ส่วน <strong>Discriminator / Adversary (D/A)</strong> คอยจับผิดแยกภาพจริงกับภาพปลอม</td>
                  <td>สังเคราะห์ภาพใบหน้าคนเสมือนจริง (Photorealistic synthesis), งานศิลปะ, และเทคโนโลยี <strong>Deepfakes</strong></td>
                </tr>
                <tr>
                  <td><strong>Transformer (Vaswani et al., 2017)</strong></td>
                  <td>ใช้ <strong>Self-Attention Mechanism + Positional Encoding</strong> <em>ตัดวงจร Recurrence และ Convolution ทิ้งทั้งหมด</em> จึงประมวลผลแบบ<strong>ขนาน (Highly Parallel)</strong> ได้เต็มรูปแบบและจับความสัมพันธ์ระยะไกล (<strong>Long-range dependencies</strong>) ได้ยอดเยี่ยม</td>
                  <td>• <strong>Encoder-Decoder:</strong> T5 (แปลภาษา/สรุปความ)<br>• <strong>Encoder-only:</strong> BERT (เข้าใจบริบทสองทิศทาง)<br>• <strong>Decoder-only:</strong> GPT (สร้างข้อความทีละ Token)<br>• <strong>Vision:</strong> ViT (แบ่งภาพเป็น Patches)</td>
                </tr>
                <tr>
                  <td><strong>Diffusion Models</strong></td>
                  <td><strong>Forward process</strong> ค่อยๆ เติม Gaussian Noise จนภาพกลายเป็นสัญญาณรบกวนล้วน แล้วฝึกโครงข่ายทำ <strong>Reverse process</strong> ค่อยๆ ลบ Noise ออกทีละขั้น (~100 steps) จนได้ภาพคมชัด</td>
                  <td>Stable Diffusion, Google Imagen, OpenAI DALL-E</td>
                </tr>
                <tr>
                  <td><strong>GNN (Graph Neural Network)</strong></td>
                  <td>เรียนรู้ความสัมพันธ์ระหว่าง <strong>Nodes + Edges + Graph</strong> (มี <em>Relational Inductive Bias</em>)</td>
                  <td>โครงสร้างโมเลกุลเคมี, การคิดค้นยา (Pharmacy), โครงข่ายสังคม</td>
                </tr>
                <tr>
                  <td><strong>Geometric Deep Learning</strong></td>
                  <td>ขยาย DL สู่ปริภูมิ <strong>Non-Euclidean</strong> เช่น พื้นผิวโค้ง (Manifolds) และโครงข่ายสามเหลี่ยม 3 มิติ (3D Meshes)</td>
                  <td>การพับตัวของโครงสร้างโปรตีน (Protein structures), กราฟิก 3 มิติ</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 จุดเน้นออกสอบ / ที่อาจารย์ย้ำ:</strong>
            ข้อสอบชอบถามจับคู่สถาปัตยกรรมกับจุดเด่น: ถ้าถามว่าโมเดลใด <strong>"ไม่ใช้ RNN/CNN แต่ประมวลผลขนานได้และเก็บความสัมพันธ์ระยะไกลด้วย Attention"</strong> ให้ตอบ <strong>Transformer</strong> (จำ 4 สายพันธุ์ย่อย <code>T5 / BERT / GPT / ViT</code> ให้แม่น!) แต่ถ้าถามโมเดลที่มี <strong>Generator แข่งกับ Discriminator</strong> ให้ตอบ <strong>GANs</strong> และถ้าถาม <strong>เติม Noise แล้วย้อนกระบวนการลบ Noise</strong> ให้ตอบ <strong>Diffusion Models</strong>
          </div>
        `
      },
      {
        id: "m5-s4",
        title: "4. ครบทั้ง 9 Activation Functions และสูตรเลือกใช้ที่ Hidden vs. Output Layer",
        badge: "Formula",
        html: String.raw`
          <p><strong>ทำไมต้องมี Non-Linear Activation Function?</strong> หากทุกชั้นในโครงข่ายใช้ฟังก์ชันเชิงเส้น \(\phi(z) = z\) ต่อให้ซ้อนกันเป็นร้อยชั้น สมการจะยุบรวมกันทางพีชคณิตเป็นเมทริกซ์เดียวทันที:</p>
          <div class="formula-box">
            \[ Y = W_1 (W_2 (\dots (W_n x))) + b = W_{\text{eff}} x + b \]
            ผลลัพธ์ยังคงเป็นเพียง <strong>เส้นตรง/ระนาบเชิงเส้นเดียว</strong> ไม่สามารถเรียนรู้ขอบเขตที่ซับซ้อนได้เลย!
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Activation Function</th>
                  <th>สมการคณิตศาสตร์</th>
                  <th>ช่วงค่า (Range)</th>
                  <th>จุดสังเกต &amp; การใช้งานหลัก</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Unit Step</strong></td>
                  <td>\(0 \ (z&lt;0),\ 0.5 \ (z=0),\ 1 \ (z&gt;0)\)</td>
                  <td>\(\{0, 0.5, 1\}\)</td>
                  <td>ใช้ใน Perceptron ดั้งเดิม หาอนุพันธ์ทำ Backprop ไม่ได้</td>
                </tr>
                <tr>
                  <td><strong>2. Sign (Signum)</strong></td>
                  <td>\(-1 \ (z&lt;0),\ 0 \ (z=0),\ +1 \ (z&gt;0)\)</td>
                  <td>\(\{-1, 0, +1\}\)</td>
                  <td>Bipolar Perceptron</td>
                </tr>
                <tr>
                  <td><strong>3. Linear (Identity)</strong></td>
                  <td>\(\phi(z) = z\)</td>
                  <td>\((-\infty, \infty)\)</td>
                  <td>Adaline และใช้ใน <strong>Output Layer ของงาน Regression</strong></td>
                </tr>
                <tr>
                  <td><strong>4. Piece-wise Linear</strong></td>
                  <td>ทางลาดเชิงเส้นจำกัดช่วง</td>
                  <td>\([0, 1]\)</td>
                  <td>ลูกผสมระหว่าง Linear กับ Step (พบใน SVM บางรูปแบบ)</td>
                </tr>
                <tr>
                  <td><strong>5. Logistic (Sigmoid)</strong></td>
                  <td>\(\sigma(z) = \dfrac{1}{1 + e^{-z}}\)</td>
                  <td>\((0, 1)\)</td>
                  <td>ที่ \(z=0\) ได้ \(\sigma(0)=0.5\); ใช้ใน <strong>Output Layer ของ Binary Classification</strong></td>
                </tr>
                <tr>
                  <td><strong>6. Hyperbolic Tangent (<code>tanh</code>)</strong></td>
                  <td>\(\tanh(z) = \dfrac{e^z - e^{-z}}{e^z + e^{-z}}\)</td>
                  <td>\((-1, 1)\)</td>
                  <td><strong>Zero-centered</strong> (\(\tanh(0)=0\)) ช่วยให้ Gradient อัปเดตสมดุลใน Hidden Layer</td>
                </tr>
                <tr>
                  <td><strong>7. ReLU (Rectified Linear Unit)</strong></td>
                  <td>\(\text{ReLU}(z) = \max(0, z)\)</td>
                  <td>\([0, \infty)\)</td>
                  <td><strong>ค่ามาตรฐานยอดนิยมของ Hidden Layers</strong> คำนวณไว ลดปัญหา Vanishing Gradient</td>
                </tr>
                <tr>
                  <td><strong>8. Softplus</strong></td>
                  <td>\(\phi(z) = \ln(1 + e^z)\)</td>
                  <td>\((0, \infty)\)</td>
                  <td>เส้นโค้งเรียบหาอนุพันธ์ได้ทุกจุดที่ประมาณค่า ReLU (Smooth ReLU)</td>
                </tr>
                <tr>
                  <td><strong>9. Softmax</strong></td>
                  <td>\(\sigma(\mathbf{z})_i = \dfrac{e^{z_i}}{\sum_{j=1}^{C} e^{z_j}}\)</td>
                  <td>\((0, 1)\) และ \(\sum_{i=1}^{C} p_i = 1\)</td>
                  <td>แปลงคะแนนดิบ (Logits) เป็นความน่าจะเป็นรวมเท่ากับ <code>1.0</code> สำหรับ <strong>Multi-class Output Layer</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout tip">
            <strong>💡 เทคนิคจำไว — สูตรจับคู่ Output Layer + Loss Function ออกสอบชัวร์:</strong>
            <ul>
              <li><strong>Regression (ทำนายค่าต่อเนื่อง เช่น ราคาบ้าน/น้ำหนัก):</strong> Output = <code>Linear</code> + Loss = <code>MSE</code></li>
              <li><strong>Binary Classification (2 คลาส เช่น Spam/Ham):</strong> Output = <code>Sigmoid</code> + Loss = <code>Binary Cross-Entropy</code></li>
              <li><strong>Multi-class Classification (&gt;2 คลาส เช่น Iris 3 สายพันธุ์):</strong> Output = <code>Softmax</code> + Loss = <code>Categorical Cross-Entropy</code></li>
            </ul>
          </div>
        `
      },
      {
        id: "m5-s5",
        title: "5. การฝึกโครงข่าย (BPNN), โจทย์คำนวณ SSE = 348, Epoch/Batch/Iteration และ Gradient Descent",
        badge: "Worked Example",
        html: String.raw`
          <p>วงจรการเรียนรู้ของ <strong>Backpropagation Neural Network (BPNN)</strong> ประกอบด้วย 3 ขั้นตอนวนซ้ำ: <strong>(1) Forward Pass</strong> คำนวณอินพุตไปข้างหน้าจนได้ \(\hat{y}\) → <strong>(2) Error Calculation</strong> วัดความคลาดเคลื่อนเทียบค่าจริง \(y\) → <strong>(3) Backward Pass</strong> ส่งค่าอนุพันธ์ย้อนกลับไปปรับน้ำหนัก \(w, b\) เพื่อลดความเสี่ยงเชิงประจักษ์ (<strong>Empirical Risk</strong> \(\frac{1}{N}\sum L(h(x_i), y_i)\) ซึ่งใช้ประมาณค่า <strong>True/Expected Risk</strong> \(E[L(\hat{f}(X), Y)]\) บนประชากรจริง)</p>

          <div class="formula-box">
            <strong>ฟังก์ชันความสูญเสียหลัก (Loss Functions):</strong>
            \[ \mathcal{L}_{\text{MSE}} = \frac{1}{N} \sum_{i=1}^{N} (y_i - \hat{y}_i)^2 \qquad \text{(งาน Regression)} \]
            \[ \mathcal{L}_{\text{CCE}} = -\frac{1}{N} \sum_{i=1}^{N} \sum_{c=1}^{C} y_{i,c} \log(\hat{y}_{i,c}) \qquad \text{(งาน Multi-class Classification)} \]
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์จากสไลด์ &amp; กล้องสด AMCap (คำนวณ SSE น้ำหนักตัว 4 คน):</strong>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>คนที่</th>
                    <th>น้ำหนักจริง \(y_i\) (kg)</th>
                    <th>โมเดลทาย \(\hat{y}_i\) (kg)</th>
                    <th>Error \(e_i = y_i - \hat{y}_i\)</th>
                    <th>Squared Error \(e_i^2\)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>64</td><td>67</td><td>\(64 - 67 = -3\)</td><td><strong>9</strong></td></tr>
                  <tr><td>2</td><td>77</td><td>60</td><td>\(77 - 60 = 17\)</td><td><strong>289</strong></td></tr>
                  <tr><td>3</td><td>67</td><td>60</td><td>\(67 - 60 = 7\)</td><td><strong>49</strong></td></tr>
                  <tr><td>4</td><td>71</td><td>70</td><td>\(71 - 70 = 1\)</td><td><strong>1</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>ดังนั้น <strong>Sum of Squared Error (\(\text{SSE}\))</strong> \(= 9 + 289 + 49 + 1 = \mathbf{348}\) และค่าเฉลี่ย <strong>\(\text{MSE}\)</strong> \(= \dfrac{348}{4} = \mathbf{87}\)</p>
          </div>

          <div class="callout example">
            <strong>🧮 สูตรคำนวณ Epoch, Batch Size และ Iteration (Serokell Slide):</strong>
            <ul>
              <li><strong>Batch Size (\(B\)):</strong> จำนวนตัวอย่างที่ป้อนเข้าไปคำนวณ Gradient ต่อการปรับน้ำหนัก 1 ครั้ง</li>
              <li><strong>1 Iteration:</strong> การทำ Forward + Backward Pass บนข้อมูล <strong>1 Batch</strong> (อัปเดตน้ำหนัก 1 ครั้ง)</li>
              <li><strong>1 Epoch:</strong> การนำข้อมูลฝึกทั้งหมด <strong>\(N\) ตัวอย่าง</strong> ผ่านโมเดลครบ <strong>1 รอบเต็ม</strong></li>
            </ul>
            \[ \text{Iterations per Epoch} = \frac{N}{B} \quad \Longrightarrow \quad \text{ตัวอย่าง: } N = 55{,}000,\ B = 100 \implies \frac{55{,}000}{100} = \mathbf{550\text{ iterations / epoch}} \]
            <p><strong>4 ระยะของการเทรนข้าม Epochs:</strong> (1) <em>Start (Random weights)</em> Error สูงลิ่ว ยังแบ่งคลาสไม่ได้ → (2) <em>Few epochs</em> Error ดิ่งลงเร็ว เริ่มเห็นแนวแบ่ง → (3) <em>Many epochs</em> Error ค่อยๆ ลดลงช้าๆ แบ่งคลาสชัดเจน → (4) <em>Convergence</em> น้ำหนักนิ่ง เส้นแบ่งไม่เชิงเส้นคมชัด</p>
          </div>

          <div class="formula-box">
            <strong>กฎการปรับน้ำหนัก Gradient Descent:</strong>
            \[ \theta_i \leftarrow \theta_i - \alpha \frac{\partial}{\partial \theta_i} \mathcal{R}(\theta_i) \]
            <p>โดย \(\alpha\) คือ <strong>Learning Rate</strong> พื้นผิว Loss 3 มิติของ Deep Network เป็นแบบ <strong>Non-convex</strong> เต็มไปด้วยหลุมย่อย (<strong>Local Minima</strong>) และจุดอานม้า (<strong>Saddle Points</strong> ที่ความชันเป็น 0 ทำให้หยุดเรียนรู้ชะงัก) การใช้ <strong>Mini-batch SGD</strong> นอกจากจะเทรนเร็วขึ้นแล้ว ความแกว่งเล็กน้อยของ Gradient ยังช่วยกระโดดหนี Local Minima ได้ดี โดยมี Optimizer ยอดนิยมคือ <strong>SGD</strong>, <strong>RMSProp</strong> และ <strong>Adam</strong> (ปรับ Learning Rate รายพารามิเตอร์พร้อมโมเมนตัม)</p>
          </div>
        `
      },
      {
        id: "m5-s6",
        title: "6. บทเรียนจาก TensorFlow Playground, กฎอ่านกราฟ Loss 4 แบบ และข้อจำกัดของ NN",
        badge: "Exam Trap",
        html: String.raw`
          <p>ในการสาธิตสดบน <code>playground.tensorflow.org</code> ของ อ.ชาคริดา มีสัญลักษณ์และผลทดลองที่ออกสอบวิเคราะห์ได้โดยตรง:</p>
          <ul>
            <li><strong>รหัสสีและเส้นเชื่อม:</strong> สีส้ม = <code>-1</code>, สีขาว = <code>0</code>, สีฟ้า = <code>+1</code> | ความหนาของเส้นเชื่อม = ขนาดน้ำหนัก \(|w|\) | สีเส้นเชื่อม = เครื่องหมายของน้ำหนัก (ฟ้า \(w &gt; 0\), ส้ม \(w &lt; 0\))</li>
            <li><strong>ความยากของชุดข้อมูล 4 แบบ:</strong>
              <ul>
                <li><strong>Gaussian:</strong> แยกเชิงเส้นได้ง่าย ชั้นซ่อนเดียว (4 โหนด, LR=0.1) ลู่เข้าไวมาก — <em>ข้อมูลเชิงเส้นไม่จำเป็นต้องใช้ Deep Learning!</em></li>
                <li><strong>Circle (วงกลมซ้อน):</strong> ต้องมีอย่างน้อย <strong>\(\ge 3\) Hidden Neurons</strong> เพื่อล้อมเป็นรูปหลายเหลี่ยม หรือส่งฟีเจอร์กำลังสอง \(X_1^2, X_2^2\) เข้าไปช่วย</li>
                <li><strong>XOR:</strong> Perceptron ชั้นเดียวพังสนิท ต้องมี \(\ge 1\) Hidden Layer หรือใส่ฟีเจอร์ผลคูณ \(X_1 X_2\)</li>
                <li><strong>Spiral (ก้นหอย):</strong> ซับซ้อนสูงสุด ต้องใช้ทั้งโครงข่ายหลายชั้น โหนดจำนวนมาก ฟีเจอร์วิศวกรรม (\(\sin X_1, \sin X_2, X_1^2, X_2^2\)) และ Regularization ช่วยคุม</li>
              </ul>
            </li>
            <li><strong>Learning Rate (\(\alpha\)):</strong> เล็กเกินไป = ลู่เข้าช้ามาก; ใหญ่เกินไป = กราฟ Loss แกว่งกระโดดหรือระเบิด (Oscillation / Divergence)</li>
            <li><strong>L1 vs. L2 Regularization:</strong>
              <ul>
                <li><strong>L1 (Lasso):</strong> บีบน้ำหนักฟีเจอร์ที่ไร้ประโยชน์ให้กลายเป็น <strong><code>0</code> พอดี</strong> (เกิด Sparsity = คัดเลือกฟีเจอร์อัตโนมัติ)</li>
                <li><strong>L2 (Ridge / Weight Decay):</strong> บีบค่าน้ำหนักทุกตัวให้เล็กลงเข้าใกล้ 0 อย่างนุ่มนวล ได้เส้นแบ่งคลาสที่เรียบเนียน ไม่หยักตาม Noise</li>
              </ul>
            </li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>รูปแบบกราฟ Training Loss เทียบ Validation Loss</th>
                  <th>การวินิจฉัย (Diagnosis)</th>
                  <th>คำอธิบาย / แนวทางแก้ไข</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. <code>val_loss &gt; train_loss</code> เล็กน้อย และลู่เข้าค่าต่ำทั้งคู่</strong></td>
                  <td><strong>Good Fit (สมดุลดีเยี่ยม)</strong></td>
                  <td>โมเดลเรียนรู้รูปแบบจริงและวางนัยทั่วไป (Generalize) สู่ข้อมูลใหม่ได้ดี</td>
                </tr>
                <tr>
                  <td><strong>2. <code>val_loss &gt;&gt; train_loss</code> (ช่องว่างถ่างกว้างขึ้นเรื่อยๆ)</strong></td>
                  <td><strong>Overfitting (จำข้อสอบ/จำ Noise)</strong></td>
                  <td>โมเดลซับซ้อนเกินไป แก้ด้วยเพิ่มข้อมูล, ใช้ L1/L2, Dropout หรือทำ Early Stopping</td>
                </tr>
                <tr>
                  <td><strong>3. <code>val_loss &approx; train_loss</code> แต่ค้างอยู่สูงทั้งคู่</strong></td>
                  <td><strong>Underfitting (เรียนไม่รู้เรื่อง)</strong></td>
                  <td>โมเดลง่ายเกินไป แก้ด้วยเพิ่มชั้น/นิวรอน, เปลี่ยนเป็น Non-linear Activation, เทรนให้นานขึ้น</td>
                </tr>
                <tr>
                  <td><strong>4. <code>val_loss &lt; train_loss</code> (Val ต่ำกว่า Train!)</strong></td>
                  <td><strong>Data Split Bug หรือ ผลจาก Dropout/Augmentation</strong></td>
                  <td>เกิดได้ 2 กรณี: ชุด Val ง่ายผิดปกติ/รั่วไหล หรือเกิดเพราะตอน Train เปิด <strong>Dropout / Regularization / Data Augmentation</strong> ไว้ แต่ตอนวัด Val ปิดออกจึงวัดได้คะแนนดีกว่า</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 4 ข้อจำกัดสำคัญของ Neural Networks ที่อาจารย์สรุปปิดท้าย:</strong>
            <ol>
              <li><strong>No Causal Relations:</strong> จับได้แค่สหสัมพันธ์ทางสถิติ (Correlation) ไม่เข้าใจเหตุและผลที่แท้จริง</li>
              <li><strong>Very Data Hungry:</strong> ต้องใช้ข้อมูลมหาศาลและอ่อนไหวต่อคุณภาพข้อมูล (<em>"Garbage in, garbage out"</em> เช่น ป้ายกำกับผิด หรือค่าสูญหายที่ปลอมตัวเป็นรหัส <code>999</code>)</li>
              <li><strong>Expensive to Train:</strong> สิ้นเปลืองพลังงาน เวลา และ GPU ราคาแพง</li>
              <li><strong>Narrow &amp; Non-extensible:</strong> เก่งเฉพาะงานแคบๆ หากต้องการเพิ่มคลาสเอาต์พุตใหม่เพียง 1 คลาส ต้องปรับโครงสร้างและเทรน/Fine-tune ใหม่ (แม้ยุค Foundation Models จะช่วยบรรเทาลงบ้าง)</li>
            </ol>
          </div>
        `
      }
    ]
  },

  // ============================================================================
  // MODULE 6: AI Trends, Generative AI & AI Ethics (Aj. Chakarida — Lec 12)
  // ============================================================================
  {
    id: "m6",
    order: 6,
    code: "LEC 12",
    instructor: "chakarida",
    instructorName: "ผศ.ดร.ชาคริดา นุกูลกิจ",
    examWeight: "พาร์ท อ.ชาคริดา (รวม 50 ข้อ)",
    title: "AI Trends, Generative AI & AI Ethics",
    subtitle: "LLM vs GenAI vs Agentic AI, Prompting, AI Governance, 8 Biases, AI Incidents & Responsible AI (ART)",
    icon: "⚖️",
    summaryPoints: [
      String.raw`แยกให้ออก 4 คำ: LLM (ทำนายข้อความเชิงสถิติ) vs. Generative AI (สร้างเนื้อหาหลายสื่อ Text/Image/Video/Audio/Code) vs. AI Agents (ใช้ Tools/APIs ทำงานตามเป้าหมาย) vs. Agentic AI (วางแผนหลายขั้น ปรับตัว ประสานหลายเอเจนต์ — เทรนด์อันดับ #1 ปี 2026!)`,
      String.raw`กฎเหล็ก Andrew Ng: ทดสอบ Prompt ด้วยสมมติฐาน "เด็กจบใหม่ (Fresh Grad)" (ไม่มีเน็ต ไม่รู้ความลับบริษัท ไม่มีความจำข้ามแชท), 5 ข้อจำกัด LLM (ห้ามนำ LLM ไปทายไฟล์ตาราง CSV แข่งกับ Supervised ML!) และการปล่อย Chatbot 3 ระยะอย่างปลอดภัย`,
      String.raw`Stanford HAI AI Index: โมเดลเล็กลงกว่า 140 เท่าแต่ยังได้ MMLU > 60% จาก PaLM (540B, 2022) สู่ Phi-3-mini (3.8B, 2024) และช่องว่างคะแนน US vs. China แคบลงมาก (1,385 vs. 1,362)`,
      String.raw`"Ethics defines the principles (Direction). Governance operationalizes them (Repeatability)." พร้อมจำ ACM Code ("Public good is the primary consideration"), จริยธรรม AI ไทย 6 ข้อ และ NDA สำหรับปกป้องความลับข้อมูล`,
      String.raw`ฐานข้อมูลเหตุการณ์ AI (Incident 603 ตัดชั่วโมงดูแลผู้ป่วย, 134/51 หุ่นยนต์ห้างตกบันไดเลื่อน/ทับเด็ก, 576 Deepfake, รถไร้คนขับ Uber ปี 2018 ชนคนเดินจูงจักรยาน) โดยภาคส่วนที่เกิดผลกระทบสูงสุดคือ Information & Communication (33.9%)`,
      String.raw`Responsible AI ของ Prof. Virginia Dignum: ระบบ Socio-technical 3 คุณสมบัติ (Adaptability, Interaction, Autonomy), การโจมตี Adversarial (Panda→Gibbon, ป้าย STOP→45 mph), 3 แกนการยอมรับ, Ethics IN/BY/FOR Design, ART, Glass Box และบทสรุป "WE ARE RESPONSIBLE"`
    ],
    sections: [
      {
        id: "m6-s1",
        title: "1. กลไก Generative AI และการจำแนก LLM vs. GenAI vs. AI Agents vs. Agentic AI",
        badge: "Concept",
        html: String.raw`
          <p><strong>Generative AI ทำงานและเรียนรู้อย่างไร?</strong> เบื้องหลังของ Large Language Models (LLMs) คือการใช้ <strong>Supervised Learning (\(A \to B\))</strong> ฝึกทำนายคำหรือโทเคนถัดไป (Next-token prediction) ซ้ำๆ บนคลังข้อความหลายแสนล้านคำ:</p>
          <ul>
            <li><strong>ขั้นตอนตอนใช้งานจริง (Inference — 5 Steps):</strong> <code>1. Input Prompt</code> → <code>2. Tokenization</code> (หั่นข้อความเป็นหน่วยย่อย) → <code>3. Model Processing</code> (คำนวณบริบทผ่าน Transformer Attention) → <code>4. Generation</code> (สุ่ม/เลือกโทเคนถัดไปทีละคำแบบ Autoregressive) → <code>5. Output</code> (แปลงโทเคนกลับเป็นข้อความผลลัพธ์)</li>
            <li><strong>วงจรการฝึกโมเดล (Training Loop — 4 Steps):</strong> <code>Large Dataset</code> → <code>Training (จับรูปแบบทางสถิติ)</code> → <code>Adjusting Weights (ลดความคลาดเคลื่อนของการทายคำถัดไป)</code> → <code>Better Predictions</code></li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ประเภทเทคโนโลยี</th>
                  <th>นิยามสั้นจำแม่น (Core Identity)</th>
                  <th>ขอบเขตความสามารถ &amp; ตัวอย่าง</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. LLM (Large Language Model)</strong></td>
                  <td><strong>Statistical Text Predictor</strong></td>
                  <td>ประมวลผลและทำนายโทเคนภาษาเชิงสถิติ (แปล สรุป ร่างข้อความ ตอบคำถามจากบริบท)</td>
                </tr>
                <tr>
                  <td><strong>2. Generative AI</strong></td>
                  <td><strong>Multimodal Content Generator</strong></td>
                  <td>สร้างเนื้อหาใหม่ครอบคลุมหลากหลายสื่อ: ข้อความ ภาพ วิดีโอ เสียง และโค้ดโปรแกรม</td>
                </tr>
                <tr>
                  <td><strong>3. AI Agents</strong></td>
                  <td><strong>Goal-Driven Tool Executors</strong></td>
                  <td>เชื่อมโยงโมเดลเข้ากับเครื่องมือภายนอก (APIs, ค้นเว็บ, รันโค้ด, กดทำรายการ) เพื่อบรรลุเป้าหมายที่สั่ง</td>
                </tr>
                <tr>
                  <td><strong>4. Agentic AI</strong></td>
                  <td><strong>Autonomous Adaptive Collaborators</strong></td>
                  <td>วางแผนหลายขั้นตอนด้วยตนเอง ให้เหตุผล ปรับแผนเมื่อเจออุปสรรค และประสานงานร่วมกันหลายเอเจนต์ (Multi-agent coordination)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m6-s2",
        title: "2. กฎการใช้งาน GenAI ของ Andrew Ng: Fresh Grad Test, 5 ข้อจำกัด & การปล่อย Chatbot 3 ระยะ",
        badge: "Exam Trap",
        html: String.raw`
          <p>จากสไลด์เสริม <em>Intro to Generative AI by DeepLearning.AI</em> ที่ อ.ชาคริดา นำมาสอนใน Lecture 12 มีหลักคิดเชิงปฏิบัติที่ออกสอบวิเคราะห์สถานการณ์บ่อยมาก:</p>

          <div class="callout tip">
            <strong>💡 กฎทดสอบงานด้วย "เด็กจบใหม่เพิ่งเข้าทำงาน" (Fresh College Graduate Test):</strong>
            ก่อนสั่งงาน LLM ให้ถามตัวเองว่า <em>"เด็กจบใหม่ที่ฉลาดแต่อ่านแค่ตำราทั่วไป จะทำงานนี้จากบรีฟใน Prompt ของเราได้ไหม?"</em> โดยต้องตระหนักเสมอว่า LLM พื้นฐาน:
            <ol>
              <li><strong>ไม่มีอินเทอร์เน็ตสด (No internet access)</strong> หากไม่ต่อเครื่องมือค้นหา</li>
              <li><strong>ไม่รู้ข้อมูลภายในองค์กร (No private company knowledge)</strong> เว้นแต่เราจะแนบบริบทใส่ไปใน Prompt</li>
              <li><strong>ไม่มีความจำข้ามเซสชัน (No memory of prior sessions)</strong> ทุกแชทใหม่เริ่มจากศูนย์</li>
            </ol>
            <p><strong>Web Search vs. LLM:</strong> ถ้าต้องการค้นข้อเท็จจริงอ้างอิงทางการแพทย์หรือแหล่งข้อมูลที่ต้องถูกต้องแม่นยำ 100% ให้ใช้ <strong>Web Search</strong>; ถ้าต้องการสรุปความ ร่างอีเมล แปลภาษาปรับน้ำเสียง หรือสกัดข้อมูลโครงสร้าง (Structured extraction — <em>ต้องระบุรายชื่อหมวดหมู่ที่อนุญาตให้ชัดเจนใน Prompt เพื่อกันโมเดลแต่งป้ายกำกับมั่ว!</em>) ให้ใช้ <strong>LLM</strong></p>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>5 ข้อจำกัดหลักของ LLMs</th>
                  <th>คำอธิบาย &amp; กับดักข้อสอบ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Knowledge Cutoffs</strong></td>
                  <td>ความรู้ถูกแช่แข็งไว้แค่วันสุดท้ายที่เก็บข้อมูลฝึก ไม่รู้เหตุการณ์หลังจากนั้น</td>
                </tr>
                <tr>
                  <td><strong>2. Hallucinations (อาการหลอน)</strong></td>
                  <td>แต่งคำพูดอ้างอิง งานวิจัย หรือคดีความกฎหมายปลอมขึ้นมาอย่างมั่นใจและฟังดูน่าเชื่อถือ</td>
                </tr>
                <tr>
                  <td><strong>3. Context Length Limits</strong></td>
                  <td>มีเพดานจำกัดจำนวนโทเคนรวมของ <code>Input + Output</code> ต่อการประมวลผลหนึ่งครั้ง</td>
                </tr>
                <tr>
                  <td><strong>4. ไม่เหมาะกับข้อมูลตาราง (Structured / Tabular CSV)</strong></td>
                  <td><strong>🔥 กับดักออกสอบ:</strong> งานทำนายตัวเลขหรือจัดหมวดหมู่บนตาราง CSV (เช่น ราคาบ้าน ยอดขาย) ให้ใช้ <strong>Classical Supervised ML</strong> เสมอ ส่วน GenAI เก่งกับข้อมูลไร้โครงสร้าง (<strong>Unstructured data</strong>: ข้อความ ภาพ เสียง วิดีโอ)</td>
                </tr>
                <tr>
                  <td><strong>5. Bias &amp; Toxicity</strong></td>
                  <td>สะท้อนอคติเหมารวมหรือถ้อยคำรุนแรงที่แฝงอยู่ในข้อมูลอินเทอร์เน็ตที่ใช้ฝึก</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 3 ระยะการปล่อยใช้งาน Chatbot อย่างปลอดภัย &amp; 3 หลักเขียน Prompt:</strong>
            <ul>
              <li><strong>3 Chatbot Rollout Stages:</strong> <strong>ระยะที่ 1 Internal-facing</strong> (ให้พนักงานภายในใช้เท่านั้น) → <strong>ระยะที่ 2 Human-in-the-loop</strong> (AI ร่างคำตอบให้มนุษย์ตรวจอนุมัติก่อนส่งลูกค้า) → <strong>ระยะที่ 3 Direct customer-facing</strong> (คุยกับลูกค้าโดยตรงเมื่อพิสูจน์แล้วว่าปลอดภัยรัดกุมเท่านั้น)</li>
              <li><strong>3 Prompting Best Practices:</strong> (1) <em>Be detailed &amp; specific</em> (ระบุบริบทและรูปแบบผลลัพธ์ชัดเจน) → (2) <em>Guide step-by-step reasoning</em> (ชี้แนะลำดับการคิดทีละขั้น) → (3) <em>Iterate</em> (วนซ้ำ <code>Idea → Prompt → Response → Refine</code> ไม่มีใครเขียนครั้งเดียวสมบูรณ์แบบ)</li>
            </ul>
          </div>
        `
      },
      {
        id: "m6-s3",
        title: "3. สถิติโลกจาก Stanford HAI AI Index และ Top 10 AI Trends 2026",
        badge: "Concept",
        html: String.raw`
          <p>รายงาน <strong>Stanford HAI AI Index</strong> ชี้ให้เห็นความก้าวหน้าแบบก้าวกระโดดของ AI ในระดับโลก:</p>
          <ul>
            <li><strong>การเอาชนะเกณฑ์มนุษย์ (Human Baselines):</strong> AI ชนะมนุษย์ในงานจำแนกภาพ <code>ImageNet</code> (2015), อ่านจับใจความ <code>SQuAD 2.0</code> (2019), ภาษาขั้นสูง <code>SuperGLUE</code> (2020) และพุ่งทะยานในปี 2023–2024 บนเกณฑ์วัดสุดหินอย่าง <strong>MMLU, MATH, GPQA Diamond (ความรู้ระดับปริญญาเอก) และ MMMU</strong> รวมถึงก้าวกระโดดด้าน Multimodal เช่น การสร้างวิดีโอ <strong>OpenAI Sora (2024)</strong> และการอ่านริมฝีปาก <strong>BBC Lip Reading Sentences 2</strong></li>
            <li><strong>การแข่งขันภูมิรัฐศาสตร์ US vs. China:</strong> ช่องว่างคุณภาพโมเดลแคบลงจนเกือบเท่ากัน (บนตาราง LMSYS Chatbot Arena สหรัฐฯ ได้ <code>1,385</code> คะแนน เทียบกับจีน <code>1,362</code> คะแนน)</li>
            <li><strong>โมเดลเล็กลงกว่า 140 เท่า (Model Shrinkage):</strong> ในการทำคะแนน <code>MMLU &gt; 60%</code> ปี 2022 ต้องใช้ <strong>PaLM ขนาด 540B พารามิเตอร์</strong> แต่ในปี 2024 ใช้เพียง <strong>Phi-3-mini ขนาด 3.8B พารามิเตอร์</strong> (เล็กลงกว่า <strong>142 เท่า!</strong> ช่วยให้รันบนอุปกรณ์ปลายทางได้ประหยัดและเร็วขึ้นมาก)</li>
          </ul>

          <div class="callout exam">
            <strong>🔥 Top 10 AI Trends 2026 (อาจารย์วงเน้นอันดับ #1!):</strong>
            <ol>
              <li><strong>#1 Agentic AI (เทรนด์อันดับหนึ่งที่อาจารย์เน้นย้ำ!)</strong></li>
              <li>Human-AI orchestration skills (ทักษะการกำกับและทำงานร่วมกับฝูง AI)</li>
              <li>AI-driven workplace transformation (การเปลี่ยนผ่านรูปแบบการทำงานในองค์กร)</li>
              <li>Physical AI (AI ที่มีร่างกาย เช่น หุ่นยนต์และยานยนต์อัตโนมัติ)</li>
              <li>Toward general-purpose intelligence (มุ่งสู่ปัญญาประดิษฐ์อเนกประสงค์)</li>
              <li>Multimodal AI (เข้าใจและสร้างข้อมูลผสานหลายสื่อไร้รอยต่อ)</li>
              <li>Sovereign AI (อธิปไตยทาง AI ของแต่ละประเทศ/ภาษาท้องถิ่น)</li>
              <li>Synthetic content / media (สื่อและข้อมูลสังเคราะห์)</li>
              <li>Invisible AI (AI ที่ฝังตัวแนบเนียนอยู่ในชีวิตประจำวันโดยผู้ใช้ไม่รู้ตัว)</li>
              <li>AI in healthcare (การแพทย์และสาธารณสุขแม่นยำ)</li>
            </ol>
          </div>
        `
      },
      {
        id: "m6-s4",
        title: "4. NDA, AI Ethics vs. AI Governance และกรอบจริยธรรมโลก (UN, ACM) & ประเทศไทย 6 ข้อ",
        badge: "Concept",
        html: String.raw`
          <p>สำหรับนักวิทยาศาสตร์ข้อมูล จริยธรรมด่านแรกในการทำงานจริงคือ <strong>NDA (Non-Disclosure Agreement)</strong> หรือสัญญาห้ามเปิดเผยข้อมูลความลับขององค์กรและข้อมูลส่วนบุคคลของลูกค้า ควบคู่ไปกับ <strong>หลักจริยธรรม AI พื้นฐาน 5 ประการ:</strong> <em>Fairness (ความเป็นธรรม), Transparency (ความโปร่งใส), Accountability (ความรับผิดชอบตรวจสอบได้), Privacy (ความเป็นส่วนตัว), และ Safety (ความปลอดภัย)</em></p>

          <div class="formula-box">
            <strong>ประโยคทองประจำบท:</strong> <em>"Ethics defines the principles. Governance operationalizes them."</em><br>
            และจำคำเตือนของ Prof. Dignum ว่า <strong>Endorsement \(\ne\) Compliance</strong> (แค่ลงนามรับรองหลักการ ไม่ได้แปลว่าปฏิบัติจริง!)
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มิติเปรียบเทียบ</th>
                  <th>AI Ethics (จริยธรรม AI)</th>
                  <th>AI Governance (ธรรมาภิบาลการกำกับดูแล AI)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>คำถามหลัก</strong></td>
                  <td><em>"What should we do?"</em> (เราควรทำสิ่งที่ถูกต้องอะไร?)</td>
                  <td><em>"How do we make sure it happens?"</em> (ทำอย่างไรให้เกิดขึ้นจริงทุกครั้ง?)</td>
                </tr>
                <tr>
                  <td><strong>จุดโฟกัส</strong></td>
                  <td>หลักการและคุณค่า (Principles &amp; Values)</td>
                  <td>นโยบาย การควบคุม การทดสอบ การอนุมัติ การเฝ้าระวัง และผู้รับผิดชอบชัดเจน</td>
                </tr>
                <tr>
                  <td><strong>ผลลัพธ์ที่ได้ (Outcome)</strong></td>
                  <td><strong>Direction (ทิศทางเข็มทิศ)</strong></td>
                  <td><strong>Repeatability (ความสม่ำเสมอทำซ้ำและตรวจสอบได้จริง)</strong></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>กลไกสากลที่เปลี่ยนหลักการสู่ภาคปฏิบัติมี 3 เสาหลัก: <strong>EU HLEG</strong> (ด้านกฎหมาย/ข้อบังคับ Regulation), <strong>OECD</strong> (ศูนย์เฝ้าระวังนโยบาย Observatory), และ <strong>IEEE</strong> (มาตรฐานทางวิศวกรรม Standards) พร้อม 3 กรอบหลักจริยธรรมสำคัญในสไลด์:</p>
          <ul>
            <li><strong>1. สหประชาชาติ UN (ข้อตกลง 193 ประเทศ, 2024 — 11 หลักการ):</strong> Justice &amp; Fairness, Transparency, Non-Maleficence (ไม่ก่ออันตราย), Responsibility, Privacy, Beneficence (ทำประโยชน์), Freedom &amp; Autonomy, Trust, Environmental Sustainability, Dignity (ศักดิ์ศรีความเป็นมนุษย์), และ Solidarity (ความเป็นปึกแผ่น)</li>
            <li><strong>2. ACM Code of Ethics (จรรยาบรรณวิชาชีพคอมพิวเตอร์):</strong> หัวใจสูงสุดคือ <strong><em>"The public good is the primary consideration"</em> (ประโยชน์สุขของสาธารณะต้องมาก่อนเป็นอันดับแรก)</strong> แบ่งเป็น 4 เสาหลัก โดยในข้อ <strong>2.5</strong> กำหนดชัดว่าระบบ Machine Learning ที่ผลลัพธ์ไม่แน่นอนต้องใช้ <strong>ความระมัดระวังเป็นพิเศษ (Extraordinary care) และประเมินความเสี่ยงต่อเนื่องแม้หลังปล่อยใช้งานจริงแล้ว (Post-deployment monitoring)</strong></li>
            <li><strong>3. แนวทางจริยธรรม AI ของประเทศไทย 6 ประการ (Digital Thailand):</strong>
              <ol>
                <li>ความสามารถในการแข่งขันและการพัฒนาอย่างยั่งยืน (Competitiveness &amp; Sustainable Development)</li>
                <li>ความสอดคล้องกับกฎหมาย จริยธรรม และมาตรฐานสากล (Laws, Ethics &amp; International Standards)</li>
                <li>ความโปร่งใสและความรับผิดชอบ (Transparency &amp; Accountability)</li>
                <li>ความมั่นคงปลอดภัยและความเป็นส่วนตัว (Security &amp; Privacy)</li>
                <li>ความเท่าเทียม ความหลากหลาย และการไม่เลือกปฏิบัติ (Fairness: Equity, Diversity, Inclusiveness)</li>
                <li>ความน่าเชื่อถือวางใจได้ของระบบ (Reliability)</li>
              </ol>
            </li>
          </ul>
        `
      },
      {
        id: "m6-s5",
        title: "5. กรณีศึกษาความเสียหายจริงจาก AI Incident Database และสถิติความเสี่ยง",
        badge: "Worked Example",
        html: String.raw`
          <p>อ.ชาคริดา เปิดฐานข้อมูลจริง <code>incidentdatabase.ai</code> (ซึ่งรวบรวมรายงานความเสียหายจาก AI กว่า 6,000+ เหตุการณ์ทั่วโลก) เพื่อชี้ให้เห็นว่าความล้มเหลวของ AI สร้างผลกระทบต่อชีวิตและสิทธิมนุษย์อย่างไร:</p>

          <div class="callout example">
            <strong>🧮 4 กรณีศึกษาจริงที่ยกตัวอย่างในห้องเรียน (ต้องจำหมายเลขและสาระสำคัญ!):</strong>
            <ul>
              <li><strong>Incident 603 — การจัดสรรชั่วโมงดูแลผู้ป่วย (Healthcare Resource Allocation, ระบบ <em>interRAI</em>):</strong> อัลกอริทึมคำนวณตัดลดชั่วโมงผู้ดูแลที่บ้านของผู้พิการและผู้สูงอายุอย่างรุนแรง เพราะใช้สูตรตายตัวที่ไม่เข้าใจความซับซ้อนรายบุคคลและผู้ป่วยไม่ทราบเกณฑ์อุทธรณ์</li>
              <li><strong>Incident 134 &amp; 51 — หุ่นยนต์ในห้างสรรพสินค้าก่ออุบัติเหตุ:</strong> หุ่นยนต์ประชาสัมพันธ์ในห้างที่จีนพลัดตกบันไดเลื่อนพุ่งชนลูกค้าบาดเจ็บ (<code>134</code>) และหุ่นยนต์รักษาความปลอดภัย Knightscope วิ่งชนทับเด็กวัยหัดเดินในศูนย์การค้า (<code>51</code>)</li>
              <li><strong>Incident 576 — การใช้ GenAI ในทางมิชอบ (<em>PicSo AI</em>):</strong> การนำโมเดลสร้างภาพไปสร้างสื่อลามก/ภาพปลอมโดยไม่ได้รับความยินยอม (Non-consensual Deepfake imagery)</li>
              <li><strong>คดีรถไร้คนขับ Uber ชนคนเสียชีวิต (Tempe, Arizona ปี 2018):</strong> รถทดสอบอัตโนมัติของ Uber ชนคุณ Elaine Herzberg ขณะเข็นจักรยานข้ามถนนเวลากลางคืน เกิดจากระบบเซนเซอร์จำแนกวัตถุสลับไปมาและตัดระบบเบรกฉุกเฉิน ร่วมกับคนขับสำรอง (Safety driver) ก้มดูหน้าจอมือถือ → กลายเป็นโจทย์คลาสสิกว่า <strong>ใครต้องรับผิดชอบ?</strong> (วิศวกรซอฟต์แวร์, บริษัท Uber, ผู้ผลิตเซนเซอร์, คนขับสำรอง หรือหน่วยงานรัฐที่อนุญาต)</li>
            </ul>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>หมวดสถิติความเสี่ยงจากสไลด์</th>
                  <th>รายละเอียดและตัวเลขสำคัญ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ภาคธุรกิจที่เกิด AI Harm สูงสุด</strong></td>
                  <td><strong>#1 Information &amp; communication (<code>33.9%</code> — ทิ้งห่างอันดับอื่น!)</strong>, #2 Transportation &amp; storage (<code>12.1%</code>), #3 Arts/entertainment (<code>10.9%</code>) เท่ากับ Law enforcement (<code>10.9%</code>), Wholesale/retail (<code>8.0%</code>), Public admin (<code>7.5%</code>), Healthcare (<code>5.2%</code>)</td>
                </tr>
                <tr>
                  <td><strong>MIT AI Risk Causal Taxonomy (3 มิติสาเหตุ)</strong></td>
                  <td>• <strong>Entity (ผู้ก่อเหตุ):</strong> Human / AI / Other<br>• <strong>Intent (เจตนา):</strong> Intentional (ตั้งใจ) / Unintentional (ไม่ตั้งใจ) / Other<br>• <strong>Timing (ช่วงเวลา):</strong> Pre-deployment (ก่อนปล่อยระบบ) / Post-deployment (หลังใช้งานจริง) / Other</td>
                </tr>
                <tr>
                  <td><strong>CSETv1 มิติการเลือกปฏิบัติสูงสุด</strong></td>
                  <td><strong>#1 เชื้อชาติ Race (<code>19.8%</code>)</strong>, #2 เพศ Sex (<code>9.6%</code>), #3 ศาสนา Religion (<code>7.0%</code>), #4 สัญชาติ/ผู้อพยพ (<code>5.9%</code>), #5 ความพิการ Disability (<code>5.9%</code>), #6 อายุ Age (<code>5.3%</code>)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m6-s6",
        title: "6. อคติใน AI ทั้ง 8 ประเภท (8 Types of Bias) และ 7 แนวทางลดอคติ",
        badge: "Exam Trap",
        html: String.raw`
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ประเภทอคติ (Bias Type)</th>
                  <th>ความหมายและจุดสังเกตสำหรับทำข้อสอบ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Sampling Bias</strong></td>
                  <td>กลุ่มตัวอย่างที่ใช้ฝึก<strong>ไม่เป็นตัวแทนที่ดีของประชากรจริง</strong> (เช่น เก็บภาพใบหน้าเฉพาะคนผิวสีเดียว หรือเก็บเฉพาะผู้ใช้ในเมืองหลวง)</td>
                </tr>
                <tr>
                  <td><strong>2. Algorithmic Bias</strong></td>
                  <td>ความไม่เป็นธรรมที่เกิดจากการออกแบบอัลกอริทึม ฟังก์ชันเป้าหมาย หรือการให้น้ำหนักฟีเจอร์เองโดยตรง</td>
                </tr>
                <tr>
                  <td><strong>3. Confirmation Bias</strong></td>
                  <td>การคัดเลือกหรือตีความข้อมูลเพื่อ<strong>สนับสนุนความเชื่อเดิมที่มีอยู่แล้ว</strong> และเพิกเฉยต่อหลักฐานที่ขัดแย้ง</td>
                </tr>
                <tr>
                  <td><strong>4. Measurement Bias</strong></td>
                  <td>เครื่องมือวัดผิดเพี้ยน หรือใช้<strong>ตัวแปรตัวแทน (Proxy variable) ที่บิดเบือน</strong> (เช่น ใช้ "ค่าใช้จ่ายพยาบาลในอดีต" แทน "ระดับความป่วยจริง")</td>
                </tr>
                <tr>
                  <td><strong>5. Generative Bias</strong></td>
                  <td>โมเดล GenAI สร้างภาพหรือข้อความที่ตอกย้ำภาพจำเหมารวมทางเพศ อาชีพ หรือเชื้อชาติ (เช่น สั่งวาด CEO ได้แต่ผู้ชายตะวันตก)</td>
                </tr>
                <tr>
                  <td><strong>6. Reporting Bias</strong></td>
                  <td>คนมักบันทึกหรือรายงานเฉพาะ<strong>เหตุการณ์แปลกผิดปกติหรือสุดโต่ง</strong>ลงอินเทอร์เน็ต ทำให้ความถี่ในข้อมูลไม่ตรงกับโลกความจริง</td>
                </tr>
                <tr>
                  <td><strong>7. Automation Bias</strong></td>
                  <td><strong>🔥 ออกสอบบ่อยมาก:</strong> <strong>มนุษย์หลงเชื่อคำแนะนำของระบบอัตโนมัติมากเกินไป</strong> จนละเลยวิจารณญาณหรือหลักฐานตรงหน้าที่ขัดแย้งกับ AI!</td>
                </tr>
                <tr>
                  <td><strong>8. Group Bias</strong></td>
                  <td>การเข้าข้างกลุ่มพวกพ้องตนเอง (In-group favoritism) หรือเหมารวมคุณลักษณะของบุคคลไปสู่ทั้งกลุ่ม (Out-group homogenization)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout tip">
            <strong>💡 7 ขั้นตอนการลดอคติใน AI (7 Steps to Mitigate AI Bias):</strong>
            (1) <strong>Bias Detection</strong> ตรวจวัดหาอคติตั้งแต่ต้น → (2) <strong>Debiasing Algorithms</strong> ปรับอัลกอริทึมให้เป็นธรรม → (3) <strong>Diverse Training Data</strong> ใช้ข้อมูลฝึกที่หลากหลายครอบคลุมทุกกลุ่ม → (4) <strong>Regular Audits</strong> ตรวจสอบประเมินซ้ำอย่างสม่ำเสมอ → (5) <strong>Transparency &amp; Explainability</strong> เปิดเผยกระบวนการและอธิบายเหตุผลได้ → (6) <strong>Ethical AI Practices</strong> ฝังแนวปฏิบัติจริยธรรมในทีมพัฒนา → (7) <strong>RLHF (<em>Reinforcement Learning from Human Feedback</em>)</strong> ใช้คำติชมของมนุษย์ช่วยปรับจูนพฤติกรรมโมเดลให้ปลอดภัยและสอดคล้องคุณค่ามนุษย์
          </div>
        `
      },
      {
        id: "m6-s7",
        title: "7. กรอบ Responsible AI ของ Prof. Virginia Dignum: ART, Design for Values & Glass Box",
        badge: "Concept",
        html: String.raw`
          <p>ครึ่งหลังของ Lecture 12 อิงจากกรอบแนวคิดระดับโลกของ <strong>Prof. Virginia Dignum</strong> ซึ่งนิยามว่า <strong>Responsible AI = Ethical + Lawful + Reliable + Beneficial</strong> และชี้ว่า AI ไม่ใช่แค่โค้ดอัลกอริทึมลอยๆ แต่เป็น <strong>ระบบสังคม-เทคนิค (Socio-Technical System)</strong> ที่มีคุณสมบัติจำเพาะ 3 ประการคือ <strong>Adaptability (การปรับตัว)</strong>, <strong>Interaction (การมีปฏิสัมพันธ์กับสภาพแวดล้อม)</strong>, และ <strong>Autonomy (ความเป็นอัตโนมัติตัดสินใจเองได้)</strong></p>

          <div class="callout exam">
            <strong>🔥 "AI IS NOT INTELLIGENCE!" &amp; ความเปราะบางต่อ Adversarial Attacks:</strong>
            <ul>
              <li><strong>สิ่งที่ AI ทำได้:</strong> จับรูปแบบทางสถิติในข้อมูล (Identify patterns), ต่อยอดรูปแบบสู่ข้อมูลใหม่ (Extrapolate), และลงมือทำตามรูปแบบนั้น</li>
              <li><strong>สิ่งที่ AI ทำไม่ได้:</strong> สามัญสำนึกและความเข้าใจความหมายเชิงบริบท (Common-sense reasoning), เรียนรู้จากตัวอย่างเพียงไม่กี่ชิ้นเหมือนเด็ก, เข้าใจนามธรรม และการผสานการเรียนรู้เข้ากับการใช้เหตุผลเชิงตรรกะ</li>
              <li><strong>ตัวอย่างความเปราะบาง (Adversarial Brittleness) ในสไลด์:</strong>
                <ul>
                  <li>ภาพ <strong><code>"panda"</code></strong> เมื่อบวกสัญญาณรบกวนระดับพิกเซลที่ตาคนมองไม่เห็น โมเดลกลับมั่นใจ 99% ว่าเป็นชะนี <strong><code>"gibbon"</code></strong>!</li>
                  <li>ป้ายจราจร <strong><code>STOP</code></strong> ของจริง แค่ติดสติกเกอร์ขาวดำแผ่นเล็กๆ ไม่กี่จุด รถไร้คนขับกลับอ่านผิดเป็นป้ายจำกัดความเร็ว <strong><code>SPEED LIMIT 45</code></strong>!</li>
                </ul>
              </li>
            </ul>
          </div>

          <p><strong>Trolley Problem &amp; 3 แกนของการตัดสินใจที่ยอมรับได้:</strong> การออกแบบให้ AI ตัดสินใจในภาวะกลืนไม่เข้าคายไม่ออก ต้องพิจารณาความสมดุลทั้ง 3 แกนพร้อมกัน ได้แก่ <strong>(1) Morally acceptable</strong> (ถูกต้องทางศีลธรรม), <strong>(2) Socially accepted</strong> (สังคมยอมรับได้จริง), และ <strong>(3) Legally allowed</strong> (กฎหมายอนุญาต)</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มิติการออกแบบของ Dignum</th>
                  <th>ความหมาย &amp; เครื่องมือหลัก</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Ethics <em>IN</em> Design</strong></td>
                  <td>กระบวนการทางวิศวกรรมและการกำกับดูแลตลอดวงจรพัฒนา ยึดหลัก <strong>ART</strong>:<br>• <strong>A — Accountability:</strong> ชี้แจงเหตุผลและรับผิดเมื่อเกิดผลกระทบได้<br>• <strong>R — Responsibility:</strong> กำหนดบทบาทหน้าที่ของผู้เกี่ยวข้องในห่วงโซ่ชัดเจน<br>• <strong>T — Transparency:</strong> เปิดเผยที่มาของข้อมูล ข้อจำกัด และเกณฑ์การตัดสินใจ</td>
                </tr>
                <tr>
                  <td><strong>2. Ethics <em>BY</em> Design</strong></td>
                  <td>การฝังเหตุผลเชิงคุณค่าเข้าไปในตัวระบบ AI อัตโนมัติผ่าน:<br>• <strong>Design for Values Hierarchy:</strong> แปลงคุณค่านามธรรมสู่ฟังก์ชันจริง \(\text{Values} \leftrightarrow \text{Norms} \leftrightarrow \text{Functionalities}\) (เช่น ต้องตีความให้ชัดว่า <em>Fairness</em> ในระบบนี้หมายถึง <strong>Equality</strong> [แจกทรัพยากรเท่ากันทุกคน] หรือ <strong>Equity</strong> [ช่วยเหลือตามความจำเป็นเพื่อให้โอกาสเท่ากัน])<br>• <strong>Glass Box Approach (กล่องแก้วโปร่งใส):</strong> แบ่งเป็น 2 ช่วง คือ <em>Interpretation stage (Doing the right thing)</em> แปลงคุณค่าเป็นข้อกำหนดที่ตรวจวัดได้ และ <em>Observation stage (Doing it right)</em> เฝ้าสังเกต <code>Input → System → Output</code> ขณะรันจริง</td>
                </tr>
                <tr>
                  <td><strong>3. Ethics <em>FOR</em> Design(ers)</strong></td>
                  <td>จรรยาบรรณ มาตรฐาน ใบรับรอง และกฎหมายสำหรับกำกับ<strong>มนุษย์ผู้สร้างและองค์กร</strong> (Codes of conduct, Standards, Certification, Regulation)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout tip">
            <strong>💡 ความท้าทายด้านความรับผิดชอบ &amp; บทสรุปสุดท้าย "WE ARE RESPONSIBLE":</strong>
            ระวัง 3 ความท้าทายในการใช้งานจริง: (1) ห่วงโซ่ผู้เกี่ยวข้องหลายฝ่าย (Multi-actor chain), (2) <strong>Anthropomorphism</strong> (การออกแบบแชทบอท/หุ่นยนต์ให้ดูเหมือนมนุษย์เกินไปจนผู้ใช้กลุ่มเปราะบางหลงเชื่อว่า AI มีความรู้สึกจริง), และ (3) <strong>Explicit Trade-offs</strong> ที่องค์กรต้องตัดสินใจเลือกอย่างโปร่งใส เช่น <em>"ความแม่นยำ 95% แต่อธิบายเหตุผลไม่ได้เลย vs. ความแม่นยำ 80% แต่อธิบายเหตุผลได้ชัดเจน"</em> หรือ <em>"ความเป็นธรรม vs. พลังงานสิ่งแวดล้อม"</em> — โดยบทสรุปสำคัญที่สุดของวิชาคือ <strong>"WE ARE RESPONSIBLE" (มนุษย์และองค์กรเท่านั้นที่เป็นผู้รับผิดชอบทางศีลธรรมและกฎหมาย ไม่ใช่โยนความผิดให้เครื่องมือ AI!)</strong>
          </div>
        `
      }
    ]
  },

  // ============================================================================
  // MODULE 7: Classification, Decision Trees & Clustering (Aj. Pornchai #1)
  // ============================================================================
  {
    id: "m7",
    order: 7,
    code: "AJ. PORNCHAI #1",
    instructor: "pornchai",
    instructorName: "รศ.ดร.พรชัย มงคลนาม",
    examWeight: "พาร์ท อ.พรชัย (รวม 10 ข้อ)",
    title: "Classification, Decision Trees & Clustering",
    subtitle: "KNN, DT (Gini & ID3 Entropy/IG), Naive Bayes, Logistic Regression, SVM, OvR/OvO, K-Means/Modes/Prototypes",
    icon: "🎯",
    summaryPoints: [
      String.raw`แยกประเภทโมเดลแม่นยำ: Parametric (NB, Logistic Regression, SVM) vs. Non-Parametric (KNN, Decision Tree); Lazy Learner (KNN เทรนเร็ว 0 วิ แต่ทายช้า) vs. Eager Learner; และ OvR สร้าง \(N\) โมเดล (เลือก prob สูงสุด) vs. OvO สร้าง \(\binom{N}{2} = \frac{N(N-1)}{2}\) โมเดล (โหวตเสียงข้างมาก)`,
      String.raw`Decision Tree ออกคำนวณได้ทั้ง CART (Gini \(= 1 - \sum p_i^2\) ช่วง Binary [0, 0.5] เลือกตัวที่ Weighted Gini "ต่ำสุด") และ ID3 (Entropy \(= -\sum p_i \log_2 p_i\) ช่วง Binary [0, 1] เลือกตัวที่ Information Gain "สูงสุด" เช่น Outlook = 0.247, Weather = 0.459)`,
      String.raw`Naive Bayes สมมติฟีเจอร์เป็นอิสระต่อกันเมื่อทราบคลาส ระวังปัญหา Zero-Frequency (เช่น คำว่า "free", "money" ไม่เคยโผล่ใน Ham ทำให้ผลคูณกลายเป็น 0 ทันที) และอย่าลืมหารผลรวมเพื่อ Normalize ความน่าจะเป็น (เช่น Play Golf: Yes 0.20 vs. No 0.80)`,
      String.raw`Logistic Regression เป็นโมเดล Classification (ไม่ใช่ Regression!) ใช้ Sigmoid ตัดที่ 0.5 ส่วน SVM หา Hyperplane ที่ขยาย Margin กว้างสุดโดยพึ่งจุดขอบเขต Support Vectors และใช้ Kernel Trick ยกมิติแก้ข้อมูลไม่เชิงเส้น`,
      String.raw`แม่นสูตร Confusion Matrix, Iris Micro Accuracy (\(44/45 = 0.9778\)) vs. Macro Accuracy (\(0.9815\)), \(F_\beta\) (\(F_2\) เน้น Recall, \(F_{0.5}\) เน้น Precision) และเกณฑ์เกรด AUC (0.9–1.0 Excellent ไล่ลงถึง 0.5–0.6 Failed)`,
      String.raw`Clustering (Unsupervised): K-Means (ข้อมูลตัวเลข ลดค่า WCSS เลือก K ด้วย Elbow, Hard clustering) vs. Fuzzy C-Means (มีน้ำหนักสมาชิก 0–1) vs. K-Modes (ข้อมูลหมวดหมู่ล้วน) vs. K-Prototypes (ข้อมูลผสมตัวเลข+หมวดหมู่ ต้องทำ Min-Max หรือ Z-score เสมอ!)`
    ],
    sections: [
      {
        id: "m7-s1",
        title: "1. โครงสร้างงาน Classification: Parametric vs. Non-Parametric, Multi-Label และ OvR vs. OvO",
        badge: "Concept",
        html: String.raw`
          <p><strong>Classifier</strong> คืออัลกอริทึม Supervised Learning ที่ฝึกจากข้อมูลมีป้ายกำกับ (Labeled data) เพื่อทำนาย<strong>ป้ายกำกับคลาสแบบไม่ต่อเนื่อง (Categorical class labels)</strong> ต่างจาก Regression ที่ทำนายค่าตัวเลขต่อเนื่อง</p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>เกณฑ์การจำแนก</th>
                  <th>กลุ่มที่ 1</th>
                  <th>กลุ่มที่ 2</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>สมมติฐานรูปฟังก์ชัน</strong></td>
                  <td><strong>Parametric Classifiers</strong> (สมมติรูปสมการชัดเจน พารามิเตอร์คงที่):<br><code>Naïve Bayes (NB)</code>, <code>Logistic Regression (LR)</code>, <code>SVM</code></td>
                  <td><strong>Non-Parametric Classifiers</strong> (ไม่ยึดติดรูปฟังก์ชัน ยืดหยุ่นตามข้อมูล):<br><code>K-Nearest Neighbors (KNN)</code>, <code>Decision Trees (DT)</code> / Random Forest</td>
                </tr>
                <tr>
                  <td><strong>จังหวะการคำนวณเรียนรู้</strong></td>
                  <td><strong>Eager Learners</strong> (ใช้เวลาสร้างโมเดลตอน Train นาน แต่ตอน Test ทายผลเร็วมาก):<br><code>LR</code>, <code>SVM</code>, <code>DT</code>, <code>NB</code></td>
                  <td><strong>Lazy Learner</strong> (ตอน Train แค่จำข้อมูลไว้ เวลาเทรน ≈ 0 แต่ไปหนักคำนวณระยะทางตอน Test!):<br><code>KNN</code></td>
                </tr>
              </tbody>
            </table>
          </div>

          <p><strong>งานจำแนกคลาส 3 รูปแบบ (ระวังข้อแตกต่างคำว่า "one and only one" กับ "zero or more"!):</strong></p>
          <ul>
            <li><strong>1. Binary Classification:</strong> มี 2 คลาสที่ไม่ซ้อนทับกัน (Mutually exclusive) แต่ละตัวอย่างได้รับป้ายกำกับ <strong>เพียง 1 คลาสเท่านั้น</strong> (เช่น อีเมลเป็น Spam หรือ Ham)</li>
            <li><strong>2. Multi-class Classification:</strong> มีมากกว่า 2 คลาสที่ไม่ซ้อนทับกัน แต่ละตัวอย่างยังคงได้รับป้ายกำกับ <strong>เพียง 1 คลาสเท่านั้น</strong> (เช่น ดอกไม้ Iris 1 ดอก เป็นได้แค่ Setosa, Versicolor หรือ Virginica อย่างใดอย่างหนึ่ง)</li>
            <li><strong>3. Multi-label Classification:</strong> หนึ่งตัวอย่างสามารถมีป้ายกำกับได้ตั้งแต่ <strong>0, 1 หรือหลายป้ายพร้อมกัน (Zero or more labels)</strong> (เช่น ภาพถ่าย 1 ใบ มีทั้ง <code>dog + cat + donkey</code> อยู่ในภาพเดียวกัน หรือภาพวิวที่ไม่มีสัตว์เลยก็ได้ 0 ป้าย)</li>
          </ul>

          <div class="formula-box">
            <strong>การนำ Binary Classifier มาแก้โจทย์ Multi-class ที่มี \(N\) คลาส:</strong>
            <ul>
              <li><strong>One-vs-Rest (OvR)</strong> (เช่น Logistic Regression): สร้าง <strong>\(N\) โมเดล</strong> (แต่ละคลาสสู้กับคลาสที่เหลือรวมกัน) → เลือกคลาสที่ได้ <strong>ความน่าจะเป็นสูงสุด (Highest probability)</strong></li>
              <li><strong>One-vs-One (OvO)</strong> (เช่น SVM): จับคู่สู้กันทุกคู่ สร้าง <strong>\(\binom{N}{2} = \dfrac{N(N-1)}{2}\) โมเดล</strong> → เลือกคลาสที่ชนะได้คะแนนโหวตมากที่สุด (<strong>Majority vote</strong>)<br>
              <em>ตัวอย่างออกสอบ:</em> ถ้ามี \(N = 4\) คลาส → OvR ใช้ <strong>4 โมเดล</strong> ส่วน OvO ใช้ \(\dfrac{4 \times 3}{2} = \mathbf{6\text{ โมเดล}}\) (ถ้า \(N=5 \implies 10\) โมเดล)</li>
            </ul>
          </div>
        `
      },
      {
        id: "m7-s2",
        title: "2. K-Nearest Neighbors (KNN, 1951) และสูตรวัดระยะทางทั้ง 4 แบบ",
        badge: "Formula",
        html: String.raw`
          <p><strong>KNN</strong> เป็นอัลกอริทึม Non-parametric แบบ Lazy Learning ที่ใช้ได้ทั้งงาน <strong>Classification</strong> (โหวตเสียงข้างมาก <em>Majority vote</em> จากเพื่อนบ้านที่ใกล้ที่สุด \(k\) จุด) และงาน <strong>Regression</strong> (หาค่าเฉลี่ย <em>Average</em> ของเพื่อนบ้าน \(k\) จุด) โดยสามารถถ่วงน้ำหนักตามความใกล้ชิดด้วย \(1/d\) ได้</p>
          <ul>
            <li><strong>อิทธิพลของค่า \(k\):</strong>
              <ul>
                <li><strong>\(k\) น้อย (เช่น \(k=1, 3\)):</strong> ขอบเขตหยักละเอียดแม่นยำเฉพาะจุด แต่อ่อนไหวต่อ Noise/Outliers สูง (เสี่ยง <strong>Overfitting</strong>)</li>
                <li><strong>\(k\) มาก:</strong> ขอบเขตเรียบเนียน ทนทานต่อ Noise ได้ดีขึ้น แต่ถ้ามากเกินไปจะกลืนคลาสย่อย (เสี่ยง <strong>Underfitting</strong>)</li>
                <li><em>ตัวอย่างการเปลี่ยนคำตอบในสไลด์:</em> จุดคำถามเดียวกัน เมื่อดูที่ \(k=3\) ได้สามเหลี่ยมสีแดงชนะ (<code>2 ต่อ 1</code>) แต่พอขยายวงเป็น \(k=5\) กลายเป็นสี่เหลี่ยมสีน้ำเงินพลิกชนะ (<code>3 ต่อ 2</code>)! และตัวอย่าง <em>"Likes Sports?"</em> ทายคนอายุ 28 รายได้ $35k ด้วย \(K=3\) ได้เพื่อนบ้านใกล้สุด <code>E(Yes), A(Yes), D(Yes)</code> → ตอบ <code>Yes (3/3)</code></li>
              </ul>
            </li>
            <li><strong>จุดแข็ง &amp; จุดอ่อนของ Lazy Learning:</strong> เหมาะมากกับระบบที่ข้อมูลอัปเดตเพิ่มตลอดเวลา (เช่น แนะนำหนัง Netflix) หรือใช้เติมค่าสูญหาย (Missing-data imputation) แต่<strong>ช้าและกินหน่วยความจำตอนทายผลบนข้อมูลขนาดใหญ่</strong>, พังในมิติสูง (Curse of dimensionality), และ<strong>บังคับต้องแปลงฟีเจอร์หมวดหมู่เป็น Dummy/One-Hot + ทำ Normalization ฟีเจอร์ตัวเลขก่อนเสมอ</strong></li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>มาตรวัดระยะทาง (Distance Metric)</th>
                  <th>สูตรคณิตศาสตร์</th>
                  <th>กรณีที่เหมาะสมในการเลือกใช้</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Euclidean Distance (\(l_2\))</strong></td>
                  <td>\(d(\mathbf{x}_1, \mathbf{x}_2) = \sqrt{\sum_{i=1}^{d} (x_{1i} - x_{2i})^2}\)</td>
                  <td>วัดระยะเส้นตรงสั้นที่สุด เหมาะกับฟีเจอร์ตัวเลขที่มี<strong>หน่วยหรือธรรมชาติใกล้เคียงกัน</strong></td>
                </tr>
                <tr>
                  <td><strong>2. Manhattan / City Block (\(l_1\))</strong></td>
                  <td>\(d(\mathbf{x}_1, \mathbf{x}_2) = \sum_{i=1}^{d} |x_{1i} - x_{2i}|\)</td>
                  <td>เดินตามแนวตารางบล็อกถนน เหมาะกับฟีเจอร์ตัวเลขที่มี<strong>หน่วยต่างกันคนละเรื่อง</strong> (เช่น อายุ ส่วนสูง รายได้) และทน Outliers กว่า \(l_2\)</td>
                </tr>
                <tr>
                  <td><strong>3. Minkowski Distance</strong></td>
                  <td>\(d(\mathbf{x}_1, \mathbf{x}_2) = \left(\sum_{i=1}^{d} |x_{1i} - x_{2i}|^p\right)^{1/p}\)</td>
                  <td>รูปทั่วไป: ถ้าแทน <strong>\(p = 1\)</strong> คือ <strong>Manhattan</strong>; ถ้าแทน <strong>\(p = 2\)</strong> คือ <strong>Euclidean</strong></td>
                </tr>
                <tr>
                  <td><strong>4. Hamming Distance</strong></td>
                  <td>นับ<strong>จำนวนตำแหน่งที่มีค่าไม่ตรงกัน</strong></td>
                  <td>ข้อมูลหมวดหมู่ (Categorical) หรือสายบิตไบนารี เช่น <code>0100</code> เทียบกับ <code>1110</code> ต่างกันที่หลักที่ 1 และ 3 → ระยะห่าง = <strong><code>2</code></strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m7-s3",
        title: "3. Decision Trees: CART (Gini Impurity) และ ID3 (Entropy & Information Gain)",
        badge: "Worked Example",
        html: String.raw`
          <p><strong>Decision Tree (DT)</strong> (เช่น CART, ID3, C4.5, J48) สกัดกฎการตัดสินใจอัตโนมัติจากข้อมูล (ต่างจาก Rule-based system ที่คนต้องเขียนกฎเอง) ที่โหนดใบ (Leaf node) หากเป็น <strong>Classification</strong> จะตอบคลาสเสียงข้างมาก แต่หากเป็น <strong>Regression Tree</strong> จะตอบ<strong>ค่าเฉลี่ยตัวเลข</strong>ในใบนั้น (เช่น <code>SqFt &lt; 2000 &amp; Bed &lt; 3 → $250k</code>; <code>SqFt &ge; 2000 &amp; Large lot → $450k</code>) ข้อดีคือตีความง่ายมากและรับได้ทั้งตัวเลขและหมวดหมู่โดยไม่ต้องสเกล แต่ข้อเสียคือ <strong>Overfit ง่ายมาก</strong> และ<strong>เปราะบาง (Brittle)</strong> ข้อมูลเปลี่ยนนิดเดียวหน้าตาต้นไม้เปลี่ยนทั้งต้น</p>

          <div class="formula-box">
            <strong>เกณฑ์ที่ 1: Gini Impurity (ใช้ในอัลกอริทึม CART) — เลือกฟีเจอร์ที่ได้ Weighted Gini <u>ต่ำที่สุด</u>!</strong>
            \[ \text{Gini} = 1 - \sum_{i=1}^{C} p_i^2 \]
            <ul>
              <li>สำหรับงาน Binary (2 คลาส) ค่า Gini อยู่ในช่วง <strong><code>[0, 0.5]</code></strong> เท่านั้น! (<code>0</code> = บริสุทธิ์ 100% มีคลาสเดียว, <code>0.5</code> = ปนกัน 50/50 ไม่บริสุทธิ์สูงสุด; กรณี \(C\) คลาส ค่าสูงสุดคือ \(1 - 1/C\))</li>
            </ul>
          </div>

          <div class="callout example">
            <strong>🧮 ตัวอย่างโจทย์คำนวณ Gini จากสไลด์ (ราคาบ้าน 10 หลัง: <code>5 High, 5 Low</code>):</strong>
            <ul>
              <li>ที่โหนดราก (Root): \(\text{Gini}_{\text{root}} = 1 - (0.5^2 + 0.5^2) = 1 - 0.50 = \mathbf{0.50}\)</li>
              <li>ทดลองแตกกิ่งด้วยฟีเจอร์ <code>Neighborhood</code> แบ่งเป็น 2 กิ่งกิ่งละ 5 หลัง:
                <ul>
                  <li>กิ่ง <code>Good</code> (<code>4 High, 1 Low</code>): \(\text{Gini}_{\text{Good}} = 1 - (0.8^2 + 0.2^2) = 1 - (0.64 + 0.04) = \mathbf{0.32}\)</li>
                  <li>กิ่ง <code>Not Good</code> (<code>1 High, 4 Low</code>): \(\text{Gini}_{\text{NotGood}} = 1 - (0.2^2 + 0.8^2) = \mathbf{0.32}\)</li>
                </ul>
              </li>
              <li><strong>Weighted Average Gini:</strong> \(\dfrac{5}{10}(0.32) + \dfrac{5}{10}(0.32) = \mathbf{0.32}\) (ความไม่บริสุทธิ์ลดลงจาก <code>0.50</code> เหลือ <code>0.32</code>!)</li>
            </ul>
          </div>

          <div class="formula-box">
            <strong>เกณฑ์ที่ 2: Entropy &amp; Information Gain (ใช้ใน ID3 — Quinlan, 1986) — เลือกฟีเจอร์ที่ได้ IG <u>สูงที่สุด</u>!</strong>
            \[ \text{Entropy}(S) = -\sum_{i=1}^{c} p_i \log_2 p_i, \qquad \text{IG}(S, A) = \text{Entropy}(S) - \sum_{v \in \text{Values}(A)} \frac{|S_v|}{|S|} \text{Entropy}(S_v) \]
            <ul>
              <li>สำหรับงาน Binary ค่า Entropy อยู่ในช่วง <strong><code>[0, 1]</code></strong> (<code>0</code> = บริสุทธิ์ล้วน, <code>1.0</code> = ปนกัน 50/50 ยุ่งเหยิงสูงสุด)</li>
              <li><strong>ค่า Entropy มาตรฐานช่วยคิดเลขไวในห้องสอบ:</strong> <code>(1/2, 1/2) = 1.000</code> | <code>(9/14, 5/14) = 0.940</code> | <code>(2/3, 1/3) = 0.918</code> | <code>(3/4, 1/4) = 0.811</code> | <code>(6/7, 1/7) = 0.592</code></li>
            </ul>
          </div>

          <div class="callout example">
            <strong>🧮 2 โจทย์สร้างต้นไม้ ID3 ในสไลด์ อ.พรชัย:</strong>
            <ol>
              <li><strong>Play Tennis (\(N = 14\): <code>9 Yes, 5 No</code>, Root Entropy \(= 0.940\)):</strong> คำนวณ IG ทุกตัวแปรได้ <strong><code>IG(Outlook) = 0.247</code> (สูงสุด → เลือกเป็น Root Node!)</strong> &gt; <code>IG(Humidity) = 0.152</code> &gt; <code>IG(Windy) = 0.048</code> &gt; <code>IG(Temp) = 0.029</code> โดยใต้ <code>Outlook</code>: กิ่ง <code>Overcast (4Y, 0N)</code> Entropy = 0 ตอบ <strong>Yes</strong> ทันที, กิ่ง <code>Sunny</code> แยกต่อด้วย <code>Humidity</code>, และกิ่ง <code>Rain</code> แยกต่อด้วย <code>Windy</code></li>
              <li><strong>BuysIceCream (\(N = 12\): <code>6 Yes, 6 No</code>, Root Entropy \(= 1.000\)):</strong> ได้ <strong><code>IG(Weather) = 0.459</code> (สูงสุด → เลือกเป็น Root Node!)</strong> &gt; <code>IG(HasMoney) = 0.3115</code> ส่วน <code>IG(DayOfWeek) = 0</code> (ไร้ประโยชน์) โดยใต้ <code>Weather</code>: กิ่ง <code>Rainy</code> ตอบ <strong>No</strong> ทันที, <code>Sunny</code> แยกต่อด้วย <code>HasMoney</code>, และ <code>Cloudy</code> แยกต่อด้วย <code>CravingLevel</code></li>
            </ol>
          </div>
        `
      },
      {
        id: "m7-s4",
        title: "4. Naïve Bayes Classifier และโจทย์คำนวณ Spam (Zero-Frequency) & Play Golf",
        badge: "Worked Example",
        html: String.raw`
          <p><strong>Naïve Bayes (NB)</strong> เป็นโมเดล Parametric เชิงความน่าจะเป็นที่ใช้ทฤษฎีบทของเบย์ ร่วมกับสมมติฐาน "ไร้เดียงสา (Naïve)" ว่า <strong>ทุกฟีเจอร์เป็นอิสระต่อกันอย่างมีเงื่อนไขเมื่อทราบคลาส \(c\)</strong> (แม้ในโลกจริงคำในอีเมลจะไม่เป็นอิสระต่อกันจริง แต่ NB ก็ยังทำงานได้รวดเร็วและแม่นยำสูงมากบนข้อมูลข้อความขนาดใหญ่):</p>

          <div class="formula-box">
            \[ P(c \mid X) = \frac{P(X \mid c) P(c)}{P(X)} \propto P(c) \prod_{i=1}^{n} P(x_i \mid c) \]
            <p>โดย \(P(c \mid X)\) = <strong>Posterior</strong>, \(P(c)\) = <strong>Class Prior</strong>, \(P(x_i \mid c)\) = <strong>Likelihood</strong>, และ \(P(X)\) = <strong>Predictor Prior (ตัวหารร่วมสำหรับ Normalize)</strong></p>
          </div>

          <div class="callout example">
            <strong>🧮 โจทย์ที่ 1 — คัดกรองอีเมล Spam vs. Ham และกับดัก Zero-Frequency Problem:</strong>
            <p>สมมติมีอีเมลฝึก 10 ฉบับ แบ่งเป็น <strong>Spam 4 ฉบับ</strong> (\(P(\text{Spam}) = 0.4\), มีคำรวมทั้งหมด 10 คำ) และ <strong>Ham 6 ฉบับ</strong> (\(P(\text{Ham}) = 0.6\), มีคำรวมทั้งหมด 14 คำ) ต้องการทำนายข้อความ <strong><code>"Dear friend, free money"</code></strong>:</p>
            <ul>
              <li><strong>คะแนนฝั่ง Spam:</strong> \(P(\text{Dear}|\text{S})\cdot P(\text{friend}|\text{S})\cdot P(\text{free}|\text{S})\cdot P(\text{money}|\text{S})\cdot P(\text{Spam}) = \dfrac{1}{10} \times \dfrac{2}{10} \times \dfrac{2}{10} \times \dfrac{3}{10} \times 0.4 = \mathbf{0.00048}\)</li>
              <li><strong>คะแนนฝั่ง Ham:</strong> \(\dfrac{2}{14} \times \dfrac{2}{14} \times \dfrac{0}{14} \times \dfrac{0}{14} \times 0.6 = \mathbf{0}\)</li>
            </ul>
            <p><strong>สรุปผล:</strong> ทายว่าเป็น <strong>Spam</strong>! ข้อสังเกตสำคัญคือคำว่า <code>"free"</code> และ <code>"money"</code> ไม่เคยปรากฏในคลัง Ham เลย (\(0/14\)) พอคูณกันทำให้ความน่าจะเป็นทั้งประโยคกลายเป็น <strong><code>0</code> ทันที</strong> เรียกว่า <strong>Zero-Frequency Problem</strong> (ในทางปฏิบัติแก้ด้วย <em>Laplace Smoothing</em> บวก 1 เข้าไปที่ตัวเศษ)</p>
          </div>

          <div class="callout example">
            <strong>🧮 โจทย์ที่ 2 — Play Golf (\(N = 14\): <code>9 Yes, 5 No</code>) พร้อมวิธีทำ Normalization ให้ครบสูตร:</strong>
            <p>โจทย์ถามวันที่มีสภาพอากาศ \(X = (\text{Rainy}, \text{Cool}, \text{High Humidity}, \text{Windy}=\text{True})\) จะออกไปตีกอล์ฟหรือไม่?</p>
            <ul>
              <li><strong>ฝั่ง Yes:</strong> \(\dfrac{2}{9} \times \dfrac{3}{9} \times \dfrac{3}{9} \times \dfrac{3}{9} \times \dfrac{9}{14} = \mathbf{0.00529}\)</li>
              <li><strong>ฝั่ง No:</strong> \(\dfrac{3}{5} \times \dfrac{1}{5} \times \dfrac{4}{5} \times \dfrac{3}{5} \times \dfrac{5}{14} = \mathbf{0.02057}\)</li>
              <li><strong>แปลงเป็นความน่าจะเป็นสุทธิ (Normalized Posteriors รวมกันได้ 1.0):</strong>
                \[ P(\text{Yes} \mid X) = \frac{0.00529}{0.00529 + 0.02057} = \frac{0.00529}{0.02586} \approx \mathbf{0.20 \ (20\%)}, \qquad P(\text{No} \mid X) = \frac{0.02057}{0.02586} \approx \mathbf{0.80 \ (80\%)} \]
                ดังนั้นโมเดลทำนายว่า <strong><code>No</code> (ไม่ไปตีกอล์ฟ)</strong> ด้วยความมั่นใจ 80%
              </li>
            </ul>
          </div>
        `
      },
      {
        id: "m7-s5",
        title: "5. Logistic Regression และ Support Vector Machine (SVM)",
        badge: "Concept",
        html: String.raw`
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>หัวข้อเปรียบเทียบ</th>
                  <th>Logistic Regression (LR)</th>
                  <th>Support Vector Machine (SVM)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ธรรมชาติของโมเดล</strong></td>
                  <td>Parametric <strong>Classification</strong> Model (แม้ชื่อมีคำว่า Regression แต่ใช้ทำนายคลาสไบนารี \(\{0, 1\}\) เท่านั้น!)</td>
                  <td>Parametric Discriminative Classifier ที่มุ่งหาขอบเขตแบ่งคลาสที่ปลอดภัยที่สุด</td>
                </tr>
                <tr>
                  <td><strong>สมการ / กลไกหลัก</strong></td>
                  <td>ส่งผลรวมเชิงเส้น \(z = \beta_0 + \beta_1 x_1 + \dots + \beta_k x_k\) เข้าฟังก์ชัน <strong>Sigmoid</strong>:<br>\(\sigma(z) = \dfrac{1}{1 + e^{-z}} \in [0, 1]\) โดย \(\sigma(0) = 0.5\)<br>เกณฑ์ตัดสินมาตรฐาน: \(\sigma(z) &gt; 0.5 \implies 1\), \(&lt; 0.5 \implies 0\)</td>
                  <td>ค้นหา <strong>Separating Hyperplane</strong> ที่ทำให้ <strong>Margin (ระยะห่างระหว่างระนาบแบ่งไปหาจุดข้อมูลที่ใกล้ที่สุดของทั้งสองคลาส) กว้างที่สุด</strong> โดยจุดขอบที่ประคอง Margin ไว้เรียกว่า <strong>Support Vectors</strong></td>
                </tr>
                <tr>
                  <td><strong>การจัดการข้อมูลพิเศษ</strong></td>
                  <td>ฟีเจอร์หมวดหมู่ (Categorical inputs) ต้องแปลงด้วย <strong>One-Hot Encoding</strong> ก่อนเข้าสมการ</td>
                  <td>หากข้อมูลไม่แยกเชิงเส้น (เช่น วงกลมซ้อนกัน) ใช้ <strong>Kernel Trick</strong> (เช่น Gaussian/RBF, Polynomial) ยกข้อมูลไปสู่มิติที่สูงขึ้นจนแบ่งด้วยระนาบได้</td>
                </tr>
                <tr>
                  <td><strong>ข้อดี (Pros)</strong></td>
                  <td>ให้ค่าความน่าจะเป็นชัดเจน ตีความง่าย เทรนไว</td>
                  <td>ยืดหยุ่น (ทำได้ทั้ง Clf &amp; Reg) และ<strong>ค่อนข้างทนทานต่อ Noise และ Outliers</strong> (เพราะจุดไกลๆ ที่ไม่ใช่ Support Vector ไม่มีผลต่อระนาบเลย!)</td>
                </tr>
                <tr>
                  <td><strong>ข้อเสีย (Cons)</strong></td>
                  <td>ขอบเขตการแบ่งพื้นฐานเป็นเส้นตรง และอาจเกิด Overfitting หากฟีเจอร์เยอะ</td>
                  <td><strong>คำนวณแพงมากบนชุดข้อมูลขนาดใหญ่</strong> และ<strong>อ่อนไหวต่อการเลือกชนิด Kernel Function</strong> และพารามิเตอร์</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m7-s6",
        title: "6. การแบ่งข้อมูล, Early Stopping, ขั้นตอน 5-Fold Cross-Validation 9 ขั้น และ Bias-Variance",
        badge: "Exam Trap",
        html: String.raw`
          <p>เพื่อป้องกันการหลอกตัวเองด้วยการวัดผลบนข้อมูลชุดเดิม เราแบ่งข้อมูลเป็น <strong>Train</strong> (ปรับพารามิเตอร์น้ำหนัก), <strong>Validation / Dev</strong> (จูน Hyperparameters และสั่งหยุดเทรน), และ <strong>Test</strong> (เก็บล็อกไว้ประเมินผลครั้งสุดท้ายเพียงครั้งเดียว!)</p>

          <ul>
            <li><strong>Early Stopping:</strong> สังเกตกราฟ Loss ระหว่างเทรน ให้<strong>หยุดการฝึกทันทีที่ Validation Loss ลงแตะจุดต่ำสุด</strong> (ก่อนที่ Validation Loss จะเริ่มดีดตัวสูงขึ้นสวนทางกับ Training Loss ที่ยังลดลงเรื่อยๆ)</li>
            <li><strong>Bias-Variance Tradeoff:</strong>
              <ul>
                <li><strong>Underfitting = High Bias:</strong> โมเดลซื่อเกินไป ทั้ง Train Error และ Test Error สูงคู่กัน</li>
                <li><strong>Overfitting = High Variance:</strong> โมเดลซับซ้อนจำข้อสอบ Train Error ต่ำเตี้ย แต่ Test Error พุ่งสูง</li>
              </ul>
            </li>
          </ul>

          <div class="callout exam">
            <strong>🔥 ขั้นตอนมาตรฐาน K-Fold Cross-Validation ควบคู่ Holdout Test (สไลด์ อ.พรชัย 9 ขั้นตอน):</strong>
            <ol>
              <li>หั่นข้อมูลทั้งหมดออกเป็น <strong>80% Training Set</strong> และเก็บล็อก <strong>20% Testing Set</strong> แยกไว้ห้ามแตะต้อง</li>
              <li>นำเฉพาะก้อน <strong>80% Training Set</strong> มาแบ่งเป็น \(K = 5\) ส่วนเท่าๆ กัน (5 Folds)</li>
              <li>กำหนดชุดตัวเลือก Hyperparameters ที่ต้องการทดสอบ</li>
              <li>วนลูป 5 รอบต่อ 1 ชุดค่า: ใช้ <strong>4 Folds ฝึกโมเดล</strong> และใช้ <strong>1 Fold ที่เหลือเป็น Validation</strong> สลับจนครบทั้ง 5 ส่วน</li>
              <li>คำนวณค่าเฉลี่ยความแม่นยำ (Average Validation Score) จากทั้ง 5 รอบ</li>
              <li>ทำซ้ำข้อ 4–5 กับชุด Hyperparameters อื่นๆ แล้ว<strong>เลือกชุดที่ได้คะแนนเฉลี่ยสูงสุด</strong></li>
              <li><strong>🔥 จุดที่นักศึกษาชอบลืม:</strong> นำ Hyperparameters ที่ดีที่สุดนั้น มา<strong>ฝึกโมเดลใหม่ตั้งแต่ต้น (Retrain from scratch) บนข้อมูลก้อน 80% Training Set ทั้งก้อนรวมกัน!</strong></li>
              <li>นำโมเดลที่ฝึกเสร็จจากข้อ 7 ไปวัดผล<strong>เพียงครั้งเดียวบน 20% Testing Set</strong> เพื่อรายงานประสิทธิภาพจริง</li>
            </ol>
            <p><em>ผลของการเลือกค่า \(K\):</em> ยิ่ง \(K\) สูง (เช่น \(K=10\)) อคติในการประเมินยิ่งต่ำ (Less bias) แต่ความแปรปรวนและเวลาคำนวณสูงขึ้น ค่ามาตรฐานที่นิยมที่สุดคือ <strong>\(K = 5\) หรือ \(K = 10\)</strong></p>
          </div>
        `
      },
      {
        id: "m7-s7",
        title: "7. Confusion Matrix, Iris Micro vs. Macro Accuracy, F-beta Score และเกณฑ์เกรด AUC",
        badge: "Formula",
        html: String.raw`
          <div class="formula-box">
            <strong>สรุปสูตร Confusion Matrix ครบทุกตัวในสไลด์:</strong>
            <ul>
              <li><strong>False Positive (FP) = Type I Error</strong> (ทายว่าบวก แต่จริงๆ เป็นลบ — แจ้งเตือนเก้อ) | <strong>False Negative (FN) = Type II Error</strong> (ทายว่าลบ แต่จริงๆ เป็นบวก — หลุดรอด!)</li>
              <li>\(\text{Accuracy} = \dfrac{TP + TN}{N}\) (<em>ทแยงมุมหลัก หารจำนวนทั้งหมด</em>)</li>
              <li>\(\text{Precision} = \dfrac{TP}{TP + FP}\) (ในบรรดาที่ทายว่าใช่ ใช่จริงกี่ส่วน) | \(\text{NPV} = \dfrac{TN}{TN + FN}\)</li>
              <li>\(\text{Recall} = \text{Sensitivity} = \text{TPR} = \text{Hit rate} = \dfrac{TP}{TP + FN}\) (ของจริงที่เป็นบวกทั้งหมด จับได้กี่ส่วน)</li>
              <li>\(\text{Specificity} = \text{Selectivity} = \text{TNR} = \dfrac{TN}{TN + FP}\) (ของจริงที่เป็นลบทั้งหมด คัดออกได้ถูกกี่ส่วน)</li>
              <li>\(\text{FNR (Miss rate)} = 1 - \text{TPR}\), \(\qquad \text{FPR (Fall-out)} = 1 - \text{TNR} = \dfrac{FP}{TN + FP}\)</li>
            </ul>
          </div>

          <div class="callout example">
            <strong>🧮 โจทย์คำนวณ Multi-Class Micro vs. Macro Accuracy (ดอกไม้ Iris \(N = 45\)):</strong>
            <p>จากตาราง Confusion Matrix 3 คลาส: <code>Setosa</code> ทายถูก <code>16/16</code>, <code>Versicolor</code> ทายถูก <code>17/18</code> (หลุดผิด 1 ดอก), และ <code>Virginica</code> ทายถูก <code>11/11</code>:</p>
            <ul>
              <li><strong>Micro Accuracy (รวมทแยงทุกคลาส หารจำนวนตัวอย่างรวมทั้งหมด):</strong>
                \[ \text{Micro Accuracy} = \frac{16 + 17 + 11}{45} = \frac{44}{45} = \mathbf{0.9778 \ (97.78\%)} \]
              </li>
              <li><strong>Macro Accuracy (หา Accuracy แยกรายคลาสก่อน แล้วนำมาเฉลี่ยให้น้ำหนักเท่ากันทุกคลาส):</strong>
                \[ \text{Macro Accuracy} = \frac{(16/16) + (17/18) + (11/11)}{3} = \frac{1 + 0.9444 + 1}{3} = \mathbf{0.9815 \ (98.15\%)} \]
              </li>
            </ul>
          </div>

          <div class="formula-box">
            <strong>ทำไม \(F_1\) ต้องใช้ Harmonic Mean และสูตรทั่วไป \(F_\beta\):</strong>
            \[ F_1 = \frac{2 \cdot \text{Precision} \cdot \text{Recall}}{\text{Precision} + \text{Recall}}, \qquad F_\beta = (1 + \beta^2) \cdot \frac{\text{Precision} \cdot \text{Recall}}{(\beta^2 \cdot \text{Precision}) + \text{Recall}} \]
            <ul>
              <li>ใช้ <strong>Harmonic Mean</strong> เพราะ<strong>ลงโทษค่าสุดโต่ง (Punishes extreme values)</strong> ถ้าตัวใดตัวหนึ่งเป็น 0 (เช่น ทายบวกหมดได้ Recall = 1.0 แต่ Precision = 0.01) ค่าเฉลี่ยเลขคณิตจะได้ตั้ง ~0.50 แต่ \(F_1\) จะดึงลงต่ำติดดินตามตัวที่น้อยกว่าทันที!</li>
              <li><strong>การปรับค่า \(\beta\):</strong> <strong>\(F_1\) (\(\beta=1\))</strong> ให้น้ำหนักเท่ากัน | <strong>\(F_2\) (\(\beta=2\))</strong> ให้น้ำหนัก <strong>Recall สูงกว่า</strong> (ห้ามหลุดผู้ป่วยโรคร้าย) | <strong>\(F_{0.5}\) (\(\beta=0.5\))</strong> ให้น้ำหนัก <strong>Precision สูงกว่า</strong> (คัดสแปมต้องชัวร์ ห้ามลบอีเมลงานสำคัญลูกค้า)</li>
            </ul>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>กราฟประเมินผล / ช่วงค่า AUC</th>
                  <th>จุดในอุดมคติ &amp; เกณฑ์การตัดเกรดโมเดลจากสไลด์ อ.พรชัย</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>PR Curve (Precision vs. Recall)</strong></td>
                  <td>จุดอุดมคติอยู่มุม<strong>ขวาบน <code>(1.0, 1.0)</code></strong> (เหมาะกับข้อมูล Imbalanced มาก)</td>
                </tr>
                <tr>
                  <td><strong>ROC Curve (แกนตั้ง TPR vs. แกนนอน FPR)</strong></td>
                  <td>จุดอุดมคติอยู่มุม<strong>ซ้ายบน <code>(0, 1)</code></strong>; เส้นทแยงมุมซ้ายล่างไปขวาบน (\(AUC = 0.5\)) คือ <strong>Line of no-discrimination (เดาสุ่มโยนเหรียญ)</strong></td>
                </tr>
                <tr>
                  <td><strong>เกณฑ์เกรดพื้นที่ใต้กราฟ AUC</strong></td>
                  <td>• <code>0.9 – 1.0</code> = <strong>Excellent</strong><br>• <code>0.8 – 0.9</code> = <strong>Good</strong><br>• <code>0.7 – 0.8</code> = <strong>Fair</strong><br>• <code>0.6 – 0.7</code> = <strong>Poor</strong><br>• <code>0.5 – 0.6</code> = <strong>Failed</strong> (และหาก <code>&lt; 0.5</code> แย่กว่าการสุ่มเดา!)</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m7-s8",
        title: "8. Clustering ครบวงจร: K-Means, Fuzzy C-Means, K-Modes, K-Prototypes & การสเกลข้อมูล",
        badge: "Worked Example",
        html: String.raw`
          <p><strong>K-Means Clustering</strong> เป็นอัลกอริทึม <strong>Unsupervised Learning</strong> (ไม่มีป้ายกำกับคลาส) ที่จัดกลุ่มข้อมูลตัวเลขออกเป็น \(K\) กลุ่มตามระยะทาง Euclidean โดยต้องระบุค่า \(K\) ล่วงหน้า (หา \(K\) ที่เหมาะสมจากจุดหักศอกบนกราฟ <strong>Elbow Method</strong> หรือค่า <strong>Silhouette Score</strong>) <em>คำศัพท์สไลด์ Iris ที่อาจารย์เน้น: <code>Petal</code> = กลีบดอก, <code>Sepal</code> = กลีบเลี้ยง</em></p>

          <div class="formula-box">
            <strong>จุดศูนย์กลางกลุ่ม (Centroid) และฟังก์ชันเป้าหมาย WCSS (Within-Cluster Sum of Squares):</strong>
            \[ \mathbf{c}_j = \left(\frac{\sum x_i}{n_j}, \frac{\sum y_i}{n_j}\right), \qquad \text{Minimize } \text{WCSS} = \sum_{j=1}^{k} \sum_{i=1}^{n_j} \| \mathbf{x}_i^{(j)} - \mathbf{c}_j \|^2 \]
            <p><strong>ขั้นตอน K-Means 5 ขั้น:</strong> (1) สุ่มจุด Centroids เริ่มต้น \(k\) จุด → (2) จัดแต่ละจุดเข้ากลุ่มที่มี Centroid ใกล้ที่สุด → (3) คำนวณตำแหน่ง Centroids ใหม่จากค่าเฉลี่ยของสมาชิกในกลุ่ม → (4) จัดกลุ่มสมาชิกใหม่ตาม Centroids ใหม่ → (5) ทำซ้ำข้อ 3–4 จนกว่าสมาชิกจะไม่ย้ายกลุ่มหรือครบจำนวนรอบสูงสุด</p>
          </div>

          <div class="callout exam">
            <strong>🔥 คุณสมบัติและข้อควรระวังของ K-Means ที่ออกสอบตรงๆ:</strong>
            <ul>
              <li><strong>Non-deterministic:</strong> สุ่มจุดเริ่มต้นต่างกัน ผลลัพธ์กลุ่มที่ได้ในแต่ละรันอาจต่างกันได้!</li>
              <li><strong>Does NOT guarantee equal-sized clusters:</strong> ไม่ได้รับประกันว่าแต่ละกลุ่มจะมีจำนวนสมาชิกเท่ากัน!</li>
              <li><strong>Hard vs. Soft/Fuzzy Clustering:</strong> <strong>K-Means เป็น Hard Clustering</strong> (1 จุดสังกัดได้เพียง 1 กลุ่มเด็ดขาด <code>0</code> หรือ <code>1</code>) ส่วน <strong>Fuzzy C-Means (FCM) เป็น Soft/Fuzzy Clustering</strong> (1 จุดสังกัดได้หลายกลุ่มพร้อมค่าน้ำหนักความเป็นสมาชิกในช่วง <code>[0, 1]</code> เช่น อยู่กลุ่ม A <code>0.7</code> และกลุ่ม B <code>0.3</code>)</li>
            </ul>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>อัลกอริทึม</th>
                  <th>ชนิดของข้อมูลที่รองรับ</th>
                  <th>จุดตัวแทนกลุ่ม &amp; การวัดระยะห่าง</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. K-Means</strong></td>
                  <td>ข้อมูลตัวเลขล้วน (Numerical only)</td>
                  <td><strong>Mean (ค่าเฉลี่ย)</strong> + ระยะทาง Euclidean กําลังสอง</td>
                </tr>
                <tr>
                  <td><strong>2. K-Modes</strong></td>
                  <td>ข้อมูลหมวดหมู่ล้วน (Categorical only)</td>
                  <td><strong>Mode (ฐานนิยม/ค่าที่พบบ่อยสุด)</strong> + นับจำนวนฟีเจอร์ที่ไม่ตรงกัน (Simple mismatch / Hamming)</td>
                </tr>
                <tr>
                  <td><strong>3. K-Prototypes</strong></td>
                  <td><strong>ข้อมูลผสม (Mixed Numerical + Categorical)</strong></td>
                  <td><strong>Prototype (Mean สำหรับตัวเลข + Mode สำหรับหมวดหมู่)</strong> ผสาน K-Means เข้ากับ K-Modes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout example">
            <strong>🧮 โจทย์คำนวณ K-Prototypes (\(N=5, K=2\)) &amp; เหตุผลที่ต้องทำ Feature Scaling เสมอ:</strong>
            <p>ในสไลด์กำหนดฟังก์ชันต้นทุนรวม: \(\text{Cost} = (\Delta \text{Age})^2 + (\Delta \text{Income})^2 + (\text{จำนวนฟีเจอร์หมวดหมู่ที่ไม่ตรงกัน})\)</p>
            <ul>
              <li>หากไม่สเกลข้อมูล: คนอายุต่างกัน 5 ปีให้ค่า \((30 - 25)^2 = \mathbf{25}\) แต่รายได้ต่างกัน 50k ให้ค่า \((80 - 30)^2 = \mathbf{2{,}500}\) (ใหญ่กว่าอายุถึง <strong>100 เท่า</strong> และกลบจำนวนหมวดหมู่ที่ต่างกันแค่ 1–2 แต้มจนมิด!)</li>
              <li><strong>2 วิธีสเกลข้อมูลมาตรฐานที่ต้องจำสูตร:</strong>
                <ol>
                  <li><strong>Min-Max Normalization (บีบเข้าช่วง <code>[0, 1]</code>):</strong> \(\displaystyle x' = \frac{x - x_{\min}}{x_{\max} - x_{\min}}\)</li>
                  <li><strong>Z-Score Standardization (ปรับให้ Mean = <code>0</code>, Std = <code>1</code>):</strong> \(\displaystyle z = \frac{x - \mu}{\sigma}\)</li>
                </ol>
              </li>
            </ul>
          </div>
        `
      }
    ]
  },

  // ============================================================================
  // MODULE 8: Data Visualization (Aj. Pornchai #2)
  // ============================================================================
  {
    id: "m8",
    order: 8,
    code: "AJ. PORNCHAI #2",
    instructor: "pornchai",
    instructorName: "รศ.ดร.พรชัย มงคลนาม",
    examWeight: "พาร์ท อ.พรชัย (รวม 10 ข้อ)",
    title: "Data Visualization",
    subtitle: "Andy Kirk 3 Stages, Visual Cue Accuracy Ranking, Graph vs Plot vs Chart, Boxplot/Violin/Boxenplot & คลังกราฟครบทุกชนิด",
    icon: "📈",
    summaryPoints: [
      String.raw`นิยาม Andy Kirk (2019): "There is no visualization without the data" และ 3 ขั้นความเข้าใจ: Perceiving (เห็นอะไร — Visualiser คุม) → Interpreting (แปลว่าอะไร) → Comprehending (มีความหมายต่อฉันอย่างไร — Viewer คุม)`,
      String.raw`แยกคำศัพท์เป๊ะ: Graph = ลากเส้น (Line), Plot = จุดพิกัด (Points เช่น Scatter plot), Chart = รูปทรง/สัญลักษณ์อื่นๆ (แท่ง วงกลม แผนที่ รวมถึง Network "graph"/Tree ทางวิทยาการคอมพิวเตอร์ก็นับเป็น Chart!)`,
      String.raw`ลำดับความแม่นยำการรับรู้ของมนุษย์ (Visual Cue Accuracy Ranking ออกสอบเน้นที่สุด!): Position > Length > Angle > Direction > Area (2D) > Volume (3D) > Color Saturation > Color Hue โดย Pie ใช้ Angle ส่วน Donut ใช้ Arc Length`,
      String.raw`กฎความซื่อสัตย์ทางสายตา (Visual Integrity): Bar Chart แกน Y ต้องเริ่มที่ 0 เสมอ และ Pie Chart ผลรวมทุกชิ้นต้องเท่ากับ 100% พร้อมแยก Infographics (เล่าเรื่องดูปราดเดียวเข้าใจ) กับ Dashboards (โต้ตอบ กรอง เจาะลึกหลายมิติ)`,
      String.raw`Boxplot บนการแจกแจงปกติ: กล่องกลาง IQR (Q1–Q3) กินพื้นที่ 50%, หนวดซ้าย/ขวาข้างละ 24.65%, และ Outliers เกิน 1.5×IQR มีรวม 0.7% (ข้างละ 0.35% เช่น ข้อมูลแสนจุดจะเจอ Outlier 700 จุด!) พร้อมจำ Notched, Violin (เห็นหลายยอด Multimodal) และ Boxenplot (ข้อมูลขนาดใหญ่)`,
      String.raw`แม่นเอกลักษณ์กราฟเฉพาะทาง: Mosaic (≥2 ตัวแปรหมวดหมู่) vs. Spine (2 ตัวแปรพอดี), Sankey (ความกว้างสาย = ปริมาณไหล), Treemap vs. Sunburst, Stripplot vs. Swarmplot (ห้ามจุดซ้อนทับ), Candlestick vs. OHLC, Pareto, Choropleth, Dendrogram & Cluster Map`
    ],
    sections: [
      {
        id: "m8-s1",
        title: "1. นิยามและ 3 ขั้นความเข้าใจของ Andy Kirk, บุคคลสำคัญ และ Graph vs. Plot vs. Chart",
        badge: "Concept",
        html: String.raw`
          <p><strong>Andy Kirk (2019)</strong> นิยาม Data Visualization ไว้ว่า <em>"The visual representation and presentation of data to facilitate understanding"</em> พร้อมประโยคเหล็กที่ห้ามลืมว่า <strong><em>"There is no visualization without the data."</em></strong></p>

          <ul>
            <li><strong>ประวัติศาสตร์ &amp; บุคคลผู้บุกเบิก (Thought Leaders):</strong>
              <ul>
                <li><strong>ยุคก่อนประวัติศาสตร์:</strong> ภาพเขียนสีถ้ำในอินโดนีเซีย (อายุ ~67,800 ปี) และแหล่งโบราณคดี <strong>ภูตะเภาทอง จ.อุดรธานี</strong> (อายุ ~2,000–4,000 ปี)</li>
                <li><strong>William Playfair (1801):</strong> ผู้ประดิษฐ์ <strong>Pie Chart</strong> ชิ้นแรกของโลก (รวมถึงบุกเบิกกราฟแท่งและกราฟเส้นเชิงเศรษฐกิจ)</li>
                <li><strong>John W. Tukey (1977):</strong> บิดาแห่ง <strong>Exploratory Data Analysis (EDA)</strong> ผู้คิดค้น <strong>Boxplot</strong> และเผยแพร่ <strong>Stem-and-Leaf Plot</strong></li>
                <li><strong>Edward Tufte:</strong> ปรมาจารย์ด้านการออกแบบข้อมูล ผู้บัญญัติศัพท์และสร้าง <strong>Sparkline</strong> (กราฟเส้นขนาดเล็กเท่าตัวอักษรแทรกในบรรทัดข้อความ)</li>
              </ul>
            </li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>3 ขั้นตอนความเข้าใจ (Andy Kirk)</th>
                  <th>คำถามในใจผู้ชม</th>
                  <th>ผู้มีบทบาทควบคุมหลัก</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Perceiving (การรับรู้ทางสายตา)</strong></td>
                  <td><em>"What do I see?"</em> (เห็นรูปทรง สี ขนาด จุดสูงสุด/ต่ำสุดอะไรบ้าง?)</td>
                  <td><strong>Visualiser Control</strong> (ผู้ออกแบบควบคุมได้โดยตรง)</td>
                </tr>
                <tr>
                  <td><strong>2. Interpreting (การตีความหมาย)</strong></td>
                  <td><em>"What does it mean?"</em> (ความสัมพันธ์ของตัวแปรแปลความหมายว่าอย่างไร?)</td>
                  <td>เชื่อมต่อระหว่างผู้ออกแบบกับความรู้บริบทของผู้ชม</td>
                </tr>
                <tr>
                  <td><strong>3. Comprehending (ความเข้าใจเชื่อมโยงตน)</strong></td>
                  <td><em>"What does it mean to me?"</em> (สิ่งนี้สำคัญและนำไปตัดสินใจทำอะไรต่อได้?)</td>
                  <td><strong>Viewer Control</strong> (ขึ้นกับประสบการณ์และเป้าหมายของผู้ชม)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 แยกความต่างคำว่า Graph vs. Plot vs. Chart (ออกสอบนิยามตรงตัว!):</strong>
            <ul>
              <li><strong>Graph:</strong> แสดงความสัมพันธ์โดยการ <strong>ลากเส้น (Line drawn)</strong> เช่น กราฟฟังก์ชันคณิตศาสตร์หรือข้อมูลต่อเนื่อง<br>
              <em>⚠️ กับดักข้อสอบ:</em> โหนดและเส้นเชื่อมแบบ <strong>Network "Graph" หรือ Tree</strong> ในวิชาวิทยาการคอมพิวเตอร์ ในทาง Data Visualization จัดอยู่ในหมวด <strong>Chart</strong> (ไม่ใช่ Graph)!</li>
              <li><strong>Plot:</strong> แสดงข้อมูลโดยการ <strong>ลงจุดพิกัด (Points marked)</strong> บนระบบพิกัด เช่น Scatter plot, Dot plot</li>
              <li><strong>Chart:</strong> การแสดงผลด้วย <strong>รูปทรงหรือสัญลักษณ์อื่นๆ ทั้งหมด</strong> เช่น แท่งสี่เหลี่ยม (Bar chart), ชิ้นวงกลม (Pie chart), แผนที่, แผนภาพโครงข่าย (Network/Tree diagrams), Pictographs</li>
            </ul>
          </div>
        `
      },
      {
        id: "m8-s2",
        title: "2. องค์ประกอบ 4 ประการ (4 Ingredients): Visual Cues, ระบบพิกัด & แผนที่, สเกล และ Context 5W1H",
        badge: "Concept",
        html: String.raw`
          <p>ทุกงานทัศนภาพข้อมูลประกอบด้วยวัตถุดิบพื้นฐาน 4 ส่วน (4 Components / Ingredients of Visualization):</p>
          <ol>
            <li><strong>1. Visual Cues (สัญญะทางสายตา):</strong> รหัสภาพที่ใช้แทนค่าข้อมูล เช่น ตำแหน่ง ความยาว มุม พื้นที่ สี รูปทรง</li>
            <li><strong>2. Coordinate System (ระบบพิกัดและการฉายแผนที่):</strong>
              <ul>
                <li><strong>Cartesian \((x, y)\):</strong> แกนตั้งฉากมาตรฐาน (กราฟแท่ง กราฟเส้น Scatter)</li>
                <li><strong>Polar \((r, \theta)\):</strong> พิกัดเชิงขั้วรัศมีและมุม (Pie, Donut, Sunburst, Radar chart)</li>
                <li><strong>Geographic \((\text{Latitude}, \text{Longitude})\) และการฉายแผนที่โลก 2 มิติ (Map Projections):</strong>
                  <ul>
                    <li><strong>Mercator Projection:</strong> รักษามุมและรูปร่างเฉพาะที่ (เหมาะกับการเดินเรือ) แต่<strong>บิดเบือนพื้นที่ใกล้ขั้วโลกอย่างหนัก</strong> (ทำให้กรีนแลนด์ดูใหญ่พอๆ กับทวีปแอฟริกา ทั้งที่จริงเล็กกว่ามาก!)</li>
                    <li><strong>Sinusoidal Projection:</strong> รักษาสัดส่วนพื้นที่ถูกต้อง (<strong>Equal-area / Preserves area</strong>) แต่รูปร่างขอบแผนที่บิดโค้ง</li>
                    <li><strong>Robinson / Winkel Tripel Projection:</strong> แบบประนีประนอม (<strong>Compromise</strong>) สมดุลทั้งรูปร่างและขนาดพื้นที่ให้ดูสวยงามใกล้เคียงความจริง</li>
                  </ul>
                </li>
              </ul>
            </li>
            <li><strong>3. Scales (มาตราส่วนแกน):</strong>
              <ul>
                <li><strong>Linear Scale:</strong> ระยะห่างเท่ากันแทนผลต่างบวกลบที่เท่ากัน (\(10, 20, 30, 40\))</li>
                <li><strong>Logarithmic Scale:</strong> ระยะห่างเท่ากันแทน<strong>อัตราส่วนการคูณหรือเปอร์เซ็นต์การเปลี่ยนแปลง (% change)</strong> ที่เท่ากัน (\(1, 10, 100, 1000\)) ช่วย<strong>ยืดขยายค่าเล็กๆ ให้เห็นชัด และบีบอัดค่าที่พุ่งสูงมหาศาล</strong>ให้อยู่ในกราฟเดียวได้</li>
                <li>นอกจากนี้ยังมีสเกล <em>Categorical, Ordinal (มีลำดับ), Percent, และ Time</em></li>
              </ul>
            </li>
            <li><strong>4. Context (บริบท 5W1H):</strong> ตอบคำถาม <em>Who, How, What, When, Where, Why</em> ให้ครบถ้วน (ใครเก็บ เก็บอย่างไร เมื่อไร ที่ไหน ขนาดกลุ่มตัวอย่าง \(N\) เท่าไร เพราะกลุ่มตัวอย่างเล็กย่อมมีความคลาดเคลื่อน Margin of error สูงกว่า)</li>
          </ol>
        `
      },
      {
        id: "m8-s3",
        title: "3. ลำดับความแม่นยำ Visual Cues, Pie vs. Donut, Visual Integrity และ Infographics vs. Dashboards",
        badge: "Exam Trap",
        html: String.raw`
          <div class="formula-box">
            <strong>🔥 ลำดับความแม่นยำในการเปรียบเทียบค่าตัวเลขของสายตามนุษย์ (มากที่สุด → น้อยที่สุด ต้องท่องให้ขึ้นใจ!):</strong>
            \[ \textbf{1. Position} > \textbf{2. Length} > \textbf{3. Angle} > \textbf{4. Direction (Slope)} > \textbf{5. Area (2D)} > \textbf{6. Volume (3D)} > \textbf{7. Color Saturation} > \textbf{8. Color Hue} \]
            <p><em>(โดย Shapes / รูปทรง ใช้แยกกลุ่มหมวดหมู่ ไม่เหมาะกับการแทนปริมาณตัวเลข)</em></p>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>อันดับ</th>
                  <th>Visual Cue</th>
                  <th>ตัวอย่างกราฟที่ใช้สัญญะนี้เป็นหลัก</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>อันดับ 1 (แม่นที่สุด)</strong></td><td><strong>Position (ตำแหน่งเทียบแกนร่วม)</strong></td><td>Scatter plot, Dot plot</td></tr>
                <tr><td><strong>อันดับ 2</strong></td><td><strong>Length (ความยาว)</strong></td><td>Bar chart, Boxplot, <strong>Donut chart (Arc length)</strong></td></tr>
                <tr><td><strong>อันดับ 3</strong></td><td><strong>Angle (มุมที่จุดศูนย์กลาง)</strong></td><td><strong>Pie chart</strong></td></tr>
                <tr><td><strong>อันดับ 4</strong></td><td><strong>Direction / Slope (ทิศทางความชัน)</strong></td><td>Line graph (ดูอัตราการขึ้น/ลง)</td></tr>
                <tr><td><strong>อันดับ 5</strong></td><td><strong>Area (พื้นที่ 2 มิติ)</strong></td><td>Bubble chart, Treemap, Mosaic plot</td></tr>
                <tr><td><strong>อันดับ 6</strong></td><td><strong>Volume (ปริมาตร 3 มิติ)</strong></td><td>กราฟแท่ง/ทรงกลม 3 มิติ (หลีกเลี่ยงเพราะสายตาประเมินปริมาตรแย่มาก!)</td></tr>
                <tr><td><strong>อันดับ 7</strong></td><td><strong>Color Saturation (ความอิ่มตัว/ความเข้มสี)</strong></td><td>Choropleth map, Density Heatmap</td></tr>
                <tr><td><strong>อันดับ 8 (แย่ที่สุดเชิงปริมาณ)</strong></td><td><strong>Color Hue (เฉดสี เช่น แดง เขียว น้ำเงิน)</strong></td><td>เหมาะใช้แยกหมวดหมู่ (Nominal categories) มากกว่าเรียงลำดับตัวเลข</td></tr>
              </tbody>
            </table>
          </div>

          <div class="callout exam">
            <strong>🔥 3 ประเด็นยอดฮิตที่ออกสอบคู่กันเสมอ:</strong>
            <ol>
              <li><strong>Pie Chart vs. Donut Chart ใช้ Visual Cue ต่างกันอย่างไร?</strong><br>
              <strong>Pie Chart</strong> มนุษย์อ่านค่าจาก <strong>มุม (Angle)</strong> ที่จุดศูนย์กลาง ส่วน <strong>Donut Chart</strong> เจาะรูตรงกลางออก มนุษย์จึงเปลี่ยนมาอ่านค่าจาก <strong>ความยาวส่วนโค้ง (Arc Length)</strong> แทน!</li>
              <li><strong>กฎความซื่อสัตย์ทางสายตา (Visual Integrity Rules):</strong>
                <ul>
                  <li><strong>Bar Chart แกนตั้ง (Y-axis) ต้องเริ่มต้นที่ <code>0</code> เสมอ!</strong> เพราะคนวัดค่าจาก "ความยาวแท่ง" หากตัดฐานแกน Y เริ่มที่ 50 แท่งค่า 60 จะดูยาวเป็น 2 เท่าของแท่ง 55 อย่างบิดเบือน</li>
                  <li><strong>Pie Chart ผลรวมของทุกชิ้นส่วนต้องรวมกันได้ <code>100%</code> พอดีเสมอ!</strong> ห้ามนำหมวดหมู่ที่ซ้อนทับกัน (Multi-label) มาวาด Pie Chart เด็ดขาด</li>
                </ul>
              </li>
              <li><strong>Infographics vs. Dashboards:</strong>
                <ul>
                  <li><strong>Infographics:</strong> ออกแบบเพื่อ<strong>เล่าเรื่องราว (Storytelling)</strong> ให้ผู้บริหารหรือผู้อ่านทั่วไปเข้าใจประเด็นหลักได้ทันทีจากการมองปราดเดียว (<strong>Quick-glance</strong>) มักเป็นภาพนิ่งที่คัดประเด็นมาสรุปแล้ว</li>
                  <li><strong>Dashboards:</strong> เครื่องมือวิเคราะห์<strong>เชิงโต้ตอบหลายกราฟ (Interactive multi-chart tool)</strong> ให้ผู้ตัดสินใจในกระบวนการทำงานสามารถกดกรอง (Filter), จัดอันดับ (Rank), และสำรวจเจาะลึกหลายมิติด้วยตนเอง</li>
                </ul>
              </li>
            </ol>
          </div>
        `
      },
      {
        id: "m8-s4",
        title: "4. เจาะลึกกราฟการแจกแจง: Boxplot บนโค้งปกติ, Notched, Violin, Boxenplot, KDE & Swarmplot",
        badge: "Worked Example",
        html: String.raw`
          <div class="callout example">
            <strong>🧮 สัดส่วนพื้นที่ของ Boxplot เมื่อวางทาบกับโค้งการแจกแจงปกติ (Normal Distribution — ตัวเลขต้องเป๊ะ!):</strong>
            <ul>
              <li><strong>กล่องกลาง IQR (<code>Q1</code> ถึง <code>Q3</code>, มีเส้น <code>Median / Q2</code> อยู่ตรงกลาง):</strong> ครอบคลุมข้อมูลตรงกลาง <strong><code>50%</code></strong> (\(\pm 0.6745\sigma\))</li>
              <li><strong>หนวดซ้าย (Left Whisker: <code>Q1 - 1.5×IQR</code> ถึง <code>Q1</code>):</strong> ครอบคลุมข้อมูล <strong><code>24.65%</code></strong></li>
              <li><strong>หนวดขวา (Right Whisker: <code>Q3</code> ถึง <code>Q3 + 1.5×IQR</code>):</strong> ครอบคลุมข้อมูล <strong><code>24.65%</code></strong> (รวมในกล่อง + สองหนวด = \(50\% + 49.30\% = 99.30\%\))</li>
              <li><strong>จุดนอกเกณฑ์ (Outliers ที่อยู่นอกระยะ <code>1.5×IQR</code> ทั้งสองหาง):</strong> มีสัดส่วนรวม <strong><code>0.7%</code></strong> (แบ่งเป็นหางซ้าย <code>0.35%</code> + หางขวา <code>0.35%</code>)<br>
              <em>ตัวอย่างคำนวณในสไลด์:</em> หากสุ่มข้อมูลแจกแจงปกติมา \(N = 100{,}000\) จุด แม้ไม่มีข้อมูลเสียเลย Boxplot มาตรฐานก็จะแสดงจุด Outliers ออกมาถึง \(100{,}000 \times 0.007 = \mathbf{700\text{ จุด}}\)!</li>
            </ul>
          </div>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ชนิดกราฟการแจกแจง</th>
                  <th>กลไก &amp; เหตุผลที่ต้องเลือกใช้</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>1. Notched Boxplot</strong></td>
                  <td>หยักคอดเว้า (Notch) รอบเส้น Median เพื่อ<strong>ทดสอบนัยสำคัญทางสถิติคร่าวๆ ของความต่างค่ามัธยฐาน</strong>ระหว่างกลุ่ม (หากรอยบากของ 2 กล่องไม่ซ้อนทับกัน แปลว่า Median ต่างกันอย่างมีนัยสำคัญ)</td>
                </tr>
                <tr>
                  <td><strong>2. Violin Plot</strong></td>
                  <td>ผสาน <strong>Boxplot + กราฟความหนาแน่น KDE ตะแคงประกบสองข้าง</strong> แก้จุดบอดสำคัญของ Boxplot เพราะทำให้มองเห็น<strong>การแจกแจงหลายยอด (Multimodal / Bimodal peaks)</strong> ได้ชัดเจน!</td>
                </tr>
                <tr>
                  <td><strong>3. Boxenplot (Letter-Value Plot)</strong></td>
                  <td>ออกแบบมาเพื่อ <strong>ชุดข้อมูลขนาดใหญ่มหาศาล (Large datasets)</strong> โดยแบ่งครึ่งหางด้านนอกซ้ำๆ เป็นลำดับชั้น (<code>1/2, 1/4, 1/8, 1/16, ...</code> quantiles) ทำให้เห็นรูปร่างหางละเอียดแทนการพ่นจุด Outliers ปลอมๆ ออกมาหลายพันจุด</td>
                </tr>
                <tr>
                  <td><strong>4. KDE (Kernel Density Estimation)</strong></td>
                  <td>วางโค้งระฆังคว่ำ Gaussian เล็กๆ ทับบนจุดข้อมูลแต่ละจุดแล้ว<strong>บวกซ้อนกันเป็นเส้นโค้งความหนาแน่นต่อเนื่องเรียบเนียน</strong> (ไม่ต้องพึ่งการแบ่งช่อง Bin เหมือน Histogram)</td>
                </tr>
                <tr>
                  <td><strong>5. Rug Plot</strong></td>
                  <td>ขีดเส้นสั้นๆ 1 มิติเรียงตามแกน ณ ตำแหน่งข้อมูลจริงแต่ละตัว เปรียบเสมือน <strong><em>"Histogram ที่มีความกว้างช่อง Bin เท่ากับศูนย์"</em></strong></td>
                </tr>
                <tr>
                  <td><strong>6. Stem-and-Leaf Plot (Tukey)</strong></td>
                  <td>แบ่งหลักสิบเป็นลำต้น (Stem) และหลักหน่วยเป็นใบ (Leaf) ทำให้เห็น<strong>รูปร่างการแจกแจงไปพร้อมกับรักษาค่าตัวเลขจริงทุกหลักไว้ครบถ้วน</strong></td>
                </tr>
                <tr>
                  <td><strong>7. Dot Plot</strong></td>
                  <td>วางจุดซ้อนกันเป็นตั้งโดยไม่รวมกลุ่มเข้า Bin รักษาเอกลักษณ์แต่ละจุด เหมาะกับกลุ่มตัวอย่างขนาดเล็ก (\(N &lt; 20\text{–}30\))</td>
                </tr>
                <tr>
                  <td><strong>8. Stripplot vs. Swarmplot (Beeswarm)</strong></td>
                  <td>• <strong>Stripplot:</strong> สุ่มขยับจุดออกข้างเล็กน้อย (Random jitter) จุดยังอาจซ้อนทับกันได้บ้าง<br>• <strong>Swarmplot:</strong> จัดเรียงจุดชิดกันโดย<strong>ไม่ให้ซ้อนทับกันเลย 100% (Zero overlap)</strong> เห็นความหนาแน่นจริงแม่นยำ แต่<strong>ขยายขนาดไม่ได้ (Poor scalability)</strong> ถ้าข้อมูลมีหลายพันจุด</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m8-s5",
        title: "5. กราฟสัดส่วน ลำดับชั้น และการไหล (Mosaic vs. Spine, Treemap, Sunburst, Sankey, Ribbon, Pareto)",
        badge: "Concept",
        html: String.raw`
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ชื่อกราฟ</th>
                  <th>ลักษณะเด่น &amp; ความแตกต่างที่ข้อสอบชอบหลอก</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Mosaic Plot vs. Spine Plot</strong></td>
                  <td>• <strong>Mosaic Plot:</strong> แสดงความสัมพันธ์ของตัวแปรหมวดหมู่ <strong>\(\ge 2\) ตัวแปรขึ้นไป</strong> ทั้งความกว้างคอลัมน์และความสูงช่องแปรผันตามสัดส่วนจริง ทำให้ <strong>พื้นที่สี่เหลี่ยม (Tile area) \(\propto\) จำนวนนับของข้อมูล</strong><br>• <strong>Spine Plot:</strong> กรณีพิเศษของ Mosaic Plot สำหรับ <strong><code>2</code> ตัวแปรพอดี</strong> (เสมือนกราฟแท่งซ้อน 100% ที่ความกว้างของแต่ละแท่งแปรผันตามจำนวนรวมของหมวดหมู่นั้นและชิดติดกันไร้ช่องว่าง)</td>
                </tr>
                <tr>
                  <td><strong>Treemap vs. Sunburst Chart</strong></td>
                  <td>ใช้แสดงข้อมูลลำดับชั้น (Hierarchical part-to-whole) ทั้งคู่:<br>• <strong>Treemap:</strong> ใช้<strong>สี่เหลี่ยมผืนผ้าซ้อนกัน (Nested rectangles)</strong> โดย <strong>พื้นที่ = ปริมาณ</strong> (เช่น มูลค่าตลาดหุ้น Market Cap) และ <strong>สี = ตัวแปรที่ 2</strong> (เช่น % หุ้นบวกเขียว/ลบแดง) รองรับข้อมูลได้หลายพันรายการในพื้นที่จำกัด<br>• <strong>Sunburst Chart:</strong> วงแหวนรัศมีหลายชั้น (Multi-level radial pie) วงในสุดคือราก (Root) แผ่ออกสู่วงนอกตามลำดับชั้นย่อย</td>
                </tr>
                <tr>
                  <td><strong>Sankey Diagram vs. Ribbon Chart</strong></td>
                  <td>• <strong>Sankey Diagram:</strong> แผนภาพการไหลระหว่างขั้นตอน (Flow between stages) โดย <strong>ความกว้างของแถบสายน้ำ/ลูกศร \(\propto\) ปริมาณการไหล</strong> (เช่น พลังงาน งบประมาณ เส้นทางผู้ใช้)<br>• <strong>Ribbon Chart:</strong> แถบริบบิ้นไขว้สลับตำแหน่งตามเวลา แสดงทั้ง<strong>สัดส่วนและอันดับ (Rank changes)</strong> โดยหมวดหมู่ที่ขึ้นอันดับ 1 ในช่วงเวลานั้นจะสลับขึ้นไปอยู่บนสุดเสมอ</td>
                </tr>
                <tr>
                  <td><strong>Pareto Chart</strong></td>
                  <td>ผสาน <strong>กราฟแท่งเรียงความถี่จากมากไปน้อย (แกนซ้าย) + กราฟเส้นเปอร์เซ็นต์สะสม <code>0–100%</code> (แกนขวา)</strong> ใช้จัดลำดับความสำคัญแก้ไขต้นเหตุปัญหาหลักตามกฎ 80/20</td>
                </tr>
                <tr>
                  <td><strong>Waterfall Chart</strong></td>
                  <td>แท่งลอยต่อเนื่องแสดงค่าบวก (<code>+</code> เพิ่มขึ้น) และค่าลบ (<code>-</code> หักออก) ทีละรายการ เพื่อเชื่อมจากยอดตั้งต้นไปสู่ผลลัพธ์สุทธิ (เช่น รายได้หักต้นทุนต่างๆ สู่กำไรสุทธิ)</td>
                </tr>
                <tr>
                  <td><strong>Funnel Chart</strong></td>
                  <td>แท่งทรงกรวยแคบลงตามลำดับขั้นตอนกระบวนการ ใช้หา<strong>อัตราการหลุดร่วง (Drop-offs) และจุดคอขวด (Bottlenecks)</strong> เช่น Sales pipeline หรือขั้นตอนสมัครซื้อสินค้า</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m8-s6",
        title: "6. คลังกราฟหลายตัวแปร ความสัมพันธ์ แผนที่ ข้อความ และการเงิน (ครบทุกชนิดในสไลด์!)",
        badge: "Concept",
        html: String.raw`
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>กลุ่มการใช้งาน</th>
                  <th>ชื่อกราฟ</th>
                  <th>นิยามจำแม่นสำหรับทำข้อสอบ</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td rowspan="4"><strong>แก้ปัญหาจุดทับกันแน่น (Over-plotting) &amp; Bivariate</strong></td>
                  <td><strong>2D Histogram / Density Heatmap</strong></td>
                  <td>แบ่งระนาบ \((x, y)\) เป็นช่องสี่เหลี่ยมย่อยแล้วระบายสีตามจำนวนจุดที่ตกในช่อง <strong>แก้ปัญหา Over-plotting</strong> ใน Scatter plot ที่มีข้อมูลหนาแน่นนับแสนจุด</td>
                </tr>
                <tr>
                  <td><strong>Hexbin Plot</strong></td>
                  <td>เหมือน 2D Histogram แต่เปลี่ยนช่องรับข้อมูลเป็น<strong>รูปหกเหลี่ยมรังผึ้ง (Hexagons)</strong> ลดอคติทางสายตาตามแนวแกนตั้ง/นอน</td>
                </tr>
                <tr>
                  <td><strong>Jointplot</strong></td>
                  <td>กราฟตรงกลางแสดงความสัมพันธ์ 2 ตัวแปร (Scatter / Hexbin / 2D KDE) พร้อมแปะ<strong>กราฟการแจกแจงเดี่ยว (Marginal distributions: Histogram/KDE) ไว้ที่ขอบด้านบนและด้านขวา</strong></td>
                </tr>
                <tr>
                  <td><strong>Correlogram / Pairplot</strong></td>
                  <td>เมทริกซ์ขนาด \(p \times p\) ของทุกคู่ตัวแปร: ช่องนอกแนวทแยงเป็น Scatter plots ส่วน<strong>แนวทแยงมุมหลักเป็น Histogram หรือ KDE</strong> ของตัวแปรนั้นๆ</td>
                </tr>
                <tr>
                  <td rowspan="2"><strong>การจัดกลุ่มเชิงลำดับชั้น</strong></td>
                  <td><strong>Dendrogram</strong></td>
                  <td>แผนภาพต้นไม้แสดงลำดับการรวมกลุ่มตามความคล้ายคลึง เป็น<strong>ผลลัพธ์โดยตรงของ Hierarchical Clustering</strong></td>
                </tr>
                <tr>
                  <td><strong>Cluster Map</strong></td>
                  <td><strong>Heatmap 2 มิติ + Dendrograms ประกบทั้งแนวแถวและแนวคอลัมน์</strong> เพื่อสลับจัดเรียงแถว/คอลัมน์ที่มีรูปแบบคล้ายกันมาอยู่ติดกันอัตโนมัติ</td>
                </tr>
                <tr>
                  <td rowspan="3"><strong>หลายตัวแปร &amp; สัดส่วน 3 แกน</strong></td>
                  <td><strong>Bubble Chart / Bubble Map</strong></td>
                  <td>Scatter plot หรือแผนที่ที่เพิ่ม<strong>ตัวแปรตัวเลขตัวที่ 3 ด้วยขนาดพื้นที่วงกลม (Marker size)</strong> (และอาจเพิ่มตัวแปรที่ 4 ด้วยสี)</td>
                </tr>
                <tr>
                  <td><strong>Radar / Spider / Star / Radial Chart</strong></td>
                  <td>แกนหลายตัวแปรกางออกจากจุดศูนย์กลางเป็นวงกลม เริ่มอ่านจากตำแหน่ง <strong>12 นาฬิกาวนตามเข็มนาฬิกา (12 o'clock clockwise)</strong> ยิ่งใกล้จุดศูนย์กลางค่ายิ่งต่ำ ยิ่งห่างออกรอบนอกค่ายิ่งสูง</td>
                </tr>
                <tr>
                  <td><strong>Ternary Plot</strong></td>
                  <td>พล็อตสัดส่วนของ <strong>3 ตัวแปรที่บวกกันได้ค่าคงที่ (เช่น <code>1.0</code> หรือ <code>100%</code>)</strong> ลงบนรูปสามเหลี่ยมด้านเท่า (เช่น สัดส่วนดินทราย-ดินร่วน-ดินเหนียว)</td>
                </tr>
                <tr>
                  <td rowspan="3"><strong>แผนที่ ข้อความ &amp; เส้นย่อ</strong></td>
                  <td><strong>Choropleth Map</strong></td>
                  <td>แผนที่ภูมิศาสตร์ที่ระบายสีพื้นที่จังหวัด/ประเทศตามค่าสถิติรวม (<em>"Quantity in area"</em> เช่น อัตราส่วน ความหนาแน่นประชากร รายได้เฉลี่ย)</td>
                </tr>
                <tr>
                  <td><strong>Word Cloud</strong></td>
                  <td>กลุ่มคำศัพท์ที่<strong>ขนาดตัวอักษร (และสี) แปรผันตามความถี่ของคำ</strong>ที่ปรากฏในเอกสาร</td>
                </tr>
                <tr>
                  <td><strong>Sparkline (Tufte)</strong></td>
                  <td>กราฟเส้นขนาดจิ๋วเท่าคำศัพท์ (Word-sized inline trend line) ไร้แกนและตัวเลขกำกับ วางแทรกในประโยคหรือตารางเพื่อดูแนวโน้มฉับไว</td>
                </tr>
                <tr>
                  <td rowspan="2"><strong>ข้อมูลราคาหุ้น / การเงิน</strong></td>
                  <td><strong>Candlestick Chart (กราฟแท่งเทียน)</strong></td>
                  <td>แสดง 4 ราคาใน 1 แท่ง: <strong>ตัวเทียนสี่เหลี่ยม = Open ถึง Close</strong>, <strong>ไส้เทียนบน-ล่าง (Wicks) = High ถึง Low</strong>; <strong>สีเขียว/โปร่ง = ราคาปิดสูงกว่าราคาเปิด (Close &gt; Open)</strong>, <strong>สีแดง/ทึบ = ราคาปิดต่ำกว่าราคาเปิด (Close &lt; Open)</strong></td>
                </tr>
                <tr>
                  <td><strong>OHLC Chart</strong></td>
                  <td>แสดง Open-High-Low-Close ด้วย<strong>เส้นตั้งยาว = High ถึง Low</strong> โดยมี<strong>ขีดสั้นด้านซ้าย = Open</strong> และ<strong>ขีดสั้นด้านขวา = Close</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: "m8-s7",
        title: "7. ตารางสรุปทางลัดเลือกกราฟใน 3 วินาที (Exam Rapid-Fire Cheat Sheet)",
        badge: "Exam Trap",
        html: String.raw`
          <div class="callout tip">
            <strong>💡 เจอคีย์เวิร์ดนี้ในโจทย์ อ.พรชัย กาคำตอบได้ทันที:</strong>
            <ul>
              <li><em>"รักษารูปร่างการแจกแจงพร้อมเก็บค่าตัวเลขทุกหลักไว้ครบ"</em> → <strong>Stem-and-Leaf Plot</strong></li>
              <li><em>"แก้ปัญหาจุดทับกันแน่น (Over-plotting) ใน Scatter plot 2 มิติ"</em> → <strong>2D Histogram / Density Heatmap</strong> หรือ <strong>Hexbin Plot</strong></li>
              <li><em>"ดูการแจกแจงพร้อมเห็นว่าข้อมูลมี 2 ยอด (Bimodal / Multimodal) หรือไม่"</em> → <strong>Violin Plot</strong></li>
              <li><em>"ข้อมูลขนาดใหญ่มาก อยากเห็นหางการแจกแจงละเอียดแทนจุด Outliers นับพันจุด"</em> → <strong>Boxenplot (Letter-Value Plot)</strong></li>
              <li><em>"วางจุดข้อมูลทุกตัวโดยห้ามทับกันเลย (Zero overlap)"</em> → <strong>Swarmplot / Beeswarm</strong></li>
              <li><em>"ตัวแปรหมวดหมู่ \(\ge 2\) ตัว พื้นที่สี่เหลี่ยมแทนจำนวนนับ"</em> → <strong>Mosaic Plot</strong> (ถ้าบังคับ 2 ตัวแปรพอดีแบบแท่งซ้อนไร้ช่องว่าง → <strong>Spine Plot</strong>)</li>
              <li><em>"สัดส่วน 3 ตัวแปรรวมกันได้ 100% บนสามเหลี่ยมด้านเท่า"</em> → <strong>Ternary Plot</strong></li>
              <li><em>"จัดลำดับแก้ไขปัญหาหลัก แท่งเรียงมากไปน้อย + เส้นสะสม 100%"</em> → <strong>Pareto Chart</strong></li>
              <li><em>"การไหลระหว่างขั้นตอนที่ความกว้างแถบแทนปริมาณ"</em> → <strong>Sankey Diagram</strong> (ถ้าเน้นการสลับอันดับ Rank ตามเวลา → <strong>Ribbon Chart</strong>)</li>
              <li><em>"ผลลัพธ์ต้นไม้จาก Hierarchical Clustering"</em> → <strong>Dendrogram</strong> (ถ้านำไปประกบ Heatmap ทั้งแถวและคอลัมน์ → <strong>Cluster Map</strong>)</li>
            </ul>
          </div>
        `
      }
    ]
  }
);
