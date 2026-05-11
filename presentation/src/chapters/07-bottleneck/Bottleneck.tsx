import type { ChapterStepProps } from "../../registry/types";
import "./Bottleneck.css";

type WallId = 1 | 2 | 3 | 4;
type WallState = "future" | "active" | "past";

const WALLS: { id: WallId; mono: string; cn: string }[] = [
  { id: 1, mono: "PRIVACY", cn: "資料隱私" },
  { id: 2, mono: "EXPLAIN", cn: "解釋性" },
  { id: 3, mono: "COMPUTE", cn: "算力" },
  { id: 4, mono: "ACCOUNT", cn: "責任歸屬" },
];

function activeWallForStep(step: number): WallId | null {
  if (step === 0) return null;
  if (step === 1 || step === 2) return 1;
  if (step === 3 || step === 4) return 2;
  if (step === 5) return 3;
  if (step === 6) return 4;
  return null; // step 7 = closer
}

function wallState(step: number, id: WallId): WallState {
  const active = activeWallForStep(step);
  if (active === null) {
    // intro (step 0) all future; closer (step 7) all past
    return step === 7 ? "past" : "future";
  }
  if (id === active) return "active";
  if (id < active) return "past";
  return "future";
}

export default function Bottleneck({ step }: ChapterStepProps) {
  return (
    <div className="bn-scene">
      <div className="bn-corner bn-corner--tl">+</div>
      <div className="bn-corner bn-corner--tr">+</div>
      <div className="bn-corner bn-corner--bl">+</div>
      <div className="bn-corner bn-corner--br">+</div>

      <WallRow step={step} />

      <div className="bn-body">
        {step === 0 && <Step1Intro />}
        {step === 1 && <Step2Privacy />}
        {step === 2 && <Step3CrossHospital />}
        {step === 3 && <Step4Blackbox />}
        {step === 4 && <Step5HumanVsAI />}
        {step === 5 && <Step6Compute />}
        {step === 6 && <Step7Account />}
        {step === 7 && <Step8Closer />}
      </div>
    </div>
  );
}

function WallRow({ step }: { step: number }) {
  return (
    <div className="bn-walls">
      {WALLS.map((w) => {
        const state = wallState(step, w.id);
        return (
          <div key={w.id} className={`bn-wall bn-wall--${state}`}>
            <span className="bn-mono bn-wall__num">0{w.id}</span>
            <span className="bn-mono bn-wall__mono">{w.mono}</span>
            <span className="bn-wall__cn">{w.cn}</span>
            <div className="bn-wall__bar" />
          </div>
        );
      })}
    </div>
  );
}

/* ── Step 1 intro ── */
function Step1Intro() {
  return (
    <div className="bn-intro">
      <div className="bn-intro__hook">聽起來很神</div>
      <div className="bn-intro__but">
        <span className="bn-mono bn-intro__but-mono">BUT</span>
        <span className="bn-intro__but-cn">AI 在手術房有</span>
      </div>
      <div className="bn-intro__hero">
        <span className="bn-intro__hero-num hero-num">4</span>
        <span className="bn-mono bn-intro__hero-unit">WALLS</span>
        <span className="bn-intro__hero-cn">道牆</span>
      </div>
    </div>
  );
}

/* ── Step 2 privacy primary ── */
function Step2Privacy() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 01</span>
        <span className="bn-wallbody__title">資料隱私 · DATA PRIVACY</span>
      </div>
      <div className="bn-priv">
        <div className="bn-priv__lock">
          <LockSchematic />
        </div>
        <div className="bn-priv__regs">
          <RegBadge name="HIPAA" tagline="US · health info portability" />
          <RegBadge name="GDPR" tagline="EU · general data protection" />
        </div>
        <div className="bn-priv__verdict">
          <div className="bn-mono bn-priv__verdict-mono">DATA · STARVED</div>
          <div className="bn-priv__verdict-cn">資料碰不到 → 模型吃不飽</div>
        </div>
      </div>
    </div>
  );
}

