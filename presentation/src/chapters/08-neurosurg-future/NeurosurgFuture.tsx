import type { ChapterStepProps } from "../../registry/types";
import "./NeurosurgFuture.css";

export default function NeurosurgFuture({ step }: ChapterStepProps) {
  if (step === 0) return <Step1Intro />;
  if (step === 1) return <Step2VRAR />;
  if (step === 2) return <Step3TrainingVsClinical />;
  if (step === 3) return <Step4EndoRobot />;
  if (step === 4) return <Step5DBS />;
  if (step === 5) return <Step6TumorClass />;
  return <Step7Genomic />;
}

function Corners() {
  return (
    <>
      <div className="nf-corner nf-corner--tl">+</div>
      <div className="nf-corner nf-corner--tr">+</div>
      <div className="nf-corner nf-corner--bl">+</div>
      <div className="nf-corner nf-corner--br">+</div>
    </>
  );
}

/* ── Step 1 intro ── */
function Step1Intro() {
  return (
    <div className="nf-scene nf-scene--intro">
      <Corners />
      <div className="nf-intro">
        <div className="nf-intro__tick nf-mono">CHAPTER · 08 / RESEARCH FRONTIER</div>
        <div className="nf-intro__big">
          <span className="nf-mono nf-intro__big-mono">RESEARCH</span>
          <span className="nf-intro__big-gt">{">"}</span>
          <span className="nf-mono nf-intro__big-mono nf-intro__big-mono--mute">COMMERCIAL</span>
        </div>
        <div className="nf-intro__cn">研究端跑得比商業化快</div>
        <hr className="rule nf-intro__rule" />
        <div className="nf-intro__badge">
          <span className="nf-mono nf-intro__badge-mono">NEUROSURG</span>
          <span className="nf-intro__badge-cn">最前沿的科</span>
        </div>
      </div>
    </div>
  );
}

/* ── Step 2 VR/AR ── */
function Step2VRAR() {
  return (
    <div className="nf-scene nf-scene--vrar">
      <Corners />

      <div className="nf-vrar__head">
        <span className="nf-mono nf-vrar__topic">VR / AR · PRE-OP REHEARSAL</span>
        <span className="nf-mono nf-vrar__src">Durrani et al. · World Neurosurg 2022</span>
      </div>

      <div className="nf-vrar__split">
        <div className="nf-vrar__panel">
          <div className="nf-mono nf-vrar__panel-tag">SURGICAL FIELD</div>
          <BrainScene overlay={false} />
        </div>
        <div className="nf-vrar__plus nf-mono">+</div>
        <div className="nf-vrar__panel nf-vrar__panel--ar">
          <div className="nf-mono nf-vrar__panel-tag nf-vrar__panel-tag--ar">AR · 3D OVERLAY</div>
          <BrainScene overlay />
        </div>
      </div>

      <div className="nf-vrar__foot">
        深部腫瘤切除術前先在 VR 模擬一遍 — 路徑、避開區域、預期阻力
      </div>
    </div>
  );
}

function BrainScene({ overlay }: { overlay: boolean }) {
  return (
    <svg viewBox="0 0 360 260" width="360" height="260" aria-hidden="true">
      <defs>
        <pattern id="nf-tex" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.5" fill="var(--text-faint)" />
        </pattern>
      </defs>
      <rect x="6" y="6" width="348" height="248" fill="var(--surface-2)" stroke={overlay ? "var(--accent)" : "var(--text-2)"} strokeWidth="2" />
      <rect x="6" y="6" width="348" height="248" fill="url(#nf-tex)" />

      {/* brain shape (always shown) */}
      <path
        d="M 90 130 C 90 70, 180 50, 240 60 C 290 75, 310 130, 300 180 C 280 220, 220 230, 170 220 C 120 210, 90 180, 90 130 Z"
        fill="var(--surface)"
        stroke="var(--text-2)"
        strokeWidth="2"
        strokeDasharray={overlay ? "0" : "4 4"}
      />

      {overlay && (
        <>
          {/* 3D wireframe overlay */}
          <ellipse cx="200" cy="140" rx="110" ry="85" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 3" />
          <ellipse cx="200" cy="140" rx="110" ry="42" fill="none" stroke="var(--accent-soft)" strokeWidth="1" strokeDasharray="2 4" />
          <ellipse cx="200" cy="140" rx="42" ry="85" fill="none" stroke="var(--accent-soft)" strokeWidth="1" strokeDasharray="2 4" />
          {/* tumor target */}
          <g transform="translate(240 150)">
            <circle r="16" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
            <circle r="5" fill="var(--accent)" />
          </g>
          {/* trajectory */}
          <line x1="290" y1="40" x2="240" y2="150" stroke="var(--accent)" strokeWidth="2.5" />
          <circle cx="290" cy="40" r="4" fill="var(--accent)" />
          <text x="80" y="42" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.18em">
            REHEARSAL
          </text>
        </>
      )}

      {!overlay && (
        <text x="180" y="40" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.18em">
          RAW VIEW
        </text>
      )}
    </svg>
  );
}