function LockSchematic() {
  return (
    <svg viewBox="0 0 200 220" width="200" height="220" aria-hidden="true">
      {/* shackle */}
      <path
        d="M 60 100 L 60 70 A 40 40 0 0 1 140 70 L 140 100"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="6"
      />
      {/* body */}
      <rect x="36" y="100" width="128" height="100" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="3" />
      {/* keyhole */}
      <circle cx="100" cy="140" r="10" fill="var(--accent)" />
      <rect x="96" y="146" width="8" height="22" fill="var(--accent)" />
      {/* tape */}
      <line x1="20" y1="180" x2="180" y2="180" stroke="var(--text-mute)" strokeWidth="2" strokeDasharray="5 3" />
    </svg>
  );
}

function RegBadge({ name, tagline }: { name: string; tagline: string }) {
  return (
    <div className="bn-reg card">
      <div className="bn-mono bn-reg__name">{name}</div>
      <div className="bn-mono bn-reg__tagline">{tagline}</div>
    </div>
  );
}

/* ── Step 3 cross-hospital ── */
function Step3CrossHospital() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 01 · CONT'D</span>
        <span className="bn-wallbody__title">跨機構泛化 · CROSS-INSTITUTION DRIFT</span>
      </div>
      <div className="bn-cross">
        <Hospital tag="HOSPITAL · A" accuracy={92} delayMs={200} />
        <div className="bn-cross__arrow">
          <svg viewBox="0 0 120 100" width="120" height="100" aria-hidden="true">
            <line x1="10" y1="50" x2="100" y2="50" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 4" />
            <polyline points="96,42 110,50 96,58" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <text x="60" y="32" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="12" letterSpacing="0.12em">
              transfer
            </text>
            <text x="60" y="76" textAnchor="middle" fill="var(--text-mute)" fontFamily="var(--font-mono)" fontSize="11">
              data format ≠
            </text>
          </svg>
        </div>
        <Hospital tag="HOSPITAL · B" accuracy={71} drop delayMs={900} />
      </div>
      <div className="bn-cross__note bn-mono">
        手術場景複雜多變 · format mismatch · accuracy degradation
      </div>
    </div>
  );
}

function Hospital({
  tag,
  accuracy,
  drop = false,
  delayMs,
}: {
  tag: string;
  accuracy: number;
  drop?: boolean;
  delayMs: number;
}) {
  const style = { animationDelay: `${delayMs}ms` };
  return (
    <div className={`bn-hosp${drop ? " bn-hosp--drop" : ""}`} style={style}>
      <div className="bn-mono bn-hosp__tag">{tag}</div>
      <svg viewBox="0 0 200 140" width="200" height="140" aria-hidden="true">
        <rect x="14" y="60" width="172" height="68" fill="var(--surface-2)" stroke={drop ? "#e85a5a" : "var(--accent)"} strokeWidth="2" />
        <polygon points="14,60 100,18 186,60" fill="var(--surface-3)" stroke={drop ? "#e85a5a" : "var(--accent)"} strokeWidth="2" />
        <line x1="100" y1="40" x2="100" y2="60" stroke={drop ? "#e85a5a" : "var(--accent)"} strokeWidth="3" />
        <line x1="92" y1="40" x2="108" y2="40" stroke={drop ? "#e85a5a" : "var(--accent)"} strokeWidth="3" />
        {/* windows */}
        {[0, 1, 2, 3].map((i) =>
          [0, 1].map((j) => (
            <rect
              key={`${i}-${j}`}
              x={32 + i * 36}
              y={78 + j * 24}
              width="20"
              height="14"
              fill="var(--shell)"
              stroke="var(--text-faint)"
              strokeWidth="0.6"
            />
          )),
        )}
      </svg>
      <div className="bn-hosp__metric">
        <span className="bn-hosp__num hero-num">{accuracy}</span>
        <span className="bn-hosp__pct hero-num">%</span>
        <span className="bn-mono bn-hosp__label">accuracy</span>
      </div>
    </div>
  );
}

/* ── Step 4 blackbox ── */
function Step4Blackbox() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 02</span>
        <span className="bn-wallbody__title">解釋性 · INTERPRETABILITY</span>
      </div>
      <div className="bn-bb">
        <div className="bn-bb__input">
          <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true">
            <rect x="10" y="10" width="100" height="100" fill="var(--surface-2)" stroke="var(--text-2)" strokeWidth="2" strokeDasharray="4 3" />
            <path
              d="M 30 90 Q 50 50, 80 50 Q 100 60, 90 90"
              stroke="#e85a5a"
              strokeWidth="4"
              fill="none"
              opacity="0.6"
            />
          </svg>
          <div className="bn-mono bn-bb__input-tag">imaging</div>
        </div>

        <svg className="bn-bb__pipe" viewBox="0 0 80 40" width="80" height="40" aria-hidden="true">
          <line x1="4" y1="20" x2="64" y2="20" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 4" />
          <polyline points="60,12 72,20 60,28" fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>

        <div className="bn-bb__box">
          <div className="bn-mono bn-bb__box-mono">BLACK · BOX</div>
          <span className="bn-bb__box-q">?</span>
          <div className="bn-mono bn-bb__box-sub">deep model</div>
        </div>

        <svg className="bn-bb__pipe" viewBox="0 0 80 40" width="80" height="40" aria-hidden="true">
          <line x1="4" y1="20" x2="64" y2="20" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 4" />
          <polyline points="60,12 72,20 60,28" fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>

        <div className="bn-bb__output">
          <div className="bn-bb__bubble">
            <div className="bn-bb__bubble-line">這條結構 = 血管</div>
            <div className="bn-bb__bubble-tail" />
          </div>
          <div className="bn-bb__why">
            <span className="bn-mono bn-bb__why-mono">WHY?</span>
            <span className="bn-bb__why-cn">說不出來</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 5 human vs AI ── */
function Step5HumanVsAI() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 02 · CONT'D</span>
        <span className="bn-wallbody__title">信不信？· LIFE-OR-DEATH TRUST</span>
      </div>
      <div className="bn-trust">
        <div className="bn-trust__side bn-trust__side--ai">
          <div className="bn-mono bn-trust__tag">AI · SUGGESTION</div>
          <div className="bn-trust__cn">「往這裡切」</div>
          <div className="bn-mono bn-trust__sub">no rationale</div>
        </div>
        <div className="bn-trust__center">
          <div className="bn-mono bn-trust__vs">vs</div>
          <div className="bn-trust__sparks">
            <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
              <g stroke="var(--text-2)" strokeWidth="2" fill="none">
                <line x1="40" y1="10" x2="40" y2="20" />
                <line x1="40" y1="60" x2="40" y2="70" />
                <line x1="10" y1="40" x2="20" y2="40" />
                <line x1="60" y1="40" x2="70" y2="40" />
                <line x1="20" y1="20" x2="26" y2="26" />
                <line x1="54" y1="54" x2="60" y2="60" />
                <line x1="20" y1="60" x2="26" y2="54" />
                <line x1="54" y1="26" x2="60" y2="20" />
              </g>
            </svg>
          </div>
        </div>
        <div className="bn-trust__side bn-trust__side--human">
          <div className="bn-mono bn-trust__tag bn-trust__tag--accent">SURGEON</div>
          <div className="bn-trust__cn">「我手感不對」</div>
          <div className="bn-mono bn-trust__sub">decades of pattern recall</div>
        </div>
      </div>
      <div className="bn-trust__verdict">
        多數主治選擇 <span className="bn-trust__verdict-accent">相信自己手感</span>
      </div>
    </div>
  );
}