/* ── Step 3 training vs clinical ── */
function Step3TrainingVsClinical() {
  return (
    <div className="nf-scene nf-scene--tvc">
      <Corners />

      <div className="nf-tvc__head nf-mono">DEPLOYMENT STATUS · 2026</div>

      <div className="nf-tvc__body">
        <div className="nf-tvc__col nf-tvc__col--ok">
          <div className="nf-tvc__check">✓</div>
          <div className="nf-mono nf-tvc__col-mono">TRAINING</div>
          <div className="nf-tvc__col-cn">培訓場景</div>
          <ul className="nf-tvc__list">
            <li>住院醫師 / fellow 訓練</li>
            <li>術前 mental rehearsal</li>
            <li>解剖學習平台</li>
          </ul>
        </div>

        <div className="nf-tvc__divider" />

        <div className="nf-tvc__col nf-tvc__col--wait">
          <div className="nf-tvc__hourglass">⏳</div>
          <div className="nf-mono nf-tvc__col-mono nf-tvc__col-mono--mute">CLINICAL · OR</div>
          <div className="nf-tvc__col-cn">臨床手術房</div>
          <ul className="nf-tvc__list nf-tvc__list--mute">
            <li>技術成熟度 — 待</li>
            <li>硬體成本 — 待</li>
            <li>法規 / 認證 — 待</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── Step 4 endoscope robot ── */
function Step4EndoRobot() {
  return (
    <div className="nf-scene nf-scene--endo">
      <Corners />

      <div className="nf-endo__head">
        <span className="nf-mono nf-endo__topic">MINIMALLY-INVASIVE · ENDOSCOPIC ROBOT</span>
        <span className="nf-mono nf-endo__src">Dagnino et al. · IJIRA 2024</span>
      </div>

      <div className="nf-endo__body">
        <div className="nf-endo__visual">
          <EndoSchematic />
        </div>

        <div className="nf-endo__cmp">
          <div className="nf-endo__row">
            <div className="nf-mono nf-endo__row-tag">FREE-HAND</div>
            <ShakyLine shaky />
            <div className="nf-endo__row-cap">human tremor · error-prone</div>
          </div>
          <div className="nf-endo__row nf-endo__row--robot">
            <div className="nf-mono nf-endo__row-tag nf-endo__row-tag--accent">ROBOT-ASSISTED</div>
            <ShakyLine shaky={false} />
            <div className="nf-endo__row-cap nf-endo__row-cap--accent">stabilized · sub-mm precision</div>
          </div>
        </div>
      </div>

      <div className="nf-endo__warn">
        <span className="nf-mono nf-endo__warn-mono">⚠ COST · LEARNING-CURVE</span>
        <span className="nf-endo__warn-cn">成本高 · 操作門檻高</span>
      </div>
    </div>
  );
}

function EndoSchematic() {
  return (
    <svg viewBox="0 0 280 240" width="280" height="240" aria-hidden="true">
      {/* skull outline */}
      <path
        d="M 80 130 C 70 70, 130 50, 180 60 C 220 75, 230 130, 220 170 C 200 200, 130 200, 100 180 C 80 165, 80 145, 80 130 Z"
        fill="var(--surface-2)"
        stroke="var(--text-2)"
        strokeWidth="2"
        strokeDasharray="4 4"
      />
      {/* burr hole */}
      <circle cx="200" cy="80" r="8" fill="var(--shell)" stroke="var(--accent)" strokeWidth="2" />
      {/* endoscope shaft */}
      <line x1="250" y1="30" x2="200" y2="80" stroke="var(--accent)" strokeWidth="6" />
      <line x1="200" y1="80" x2="160" y2="150" stroke="var(--accent)" strokeWidth="5" />
      <circle cx="160" cy="150" r="6" fill="var(--accent)" />
      {/* view cone */}
      <path
        d="M 160 150 L 130 200 L 190 200 Z"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="2 3"
      />
      {/* label */}
      <text x="248" y="22" textAnchor="end" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="0.16em">
        ENDOSCOPE
      </text>
    </svg>
  );
}

function ShakyLine({ shaky }: { shaky: boolean }) {
  if (shaky) {
    return (
      <svg viewBox="0 0 260 60" width="260" height="60" aria-hidden="true">
        <polyline
          points="10,30 30,22 50,38 70,18 90,42 110,24 130,36 150,22 170,40 190,20 210,34 230,28 250,32"
          fill="none"
          stroke="var(--text-2)"
          strokeWidth="2.5"
        />
        <text x="10" y="56" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">σ ≈ 8mm</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 60" width="260" height="60" aria-hidden="true">
      <line x1="10" y1="30" x2="250" y2="30" stroke="var(--accent)" strokeWidth="2.5" />
      {[40, 80, 120, 160, 200, 240].map((x) => (
        <circle key={x} cx={x} cy="30" r="3" fill="var(--accent)" />
      ))}
      <text x="10" y="56" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">σ {"< 1mm"}</text>
    </svg>
  );
}

/* ── Step 5 DBS ── */
function Step5DBS() {
  return (
    <div className="nf-scene nf-scene--dbs">
      <Corners />

      <div className="nf-dbs__head">
        <span className="nf-mono nf-dbs__topic">DBS + AI · CLOSED-LOOP STIMULATION</span>
        <span className="nf-mono nf-dbs__src">article §3</span>
      </div>

      <div className="nf-dbs__body">
        <div className="nf-dbs__art">
          <svg viewBox="0 0 320 320" width="320" height="320" aria-hidden="true">
            {/* skull sagittal */}
            <path
              d="M 80 180 C 60 120, 130 50, 200 60 C 270 70, 280 140, 270 200 C 250 250, 180 260, 130 240 C 100 220, 80 200, 80 180 Z"
              fill="var(--surface-2)"
              stroke="var(--text-2)"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            {/* DBS electrode */}
            <line x1="220" y1="30" x2="180" y2="180" stroke="var(--accent)" strokeWidth="4" />
            <circle cx="220" cy="30" r="6" fill="var(--accent)" />
            {/* electrode contacts */}
            {[170, 158, 146, 134].map((y, i) => (
              <circle key={i} cx={177 + i * 0.6} cy={y} r="3" fill="var(--accent)" />
            ))}
            {/* target nucleus */}
            <ellipse cx="180" cy="180" rx="18" ry="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
            <text x="200" y="184" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="11">STN</text>
          </svg>
        </div>

        <div className="nf-dbs__panel">
          <div className="nf-dbs__panel-row">
            <div className="nf-mono nf-dbs__panel-tag">NEURAL FB</div>
            <svg viewBox="0 0 280 60" width="280" height="60" aria-hidden="true">
              {[...Array(28)].map((_, i) => {
                const h = 8 + Math.abs(Math.sin(i * 0.6 + i / 8)) * 32;
                return (
                  <line
                    key={i}
                    x1={10 + i * 9}
                    y1={30 - h / 2}
                    x2={10 + i * 9}
                    y2={30 + h / 2}
                    stroke="var(--accent)"
                    strokeWidth="2"
                  />
                );
              })}
            </svg>
          </div>

          <div className="nf-dbs__panel-row">
            <div className="nf-mono nf-dbs__panel-tag">AUTO TUNE</div>
            <div className="nf-dbs__tune">
              <div className="nf-dbs__tune-row">
                <span className="nf-mono nf-dbs__tune-label">amplitude</span>
                <div className="nf-dbs__tune-bar">
                  <div className="nf-dbs__tune-fill" style={{ width: "62%" }} />
                </div>
                <span className="nf-mono nf-dbs__tune-val">2.3 mA</span>
              </div>
              <div className="nf-dbs__tune-row">
                <span className="nf-mono nf-dbs__tune-label">frequency</span>
                <div className="nf-dbs__tune-bar">
                  <div className="nf-dbs__tune-fill" style={{ width: "84%" }} />
                </div>
                <span className="nf-mono nf-dbs__tune-val">130 Hz</span>
              </div>
            </div>
          </div>

          <div className="nf-dbs__targets">
            <div className="nf-dbs__target card">Parkinson</div>
            <div className="nf-dbs__target card">Epilepsy</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 6 tumor classification ── */
const TUMOR_CELLS = [
  { label: "GBM", grade: 4 },
  { label: "AA", grade: 3 },
  { label: "DA", grade: 2 },
  { label: "PA", grade: 1 },
  { label: "MEN", grade: 1 },
  { label: "MET", grade: 4 },
  { label: "OLIG", grade: 2 },
  { label: "EPN", grade: 2 },
];

function Step6TumorClass() {
  return (
    <div className="nf-scene nf-scene--tumor">
      <Corners />

      <div className="nf-tum__head">
        <span className="nf-mono nf-tum__topic">DL · TUMOR CLASSIFICATION + GRADING</span>
        <span className="nf-mono nf-tum__src">Khalighi et al. · npj Precis Oncol 2024</span>
      </div>

      <div className="nf-tum__body">
        <div className="nf-tum__input">
          <svg viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
            <rect x="10" y="10" width="180" height="180" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="2" />
            <ellipse cx="100" cy="100" rx="60" ry="70" fill="none" stroke="var(--text-2)" strokeWidth="1.5" strokeDasharray="3 3" />
            <path
              d="M 70 80 Q 120 70, 130 110 Q 125 140, 90 130 Q 65 115, 70 80 Z"
              fill="#e85a5a44"
              stroke="#e85a5a"
              strokeWidth="2"
            />
            <text x="100" y="186" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">MRI · T1+C</text>
          </svg>
        </div>

        <svg className="nf-tum__pipe" viewBox="0 0 80 40" width="80" height="40" aria-hidden="true">
          <line x1="4" y1="20" x2="64" y2="20" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 4" />
          <polyline points="60,12 72,20 60,28" fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>

        <div className="nf-tum__grid">
          {TUMOR_CELLS.map((c, i) => (
            <div
              key={c.label}
              className={`nf-tum__cell nf-tum__cell--g${c.grade}`}
              style={{ animationDelay: `${200 + i * 90}ms` }}
            >
              <span className="nf-mono nf-tum__cell-label">{c.label}</span>
              <span className="nf-mono nf-tum__cell-grade">G{c.grade}</span>
            </div>
          ))}
        </div>

        <div className="nf-tum__scale">
          <span className="nf-mono nf-tum__scale-mono">MALIGNANCY</span>
          <div className="nf-tum__scale-bar">
            <span className="nf-mono nf-tum__scale-tick">G1</span>
            <span className="nf-mono nf-tum__scale-tick">G2</span>
            <span className="nf-mono nf-tum__scale-tick">G3</span>
            <span className="nf-mono nf-tum__scale-tick">G4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 7 genomic + personalized ── */
function Step7Genomic() {
  return (
    <div className="nf-scene nf-scene--gen">
      <Corners />

      <div className="nf-gen__head">
        <span className="nf-mono nf-gen__topic">GENOMICS + AI · PRECISION MEDICINE</span>
        <span className="nf-mono nf-gen__src">Philip et al. · Life 2023</span>
      </div>

      <div className="nf-gen__pipeline">
        <div className="nf-gen__stage">
          <DNAHelix />
          <div className="nf-mono nf-gen__stage-mono">GENOMICS</div>
          <div className="nf-gen__stage-cn">基因組學資料</div>
        </div>

        <div className="nf-gen__op nf-mono">+</div>

        <div className="nf-gen__stage">
          <DLBoxStage />
          <div className="nf-mono nf-gen__stage-mono">DL MODEL</div>
          <div className="nf-gen__stage-cn">深度學習</div>
        </div>

        <div className="nf-gen__op nf-mono">→</div>

        <div className="nf-gen__stage">
          <DrugMolecule />
          <div className="nf-mono nf-gen__stage-mono">DRUG RESPONSE</div>
          <div className="nf-gen__stage-cn">藥物反應預測</div>
        </div>
      </div>

      <div className="nf-gen__hero">
        <div className="nf-mono nf-gen__hero-mono">ENTRY · POINT</div>
        <div className="nf-gen__hero-cn">
          個人化治療的<span className="nf-gen__hero-cn-accent">入口</span>就在這
        </div>
      </div>
    </div>
  );
}

function DNAHelix() {
  return (
    <svg viewBox="0 0 140 200" width="140" height="200" aria-hidden="true">
      <g stroke="var(--accent)" strokeWidth="2.5" fill="none">
        <path d="M 30 10 Q 110 50, 30 90 Q 110 130, 30 170 L 30 190" />
        <path d="M 110 10 Q 30 50, 110 90 Q 30 130, 110 170 L 110 190" />
      </g>
      {/* base pairs */}
      {[20, 40, 60, 80, 100, 120, 140, 160].map((y, i) => {
        const offset = Math.sin((y - 20) / 30) * 35;
        return (
          <line
            key={y}
            x1={70 - offset}
            y1={y}
            x2={70 + offset}
            y2={y}
            stroke={i % 2 === 0 ? "var(--accent)" : "var(--text-2)"}
            strokeWidth="2"
            opacity="0.7"
          />
        );
      })}
    </svg>
  );
}

function DLBoxStage() {
  return (
    <svg viewBox="0 0 140 200" width="140" height="200" aria-hidden="true">
      {[0, 1, 2].map((col) =>
        [0, 1, 2, 3].map((row) => (
          <circle
            key={`${col}-${row}`}
            cx={30 + col * 40}
            cy={40 + row * 35}
            r="6"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="2"
          />
        )),
      )}
      {[0, 1].map((col) =>
        [0, 1, 2, 3].map((from) =>
          [0, 1, 2, 3].map((to) => (
            <line
              key={`${col}-${from}-${to}`}
              x1={30 + col * 40}
              y1={40 + from * 35}
              x2={30 + (col + 1) * 40}
              y2={40 + to * 35}
              stroke="var(--accent-soft)"
              strokeWidth="0.8"
            />
          )),
        ),
      )}
    </svg>
  );
}

function DrugMolecule() {
  return (
    <svg viewBox="0 0 160 200" width="160" height="200" aria-hidden="true">
      {/* hex ring */}
      <g stroke="var(--accent)" strokeWidth="2" fill="none">
        <polygon points="80,40 110,55 110,90 80,105 50,90 50,55" />
        <polygon points="80,105 110,90 138,107 138,142 110,158 80,142" />
      </g>
      {/* atoms */}
      {[
        [80, 40],
        [110, 55],
        [110, 90],
        [80, 105],
        [50, 90],
        [50, 55],
        [110, 158],
        [138, 142],
        [138, 107],
        [80, 142],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill="var(--accent)" />
      ))}
      <line x1="80" y1="40" x2="80" y2="20" stroke="var(--accent)" strokeWidth="2" />
      <text x="80" y="14" textAnchor="middle" fill="var(--accent)" fontFamily="var(--font-mono)" fontSize="10">R</text>
    </svg>
  );
}