/* ── Step 6 compute / real-time ── */
function Step6Compute() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 03</span>
        <span className="bn-wallbody__title">算力 · REAL-TIME INFERENCE</span>
      </div>
      <div className="bn-cp">
        <div className="bn-cp__clock">
          <svg viewBox="0 0 200 200" width="200" height="200" aria-hidden="true">
            <circle cx="100" cy="100" r="86" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 4" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((d) => (
              <line
                key={d}
                x1="100"
                y1="22"
                x2="100"
                y2={d % 90 === 0 ? 36 : 30}
                stroke="var(--text-mute)"
                strokeWidth="2"
                transform={`rotate(${d} 100 100)`}
              />
            ))}
            {/* second hand showing lag */}
            <line x1="100" y1="100" x2="100" y2="28" stroke="var(--accent)" strokeWidth="3" />
            <line x1="100" y1="100" x2="160" y2="100" stroke="#e85a5a" strokeWidth="4" />
            <text x="100" y="160" textAnchor="middle" fill="#e85a5a" fontFamily="var(--font-mono)" fontSize="20" letterSpacing="0.08em">
              + 500 ms
            </text>
            <circle cx="100" cy="100" r="6" fill="var(--accent)" />
          </svg>
        </div>
        <div className="bn-cp__lag">
          <div className="bn-mono bn-cp__lag-head">INFERENCE LATENCY</div>
          <div className="bn-cp__lag-bar">
            <div className="bn-cp__lag-budget" />
            <div className="bn-cp__lag-actual" />
          </div>
          <div className="bn-cp__lag-legend">
            <span className="bn-cp__lag-key bn-cp__lag-key--budget" />
            <span className="bn-mono bn-cp__lag-label">budget · 100ms</span>
            <span className="bn-cp__lag-key bn-cp__lag-key--actual" />
            <span className="bn-mono bn-cp__lag-label">actual · 500ms · 失速</span>
          </div>
          <div className="bn-cp__lag-foot">
            模型 lag 半秒 → 整個刀斷檔
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Step 7 accountability ── */
function Step7Account() {
  return (
    <div className="bn-wallbody">
      <div className="bn-wallbody__head">
        <span className="bn-mono bn-wallbody__num">WALL 04</span>
        <span className="bn-wallbody__title">責任歸屬 · ACCOUNTABILITY</span>
      </div>
      <div className="bn-acc">
        <div className="bn-acc__incident">
          <span className="bn-mono bn-acc__incident-mono">INCIDENT</span>
          <span className="bn-acc__incident-cn">AI 誤判 → 出事了</span>
        </div>
        <div className="bn-acc__arrows">
          <svg viewBox="0 0 60 80" width="60" height="80" aria-hidden="true">
            <line x1="30" y1="10" x2="30" y2="60" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 3" />
            <polyline points="22,52 30,68 38,52" fill="none" stroke="var(--accent)" strokeWidth="2" />
          </svg>
        </div>
        <div className="bn-acc__row">
          <AccCandidate mono="SURGEON"   cn="醫師"     />
          <AccCandidate mono="HOSPITAL"  cn="醫院"     />
          <AccCandidate mono="VENDOR"    cn="演算法廠商" />
        </div>
        <div className="bn-acc__q">
          <span className="bn-acc__q-mark">?</span>
          <span className="bn-acc__q-cn">誰扛？</span>
        </div>
      </div>
    </div>
  );
}

function AccCandidate({ mono, cn }: { mono: string; cn: string }) {
  return (
    <div className="bn-acc__card card">
      <span className="bn-mono bn-acc__card-mono">{mono}</span>
      <span className="bn-acc__card-cn">{cn}</span>
      <span className="bn-acc__card-arrow">?</span>
    </div>
  );
}

/* ── Step 8 closer ── */
function Step8Closer() {
  return (
    <div className="bn-wallbody bn-wallbody--closer">
      <div className="bn-closer">
        <div className="bn-mono bn-closer__lead">VERDICT</div>
        <div className="bn-closer__line bn-closer__line--1">這條沒釐清</div>
        <div className="bn-closer__line bn-closer__line--2">
          <span className="bn-mono bn-closer__pad">·</span> 醫護人員不敢信
        </div>
        <div className="bn-closer__line bn-closer__line--3">
          <span className="bn-mono bn-closer__pad">·</span> 病人也不敢信
        </div>
        <hr className="rule bn-closer__rule" />
        <div className="bn-closer__hero">
          <span className="bn-mono bn-closer__hero-mono">PRODUCTION · BLOCKED</span>
          <div className="bn-closer__hero-cn">沒有醫院敢全面上線</div>
        </div>
      </div>
    </div>
  );
}
